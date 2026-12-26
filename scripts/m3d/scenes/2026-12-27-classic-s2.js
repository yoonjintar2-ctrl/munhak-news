// 장면2: 개령동 작은 집, 밤. 소반 사이 양생(rot -π/2+0.3, 오른쪽 아가씨를 봄)과 아가씨(rot +π/2-0.3, 왼쪽 양생을 봄). 등잔불·잔 들기·창밖 덤불
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0eadc, fog: [0xece6d8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#dccaa6', line: '#cebc98', tiles: 5, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2703 });
  L.soban(K, scene, 0, -0.4, 0.95); L.bowl(K, scene, -0.3, 1.0, -0.5, 0.22); L.bowl(K, scene, 0.35, 1.0, -0.3, 0.18); const lamp = L.oilLamp(K, scene, 1.8, 0, -2.6);
  L.paperWin(K, scene, -2.8, 3.0, -4.4, 2.4, 2.2); L.paperWin(K, scene, 2.4, 3.0, -4.4, 2.0, 2.2); L.jar(K, scene, -5.0, -3.0, 0.8); const tf = L.tuft(K, scene, -4.4, -5.6, 1.4);
  const Y = K.person(scene, { x: -1.9, z: -0.4, rot: -Math.PI / 2 - 0.4, coat: 0xf0eee6, outfit: 'durumagi', hair: 'topknot', hairC: 0x1a1a1a, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 27031 });
  const A = K.person(scene, { x: 1.9, z: -0.4, rot: Math.PI / 2 + 0.4, coat: 0xf4ece0, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6a7a9a, hair: 'braid', hairC: 0x161616, eyes: 'closed', brows: 'up', mouth: 'smile', seed: 27032 });
  Y.root.position.y = -0.7; A.root.position.y = -0.7;
  const cp = L.cup(K, scene, 0, 0, 0); Y.hold('R', cp, { at: [0, -0.1, 0.1] });
  cam.position.set(0.2, 3.3, 7.4); cam.lookAt(0, 1.6, -1.0);
  return (t, ph) => { const s = Math.sin(ph); lamp(ph);
    Y.pose({ headYaw: 0.1 * s, headTilt: 0.06 * s, armR: { fwd: 0.9 + 0.25 * s, out: -0.1, elbow: 1.3 }, armL: { fwd: 0.5, elbow: 1.2 } });
    A.pose({ headTilt: -0.12 * s, headPitch: 0.05 * Math.cos(ph), armL: { fwd: 1.1 + 0.15 * s, out: -0.1, elbow: 1.8 }, armR: { fwd: 0.6, elbow: 1.0 } }); }; }
