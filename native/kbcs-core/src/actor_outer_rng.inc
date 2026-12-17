// JP16.1.0/1: 00702fd4 → 005e8dd8 before logic, → 005ee88c after logic.
// Render/readback never changes this state. Only real outer updates advance it.
#include "actor_bg137.inc"
struct KbcsOuterRng {
 KbcsBg137 dust;
 // JP16.1 BG2 classic snow (005eacf4 init, 005ee88c normal outer weather).
 // This geometry belongs to the sortie, not a subsequent paint/physical resize.
 std::array<std::array<int32_t,5>,100> snow{};
 int32_t snow_span=0,snow_y=0;
 void reset_snow(uint32_t &seed,int32_t i){
  auto &p=snow[i];
  p[0]=(192*i+draw(seed,192))%snow_span;
  p[1]=draw(seed,200+snow_y)-snow_y;
  p[2]=0;
  p[3]=5+draw(seed,20);
  p[4]=draw(seed,7);
 }
 static bool snow_geometry(int32_t width,int32_t view){
  return width>=12800&&width<=24800&&view>=960&&view<=3840;
 }
 void start_snow(uint32_t &seed,int32_t width,int32_t view){
  snow_span=width/10+4*(view-960);
  snow_y=20*(100-(960000/width+1));
  for(int32_t i=0;i<int32_t(snow.size());++i)reset_snow(seed,i);
 }
 // 005eb538 / 005ef378: background46 has 100 pairs of diagonal rain elements.
 // Positions are hundredths, including the part's exact truncation before motion.
 std::array<std::array<int32_t,7>,200> rain{};
 int32_t rain_width=0,rain_zoom_deficit=0;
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
 bool supported=false;
 int32_t classic=0,shake_remaining=0,shake_angle=-1,weather_updates=0;
 std::array<std::array<int32_t,3>,90> weather{};
 static int32_t draw(uint32_t &seed,int32_t max){
  int32_t value=0;const auto status=kbcs_core_random_bounded(&seed,max,&value);
  if(status)throw AttackFailure{status};
  return value;
 }
 void request_boss_shake(){
  // battleshake_setting.csv ID1, duration10. 005e872c does not consume RNG.
  if(supported && !shake_remaining)shake_remaining=10;
 }
 void clear_shake(){shake_remaining=0;shake_angle=-1;}
 void begin(uint32_t &seed,bool blocked){
  if(blocked){clear_shake();return;}
  // 005e8dd8 advances the clock first; the expiry update consumes nothing.
  if(shake_remaining>0 && --shake_remaining>0)shake_angle=draw(seed,360);
  else shake_angle=-1;
 }
 void after(uint32_t &seed,int32_t width,int32_t viewport,int32_t rows){
  if(classic==46){after_rain(seed,std::max(960,viewport),rows);return;}
  if(classic==2){
   for(int32_t i=0;i<int32_t(snow.size());++i){
    auto &p=snow[i];
    if((p[2]+=p[3])>=400)reset_snow(seed,i);
   }
   return;
  }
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
