// 장면2: 산성 마을 대장간. 서날쇠(rot π/2-0.3, 모루 쪽 왼쪽을 봄, 얼굴 비스듬히)가 망치를 내리쳐 달군 쇠를 두드리고 불꽃이 튄다. 뒤 화덕 불빛, 벽의 낫·호미, 물통
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xe6e2da, fog: [0xe2ded6, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d4ccbc', line: '#c4bca8', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2361 });
  const F = L.forge(K, scene, -3.4, -3.6, 0.2); const A = L.anvil(K, scene, -0.6, -0.4, 0); const sp = L.sparks(K, scene, -0.5, 1.5, -0.4, 12);
  [[2.6, 4.2], [3.4, 4.0], [4.2, 4.3]].forEach(([x, y], i) => { const g = L.grp(K, scene, x, y, -6.6); K.box(0.08, 1.2, 0.06, 0x6e5a48, 0, 0, 0, g); K.box(0.6, 0.12, 0.05, 0x55534e, i % 2 ? 0.25 : -0.25, -0.6, 0, g).rotation.z = i % 2 ? -0.4 : 0.4; });
  K.cyl(0.45, 0.4, 0.8, 0x7a6a58, 2.4, 0.4, -1.4, scene, 12); K.cyl(0.4, 0.4, 0.02, 0x9ab0bc, 2.4, 0.81, -1.4, scene, 12);
  const N = K.person(scene, { x: 1.0, z: -0.3, rot: Math.PI / 2 - 0.35, coat: 0x8a7a66, outfit: 'apron', pants: 0x4a4a46, hair: 'kerchief', hairC: 0xe8e2d4, eyes: 'narrow', brows: 'thick', mouth: 'line', beard: 'beard', seed: 23611 });
  const hm = L.grp(K, new THREE.Group(), 0, 0, 0); K.cyl(0.04, 0.04, 0.8, 0x6e5a48, 0, -0.2, 0, hm, 6); K.box(0.32, 0.16, 0.16, 0x3a3a38, 0, -0.6, 0, hm); N.hold('R', hm, { at: [0, 0, 0] });
  cam.position.set(1.4, 3.4, 6.6); cam.lookAt(-0.6, 1.6, -1.2);
  return (t, ph) => { const u = ph / 6.283, h = 0.5 + 0.5 * Math.sin(ph * 2); sp.update(u); F.glow.scale.y = 0.5 + 0.15 * Math.sin(ph * 3); A.hot.scale.x = 1 + 0.05 * Math.sin(ph * 2);
    N.pose({ lean: 0.18, headPitch: 0.35, armR: { fwd: 0.9 + 1.3 * h, out: 0.05, elbow: 0.6 + 0.6 * h }, armL: { fwd: 0.7, out: -0.1, elbow: 0.9 } }); }; }
