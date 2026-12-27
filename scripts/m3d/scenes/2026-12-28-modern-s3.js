// 장면3: 새벽 가게 뒷문. 우유 상자 앞에 청년 셋이 모여 편지 한 장을 함께 읽음(가운데 청년이 두 손으로 듦, 둘은 양옆에서 들여다봄). 자전거·화분, 전깃줄 위 새, 새벽빛
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2efe8, fog: [0xeeebe4, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2dccd', line: '#d4cebf', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2813 });
  K.box(14, 4.4, 0.4, 0xd8d0c2, 0, 2.2, -3.6, scene); L.door(K, scene, -2.8, -3.35, 0); L.milkBox(K, scene, -1.6, 1.3, -3.2); L.plant(K, scene, 3.6, -2.8, 0.9); L.plant(K, scene, 4.4, -2.6, 0.7); L.utilPole(K, scene, 6.2, -5.0);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(1.2, 18, 12), K.flat(0xffffff)); sun.position.set(-8, 7, -24); scene.add(sun);
  const b1 = K.bird(scene, { cx: 3, cy: 7.5, cz: -8, rx: 3, rz: 1, s: 0.55 }); const b2 = K.bird(scene, { cx: -2, cy: 8.5, cz: -12, rx: 4, rz: 1.2, s: 0.5 });
  const S = K.person(scene, { x: 0.2, z: 0.4, rot: Math.PI, coat: 0x8a8478, outfit: 'sweater', hair: 'short', hairC: 0x141414, eyes: 'oval', brows: 'flat', mouth: 'smile', seed: 28141 });
  const A = K.person(scene, { x: -1.4, z: 0.1, rot: Math.PI + 0.7, coat: 0x4a5058, outfit: 'longcoat', hair: 'curly', hairC: 0x1a1a1a, eyes: 'narrow', brows: 'worried', mouth: 'small', seed: 28142 });
  const H = K.person(scene, { x: 1.8, z: 0.1, rot: Math.PI - 0.7, coat: 0x6a7a6a, outfit: 'vest', sleeve: 0xd8d4c8, hair: 'cap', hairC: 0x2a2a2a, eyes: 'smile', brows: 'up', mouth: 'smile', seed: 28143, scale: 0.97 });
  const lt = L.letter(K); lt.scale.setScalar(1.4); S.hold('R', lt, { at: [0.15, -0.25, 0.15], rot: [0.9, 0, 0] });
  cam.position.set(0.3, 3.2, 7.8); cam.lookAt(0.2, 2.2, -0.8);
  return (t, ph) => { const s = Math.sin(ph); b1.update(ph); b2.update(ph);
    S.pose({ headPitch: -0.35, headYaw: 0.05 * s, armR: { fwd: 1.1, out: -0.2, elbow: 1.0 }, armL: { fwd: 1.1, out: -0.3, elbow: 1.1 } });
    A.pose({ headPitch: -0.3, headYaw: -0.4, lean: 0.12 + 0.03 * s, armL: { fwd: 0.3, elbow: 1.4 }, armR: { fwd: 0.5, elbow: 1.2 } });
    H.pose({ headPitch: -0.3, headYaw: 0.4, lean: 0.1, headTilt: 0.1 * Math.sin(ph * 2), armR: { fwd: 0.4, elbow: 1.3 }, armL: { fwd: 0.6 * Math.max(0, s), elbow: 0.8 } }); }; }
