// 11/30 『이처럼 사소한 것들』 장면③(after 4): 저녁 집 부엌 식탁(밝게, 창밖만 어둑). 카디건·주름치마·곱슬머리의 아내가 팔짱을 끼고 고개를 저으며 말하고, 맞은편 셔츠·조끼의 사내가 카드 봉투를 쥔 채 고개를 숙인다. 벽난로 불·창밖 눈발·벽시계 추. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe6e4de, fog: [0xe2e0da, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d4d0c6', line: '#cac6bc', tiles: 8, repeat: 4 });
  K.box(40, 10, 0.3, 0xeae8e2, 0, 5, -6, scene);
  const nt = K.canvasTex(128, 96, (c, w, h) => { c.fillStyle = '#6a6964'; c.fillRect(0, 0, w, h); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), new THREE.MeshBasicMaterial({ map: nt })); win.position.set(-3.4, 4.8, -5.84); scene.add(win); K.box(0.1, 1.8, 0.12, 0x55534e, -3.4, 4.8, -5.78, scene); K.box(2.4, 0.1, 0.12, 0x55534e, -3.4, 4.8, -5.78, scene);
  const flakes = []; for (let i = 0; i < 10; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.04, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); flakes.push({ f, x: -4.5 + (i * 0.23) % 2.2, k: i / 10 }); }
  // 벽난로 + 불
  K.box(2.8, 2.6, 0.8, 0xb0aca4, 3.8, 1.3, -5.4, scene); K.box(1.6, 1.3, 0.2, 0x2a2a28, 3.8, 0.85, -4.98, scene); K.box(3.2, 0.2, 1.0, 0x6e6c66, 3.8, 2.7, -5.3, scene);
  const fire = []; for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.6, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); f.position.set(3.4 + i * 0.4, 0.6, -4.9); scene.add(f); fire.push({ f, k: i }); }
  K.box(0.3, 0.6, 0.3, 0x45443f, 3.2, 3.1, -5.3, scene); K.box(0.6, 0.4, 0.1, 0xfbfaf6, 4.3, 3.1, -5.3, scene); // 벽난로 위 촛대·카드
  // 벽시계
  K.box(0.9, 1.9, 0.3, 0x45443f, 0.6, 5.4, -5.75, scene); const pend = new THREE.Group(); pend.position.set(0.6, 5.3, -5.55); scene.add(pend); K.box(0.04, 0.7, 0.04, 0x2a2a28, 0, -0.35, 0, pend); K.cyl(0.12, 0.12, 0.05, 0xb0aca4, 0, -0.75, 0, pend, 12).rotation.x = Math.PI / 2;
  // 식탁 + 찻잔 둘 + 빵 바구니
  K.box(3.0, 0.12, 1.6, 0x8a8782, 0, 1.7, -2.6, scene); [[-1.3, -3.3], [1.3, -3.3], [-1.3, -1.9], [1.3, -1.9]].forEach(([x, z]) => K.box(0.1, 1.7, 0.1, 0x2a2a28, x, 0.85, z, scene));
  K.cyl(0.15, 0.12, 0.2, 0xfbfaf6, -0.6, 1.86, -2.4, scene, 10); K.cyl(0.15, 0.12, 0.2, 0xfbfaf6, 0.7, 1.86, -2.8, scene, 10); K.cyl(0.4, 0.3, 0.25, 0x55534e, 0, 1.88, -2.9, scene, 12);
  const A = K.person(scene, { x: -1.9, z: -2.4, rot: -Math.PI / 2 - 0.45, coat: 0x8a8782, outfit: 'sweater', skirt: 'pleat', skirtC: 0x3a3936, hair: 'curly', eyes: 'narrow', brows: 'worried', mouth: 'open', seed: 11315 });
  const B = K.person(scene, { x: 1.9, z: -2.6, rot: Math.PI / 2 + 0.3, coat: 0x3a3936, outfit: 'vest', sleeve: 0xeeece6, hair: 'short', beard: 'mustache', eyes: 'closed', brows: 'worried', mouth: 'line', seed: 11316 });
  const card = K.box(0.45, 0.3, 0.02, 0xfbfaf6, 0, 0, 0, new THREE.Group()); B.hold('R', card.parent, { at: [0, -0.1, 0.05], rot: [-0.6, 0, 0] });
  cam.position.set(0.3, 3.6, 6.4); cam.lookAt(0, 2.3, -2.6);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    A.pose({ headYaw: 0.3 * Math.sin(ph * 3), headTilt: 0.05, armL: { fwd: 1.1, elbow: 2.1, out: -0.45 }, armR: { fwd: 1.1, elbow: 2.1, out: -0.45 } });
    B.pose({ headPitch: -0.35, lean: 0.1, armR: { fwd: 0.9, elbow: 1.0 }, armL: { fwd: 0.3, elbow: 0.4 } });
    pend.rotation.z = 0.3 * s;
    fire.forEach(o => { o.f.scale.set(1, 1 + 0.4 * Math.sin(ph * 6 + o.k * 2), 1); });
    flakes.forEach(o => { const p = (ph / (Math.PI * 2) + o.k) % 1; o.f.position.set(o.x + 0.1 * Math.sin(p * 9), 5.6 - p * 1.6, -5.8); });
  };
}
