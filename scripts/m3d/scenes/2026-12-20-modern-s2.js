// 장면2: 초가 마당의 서두른 혼례. 가운데 곱단이(원삼 차림, 고개 숙임)가 가마 곁에 서 있고, 오른쪽 양복·중절모의 나이 든 신랑이 앞서 서 있으며 왼쪽 어머니가 소매로 눈물을 훔친다
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xf3f1ea, fog: [0xf0eee6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#e6e0cf', line: '#d6cdb6', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2013 });
  thatch(K, scene, -1.0, -6.0, 1.4); wall(K, scene, -8, -3.5, -3.5, 1.2); [[-6.6, -1.6], [-6.0, -0.8]].forEach(([x, z], i) => K.cyl(0.5 - i * 0.08, 0.4, 1.0, 0x6e5f4b, x, 0.5, z, scene, 12)); gama(K, scene, 2.0, -1.8, 0);
  const tb = grp(K, scene, -3.6, 0, -2.0); K.box(2.2, 0.1, 1.0, 0x8a7357, 0, 1.1, 0, tb); [-0.9, 0.9].forEach(x => K.box(0.1, 1.1, 0.9, 0x6e5f4b, x, 0.55, 0, tb)); K.cyl(0.25, 0.25, 0.4, 0xffffff, -0.5, 1.35, 0, tb, 12); K.cyl(0.2, 0.2, 0.5, 0x7d836f, 0.4, 1.4, 0, tb, 12);
  const line = grp(K, scene, 0, 4.6, -3.0); K.line([[-6, 0, 0], [6, 0, 0]], line); const cl = [0, 1, 2, 3, 4].map(i => { const m = K.box(0.5, 0.06, 0.02, [0xf3efe2, 0x8a867e, 0xd8d2c2][i % 3], -4 + i * 2, -0.05, 0, line); return m; });
  const G = K.person(scene, { x: 0.0, z: -0.3, rot: Math.PI + 0.1, coat: 0x8a6f7a, outfit: 'jeogori', skirt: 'chima', skirtC: 0x5e5a6e, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 20131 });
  const H = K.person(scene, { x: 3.6, z: 0.6, rot: Math.PI / 2 + 0.9, coat: 0x3a3a3c, outfit: 'suit', hair: 'fedora', beard: 'mustache', eyes: 'narrow', brows: 'stern', mouth: 'line', glasses: true, seed: 20132 });
  const O = K.person(scene, { x: -2.6, z: 0.4, rot: -Math.PI / 2 - 0.9, coat: 0xbab3a0, outfit: 'apron', skirt: 'tiered', skirtC: 0x8a867e, hair: 'kerchief', eyes: 'closed', brows: 'worried', mouth: 'frown', scale: 0.95, seed: 20133 });
  cam.position.set(0.3, 3.9, 8.6); cam.lookAt(0.3, 2.4, -1.0);
  return (t, ph) => { const s = Math.sin(ph); cl.forEach((m, i) => m.rotation.x = 0.3 * Math.sin(ph * 2 + i));
    G.pose({ headPitch: -0.35 + 0.04 * s, armL: { fwd: 0.9, out: 0.02, elbow: 1.5 }, armR: { fwd: 0.9, out: 0.02, elbow: 1.5 } });
    H.pose({ headYaw: -0.2 + 0.1 * s, armL: { fwd: 0.2, out: 0.05, elbow: 0.3 }, armR: { fwd: 0.4, out: 0.05, elbow: 0.8 } });
    O.pose({ lean: 0.1, headPitch: -0.2, headTilt: 0.15, armR: { fwd: 1.3 + 0.1 * Math.sin(ph * 2), out: 0.05, elbow: 2.2 }, armL: { fwd: 0.5, out: 0.1, elbow: 0.9 } }); }; }
