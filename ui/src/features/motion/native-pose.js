import { motionAlpha } from "./native-webgl-renderer.js";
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
function unpack(buffer){
  const words=new Int32Array(buffer),frames=new Map();
  const hasTexture=words[0]===0x32504d4b;
  if((!hasTexture&&words[0]!==0x31504d4b)||words[1]<1||words[1]>64)throw Error('姿勢データの形式が不正です。');
  const header=hasTexture?5:4,stride=header+8;
  let at=2;
  for(let frame=0;frame<words[1];frame++){
    if(at+2>words.length)throw Error('姿勢データが途切れています。');
    const number=words[at++],count=words[at++];
    if(count<0||at+count*stride>words.length)throw Error('姿勢データが途切れています。');
    const packets=[];
    for(let part=0;part<count;part++,at+=stride){
      packets.push({part:words[at],cut:words[at+1],blend:words[at+2],opacity:words[at+3]/255,
        texture:hasTexture?words[at+4]:0,points:words.subarray(at+header,at+stride)});
    }
    frames.set(number,packets);
  }
  if(at!==words.length)throw Error('姿勢データの長さが不正です。');
  return frames;
}

const blockKey=(project,clip,frame,facing)=>clip+':'+facing+':'+Math.floor(frame/(project.poseBatchSize??16));
export function prefetchMotionPose(project,clip,frame,facing=1){
  frame=Math.max(0,Math.floor(frame));
  const size=project.poseBatchSize??16,key=blockKey(project,clip,frame,facing);
  const cache=project.nativePoses??=new Map();
  if(!cache.has(key)){
    const limit=project.poseBatchLimit??Math.max(1,Math.min(8,Math.floor(8192/Math.max(1,project.model.parts.length*size))));
    if(cache.size>=limit)cache.delete(cache.keys().next().value);
    const first=Math.floor(frame/size)*size,frames=Array.from({length:Math.min(size,1000001-first)},(_,index)=>first+index);
    const entry={};
    cache.set(key,entry);
    entry.promise=fetch('/api/motion-pose',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({...project.nativeRequest,resource:project.key,clip,frames,facing}),
    }).then(async response=>{
      if(!response.ok)throw Error((await response.json()).error||'姿勢を読み込めませんでした。');
      const raw=project.nativeRequest.packed?unpack(await response.arrayBuffer()):(await response.json()).frames;
      entry.frames=new Map(frames.map(at=>[at,texturePackets(project,raw instanceof Map?raw.get(at):raw[at])]));
    }).catch(error=>{if(cache.get(key)===entry)cache.delete(key);throw error;});
  }
  return cache.get(key).promise;
}

function texturePackets(project,packets){
  const images=project.textures??[project.image];
  const uv=project.nativeUv??=images.map(image=>project.imgcut.cuts.map(cut=>cutUv(cut,image)));
  return packets.map(packet=>{
    const texture=packet.texture??0;
    return {partIndex:packet.part,blendMode:packet.blend,...motionAlpha(packet.opacity),positions:packet.points,
      image:images[texture],uvs:packet.cut<0?[0,0,0,1,1,1,1,0]:uv[texture][packet.cut]};
  });
}

function cutUv(cut,image){
  const width=image.naturalWidth,height=image.naturalHeight;
  return [
    cut.x/width,cut.y/height,cut.x/width,(cut.y+cut.height)/height,
    (cut.x+cut.width)/width,(cut.y+cut.height)/height,(cut.x+cut.width)/width,cut.y/height,
  ];
}

export function cachedNativePackets(project,clip,frame,facing=1){
  return project.nativePoses?.get(blockKey(project,clip,frame,facing))?.frames?.get(frame);
}

export async function nativePackets(project,clip,frame,facing=1){
  frame=Math.max(0,Math.floor(frame));
  const key=blockKey(project,clip,frame,facing);
  const pending=prefetchMotionPose(project,clip,frame,facing),entry=project.nativePoses.get(key);
  await pending;
  return entry.frames.get(frame);
}
