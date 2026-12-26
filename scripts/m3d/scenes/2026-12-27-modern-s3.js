// 장면3: 밤거리. 허삼관이 일락을 업고 오른쪽(+x)으로 걸어감(rot -π/2-0.4, 카메라 쪽 비스듬). 앞쪽 오른편 국숫집 창 불빛. 전신주·낮은 지붕, 새
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xe4e2dc, fog: [0xe0ded8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d4d0c4', line: '#c6c2b6', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2714, night: true });
  L.shop(K, scene, 4.6, -3.4, 4.4, 0, 0xd8d0c0, 0x6a5a4a); const glow = K.box(2.6, 1.4, 0.06, K.flat(0xfff4c8), 4.6, 1.3, -2.36, scene); L.shop(K, scene, -3.6, -4.6, 4, 0, 0xc8c2b4, 0x5a5a5a); L.utilPole(K, scene, 1.0, -2.6); const lt = L.lantern(K); lt.position.set(3.0, 3.6, -1.8); scene.add(lt);
  const H = K.person(scene, { x: -0.8, z: 0.6, rot: -Math.PI / 2 - 0.45, coat: 0x5a6068, outfit: 'vest', sleeve: 0xe0dcd2, hair: 'short', hairC: 0x1a1a1a, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 27141 });
  const C = K.person(H.torso, { x: 0, z: 0, rot: 0, coat: 0x8a8070, outfit: 'sweater', hair: 'short', hairC: 0x1a1a1a, eyes: 'closed', brows: 'worried', mouth: 'small', scale: 0.55, seed: 27142 });
  C.root.position.set(0, -0.2, -0.55);
  cam.position.set(1.0, 3.2, 8.4); cam.lookAt(0.6, 2.0, -1.0);
  return (t, ph) => { const s = Math.sin(ph); const w = Math.sin(ph * 2); lt.rotation.z = 0.08 * s; glow.material.color.setScalar(0.92 + 0.06 * s);
    H.pose({ bob: 0.05 * Math.abs(w), lean: 0.18, headYaw: -0.2, armL: { fwd: -0.3, out: 0.3, elbow: 1.6 }, armR: { fwd: -0.3, out: 0.3, elbow: 1.6 } });
    C.pose({ headTilt: 0.25 + 0.05 * w, headYaw: 0.2 * Math.max(0, s), armL: { fwd: 1.2, out: 0.3, elbow: 0.6 }, armR: { fwd: 1.2, out: 0.3, elbow: 0.6 } }); }; }
