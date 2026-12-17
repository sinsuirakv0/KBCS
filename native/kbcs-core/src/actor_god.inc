namespace {
// JP16.1 ARM64 0072264c, 005e33e8, 0084dbc0. 描画とは独立して外周表示更新を受け取る。
struct GodState {
 bool enabled=false,discount=false,active=false;
 int32_t supported=0,completed=-1,rush=0;
 int32_t heal_age[10]{},heal_x[10]{},heal_y[10]{};
 static constexpr int effect_start[]={190,220,250,439};
 static constexpr int effect_end[]={351,391,394,481};
 int32_t balance=0,open_guard=0,opening=0,choice=-1,guard=0,action=0,pending=0,error=0;
 int32_t caption=-1,caption_frames=0,effect_frame=0;
 static constexpr int costs[]={20,10,5,90};
 int cost(int i)const{return discount?(costs[i]*3+5)/10:costs[i];}
 void close(){active=false;open_guard=opening=guard=action=pending=error=caption_frames=effect_frame=0;choice=caption=-1;}
 void command(int key) {
  if(!enabled)return;
  if(!active){if(key==400&&!open_guard)open_guard=1;return;}
  if(opening||guard||pending||effect_frame)return;
  if(key>=401&&key<=404&&choice<0){action=key;guard=1;}
  else if(key==405){action=choice<0?3:2;guard=1;}
  else if(key==406&&choice>=0&&ready(choice)){action=1;guard=1;}
 }
 static int draw(uint32_t &seed,int32_t bound){
  int32_t value=0;if(kbcs_core_random_bounded(&seed,bound,&value))throw std::range_error("God: random");return value;
 }
 // 素材と時計の検証が済んだ効果だけ購入できる。費用がある未完成の効果に決済を発行しない。
 bool ready(int index)const{return index>=0&&index<4&&(supported&(1<<index));}
 int display(uint32_t &seed){
  if(!active){
   if(open_guard&&++open_guard>5){close();active=true;opening=85;caption_frames=300;}
   return -1;
  }
  if(opening){--opening;return -1;}
  if(pending)return -1;
  if(effect_frame){
   const int t=effect_frame++;
   if(t==effect_end[choice]){completed=choice;close();return -1;}
   if(t==60)return std::array{35,38,39,40}[choice];
   if(choice==0){
    if(t==190||t==219||t==248)return 36;
    if(t==221||t==250||t==279)return 37;
   }
   if(choice==2&&t>=effect_start[2]){
    if(t==effect_start[2]){heal_x[0]=draw(seed,20)-10;heal_y[0]=draw(seed,20)-5;}
    for(int i=0;i<10;++i){
     if(i&&heal_age[i-1]<6)break;
     if(i&&heal_age[i]==0)do{
      heal_x[i]=draw(seed,20)-10;heal_y[i]=draw(seed,20)-5;
     }while(heal_x[i]==heal_x[i-1]&&heal_y[i]==heal_y[i-1]);
     heal_age[i]=std::min(91,heal_age[i]+1);
    }
   }
   return -1;
  }
  const auto affordable=[&](){return choice<0||balance>=cost(choice);};
  if(guard&&++guard>5){
   const int commit=action;action=guard=0;
   if(commit==3){close();return -1;}
   if(commit==1){
    if(!affordable()){error=1;return -1;}
    pending=1;
   }else if(commit==2){if(!affordable())caption=draw(seed,33);choice=-1;error=0;}
   else if(commit>=401&&commit<=404){choice=commit-401;error=0;}
  }
  if(affordable()&&--caption_frames<=0){caption=draw(seed,33);caption_frames=300;}
  return -1;
 }
 void paid(bool yes){pending=0;if(yes){effect_frame=1;error=0;std::fill_n(heal_age,10,0);}else error=1;}
 KbcsBattleGod view()const {
  KbcsBattleGod out{enabled,active,opening,choice,guard,pending,error,caption,caption_frames,effect_frame,supported,rush,{},{},{}};
  for(int i=0;i<4;++i)out.costs[i]=cost(i);
  for(int i=0;i<10;++i){out.heal[i][0]=heal_age[i];out.heal[i][1]=heal_x[i];out.heal[i][2]=heal_y[i];}
  return out;
 }
};
}
