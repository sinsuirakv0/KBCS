import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {assetUrl,filterProfiles,profileIndex,verifyCut} from '../src/features/club/assets.js';
import {cardCommands,crowdedLabels,digitRun,frameGeometry} from '../src/features/club/layout.js';
import {drawCard} from '../src/features/club/draw.js';
import {ninePatch} from '../nine-patch.js';
import {canvasSize,initialState,playTime,resolveCard,resolvePeriods,restoreState} from '../src/features/club/model.js';
import {sideStrips,viewport} from '../src/features/club/viewport.js';
import {markPng} from '../src/features/club/png.js';
import {crc32} from '../studio-pack-zip.js';

const fixture=JSON.parse(readFileSync(new URL('./fixtures/club-viewport.json',import.meta.url),'utf8'));
const card=(values={})=>resolveCard({...initialState(),...values});
const render=(values={})=>cardCommands(card(values));

test('JP 16.0.4の画面初期化・幅取得結果。3:2、4:3、1308、端末余白と上下帯の境界',()=>{
  assert.equal(fixture.length,44);
  for(const {input,output} of fixture){
    const [pixelWidth,pixelHeight,insetLeft,insetTop,insetRight,insetBottom,windowRatio]=input;
    const v=viewport({pixelWidth,pixelHeight,insetLeft,insetTop,insetRight,insetBottom,windowRatio});
    const {width,height,baseHeight,safeX,vertical,black,contentWidth,left,right,projection}=v;
    assert.deepEqual([width,height,baseHeight,safeX,vertical,black,contentWidth,left,right,projection],output,JSON.stringify(input));
    assert.equal(left+contentWidth+right,width);
  }
});

test('木枠は左右の余白に独立に反復し、上下原点には追従しない',()=>{
  const strip={width:378,height:48},rim={width:378,height:15};
  assert.deepEqual(sideStrips(card().screen,strip,rim),[]);
  const v={hasSafe:true,left:63,right:64,contentWidth:1250,height:757};
  const parts=sideStrips(v,strip,rim);
  assert.equal(parts.length,15);
  assert.deepEqual(parts.slice(0,5).map(p=>[p.cut,p.x,p.direction]),[
    [12,63,-1],[11,48,-1],[12,1313,1],[11,1328,1],[11,1376,1],
  ]);
  assert.deepEqual(parts.filter(p=>p.x===63).map(p=>p.y),[0,378,756]);
  assert.throws(()=>sideStrips(v,{...strip,height:0},rim));
});

test('4:3では中央が40下がる。単純な16:9の横幅は四捨五入',()=>{
  const tablet=frameGeometry(card({ratio:'4:3',safeMode:'example'}).screen);
  assert.deepEqual(tablet.card,{x:90,y:118,width:780,height:484});
  assert.deepEqual(tablet.character,{x:665.5,y:164.25,width:165,height:127.5});
  assert.equal(tablet.left,0);
  const landscape=frameGeometry(card({ratio:'16:9'}).screen);
  assert.equal(landscape.width,1138);
  assert.equal(landscape.offset,89);
  assert.equal(landscape.card.y,78);
  assert.deepEqual(canvasSize(card().screen,2),{width:2560,height:1152});
});

test('会員番号が0以下なら非表示、認定なしと1桁・2桁でロゴと数字を分岐',()=>{
  for(const memberNumber of [-1,0,1,99999999]){
    const commands=render({memberNumber});
    const code=commands.find(c=>c.length===8);
    assert.equal(!!code,memberNumber>0);
    assert.equal(commands.some(c=>c.cut===30),!!code);
    if(code)assert.deepEqual([code.x,code.y,code.flags,code.spacing],[830,96,18,-3]);
  }
  assert.equal(render({certificationRank:0}).find(c=>c.cut===29).x,193);
  assert.deepEqual(render({certificationRank:7}).filter(c=>c.cut>=80).map(c=>[c.cut,c.x,c.y]),[[87,168,121]]);
  assert.deepEqual(render({certificationRank:12}).filter(c=>c.cut>=80).map(c=>[c.cut,c.x,c.y]),[[81,156,125],[82,176,120]]);
});

test('0種類のメダルは飛ばし、177→174の順で数と画像の歩幅を別々にする',()=>{
  const list=render({abyss174:33,abyss175:0,abyss176:7,abyss177:15});
  assert.deepEqual(list.filter(c=>c.op==='medal').map(c=>[c.id,c.x,c.y]),[[177,90,26],[176,143,26],[174,196,26]]);
  assert.deepEqual(list.filter(c=>c.flags===10).map(c=>[c.value,c.x,c.y]),[[15,145,76],[7,199,76],[33,253,76]]);
});

