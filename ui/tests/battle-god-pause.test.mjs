import assert from 'node:assert/strict';
import test from 'node:test';
import {mountBattleGod} from '../battle-god.js';

function createElement(tag){
 const events=new Map();
 return {tag,children:[],style:{},open:false,hidden:false,
  append(...children){this.children.push(...children);},
  addEventListener(name,callback){events.set(name,callback);},
  click(){if(!this.disabled)events.get('click')?.();},
  setAttribute(){},removeAttribute(){},close(){this.open=false;},show(){this.open=true;},
  showModal(){this.open=true;},remove(){},focus(){},
 };
}

test('操作盤で一時停止中は神さまの入口を無効化し、再開後は通常どおり開ける',()=>{
 const previous=globalThis.document;
 globalThis.document={createElement};
 try{
  const input=[],parent=createElement('div'),menu=mountBattleGod(parent,key=>input.push(key),false);
  const button=parent.children[0],god={layout:{available:true}};
  const state={intro:24,paused:0,guard:0};
  menu.update(god,state,true);
  assert.equal(Boolean(button.hidden),false);assert.equal(button.disabled,true);
  button.click();assert.deepEqual(input,[]);
  menu.update(god,state,false);
  assert.equal(button.disabled,false);
  button.click();assert.deepEqual(input,[400]);
  menu.update(god,{...state,paused:1},false);assert.equal(Boolean(button.hidden),true);
 }finally{globalThis.document=previous;}
});
