// 장면2: 기생집 방. 왼쪽 송이(채봉, rot -π/2+0.5)가 서안 앞에서 시 쓴 종이를 내밀고, 오른쪽 필성(rot π/2-0.5, 갓)이 붓을 든 채 놀라 바라봄. 병풍·촛불
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.95); K.ground(scene, { color: '#e8dcbe', line: '#d6c7a0', tiles: 4, repeat: 5 });
  K.box(24, 10, 0.2, 0xeee6d2, 0, 5, -3.6, scene); folding(K, scene, 0, 0, -3.2, 6, 1.0, 3.4); K.box(24, 0.4, 0.3, 0x8a7357, 0, 6.6, -3.4, scene);
  desk(K, scene, 0, -0.6, 2.4); const pp = paper(K, 0.8, 0.5); pp.rotation.x = -Math.PI / 2; pp.position.set(0.3, 0.82, -0.6); scene.add(pp); K.cyl(0.25, 0.25, 0.08, 0x2e2e2c, -0.7, 0.84, -0.7, scene, 12);
  const cd = candle(K, scene, -3.6, 0, -1.6); K.cyl(0.5, 0.4, 1.4, 0xe8e4da, 4.0, 0.7, -2.0, scene, 14); flower(K, scene, 4.0, -2.0, 1.0);
  const C = K.person(scene, { x: -1.7, z: -0.5, rot: -Math.PI / 2 + 0.5, coat: 0xe9dfe4, outfit: 'jeogori', skirt: 'chima', skirtC: 0x5e5a6e, hair: 'bun', eyes: 'narrow', brows: 'flat', mouth: 'small', seed: 20031 }); whiten(K, C, 0xf4eef0);
  const sheet = paper(K, 0.6, 0.8); C.hold('R', sheet, { at: [0, -0.2, -0.1], rot: [0.3, 0, 0] });
  const P = K.person(scene, { x: 1.7, z: -0.5, rot: Math.PI / 2 - 0.5, coat: 0xf3f0e8, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'open', seed: 20032 });
  const br = brush(K); P.hold('R', br, { at: [0, -0.15, 0] });
  K.box(2.6, 0.08, 1.4, 0xb8a88a, -1.9, 0.04, -0.4, scene); K.box(2.6, 0.08, 1.4, 0xb8a88a, 1.9, 0.04, -0.4, scene);
  cam.position.set(0, 3.6, 6.6); cam.lookAt(0, 2.0, -0.8);
  return (t, ph) => { const s = Math.sin(ph); if (cd) cd(ph);
    C.pose({ bob: -1.15, lean: 0.12, headYaw: -0.1, headPitch: -0.05, headTilt: 0.08, armR: { fwd: 1.2 + 0.15 * s, out: 0.05, elbow: 0.6 }, armL: { fwd: 0.7, out: 0.1, elbow: 1.3 } });
    P.pose({ bob: -1.15, lean: -0.05 + 0.06 * s, headPitch: 0.05, headYaw: 0.1 * Math.sin(ph * 2), armR: { fwd: 1.0, out: 0.1, elbow: 1.2 + 0.2 * s }, armL: { fwd: 0.6, out: 0.15, elbow: 1.0 } }); }; }
