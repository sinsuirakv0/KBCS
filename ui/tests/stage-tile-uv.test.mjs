import test from 'node:test';
import assert from 'node:assert/strict';
import {NativeWebGLRenderer} from '../src/features/motion/native-webgl-renderer.js';
import {paintStageScene} from '../src/features/stages/native-media.js';

test('地と空の隣接タイルは分割外を補間しない。空・地・他のパーツで範囲を分ける',async()=>{
  const batches=[];
  let bounds,shader;
  const gl=new Proxy({
    isContextLost:()=>false,getShaderParameter:()=>true,getProgramParameter:()=>true,
    getUniformLocation:(_,name)=>name,
    shaderSource:(_,code)=>{if(code.includes('sampler2D'))shader=code;},
    uniform4fv:(name,value)=>{if(name==='u_uvBounds')bounds=Array.from(value);},
    drawElements:(_,n)=>batches.push([n,bounds]),
  },{get:(object,key)=>object[key]??(()=>{})});
  const canvas={width:1778,height:800,getContext:()=>gl};
  const active=new NativeWebGLRenderer(canvas);
  const atlas={width:1024,height:1024};
  const tile=(layer,texture,y,x)=>({
    layer,texture,cut:[1,y,768,510],opacity:1,count:4,blend:0,colors:[],
    points:[x,0,x,313.6,x+470.4,313.6,x+470.4,0],
  });
  const scene={layout:{viewport_width:1422},textures:['bg','bg'],commands:[
    tile(0,0,1,-239.4),tile(0,0,1,231),tile(0,0,513,231),tile(1,0,1,231),tile(2,1,1,231),
  ]};
  await paintStageScene(canvas,scene,active,new Map([['bg',atlas]]));
  assert.match(shader,/clamp\(v_uv, u_uvBounds\.xy, u_uvBounds\.zw\)/);
  assert.deepEqual(batches,[
    [12,[1.5,1.5,768.5,510.5].map(v=>v/1024)],
    [6,[1.5,513.5,768.5,1022.5].map(v=>v/1024)],
    [12,[0,0,1,1]],
  ]);
  // UVと頂点を縮めて帳尻を合わせると、遠景全体が半画素ずれる。
  assert.equal(active.vertexData[0],Math.fround(-239.4));
  assert.equal(active.vertexData[2],1/1024);
  assert.equal(active.vertexData[14],769/1024);
  active.dispose();
});
