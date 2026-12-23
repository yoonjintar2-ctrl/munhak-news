// 장면3: 가뭄으로 바닥이 갈라진 저수지 둑. 완장 찬 종술(rot π-0.2)이 고개를 떨구고, 부월(rot π/2+0.3? → 종술 쪽 왼쪽을 봄 rot π/2+0.7)이 그의 팔을 잡고 타이름. 마른 갈대 흔들림, 새, 남은 물웅덩이 물결
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.05); K.ground(scene, { color: '#ddd4bc', line: '#cfc4a8', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2471 });
  L.cracked(K, scene, 0, -6.5, 22, 7); const pool = L.seaWater(K, scene, -11, 0xc0ccce, 6, 10, 3); const rd = L.reeds(K, scene, -5.4, -2.0, 10, 0xa89a78); const rd2 = L.reeds(K, scene, 5.2, -2.4, 9, 0xa89a78); L.bare(K, scene, 7.4, -4.5, 1.1);
  const J = K.person(scene, { x: -0.8, z: 0.4, rot: Math.PI - 0.35, coat: 0x4a5040, outfit: 'longcoat', hair: 'short', hairC: 0x1e1e1e, eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 24711 }); L.armband(K, J, 'L');
  const B = K.person(scene, { x: 0.8, z: 0.7, rot: Math.PI / 2 + 0.85, coat: 0xd8c8b0, outfit: 'coat', skirt: 'tiered', skirtC: 0x7a6a5a, hair: 'ponytail', hairC: 0x2a2a2a, eyes: 'oval', brows: 'worried', mouth: 'small', seed: 24712 });
  const b1 = K.bird(scene, { cx: -2, cy: 7, cz: -12, rx: 5, rz: 2, s: 0.8 });
  cam.position.set(0.2, 3.3, 7.6); cam.lookAt(0, 2.0, -0.8);
  return (t, ph) => { const s = Math.sin(ph); pool.update(ph); rd.update(ph); rd2.update(ph); b1.update(ph);
    J.pose({ headPitch: 0.35 + 0.06 * s, lean: 0.05, armL: { fwd: 0.1, out: 0.1, elbow: 0.3 }, armR: { fwd: 0.05, out: 0.1, elbow: 0.4 } });
    B.pose({ headTilt: 0.1 * s, headPitch: 0.05, lean: 0.08, armR: { fwd: 1.1 + 0.1 * s, out: -0.1, elbow: 0.6 }, armL: { fwd: 0.9, out: 0.0, elbow: 1.5 + 0.2 * s } }); }; }
