// 장면2: 소프로니 부인의 머리 제품 가게. 왼쪽 몸집 큰 부인(rot -π/2+0.3, 오른쪽 델라를 봄)이 델라의 풀어 내린 머리를 한 손으로 들어 보고, 델라(rot π/2-0.3)는 입술을 꼭 다물고 선다. 가발 걸이·진열장·거울
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2efe8, fog: [0xeeebe4, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0d8ca', line: '#cdc2ae', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2221 });
  L.vitrine(K, scene, 0, -4.6, 5); [-1.6, -0.5, 0.6, 1.7].forEach((x, i) => L.wigStand(K, scene, x, 1.92, -4.6, [0x6e4a32, 0x2e2a28, 0xb8945a, 0x8a5a3a][i])); L.mirror(K, scene, -4.6, 3.4, -6.6, 1.4, 2.4); [-6.2, 4.4].forEach(x => L.wigStand(K, scene, x, 0, -5.4, 0x55443a));
  const M = K.person(scene, { x: -1.2, z: -1.6, rot: -Math.PI / 2 - 0.5, coat: 0x5e5a6e, outfit: 'longcoat', skirt: 'tiered', skirtC: 0x4a4650, hair: 'curly', hairC: 0x2e2a28, eyes: 'narrow', brows: 'thick', mouth: 'line', scale: 1.08, seed: 22211 });
  const D = K.person(scene, { x: 1.1, z: -1.3, rot: Math.PI / 2 + 0.5, coat: 0x8a7462, outfit: 'coat', skirt: 'long', skirtC: 0x5e5a66, hair: 'long', hairC: 0x6a4630, eyes: 'closed', brows: 'worried', mouth: 'line', seed: 22212 });
  const hm = K.lam(0x6a4630); const hair = new THREE.Group(); D.torso.add(hair); [[-0.22], [0.02], [0.24]].forEach(([a]) => { const m = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.3, 0.15), hm), 40); m.position.set(a, -0.4, 0.38); hair.add(m); });
  const strand = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.12), hm), 40); M.hold('L', strand, { at: [0, 0, 0.1] });
  cam.position.set(0.4, 3.5, 6.4); cam.lookAt(0, 2.4, -1.6);
  return (t, ph) => { const s = Math.sin(ph);
    M.pose({ headYaw: -0.1, headPitch: 0.1, headTilt: 0.06 * s, armL: { fwd: 1.3 + 0.12 * s, out: -0.1, elbow: 0.5 }, armR: { fwd: 0.5, out: 0.2, elbow: 1.6 } });
    D.pose({ headYaw: 0.25, headPitch: 0.15, armL: { fwd: 0.6, out: 0.05, elbow: 1.5 }, armR: { fwd: 0.6, out: 0.05, elbow: 1.5 } }); }; }