test('ゴールドの回数は1のみ省略。番号の有無には依存しない。スタンプの数字は押印後も残る',()=>{
  for(const goldDays of [0,1,2,9999])for(const memberNumber of [-1,100]){
    const list=render({mode:'gold',goldDays,memberNumber,stampDays:20});
    assert.equal(list.some(c=>c.cut===34),goldDays!==1);
    assert.equal(list.find(c=>c.cut===8).y,goldDays===1?316:334);
    assert.equal(list.filter(c=>c.cut===16).length,20);
    assert.equal(list.filter(c=>c.op==='stampNumber').length,20);
  }
  assert.equal(render({mode:'gold',stampMatches:false}).some(c=>c.op==='stampNumber'),false);
  assert.equal(render({mode:'gold',nextPurchased:true,continueButton:true}).some(c=>c.cut===9),false);
  const hidden=render({controls:false});
  assert.ok(hidden.some(c=>c.op==='portrait'));
  assert.ok(hidden.some(c=>c.op==='horizontal'));
  assert.equal(hidden.some(c=>c.op==='back'||c.cut===14||c.op==='action'),false);
});

test('期限は開始を含み終了を含まない。追加期間とスタンプの比較先を同時に更新する',()=>{
  const base={start:'2026-12-01T00:00',end:'2026-12-20T00:00',secondStart:'2026-12-20T00:00',
    secondEnd:'2027-01-19T00:00',finalEnd:'2027-02-18T00:00',stampEnd:'2026-12-20T00:00',eligible:true};
  const at=clock=>resolvePeriods({...base,clock});
  assert.equal(at(base.start).nextPurchased,true);
  assert.equal(at('2026-12-19T23:59').stampMatches,true);
  assert.equal(at('2026-12-19T23:59').renew,false);
  assert.equal(at(base.end).nextPurchased,false);
  assert.equal(at(base.end).stampMatches,false);
  assert.equal(+at(base.end).expires,+new Date(base.secondEnd));
  assert.equal(at('2027-01-16T00:00').renew,false);
  assert.equal(at('2027-01-16T00:01').renew,true);
  assert.equal(+at(base.secondEnd).expires,+new Date(base.finalEnd));
  assert.throws(()=>at('2026-02-29T01:30'));
  assert.throws(()=>resolvePeriods({...base,clock:base.start,secondEnd:''}));
});

test('フレーム、プレイ時間、期限の時刻と不正な入力',()=>{
  assert.deepEqual(playTime(1799),{playHours:0,playMinutes:0});
  assert.deepEqual(playTime(1800),{playHours:0,playMinutes:1});
  assert.deepEqual(playTime(1079999999),{playHours:9999,playMinutes:59});
  assert.deepEqual(playTime('１０８０００００００'),{playHours:10000,playMinutes:0});
  assert.deepEqual(playTime(2147483647),{playHours:19884,playMinutes:6});
  assert.deepEqual(playTime(2160000000),{playHours:20000,playMinutes:0});
  const largeFrames='99999999999999999999999999999999';
  assert.deepEqual(playTime(largeFrames),{playHours:String(BigInt(largeFrames)/108000n),playMinutes:Number((BigInt(largeFrames)/1800n)%60n)});
  assert.equal(card({mode:'gold',expiry:'2028-02-29',time:'19:12',unlock:false}).expires.getHours(),0);
  for(const values of [{mode:'gold',stampDays:21},{memberNumber:'1e2'},{userRank:''},{ratio:'custom',pixelWidth:99999},
    {ratio:'custom',pixelHeight:1600,pixelWidth:800},{safeMode:'manual',windowRatio:Infinity},
    {safeMode:'manual',insetBottom:-1},{scale:8},{mode:'gold',expiry:'2026-02-29'}]){
    assert.throws(()=>card(values),JSON.stringify(values));
  }
  assert.throws(()=>canvasSize({pixelWidth:7680,pixelHeight:3600},1));
  assert.equal(restoreState('{"memberNumber":30,"portrait":"../../outside"}').portrait,'default');
  assert.equal(restoreState('broken').ratio,'20:9');
});

test('桁間・右寄せ・下揃え・固定桁と九分割を切り抜き寸法から計算する',()=>{
  const cuts=Array.from({length:10},(_,i)=>({width:i===1?11:14,height:18}));
  assert.deepEqual(digitRun(cuts,0,11,145,116,-3,10),[{index:1,x:126,y:98},{index:1,x:134,y:98}]);
  assert.deepEqual(digitRun(cuts,0,1,100,95,-3,18,2).map(c=>[c.index,c.x]),[[0,78],[1,89]]);
  const pieces=ninePatch({x:4,y:12,width:64,height:65},{x:34,y:42,width:4,height:4},780,484);
  assert.equal(pieces.length,9);
  assert.deepEqual(pieces[4],[34,42,4,4,30,30,720,423]);
  assert.deepEqual(pieces[8],[38,46,30,31,750,453,30,31]);
  assert.throws(()=>verifyCut({naturalWidth:12,naturalHeight:32},{x:1,y:1,width:12,height:12}));
});

