// 장면3: 1990년대 서울의 작은 강당 뒤쪽. 왼쪽 흰머리 노인 만득이(rot -π/2-0.6, 오른쪽 앞을 봄)가 조용히 이야기하고, 오른쪽 '나'(rot π/2+0.6)가 고개를 기울여 듣는다. 줄지은 접이의자, 꽃이 놓인 탁자
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0); K.ground(scene, { color: '#e4ded0', line: '#d2cab8', tiles: 6, repeat: 6 });
  K.box(26, 9, 0.2, 0xefebe2, 0, 4.5, -6, scene); [-6, -2, 2, 6].forEach(x => { K.box(2.4, 3.2, 0.1, 0xffffff, x, 4.6, -5.85, scene); K.box(0.08, 3.2, 0.14, 0x8a867e, x, 4.6, -5.8, scene); K.box(2.4, 0.08, 0.14, 0x8a867e, x, 4.6, -5.8, scene); });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) fchair(K, scene, -6 + c * 1.4 + (r % 2) * 0.3, -3.0 - r * 1.1, Math.PI);
  const tb = grp(K, scene, 5.2, 0, -1.8); K.box(2.4, 0.1, 1.0, 0xe8e4da, 0, 1.4, 0, tb); K.box(2.4, 1.3, 0.05, 0xf3f0e8, 0, 0.7, 0.5, tb); K.cyl(0.25, 0.2, 0.6, 0xb5d0d8, 0, 1.75, 0, tb, 12); const fl = [flower(K, tb, -0.1, 0, 0.9), flower(K, tb, 0.15, 0.1, 1.0), flower(K, tb, 0, -0.1, 0.8)]; fl.forEach(f => f.position.y = 1.7);
  const ban = K.box(6, 0.9, 0.05, 0xf8f6f0, 0, 7.4, -5.8, scene); 
  const M = K.person(scene, { x: -1.1, z: -0.4, rot: -Math.PI / 2 - 0.65, coat: 0x8a867e, outfit: 'sweater', pants: 0x45443f, hair: 'bald', eyes: 'narrow', brows: 'worried', mouth: 'open', glasses: true, seed: 20141 });
  const N = K.person(scene, { x: 1.2, z: -0.4, rot: Math.PI / 2 + 0.65, coat: 0x55534e, outfit: 'longcoat', skirt: 'pencil', skirtC: 0x45443f, hair: 'curly', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 20142 });
  const mo = K.motes(scene, { n: 18, box: [12, 6, 4], z0: -3, size: 0.06 });
  cam.position.set(0, 3.9, 7.2); cam.lookAt(0, 2.8, -1.4);
  return (t, ph) => { const s = Math.sin(ph); if (typeof mo === 'function') mo(t, ph); fl.forEach((f, i) => f.rotation.z = 0.05 * Math.sin(ph * 2 + i));
    M.pose({ headYaw: 0.15, headPitch: -0.12 + 0.06 * Math.sin(ph * 2), armL: { fwd: 0.3, out: 0.05, elbow: 0.5 }, armR: { fwd: 0.8 + 0.2 * s, out: 0.1, elbow: 1.2 } });
    N.pose({ headYaw: -0.1, headTilt: -0.15, headPitch: -0.05, armL: { fwd: 0.6, out: 0.05, elbow: 1.5 }, armR: { fwd: 0.6, out: 0.05, elbow: 1.5 } }); }; }
