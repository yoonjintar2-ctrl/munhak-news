// 『허삼관 매혈기』 대표: 강가 버드나무 아래 세 사내가 사발로 강물을 마심. 허삼관(가운데 rot π-0.3, 카메라 쪽), 아방(왼쪽 쪼그림 rot π+0.5), 근룡(오른쪽 rot π-0.7). 물결·버들가지·배
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0eee6, fog: [0xecebe2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0dac8', line: '#d2ccb8', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2711 });
  const st = L.stream(K, scene, -3.4, 30); L.bridge(K, scene, 5.5, -6.5, 6); const w1 = L.willow(K, scene, -5.4, -1.6, 1.0); L.boat(K, scene, -1.5, -4.0, 0.2); L.stone(K, scene, 3.4, 0.8, 0.5);
  const H = K.person(scene, { x: 0, z: 0.4, rot: Math.PI - 0.35, coat: 0x6a7480, outfit: 'vest', sleeve: 0xe8e4da, hair: 'short', hairC: 0x1a1a1a, eyes: 'closed', brows: 'flat', mouth: 'open', seed: 27111 });
  const A = K.person(scene, { x: -2.4, z: -0.6, rot: Math.PI + 0.6, coat: 0x8a8070, outfit: 'coat', hair: 'cap', hairC: 0x2a2a2a, eyes: 'wide', brows: 'up', mouth: 'smile', seed: 27112, scale: 0.95 });
  const G = K.person(scene, { x: 2.5, z: -0.4, rot: Math.PI - 0.8, coat: 0x4a5058, outfit: 'sweater', hair: 'bald', eyes: 'narrow', brows: 'thick', mouth: 'frown', seed: 27113 });
  const b1 = L.bowl(K, scene, 0, 0, 0, 0.2); H.hold('R', b1, { at: [0, 0.05, 0.12] }); const b2 = L.bowl(K, scene, 0, 0, 0, 0.2); A.hold('R', b2, { at: [0, 0.05, 0.12] }); const b3 = L.bowl(K, scene, 0, 0, 0, 0.2); G.hold('L', b3, { at: [0, 0.05, 0.12] });
  cam.position.set(0.3, 3.4, 8.8); cam.lookAt(0, 2.1, -1.2);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); st(u); w1.br.forEach((b, i) => b.rotation.z = 0.08 * Math.sin(ph + i * 0.7));
    const d1 = K.win(ph, 0.05, 0.45, 0.1), d2 = K.win(ph, 0.35, 0.75, 0.1), d3 = K.win(ph, 0.6, 0.98, 0.1);
    H.pose({ headPitch: 0.35 * d1 - 0.05, armR: { fwd: 0.9 + 0.7 * d1, out: -0.15, elbow: 1.7 - 0.5 * d1 }, armL: { fwd: 0.1, elbow: 0.3 }, lean: -0.05 * d1 });
    A.pose({ headPitch: 0.35 * d2, armR: { fwd: 0.9 + 0.7 * d2, out: -0.15, elbow: 1.7 - 0.5 * d2 }, armL: { fwd: 0.4, elbow: 1.2 } });
    G.pose({ headPitch: 0.35 * d3, armL: { fwd: 0.9 + 0.7 * d3, out: -0.15, elbow: 1.7 - 0.5 * d3 }, armR: { fwd: 0.2, elbow: 0.5 }, headYaw: 0.1 * s }); }; }
