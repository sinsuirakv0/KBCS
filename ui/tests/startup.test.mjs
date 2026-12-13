// 最初の描画より前の起動判定と、実測した進捗だけを表示する契約。
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {test} from 'node:test';
import {runInNewContext} from 'node:vm';
import {measuredProgress} from '../startup.js';

const code=readFileSync(new URL('../startup-boot.js',import.meta.url),'utf8');
function boot(store,{launch='101',path='/',type='navigate',embedded=false,referrer='',unavailable=false}={}){
  const styles=[],warnings=[],attributes=new Map(),dataset={},events={};
  const root={dataset,setAttribute:(key,value)=>attributes.set(key,value),removeAttribute:key=>attributes.delete(key),hasAttribute:key=>attributes.has(key)};
  const document={documentElement:root,referrer,currentScript:{dataset:{kbcsLaunch:launch}},
    head:{append:style=>styles.push(style.textContent)},body:{prepend:node=>warnings.push(node.textContent)},
    getElementById:()=>null,createElement:()=>({setAttribute(){}})};
  const sessionStorage={
    getItem(key){if(unavailable)throw Error('storage disabled');return store.get(key)??null;},
    setItem:(key,value)=>store.set(key,value),removeItem:key=>store.delete(key),
  };
  const window={};
  window.top=embedded?{}:window;
  runInNewContext(code,{document,window,sessionStorage,location:{pathname:path},
    performance:{getEntriesByType:()=>[{type}]},addEventListener:(key,handler)=>{events[key]=handler;}});
  return {masked:()=>attributes.has('data-kbcs-starting'),progress:attributes.get('data-kbcs-starting'),styles,dataset,warnings,root,events};
}

test('新しい本体だけ先頭から再生し、ホームの再読込・内部遷移・子画面では再生しない',()=>{
  const store=new Map();
  assert.equal(boot(store,{embedded:true}).masked(),false);
  assert.equal(store.size,0);
  const first=boot(store);
  assert.equal(first.progress,'0');
  assert.equal(first.dataset.kbcsLaunch,'101');
  assert.match(first.styles[0],/visibility:hidden/);
  assert.doesNotMatch(first.styles[0],/png|url\(/);
  first.root.removeAttribute('data-kbcs-starting');
  first.events.load();
  assert.deepEqual(first.warnings,[]);
  for(const args of [{type:'reload'},{path:'/pages/settings/'},{},{type:'back_forward'}]){
    assert.equal(boot(store,args).masked(),false);
  }
  const restarted=boot(store,{launch:'102',type:'reload',path:'/index.html'});
  assert.equal(restarted.progress,'0');
  restarted.events.load();
  assert.equal(restarted.masked(),false);
  assert.match(restarted.warnings[0],/再読み込み/);
});

test('途中の再読込は同じ起動・同じ画面だけ再開し、失効した保存状態は使わない',()=>{
  const store=new Map(),path='/pages/settings/';
  boot(store);
  const save=(changes={})=>store.set('kbcs:startup-resume',JSON.stringify({path,launch:'101',home:false,job:'repair',progress:.37,pending:true,...changes}));
  save();
  const resumed=boot(store,{path,type:'reload'});
  assert.equal(resumed.progress,'0.37');
  assert.equal(resumed.dataset.kbcsResumeJob,'repair');
  assert.equal(resumed.dataset.kbcsResumePending,'1');
  assert.equal(resumed.dataset.kbcsResumeHome,undefined);
  assert.equal(store.has('kbcs:startup-resume'),false);
  for(const entry of [{path:'/'},{launch:'100'}]){
    save(entry);
    assert.equal(boot(store,{path,type:'reload'}).masked(),false);
  }
  save();
  assert.equal(boot(store,{path}).masked(),false);
  save({home:true,path:'/'});
  assert.equal(boot(store,{type:'reload'}).dataset.kbcsResumeHome,'1');
  save({home:true,path:'/'});
  assert.equal(boot(store,{launch:'103',type:'reload'}).progress,'0');
  assert.equal(boot(store,{unavailable:true}).progress,'0');
  assert.equal(boot(store,{unavailable:true,referrer:'kbcs://localhost/pages/settings/'}).masked(),false);
});

test('対象別の整数だけで進捗を計算し、全体の割合や完了を推測しない',()=>{
  for(const [phase,unit] of [['download','bytes'],['extract','files'],['source','files'],['unit','units']]){
    for(const factor of [1,1073741824,Math.floor(Number.MAX_SAFE_INTEGER/100)]){
      for(let percent=0;percent<=100;percent++){
        const measured=measuredProgress({phase,unit,total:100*factor,completed:percent*factor});
        assert.equal(measured.completed,percent*factor);
        assert.equal(measured.total,100*factor);
        assert.ok(measured.text.endsWith('（'+percent+'%）'));
      }
    }
  }
  const valid={phase:'download',unit:'bytes',completed:7,total:9};
  assert.match(measuredProgress(valid).text,/77%/);
  for(const invalid of [{total:0},{total:null},{total:'9'},{total:Infinity},{total:2**53},{completed:-1},{completed:8.1},
    {completed:'4'},{completed:10},{phase:'unknown'},{phase:'__proto__'},{unit:'files'}]){
    assert.equal(measuredProgress({...valid,...invalid}),null);
  }
  for(const unknown of [null,undefined,{message:'ZIP 2/9'},{size:500}]){
    assert.equal(measuredProgress(unknown),null);
  }
});
