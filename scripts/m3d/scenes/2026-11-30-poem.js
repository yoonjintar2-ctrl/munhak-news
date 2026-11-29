// 11/30 오늘의 시 이옥봉 「몽혼」: 달 밝은 밤 한옥 방(방 안은 밝은 종이색, 문밖만 어둑). 저고리·한복 치마의 여인이 열린 창호 문가에 서서 편지를 쥔 채 고개를 숙이고, 문밖 돌길에 달빛. 등잔불 깜박임·창밖 나뭇가지 흔들림·달빛 먼지. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdcdad4, fog: [0xd8d6d0, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c8', line: '#ccc8be', tiles: 6, repeat: 4 });
  // 뒷벽(창호 격자) + 열린 문 너머 밤 마당
  K.box(30, 10, 0.3, 0xeae8e2, 0, 5, -6, scene);
  const night = K.canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5c5b57'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f2ec'; c.beginPath(); c.arc(190, 60, 26, 0, 7); c.fill(); c.fillStyle = '#7a7873'; c.fillRect(0, 170, w, 86); c.fillStyle = '#c9c5bc'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(60 + i * 18 + (i % 2) * 6, 250 - i * 9, 14 - i * 0.8, 6 - i * 0.4, 0, 0, 7); c.fill(); } });
  const door = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 4.6), new THREE.MeshBasicMaterial({ map: night })); door.position.set(-2.4, 2.4, -5.84); scene.add(door);
  [[-4.1], [-0.7]].forEach(([x]) => K.box(0.25, 4.9, 0.3, 0x55534e, x, 2.45, -5.8, scene)); K.box(3.7, 0.25, 0.3, 0x55534e, -2.4, 4.85, -5.8, scene);
  // 오른쪽 닫힌 창호(격자)
  K.box(3.4, 3.0, 0.08, 0xfbfaf6, 3.2, 3.4, -5.82, scene); for (let i = 0; i < 6; i++) K.box(0.05, 3.0, 0.1, 0x6e6c66, 1.7 + i * 0.6, 3.4, -5.78, scene); for (let j = 0; j < 5; j++) K.box(3.4, 0.05, 0.1, 0x6e6c66, 3.2, 2.0 + j * 0.7, -5.78, scene);
  // 문밖 나뭇가지(흔들림)
  const br = new THREE.Group(); br.position.set(-1.2, 4.4, -5.7); scene.add(br); K.cyl(0.04, 0.06, 1.8, 0x2a2a28, -0.6, -0.3, 0, br, 5).rotation.z = 1.1; for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.12, 5), K.lam(0x2a2a28, { side: THREE.DoubleSide })); l.position.set(-0.3 - i * 0.35, -0.1 - i * 0.12, 0.02); br.add(l); }
  // 경상·등잔·보료·병풍
  K.box(1.6, 0.6, 0.8, 0x6e6c66, 2.6, 0.3, -3.2, scene); K.box(1.8, 0.08, 0.95, 0x45443f, 2.6, 0.64, -3.2, scene);
  K.cyl(0.08, 0.15, 1.2, 0x3a3936, 1.4, 0.6, -2.4, scene, 8); K.cyl(0.2, 0.2, 0.08, 0x55534e, 1.4, 1.22, -2.4, scene, 10);
  const flame = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); flame.scale.y = 1.8; flame.position.set(1.4, 1.42, -2.4); scene.add(flame);
  K.box(2.6, 0.12, 1.6, 0xc8c4bb, 3.2, 0.06, -1.2, scene); K.box(2.4, 2.2, 0.1, 0xb0aca4, 5.6, 1.1, -5.0, scene);
  K.box(0.7, 0.08, 0.5, 0xfbfaf6, 2.4, 0.72, -3.1, scene); // 경상 위 종이
  // 여인: 저고리 + 한복 치마, 쪽머리, 편지를 오른손에
  const P = K.person(scene, { x: 0.2, z: -1.6, rot: Math.PI / 2 + 0.55, coat: 0xf4f2ec, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6c66, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 11301 });
  const letter = K.box(0.5, 0.36, 0.02, 0xfbfaf6, 0, 0, 0, new THREE.Group()); P.hold('R', letter.parent, { at: [0, -0.12, 0.08], rot: [-0.3, 0.6, 0] });
  const motes = []; for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(d); motes.push({ d, k: i / 6 }); }
  cam.position.set(3.0, 3.1, 6.4); cam.lookAt(-0.2, 2.0, -2.6);
  return (t, ph) => {
    P.pose({ headPitch: 0.35 + 0.08 * Math.sin(ph), headYaw: -0.2, armR: { fwd: 1.0, elbow: 1.2, out: -0.15 }, armL: { fwd: 0.7, elbow: 1.5, out: -0.2 } });
    flame.scale.set(1 + 0.15 * Math.sin(ph * 7), 1.8 + 0.4 * Math.sin(ph * 5), 1); flame.position.x = 1.4 + 0.02 * Math.sin(ph * 9);
    br.rotation.z = 0.08 * Math.sin(ph * 2);
    motes.forEach(o => { const p = (ph / (Math.PI * 2) + o.k) % 1; o.d.position.set(-3.2 + o.k * 1.6, 1.0 + p * 2.5, -4.8 + o.k); o.d.material.opacity = 0.7 * Math.sin(p * Math.PI); });
  };
}
