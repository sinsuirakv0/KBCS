// JP16.1.0/1 BG137: 005eb6ec (geometry), 005df3b8 (particle), 005ef644 (motion).
// Values refer to the retail BG137 definition. Frozen at sortie initialization.
struct KbcsBg137 {
 struct Particle {
  int32_t wait=60, frame=0;
  float x=0.f,y=0.f,scale=1.f,alpha=0.f,vx=0.f;
 };
 std::array<Particle,30> particles{};
 int32_t count=0;
 float left=0.f,right=0.f,boundary=0.f;
 static int32_t geometry(int32_t width,int32_t zoom,int32_t view){
  const int32_t scaled=width*zoom/1000;
  const int32_t extra=(view-scaled)*width/scaled;
  const float half=float(view-960)*0.5f;
  const float ratio=float(zoom*100)/10000.f;
  const float padding=float(double(-extra/20)+double(half));
  const float sub=-half*ratio;
  const float add=padding*ratio;
  return int32_t((sub+half+add)*1000.f/float(zoom)+float(extra/2));
 }
 template<class Draw> static float range(Draw draw,float low,float high){
  const auto bound=int32_t(std::fma(high-low,10000.f,1.f));
  return std::fma(low,10000.f,float(draw(bound)))/10000.f;
 }
 template<class Draw> void reset(Particle &p,bool initial,Draw draw){
  // Respawn leaves the accumulated movement/animation clock intact.
  p.wait=60;if(initial)p.frame=0;
  p.x=initial?range(draw,left,right):left;
  p.y=range(draw,600.f,800.f);
  p.scale=range(draw,2.f,4.f);
  p.alpha=range(draw,50.f,100.f);
  p.vx=range(draw,80.f/30.f,200.f/30.f);
 }
 template<class Draw> void start(int32_t width,int32_t view,Draw draw){
  const int32_t dx=geometry(width,960000/width+1,view);
  left=dx?float(double(dx)/-10.0):0.f;
  right=float(dx+width)/10.f;
  boundary=right+300.f;
  count=10+draw(21);
  for(int i=0;i<count;++i)reset(particles[i],true,draw);
 }
 template<class Draw> void after(Draw draw){
  for(int i=0;i<count;++i){
   auto &p=particles[i];
   if(p.wait){--p.wait;continue;}
   p.x+=p.vx;
   ++p.frame;
   if(p.x>boundary)reset(p,false,draw);
  }
 }
};
