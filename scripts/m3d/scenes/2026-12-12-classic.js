// 12/12 「숙영낭자전」 대표: 옥연동 못가 정자. 한복 여인(rot π-0.6 → 화면 왼쪽 앞, 선비 쪽)이 정자 앞에서 돌아보고, 갓 쓴 선비(rot π+0.7 → 화면 오른쪽 앞, 여인 쪽)가 놀라 손을 내민다. 못물·버드나무·구름 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xefeee8, fog: [0xecebe4, 26, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1221 });
  K.ground(scene, { color: '#dedbd0', line: '#d4d1c6', tiles: 5, repeat: 5 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), K.lam(0x9a978f)); water.rotation.x = -Math.PI / 2; water.position.set(-3.2, 0.04, -2.5); scene.add(water);
  const rip = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.4, 0.46, 24), K.lam(0xd8d6ce)); r.rotation.x = -Math.PI / 2; r.position.set(-4 + i * 1.3, 0.06, -2.2 - i * 0.5); scene.add(r); rip.push(r); }
  // 정자
  const pv = new THREE.Group(); pv.position.set(2.4, 0, -3.4); scene.add(pv);
  K.box(3.4, 0.5, 2.6, 0x8a867e, 0, 0.25, 0, pv); [[-1.5, -1.1], [1.5, -1.1], [-1.5, 1.1], [1.5, 1.1]].forEach(([x, z]) => K.cyl(0.1, 0.1, 2.6, 0x45443f, x, 1.8, z, pv, 8));
  K.box(3.2, 0.08, 0.08, 0x45443f, 0, 1.2, 1.1, pv); const rf = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.8, 1.3, 4), K.lam(0x45443f)), 40); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.8; rf.position.y = 3.7; pv.add(rf);
  // 버드나무·소나무·바위
  const wil = []; [[-5.5, -4.5], [5.8, -1.5]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); K.cyl(0.25, 0.35, 3.6, 0x45443f, 0, 1.8, 0, g, 8); for (let k = 0; k < 9; k++) { const s = new THREE.Group(); s.position.set(Math.cos(k * 0.7) * 1.1, 3.8, Math.sin(k * 0.7) * 0.8); g.add(s); K.box(0.05, 2.2, 0.05, 0x6e6a62, 0, -1.1, 0, s); wil.push(s); } const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8), K.lam(0x9a968c)), 50); c.scale.y = 0.7; c.position.y = 4; g.add(c); });
  [[-1.8, 0.8, 0.5], [4.4, 1.2, 0.35]].forEach(([x, z, r]) => { const m = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(r), K.lam(0x8a867e)), 40); m.position.set(x, r * 0.6, z); scene.add(m); });
  const cloud = new THREE.Group(); cloud.position.set(-1, 6.2, -10); scene.add(cloud); [0, 1.2, 2.3].forEach((x, i) => { const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.9 - i * 0.15, 10, 8), K.lam(0xf6f4ee)), 50); c.position.x = x; c.scale.y = 0.5; cloud.add(c); });
  const W = K.person(scene, { x: 0.9, z: -1.2, rot: Math.PI - 0.6, coat: 0xd2cfc6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a62, hair: 'bun', eyes: 'oval', brows: 'flat', mouth: 'small', seed: 12211 });
  const M = K.person(scene, { x: -1.6, z: 0.4, rot: Math.PI + 0.9, coat: 0xe8e6de, outfit: 'durumagi', pants: 0x6e6a62, hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12212 });
  cam.position.set(0, 2.9, 8.4); cam.lookAt(0, 1.7, -1.0);
  return (t, ph) => {
    W.pose({ headYaw: 0.5 + 0.1 * Math.sin(ph), torsoYaw: 0.2, armL: { fwd: 0.6, out: -0.1, elbow: 1.5 }, armR: { fwd: 0.6, out: -0.1, elbow: 1.5 } });
    M.pose({ lean: 0.08, armR: { fwd: 1.2 + 0.2 * Math.sin(ph), out: 0.1, elbow: 0.2 }, armL: { fwd: 0.2, elbow: 0.3 } });
    wil.forEach((s, i) => { s.rotation.z = 0.08 * Math.sin(ph + i * 0.3); }); rip.forEach((r, i) => { const f = 1 + 0.25 * Math.sin(ph + i); r.scale.set(f, f, 1); });
    cloud.position.x = -1 + 0.6 * Math.sin(ph);
  };
}
