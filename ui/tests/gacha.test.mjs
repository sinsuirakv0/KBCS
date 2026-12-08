import assert from 'node:assert/strict';
import test from 'node:test';
import {gachaBanner,gachaSeriesBanners,latestGachas} from '../gacha.js';

test('シリーズ別では国内版を優先し、海外版だけの一覧では最新IDを選ぶ',()=>{
  const old={kind:'R',series:65,id:997,category:'seasonal',banner:'Image/gatya_bnr997.png'};
  const domestic={...old,id:1074,banner:'Image/gatya_bnr1074.png'};
  const overseas={...old,id:1076,category:'overseas',banner:null};
  const olderOverseas={...overseas,id:880};
  const sets=[overseas,old,domestic,olderOverseas];

  assert.deepEqual(latestGachas(sets),[domestic]);
  assert.deepEqual(latestGachas([...sets].reverse()),[domestic]);
  assert.deepEqual(latestGachas([overseas,olderOverseas]),[overseas]);
  assert.equal(gachaSeriesBanners(sets)(old),domestic.banner);
  assert.match(gachaBanner(old,domestic.banner),/gatya_bnr997\.png/);
  assert.equal(gachaBanner(overseas,domestic.banner),'');
});
