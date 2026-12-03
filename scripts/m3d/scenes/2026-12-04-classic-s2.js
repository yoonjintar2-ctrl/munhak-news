// 12/4 「독 짓는 늙은이」 장면②: 밤, 산비탈 오름가마 아궁이 앞. 무명 두루마기·머릿수건 늙은 독장이(rot π/2+0.55, 왼쪽 아궁이 쪽·카메라 쪽 비스듬히)가 쪼그려 앉아 긴 부지깽이를 불 쪽으로 내민다. 아궁이 불꽃 일렁임·불티 오름·별 깜박임, 가마 위·뒤 독들은 그림자. 카메라 옆에서 비스듬히 고정
export const secs = 3;
export const opts = { bg: 0x77756f, fog: [0x73716b, 26, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1224, night: true, near: false });
  K.ground(scene, { color: '#8e8b84', line: '#86837c', tiles: 6, repeat: 6 });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.2, 28), new THREE.MeshBasicMaterial({ color: 0xffffff })); moon.position.set(8, 11, -30); scene.add(moon);
  const stars = []; [[-9, 12], [-4, 13.5], [2, 12.6], [12, 13], [-12, 10.5]].forEach(([x, y]) => { const s = new THREE.Mesh(new THREE.CircleGeometry(0.12, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); s.position.set(x, y, -28); scene.add(s); stars.push(s); });
  // 가마: 비탈을 오르는 둔덕(오른쪽 뒤로) + 아궁이 문틀
  const kiln = new THREE.Group(); kiln.position.set(-2.6, 0, -2.6); kiln.rotation.set(0, -0.67, -0.12); kiln.scale.set(1, 0.9, 1.1); scene.add(kiln);
  const body = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.0, 12, 20, 1, false, 0, Math.PI), K.lam(0x6e6b64)), 30); body.rotation.z = Math.PI / 2; body.position.x = -6.4; kiln.add(body);
  // 아궁이(가마 앞머리, 카메라 쪽 벽)
  const front = new THREE.Group(); front.position.set(-2.6, 0, -2.4); front.rotation.y = 0.9; scene.add(front);
  K.box(4.2, 3.4, 0.8, 0x5e5b55, 0, 1.7, 0, front);
  const mouthG = new THREE.Mesh(new THREE.CircleGeometry(1.0, 20, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0xfffef8 })); mouthG.position.set(0, 0.0, 0.42); front.add(mouthG);
  const glowR = new THREE.Mesh(new THREE.RingGeometry(1.0, 1.25, 20, 1, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x2a2a28 })); glowR.position.set(0, 0.0, 0.43); front.add(glowR);
  const flames = []; [[-0.45, 0.8], [0, 1.1], [0.42, 0.85], [-0.15, 0.6], [0.25, 0.55]].forEach(([x, h], i) => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, h, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xe6e4de : 0xffffff })); f.geometry.translate(0, h / 2, 0); f.position.set(x, 0.02, 0.5 + i * 0.02); front.add(f); flames.push({ f, i }); });
  // 땅에 비친 불빛
  const pool = new THREE.Mesh(new THREE.CircleGeometry(3.2, 28), new THREE.MeshBasicMaterial({ color: 0xd8d6d0, transparent: true, opacity: 0.65 })); pool.rotation.x = -Math.PI / 2; pool.position.set(-1.2, 0.03, -1.2); pool.scale.set(1.3, 0.8, 1); scene.add(pool);
  const fire = new THREE.PointLight(0xffffff, 30, 14, 1.6); fire.position.set(-1.6, 1.4, -1.4); scene.add(fire);
  // 그림자 독들(가마 위·뒤)
  const jarG = s => new THREE.LatheGeometry([[0, 0], [0.32, 0], [0.5, 0.22], [0.62, 0.58], [0.56, 0.9], [0.4, 1.1], [0.34, 1.18], [0.4, 1.23], [0.34, 1.26]].map(([r, h]) => new THREE.Vector2(r * s, h * s)), 20);
  [[1.6, -7.5, 1.3], [2.9, -8.2, 1.0], [4.2, -7.6, 1.4], [5.6, -8.4, 1.1], [3.0, -6.2, 0.8], [-6.5, -5.5, 1.2], [-7.8, -6.2, 0.9]].forEach(([x, z, s]) => { const m = K.inked(new THREE.Mesh(jarG(s), K.flat(0x262624)), 30); m.position.set(x, 0, z); scene.add(m); });
  // 장작더미
  for (let i = 0; i < 6; i++) { const l = K.cyl(0.14, 0.14, 1.8, 0x3a3936, 3.4 + (i % 3) * 0.32, 0.16 + Math.floor(i / 3) * 0.28, -2.6, scene, 8); l.rotation.x = Math.PI / 2; }
  // 쪼그려 앉은 독장이
  const O = K.person(scene, { x: 0.9, z: -1.7, rot: Math.PI / 2 + 0.3, coat: 0x6e6b64, pants: 0x3a3936, outfit: 'durumagi', hair: 'kerchief', beard: 'mustache', eyes: 'narrow', brows: 'thick', mouth: 'line', seed: 12046 });
  [-0.22, 0.22].forEach(x => { K.box(0.38, 0.38, 1.0, 0x3a3936, x, 1.8, -0.45, O.root); K.box(0.36, 0.9, 0.36, 0x3a3936, x, 1.35, -0.95, O.root); });
  const stick = K.cyl(0.04, 0.05, 3.4, 0x1e1e1e, 0, 0, 0, null, 6); O.hold('R', stick, { at: [0, -1.3, 0], rot: [-0.15, 0, 0] });
  // 불티
  const sparks = []; for (let i = 0; i < 14; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(p); sparks.push({ p, k: (i * 0.37) % 1, x: (i % 5 - 2) * 0.25, z: (i % 3) * 0.2 }); }
  const mp = new THREE.Vector3(0, 1.2, 0.6); front.updateMatrixWorld(true); mp.applyMatrix4(front.matrixWorld);
  cam.position.set(1.6, 3.3, 7.4); cam.lookAt(-0.6, 1.6, -1.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), g = K.win(ph, 0.2, 0.7, 0.15);
    O.pose({ bob: -0.95, lean: -0.35, headPitch: -0.05, headYaw: -0.15, armR: { fwd: 1.15 + 0.15 * g, elbow: 0.2, out: -0.15 }, armL: { fwd: 0.6, elbow: 1.3, out: -0.1 } });
    flames.forEach(({ f, i }) => { f.scale.set(1 + 0.2 * Math.sin(ph * 6 + i), 0.8 + 0.35 * (0.5 + 0.5 * Math.sin(ph * (4 + i) + i * 2)), 1); f.rotation.z = 0.12 * Math.sin(ph * 5 + i); });
    fire.intensity = 28 + 6 * Math.sin(ph * 6);
    sparks.forEach(o => { const p = (u * 2 + o.k) % 1; o.p.position.set(mp.x + o.x + 0.3 * Math.sin(p * 7 + o.k * 9) + p * 0.8, mp.y + p * 5.5, mp.z + o.z); o.p.scale.setScalar(1.2 - p); });
    stars.forEach((st, i) => { st.scale.setScalar(0.7 + 0.5 * (0.5 + 0.5 * Math.sin(ph * 2 + i * 1.7))); });
  };
}
