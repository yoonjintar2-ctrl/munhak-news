// 문학 한술 동파육: 질그릇의 네모난 돼지고기, 청경채, 술병과 잔, 젓가락, 뒤 화로 위 뚝배기(김), 대나무 창
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f0e9, fog: [0xeeece4, 25, 80] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.15);
  K.backdrop(scene, { kind: 'room', seed: 1611 }); K.box(16, 9, 0.2, 0xeeeadf, 0, 4.5, -3, scene);
  K.box(4.4, 2.6, 0.05, 0xfdfdf9, -0.6, 3.2, -2.88, scene); [-2.8, -0.6, 1.6].forEach(x => K.box(0.1, 2.6, 0.1, 0x55493a, x, 3.2, -2.8, scene)); [1.9, 4.5].forEach(y => K.box(4.5, 0.1, 0.1, 0x55493a, -0.6, y, -2.8, scene));
  const bam = [-2.2, -1.5, 0.2, 0.9].map((x, i) => { const g = grp(K, scene, x, 1.9, -2.84); for (let j = 0; j < 4; j++) { K.cyl(0.06, 0.06, 0.6, 0x9aa08c, 0, 0.3 + j * 0.62, 0, g, 8); const l = K.box(0.5, 0.1, 0.01, 0x7d836f, (j % 2 ? 0.28 : -0.28), 0.6 + j * 0.6, 0.03, g); l.rotation.z = j % 2 ? -0.5 : 0.5; } return g; });
  K.box(7.5, 0.2, 3.6, 0x8a7357, 0, 1.0, 0, scene); for (let i = 0; i < 4; i++) K.line([[-3.7, 1.11, -1.3 + i * 0.85], [3.7, 1.11, -1.3 + i * 0.85]], scene);
  K.cyl(1.05, 0.7, 0.4, 0x6e5f4b, -0.2, 1.3, 0.35, scene, 32); K.cyl(0.95, 0.95, 0.03, 0x5a3a26, -0.2, 1.49, 0.35, scene, 32);
  const J = []; [[-0.36, -0.3], [0.16, -0.36], [-0.5, 0.22], [0.02, 0.18], [-0.2, -0.05, 1]].forEach(([x, z, up], i) => { const g = grp(K, scene, -0.2 + x, up ? 1.95 : 1.52, 0.35 + z, 0.15 * i - 0.2); K.box(0.48, 0.13, 0.48, 0x6b3d24, 0, 0.36, 0, g); K.box(0.47, 0.1, 0.47, 0xf2e6d4, 0, 0.245, 0, g); K.box(0.47, 0.09, 0.47, 0x9a6748, 0, 0.15, 0, g); K.box(0.47, 0.07, 0.47, 0xeedfca, 0, 0.07, 0, g); K.box(0.47, 0.07, 0.47, 0x8a5638, 0, 0.0, 0, g); const s = K.box(0.2, 0.01, 0.06, 0xffffff, -0.05, 0.43, -0.05, g); J.push(s); });
  [[0.45, 0.15, 0.3], [0.5, 0.45, -0.2], [0.3, 0.65, -0.7]].forEach(([x, z, r]) => { const g = grp(K, scene, -0.2 + x, 1.6, 0.35 + z, r); ball(K, g, 0.16, 0xe9eee0, -0.05, 0, 0, 1.6, 0.6, 0.7); ball(K, g, 0.2, 0x5f7350, 0.28, 0.05, 0, 1.4, 0.35, 0.9); });
  const bowl = (x, z, r) => { K.cyl(r, r * 0.6, 0.3, 0xfafaf6, x, 1.26, z, scene, 20); ball(K, scene, r * 0.85, 0xffffff, x, 1.4, z, 1, 0.45, 1); }; bowl(1.55, 0.75, 0.42);
  K.cyl(0.3, 0.4, 0.7, 0x45443f, 1.9, 1.45, -0.6, scene, 16); K.cyl(0.12, 0.2, 0.25, 0x45443f, 1.9, 1.92, -0.6, scene, 12); ball(K, scene, 0.15, 0xc6a58a, 1.9, 2.1, -0.6, 1, 0.7, 1); K.cyl(0.18, 0.12, 0.18, 0xfafaf6, 1.2, 1.2, -0.35, scene, 14);
  [0, 0.1].forEach(d => { const c = K.cyl(0.02, 0.03, 1.5, 0x2e2e2c, 2.35 + d, 1.15, 0.85, scene, 6); c.rotation.x = Math.PI / 2; c.rotation.z = 0.15; });
  K.cyl(0.6, 0.5, 0.5, 0x8a867e, -2.3, 1.36, -0.7, scene, 16); const fi = [-0.25, 0, 0.25].map(x => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.25, 6), K.flat(0xffffff)); f.position.set(-2.3 + x, 1.65, -0.35); scene.add(f); return f; }); K.cyl(0.62, 0.5, 0.6, 0x3a3835, -2.3, 2.0, -0.7, scene, 20); const lid = grp(K, scene, -2.3, 2.33, -0.7); ball(K, lid, 0.6, 0x45443f, 0, 0, 0, 1, 0.3, 1); ball(K, lid, 0.1, 0x2e2e2c, 0, 0.22, 0);
  const s1 = steam(K, scene, -0.2, 2.45, 0.3, 0.055, 7), s2 = steam(K, scene, -2.0, 2.5, -0.6, 0.05, 5);
  cam.position.set(0.1, 4.1, 4.5); cam.lookAt(-0.05, 1.65, -0.1);
  return (t, ph) => { const u = t / 3; s1(u); s2(u); lid.rotation.z = 0.05 * Math.sin(ph * 4); lid.position.y = 2.33 + 0.03 * Math.abs(Math.sin(ph * 4)); bam.forEach((g, i) => g.rotation.z = 0.04 * Math.sin(ph + i)); fi.forEach((f, i) => f.scale.y = 1 + 0.4 * Math.sin(ph * 4 + i * 2)); }; }
