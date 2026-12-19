// 장면3: 가을 달밤 감영 별당. 왼쪽 툇마루에 채봉(rot π+0.3, 앞을 봄)이 등잔 곁에서 붓으로 쓰고, 오른쪽 문간에 아전 차림 필성(rot π/2+0.4, 왼쪽 앞을 봄)이 서서 바라봄. 단풍잎이 날림
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xe2e0d6, fog: [0xdedcd2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.8); K.ground(scene, { color: '#dad4c2', line: '#c9c0aa', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2003, night: true });
  ball(K, scene, 0.9, 0xffffff, -6, 8.6, -14);
  const h = grp(K, scene, -3.0, 0, -2.0); K.box(6, 0.6, 3, 0xb8a88a, 0, 0.3, 0, h); K.box(6.4, 0.12, 3.4, 0x8a7357, 0, 0.66, 0, h); K.box(6, 3.6, 0.2, 0xf1ece0, 0, 2.5, -1.4, h); for (let i = 0; i < 6; i++) K.box(0.08, 3.6, 0.12, 0x8a7357, -2.5 + i, 2.5, -1.3, h); [-2.9, 2.9].forEach(x => K.cyl(0.14, 0.16, 4.2, 0x6e5f4b, x, 2.1, 1.4, h, 8)); const rf = K.box(7.4, 0.3, 4.4, 0x55534e, 0, 4.5, 0, h); rf.rotation.x = 0.12;
  desk(K, h, 0.5, 1.0, 1.6); const lp = oilLamp(K, h, -0.7, 0.72, 0.9); const pp = paper(K, 0.7, 0.45); pp.rotation.x = -Math.PI / 2; pp.position.set(0.6, 1.5, 1.0); h.add(pp);
  const gt = grp(K, scene, 5.0, 0, -1.4); [-1, 1].forEach(s => K.cyl(0.14, 0.16, 3.4, 0x6e5f4b, s * 1.3, 1.7, 0, gt, 8)); K.box(3.2, 0.3, 0.5, 0x55534e, 0, 3.5, 0, gt); pine(K, scene, 7.4, -4.2, 1.1);
  const C = K.person(scene, { x: -2.5, z: -2.1, rot: Math.PI + 0.3, coat: 0xeee8dc, outfit: 'jeogori', skirt: 'chima', skirtC: 0x7a6f5e, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'line', seed: 20041 }); whiten(K, C, 0xf3efe5); C.g && 0;
  const br = brush(K); C.hold('R', br, { at: [0, -0.15, 0] });
  const P = K.person(scene, { x: 4.3, z: -0.4, rot: Math.PI / 2 + 0.4, coat: 0x55534e, outfit: 'durumagi', hair: 'gat', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 20042 });
  const lv = leaves(K, scene, 14, [-7, 7, -3, 1], 0x9a7a5a);
  cam.position.set(0.5, 4.2, 9.2); cam.lookAt(0.3, 2.4, -1.4);
  return (t, ph) => { const s = Math.sin(ph); lp(ph); lv(ph / 6.283, ph);
    C.pose({ bob: -0.55, lean: 0.25, headPitch: -0.3 + 0.04 * s, armR: { fwd: 1.0, out: 0.1, elbow: 1.0 + 0.15 * Math.sin(ph * 3) }, armL: { fwd: 0.7, out: 0.1, elbow: 1.2 } });
    P.pose({ headYaw: 0.15 + 0.1 * s, headPitch: -0.05, headTilt: 0.06, armL: { fwd: 0.2, out: 0.05, elbow: 0.3 }, armR: { fwd: 0.3, out: 0.05, elbow: 0.5 } }); }; }
