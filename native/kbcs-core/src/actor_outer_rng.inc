// JP16.1.0/1: 00702fd4 → 005e8dd8 before logic, → 005ee88c after logic.
// Render/readback never changes this state. Only real outer updates advance it.
#include "actor_bg137.inc"
#include "actor_shared_background.inc"
#include "actor_twilight_background.inc"
struct KbcsOuterRng {
 KbcsBg137 dust;
 KbcsWindBackground wind;
 KbcsBubbleBackground bubbles;
 KbcsTwilightBackground twilight;
 // JP16.1の単層の雪（005eacf4初期化・005ee88c外周更新）。BG27は別の層を併用する。
 // This geometry belongs to the sortie, not a subsequent paint/physical resize.
 std::array<std::array<int32_t,5>,100> snow{};
 int32_t snow_span=0,snow_y=0,snow_y_offset=0;
 static bool snow_style(int32_t background){
  return background==2||background==14||background==26||background==27||background==34||background==1074;
 }
 void reset_snow(uint32_t &seed,int32_t i){
  auto &p=snow[i];
  p[0]=(192*i+draw(seed,192))%snow_span;
  p[1]=draw(seed,200+snow_y)-snow_y+snow_y_offset;
  p[2]=0;
  p[3]=5+draw(seed,20);
  p[4]=draw(seed,7);
 }
 static bool snow_geometry(int32_t width,int32_t view){
  return width>=12800&&width<=24800&&view>=960&&view<=3840;
 }
 void start_snow(uint32_t &seed,int32_t width,int32_t view,int32_t background){
  snow_y_offset=background==14?-60:background==34?-200:0;
  snow_span=width/10+4*(view-960);
  snow_y=20*(100-(960000/width+1));
  for(int32_t i=0;i<int32_t(snow.size());++i)reset_snow(seed,i);
 }
 // 005eaf08 / 005eeab4: BG3/27/197の前面粒。位置は1/100、角度は度。
 std::array<std::array<int32_t,4>,100> drift{};
 int32_t drift_deficit=0;
 static bool drift_style(int32_t background){return background==3||background==27||background==197;}
 void start_drift(uint32_t &seed,int32_t width,int32_t view){
  drift_deficit=100-(960000/width+1);
  for(int32_t i=0;i<int32_t(drift.size());++i){
   auto &p=drift[i];
   p[0]=((56*i+draw(seed,56))%(width/10)+4*(view-960))*100;
   p[1]=(draw(seed,640+20*drift_deficit)-20*drift_deficit)*100;
   p[2]=175-draw(seed,85);p[3]=200+draw(seed,600);
  }
 }
 void after_drift(uint32_t &seed,int32_t width,int32_t view,int32_t rows){
  const int32_t span=width*10+400*(view-960);
  const int32_t bottom=130000-(drift_deficit*(640-(rows==2?480:520))/100)*100;
  constexpr double pi=3.1415926535897932384626433832795;
  for(auto &p:drift){
   const double rad=double(p[2])*pi/180.;
   p[0]=(static_cast<int32_t>(std::fma(float(std::cos(rad)),float(p[3]),float(p[0])))+span)%span;
   p[1]=static_cast<int32_t>(std::fma(float(std::sin(rad)),float(p[3]),float(p[1])));
   if(p[1]>=bottom){p[1]=-2000*drift_deficit;p[2]=175-draw(seed,85);p[3]=200+draw(seed,600);}
  }
 }
 // 005eb538 / 005ef378: background 46/47 each has 100 pairs of diagonal rain elements.
 // Positions are hundredths, including the part's exact truncation before motion.
 std::array<std::array<int32_t,7>,200> rain{};
 int32_t rain_width=0,rain_zoom_deficit=0;
 static bool rain_style(int32_t background){return background==46||background==47;}
 void start_rain(uint32_t &seed,int32_t stage_width,int32_t view){
  rain_width=stage_width;
  rain_zoom_deficit=100-(960000/stage_width+1);
  const int32_t span=stage_width/10+4*(view-960);
  for(auto &p:rain){
   p[0]=draw(seed,span)*100;
   p[1]=(draw(seed,640+20*rain_zoom_deficit)-20*rain_zoom_deficit)*100;
   p[2]=draw(seed,360);
   p[3]=50+draw(seed,100);
   p[4]=draw(seed,150);
   p[5]=1000+draw(seed,3000);
   p[6]=2000;
  }
 }
 void after_rain(uint32_t &seed,int32_t view,int32_t rows){
  const int32_t span=rain_width/10+4*(view-960);
  // 00703044/00703090: default battle slot Y 520, two-row offset -40.
  const int32_t slots_y=rows==2?480:520;
  const int32_t bottom=130000-(rain_zoom_deficit*(640-slots_y)/100)*100;
  for(auto &p:rain){
   p[0]+=(p[5]+170)*p[3]/100;
   p[1]+=(p[6]+170)*p[3]/100;
   ++p[2];
   if(p[0]>=span*100)p[0]=0;
   if(p[1]>=bottom){
    p[0]=draw(seed,span)*100;p[1]=-2000*rain_zoom_deficit;
    p[2]=draw(seed,360);p[3]=50+draw(seed,150);p[4]=draw(seed,100);
    p[5]=2000+draw(seed,6000);p[6]=4000;
   }
  }
 }
 bool supported=false,weak_shake=false;
 int32_t classic=0,shake_remaining=0,shake_angle=-1,castle_shake_hits=0,castle_shake_age=0,weather_updates=0;
 std::array<std::array<int32_t,3>,90> weather{};
 static int32_t draw(uint32_t &seed,int32_t max){
  int32_t value=0;const auto status=kbcs_core_random_bounded(&seed,max,&value);
  if(status)throw AttackFailure{status};
  return value;
 }
 int32_t shake_duration() const{return weak_shake?3:10;}
 void request_boss_shake(){
  // ID1, priority 10. A waiting ID0 (priority 1) wins; either active effect
  // is kept once its elapsed display clock has advanced (005e872c).
  if(supported&&!shake_remaining){weak_shake=false;shake_remaining=10;}
 }
 void request_castle_shake(){
  // ID0. Presses before an effect's first display may still be counted, but
  // a request during a running effect must not advance this hit counter.
  if(!supported||(shake_remaining>0&&shake_remaining<shake_duration()))return;
  if(castle_shake_age>=30){castle_shake_hits=0;castle_shake_age=0;}
  if(!castle_shake_hits){weak_shake=true;shake_remaining=3;shake_angle=-1;}
  if(castle_shake_hits++>=7){castle_shake_hits=0;castle_shake_age=0;}
 }
 // JP16.1 005e8f78..005e8fdc / 0046ff14: signed integer interpolation,
 // then truncate the float sine product. Read only: reuse the stored angle.
 int32_t shake_y() const {
  if(shake_angle<0||shake_remaining<=0)return 0;
  const int32_t start=weak_shake?5:15,end=weak_shake?1:2,duration=shake_duration();
  const int32_t distance=start+(end-start)*(duration-shake_remaining)/duration;
  const float sine=float(std::sin(double(shake_angle)*3.14159265358979323846/180.0));
  return int32_t(sine*float(distance));
 }
 void clear_shake(){shake_remaining=0;shake_angle=-1;weak_shake=false;}
 void begin(uint32_t &seed,bool blocked){
  if(blocked){clear_shake();return;}
  if(supported&&castle_shake_age<30)++castle_shake_age;
  // 005e8dd8 advances the clock first; the expiry update consumes nothing.
  if(shake_remaining>0 && --shake_remaining>0)shake_angle=draw(seed,360);
  else clear_shake();
 }
 void after(uint32_t &seed,int32_t width,int32_t viewport,int32_t rows){
  if(rain_style(classic)){after_rain(seed,std::max(960,viewport),rows);return;}
  if(KbcsWindBackground::style(classic)){
   wind.after([&](int32_t n){return draw(seed,n);},classic,width,std::max(960,viewport),rows);return;
  }
  if(classic==40){
   bubbles.after([&](int32_t n){return draw(seed,n);},width,std::max(960,viewport),rows);return;
  }
  if(KbcsTwilightBackground::style(classic)){
   twilight.after([&](int32_t n){return draw(seed,n);},classic,width,std::max(960,viewport));return;
  }
  if(snow_style(classic)){
   for(int32_t i=0;i<int32_t(snow.size());++i){
    auto &p=snow[i];
    if((p[2]+=p[3])>=400)reset_snow(seed,i);
   }
   if(!drift_style(classic))return;
  }
  if(drift_style(classic)){after_drift(seed,width,std::max(960,viewport),rows);return;}
  if(classic==137){dust.after([&](int32_t n){return draw(seed,n);});return;}
  if(!classic)return;
  const int32_t view=std::max(960,viewport);
  const int32_t zoom=std::min(100,960000/width+1);
  const int32_t horizontal=width/10+4*(view-960);
  const int32_t y_delta=100-zoom;
  for(size_t i=0;i<weather.size();++i){
   auto &p=weather[i];
   p[0]=draw(seed,horizontal);
   p[1]=i<30?420+draw(seed,90):draw(seed,640+20*y_delta)-20*y_delta;
   p[2]=i<30?50:100+draw(seed,100);
  }
  ++weather_updates;
 }
};
