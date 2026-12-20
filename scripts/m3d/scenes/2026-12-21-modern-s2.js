// 장면2: 서울의 작은 아파트 부엌. 배가 부른 '나'(rot π/2+0.4... 왼쪽 창을 봄)가 식탁에 앉아 배에 손을 얹고 창밖을 본다. 국수 그릇·화분·냉장고, 커튼이 흔들림
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0); K.ground(scene, { color: '#e8e2d4', line: '#d8d0bc', tiles: 6, repeat: 6 });
  K.box(26, 9, 0.2, 0xf0ede6, 0, 4.5, -4.5, scene); const win = grp(K, scene, -3.0, 0, -4.35); K.box(3.0, 2.4, 0.05, 0xdde4e8, 0, 4.0, 0, win); K.box(0.1, 2.4, 0.1, 0x8a867e, 0, 4.0, 0.03, win); [[-2.2, 0.8], [-1.0, 1.2], [0.4, 0.7], [1.2, 1.4]].forEach(([x, h]) => K.box(0.8, h, 0.04, 0xb8bcc0, x, 3.0 + h / 2, -0.3, win));
  const cu = curtain(K, scene, -4.8, 5.3, -4.2, 2.8, 3, 1);
  fridge(K, scene, 4.4, -3.6); K.box(3.0, 1.6, 1.0, 0xd8d2c2, 1.8, 0.8, -3.8, scene); K.box(3.0, 0.08, 1.0, 0x8a867e, 1.8, 1.62, -3.8, scene);
  table(K, scene, 0, -0.6, 2.6, 1.6); chair(K, scene, 1.5, -0.6, -Math.PI / 2); bowl(K, scene, 0.4, 1.56, -0.4, 0.38); K.box(0.04, 0.02, 0.6, 0x55534e, 0.85, 1.6, -0.4, scene);
  const pt = grp(K, scene, -0.8, 1.56, -1.0); K.cyl(0.22, 0.16, 0.36, 0xb06a4a, 0, 0.18, 0, pt, 10); [0, 1, 2, 3].forEach(i => ball(K, pt, 0.14, 0x6f7f5a, 0.12 * Math.cos(i * 1.6), 0.5 + i * 0.05, 0.12 * Math.sin(i * 1.6), 1, 1.6, 0.6));
  const N = K.person(scene, { x: 1.7, z: -0.6, rot: Math.PI / 2 + 0.3, coat: 0xa8b0b0, outfit: 'sweater', skirt: 'long', skirtC: 0x55534e, hair: 'bob', eyes: 'oval', brows: 'flat', mouth: 'small', seed: 21421 });
  const bel = ball(K, scene, 0.42, 0xa8b0b0, 1.25, 2.0, -0.45, 1, 1.05, 1);
  cam.position.set(2.4, 3.8, 6.6); cam.lookAt(-0.2, 2.4, -1.2);
  return (t, ph) => { const s = Math.sin(ph); if (typeof cu === 'function') cu(ph); pt.rotation.z = 0.03 * s;
    N.pose({ headYaw: 0.25 + 0.06 * s, headPitch: 0.05, headTilt: 0.08, armL: { fwd: 0.6, out: -0.1, elbow: 1.2 }, armR: { fwd: 0.45 + 0.05 * s, out: -0.1, elbow: 1.3 } }); }; }