test('形態と別名で検索。共有アイコンは保持し、任意のURLや異なる版は受け入れない',()=>{
  const base={version:'16.0.3',revision:'4'.repeat(40),buildId:'jp-123'};
  const icon={id:5,form:0,name:'a',aliases:'以前の名前',icon:'Unit/uni100_m00.png'};
  const catalog=profileIndex({...base,icons:[icon,{...icon,form:1,name:'b',icon:'Unit/uni005_c00.png'}]});
  assert.deepEqual(filterProfiles(catalog.rows,'以前 ００５','1').map(r=>r.key),['5:1']);
  assert.equal(filterProfiles(catalog.rows,'b','0')[0].icon,icon.icon);
  assert.match(assetUrl(catalog,icon.icon),/^\/api\/asset\/Unit\/uni100_m00.png\?localBuild=jp-123&localRevision=4{40}$/);
  for(const bad of ['../','https://example.org/','Unit/other.png','Unit/uni001_f00.png?url=x']){
    assert.throws(()=>profileIndex({...base,icons:[{...icon,icon:bad}]}));
    assert.throws(()=>assetUrl(catalog,bad));
  }
  assert.throws(()=>profileIndex({...base,icons:[icon,icon]}));
  assert.throws(()=>profileIndex({...base,revision:'123',icons:[]}));
});

test('保存PNGの識別情報は描画外のiTXt。画素・圧縮済み画像本体はそのまま',async()=>{
  const source=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
  const out=Buffer.from(await (await markPng(new Blob([source]))).arrayBuffer());
  const n=out.readUInt32BE(33);
  assert.equal(out.subarray(37,41).toString(),'iTXt');
  assert.match(out.subarray(41,41+n).toString(),/Kenkou Battle Cats Simulator 非公式・作成画像/);
  assert.equal(out.readUInt32BE(41+n),crc32(out.subarray(37,41+n)));
  assert.deepEqual(Buffer.concat([out.subarray(0,33),out.subarray(45+n)]),source);
  await assert.rejects(()=>markPng(new Blob(['bad'])));
});

test('数字の長さによる見出しの重なりは座標を変えず、該当する入力だけに注意を出す',()=>{
  const club=Array.from({length:90},()=>({width:24}));
  club[20].width=19;club[77].width=74;club[34].width=36;
  const art={club:{cuts:club},figures:{cuts:Array.from({length:67},()=>({width:14}))}};
  assert.deepEqual(crowdedLabels(card({mode:'gold',medalCount:999,goldDays:99}),art),[]);
  assert.deepEqual(crowdedLabels(card({mode:'gold',medalCount:1111,goldDays:100}),art),['累積回数']);
  assert.deepEqual(crowdedLabels(card({mode:'gold',medalCount:9999,goldDays:9999}),art),['メダル数','累積回数']);
});

