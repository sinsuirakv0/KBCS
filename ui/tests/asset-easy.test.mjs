import test from 'node:test';
import assert from 'node:assert/strict';
import {starterTexts,createAssetProject,assetPose} from '../src/features/asset-studio/project.js';
import {easyGroups,editEasy,cropRectangle} from '../src/features/asset-studio/easy.js';

function bind(texts,type,groupIndex=0,offset=0,image=null){
  const file=createAssetProject(texts,image).files[type];
  const group=easyGroups(type,file)[groupIndex],index=group.start+offset;
  return changes=>editEasy(texts,type,group,index,file.rows[index],changes,image);
}

test('かんたん：ひな形はPNG寸法と静止・回転・上下移動を反映する',()=>{
  const image={naturalWidth:67,naturalHeight:80};
  const sample=preset=>createAssetProject(starterTexts(image,preset),image).project;
  const pos=(preset,frame)=>assetPose(sample(preset),frame)[0].positions;
  assert.deepEqual(pos('still',0),[-33,-40,-33,40,34,40,34,-40]);
  assert.deepEqual(pos('still',15),pos('still',0));
  assert.deepEqual(pos('jump',15),[-33,-60,-33,20,34,20,34,-60]);
  assert.deepEqual(pos('jump',30),pos('jump',0));
  assert.notDeepEqual(pos('rotate',15),pos('rotate',0));
});

test('かんたん：部位は変更値だけを置換し、基準値・設定・末尾列・空行・改行を保持する',()=>{
  const texts=starterTexts();
  texts.mamodel=['[modelanim:model2]','3','','2','-1,0,0,0,0,0,32,32,100,100,0,255,0,根',
    '0,0,0,0, +008 ,15,32,32,100,100,-3,255,0,長い,名前','100,360,255','1','0,0,2,3,0,0,設定',''].join('\r\n');
  const edit=bind(texts,'mamodel',1);
  assert.equal(edit({4:8}),null);
  const {next,result}=edit({4:-2,10:15});
  assert.equal(next.mamodel,texts.mamodel.replace(' +008 ',' -2 ').replace('-3,255','15,255'));
  assert.equal(result.project.model.parts[1].name,'長い,名前');
  assert.equal(easyGroups('mamodel',result.files.mamodel).length,2);
  assert.throws(()=>edit({0:-1}),/詳細/);
  assert.throws(()=>edit({4:NaN}),/整数/);
  assert.throws(()=>edit({8:2147483648}),/整数/);
  assert.throws(()=>bind(texts,'mamodel')({4:1}),/詳細/);
});

test('かんたん：逆向きドラッグは同じ矩形、空・範囲外は元の分割を維持',()=>{
  const image={naturalWidth:64,naturalHeight:64};
  const texts=starterTexts(image),edit=bind(texts,'imgcut',0,0,image);
  const a={x:54,y:15},b={x:12,y:60},area=cropRectangle(a,b);
  assert.deepEqual(area,[12,15,42,45]);
  assert.deepEqual(cropRectangle(b,a),area);
  assert.equal(cropRectangle(a,a),null);
  assert.equal(edit(area).next.imgcut,texts.imgcut.replace('0,0,64,64','12,15,42,45'));
  assert.throws(()=>edit({2:0}),/1px以上/);
  assert.throws(()=>edit({0:1}),/PNGの範囲/);
  assert.throws(()=>edit({1:-1}),/0以上/);
  assert.deepEqual(texts,starterTexts(image));
});

test('かんたん：トラックをまたいでも選択キーだけを調整し、補間と未知列は維持する',()=>{
  const texts=starterTexts();
  texts.maanim=['[modelanim:animation2]','1','3','0,2,1','1','0,0,1,0','0,4,1','0','0,11,1,回転','3',
    '0,5,0,0','15, 25 ,77,-4,追加','30,0,0,0',''].join('\r\n');
  const edit=bind(texts,'maanim',2,1);
  assert.equal(edit({0:17,1:30}).next.maanim,texts.maanim.replace('15, 25 ','17, 30 '));
  assert.throws(()=>edit({0:31}),/昇順/);
  assert.throws(()=>edit({2:1}),/詳細/);
  assert.throws(()=>bind(texts,'maanim',0)({1:0}),/詳細/);
  assert.throws(()=>bind(texts,'maanim',1)({1:0}),/行を選択/);
});
