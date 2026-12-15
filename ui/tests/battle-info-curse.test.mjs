import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {unitInfoInput} from '../battle-info.js';

const manifest = JSON.parse(readFileSync(new URL('../images/native-combo/manifest.json', import.meta.url)));

test('戦闘情報では古代の呪い無効と耐性を別の図鑑行・画像で表示する', () => {
  const member = {form:2,level:60,plus:0,talents:[],orbs:[]};
  for (const [resistance,expected] of [[0,[]],[60,[109]],[100,[116]]]) {
    const form = {index:2,attackType:'単体',targets:[],abilities:[{key:'curse-immune',resistance}]};
    const input = unitInfoInput({forms:[form],talents:[]},member,manifest);
    const cuts = [30,42].filter(id => input.abilities[id]).map(id => manifest.abilities[id][5]);
    assert.deepEqual(cuts,expected);
  }
});
