// 장면3: 주막 작은 방. 술상을 사이에 두고 왼쪽 사내(rot -π/2+0.5)와 오른쪽 여인(rot π/2-0.5)이 마주 앉아 고개 숙임, 등잔불 흔들림
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, candle, curtain, scroll, pole, jige, rafter, stone, tuft, soban, flag, parrot, ladder, violin, corn } from './2026-12-19-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.95); K.ground(scene, { color: '#e8dcbe', line: '#d6c7a0', tiles: 4, repeat: 5 });
  K.box(24, 10, 0.2, 0xeee6d2, 0, 5, -3.2, scene); K.box(24, 0.4, 0.3, 0x8a7357, 0, 6.4, -3.0, scene); K.box(0.3, 7, 0.3, 0x8a7357, -5.4, 3.5, -3.0, scene); K.box(0.3, 7, 0.3, 0x8a7357, 5.4, 3.5, -3.0, scene);
  const dr = grp(K, scene, 2.4, 0, -3.05); K.box(3.0, 5.2, 0.06, 0xfbf8ee, 0, 3.2, 0, dr); for (let i = 0; i <= 5; i++) K.box(3.0, 0.06, 0.1, 0x8a7357, 0, 0.6 + i * 1.04, 0.04, dr); for (let i = 0; i <= 4; i++) K.box(0.06, 5.2, 0.1, 0x8a7357, -1.5 + i * 0.75, 3.2, 0.04, dr);
  const cal = grp(K, scene, -2.6, 4.4, -3.05); K.box(1.1, 1.5, 0.04, 0xffffff, 0, 0, 0, cal); for (let i = 0; i < 4; i++) K.box(0.8, 0.05, 0.05, 0x8a867e, 0, 0.3 - i * 0.25, 0.03, cal); K.box(0.6, 0.25, 0.05, 0x45443f, 0, 0.55, 0.03, cal);
  soban(K, scene, 0, -0.6, 1.25); const btl = K.cyl(0.16, 0.2, 0.75, 0x7d836f, -0.25, 1.4, -0.7, scene, 12); K.cyl(0.07, 0.09, 0.2, 0x7d836f, -0.25, 1.85, -0.7, scene, 8); const cups = [[0.45, -0.3], [-0.6, -0.1]].map(([x, z]) => K.cyl(0.14, 0.1, 0.16, 0xffffff, x, 1.1, z - 0.6, scene, 12)); K.cyl(0.35, 0.25, 0.14, 0xf1eee4, 0.35, 1.08, -1.2, scene, 14);
  const lp = oilLamp(K, scene, -3.6, 0, -1.6);
  const M = K.person(scene, { x: -1.75, z: -0.6, rot: -Math.PI / 2 + 0.55, coat: 0x6e6a5e, outfit: 'durumagi', pants: 0xd8d2c2, hair: 'short', beard: 'mustache', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 19041 });
  const W = K.person(scene, { x: 1.75, z: -0.6, rot: Math.PI / 2 - 0.55, coat: 0xeae4d6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x8a867e, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 19042 }); whiten(K, W, 0xf3efe5);
  K.box(2.6, 0.08, 1.4, 0xd8cdb4, -1.9, 0.04, -0.4, scene); K.box(2.6, 0.08, 1.4, 0xd8cdb4, 1.9, 0.04, -0.4, scene);
  cam.position.set(0, 3.7, 6.4); cam.lookAt(0, 2.0, -0.8);
  return (t, ph) => { const s = Math.sin(ph); lp(ph); cups[0].rotation.z = 0; btl.rotation.z = 0;
    M.pose({ bob: -1.15, lean: 0.25, headPitch: -0.35 + 0.05 * s, armL: { fwd: 0.8, out: 0.15, elbow: 1.2 }, armR: { fwd: 1.2 + 0.08 * s, out: 0.1, elbow: 1.9 } });
    W.pose({ bob: -1.15, lean: 0.2, headPitch: -0.35 + 0.05 * Math.sin(ph + 1), headTilt: 0.12, armL: { fwd: 1.25, out: 0.05, elbow: 2.0 + 0.1 * s }, armR: { fwd: 0.7, out: 0.1, elbow: 1.3 } }); }; }
