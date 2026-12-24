// 문학 한술 워세일(어빙 「크리스마스 만찬」): 옛 영국 저택 참나무 식탁 위 은 펀치 그릇, 구운 사과 동동, 김. 호랑가시나무, 백랍잔, 촛대, 뒤 벽난로 불꽃
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xf4f0e6, fog: [0xf0ece2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0);
  K.box(30, 12, 0.2, 0xece4d4, 0, 6, -4.6, scene); const fp = L.fireplace(K, scene, 2.6, -4.2); L.frame(K, scene, -3.2, 4.6, -4.4, 1.4, 1.1);
  L.table(K, scene, 0, 0.4, 5.6, 2.8); K.box(5.0, 0.02, 1.4, 0xf8f6f0, 0, 1.58, 0.5, scene);
  L.punchBowl(K, scene, -0.3, 1.58, 0.4, 0.85); const ap = []; for (let i = 0; i < 5; i++) ap.push([L.apple(K, scene, 0, 0, 0, 1.0), i]); const st = L.steam(K, scene, -0.3, 2.8, 0.4, 0.1, 6);
  L.holly(K, scene, 1.5, 1.6, 1.0, 0.4); L.holly(K, scene, -2.0, 1.6, 1.1, 1.2); L.pewter(K, scene, 1.2, 1.58, 0.2); L.pewter(K, scene, -1.7, 1.58, 0.3); L.pewter(K, scene, 0.9, 1.58, 1.3); const cd = L.candelabra(K, scene, 2.4, 1.58, -0.1);
  cam.position.set(0.2, 4.2, 5.0); cam.lookAt(0, 2.3, -0.4);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); fp(ph);
    ap.forEach(([a, i]) => { const ang = ph + i * 1.2566; a.position.set(-0.3 + 0.48 * Math.cos(ang), 2.72 + 0.03 * Math.sin(ph * 2 + i), 0.4 + 0.48 * Math.sin(ang)); a.rotation.y = ang; });
    cd.fl.forEach((f, i) => f.scale.y = 1.6 + 0.4 * Math.sin(ph * 3 + i)); }; }
