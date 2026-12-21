// 장면3: 셋방 문간. 짐(rot π, 카메라 쪽을 봄)이 열린 문 앞에 멈춰 서서 델라를 바라보고, 짧은 머리 델라(rot 0+0.2, 안쪽 짐을 봄)가 두 손을 모으고 올려다본다. 커피 주전자·프라이팬·작은 전나무
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d8cfc0', line: '#c4b8a4', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2231 });
  const dr = L.door(K, scene, -0.6, -4.6, 0); L.stove(K, scene, 4.2, -5.6, 2.6); const pot = L.bigPot(K, scene, 3.6, 1.45, -5.6, 0.35); const st = L.steam(K, scene, 3.6, 2.0, -5.6, 0.07, 5); K.cyl(0.4, 0.4, 0.06, 0x45443f, 4.8, 1.48, -5.6, scene, 14); L.firTree(K, scene, -4.8, 0, -5.2, 1.2); L.sofa(K, scene, -5.6, -2.2, 3.0, Math.PI / 2);
  const J = K.person(scene, { x: -0.6, z: -3.9, rot: Math.PI - 0.67, coat: 0x4e4e52, outfit: 'longcoat', hair: 'short', hairC: 0x2a2624, eyes: 'wide', brows: 'flat', mouth: 'line', scale: 1.04, seed: 22311 });
  const D = K.person(scene, { x: 2.2, z: -0.2, rot: 0.67, coat: 0x9aa48a, outfit: 'sweater', skirt: 'pleat', skirtC: 0x6a6a74, hair: 'curly', hairC: 0x6a4630, eyes: 'wide', brows: 'worried', mouth: 'small', seed: 22312 });
  cam.position.set(-3.2, 3.5, 6.2); cam.lookAt(0.6, 2.3, -2.0);
  return (t, ph) => { const s = Math.sin(ph); st((ph / 6.283) % 1); dr.h.rotation.y = 1.3;
    J.pose({ headYaw: -0.12, headPitch: 0.05, armL: { fwd: 0.15, out: 0.1, elbow: 0.2 }, armR: { fwd: 0.15, out: 0.1, elbow: 0.2 } });
    D.pose({ headYaw: 0.05 * s, headPitch: -0.12, headTilt: 0.05 * s, armL: { fwd: 0.9, out: -0.1, elbow: 1.6 }, armR: { fwd: 0.9, out: -0.1, elbow: 1.6 }, bob: 0.02 * s }); }; }
