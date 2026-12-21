// 장면3: 밤바다 모래밭. 존(왼쪽, rot π-0.3)과 카디건 소녀(오른쪽, rot π-0.3)가 나란히 카메라 쪽으로 걷고, 존이 고개를 숙여 소녀를 내려다본다. 멀리 등대 불빛(돌아감)·달·잔물결
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xb8c0cc, fog: [0xb4bcc8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.8); K.ground(scene, { color: '#d8d2c0', line: '#c8c0aa', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'shore', seed: 2232, night: true });
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), K.lam(0x8a98a8)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.04, -22); scene.add(sea);
  const rip = []; for (let i = 0; i < 10; i++) rip.push(K.box(1.6, 0.03, 0.08, 0xe8ecf0, -12 + i * 2.7, 0.08, -7.4 - (i % 3) * 1.5, scene));
  const LH = L.lighthouse(K, scene, 9, -20, 1.0); L.ball(K, scene, 1.3, 0xfffbe8, -26, 14, -40); [[-4.5, 0.4], [4.2, -1.2], [-2.6, -2.8]].forEach(([x, z]) => L.stone(K, scene, x, z, 0.4)); L.tuft(K, scene, -5.2, -0.6, 1); L.tuft(K, scene, 5.0, 0.2, 0.9);
  const J = K.person(scene, { x: -0.9, z: -0.8, rot: Math.PI - 0.3, coat: 0x5a5a52, outfit: 'longcoat', hair: 'cap', hairC: 0x2e2c2a, eyes: 'narrow', brows: 'flat', mouth: 'small', seed: 22241 });
  const G = K.person(scene, { x: 0.8, z: -0.5, rot: Math.PI - 0.3, coat: 0xc8c0b0, outfit: 'sweater', skirt: 'tiered', skirtC: 0x8a8090, hair: 'ponytail', hairC: 0x8a6a4a, eyes: 'oval', brows: 'flat', mouth: 'line', scale: 0.66, seed: 22242 });
  cam.position.set(0.8, 3.0, 7.0); cam.lookAt(0, 1.9, -2.0);
  return (t, ph) => { const s = Math.sin(ph); LH.bg.rotation.y = ph; rip.forEach((r, i) => r.position.z = -7.4 - (i % 3) * 1.5 + 0.3 * Math.sin(ph + i));
    J.pose({ headYaw: -0.45, headPitch: 0.3, bob: 0.03 * Math.abs(Math.sin(ph * 2)), armL: { fwd: 0.15 * Math.sin(ph * 2), out: 0.05, elbow: 0.3 }, armR: { fwd: 0.2, out: 0.15, elbow: 0.3 } });
    G.pose({ headYaw: 0.3, headPitch: -0.25, bob: 0.03 * Math.abs(Math.sin(ph * 2 + 1)), armL: { fwd: 0.25, out: 0.2, elbow: 0.3 }, armR: { fwd: 0.15 * Math.sin(ph * 2 + 1), out: 0.05, elbow: 0.3 } }); }; }
