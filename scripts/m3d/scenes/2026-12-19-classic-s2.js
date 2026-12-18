// 장면2: 집이 사라진 옛 마을 빈터. 썩은 서까래·주춧돌 사이에 사내 홀로(정면 약간 왼쪽, 고개 숙임), 마른 풀 흔들림, 까마귀
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, candle, curtain, scroll, pole, jige, rafter, stone, tuft, soban, flag, parrot, ladder, violin, corn } from './2026-12-19-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#e4dcc6', line: '#d4c9ad', tiles: 3, repeat: 5 }); K.backdrop(scene, { kind: 'country', seed: 1931 });
  [[-4.2, -1.8], [-2.6, -1.8], [-1.0, -1.8], [-4.2, -3.4], [-1.0, -3.4], [2.4, -2.6], [4.0, -2.6], [2.4, -4.2], [4.0, -4.2], [-3.4, 1.6], [3.6, 1.0]].forEach(([x, z], i) => stone(K, scene, x, z, 0.38 + (i % 3) * 0.06));
  rafter(K, scene, -2.4, -0.4, 4.2, 0.3, 0.06); rafter(K, scene, 2.8, 0.6, 3.6, -0.6, 0.0); rafter(K, scene, -0.8, -3.0, 3.0, 1.2, 0.0); const lean = K.cyl(0.12, 0.15, 3.2, 0x7d6a55, 3.4, 1.2, -3.0, scene, 7); lean.rotation.z = 0.55; K.cyl(0.14, 0.16, 1.6, 0x6e5f4b, 4.1, 0.8, -3.4, scene, 7);
  const wl = grp(K, scene, -4.8, 0, -4.6, 0.2); K.box(3.0, 1.2, 0.5, 0xcfc6b0, 0, 0.6, 0, wl); K.box(1.4, 0.6, 0.5, 0xcfc6b0, -0.6, 1.5, 0, wl); for (let i = 0; i < 5; i++) ball(K, wl, 0.3, 0xb3aea2, -1.2 + i * 0.6, 0.15, 0.5, 1, 0.7, 1);
  const pot = K.cyl(0.5, 0.35, 0.8, 0x7d6a55, 1.2, 0.4, -1.0, scene, 12); pot.rotation.z = 1.3; K.cyl(0.5, 0.5, 0.06, 0x55493a, 0.8, 0.5, -1.0, scene, 12).rotation.z = 1.3;
  const tf = []; [[-1.8, 1.4], [1.2, 1.8], [-3.0, -0.6], [0.6, -2.2], [2.0, 0.1], [-0.4, 2.4], [4.4, 2.0], [-4.6, 0.4], [3.0, -1.2]].forEach(([x, z], i) => tf.push(tuft(K, scene, x, z, 0.6 + (i % 3) * 0.15)));
  bare(K, scene, 5.8, -5.5, 1.2);
  const P = K.person(scene, { x: 0.3, z: 0.6, rot: Math.PI - 0.35, coat: 0x6e6a5e, outfit: 'durumagi', pants: 0xd8d2c2, hair: 'fedora', beard: 'mustache', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 19031 });
  const bd = ball(K, scene, 0.45, 0xd8d2c2, 0, 0, 0, 1.3, 0.8, 1); P.hold('L', bd, { at: [0, -0.35, 0] });
  const cw = grp(K, scene, 0, 7.5, -6); ball(K, cw, 0.3, 0x2e2e2c, 0, 0, 0, 1.6, 0.8, 0.8); const wa = K.box(1.6, 0.05, 0.4, 0x2e2e2c, 0, 0.05, 0, cw);
  cam.position.set(0.4, 3.6, 8.6); cam.lookAt(0.2, 2.2, -0.8);
  return (t, ph) => { const s = Math.sin(ph); tf.forEach((g, i) => g.rotation.z = 0.15 * Math.sin(ph * 2 + i)); cw.position.x = -6 + 12 * (ph / 6.283); cw.position.y = 7.5 + 0.4 * Math.sin(ph * 2); wa.rotation.x = 0.6 * Math.sin(ph * 8);
    P.pose({ headPitch: -0.4 + 0.05 * s, headYaw: 0.15 * Math.sin(ph * 0.5 + 1), lean: 0.06, armL: { fwd: 0.15, out: 0.08, elbow: 0.3 }, armR: { fwd: 0.12 + 0.05 * s, out: 0.1, elbow: 0.25 } }); }; }
