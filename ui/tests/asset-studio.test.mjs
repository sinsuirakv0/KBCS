import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateAssetTexts, parseAssetText, createAssetProject, updateCell,
  starterTexts, assetPose, readLocalFiles, paintPackets,
} from '../src/features/asset-studio/project.js';

test('素材下書きは3種類の文字列だけを保持し、書きかけと不正な型・容量を区別する',()=>{
  assert.deepEqual(validateAssetTexts(null),{mamodel:'',imgcut:'',maanim:''});
  const draft=validateAssetTexts({maanim:'[maanim]'});
  assert.equal(draft.maanim,'[maanim]');
  assert.throws(()=>createAssetProject(draft),/行が不足/);
  for(const value of [[],{png:'image.png'},{maanim:null},{mamodel:'a\0b'},{imgcut:42}]){
    assert.throws(()=>validateAssetTexts(value));
  }
  assert.throws(()=>validateAssetTexts({mamodel:'あ'.repeat(349525),imgcut:'ab'}),/1 MiB/);
  assert.equal(validateAssetTexts({mamodel:'あ'.repeat(349525),imgcut:'a'}).imgcut,'a');
});

test('編集用行番号は空行・設定行を考慮し、変更列以外の書式と名前を残す',()=>{
  const text=['[modelanim:model]','3','','1','-1,0,0,0,0,0,32,32, 100 ,100,0,255,0,部位,名前','100,360,255','1','0,0,2,3,0,0',''].join('\r\n');
  const {rows,parsed}=parseAssetText('mamodel',text);
  assert.deepEqual(rows.map(row=>row.line),[4,5,7]);
  assert.equal(parsed.parts[0].name,'部位,名前');
  const changed=updateCell(text,rows[0],8,-25);
  assert.equal(changed,text.replace(' 100 ',' -25 '));
  assert.equal(parseAssetText('mamodel',changed).parsed.parts[0].scaleX,-25);
  const motion=parseAssetText('maanim','[modelanim:animation2]\n1\n1\n0,4,1\n1\n0,1,2,-3');
  assert.equal(motion.parsed.tracks[0].keys[0].easingPower,-3);
});

test('部位1個のひな形はPNGなしでも評価でき、静止画・動作・末尾・反転を区別する',()=>{
  const texts=starterTexts();
  const {project}=createAssetProject(texts);
  const pose=(frame,facing)=>assetPose(project,frame,facing)[0].positions;
  assert.deepEqual(pose(0),[-32,-32,-32,32,32,32,32,-32]);
  assert.notDeepEqual(pose(0),pose(15));
  assert.deepEqual(pose(30),pose(100));
  assert.equal(pose(0,-1)[0],32);
  assert.equal(createAssetProject({...texts,maanim:''}).project.motions.local.maxFrame,0);
  assert.equal(createAssetProject({imgcut:texts.imgcut}).project,null);
});

test('分割番号・画像範囲・部位参照を組み合わせて検証し、整数以外や件数超過を拒否する',()=>{
  const texts=starterTexts();
  for(const [type,sample,expected] of [
    ['mamodel',texts.mamodel.replace('-1,0,0','0,0,0'),/親番号/],
    ['mamodel',texts.mamodel.replace('-1,0,0','-1,0,1'),/未登録/],
    ['imgcut',texts.imgcut.replace('0,0,64','0,0,'),/整数/],
    ['imgcut',texts.imgcut.replace('0,0,64','0,0,-1'),/0以上/],
    ['maanim',texts.maanim.replace('0,11,1','1,11,1'),/存在しない部位/],
    ['maanim',texts.maanim.replace('0,11,1','0,2,1'),/分割キー/],
    ['maanim',texts.maanim.replace('15,30','31,30'),/昇順/],
    ['maanim',texts.maanim+'0,0,0',/件数を超える/],
    ['maanim','[maanim]\n0\n2049',/トラック数/],
    ['mamodel','[mamodel]\n0\n513',/部位数/],
    ['imgcut','[imgcut]\n0\nexample.png\n8193',/分割数/],
    ['imgcut','[imgcut]\n0\n'+('a'.repeat(4100))+'\n0',/4096文字/],
  ])assert.throws(()=>createAssetProject({...texts,[type]:sample}),expected);
  assert.throws(()=>createAssetProject(texts,{naturalWidth:63,naturalHeight:64}),/PNGの範囲/);
});

test('画像切り出しとCanvas2D変換は現在のキーフレームを使い、呼出元の状態を復元する',()=>{
  const image={naturalWidth:80,naturalHeight:80};
  const texts=starterTexts();
  texts.imgcut=texts.imgcut.replace('0,0,64,64','8,12,64,64');
  const {project}=createAssetProject(texts,image);
  const log=[];
  const ctx=Object.fromEntries(['save','restore','translate','scale','transform','drawImage'].map(fn=>[fn,(...args)=>log.push([fn,...args])]));
  ctx.globalAlpha=1;
  paintPackets(ctx,assetPose(project,0),image,{x:50,y:40,zoom:1.5});
  assert.deepEqual(log,[
    ['save'],['translate',50,40],['scale',1.5,1.5],['save'],
    ['transform',1,0,0,1,-32,-32],['drawImage',image,8,12,64,64,0,0,64,64],
    ['restore'],['restore'],
  ]);
});

test('ローカルの読込は種別・UTF-8・画像ヘッダー・寸法を検証し、ファイル名を参照先にしない',async()=>{
  const text=starterTexts().imgcut.replace('character.png','example.png');
  const input=new File([text],'sample.IMGCUT');
  assert.deepEqual(await readLocalFiles([input]),{imgcut:text});
  await assert.rejects(readLocalFiles([input,input]),/1ファイル/);
  await assert.rejects(readLocalFiles([new File([''],'empty.mamodel')]),/空/);
  await assert.rejects(readLocalFiles([new File([Uint8Array.of(255)],'invalid.maanim')]),/UTF-8/);
  await assert.rejects(readLocalFiles([new File(['abc'],'small.png')]),/PNG形式/);
  const header=new DataView(new ArrayBuffer(24));
  [0x89504e47,0x0d0a1a0a,13,0x49484452,8192,8192].forEach((n,i)=>header.setUint32(i*4,n));
  await assert.rejects(readLocalFiles([new File([header.buffer],'oversize.png')]),/画素/);
});
