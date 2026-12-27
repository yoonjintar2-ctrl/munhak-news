// 장면1: 가게 안(밤). 뒤쪽 셔터 우편 투입구에서 편지 낙하, 청년 셋이 셔터 쪽으로 돌아봄(rot 0 근처 → 뒷모습 비스듬, 고개 돌려 옆얼굴). 빈 선반·상자, 손전등 빛 흔들림
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xd8d6d0, fog: [0xd4d2cc, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#ccc6b8', line: '#beb8aa', tiles: 5, repeat: 6 });
  K.box(30, 12, 0.2, 0xd2ccc0, 0, 6, -5.2, scene); const sh = K.box(4.4, 3.2, 0.08, 0xb4b2ac, 0, 1.6, -5.0, scene); for (let y = 0.2; y < 3.2; y += 0.3) K.box(4.4, 0.03, 0.1, 0x8e8c86, 0, y, -4.95, scene); K.box(0.5, 0.09, 0.12, 0x2a2a2a, 0, 1.5, -4.92, scene);
  L.shelf(K, scene, -4.4, -3.6, 2.4, 0); L.shelf(K, scene, 4.4, -3.6, 2.4, 0); [[-3.4, 0.6], [3.6, 1.0], [-4.6, 1.4]].forEach(([x, z], i) => K.box(0.9, 0.7, 0.7, 0xb8a888 + i * 0x040404, x, 0.35, z, scene));
  const lt = L.letter(K); scene.add(lt);
  const A = K.person(scene, { x: -1.6, z: 0.6, rot: 0.6, coat: 0x4a5058, outfit: 'longcoat', hair: 'curly', hairC: 0x1a1a1a, eyes: 'wide', brows: 'up', mouth: 'open', seed: 28121 });
  const S = K.person(scene, { x: 0.2, z: 1.2, rot: 0.0, coat: 0x8a8478, outfit: 'sweater', hair: 'short', hairC: 0x141414, eyes: 'wide', brows: 'up', mouth: 'small', seed: 28122 });
  const H = K.person(scene, { x: 1.9, z: 0.5, rot: -0.6, coat: 0x6a7a6a, outfit: 'vest', sleeve: 0xd8d4c8, hair: 'cap', hairC: 0x2a2a2a, eyes: 'wide', brows: 'worried', mouth: 'open', seed: 28123, scale: 0.97 });
  const F = L.flashlight(K); S.hold('R', F.g, { at: [0, -0.2, 0.1], rot: [-1.4, 0, 0] });
  cam.position.set(0.8, 3.6, 8.0); cam.lookAt(0.0, 1.8, -2.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); const q = Math.min(1, u * 1.5);
    lt.position.set(0.1 * q, 1.45 - 1.4 * q, -4.8 + 0.6 * q); lt.rotation.set(-1.4 * q, 0, 0.5 * q);
    F.b.material.opacity = 0.3 + 0.06 * s;
    A.pose({ headYaw: 0.4, lean: -0.05 * q, armL: { fwd: 0.6 * q, elbow: 1.2 }, armR: { fwd: 0.3, elbow: 1.0 } });
    S.pose({ headPitch: -0.15 * q, armR: { fwd: 0.9, elbow: 0.3 }, armL: { fwd: 0.2, elbow: 0.5 } });
    H.pose({ headYaw: -0.4, armR: { fwd: 1.2 * q, elbow: 0.3, point: true }, armL: { fwd: 0.2, elbow: 0.6 } }); }; }
