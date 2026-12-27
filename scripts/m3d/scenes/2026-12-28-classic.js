// 「영영전」 대표: 봄날 서울 거리. 김생(갓·두루마기, rot π-0.6, 고개를 오른쪽 영영 쪽으로) 걸음 멈춤, 영영(저고리·치마, 바구니, 진행 방향 +x, rot -π/2+0.4) 지나감. 꽃잎·새·꽃나무
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0ede6, fog: [0xece9e2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2dac8', line: '#d4ccb8', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2801 });
  L.palaceWall(K, scene, -9, 9, -4.2, 3.0); L.giwa(K, scene, 5.5, -8, 0.8); const T = L.blossom(K, scene, -4.2, -2.6, 1.2); L.jar(K, scene, 5.2, -2.6, 0.7); L.stoneLantern(K, scene, 6.6, -3.0, 0.7);
  const G = K.person(scene, { x: -1.4, z: 0.6, rot: Math.PI - 0.3, coat: 0xf2f0ea, outfit: 'durumagi', hair: 'gat', hairC: 0x141414, eyes: 'wide', brows: 'up', mouth: 'small', seed: 28011 });
  const Y = K.person(scene, { x: 1.6, z: -0.2, rot: -Math.PI / 2 - 0.5, coat: 0xe8d8c8, outfit: 'jeogori', skirt: 'chima', skirtC: 0x5a4a6a, hair: 'braid', hairC: 0x161616, eyes: 'closed', brows: 'flat', mouth: 'small', seed: 28012 });
  const bk = L.basket(K, scene, 0, 0, 0, 0.32); Y.hold('L', bk, { at: [0, -0.3, 0.1] });
  const pet = []; for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), K.lam(0xfbf8f6)); scene.add(m); pet.push([m, i / 12, -5.5 + (i * 1.37) % 6, -2.4 + (i * 0.71) % 3.2]); }
  const b1 = K.bird(scene, { cx: 1, cy: 8, cz: -12, rx: 5, rz: 2, s: 0.7 });
  cam.position.set(0.4, 3.4, 8.8); cam.lookAt(0.2, 2.2, -1.0);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); b1.update(ph);
    pet.forEach(([m, k, x, z]) => { const q = (u + k) % 1; m.position.set(x + 1.6 * q, 5.0 - q * 4.9, z + 0.2 * Math.sin(q * 8 + k * 6)); });
    G.pose({ headYaw: 0.7 + 0.15 * s, torsoYaw: 0.2, armR: { fwd: 0.6 + 0.4 * K.win(ph, 0.3, 0.8, 0.12), elbow: 0.8 }, armL: { fwd: -0.2, elbow: 0.6 } });
    Y.pose({ bob: 0.04 * Math.abs(Math.sin(ph * 2)), headPitch: 0.15, headYaw: -0.15 * s, armL: { fwd: 0.5, elbow: 1.0 }, armR: { fwd: 0.25 * Math.sin(ph * 2), elbow: 0.3 } }); }; }
