// 「만무방」 장면1: 가을 솔숲, 응칠이가 몸을 굽혀 송이를 캠(오른쪽을 봄)
import { grp, ball, thatch, bare, stream, snowfall, steam, bright, whiten, rice, pine, leaves, oilLamp, bundle, flower, sock, bulb } from './2026-12-17-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f2e9, fog: [0xf1eee4, 24, 80] };
export default function (K) { const { scene, cam } = K; bright(K, 0.8);
  K.backdrop(scene, { kind: 'country', seed: 1704, near: false }); K.ground(scene, { color: '#e6dcc6', line: '#dcd1b8', tiles: 4, repeat: 6 });
  const tr = [[2.9, -0.9, 1.15], [-4.6, -2.6, 1.2], [5.8, -4, 1.2], [-1.2, -6, 1.1], [-7.5, -6, 1.3], [2.4, -8, 1.2]].map(([x, z, s], i) => pine(K, scene, x, z, s, i % 2 ? 0xa39a82 : 0x8f9484));
  for (let i = 0; i < 46; i++) { const l = K.box(0.2, 0.02, 0.13, i % 3 ? 0xa8926c : 0x7d6a50, -6 + ((i * 0.618) % 1) * 12, 0.04, -3 + ((i * 0.4142) % 1) * 7, scene); l.rotation.y = i; }
  const song = (p, x, y, z, s = 1) => { const g = grp(K, p, x, y, z); g.scale.setScalar(s); K.cyl(0.16, 0.2, 0.6, 0xf6f1e4, 0, 0.3, 0, g, 12); ball(K, g, 0.34, 0xa88a66, 0, 0.62, 0, 1, 0.62, 1); return g; }; [[1.9, 1.5, 1], [2.5, 1.2, 0.8], [2.3, 0.5, 1.15], [3.5, 1.1, 0.9], [-3.3, 0.6, 0.9]].forEach(([x, z, s]) => song(scene, x, 0, z, s));
  [[4.6, 1.2, 0.6], [-4.3, 1.6, 0.7], [-2.9, -1.3, 0.5]].forEach(([x, z, r]) => ball(K, scene, r, 0xb5b2a9, x, 0.15, z, 1.4, 0.8, 1));
  const A = K.person(scene, { x: -0.5, z: 0.8, rot: -Math.PI / 2 - 0.45, coat: 0x6a6250, outfit: 'jeogori', pants: 0x45443f, hair: 'curly', beard: 'beard', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 17041 }); bundle(K, A); A.hold('L', song(scene, 0, 0, 0, 1.05), { at: [0, -0.25, -0.1], rot: [-1.2, 0, 0] });
  const bk = grp(K, scene, -2.3, 0, 1.9); K.cyl(0.7, 0.5, 0.6, 0xb59f78, 0, 0.3, 0, bk, 16); [0, 1, 2].forEach(i => song(bk, -0.25 + i * 0.25, 0.4, (i % 2) * 0.25, 0.8));
  const lf = leaves(K, scene, 16, [-5, 5, -2, 3]); cam.position.set(0.4, 2.7, 8.2); cam.lookAt(0.3, 1.9, -0.6);
  return (t, ph) => { lf(t / 3, ph); const w = 0.5 + 0.5 * Math.sin(ph); A.pose({ lean: -0.5 - 0.12 * w, headPitch: 0.15, headYaw: -0.1, armL: { fwd: 1.25 + 0.25 * w, out: 0.05, elbow: 0.5 }, armR: { fwd: 0.9 + 0.2 * w, out: 0.1, elbow: 0.3 } }); tr.forEach((g, i) => g.rotation.z = 0.012 * Math.sin(ph + i)); }; }
