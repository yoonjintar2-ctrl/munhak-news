// 장면3: 갈림길. 늙은 아내(rot π/2+0.5, 왼쪽으로 돌아섬) 눈물 닦음, 늙은 조신(rot -π/2+0.4, 아내 쪽) 손 내밀고 멈춤. 장승, 마른 풀 흔들림, 새
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2efe6, fog: [0xeeebe2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0d6c0', line: '#d2c6ac', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2504 });
  K.box(1.6, 0.02, 14, 0xcfc2a4, -2.5, 0.02, -4, scene).rotation.y = 0.6; K.box(1.6, 0.02, 14, 0xcfc2a4, 2.5, 0.021, -4, scene).rotation.y = -0.6;
  L.jangseung(K, scene, 0, -3.2, 1.0); L.jangseung(K, scene, 1.2, -3.4, 0.9); const r1 = L.reeds(K, scene, -5.6, 0.2, 9, 0xb0a480); const r2 = L.reeds(K, scene, 5.4, 0.6, 8, 0xb0a480); L.bare(K, scene, -7, -5, 1.1); L.rock(K, scene, 3.8, -1.4, 0.7, 0x8a8680);
  const W = K.person(scene, { x: -1.6, z: 0.4, rot: Math.PI / 2 + 0.75, coat: 0xbcb09c, outfit: 'jeogori', skirt: 'chima', skirtC: 0x5e5a52, hair: 'bun', hairC: 0xd0d0cc, eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 25041 });
  const F = K.person(scene, { x: 1.6, z: 0.6, rot: Math.PI / 2 + 0.25, coat: 0x8a8070, outfit: 'durumagi', hair: 'topknot', hairC: 0xdcdcd8, eyes: 'wide', brows: 'worried', mouth: 'open', beard: 'beard', seed: 25042 });
  const b1 = K.bird(scene, { cx: 0, cy: 7.5, cz: -12, rx: 5, rz: 2, s: 0.8 });
  cam.position.set(0, 3.3, 8.2); cam.lookAt(0, 2.0, -0.6);
  return (t, ph) => { const s = Math.sin(ph); r1.update(ph); r2.update(ph); b1.update(ph);
    W.pose({ headPitch: -0.3, headYaw: 0.2 * s, lean: 0.1, armR: { fwd: 1.2, out: -0.1, elbow: 1.8 + 0.15 * s }, armL: { fwd: 0.2, elbow: 0.4 } });
    F.pose({ headPitch: 0.05, lean: -0.1 - 0.05 * s, armL: { fwd: 1.0 + 0.2 * s, out: 0.1, elbow: 0.3 }, armR: { fwd: 0.2, elbow: 0.3 } }); }; }
