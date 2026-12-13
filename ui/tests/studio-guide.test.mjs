import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import {assetPose,createAssetProject,readLocalFiles,validateAssetTexts} from '../src/features/asset-studio/project.js';
import {guideCharacterFile} from '../studio-guide.js';
import {parseStudioFile} from '../src/shared/ui/studio-files.js';
import {validateCharacter} from '../src/features/character-studio/model.js';
import {evaluateMotion} from '../src/features/motion/motion-engine.js';

// 説明文と異なるサンプルをテストしないように、画面のコピー対象を直接使う。
const html=readFileSync(new URL('../pages/studio-guide/index.html',import.meta.url),'utf8');
const texts=Object.fromEntries(Array.from(html.matchAll(/<code data-guide-example="(\w+)">([^<]+)<\/code>/g),([,key,text])=>[key,text]));

test('素材ガイドの作例は3ファイルとして読み込め、棒だけが90度回って戻る',async()=>{
  assert.deepEqual(Object.keys(texts).sort(),['imgcut','maanim','mamodel']);
  const files=Object.entries(texts).map(([type,text])=>new File([text],'demo.'+type));
  const values=await readLocalFiles(files);
  assert.deepEqual(values,texts);
  const {project}=createAssetProject(values,{naturalWidth:64,naturalHeight:32});
  assert.equal(project.motions.local.maxFrame+1,31);
  const start=assetPose(project,0),middle=assetPose(project,15);
  assert.deepEqual(start[0].positions,[-16,-16,-16,16,16,16,16,-16]);
  assert.deepEqual(start[1].positions,[16,-4,16,4,40,4,40,-4]);
  assert.deepEqual(middle[0],start[0]);
  assert.deepEqual(middle[1].positions,[20,0,12,0,12,24,20,24]);
  assert.deepEqual(assetPose(project,30),start);
  assert.throws(()=>createAssetProject(values,{naturalWidth:55,naturalHeight:32}),/分割 #1 がPNGの範囲/);
});

test('作例JSONをキャラ作成で読み込むと3形式と15Fの発生が揃う',()=>{
  const json=guideCharacterFile(texts);
  const draft=parseStudioFile(json,'character',value=>validateCharacter(value,validateAssetTexts));
  assert.deepEqual(draft.assets,texts);
  assert.equal(draft.animationLength,31);
  assert.equal(draft.attacks[0].frame,15);
  assert.equal(draft.catalogSource,undefined);
});

test('作例を45度へ編集でき、補間・反復と最終キーの説明が整数姿勢に合う',()=>{
  function angle(maanim,frame){
    const {project}=createAssetProject({...texts,maanim});
    return evaluateMotion(project,'local',frame,{loop:false})[1].angle;
  }
  assert.equal(angle(texts.maanim.replace('15,90','15,45'),15),45);
  assert.equal(angle(texts.maanim,5),30);
  assert.equal(angle(texts.maanim.replace('0,0,0,0','0,0,1,0'),5),0);
  assert.ok(angle(texts.maanim.replace('0,0,0,0','0,0,2,2'),5)<30);
  assert.ok(angle(texts.maanim.replace('0,0,0,0','0,0,2,-2'),5)>30);
  const twice=texts.maanim.replace('1,11,1','1,11,2').replace('30,0,0,0','30,12,0,0');
  assert.equal(angle(twice,30),0);
  assert.equal(angle(twice,60),12);
});

test('単独ページの目次と編集画面向けの本文内リンクが両方とも解決できる',()=>{
  const article=html.match(/<article id="studio-guide-content"[^>]*>([\s\S]*?)<\/article>/)[1];
  const outline=html.match(/<nav id="studio-guide-outline"[^>]*>([\s\S]*?)<\/nav>/)[1];
  const anchors=source=>Array.from(source.matchAll(/href="#([^"]+)"/g),([,id])=>id);
  const topics=['quickstart','easy','catalog','png','imgcut','mamodel','maanim','preview','errors'];
  assert.deepEqual(anchors(outline),topics);
  for(const id of topics)assert.ok(article.includes('<h2 id="'+id+'" tabindex="-1">'));
  for(const id of anchors(article))assert.ok(topics.includes(id));
  assert.doesNotMatch(article,/<(?:script|iframe)\b|href="(?!#)/);
});
