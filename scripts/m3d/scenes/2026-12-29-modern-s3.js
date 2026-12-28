// 「우리들의 행복한 시간」 장면3: 맑은 겨울 아침, 구치소 높은 회색 담장과 철문. 유정(긴 외투·연필치마·긴 머리)과 고모 수녀가 철문 쪽으로 비스듬히 걸어감(rot 0.35·0.25, 고개 서로 돌려 옆얼굴, 제자리 걸음). 앙상한 가로수·날아가는 새
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f2ee, fog: [0xeeeeea, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.05); K.ground(scene, { color: '#dcdad4', line: '#cecbc4', tiles: 5, repeat: 6 });
  L.prisonWall(K, scene, -14, -1.8, -6, 5.5); L.prisonWall(K, scene, 1.8, 14, -6, 5.5); L.steelGate(K, scene, 0, -6.1, 3.6, 4.6); L.bare(K, scene, -4.6, -2.6, 0.9); L.bare(K, scene, 4.4, -3.2, 0.85); L.pole(K, scene, 2.6, -4.6, 4.5); L.stone(K, scene, -2.4, 1.6, 0.35);
  const Y = K.person(scene, { x: 0.7, z: 0.8, rot: 0.4, coat: 0x6a5a56, outfit: 'longcoat', skirt: 'pencil', skirtC: 0x2e2e32, hair: 'long', hairC: 0x161616, eyes: 'oval', brows: 'flat', mouth: 'small', seed: 29081, scale: 0.95 });
  const N = K.person(scene, { x: -0.8, z: 0.6, rot: 0.25, coat: 0x2a2a2e, outfit: 'longcoat', skirt: 'long', skirtC: 0x2a2a2e, hair: 'kerchief', hairC: 0x2a2a2e, scarf: 0xf4f2ee, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 29082, scale: 0.9 });
  const b1 = K.bird(scene, { cx: 0, cy: 9, cz: -12, rx: 7, rz: 2, s: 0.8 }); const b2 = K.bird(scene, { cx: 3, cy: 10, cz: -14, rx: 5, rz: 3, s: 0.6 });
  cam.position.set(1.6, 3.3, 8.2); cam.lookAt(0.0, 2.4, -2.6);
  return (t, ph) => { b1.update(ph); b2.update(ph + 2); const w = Math.sin(ph * 2);
    Y.pose({ bob: 0.035 * Math.abs(w), headYaw: 0.9, armL: { fwd: 0.25 * w, elbow: 0.3 }, armR: { fwd: -0.25 * w, elbow: 0.3 } });
    N.pose({ bob: 0.035 * Math.abs(w), headYaw: -0.8, armL: { fwd: 0.6, elbow: 1.5 }, armR: { fwd: 0.6, elbow: 1.5 } }); }; }
