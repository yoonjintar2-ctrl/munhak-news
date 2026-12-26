// 문학 한술 방풍죽(허균 「도문대작」): 이른 봄 아침 한옥 방, 소반 위 흰 사기그릇 방풍죽(초록 싹), 김·수저·간장 종지. 열린 창호지 문 밖 소나무·먼 바다, 새
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xf4f0e6, fog: [0xf0ece2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2d2b0', line: '#d4c4a2', tiles: 5, repeat: 6 });
  K.box(30, 12, 0.2, 0xece4d4, 0, 6, -5.0, scene); const op = K.box(4.4, 3.0, 0.25, 0xdfe8ea, 0.6, 3.4, -4.9, scene); [-1, 1].forEach(sd => L.paperWin(K, scene, 0.6 + sd * 3.4, 3.4, -4.8, 2.2, 3.0));
  L.pine(K, scene, -0.4, -9, 0.9); L.pine(K, scene, 2.4, -10, 0.7); K.box(30, 0.05, 6, 0xc4d0d6, 0, 1.0, -12, scene); const b1 = K.bird(scene, { cx: 1, cy: 4.4, cz: -9, rx: 2, rz: 0.5, s: 0.5 });
  L.soban(K, scene, 0, 0.4, 1.4); const P = L.porridge(K, scene, -0.15, 1.01, 0.35, 0.55); L.spoon(K, scene, 0.75, 1.03, 0.75, -0.3); L.bowl(K, scene, 0.8, 1.01, 0.0, 0.16, 0xf6f3ea); L.bowl(K, scene, -0.95, 1.01, 0.9, 0.2, 0xe8e0d0);
  const st = L.steam(K, scene, -0.15, 1.55, 0.35, 0.1, 6);
  cam.position.set(0.2, 3.6, 4.6); cam.lookAt(0, 1.6, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); b1.update(ph); P.lv.forEach((l, i) => l.position.y = 0.55 * 0.76 + 0.008 * Math.sin(ph * 2 + i)); }; }
