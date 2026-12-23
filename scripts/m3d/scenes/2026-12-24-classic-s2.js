// 장면2: 다방 안쪽 벽 거울 앞, 단발 마담(rot 0.2, 거울을 봄 — 뒷모습+거울)이 머리를 매만짐. 선반 꽃병, 뒤 빈 탁자들. 꽃 흔들림, 손짓, 창 커튼
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2eee8, fog: [0xeeeae4, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0d6c2', line: '#d2c6ae', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2421 });
  K.box(14, 8, 0.2, 0xece4d6, 0, 4, -3.4, scene); L.mirror(K, scene, 0.4, 3.4, -3.25, 1.4, 2.2); K.box(1.8, 0.1, 0.5, 0x7d6448, 2.2, 2.6, -3.1, scene);
  const vs = L.grp(K, scene, 2.2, 2.65, -3.1); K.cyl(0.14, 0.1, 0.45, 0xc8d4dc, 0, 0.22, 0, vs, 12); const fl = [0, 1, 2, 3].map(i => L.ball(K, vs, 0.12, i % 2 ? 0xc85a6a : 0xe8a0a8, Math.cos(i * 1.6) * 0.16, 0.6 + (i % 2) * 0.1, Math.sin(i * 1.6) * 0.1));
  L.cafeTable(K, scene, -3.4, -0.6, 0.7); L.cafeTable(K, scene, 4.2, 0.6, 0.7); L.chair(K, scene, -4.4, 0.2, 0.6); L.cup(K, scene, 4.0, 1.54, 0.5);
  const M = K.person(scene, { x: 0.3, z: -1.6, rot: 0.25, coat: 0x8a5a5a, outfit: 'sweater', skirt: 'pleat', skirtC: 0x4a3a40, hair: 'bob', hairC: 0x1e1e1e, eyes: 'smile', brows: 'up', mouth: 'smile', seed: 24211 });

  cam.position.set(1.8, 3.6, 6.4); cam.lookAt(0.2, 2.6, -2.0);
  return (t, ph) => { const s = Math.sin(ph); vs.rotation.z = 0.04 * s; fl.forEach((f, i) => f.position.y = 0.6 + (i % 2) * 0.1 + 0.03 * Math.sin(ph * 2 + i));
    M.pose({ headTilt: 0.12 * s, headYaw: -0.25, armR: { fwd: 2.5, out: 0.3, elbow: 1.9 + 0.2 * s }, armL: { fwd: 0.4, out: 0.1, elbow: 0.8 } }); }; }
