// 「만복사저포기」 대표: 달밤 만복사 동쪽 방 앞, 꽃 핀 배나무 아래 양생(rot π-0.4, 카메라 쪽 비스듬히, 하늘을 올려다봄). 꽃잎 흩날림·석등·새
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xeeebe4, fog: [0xeae7e0, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0d8c6', line: '#d2c8b2', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2701 });
  L.temple(K, scene, 2.5, -10, 0.85); const T = L.blossom(K, scene, -2.6, -1.6, 1.25); L.stoneLantern(K, scene, 3.2, -2.4, 0.85); L.pine(K, scene, 8, -6, 1.1); L.jar(K, scene, 5.6, -0.6, 0.7);
  const Y = K.person(scene, { x: -0.6, z: 0.6, rot: Math.PI - 0.45, coat: 0xf2f0ea, outfit: 'durumagi', hair: 'topknot', hairC: 0x1a1a1a, eyes: 'oval', brows: 'worried', mouth: 'small', seed: 27011 });
  const pet = []; for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), K.lam(0xfbf8f6)); scene.add(m); pet.push([m, i / 14, -4.5 + (i * 1.37) % 5, -2.5 + (i * 0.71) % 3.5]); }
  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.1, 18, 12), K.flat(0xffffff)); moon.position.set(-7, 11, -22); scene.add(moon);
  const b1 = K.bird(scene, { cx: 3, cy: 9, cz: -14, rx: 5, rz: 2, s: 0.7 });
  cam.position.set(0.6, 3.4, 9.0); cam.lookAt(-0.6, 2.6, -1.0);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); b1.update(ph);
    pet.forEach(([m, k, x, z]) => { const q = (u + k) % 1; m.position.set(x + 1.4 * q + 0.2 * Math.sin(q * 9 + k * 7), 5.2 - q * 5.1, z); });
    T.br && T.br.forEach((b, i) => { if (b && b.rotation) b.rotation.z = 0.03 * Math.sin(ph + i); });
    Y.pose({ headPitch: 0.35 + 0.08 * s, headYaw: 0.25 * s, armL: { fwd: -0.35, out: 0.05, elbow: 1.2 }, armR: { fwd: -0.35, out: 0.05, elbow: 1.2 }, torsoYaw: 0.08 * s }); }; }
