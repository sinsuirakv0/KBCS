const clamp=(value,min,max)=>Math.max(min,Math.min(max,Math.round(value)));
const inside=(box,p)=>p.x>=box.x&&p.x<=box.x+box.width&&p.y>=box.y&&p.y<=box.y+box.height;

export function mountGestures(canvas,read,change){
  const pointers=new Map();
  let gesture;
  function point(event,geometry){
    const rect=canvas.getBoundingClientRect();
    return {x:(event.clientX-rect.left)*geometry.pixelWidth/(rect.width*geometry.projection),y:(event.clientY-rect.top)*geometry.pixelHeight/(rect.height*geometry.projection)};
  }
  function center(){
    const [a,b=a]=pointers.values();
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
  }
  function start(){
    const {layer,geometry}=read();
    gesture=pointers.size?{layer,geometry,origin:{...layer},center:center()}:null;
  }
  function apply(layer,x,y,scale){
    layer.x=clamp(x,-1600,1600);
    layer.y=clamp(y,-1600,1600);
    layer.scale=clamp(scale,10,500);
    change();
  }
  canvas.addEventListener('pointerdown',e=>{
    const {layer,geometry,key}=read();
    if(e.button!==0||!geometry||!layer?.image||pointers.size>=2)return;
    const p=point(e,geometry);
    if(!pointers.size&&!inside(geometry[key],p))return;
    e.preventDefault();
    canvas.focus({preventScroll:true});
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,p);start();
  });
  canvas.addEventListener('pointermove',e=>{
    if(!gesture||!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,point(e,gesture.geometry));
    const {layer,origin,center:from}=gesture,to=center();
    if(read().layer!==layer)return;
    apply(layer,origin.x+to.x-from.x,origin.y+to.y-from.y,origin.scale*to.d/from.d);
  });
  for(const event of ['pointerup','lostpointercapture','pointercancel'])canvas.addEventListener(event,e=>{
    if(pointers.delete(e.pointerId))start();
  });
  canvas.addEventListener('wheel',e=>{
    if(e.ctrlKey||e.metaKey)return;
    const {layer,geometry,key}=read();
    if(!geometry||!layer.image||!inside(geometry[key],point(e,geometry)))return;
    e.preventDefault();
    apply(layer,layer.x,layer.y,layer.scale-Math.sign(e.deltaY)*5);
  },{passive:false});
  canvas.addEventListener('keydown',e=>{
    const {layer}=read();
    if(!layer.image||e.ctrlKey||e.altKey||e.metaKey)return;
    const delta={ArrowUp:[0,-1,0],ArrowDown:[0,1,0],ArrowLeft:[-1,0,0],ArrowRight:[1,0,0],
      '+':[0,0,1],'=':[0,0,1],'-':[0,0,-1]}[e.key];
    if(!Array.isArray(delta))return;
    e.preventDefault();
    const step=e.shiftKey?10:1;
    apply(layer,layer.x+step*delta[0],layer.y+step*delta[1],layer.scale+step*delta[2]);
  });
}
