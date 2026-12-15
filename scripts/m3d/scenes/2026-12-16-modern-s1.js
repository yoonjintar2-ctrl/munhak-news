// 『남자의 자리』 장면1: 저녁 책상. 단발머리 작가(정면)가 펜을 들고 생각. 스탠드·사진 액자·책장·커튼
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0eee7, fog: [0xecebe4, 25, 80] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.15);
  K.backdrop(scene, { kind: 'room', seed: 1608 }); K.ground(scene, { color: '#dcd6c8', line: '#cec8ba', tiles: 4, repeat: 4 }); K.box(16, 9, 0.2, 0xe6e3d9, 0, 4.5, -3, scene);
  K.box(3.6, 4.6, 0.6, 0x8a7f68, -3.4, 2.3, -2.5, scene); [0.5, 1.5, 2.5, 3.5].forEach((y, r) => { K.box(3.3, 0.9, 0.05, 0x45443f, -3.4, y + 0.45, -2.18, scene); for (let i = 0; i < 12; i++) { const h = 0.55 + ((i * 7 + r * 3) % 4) * 0.08; K.box(0.2, h, 0.3, [0xf2f0ea, 0x8a867e, 0xc6c3ba, 0x6e6a62][(i + r) % 4], -4.8 + i * 0.25, y + h / 2, -2.05, scene); } });
  K.box(2.6, 3.0, 0.05, 0x8c9094, 2.6, 3.1, -2.88, scene); [1.3, 2.6, 3.9].forEach(x => K.box(0.08, 3.0, 0.08, 0xf2f0ea, x, 3.1, -2.82, scene)); K.box(2.7, 0.08, 0.08, 0xf2f0ea, 2.6, 3.1, -2.82, scene); [[1.8, 2.2], [3.2, 2.0]].forEach(([x, y]) => K.box(0.3, 0.35, 0.03, 0xffffff, x, y, -2.83, scene));
  const cur = [1.1, 4.1].map(x => { const g = grp(K, scene, x, 4.8, -2.6); [0, 1, 2].forEach(i => K.box(0.26, 3.5, 0.12, i % 2 ? 0xc6c3ba : 0xd8d6ce, (i - 1) * 0.25, -1.75, 0, g)); return g; });
  K.box(5.0, 0.14, 1.7, 0x6e6452, 0.2, 1.6, 1.4, scene); [-2.1, 2.5].forEach(x => K.box(0.16, 1.6, 1.4, 0x55493a, x, 0.8, 1.4, scene)); K.box(1.0, 0.03, 0.75, 0xffffff, 0, 1.7, 1.6, scene); [0, 1, 2].forEach(i => K.box(0.7 - i * 0.06, 0.1, 0.5, i % 2 ? 0xd8d6ce : 0x45443f, 1.4, 1.73 + i * 0.1, 1.5, scene));
  K.cyl(0.28, 0.3, 0.07, 0x2e2e2c, -1.5, 1.7, 1.2, scene, 16); K.cyl(0.03, 0.03, 1.1, 0x2e2e2c, -1.5, 2.25, 1.2, scene, 6); K.cyl(0.2, 0.45, 0.45, 0xfffef8, -1.5, 2.9, 1.2, scene, 18);
  const fr = grp(K, scene, 2.1, 2.1, 1.2, -0.3); fr.rotation.x = -0.15; K.box(0.7, 0.85, 0.06, 0x2e2e2c, 0, 0, 0, fr); K.box(0.56, 0.7, 0.03, 0xeceae2, 0, 0, 0.04, fr); ball(K, fr, 0.1, 0x8a867e, 0, 0.08, 0.06, 1, 1, 0.2); K.box(0.3, 0.2, 0.02, 0x55534e, 0, -0.16, 0.06, fr);
  const P = K.person(scene, { x: 0, z: 0.1, rot: Math.PI, coat: 0x55534e, outfit: 'sweater', hair: 'bob', eyes: 'oval', brows: 'stern', mouth: 'line', seed: 16081 });
  const pen = K.cyl(0.025, 0.012, 0.6, 0x1e1e1e, 0, 0, 0, null, 6); P.hold('R', pen, { at: [0, -0.1, -0.1], rot: [0.6, 0, 0] });
  const cup = K.cyl(0.16, 0.13, 0.25, 0xfafaf6, -0.9, 1.8, 1.8, scene, 12), st = steam(K, scene, -0.9, 1.95, 1.8, 0.05);
  cam.position.set(0.6, 3.3, 6.6); cam.lookAt(0.2, 2.35, -0.5);
  return (t, ph) => { P.pose({ bob: -0.5, headPitch: -0.05 - 0.2 * K.win(ph, 0.5, 0.95), headYaw: -0.2 + 0.2 * Math.sin(ph), headTilt: 0.08, armR: { fwd: 1.0 + 0.06 * Math.sin(ph * 2), out: -0.1, elbow: 0.75 }, armL: { fwd: 0.85, out: -0.2, elbow: 0.7 } }); cur.forEach((g, i) => g.rotation.z = 0.03 * Math.sin(ph + i)); st(t / 3); }; }
