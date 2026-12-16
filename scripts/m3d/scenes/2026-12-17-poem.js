// 김소월 「산」: 눈 오는 고갯길. 봇짐 진 나그네가 오른쪽 위 고개로 가다 멈춰 왼쪽(온 길)을 돌아봄. 앞 오리나무 가지에 산새
import { grp, ball, thatch, bare, stream, snowfall, steam, bright, whiten, rice, pine, leaves, oilLamp, bundle, flower, sock, bulb } from './2026-12-17-lib.js';
export const secs = 3;
export const opts = { bg: 0xe6e6e3, fog: [0xe9e9e5, 24, 85] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.8);
  K.backdrop(scene, { kind: 'country', seed: 1701, near: false }); K.ground(scene, { color: '#faf9f5', line: '#f1efe9', tiles: 3, repeat: 3 });
  [[-11, -13, 9, 5], [9, -15, 10, 7], [-1, -19, 10, 8.5]].forEach(([x, z, r, h], i) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), K.lam(0xd2d1ca)), 12); m.position.set(x, h / 2 - 0.2, z); m.rotation.y = i; scene.add(m); const c = new THREE.Mesh(new THREE.ConeGeometry(r * 0.46, h * 0.46, 7), K.lam(0xffffff)); c.position.set(x, h - 0.2 - h * 0.22, z); c.rotation.y = i; scene.add(c); });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 26), K.lam(0xdedcd4)); road.rotation.x = -Math.PI / 2; road.rotation.z = -0.5; road.position.set(1.6, 0.03, -3); scene.add(road);
  for (let i = 0; i < 9; i++) ball(K, scene, 0.11, 0xb5b2a9, -2.2 + i * 0.42 + (i % 2) * 0.28, 0.04, 4.0 - i * 0.5, 1, 0.2, 1.5);
  [[5.2, -4, 1.0], [-5.8, -5, 1.1], [7, -7.5, 1.2]].forEach(([x, z, s]) => { pine(K, scene, x, z, s); ball(K, scene, 1.5 * s, 0xffffff, x, 5.75 * s, z, 1.1, 0.25, 0.9); });
  const al = bare(K, scene, -3.5, 1.6, 1.15); const br = K.cyl(0.05, 0.1, 2.6, 0x55534e, -2.5, 3.3, 1.8, scene, 6); br.rotation.z = -1.25; for (let i = 0; i < 5; i++) ball(K, scene, 0.1, 0x55493a, -3.1 + i * 0.45, 3.0 + i * 0.12 - 0.18, 1.85, 0.8, 1.2, 0.8);
  const bd = grp(K, scene, -1.75, 3.82, 1.85); ball(K, bd, 0.24, 0x6e6a62, 0, 0, 0, 1.4, 1, 1); ball(K, bd, 0.16, 0xf6f4ee, 0.08, -0.07, 0.1, 1.2, 0.9, 1); const bh = grp(K, bd, 0.3, 0.2, 0); ball(K, bh, 0.16, 0x45443f, 0, 0, 0); const bk = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.2, 6), K.lam(0x1e1e1e))); bk.rotation.z = -Math.PI / 2; bk.position.set(0.22, 0, 0); bh.add(bk); ball(K, bh, 0.03, 0xffffff, 0.06, 0.05, 0.14); const tl = K.box(0.45, 0.05, 0.14, 0x45443f, -0.48, -0.02, 0, bd); tl.rotation.z = -0.25;
  const P = K.person(scene, { x: 1.3, z: 1.0, rot: -Math.PI / 2 - 0.7 + 2.5, coat: 0x8a867e, outfit: 'durumagi', hair: 'gat', beard: 'goatee', eyes: 'oval', brows: 'worried', mouth: 'line', seed: 17011 }); whiten(K, P, 0xfbfaf5); bundle(K, P, 0xa39c8a);
  const staff = K.cyl(0.04, 0.05, 2.9, 0x2e2e2c, 0, 0, 0, null, 6); P.hold('R', staff, { at: [0, -0.1, 0], rot: [-0.5, 0, 0] });
  const sn = snowfall(K, scene, 110, [-7, 7, -5, 5]); cam.position.set(-0.3, 2.9, 8.8); cam.lookAt(-0.2, 2.3, -0.6);
  return (t, ph) => { sn(t / 3, 1); P.pose({ torsoYaw: 0.75, headYaw: 1.25 + 0.15 * Math.sin(ph), headPitch: -0.04, lean: -0.04, armR: { fwd: 0.6, out: 0.15, elbow: 0.4 }, armL: { fwd: 0.25, elbow: 0.6 } }); bh.rotation.z = 0.25 * Math.max(0, Math.sin(ph * 3)); bh.rotation.y = 0.4 * Math.sin(ph); bd.position.y = 3.82 + 0.04 * Math.abs(Math.sin(ph * 3)); tl.rotation.z = -0.25 + 0.15 * Math.sin(ph * 4); al.rotation.z = 0.015 * Math.sin(ph); }; }
