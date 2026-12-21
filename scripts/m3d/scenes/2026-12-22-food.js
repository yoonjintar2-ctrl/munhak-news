// 문학 한술 팥죽(홍석모 『동국세시기』): 소반 위 흰 사발에 붉은 팥죽, 흰 새알심 동동, 김이 오른다. 동치미 종지·숟가락·수저받침, 뒤 창호지 문 너머 눈 내리는 마당
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0);
  K.box(30, 12, 0.2, 0xece6d8, 0, 6, -4.2, scene); const win = L.grp(K, scene, 0.6, 0, -4.05); [-3.5, 0, 3.5].forEach(x => K.box(0.16, 3.4, 0.1, 0x8a7357, x, 4.6, 0.05, win)); K.box(7.2, 0.2, 0.3, 0x8a7357, 0, 2.85, 0.1, win); K.box(7.2, 0.16, 0.1, 0x8a7357, 0, 6.3, 0.05, win);
  const out = L.grp(K, scene, 0.6, 0, -4.0); const sky = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.4), K.lam(0xe4e8ec)); sky.position.set(0, 4.6, 0); out.add(sky); const yard = new THREE.Mesh(new THREE.PlaneGeometry(7, 0.9), K.lam(0xfafafa)); yard.position.set(0, 3.3, 0.01); out.add(yard);
  const jy = L.grp(K, out, 2.0, 3.6, 0.02); L.ball(K, jy, 0.3, 0x6e5a48, 0, 0, 0, 1, 1.1, 0.3); L.ball(K, jy, 0.24, 0x6e5a48, 0.6, -0.05, 0, 1, 1.1, 0.3); L.ball(K, jy, 0.3, 0xfafafa, 0, 0.3, 0.01, 1, 0.3, 0.3);
  const tr = L.grp(K, out, -2.2, 3.5, 0.02); K.box(0.12, 1.8, 0.04, 0x55493a, 0, 0.7, 0, tr); K.box(0.9, 0.06, 0.04, 0x55493a, 0.3, 1.2, 0, tr).rotation.z = 0.5; K.box(0.7, 0.06, 0.04, 0x55493a, -0.25, 1.4, 0, tr).rotation.z = -0.6;
  const snow = []; for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.05, 6), K.flat(0xffffff)); m.position.set(-3.3 + (i * 0.317) % 6.6, 3.1 + (i * 0.71) % 3.1, 0.03); out.add(m); snow.push([m, (i * 0.37) % 1]); }
  L.soban(K, scene, 0, 0.2, 2.2); const P = L.patjuk(K, scene, 0, 1.58, 0.2, 0.85); const st = L.steam(K, scene, 0, 2.5, 0.2, 0.1, 7);
  const dc = L.grp(K, scene, 1.65, 1.58, 1.0); K.cyl(0.36, 0.26, 0.3, 0xf3f0e8, 0, 0.15, 0, dc, 14); K.cyl(0.32, 0.32, 0.02, 0xf0e0d8, 0, 0.28, 0, dc, 14); [[-0.1, 0.05], [0.12, -0.06], [0.02, 0.12]].forEach(([a, b]) => K.box(0.1, 0.05, 0.1, 0xfbfaf6, a, 0.31, b, dc));
  K.box(0.07, 0.03, 0.95, 0xc8c4bc, -1.35, 1.62, 1.3, scene); K.cyl(0.11, 0.11, 0.03, 0xc8c4bc, -1.35, 1.62, 0.8, scene, 10); K.box(0.04, 0.03, 0.95, 0xc8c4bc, -1.15, 1.62, 1.3, scene);
  L.candle(K, scene, -2.4, 1.58, -0.6);
  cam.position.set(0.2, 4.4, 5.6); cam.lookAt(0, 2.1, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); P.balls.forEach((b, i) => b.position.y = 0.85 * 0.86 + 0.012 * Math.sin(ph * 2 + i));
    snow.forEach(([m, o]) => { const v = (u + o) % 1; m.position.y = 6.2 - v * 3.1; m.position.x += 0.002 * Math.sin(ph + o * 9); }); }; }
