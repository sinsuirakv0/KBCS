// JP16.1 ARM64 uses the same battle RNG before the first display and after each
// logical batch. Preserve chronological draws and signed division for both families.
struct KbcsTwilightBackground {
 std::array<std::array<int32_t,8>,200> particles{};
 static bool style(int32_t bg){return bg==41||bg==55||bg==75||bg==1008;}
 static bool geometry(int32_t bg,int32_t width,int32_t view){
  if(view<960||view>3840)return false;
  if(bg==41)return width==20000;
  if(bg==55)return width>=12800&&width<=22400;
  if(bg==75)return width==20000||width==24000;
  if(bg==1008)return width==24000||width==24800;
  return false;
 }
 static int32_t count(int32_t bg){return bg==55?100:200;}
 static int32_t span(int32_t width,int32_t view){return width/10+4*(view-960);}
 static int32_t zoom(int32_t width){return std::min(100,960000/width+1);}
 static int32_t top(int32_t width){return -20*(100-zoom(width));}
 static int32_t upper(int32_t width){return 480+20000/zoom(width);}
 template<class Draw> void start(Draw draw,int32_t bg,int32_t width,int32_t view){
  if(bg==55){
   for(int32_t i=0;i<count(bg);++i)particles[i][0]=-1-draw(60);
   return;
  }
  const int32_t offset=bg==41?0:1, high=upper(width);
  for(int32_t i=0;i<count(bg);++i){
   auto &p=particles[i];const bool near=(i&1)==0;const int32_t limit=near?290:high;
   p[1]=((top(width)-limit)*draw(100)/100+limit)*100;
   p[3]=20+offset+(near?int32_t(draw(10)==0):0);
   p[4]=near?50+draw(50):200+draw(100);
   p[0]=100*draw(span(width,view));p[2]=30;p[5]=70+draw(60);p[6]=draw(360);
  }
 }
 template<class Draw> void after(Draw draw,int32_t bg,int32_t width,int32_t view){
  if(bg==55){
   for(int32_t i=0;i<count(bg);++i){
    auto &p=particles[i];const int32_t old=p[0]++;
    if(old==-1){p[1]=10*draw(span(width,view));p[2]=150+draw(450);}
    if(old>=10)p[0]=-1-draw(60);
   }
   return;
  }
  const int32_t offset=bg==41?0:1, high=upper(width);
  for(int32_t i=0;i<count(bg);++i){
   auto &p=particles[i];const bool near=(i&1)==0;
   p[1]-=p[4]*p[5]/100;++p[2];
   if(p[1]>=top(width)*100)continue;
   p[0]=100*draw(span(width,view));
   p[1]=(near?340-draw(50):high+draw(50))*100;
   p[3]=20+offset+(near?int32_t(draw(10)==0):0);
   p[4]=near?50+draw(50):200+draw(100);
   p[2]=0;p[5]=70+draw(60);p[6]=draw(360);
  }
 }
};
