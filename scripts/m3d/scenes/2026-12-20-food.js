// 문학 한술 크리스마스 푸딩(디킨스 「크리스마스 캐럴」): 촛불 켜진 식탁 위 호랑가시 꽂은 푸딩에 푸른 불꽃, 오렌지·사과·잔, 뒤로 벽난로 불과 눈 내리는 창
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0);
  K.box(30, 12, 0.2, 0xece6d8, 0, 6, -4.2, scene); const fp = fireplace(K, scene, -4.6, -3.8); const win = grp(K, scene, 3.6, 0, -4.05); K.box(3.4, 3.6, 0.05, 0xd8dde0, 0, 4.4, 0, win); K.box(3.6, 0.2, 0.3, 0x8a7357, 0, 2.55, 0.1, win); K.box(0.14, 3.6, 0.1, 0x8a7357, 0, 4.4, 0.05, win); K.box(3.4, 0.14, 0.1, 0x8a7357, 0, 4.4, 0.05, win); [-1, 1].forEach(s => K.box(0.6, 4.2, 0.1, 0xb8a88a, s * 2.0, 4.4, 0.1, win));
  const roofs = grp(K, scene, 3.6, 0, -6); [[-1.2, 3.1], [0.4, 3.4], [1.4, 3.0]].forEach(([x, y]) => { K.box(0.9, 1.2, 0.3, 0xa39f96, x, y, 0, roofs); K.box(0.2, 0.5, 0.2, 0x8a867e, x + 0.2, y + 0.8, 0, roofs); });
  const sn = []; for (let i = 0; i < 16; i++) sn.push(ball(K, scene, 0.05, 0xffffff, 0, 0, 0));
  const tb = grp(K, scene, 0, 0, 0); K.box(7, 0.2, 3.4, 0x8a7357, 0, 1.5, 0, tb); K.box(7.2, 0.6, 3.6, 0xf6f3ea, 0, 1.25, 0, tb); [[-3.2, -1.5], [3.2, -1.5], [-3.2, 1.5], [3.2, 1.5]].forEach(([x, z]) => K.box(0.2, 1.4, 0.2, 0x6e5f4b, x, 0.7, z, tb));
  K.cyl(1.45, 1.45, 0.06, 0xffffff, 0, 1.64, 0.2, scene, 28); const pd = pudding(K, scene, 0, 1.66, 0.2, 1.0);
  const c1 = candle(K, scene, -2.4, 1.6, -0.4), c2 = candle(K, scene, 2.4, 1.6, -0.6);
  [[2.0, 0.9, 0xd8a050], [2.6, 0.5, 0xd8a050], [-2.2, 0.8, 0xb0503a]].forEach(([x, z, c]) => ball(K, scene, 0.3, c, x, 1.9, z)); K.cyl(0.2, 0.15, 0.55, 0xe8eef0, -1.6, 1.88, 1.2, scene, 12); K.cyl(0.2, 0.15, 0.55, 0xe8eef0, 1.4, 1.88, 1.4, scene, 12);
  const sm = steam(K, scene, 0.3, 3.4, 0.2, 0.12, 7);
  cam.position.set(0.2, 4.0, 5.6); cam.lookAt(0, 2.5, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; fp(ph); pd.tick(ph); sm(u); c1(ph); c2(ph); sn.forEach((m, i) => { const q = (u + i / 16) % 1; m.position.set(2.2 + (i * 0.37) % 2.8 + 0.2 * Math.sin(ph + i), 6.0 - 3.2 * q, -4.15); }); }; }
