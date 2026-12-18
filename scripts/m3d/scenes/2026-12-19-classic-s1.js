// 장면1: 고향을 떠나는 식구. 초가 마을을 뒤로하고 길을 따라 오른쪽(+x)으로 걸어감 — 아버지(지게)·어머니(머릿수건)·아들(보따리) 모두 rot -π/2(+x 쪽을 봄)
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, candle, curtain, scroll, pole, jige, rafter, stone, tuft, soban, flag, parrot, ladder, violin, corn } from './2026-12-19-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#e6dfcc', line: '#d8cfb6', tiles: 3, repeat: 5 }); K.backdrop(scene, { kind: 'country', seed: 1912 });
  thatch(K, scene, -7, -9, 0.8, 0.2); thatch(K, scene, -1.5, -11, 0.7, -0.1); thatch(K, scene, 6, -10, 0.75, 0.15); bare(K, scene, 3.5, -5, 1.1); bare(K, scene, -5.5, -4.5, 0.9);
  K.box(30, 0.04, 2.4, 0xd2c6a8, 0, 0.02, 0.2, scene); for (let i = 0; i < 12; i++) K.box(0.08, 0.3, 0.08, 0xa8a37a, -12 + i * 2.1, 0.15, -2.4 - (i % 3) * 0.6, scene);
  const jp = grp(K, scene, 6.8, 0, -1.6); K.cyl(0.25, 0.3, 2.8, 0x8a7357, 0, 1.4, 0, jp, 8); ball(K, jp, 0.42, 0x8a7357, 0, 3.0, 0, 1, 1.2, 1); [-0.14, 0.14].forEach(s => ball(K, jp, 0.06, 0x2e2e2c, s, 3.05, 0.35)); K.box(0.4, 0.06, 0.05, 0x2e2e2c, 0, 2.7, 0.33, jp);
  const F = K.person(scene, { x: 0.9, z: 0.1, rot: -Math.PI / 2, coat: 0xf0ece2, outfit: 'jeogori', pants: 0xd8d2c2, hair: 'topknot', beard: 'beard', eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 19021 }); whiten(K, F); jige(K, F);
  const Mo = K.person(scene, { x: -1.4, z: 0.5, rot: -Math.PI / 2, coat: 0xf3efe6, outfit: 'apron', skirt: 'long', skirtC: 0x9a958a, hair: 'kerchief', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 19022 }); const bk = ball(K, scene, 0.5, 0xb5a582, 0, 0, 0, 1.3, 0.7, 1); Mo.hold('L', bk, { at: [0, -0.3, 0.1] });
  const B = K.person(scene, { x: -3.4, z: 0.2, rot: -Math.PI / 2 + 0.4, scale: 0.68, coat: 0xe8e2d4, outfit: 'jeogori', pants: 0xbab3a0, hair: 'short', eyes: 'wide', brows: 'up', mouth: 'small', seed: 19023 }); whiten(K, B); const bd = ball(K, scene, 0.4, 0x8a867e, 0, 0, 0, 1.2, 0.9, 1); B.hold('R', bd, { at: [0, -0.35, 0] });
  const dust = [...Array(8)].map((_, i) => ball(K, scene, 0.12, 0xece8dc, -3 + i * 0.9, 0.15, 0.6, 1, 0.6, 1));
  const ct = []; for (let i = 0; i < 3; i++) { const g = grp(K, scene, -6 + i * 5, 9.5 + i * 0.5, -8); [0, 1, 2].forEach(k => ball(K, g, 0.9, 0xffffff, k * 0.9, (k % 2) * 0.3, 0, 1, 0.55, 0.4)); ct.push(g); }
  cam.position.set(-0.6, 3.3, 9.8); cam.lookAt(-0.6, 2.4, -0.5);
  return (t, ph) => { const s = Math.sin(ph), s2 = Math.sin(ph * 2); ct.forEach((g, i) => g.position.x += 0); ct.forEach((g, i) => g.position.x = -6 + i * 5 + 0.6 * Math.sin(ph + i)); dust.forEach((m, i) => { m.position.y = 0.15 + 0.12 * Math.abs(Math.sin(ph * 2 + i)); m.scale.x = 1 + 0.3 * Math.sin(ph + i); });
    F.pose({ bob: 0.04 * Math.abs(s2), lean: 0.18, headPitch: 0.1, headYaw: 0.1 * s, armL: { fwd: 0.9, out: 0.2, elbow: 1.5 }, armR: { fwd: 0.9, out: 0.2, elbow: 1.5 } });
    Mo.pose({ bob: 0.04 * Math.abs(Math.sin(ph * 2 + 1)), lean: 0.08, headYaw: -1.0 + 0.15 * s, headPitch: -0.05, armL: { fwd: 0.6, out: 0.15, elbow: 1.2 }, armR: { fwd: 0.2 * s2, out: 0.1, elbow: 0.3 } });
    B.pose({ bob: 0.05 * Math.abs(Math.sin(ph * 2 + 2)), headYaw: -1.1 + 0.2 * s, headPitch: 0.1, armL: { fwd: 0.3 * s2, out: 0.1, elbow: 0.3 }, armR: { fwd: 0.5, out: 0.1, elbow: 0.6 } }); }; }