test('背景・上下帯・回転木枠は各面の等倍反復を保ち、縮尺と端末を変えても面を増やさない',t=>{
  const original = globalThis.document;
  t.after(() => { if (original) globalThis.document = original; else delete globalThis.document; });
  const make = () => {
    const log = [], turns = [];
    const noop = () => {};
    const ctx = {
      setTransform(...args) { turns.push(args); }, resetTransform: noop, translate: noop, scale: noop, rotate: noop,
      save: noop, restore: noop, fillRect: noop, putImageData: noop, getImageData: () => ({ data: [] }),
      drawImage(...args) { log.push(args); },
    };
    return { log, turns, getContext: () => ctx };
  };
  globalThis.document = { createElement: make };
  const art = {};
  const image = { naturalWidth: 512, naturalHeight: 512 };
  const cuts = Array.from({ length: 96 }, () => ({ x: 0, y: 0, width: 48, height: 48 }));
  for (let i = 50; i <= 54; i++) cuts[i] = { x: 64 * (i - 50), y: 1, width: 32, height: 33 };
  for (const [inner, outer] of [[60, 51], [61, 50], [62, 52], [63, 53], [64, 54]]) {
    cuts[inner] = { x: cuts[outer].x + 14, y: 15, width: 4, height: 4 };
  }
  for (const key of ['club', 'wood', 'figures', 'buttons']) art[key] = { image, cuts };
  const wood = art.wood.cuts = cuts.slice();
  cuts[1] = { x: 0, y: 0, width: 88, height: 88 };
  for (const [i, width, height] of [[0, 19, 55], [10, 477, 44], [11, 378, 48], [12, 378, 15]]) {
    wood[i] = { x: 0, y: 0, width, height };
  }
  art.medals = new Map([174, 175, 176, 177].map(id => [id, image]));
  art.defaultPortrait = { image, cut: { x: 0, y: 0, width: 110, height: 85 } };
  function renderWood(ratio, safeMode, scale) {
    const canvas = make();
    drawCard(canvas, card({ ratio, safeMode }), art, {}, null, scale);
    return canvas;
  }
  const output = renderWood('20:9', 'example', 1);
  const [field, x, y] = output.log[0];
  // 原点は124。左枠の下まで位相をずらさずに1周期（87）だけ延長する。
  assert.deepEqual([x, y, field.width, field.height], [37, 0, 1393, 697]);
  assert.equal(field.log.length, 16 * 8);
  assert.deepEqual(field.log[1].slice(5), [0, 87, 88, 88]);
  assert.deepEqual(field.log[8].slice(5), [87, 0, 88, 88]);
  const bands = output.log.filter(([src]) => src.height === 44);
  const strip = bands[0][0];
  assert.deepEqual(bands.map(row => row[2]), [-141, 737]);
  assert.equal(bands[1][0], strip);
  assert.deepEqual(strip.log.map(row => row[5]), [0, 477, 954]);
  const sides = output.log.slice(-2);
  assert.deepEqual(sides.map(row => row.slice(1)), [[-35, 0], [1340, 0]]);
  for (const [index, [side]] of sides.entries()) {
    const turn = index === 0 ? -1 : 1;
    assert.deepEqual([side.width, side.height, side.log.length], [159, 756, 8]);
    assert.deepEqual(side.log.slice(0, 4).map(row => row[4]), [15, 48, 48, 48]);
    assert.deepEqual(side.turns[0], [0, turn, -turn, 0, index === 0 ? 144 : 15, index === 0 ? 378 : 0]);
    assert.equal(side.turns[4][5] - side.turns[0][5], 378);
  }
  const layers = [field, strip, sides[0][0], sides[1][0]];
  const counts = layers.map(layer => layer.log.length);
  const zoom = renderWood('20:9', 'example', 4);
  for (const layer of layers) assert(zoom.log.some(([src]) => src === layer));
  assert.deepEqual(layers.map(layer => layer.log.length), counts);
  const narrow = renderWood('4:3', 'none', 1);
  assert.equal(narrow.log[0][0], field);
  assert.equal(narrow.log[0][1], 0);
  assert(!narrow.log.some(([src]) => src === layers[2] || src === layers[3]));
  const wide = renderWood('16:9', 'example', 2);
  for (const layer of layers) assert(wide.log.some(([src]) => src === layer));
});

test('架空カードの記録欄は旧上限を越えても十進の全桁を保持し、サイズは増やさない',()=>{
  const values={certificationRank:'１００',memberNumber:'１２３，４５６，７８９',userRank:'100000',medalCount:'10000',
    playHours:'10000',ownedCats:'10000',enemyCats:'10000',mode:'gold',goldDays:'10000',abyss177:'10000'};
  const wide=card(values);
  for(const [key,value] of Object.entries(values).filter(([k])=>k!=='mode')){
    assert.equal(wide[key],Number(value.normalize('NFKC').replace(/,/g,'')));
  }
  const exact='90071992547409931234567890123456';
  assert.equal(restoreState(JSON.stringify({userRank:exact})).userRank,exact);
  assert.equal(restoreState(JSON.stringify({userRank:30000})).userRank,30000);
  assert.equal(card({userRank:exact}).userRank,exact);
  assert.deepEqual(canvasSize(wide.screen),canvasSize(card().screen));
  const cuts=Array.from({length:90},()=>({width:14,height:18}));
  const code=cardCommands(wide).find(c=>c.length===8);
  const glyphs=digitRun(cuts,0,code.value,code.x,code.y,code.spacing,code.flags,code.length,code.maxWidth);
  assert.equal(glyphs.map(g=>g.index).join(''),'123456789');
  assert(glyphs[0].x>=code.x-code.maxWidth-1e-9);
  assert.equal(digitRun(cuts,0,1,100,95,-3,18,8).map(g=>g.index).join(''),'00000001');
  const rank=cardCommands(wide).find(c=>c.base===80);
  assert.equal(rank.value,100);
  assert.equal(digitRun(cuts,0,exact,100,95,-3,2,0,50).length,32);
  for(const bad of ['1e6','-2','3.1','1,00','Infinity','9'.repeat(33), '0'.repeat(65),9007199254740992]){
    assert.throws(()=>card({userRank:bad}),{key:'userRank'});
    assert.throws(()=>playTime(bad),{key:'frames'});
  }
  assert.throws(()=>card({playMinutes:60}),{key:'playMinutes'});
  assert.throws(()=>card({mode:'gold',stampDays:21}),{key:'stampDays'});
});
