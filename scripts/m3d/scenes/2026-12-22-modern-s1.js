// 장면1: 들판 끝 돌 우물. 에드나(왼쪽, rot -π/2-0.4)가 국자로 물을 떠 건네고, 소녀(오른쪽, rot π/2+0.5)가 두 손으로 받아 마신다. 산울타리·젖소 두 마리·들꽃
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0f4f2, fog: [0xecf0ee, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d4dcc8', line: '#c0c8b2', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2212 });
  const W = L.well(K, scene, 0, -2.0, 1.0); L.hedge(K, scene, -9, 9, -6.5, 1.5); L.cow(K, scene, -5.5, -5.2, 0.3, 0.9); L.cow(K, scene, 5.8, -6.0, Math.PI - 0.4, 0.85); [[-3.5, -1], [3.8, -1.4], [4.6, -0.6], [-4.2, -2.4]].forEach(([x, z], i) => L.flower(K, scene, x, z, 0.6 + 0.1 * i)); L.stone(K, scene, 2.2, -3.4);
  const E = K.person(scene, { x: -1.4, z: -0.6, rot: -Math.PI / 2 - 0.45, coat: 0x7a8a9a, outfit: 'apron', skirt: 'a', skirtC: 0x5a6470, hair: 'bob', hairC: 0x4a3a30, eyes: 'oval', brows: 'up', mouth: 'smile', seed: 22221 });
  const G = K.person(scene, { x: 1.0, z: -0.3, rot: Math.PI / 2 + 0.5, coat: 0x9aa4b4, outfit: 'coat', skirt: 'pleat', skirtC: 0x7a7a8a, hair: 'braid', hairC: 0x8a6a4a, eyes: 'closed', brows: 'flat', mouth: 'small', scale: 0.66, seed: 22222 });
  const ladle = new THREE.Group(); K.cyl(0.03, 0.03, 0.9, 0x8a7357, 0, 0.2, 0, ladle, 6); K.cyl(0.16, 0.1, 0.14, 0xb8b4ac, 0, -0.3, 0, ladle, 10); E.hold('R', ladle, { at: [0, -0.1, 0.1], rot: [0.4, 0, 0] });
  cam.position.set(0.2, 3.0, 6.4); cam.lookAt(-0.1, 1.6, -1.0);
  return (t, ph) => { const s = Math.sin(ph); W.w.material.color.setScalar(0.7 + 0.04 * s);
    E.pose({ lean: 0.15, headPitch: 0.25, armR: { fwd: 1.2, out: 0.15, elbow: 0.4 }, armL: { fwd: 0.2, out: 0.1, elbow: 0.4 } });
    G.pose({ headPitch: -0.2 + 0.05 * s, armL: { fwd: 1.2, out: -0.1, elbow: 1.3 }, armR: { fwd: 1.2, out: -0.1, elbow: 1.3 } }); }; }
