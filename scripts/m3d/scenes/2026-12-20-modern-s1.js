// 장면1: 마을 어귀 장승 곁 신작로. 오른쪽 만득이(보따리, rot -π/2 로 오른쪽=마을 밖을 향해 서서)가 뒤돌아 손을 흔들고, 왼쪽 곱단이(rot -π/2-0.5)가 서서 배웅
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xf3f1ea, fog: [0xf0eee6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#e2dccb', line: '#d2c9b3', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2012 });
  jangseung(K, scene, 0.2, -1.8, 1.0); jangseung(K, scene, 1.4, -2.0, 0.92); persimmon(K, scene, -5.2, -4.4, 0.9); thatch(K, scene, -3.2, -8.5, 1.0); thatch(K, scene, -7.5, -7.0, 0.9); bare(K, scene, 6.6, -4.5, 1.0);
  K.box(30, 0.03, 2.4, 0xd8d0ba, 4, 0.02, 0.2, scene); const tr = []; for (let i = 0; i < 4; i++) tr.push(K.box(0.3, 0.6, 0.3, 0x8a7357, 8 + i * 0.4, 0.3, -1.2 + (i % 2) * 0.4, scene));
  const M = K.person(scene, { x: 3.0, z: 0.0, rot: -Math.PI / 2 - 0.35, coat: 0x55534e, outfit: 'coat', pants: 0x45443f, hair: 'cap', eyes: 'oval', brows: 'worried', mouth: 'line', seed: 20121 }); bundle(K, M, 0xd8d2c2);
  const G = K.person(scene, { x: -1.6, z: 0.4, rot: -Math.PI / 2 - 0.6, coat: 0xeee8dc, outfit: 'jeogori', skirt: 'chima', skirtC: 0x7a7586, hair: 'braid', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 20122 }); whiten(K, G, 0xf3efe5);
  const lv = leaves(K, scene, 10, [-6, 7, -3, 1], 0x9a8a6a);
  cam.position.set(0.8, 3.8, 8.6); cam.lookAt(0.8, 2.4, -1.0);
  return (t, ph) => { const s = Math.sin(ph); lv(ph / 6.283, ph);
    M.pose({ headYaw: -1.25, torsoYaw: -0.4, headPitch: 0, armL: { fwd: 2.3, out: 0.4 + 0.25 * Math.sin(ph * 3), elbow: 0.4 }, armR: { fwd: 0.9, out: 0.1, elbow: 1.6 } });
    G.pose({ headYaw: 0.1, headPitch: -0.12 + 0.05 * s, armL: { fwd: 0.9, out: 0.05, elbow: 1.8 }, armR: { fwd: 0.95, out: 0.05, elbow: 1.8 } }); }; }
