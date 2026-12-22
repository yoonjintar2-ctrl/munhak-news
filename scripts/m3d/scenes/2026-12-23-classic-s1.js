// 장면1: 갯바위 앞 얕은 바다. 어머니 해녀(왼쪽)와 어린 해순(오른쪽)이 물 위로 어깨까지 내밀고(서로 마주 보며), 테왁이 둥둥. 바위 위 망사리·물안경, 갈매기 둘
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0f2f2, fog: [0xeceeee, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#c8d4da', line: '#bccad0', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'shore', seed: 2311 });
  const sea = L.seaWater(K, scene, 6, 0xb8c8d0, 22); L.rock(K, scene, 4.2, -2.6, 1.6); L.rock(K, scene, -5.4, -3.4, 1.2); L.mangsari(K, scene, 4.0, 1.25, -2.4); K.box(0.4, 0.12, 0.2, 0x3a3a38, 4.8, 1.32, -2.0, scene);
  const M = K.person(scene, { x: -1.4, z: 0, rot: -Math.PI / 2 + 0.5, coat: 0xf4f2ec, outfit: 'sweater', hair: 'kerchief', hairC: 0xffffff, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 23111 });
  const D = K.person(scene, { x: 1.2, z: 0.2, rot: Math.PI / 2 - 0.4, coat: 0xf4f2ec, outfit: 'vest', sleeve: 0xf4f2ec, hair: 'kerchief', hairC: 0xffffff, eyes: 'wide', brows: 'up', mouth: 'open', scale: 0.8, seed: 23112 });
  const T1 = L.tewak(K, scene, -0.3, 0.2, 0.9), T2 = L.tewak(K, scene, 2.4, 0.2, 1.2);
  const b1 = K.bird(scene, { cx: 0, cy: 6.5, cz: -8, rx: 5, rz: 2, s: 0.8 }), b2 = K.bird(scene, { cx: 3, cy: 7.5, cz: -10, rx: 4, rz: 2, s: 0.7 });
  cam.position.set(0.3, 2.6, 7.6); cam.lookAt(0.3, 0.9, -0.5);
  return (t, ph) => { const s = Math.sin(ph); sea.update(ph); b1.update(ph); b2.update(ph, 2);
    T1.position.y = 0.2 + 0.06 * Math.sin(ph + 0.5); T2.position.y = 0.2 + 0.06 * Math.sin(ph + 2);
    M.pose({ bob: -1.95 + 0.08 * s, headYaw: 0.1 * s, armR: { fwd: 1.3, out: 0.2, elbow: 0.6, point: true }, armL: { fwd: 0.6, out: 0.3, elbow: 0.4 } });
    D.pose({ bob: -1.45 + 0.08 * Math.sin(ph + 1.5), headPitch: -0.1, headTilt: 0.1 * s, armL: { fwd: 0.8 + 0.2 * s, out: 0.3, elbow: 0.5 }, armR: { fwd: 0.8 - 0.2 * s, out: 0.3, elbow: 0.5 } }); }; }
