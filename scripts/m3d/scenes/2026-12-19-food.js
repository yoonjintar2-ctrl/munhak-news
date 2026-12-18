// 문학 한술 옥수수(백석 「여승」): 소반 위 대바구니의 삶은 옥수수(김), 물 사발, 창밖 겹겹 산과 산비탈 금광 움막, 날리는 마른 잎
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, candle, curtain, chair, scroll, pole, jige, rafter, stone, tuft, soban, flag, parrot, ladder, violin, corn } from './2026-12-19-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.05);
  K.box(7, 9, 0.2, 0xeee6d2, -6.4, 4.5, -3.2, scene); K.box(7, 9, 0.2, 0xeee6d2, 6.4, 4.5, -3.2, scene); K.box(8, 1.4, 0.2, 0xeee6d2, 0, 1.5, -3.2, scene); K.box(6.4, 0.2, 0.8, 0x8a7357, 0, 2.25, -3.0, scene); [-3.0, 0, 3.0].forEach(x => K.box(0.16, 5, 0.2, 0x8a7357, x, 4.7, -3.05, scene)); K.box(6.4, 0.2, 0.3, 0x8a7357, 0, 7.2, -3.05, scene);
  [[-6, 4.6, 5, 0xc9cebf, -16], [3, 5.6, 6, 0xd3d6c9, -18], [-1, 3.6, 4, 0xbcc3b0, -12]].forEach(([x, y, r, c, z]) => ball(K, scene, r, c, x, y - r * 0.4, z, 1.6, 0.8, 0.3)); const hut = grp(K, scene, 1.8, 3.7, -11.5); K.box(1.1, 0.7, 0.4, 0x8a7357, 0, 0, 0, hut); const rf = K.box(1.4, 0.12, 0.6, 0x55493a, 0, 0.45, 0, hut); rf.rotation.z = 0.15; K.box(1.6, 0.25, 0.3, 0xa39f96, -0.9, -0.45, 0.1, hut); const sk = steam(K, scene, 2.3, 4.4, -11.4, 0.12, 6);
  soban(K, scene, 0, 0.2, 2.6); const bs = grp(K, scene, -0.3, 1.0, 0.1); const bk = K.cyl(1.55, 1.2, 0.7, 0xc9b58c, 0, 0.35, 0, bs, 24); for (let i = 0; i < 5; i++) K.line([[-1.5, 0.12 + i * 0.13, 0.5], [1.5, 0.12 + i * 0.13, 0.5]], bs); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.07, 6, 30), K.lam(0xa38c6e)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.7; bs.add(rim);
  corn(K, bs, -0.5, 0.95, -0.1, 0.3, 1.45); corn(K, bs, 0.45, 1.0, 0.15, -0.2, 1.65); corn(K, bs, 0.0, 1.25, -0.5, 0.9, 1.5); corn(K, scene, 1.75, 1.35, 1.0, -0.5, 1.57, 1.4);
  const sm = steam(K, bs, 0, 1.4, 0, 0.16, 9); K.cyl(0.42, 0.3, 0.42, 0xffffff, -2.1, 1.28, 1.0, scene, 18); K.cyl(0.36, 0.36, 0.02, 0xdfe8ea, -2.1, 1.48, 1.0, scene, 18);
  const lv = [...Array(6)].map(() => K.box(0.2, 0.02, 0.12, 0xa39468, 0, 0, 0, scene));
  cam.position.set(0.2, 4.0, 5.9); cam.lookAt(0, 2.0, -0.4);
  return (t, ph) => { const u = (ph / 6.283) % 1; sm(u); sk(u); lv.forEach((m, i) => { const q = (u + i / 6) % 1; m.position.set(-2.6 + 5.2 * q, 6.8 - 1.6 * q + 0.3 * Math.sin(ph * 2 + i), -6 - i * 0.6); m.rotation.set(ph * 2 + i, i, ph * 3); }); }; }
