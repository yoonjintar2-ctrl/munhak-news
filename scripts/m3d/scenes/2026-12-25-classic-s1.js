// 장면1: 낙산사 법당. 조신(rot 0, 불상을 봄 — 카메라는 옆 뒤) 두 손 모아 엎드려 빔, 촛불 흔들림, 향로 연기
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xeee8dc, fog: [0xeae4d8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d8c8a8', line: '#c8b898', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2502 });
  L.buddha(K, scene, 0, -4.2, 1.0); const c1 = L.candle(K, scene, -1.9, 0.9, -3.2); const c2 = L.candle(K, scene, 1.9, 0.9, -3.2); K.box(5.6, 0.9, 1.0, 0x7d5f48, 0, 0.45, -3.2, scene); const inc = L.censer(K, scene, 0, 0.9, -3.0);
  L.paperWin(K, scene, -5.2, 2.6, -4.0, 2.2, 2.4); L.paperWin(K, scene, 5.2, 2.6, -4.0, 2.2, 2.4); L.curtain(K, scene, -3.6, 5.8, -4.4, 4, 3, 1, 0xe8d8b8);
  const M = K.person(scene, { x: 0.3, z: 0.4, rot: 0.15, coat: 0x8a8c88, outfit: 'durumagi', hair: 'bald', eyes: 'closed', brows: 'worried', mouth: 'line', seed: 25021 });
  cam.position.set(4.6, 3.4, 6.0); cam.lookAt(0, 1.9, -1.8);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); inc(u); c1(ph); c2(ph);
    M.pose({ headPitch: -0.3 - 0.12 * s, lean: -0.3 - 0.12 * s, armL: { fwd: 0.85, out: -0.4, elbow: 1.7 }, armR: { fwd: 0.85, out: -0.4, elbow: 1.7 } }); }; }
