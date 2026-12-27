// 장면2: 달밤 궁 담장. 김생이 담에 세운 사다리를 오름(rot 0, 담 쪽을 봄 = 뒷모습 비스듬), 담 안쪽(앞) 영영이 등롱 들고 올려다봄(rot π-0.3 카메라 쪽). 등롱 흔들림·소나무·달
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xdcdad4, fog: [0xd8d6d0, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.9); K.ground(scene, { color: '#d2ccbe', line: '#c4beb0', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2803, night: true });
  L.palaceWall(K, scene, -10, 10, -2.4, 3.6); L.ladder(K, scene, -2.4, -1.25, 4.4, 0.22); L.pine(K, scene, 5.6, -0.6, 1.0); L.stoneLantern(K, scene, -5.4, 0.6, 0.7);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.0, 18, 12), K.flat(0xffffff)); moon.position.set(-6, 10, -20); scene.add(moon);
  const G = K.person(scene, { x: -2.4, z: -1.75, rot: 0.0, coat: 0xeeece4, outfit: 'durumagi', hair: 'topknot', hairC: 0x141414, eyes: 'oval', brows: 'stern', mouth: 'line', seed: 28031 }); G.root.position.y = 1.6;
  const Y = K.person(scene, { x: 1.2, z: 0.8, rot: Math.PI - 0.5, coat: 0xf2ece2, outfit: 'jeogori', skirt: 'chima', skirtC: 0x3e4a5a, hair: 'bun', hairC: 0x141414, eyes: 'wide', brows: 'worried', mouth: 'small', seed: 28032 });
  const lt = L.lantern(K); Y.hold('R', lt, { at: [0, -0.35, 0.1] });
  cam.position.set(2.4, 3.4, 8.4); cam.lookAt(-0.6, 2.8, -1.2);
  return (t, ph) => { const s = Math.sin(ph); lt.rotation.z = 0.1 * s;
    G.root.position.y = 1.6 + 0.25 * (0.5 + 0.5 * Math.sin(ph));
    G.pose({ headPitch: 0.3, headYaw: -0.9, armL: { fwd: 2.3 - 0.3 * s, elbow: 0.4 }, armR: { fwd: 1.9 + 0.3 * s, elbow: 0.5 } });
    Y.pose({ headPitch: 0.4, headYaw: 0.4, armR: { fwd: 1.0 + 0.15 * s, elbow: 0.7 }, armL: { fwd: 0.6, out: -0.2, elbow: 1.5 } }); }; }
