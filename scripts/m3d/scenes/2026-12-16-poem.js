// 유장경 「逢雪宿芙蓉山主人」: 눈보라 밤. 도롱이 나그네가 지팡이 짚고 왼쪽(-x) 초가 사립문으로(rot +π/2), 개가 마주 짖음
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xa9abad, fog: [0xa9abad, 22, 75] };
export default function (K) { const { THREE, scene, cam } = K; bright(K);
  K.backdrop(scene, { kind: 'country', seed: 1601, night: false }); K.ground(scene, { color: '#f4f3ee', line: '#eceae4', tiles: 4, repeat: 4 });
  thatch(K, scene, -3.6, -3.4, 1.15, 0.35, 0xfffdf2, 0xf6f5f0);
  const b1 = bare(K, scene, 4.6, -3.6, 1.3), b2 = bare(K, scene, -7.2, -2, 1.1);
  for (let i = 0; i < 9; i++) if (i < 3 || i > 4) K.cyl(0.05, 0.06, 1.3 + (i % 2) * 0.2, 0x55534e, -4.6 + i * 0.75, 0.65, 0.1 - i * 0.12, scene, 5); // 울타리
  [0.5, 0.95].forEach(y => K.box(2.0, 0.06, 0.06, 0x55534e, -3.8, y, 0, scene)); [0.5, 0.95].forEach(y => K.box(3.2, 0.06, 0.06, 0x55534e, 0.2, y, -0.65, scene));
  // 개(오른쪽 +x 를 봄)
  const dog = grp(K, scene, -1.5, 0, 1.0); ball(K, dog, 0.3, 0x6e6a62, 0, 0.6, 0, 1.6, 1, 0.9); const dh = grp(K, dog, 0.5, 0.9, 0); ball(K, dh, 0.22, 0x6e6a62, 0, 0, 0); K.box(0.26, 0.12, 0.14, 0x45443f, 0.24, -0.04, 0, dh); [-0.12, 0.12].forEach(z => K.box(0.08, 0.18, 0.06, 0x2e2e2c, -0.04, 0.22, z, dh)); [[-0.3, 0.14], [-0.3, -0.14], [0.3, 0.14], [0.3, -0.14]].forEach(([x, z]) => K.cyl(0.06, 0.05, 0.5, 0x6e6a62, x, 0.25, z, dog, 6));
  const tail = grp(K, dog, -0.45, 0.75, 0); const tm = K.cyl(0.04, 0.06, 0.5, 0x6e6a62, -0.12, 0.2, 0, tail, 6); tm.rotation.z = 0.6;
  const P = K.person(scene, { x: 2.0, z: 0.9, rot: Math.PI / 2 - 0.35 + 0.9, coat: 0x55534e, outfit: 'durumagi', hair: 'short', beard: 'goatee', eyes: 'oval', brows: 'stern', mouth: 'small', scarf: 0xeeece6, seed: 16011 });
  const cape = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.5, 14, 1, true), K.lam(0x8a7f68, { side: THREE.DoubleSide })), 10); cape.position.y = 0.85; P.torso.add(cape);
  const hat = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.5, 18), K.lam(0xe6e2d4)), 30); hat.position.y = 0.72; P.headG.add(hat);
  const staff = K.cyl(0.04, 0.05, 3.0, 0x2e2e2c, 0, 0, 0, null, 6); P.hold('R', staff, { at: [0, -0.1, 0], rot: [1.2, 0, 0] });
  const sn = snowfall(K, scene, 130, [-8, 7, -5, 5]);
  cam.position.set(0.6, 2.7, 8.4); cam.lookAt(-0.5, 1.9, -0.8);
  return (t, ph) => { const u = t / 3; sn(u, -2); P.pose({ lean: -0.12, headPitch: -0.05, bob: 0.05 * Math.abs(Math.sin(ph * 2)), armR: { fwd: 1.0 + 0.12 * Math.sin(ph * 2), elbow: 0.35 }, armL: { fwd: 0.5, elbow: 1.2 } });
    dh.rotation.z = 0.2 + 0.22 * Math.max(0, Math.sin(ph * 3)); tail.rotation.x = 0.6 * Math.sin(ph * 6); b1.rotation.z = 0.02 * Math.sin(ph * 2); b2.rotation.z = 0.02 * Math.sin(ph * 2 + 1); }; }
