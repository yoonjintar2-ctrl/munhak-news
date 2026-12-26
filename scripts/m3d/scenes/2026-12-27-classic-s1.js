// 장면1: 만복사 법당. 양생(rot 0.2, 불상 쪽) 무릎 꿇고 저포를 던짐 — 카메라 옆뒤. 막대가 튀어 오름, 촛불·향로 연기
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xeee8dc, fog: [0xeae4d8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#dccaa8', line: '#ccba98', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2702 });
  L.buddha(K, scene, 0, -4.4, 1.0); const c1 = L.candle(K, scene, -1.9, 0.9, -3.3); const c2 = L.candle(K, scene, 1.9, 0.9, -3.3); K.box(5.6, 0.9, 1.0, 0x7d5f48, 0, 0.45, -3.3, scene); const inc = L.censer(K, scene, 0, 0.9, -3.1);
  L.paperWin(K, scene, -5.4, 2.6, -4.2, 2.2, 2.4); L.paperWin(K, scene, 5.4, 2.6, -4.2, 2.2, 2.4); const lt = L.lantern(K); lt.position.set(3.4, 5.0, -2.4); scene.add(lt);
  const Y = K.person(scene, { x: -0.4, z: 1.0, rot: 0.2, coat: 0xf0eee6, outfit: 'durumagi', hair: 'topknot', hairC: 0x1a1a1a, eyes: 'wide', brows: 'up', mouth: 'open', seed: 27021, scale: 1 });
  Y.root.position.y = -0.9;
  const st = L.sticks(K, scene, 0, 0, 0, 4);
  cam.position.set(4.4, 3.2, 6.2); cam.lookAt(-0.2, 1.4, -1.4);
  return (t, ph) => { const u = (ph / 6.283) % 1; inc(u); c1(ph); c2(ph); lt.rotation.z = 0.06 * Math.sin(ph);
    const th = K.win(ph, 0.15, 0.45, 0.08);
    st.forEach((s, i) => { const q = Math.min(1, Math.max(0, (u - 0.25) / 0.35)); const h = 1.6 * Math.sin(Math.PI * q); s.position.set(1.3 + (i - 1.5) * 0.35 + q * 0.4 * (i - 1.5), 0.05 + Math.max(0, h) * (1 + i * 0.12), 0.2 - q * 0.9); s.rotation.set(q * 6 * (1 + i * 0.3), i * 0.7 + q * 2, 0); });
    Y.pose({ lean: 0.15, headPitch: -0.15 - 0.1 * th, armR: { fwd: 0.6 + 0.9 * th, out: -0.1, elbow: 0.8 - 0.6 * th }, armL: { fwd: 0.4, out: 0.1, elbow: 1.2 } }); }; }
