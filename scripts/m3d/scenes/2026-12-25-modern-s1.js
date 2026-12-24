// 장면1: 대저택 연회장. 은쟁반 든 집사(rot π, 카메라 쪽) 꼿꼿이, 뒤 긴 식탁에 신사 셋. 샹들리에 흔들림, 촛대 불꽃
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0ebe0, fog: [0xece7dc, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d8ccb4', line: '#cabda2', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2506 });
  L.longTable(K, scene, 0, -3.2, 9, 1.8); const cd = [L.candelabra(K, scene, -2.2, 1.57, -3.2), L.candelabra(K, scene, 2.2, 1.57, -3.2)]; const ch = L.chandelier(K, scene, 0, 6.6, -2.0); L.curtain(K, scene, -6.2, 6.5, -4.8, 5.5, 3, 1, 0xa84a44); L.curtain(K, scene, 6.2, 6.5, -4.8, 5.5, 3, -1, 0xa84a44); L.frame(K, scene, 0, 4.8, -5.2, 1.8, 1.3);
  const G = [[-3.2, 0x2a2e36, 'mustache', 'stern'], [0.2, 0x4a4036, 'beard', 'thick'], [3.4, 0x3a4a3a, null, 'flat']].map(([x, c, bd, bw], i) => K.person(scene, { x, z: -4.6, rot: Math.PI, coat: c, outfit: 'suit', hair: i === 1 ? 'bald' : 'short', hairC: 0x2a2a2a, eyes: 'oval', brows: bw, mouth: i === 0 ? 'open' : 'line', beard: bd || undefined, seed: 25060 + i }));
  const B = K.person(scene, { x: 1.4, z: 1.2, rot: Math.PI - 0.15, coat: 0x1a1a1e, outfit: 'vest', sleeve: 0x1a1a1e, hair: 'short', hairC: 0x3a3a3a, eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 25065 });
  const tr = L.tray(K, 2); B.hold('L', tr, { at: [0, -0.05, 0.25], rot: [0, 0, 0] });
  cam.position.set(0.4, 3.8, 9.6); cam.lookAt(0.4, 2.4, -1.6);
  return (t, ph) => { const s = Math.sin(ph); ch.g.rotation.z = 0.02 * s; [...cd[0].fl, ...cd[1].fl, ...ch.fl].forEach((f, i) => f.scale.y = 1.6 + 0.4 * Math.sin(ph * 3 + i));
    B.pose({ headPitch: -0.02, headYaw: 0.08 * s, armL: { fwd: 1.4, out: 0.1, elbow: 1.5 }, armR: { fwd: 0.05, out: 0.05, elbow: 0.2 } });
    G[0].pose({ headYaw: -0.3 + 0.2 * s, armR: { fwd: 1.0 + 0.3 * Math.sin(ph * 2), elbow: 1.0 } }); G[1].pose({ headYaw: 0.3 * Math.sin(ph + 1), headPitch: 0.1 }); G[2].pose({ headYaw: 0.4, armL: { fwd: 1.0, elbow: 1.6 } }); }; }
