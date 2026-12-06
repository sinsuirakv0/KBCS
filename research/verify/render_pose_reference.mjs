// 原本ARM64の姿勢資料をKBCSの解析表示にも使う。
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { parseImgCut, parseMaModel, parseMaAnim, createMotionProject, buildNativeDrawPackets } from '../../ui/src/features/motion/motion-engine.js';
import { motionAlpha, NativeWebGLRenderer } from '../../ui/src/features/motion/native-webgl-renderer.js';

const fixtureUrl = new URL('../../native/kbcs-core/tests/pose-vectors.json', import.meta.url);
const reference = JSON.parse((await readFile(fixtureUrl, 'utf8')).replace(/^\uFEFF/, ''));
const renderer = { packetCapacity: 0, gl: { bindBuffer() {}, bufferData() {} } };
NativeWebGLRenderer.prototype.ensurePacketCapacity.call(renderer, 2);
assert.deepEqual([...renderer.indexData.slice(0, 12)], [
  ...reference.triangleIndices, ...reference.triangleIndices.map(index => index + 4),
]);
let checked = 0;
for (const { stem, input, vectors } of reference.cases) {
  const project = {
    imgcut: parseImgCut(input.cut),
    model: parseMaModel(input.model),
    motions: { main: parseMaAnim(input.animation) },
    image: { width: 4096, height: 4096 },
  };
  for (const { frame, loop, facing, packets } of vectors) {
    const { packets: actual, parts } = buildNativeDrawPackets(project, 'main', frame, { loop, facing });
    const cuts = new Map(parts.map(part => [part.index, part.imageIndex]));
    assert.deepEqual(actual.map(packet => ({
      part: packet.partIndex, cut: cuts.get(packet.partIndex), blend: packet.blendMode,
      opacity: packet.opacity, points: packet.positions.map(value => value || 0),
    })), packets, [stem, frame, loop, facing].join(' / '));
    checked += 1;
  }
}
console.log(checked + '姿勢の頂点・cut・不透明度・合成とWebGLの三角形分割がARM64資料と一致しました。');

// 各アトラスでcutの妥当性を判定し、全画像指定では無効番号を参照しない。
const images = [{ width: 24, height: 15 }, { width: 18, height: 10 }];
const textures = [
  { image: images[0], imgcut: parseImgCut("[imgcut]\n0\ntexture\n1\n2,3,4,5") },
  { image: images[1], whole: true },
];
const project = createMotionProject({
  textures,
  model: parseMaModel("[mamodel]\n1\n2\n-1,0,0,0,0,0,0,0,100,100,0,-20,0\n-1,1,-5,1,0,0,0,0,100,100,0,510,2\n100,360,255"),
  motions: { main: parseMaAnim("[maanim]\n0\n0") },
});
const { packets } = buildNativeDrawPackets(project, "main", 0);
assert.deepEqual(packets.map(packet => packet.image), images);
assert.deepEqual(packets.map(packet => packet.opacity * 255), [-20, 510]);
assert.deepEqual(packets[1].positions, [0,0,0,10,18,10,18,0]);
assert.deepEqual(packets[1].uvs, [0,0,0,1,1,1,1,0]);
assert.deepEqual(buildNativeDrawPackets({ ...project, groupZero: true }, "main", 0).packets.map(packet => packet.partIndex), [0]);
assert.deepEqual(buildNativeDrawPackets({ ...project, groupZero: true, directTexture: 1 }, "main", 0).packets.map(packet => packet.image), [images[1], images[1]]);
assert.deepEqual(motionAlpha(-20 / 255), { opacity: -20 / 255, rgbOpacity: -5100 / 65025 });
