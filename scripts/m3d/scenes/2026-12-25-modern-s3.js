// 장면3: 저택 복도. 집사(rot +π/2-0.3, 왼쪽 닫힌 문 쪽) 쟁반 든 채 고개 숙여 멈춤. 벽 촛대 불꽃 흔들림, 커튼
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xece6da, fog: [0xe8e2d6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d4c6ac', line: '#c4b69c', tiles: 5, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2508 });
  K.box(2.4, 0.03, 14, 0x8a3a30, 0, 0.03, -1, scene); K.box(24, 8, 0.2, 0xe8e0d0, 0, 4, -3.4, scene);
  L.door(K, scene, -2.6, -3.2, 0); L.frame(K, scene, 2.8, 4.0, -3.2, 1.4, 1.0); const cd = [L.candelabra(K, scene, -5.4, 3.0, -3.1), L.candelabra(K, scene, 0.6, 3.0, -3.1)]; L.curtain(K, scene, 6.6, 6.8, -3.0, 5.6, 3, -1, 0xd8c8a8); L.chair(K, scene, 5.0, -2.2, 0.3);
  const B = K.person(scene, { x: -0.4, z: -0.6, rot: Math.PI / 2 + 0.25, coat: 0x1a1a1e, outfit: 'suit', hair: 'short', hairC: 0x3a3a3a, eyes: 'closed', brows: 'worried', mouth: 'line', seed: 25081 });
  const tr = L.tray(K, 1); B.hold('R', tr, { at: [0, -0.05, 0.25] });
  cam.position.set(1.6, 3.4, 7.8); cam.lookAt(-0.8, 2.2, -1.6);
  return (t, ph) => { const s = Math.sin(ph); [...cd[0].fl, ...cd[1].fl].forEach((f, i) => f.scale.y = 1.6 + 0.4 * Math.sin(ph * 3 + i));
    B.pose({ headPitch: -0.38 - 0.06 * s, lean: -0.05, armR: { fwd: 0.8, out: 0.05, elbow: 1.3 }, armL: { fwd: 0.2 + 0.6 * Math.max(0, s), out: 0.05, elbow: 0.5 + 0.5 * Math.max(0, s) } }); }; }
