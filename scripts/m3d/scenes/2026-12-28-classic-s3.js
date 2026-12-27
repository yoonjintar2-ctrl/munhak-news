// 장면3: 궁 안 대청. 김생 누움(머리 -x), 회산군 부인(rot π-0.2, 카메라 쪽) 곁에 앉아 내려다봄, 문가 영영(rot π/2+0.3, 왼쪽 김생 봄) 편지를 떨어뜨림. 촛불·병풍, 편지 낙하
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0ebe0, fog: [0xece7dc, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2d2b0', line: '#d4c4a2', tiles: 5, repeat: 6 });
  K.box(30, 12, 0.2, 0xece4d4, 0, 6, -5.0, scene); L.folding(K, scene, -1.4, 0, -4.4, 6, 0.9, 3.0); L.paperWin(K, scene, 4.6, 3.2, -4.8, 2.2, 2.6);
  K.box(4.2, 0.18, 1.8, 0xe8d8e0, -1.6, 0.09, 0.4, scene); const c1 = L.candle(K, scene, -4.4, 0, -1.4); const c2 = L.candle(K, scene, 1.6, 0, -2.6);
  const G = L.lying(K, scene, -1.4, 0.35, 0.4, Math.PI / 2, { coat: 0xf2f0ea, outfit: 'durumagi', hair: 'topknot', hairC: 0x141414, eyes: 'closed', brows: 'worried', mouth: 'line', seed: 28041 });
  const B = K.person(scene, { x: -1.0, z: -0.9, rot: Math.PI - 0.2, coat: 0x7a6a7a, outfit: 'jeogori', skirt: 'chima', skirtC: 0x4a3e4e, hair: 'bun', hairC: 0x2a2a2a, eyes: 'narrow', brows: 'worried', mouth: 'small', seed: 28042, scale: 0.95 }); B.root.position.y = -0.9;
  const Y = K.person(scene, { x: 3.0, z: 0.2, rot: Math.PI / 2 + 0.35, coat: 0xf0e6dc, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6a5a48, hair: 'braid', hairC: 0x161616, eyes: 'oval', brows: 'worried', mouth: 'small', seed: 28043 });
  const lt = L.letter(K); scene.add(lt); lt.rotation.x = -1.2;
  cam.position.set(0.6, 3.8, 7.6); cam.lookAt(0.2, 1.4, -0.8);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); c1(ph); c2(ph);
    const q = Math.min(1, u * 1.6); lt.position.set(2.5 - 0.3 * q, 1.7 - 1.6 * q, 0.5); lt.rotation.z = 0.6 * q;
    B.pose({ headPitch: -0.35, headYaw: 0.2 * s, armL: { fwd: 0.8, elbow: 1.4 }, armR: { fwd: 0.6, elbow: 1.2 } });
    Y.pose({ headPitch: -0.2, headYaw: 0.3, armR: { fwd: 0.9 - 0.4 * q, elbow: 0.5 }, armL: { fwd: 0.3, elbow: 1.2 } });
    G.pose({ headYaw: 0.1 * s }); }; }
