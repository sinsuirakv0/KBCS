import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateCatalogSource} from '../src/features/character-studio/catalog-reference.js';
import {catalogChoices,filterChoices,catalogMotions,selectMotion,prepareMaterials,changedSource} from '../src/features/character-studio/catalog-data.js';
import {starterTexts} from '../src/features/asset-studio/project.js';

const metadata={region:'jp',version:'16.0.4',build_id:'jp-1600041-fixture',revision:'1'.repeat(40),origin:'/not/shared'};
const source={kind:'unit',id:0,form:2,motion:'02',region:'jp',version:metadata.version,buildId:metadata.build_id,
  revision:metadata.revision,types:['mamodel','imgcut','maanim','png']};
const signal=new AbortController().signal;
const png=await readFile(new URL('../../crates/kbcs-data/tests/fixtures/pixel.png',import.meta.url));
const image={naturalWidth:1,naturalHeight:1},decodeImage=async()=>image;
const files={...starterTexts(image),png};
files.imgcut=files.imgcut.replace('character.png','https://example.invalid/not-requested.png');

test('参照は出所と形式だけ。未対応の項目・動き・範囲や重複を拒否する',()=>{
  assert.deepEqual(validateCatalogSource(source),source);
  for(const invalid of [{kind:'effect'},{kind:'enemy'},{form:4},{id:-1},{id:'0'},{id:2**32},{motion:'static'},
    {motion:'sequence'},{motion:'__proto__'},{region:'../jp'},{url:'x'},{buildId:'../build'},{version:'bad\nvalue'},
    {revision:'abc'},{types:['png','png']},{types:['image']},{types:[]}]){
    assert.throws(()=>validateCatalogSource({...source,...invalid}));
  }
  assert.deepEqual(changedSource(source,undefined),source);
  const replaced=changedSource(source,{replaced:['mamodel','png']});
  assert.deepEqual(replaced.types,['imgcut','maanim']);
  assert.equal(changedSource(replaced,{replaced:['imgcut','maanim']}),undefined);
  assert.deepEqual(changedSource(undefined,{source}),source);
});

test('軽量な選択肢から形態名を検索し版・対象を照合、本体に存在する動きだけ選ぶ',async t=>{
  const entries=[{id:0,name:'味方',forms:[{index:0,name:'味方'},{index:2,name:'姿Ｃ'}]}];
  const value={schemaVersion:1,metadata,character:{kind:'unit',id:0,form:2},body:{key:'body',
    animations:[{key:'02'},{key:'99'},{key:'_soul'}]}};
  t.mock.method(globalThis,'fetch',async path=>{
    if(path==='/api/motion-choices?kind=unit')return Response.json({metadata,entries});
    assert.equal(path,'/api/motion?kind=unit&id=0&form=2&files=0');
    return Response.json(value);
  });
  const catalog=await catalogChoices('unit',signal);
  assert.deepEqual(filterChoices(catalog.entries,' 姿c '),entries);
  assert.equal(filterChoices(catalog.entries,'０００').length,1);
  assert.equal(filterChoices(catalog.entries,'xxx').length,0);
  const manifest=await catalogMotions({...catalog,id:0,form:2},signal);
  assert.deepEqual(manifest.motions,['02','_soul','static']);
  assert.deepEqual(selectMotion(manifest,'02'),source);
  assert.throws(()=>selectMotion(manifest,'99'));
  assert.deepEqual(selectMotion(manifest,'static').types,['mamodel','imgcut','png']);
  await assert.rejects(catalogMotions({...source,revision:'0'.repeat(40)},signal),/版/);
  value.character.id=1;
  await assert.rejects(catalogMotions(source,signal));
});

function mockAssets(t,reply){
  const requests=[];
  t.mock.method(globalThis,'fetch',async(path,options)=>{
    assert.equal(path,'/api/studio-motion');
    assert.equal(options.method,'POST');
    const {file,...target}=JSON.parse(options.body);
    const {types,...expected}=source;
    assert.deepEqual(target,expected);
    requests.push(file);
    return reply?.(file)??new Response(files[file]);
  });
  return requests;
}

test('4形式の検証完了まで適用しない。PNGなしでは輪郭。既存の端末編集を保持してPNGだけ補う',async t=>{
  let skip=true;
  const requests=mockAssets(t,file=>file==='png'&&skip?new Response(null,{status:404}):null);
  const first=await prepareMaterials(source,{signal,decodeImage});
  assert.deepEqual(requests,source.types);
  assert.equal(first.missingImage,true);
  assert.equal(first.image,null);
  assert.equal(first.parts,1);
  skip=false;requests.length=0;
  const texts={...first.texts,mamodel:first.texts.mamodel.replace('100,100','110,110')};
  const next=await prepareMaterials(source,{signal,decodeImage,restore:{texts,hasImage:false}});
  assert.deepEqual(requests,['png']);
  assert.deepEqual(next.texts,texts);
  assert.equal(next.image,image);
  requests.length=0;
  const last=await prepareMaterials(source,{signal,decodeImage,restore:{texts:{mamodel:texts.mamodel},hasImage:true}});
  assert.equal(last.image,undefined);
  assert.equal(last.texts.mamodel,texts.mamodel);
  assert.deepEqual(requests,['imgcut','maanim']);
});

test('選択変更・壊れたテキスト・画像寸法エラー・未導入で一括読込を止める',async t=>{
  const abort=new AbortController();
  let phase=0;
  const requests=mockAssets(t,file=>{
    if(phase===0)abort.abort();
    if(phase===1&&file==='maanim')return new Response('not an animation');
    if(phase===2&&file==='imgcut')return new Response(files.imgcut.replace('0,0,1,1','0,0,9,9'));
    if(phase===3&&file==='mamodel')return new Response(null,{status:404});
  });
  await assert.rejects(prepareMaterials(source,{signal:abort.signal,decodeImage}),{name:'AbortError'});
  assert.deepEqual(requests,['mamodel']);
  for(phase=1;phase<=3;phase++)await assert.rejects(prepareMaterials(source,{signal,decodeImage}));
  const pending=new AbortController();
  await assert.rejects(prepareMaterials(source,{signal:pending.signal,decodeImage:async()=>{pending.abort();return image;}}),
    {name:'AbortError'});
});
