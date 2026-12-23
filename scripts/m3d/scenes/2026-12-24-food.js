// 문학 한술 바레니키(고골 「크리스마스 이브」): 19세기 우크라이나 농가 나무 탁자 위 바레니키 그릇과 스메타나 그릇, 바레니크 하나가 튀어 올라 크림에 빠졌다 솟음. 수놓은 천, 촛불, 창밖 눈, 김
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf4f2ec, fog: [0xf0eee8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0);
  K.box(30, 12, 0.2, 0xf2ece0, 0, 6, -4.2, scene); const win = L.grp(K, scene, 1.4, 0, -4.05); K.box(3.0, 2.4, 0.05, 0xc8d0d8, 0, 4.6, 0.02, win); K.box(0.14, 2.6, 0.1, 0x8a7357, 0, 4.6, 0.06, win); K.box(3.2, 0.14, 0.1, 0x8a7357, 0, 4.6, 0.06, win); K.box(3.3, 0.18, 0.12, 0x8a7357, 0, 3.35, 0.08, win); K.box(3.3, 0.18, 0.12, 0x8a7357, 0, 5.85, 0.08, win);
  const sn = L.grp(K, win, 0, 0, 0.06); const fl = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 5, 4), K.flat(0xffffff)); sn.add(m); fl.push([m, (i * 0.618) % 1, -1.35 + ((i * 0.7543) % 1) * 2.7]); }
  K.box(0.9, 0.05, 0.02, 0xa83a30, -3.6, 5.2, -4.05, scene); const ic = L.grp(K, scene, -3.6, 4.4, -4.05); K.box(0.8, 1.0, 0.06, 0xc8a86a, 0, 0, 0, ic); K.box(0.6, 0.8, 0.07, 0xe8dcc0, 0, 0, 0.01, ic);
  L.table(K, scene, 0, 0.4, 5.4, 2.8); L.rushnyk(K, scene, 0, 1.57, 0.5, 4.8, 1.0);
  L.woodBowl(K, scene, -0.7, 1.58, 0.4, 0.8); const pile = [[-0.25, 0.05], [0.25, 0.1], [0, -0.25], [-0.2, 0.35], [0.3, -0.2], [0.05, 0.2]]; pile.forEach(([a, b], i) => { const v = L.varenyk(K, scene, -0.7 + a, 1.98 + (i % 2) * 0.06, 0.4 + b, i * 1.1, 1.4); v.rotation.x = -0.2; });
  L.smetana(K, scene, 1.1, 1.58, 0.6); const jump = L.varenyk(K, scene, 0.2, 2.2, 0.5, 0.3, 1.5);
  L.candle(K, scene, 2.4, 1.6, -0.2); const st = L.steam(K, scene, -0.7, 2.1, 0.4, 0.08, 5); K.cyl(0.12, 0.1, 0.5, 0xd8d0c0, -2.3, 1.83, 0.2, scene, 10);
  cam.position.set(0.2, 3.7, 4.6); cam.lookAt(0.1, 2.1, -0.2);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); fl.forEach(([m, o, x]) => { const v = (u + o) % 1; m.position.set(x + 0.08 * Math.sin(ph + o * 6), 5.7 - v * 2.2, 0); });
    const a = u; const x = -0.5 + 1.6 * a, y = 2.05 + 0.75 * Math.sin(Math.PI * a); jump.position.set(x, y, 0.5); jump.rotation.z = a * 6.283 * 0.5; jump.rotation.x = -0.6; }; }
