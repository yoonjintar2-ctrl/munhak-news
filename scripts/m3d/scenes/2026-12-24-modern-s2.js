// 장면2: 시골 읍내 거리. 진행 방향 +x(오른쪽 앞으로 걸어옴): 완장 찬 종술(rot -π/2-0.55, 오른쪽·카메라 쪽)과 부월(rot -π/2-0.5)이 나란히 걷는다. 상점 차양 흔들림·자전거·전봇대, 걷는 몸짓
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0dac8', line: '#d2cab4', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2461 });
  const s1 = L.shop(K, scene, -4.6, -4.2, 4.0, 0, 0xd8d0c0, 0x8a5a4a); const s2 = L.shop(K, scene, 0.2, -4.4, 4.2, 0, 0xccc4b4, 0x5a6a7a); const s3 = L.shop(K, scene, 5.0, -4.2, 4.0, 0, 0xd4ccbc, 0x7a7a5a);
  L.utilPole(K, scene, 2.6, -2.4); const bk = L.grp(K, scene, -2.4, 0, -2.6, 0.1); try { L.bike(K, bk); } catch (e) {}
  const J = K.person(scene, { x: -0.9, z: 1.2, rot: -Math.PI / 2 - 0.55, coat: 0x4a5040, outfit: 'longcoat', hair: 'short', hairC: 0x1e1e1e, eyes: 'smile', brows: 'up', mouth: 'smile', seed: 24611 }); L.armband(K, J, 'L');
  const B = K.person(scene, { x: 0.7, z: -0.1, rot: -Math.PI / 2 - 0.5, coat: 0xb87a6a, outfit: 'sweater', skirt: 'a', skirtC: 0x8a5a5a, hair: 'curly', hairC: 0x2a2a2a, eyes: 'smile', brows: 'flat', mouth: 'open', seed: 24612 });
  cam.position.set(1.0, 3.4, 9.0); cam.lookAt(0.2, 2.1, -1.0);
  return (t, ph) => { const s = Math.sin(ph), w = Math.sin(ph * 2); [s1, s2, s3].forEach((o, i) => o.a.rotation.x = 0.04 * Math.sin(ph + i));
    J.root.position.x = -0.9 + 0.25 * s; B.root.position.x = 0.7 + 0.25 * s;
    J.pose({ bob: 0.05 * Math.abs(w), headYaw: -0.4, torsoYaw: -0.1, armL: { fwd: 0.35 * w, out: 0.05, elbow: 0.3 }, armR: { fwd: -0.35 * w, out: 0.05, elbow: 0.3 } });
    B.pose({ bob: 0.05 * Math.abs(w), headYaw: 0.5, headTilt: 0.1, armL: { fwd: 1.0, out: -0.3, elbow: 1.4 }, armR: { fwd: 0.3 * w, out: 0.05, elbow: 0.3 } }); }; }
