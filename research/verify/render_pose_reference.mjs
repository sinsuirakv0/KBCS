// 原本ARM64の姿勢資料をKBCSの解析表示にも使う。
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { parseImgCut, parseMaModel, parseMaAnim, buildNativeDrawPackets } from '../../ui/src/features/motion/motion-engine.js';
import { NativeWebGLRenderer } from '../../ui/src/features/motion/native-webgl-renderer.js';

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
