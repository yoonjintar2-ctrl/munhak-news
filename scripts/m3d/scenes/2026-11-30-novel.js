// 11/30 소설 구절 포 「어셔 가의 몰락」: 흐린 가을 저녁 늪가 언덕. 긴 외투·중절모의 나그네가 말고삐를 쥐고 멈춰 서서 멀리 금 간 낡은 저택을 바라본다. 검은 늪에 저택 그림자. 마른 갈대·앙상한 나무 흔들림, 낮은 구름 흐름, 말 꼬리·고개 움직임. 카메라 고정(나그네·말 정지, 진행 없음)
export const secs = 3;
export const opts = { bg: 0xdcdad4, fog: [0xd6d4ce, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#cdc9bf', line: '#c4c0b6', tiles: 6, repeat: 4 });
  K.backdrop(scene, { kind: 'country', seed: 1839, near: false });
  // 늪(어두운 물) + 비친 그림자
  const tarn = new THREE.Mesh(new THREE.CircleGeometry(6, 32), K.lam(0x45443f)); tarn.rotation.x = -Math.PI / 2; tarn.scale.x = 1.8; tarn.position.set(1, 0.03, -12); scene.add(tarn);
  const refl = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.4), K.lam(0x2a2a28)); refl.rotation.x = -Math.PI / 2; refl.position.set(1.5, 0.05, -10.5); scene.add(refl);
  // 저택: 본채 + 양쪽 탑 + 지붕 + 창 + 세로 금
  const H = new THREE.Group(); H.position.set(1.5, 0, -19); scene.add(H);
  K.box(9, 5, 3, 0x8a8782, 0, 2.5, 0, H); [-5, 5].forEach(x => { K.box(2.2, 7.5, 2.6, 0x6e6c66, x, 3.75, 0, H); const r = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.2, 4), K.lam(0x3a3936)), 30); r.position.set(x, 8.6, 0); r.rotation.y = Math.PI / 4; H.add(r); });
  const roof = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 2.4, 2.2, 4, 1), K.lam(0x45443f)), 30); roof.scale.x = 2.6; roof.rotation.y = Math.PI / 4; roof.position.y = 6.1; H.add(roof);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) K.box(0.8, 1.1, 0.05, 0x2a2a28, -3 + i * 2, 1.6 + j * 2, 1.53, H);
  K.line([[0.3, 5.0, 1.56], [0.1, 4.0, 1.56], [0.4, 3.0, 1.56], [0.0, 2.0, 1.56], [0.25, 0.4, 1.56]], H);
  // 앙상한 나무 셋(흔들림)
  const trees = []; [[-7, -9], [-4.5, -6], [7.5, -8]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); K.cyl(0.12, 0.22, 4, 0x2a2a28, 0, 2, 0, g, 6);
    for (let b = 0; b < 4; b++) { const c = K.cyl(0.03, 0.07, 1.8, 0x2a2a28, 0, 0, 0, g, 5); c.position.set((b % 2 ? 0.6 : -0.6), 3.4 + b * 0.3, 0); c.rotation.z = (b % 2 ? -0.8 : 0.8); } trees.push({ g, k: i }); });
  // 갈대
  const reeds = []; for (let i = 0; i < 14; i++) { const r = K.cyl(0.02, 0.03, 1.4, 0x55534e, 0, 0, 0, scene, 4); r.position.set(-5 + i * 0.9, 0.7, -6.5 - (i % 3) * 0.6); reeds.push({ r, k: i * 0.6 }); }
  // 말: 몸통·목·머리·다리·꼬리 (나그네 왼쪽, 저택을 향해 정지)
  const Hs = new THREE.Group(); Hs.position.set(-3.2, 0, -1.6); Hs.rotation.y = 0.3; scene.add(Hs);
  const body = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.6, 1.8, 6, 12), K.lam(0x55534e)), 40); body.rotation.x = Math.PI / 2; body.position.y = 2.0; Hs.add(body);
  [[-0.35, -0.8], [0.35, -0.8], [-0.35, 0.8], [0.35, 0.8]].forEach(([x, z]) => K.cyl(0.12, 0.1, 1.6, 0x45443f, x, 0.8, z, Hs, 8));
  const neck = new THREE.Group(); neck.position.set(0, 2.4, -1.1); Hs.add(neck); const nk = K.cyl(0.28, 0.4, 1.3, 0x55534e, 0, 0.5, -0.2, neck, 10); nk.rotation.x = -0.6; const hd = K.box(0.4, 0.45, 0.95, 0x55534e, 0, 1.1, -0.75, neck); hd.rotation.x = 0.4;
  const tail = new THREE.Group(); tail.position.set(0, 2.3, 1.3); Hs.add(tail); K.cyl(0.08, 0.18, 1.2, 0x2a2a28, 0, -0.55, 0.15, tail, 6).rotation.x = 0.3;
  K.box(0.9, 0.12, 1.0, 0x2a2a28, 0, 2.62, 0, Hs); // 안장
  // 나그네: 긴 외투·중절모·목도리, 고삐를 오른손에
  const P = K.person(scene, { x: -1.4, z: -0.6, rot: -0.25, coat: 0x45443f, outfit: 'longcoat', hair: 'fedora', scarf: 0xeeece6, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 11302 });
  K.line([[-1.95, 1.7, -0.6], [-2.6, 2.4, -2.2], [-3.0, 3.2, -2.9]], scene);
  // 낮은 구름 띠
  const clouds = []; for (let i = 0; i < 4; i++) { const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(2.2, 12, 8), K.lam(0xd0ccc4)), 60); c.scale.set(2.2, 0.45, 1); scene.add(c); clouds.push({ c, k: i }); }
  cam.position.set(1.2, 3.4, 7.8); cam.lookAt(-0.5, 3.0, -8);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ headYaw: 0.2 + 0.08 * Math.sin(ph), headPitch: -0.05, armR: { fwd: 0.6, elbow: 0.6, out: 0.2 }, armL: { fwd: 0.15, elbow: 0.3 } });
    neck.rotation.x = 0.12 * Math.sin(ph * 2); tail.rotation.z = 0.3 * Math.sin(ph * 3);
    trees.forEach(o => o.g.rotation.z = 0.025 * Math.sin(ph * 2 + o.k));
    reeds.forEach(o => o.r.rotation.z = 0.18 * Math.sin(ph * 2 + o.k));
    clouds.forEach(o => { const x = -16 + ((o.k * 8 + u * 8) % 32); o.c.position.set(x, 11 + (o.k % 2), -26); });
  };
}
