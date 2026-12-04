import {parseImgCut,parseMaModel,parseMaAnim} from './motion-engine.js';

export async function decodeMotionProject(resource,files,nativeRequest){
  const text=path=>files.get(path)?.text||'';
  const image=new Image();
  image.src='/api/asset/'+resource.image;
  await image.decode();
  const motions=Object.fromEntries(resource.animations.map(clip=>[clip.key,parseMaAnim(text(clip.path))]));
  if(!Object.keys(motions).length)motions.static={tracks:[],maxFrame:0,frameCount:1};
  const result={...resource,nativeRequest,image,imgcut:parseImgCut(text(resource.cut)),model:parseMaModel(text(resource.model)),motions};
  for(const motion of Object.values(motions))for(const track of motion.tracks){
    if(track.partIndex<0||track.partIndex>=result.model.parts.length)throw Error('存在しないパーツ参照: '+resource.stem);
  }
  return result;
}

// 原本の姿勢評価は共通C++へ渡す。ここではGPU用のUVだけを対応付ける。
export function prefetchMotionPose(project,clip,frame,facing=1){
  frame=Math.max(0,Math.floor(frame));
  const first=Math.floor(frame/16)*16,key=clip+':'+facing+':'+first;
  const cache=project.nativePoses??=new Map();
  if(!cache.has(key)){
    const limit=project.poseBatchLimit??Math.max(1,Math.min(8,Math.floor(8192/Math.max(1,project.model.parts.length*16))));
    if(cache.size>=limit)cache.delete(cache.keys().next().value);
    const frames=Array.from({length:Math.min(16,1000001-first)},(_,i)=>first+i);
    cache.set(key,fetch('/api/motion-pose',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...project.nativeRequest,resource:project.key,clip,frames,facing})}).then(async response=>{const value=await response.json();if(!response.ok)throw Error(value.error||'姿勢を読み込めませんでした。');return {frames:value.frames,packets:new Map()};}).catch(error=>{cache.delete(key);throw error;}));
  }
  return cache.get(key);
}

export async function nativePackets(project,clip,frame,facing=1){
  frame=Math.max(0,Math.floor(frame));
  const batch=await prefetchMotionPose(project,clip,frame,facing);
  if(batch.packets.has(frame))return batch.packets.get(frame);
  const width=project.image.naturalWidth,height=project.image.naturalHeight;
  const packets=batch.frames[frame].map(packet=>{
    const cut=project.imgcut.cuts[packet.cut];
    return {partIndex:packet.part,blendMode:packet.blend,opacity:packet.opacity,positions:packet.points,uvs:[cut.x/width,cut.y/height,cut.x/width,(cut.y+cut.height)/height,(cut.x+cut.width)/width,(cut.y+cut.height)/height,(cut.x+cut.width)/width,cut.y/height]};
  });
  batch.packets.set(frame,packets);
  return packets;
}
