// 『남자의 자리』 장면3: 진행 방향 +x. 아버지(rot -π/2, 얼굴 오른쪽)가 자전거를 몰고 뒤에 어린 딸(rot -π/2). 배경 나무·울타리는 오른쪽→왼쪽으로 흐름
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf4f2ec, fog: [0xefede7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.8);
  K.backdrop(scene, { kind: 'country', seed: 1610 }); K.ground(scene, { color: '#e6e3d6', line: '#e6e3d6', tiles: 2, repeat: 2 }); K.box(60, 0.02, 3.4, 0xf2f0e8, 0, 0.01, 0.2, scene);
  const ch = grp(K, scene, 6, 0, -22); K.box(5, 3, 3, 0xd8d6ce, 2, 1.5, 0, ch); K.box(2, 5, 2, 0xd8d6ce, -1.5, 2.5, 0, ch); const sp = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.5, 4.5, 4), K.lam(0x6e6a62)), 20); sp.rotation.y = Math.PI / 4; sp.position.set(-1.5, 7.2, 0); ch.add(sp);
  const mv = []; for (let i = 0; i < 4; i++) { const g = grp(K, scene, 0, 0, -3.8); K.cyl(0.16, 0.22, 2.4, 0x55493a, 0, 1.2, 0, g, 8); ball(K, g, 1.2, 0xb0b5a4, 0, 3.3, 0, 1, 1.15, 1); for (let j = 0; j < 4; j++) K.box(0.12, 1.0, 0.12, 0x8a7f68, 1.0 + j * 0.8, 0.5, 0.6, g); K.box(3.2, 0.1, 0.08, 0x8a7f68, 2.2, 0.75, 0.65, g); ball(K, g, 0.6, 0xa3a896, 2.4, 0.4, -0.6, 1.8, 0.9, 1); mv.push([g, i * 5]); }
  const V = grp(K, scene, 0, 0, 0.2); const ws = bike(K, V);
  const F = K.person(V, { x: -0.25, z: 0, rot: -Math.PI / 2, coat: 0x3a3a38, outfit: 'coat', pants: 0x6e6a62, hair: 'beret', beard: 'mustache', eyes: 'smile', brows: 'up', mouth: 'smile', scale: 0.8, seed: 16101 });
  const D = K.person(V, { x: -1.25, z: 0, rot: -Math.PI / 2 - 0.35, coat: 0xa8a59d, outfit: 'sweater', skirt: 'a', skirtC: 0x55534e, hair: 'ponytail', eyes: 'wide', brows: 'up', mouth: 'smile', scarf: 0xf2f0ea, scale: 0.5, seed: 16102 });
  K.box(0.9, 0.8, 0.35, 0x6e6452, 0, 0.8, 0.75, D.torso);
  cam.position.set(1.2, 2.5, 7.0); cam.lookAt(-0.1, 1.8, -0.4);
  return (t, ph) => { const u = t / 3; mv.forEach(([g, o]) => { g.position.x = 10 - ((o + u * 5 * (g.position.z > 0 ? 1 : 1)) % 20); }); ws.forEach(w => w.rotation.z = -ph * 2);
    V.position.y = 0.03 * Math.sin(ph * 4); F.pose({ bob: 0.1, lean: -0.22, headPitch: 0.15, headYaw: 0.1 * Math.sin(ph), armL: { fwd: 1.1, out: -0.1, elbow: 0.15 }, armR: { fwd: 1.1, out: -0.1, elbow: 0.15 } });
    D.pose({ bob: 0.75, headTilt: 0.1 * Math.sin(ph * 2), armL: { fwd: 1.3, elbow: 0.3 }, armR: { fwd: 1.3, elbow: 0.3 } }); }; }
