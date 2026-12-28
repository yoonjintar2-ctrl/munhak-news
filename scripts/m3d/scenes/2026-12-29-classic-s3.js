// 「눈길」 장면3: 동틀 무렵 눈 덮인 산길. 어머니 혼자(앞치마·층층치마·머릿수건) 카메라 쪽으로 고개 숙여 걸어옴(rot π, 제자리 걸음), 앞쪽 눈 위 발자국 한 줄. 눈 쌓인 소나무·멀리 초가 마을·옅은 아침 해
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xf6f2ea, fog: [0xf2eee6, 26, 85] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.05); K.ground(scene, { color: '#f6f6f2', line: '#e4e6e4', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2907 });
  L.pine(K, scene, -3.8, -1.8, 0.9); L.pine(K, scene, 4.2, -3.0, 1.0); L.bare(K, scene, -5.6, -4.4, 0.9); L.thatch(K, scene, 3.2, -11, 0.6, -0.3); L.thatch(K, scene, -0.6, -13, 0.55, 0.2); L.stone(K, scene, 2.0, 1.4, 0.4);
  L.footprints(K, scene, 0.0, 0.1, 3.2, -6.5, 14); const sun = new THREE.Mesh(new THREE.SphereGeometry(1.4, 20, 14), K.flat(0xfffaf0)); sun.position.set(-6, 5.5, -30); scene.add(sun);
  const M = K.person(scene, { x: 0.1, z: 0.4, rot: Math.PI, coat: 0x8a7a6a, outfit: 'apron', skirt: 'tiered', skirtC: 0x3e3a38, hair: 'kerchief', hairC: 0xf4f2ec, eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 29041, scale: 0.95 });
  const sn = L.snowfall(K, scene, 60, [-6, 6, -5, 5]); const b1 = K.bird(scene, { cx: 2, cy: 8, cz: -12, rx: 5, rz: 2, s: 0.6 });
  cam.position.set(0.6, 3.0, 7.4); cam.lookAt(0.0, 1.9, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; sn(u, 0.5); b1.update(ph); const w = Math.sin(ph * 2);
    M.pose({ bob: 0.035 * Math.abs(w), headPitch: 0.45, headTilt: 0.06 * Math.sin(ph), armL: { fwd: 0.25 * w, elbow: 0.4 }, armR: { fwd: 0.9 + 0.2 * K.win(ph, 0.4, 0.8, 0.1), out: -0.2, elbow: 1.6 } }); }; }
