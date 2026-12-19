// 「채봉감별곡」 대표: 봄 후원. 왼쪽 채봉(rot -π/2-0.6, 오른쪽 앞을 봄, 수건 든 손)이 담 너머 필성(rot +0.6)을 수줍게 보고, 몸종 취향이 입을 가리고 웃는다. 꽃잎이 날림
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.95); K.ground(scene, { color: '#e6e0cf', line: '#d6cdb6', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2001 });
  wall(K, scene, -1.2, 7.5, -2.4, 1.7); const b1 = blossom(K, scene, -4.6, -3.6, 1.1), b2 = blossom(K, scene, 6.2, -5.0, 1.0); thatch(K, scene, 3.5, -9, 0.8);
  K.box(2.4, 0.2, 1.2, 0xb8b2a4, -2.8, 0.1, 0.6, scene); [[-5.6, 0.8], [-6.2, 1.6]].forEach(([x, z]) => K.cyl(0.5, 0.4, 0.9, 0x8a7357, x, 0.45, z, scene, 12)); flower(K, scene, -1.0, 1.2, 1.1); flower(K, scene, -0.5, 1.6, 0.9);
  const C = K.person(scene, { x: -1.6, z: -0.6, rot: -Math.PI / 2 - 0.6, coat: 0xf0ebdf, outfit: 'jeogori', skirt: 'chima', skirtC: 0x8a6f7a, hair: 'braid', eyes: 'smile', brows: 'up', mouth: 'small', seed: 20011 }); whiten(K, C, 0xf6f2e8);
  const hk = K.box(0.5, 0.5, 0.02, 0xffffff, 0, 0, 0, scene); C.hold('L', hk, { at: [0, -0.3, 0], rot: [0, 0, 0.3] });
  const T = K.person(scene, { x: -3.7, z: 0.4, rot: -Math.PI / 2 - 0.7, coat: 0xbab3a0, outfit: 'apron', skirt: 'long', skirtC: 0x8a867e, hair: 'kerchief', eyes: 'smile', brows: 'flat', mouth: 'smile', scale: 0.92, seed: 20012 });
  const P = K.person(scene, { x: 3.0, z: -3.3, rot: Math.PI / 2 + 0.6, coat: 0xf3f0e8, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'smile', seed: 20013 });
  const pt = []; for (let i = 0; i < 10; i++) pt.push(K.box(0.12, 0.02, 0.1, 0xffffff, 0, 0, 0, scene));
  cam.position.set(0.4, 4.0, 8.4); cam.lookAt(0, 2.6, -1.4);
  return (t, ph) => { const s = Math.sin(ph), u = ph / 6.283; pt.forEach((m, i) => { const q = (u + i / 10) % 1; m.position.set(-5 + 9 * q + 0.4 * Math.sin(ph * 2 + i), 5.6 - 4.8 * q, -1.5 + (i % 4) * 0.7); m.rotation.set(ph * 2 + i, i, ph * 3); }); [b1, b2].forEach((b, k) => b.br.forEach((m, i) => m.rotation.z = 0.04 * Math.sin(ph * 2 + i + k)));
    C.pose({ headYaw: 0.1, headPitch: -0.12 + 0.05 * s, headTilt: 0.12, torsoYaw: -0.15, armL: { fwd: 0.9, out: 0.1, elbow: 1.5 }, armR: { fwd: 1.0 + 0.1 * s, out: 0.05, elbow: 1.9 } });
    T.pose({ headYaw: 0.3, headTilt: -0.1, armR: { fwd: 1.1, out: 0.05, elbow: 2.1 + 0.15 * Math.sin(ph * 2) }, armL: { fwd: 0.2, out: 0.1, elbow: 0.4 } });
    P.pose({ bob: 0, lean: 0.15, headYaw: 0.2 + 0.1 * s, headPitch: -0.1, armR: { fwd: 0.6, out: 0.1, elbow: 0.8 }, armL: { fwd: 0.4, out: 0.1, elbow: 0.6 } }); }; }
