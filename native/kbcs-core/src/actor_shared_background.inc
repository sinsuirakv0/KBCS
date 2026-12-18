// JP16.1の背景初期化005eacf4、論理更新後005ee88c。描画は保持値だけを読む。
struct KbcsWindBackground {
 std::array<std::array<int32_t,5>,100> particles{};
 static bool enhanced(int32_t bg){return bg==81||bg==101||bg==123||bg==146||bg==169;}
 static bool style(int32_t bg){return bg==13||bg==15||bg==72||enhanced(bg);}
 static bool geometry(int32_t width,int32_t view){
  return width>=12000&&width<=24800&&view>=960&&view<=3840;
 }
 static int32_t deficit(int32_t width){return 100-std::min(100,960000/width+1);}
 static int32_t product(int32_t width,int32_t rows){return deficit(width)*(rows==2?160:120);}
 template<typename Draw>
 void start(Draw draw,int32_t bg,int32_t width,int32_t view,int32_t rows){
  const int32_t span=width/10+4*(view-960),base=product(width,rows);
  for(int32_t i=0;i<int32_t(particles.size());++i){
   auto &p=particles[i];
   const bool top=draw(5)==0;
   p[0]=(192*i+draw(192))%span;
   p[1]=top?(base<128000?draw(1280-base/100):0):-20*deficit(width);
   p[2]=draw(360);
   if(enhanced(bg)){p[3]=100+draw(40);p[4]=draw(2);}
  }
 }
 template<typename Draw>
 void after(Draw draw,int32_t bg,int32_t width,int32_t view,int32_t rows){
  const int32_t span=width/10+4*(view-960),base=product(width,rows);
  for(int32_t i=0;i<int32_t(particles.size());++i){
   auto &p=particles[i];
   p[1]-=enhanced(bg)?1:3;
   ++p[2];
   if(p[1]<-20*deficit(width)&&draw(2000)==0){
    p[0]=(192*i+draw(192))%span;p[1]=1280-base/100;p[2]=draw(360);
    if(enhanced(bg)){p[3]=100+draw(40);p[4]=draw(2);}
   }
  }
 }
};

struct KbcsBubbleBackground {
 std::array<std::array<int32_t,6>,200> particles{};
 static bool geometry(int32_t width,int32_t view){
  return width>=16000&&width<=19200&&view>=960&&view<=3840;
 }
 template<typename Draw>
 void start(Draw draw,int32_t width,int32_t view){
  const int32_t span=width/10+4*(view-960),dy=20*KbcsWindBackground::deficit(width);
  for(auto &p:particles){
   p[0]=100*draw(span);p[1]=100*(draw(640+dy)-dy);p[2]=draw(360);
   p[3]=50+draw(100);p[4]=draw(150);p[5]=draw(100);
  }
 }
 template<typename Draw>
 void after(Draw draw,int32_t width,int32_t view,int32_t rows){
  const int32_t span=width/10+4*(view-960);
  const int32_t bottom=130000-100*(KbcsWindBackground::product(width,rows)/100);
  for(auto &p:particles){
   p[1]+=(p[5]+170)*p[3]/100;++p[2];
   if(p[1]>=bottom){
    p[0]=100*draw(span);p[1]=-2000*KbcsWindBackground::deficit(width);p[2]=draw(360);
    p[3]=50+draw(150);p[4]=draw(100);p[5]=draw(100);
   }
  }
 }
};
