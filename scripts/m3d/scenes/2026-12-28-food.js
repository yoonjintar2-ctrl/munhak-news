// 문학 한술 떡국(이덕무 「첨세병」): 설날 아침 한옥 방, 소반 위 흰 사기그릇 떡국(동그란 떡·지단·김), 김 오름, 수저·젓가락·김치 종지. 창호지 문 밖 눈 내리는 마당
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xf4f0e6, fog: [0xf0ece2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2d2b0', line: '#d4c4a2', tiles: 5, repeat: 6 });
  K.box(30, 12, 0.2, 0xece4d4, 0, 6, -5.0, scene); K.box(4.4, 3.0, 0.25, 0xf4f6f6, 0.6, 3.4, -4.9, scene); [-1, 1].forEach(sd => L.paperWin(K, scene, 0.6 + sd * 3.4, 3.4, -4.8, 2.2, 3.0));
  L.pine(K, scene, -0.4, -9, 0.9); L.jar(K, scene, 2.2, -8.5, 0.8); const sn = []; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), K.flat(0xffffff)); scene.add(m); sn.push([m, i / 16, -1.4 + (i * 0.37) % 4.0]); }
  L.soban(K, scene, 0, 0.4, 1.4); const T = L.tteokguk(K, scene, -0.15, 1.01, 0.35, 0.6); L.spoon(K, scene, 0.8, 1.03, 0.8, -0.3); L.chopsticks(K, scene, 0.85, 1.04, 0.45, -0.3); L.bowl(K, scene, 0.85, 1.01, -0.1, 0.17, 0xf6f3ea); K.box(0.2, 0.08, 0.2, 0xa04a3a, 0.85, 1.12, -0.1, scene); L.bowl(K, scene, -1.0, 1.01, 0.95, 0.2, 0xe8e0d0);
  const st = L.steam(K, scene, -0.15, 1.6, 0.35, 0.1, 6);
  cam.position.set(0.2, 3.6, 4.6); cam.lookAt(0, 1.6, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); sn.forEach(([m, k, x]) => { const q = (u + k) % 1; m.position.set(x + 0.15 * Math.sin(q * 6 + k * 9), 5.2 - q * 4.2, -7 - (k * 3) % 2); }); T.sl.forEach((l, i) => l.position.y = 0.6 * 0.77 + 0.006 * Math.sin(ph * 2 + i)); }; }
