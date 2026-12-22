// 장면3: 산골 마을 뒷산 고갯마루. 해순(rot 0, -z 먼 산 쪽을 봄, 카메라는 옆 뒤)이 소나무 곁에서 겹겹 산 너머를 바라본다. 아래 초가·밭, 바람에 솔잎·수건 흔들림
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0f0ec, fog: [0xeceae6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d8d6c4', line: '#c8c6b2', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2331, near: false });
  const pine = L.pine(K, scene, -3.4, -1.6, 1.1); L.pine(K, scene, 5.6, -3.0, 1.0); L.thatch(K, scene, -6, -9, 0.9, 0.2); L.thatch(K, scene, 2, -11, 0.8, -0.3); L.stone(K, scene, 1.6, 0.8); L.tuft(K, scene, -0.6, 1.4);
  const H = K.person(scene, { x: 0.4, z: 0, rot: -0.5, coat: 0xece6d8, outfit: 'jeogori', skirt: 'chima', skirtC: 0x7a7468, hair: 'kerchief', hairC: 0xf8f6f0, eyes: 'closed', brows: 'worried', mouth: 'small', seed: 23311 });
  const lv = L.leaves(K, scene, 7, [-5, 5, -3, 2], 0x8a8a70);
  cam.position.set(5.0, 3.4, 8.4); cam.lookAt(-0.4, 2.2, -3.0);
  return (t, ph) => { const s = Math.sin(ph), u = ph / 6.283; if (lv && lv.update) lv.update(ph); else if (typeof lv === 'function') lv(u, ph); if (pine && pine.rotation) pine.rotation.z = 0.02 * s;
    H.pose({ headPitch: -0.12, headYaw: 0.12 * s, headTilt: 0.05, armL: { fwd: 0.9, out: -0.1, elbow: 1.9 }, armR: { fwd: 0.15, out: 0.1, elbow: 0.3 + 0.1 * s } }); }; }
