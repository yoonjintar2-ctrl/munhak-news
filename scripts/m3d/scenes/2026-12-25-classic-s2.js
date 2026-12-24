// 장면2: 눈 덮인 고갯길. 진행 방향 -x(왼쪽), 모두 rot +π/2. 보따리 진 늙은 조신, 아내, 아이 둘. 눈 내림, 나무
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f2ee, fog: [0xeeeeea, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.05); K.ground(scene, { color: '#eceae4', line: '#dedcd4', tiles: 3, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2503 });
  L.bare(K, scene, -6.5, -3.5, 1.2); L.bare(K, scene, 6.8, -4.5, 1.0); L.pine(K, scene, 4.5, -6.5, 1.2); L.rock(K, scene, -3.8, 2.2, 0.8, 0x8a8680); L.tuft(K, scene, 2.6, 2.4, 1);
  const F = K.person(scene, { x: 1.8, z: 0.2, rot: Math.PI / 2 + 0.25, coat: 0x9a9080, outfit: 'coat', hair: 'topknot', hairC: 0xd8d8d4, eyes: 'narrow', brows: 'worried', mouth: 'frown', beard: 'beard', seed: 25031 }); L.bundle(K, F, 0xc8c0b0);
  const W = K.person(scene, { x: -1.6, z: 0.6, rot: Math.PI / 2 + 0.3, coat: 0xc8bca8, outfit: 'apron', skirt: 'long', skirtC: 0x6a6458, hair: 'kerchief', hairC: 0xe8e4dc, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 25032 });
  const C1 = K.person(scene, { x: 0.1, z: 0.9, rot: Math.PI / 2 + 0.3, scale: 0.6, coat: 0x6a5a4a, outfit: 'jeogori', hair: 'braid', hairC: 0x222222, eyes: 'dot', brows: 'worried', mouth: 'small', seed: 25033 });
  const C2 = K.person(scene, { x: -3.2, z: 1.0, rot: Math.PI / 2 + 0.3, scale: 0.55, coat: 0x4a5a6a, outfit: 'coat', hair: 'short', hairC: 0x222222, eyes: 'dot', brows: 'flat', mouth: 'line', seed: 25034 });
  const sn = L.snowfall(K, scene, 40, [-8, 6, -4, 4]);
  cam.position.set(0.4, 3.2, 8.4); cam.lookAt(-0.2, 1.8, -0.4);
  return (t, ph) => { const u = (ph / 6.283) % 1; sn(u, 0.8); const w = Math.sin(ph * 2);
    F.pose({ headPitch: -0.2, lean: -0.15, bob: 0.04 * Math.abs(w), armL: { fwd: 0.4 * w, elbow: 0.5 }, armR: { fwd: 0.8, out: -0.1, elbow: 0.7 } });
    W.pose({ headPitch: -0.15, headYaw: -0.3 * Math.max(0, Math.sin(ph)), bob: 0.04 * Math.abs(Math.cos(ph * 2)), armR: { fwd: 0.5, out: -0.1, elbow: 0.3 }, armL: { fwd: -0.3 * w, elbow: 0.3 } });
    C1.pose({ headPitch: 0.1, bob: 0.03 * Math.abs(w), armL: { fwd: 0.6, elbow: 0.2 }, armR: { fwd: 0.6, out: 0.1, elbow: 0.2 } });
    C2.pose({ headYaw: 0.3 * Math.sin(ph), bob: 0.03 * Math.abs(Math.cos(ph * 2)), armL: { fwd: 0.4 * w, elbow: 0.3 }, armR: { fwd: -0.4 * w, elbow: 0.3 } }); }; }
