// 「완장」 대표: 저수지 둑. 완장 찬 종술(rot π+0.5, 카메라·오른쪽)이 낚시꾼을 손가락으로 가리키며 쫓고, 오른쪽 낚시꾼(rot π/2+0.4, 종술 쪽을 돌아봄)이 허리 숙여 낚싯대를 걷는다. 물결·갈대·새 움직임
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0f2f0, fog: [0xeceeec, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#dcd6c2', line: '#cec6ae', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'shore', seed: 2441 });
  const sea = L.seaWater(K, scene, -3.0, 0xb8c6c8, 14); const rd = L.reeds(K, scene, -5.6, -2.2, 10); const rd2 = L.reeds(K, scene, 5.8, -2.6, 8); L.pine(K, scene, -7.5, -5, 1.1);
  const J = K.person(scene, { x: -1.2, z: 0.6, rot: Math.PI + 0.5, coat: 0x4a5040, outfit: 'longcoat', hair: 'short', hairC: 0x1e1e1e, eyes: 'narrow', brows: 'stern', mouth: 'smile', seed: 24411 }); L.armband(K, J, 'L');
  const F = K.person(scene, { x: 2.6, z: -0.6, rot: Math.PI / 2 + 0.5, coat: 0x9a8a6a, outfit: 'vest', sleeve: 0xe8e4d8, hair: 'fedora', hairC: 0x3a3a3a, eyes: 'wide', brows: 'worried', mouth: 'open', glasses: true, seed: 24412 });
  const rod = L.grp(K, scene, 0, 0, 0); const rm = K.cyl(0.025, 0.04, 3.4, 0x5a4a36, 0, 0, 0, rod, 6); F.hold('R', rod, { at: [0, -0.1, 0], rot: [1.2, 0, 0] });
  K.box(0.7, 0.4, 0.4, 0x6e8aa0, 3.6, 0.2, 0.4, scene); const b1 = K.bird(scene, { cx: 0, cy: 7, cz: -12, rx: 6, rz: 2, s: 0.8 });
  cam.position.set(0.4, 3.6, 10.0); cam.lookAt(0.4, 2.0, -1.0);
  return (t, ph) => { const s = Math.sin(ph); sea.update(ph); rd.update(ph); rd2.update(ph); b1.update(ph);
    J.pose({ headYaw: 0.25 * s, headPitch: -0.12, armL: { fwd: 0.15, out: 0.25, elbow: 0.5 }, armR: { fwd: 1.45 + 0.12 * s, out: 0.1, elbow: 0.15, point: true } });
    F.pose({ lean: 0.35 + 0.08 * s, headYaw: -0.6, headPitch: -0.2, armR: { fwd: 0.9 + 0.3 * s, out: 0.1, elbow: 0.6 }, armL: { fwd: 0.8, out: 0.1, elbow: 0.9 } }); }; }
