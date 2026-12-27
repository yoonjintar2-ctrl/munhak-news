// 장면1: 초가 마당. 노파(앞치마·긴치마·머릿수건, 오른쪽 rot π/2+0.5 → 왼쪽 김생 봄) 손짓하며 이야기, 김생(rot -π/2-0.5, 오른쪽 노파 봄) 두 손 모아 고개 숙임. 장독·돌담·빨래 흔들림
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0ede4, fog: [0xece9e0, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0d6c0', line: '#d2c8b0', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2802 });
  L.thatch(K, scene, -0.5, -6.5, 1.0); L.wall(K, scene, -9, -3, -2.8, 1.3); L.jar(K, scene, 3.6, -2.2, 0.8); L.jar(K, scene, 4.4, -1.6, 0.6); L.persimmon(K, scene, 6.5, -4.5, 0.9);
  const cl = []; for (let i = 0; i < 3; i++) cl.push(K.box(0.7, 0.9, 0.04, [0xf6f4ee, 0xd8d4c8, 0xeeeae0][i], -4.2 + i * 1.0, 2.9, -2.2, scene)); K.line([[-5, 3.4, -2.2], [-1.2, 3.4, -2.2]], scene);
  const O = K.person(scene, { x: 1.3, z: 0.2, rot: Math.PI / 2 + 0.55, coat: 0xc8c0b0, outfit: 'apron', skirt: 'long', skirtC: 0x6a645a, hair: 'kerchief', hairC: 0x3a3a3a, eyes: 'smile', brows: 'up', mouth: 'open', seed: 28021, scale: 0.92 });
  const G = K.person(scene, { x: -1.2, z: 0.5, rot: -Math.PI / 2 - 0.5, coat: 0xf0eee6, outfit: 'durumagi', hair: 'gat', hairC: 0x141414, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 28022 });
  cam.position.set(0.2, 3.3, 8.4); cam.lookAt(0.1, 2.0, -0.8);
  return (t, ph) => { const s = Math.sin(ph); cl.forEach((c, i) => c.rotation.y = 0.12 * Math.sin(ph + i));
    O.pose({ headYaw: 0.1 * s, headTilt: 0.1 * Math.sin(ph * 2), armR: { fwd: 0.9 + 0.5 * Math.max(0, Math.sin(ph * 2)), out: 0.2, elbow: 1.0 }, armL: { fwd: 0.4, elbow: 1.2 } });
    G.pose({ headPitch: -0.3 - 0.1 * K.win(ph, 0.2, 0.6, 0.1), lean: 0.12, armL: { fwd: 0.9, out: -0.3, elbow: 1.6 }, armR: { fwd: 0.9, out: -0.3, elbow: 1.6 } }); }; }
