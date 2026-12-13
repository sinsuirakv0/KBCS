import test from 'node:test';
import assert from 'node:assert/strict';
import {decodeMotionProject} from '../src/features/motion/native-pose.js';
import {evaluateMotion, parseMaAnim} from '../src/features/motion/motion-engine.js';

test('未知の補間番号は読込を妨げず、該当区間のみ加算値を0にする',async t=>{
  const previous=Object.getOwnPropertyDescriptor(globalThis,'Image');
  t.after(()=>previous?Object.defineProperty(globalThis,'Image',previous):delete globalThis.Image);
  globalThis.Image=class { async decode(){} };

  const animation=(easing,version)=>[
    '[maanim]',version,1,'0,4,1',3,
    ...[[1,18,easing],[3,30,0],[5,40,easing]].map(row=>[...row,...(version?[0]:[])].join(',')),
  ].join('\n');
  const files=new Map([
    ['model',{text:'[mamodel]\n0\n1\n-1,0,0,0,7,0,0,0,100,100,0,255,0'}],
    ['cut',{text:'[imgcut]\n0\nimage.png\n1\n0,0,4,4'}],
    ['negative',{text:animation(-1,0)}],
    ['positive',{text:animation(4,1)}],
  ]);
  const animations=['negative','positive'].map(key=>({key,path:key}));
  const project=await decodeMotionProject({image:'image.png',model:'model',cut:'cut',animations},files,{});
  for(const {key} of animations){
    const x=frame=>evaluateMotion(project,key,frame,{loop:false})[0].x;
    assert.deepEqual([0,1,2,3,4,5,6].map(x),[7,7,7,37,42,47,47],key);
  }
  assert.throws(()=>parseMaAnim(animation('?',1)),/整数ではありません/);
});
