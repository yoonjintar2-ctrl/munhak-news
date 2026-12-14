// 12/15 오늘의 시 롱펠로 「눈송이」: 겨울 서재. 회색 수염의 시인(외투, rot π-0.5, 창 쪽으로 몸을 틀고)이 책상에 앉아 펜을 멈추고 창밖을 본다. 창밖 헐벗은 숲·볏짚 더미 들판에 눈이 천천히 내림. 등잔불 흔들림, 커튼 살랑임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe9, fog: [0xedebe5, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1501 });
  K.ground(scene, { color: '#e2ddd0', line: '#d8d3c6', tiles: 6, repeat: 6 });
  // 뒷벽과 큰 창
  K.box(16, 9, 0.2, 0xe9e6dd, 0, 4.5, -3.2, scene);
  K.box(3.4, 2.6, 0.05, 0xf9f8f4, -1.2, 2.6, -3.08, scene);
  [[-1.2, 3.9], [-1.2, 1.3]].forEach(([x, y]) => K.box(3.6, 0.12, 0.12, 0x55534e, x, y, -3.02, scene));
  [-2.95, -1.2, 0.55].forEach(x => K.box(0.12, 2.6, 0.12, 0x55534e, x, 2.6, -3.02, scene));
  // 창밖 풍경(창 뒤 납작하게): 헐벗은 나무·볏짚 더미
  [-2.4, -1.6, -0.3].forEach((x, i) => { K.cyl(0.03, 0.05, 1.2, 0x45443f, x, 2.0 + (i % 2) * 0.15, -3.12, scene, 5); K.line([[x, 2.4, -3.11], [x - 0.3, 2.9, -3.11]], scene); K.line([[x, 2.3, -3.11], [x + 0.35, 2.8, -3.11]], scene); });
  [[-2.0, 1.55], [-0.6, 1.5]].forEach(([x, y]) => { const h = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.25, 0.4, 8), K.lam(0x8a867e))); h.position.set(x, y, -3.1); scene.add(h); });
  // 커튼
  const cur = new THREE.Group(); cur.position.set(0.85, 3.9, -2.95); scene.add(cur); K.box(0.5, 2.6, 0.05, 0x8a867e, 0, -1.3, 0, cur);
  // 책장(오른쪽)
  K.box(1.6, 3.4, 0.5, 0x6e6a62, 3.6, 1.7, -2.8, scene); for (let i = 0; i < 4; i++) { K.box(1.5, 0.05, 0.45, 0x45443f, 3.6, 0.6 + i * 0.8, -2.75, scene); for (let j = 0; j < 6; j++) K.box(0.16, 0.6, 0.35, j % 2 ? 0x2e2e2c : 0xbcb9b1, 3.0 + j * 0.22, 0.95 + i * 0.8, -2.7, scene); }
  // 책상
  K.box(3.0, 0.12, 1.4, 0x6e6a62, -0.4, 1.5, -0.8, scene); K.box(2.8, 1.45, 0.08, 0x55534e, -0.4, 0.75, -0.15, scene);
  K.box(0.9, 0.02, 0.65, 0xf6f4ee, -0.2, 1.57, -0.75, scene); // 원고
  K.cyl(0.12, 0.14, 0.25, 0x2e2e2c, 0.65, 1.68, -1.1, scene, 10); // 잉크병
  K.cyl(0.18, 0.22, 0.12, 0x45443f, -1.5, 1.62, -1.2, scene, 12); K.cyl(0.08, 0.08, 0.35, 0xf2f0ea, -1.5, 1.85, -1.2, scene, 10); // 촛대·초
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 8), K.lam(0xfbfaf6)), 10); flame.position.set(-1.5, 2.12, -1.2); scene.add(flame);
  // 시인(책상 뒤에 앉음, 다리는 책상 판에 가림)
  const P = K.person(scene, { x: -0.3, z: -1.75, rot: Math.PI - 0.45, coat: 0x45443f, outfit: 'suit', pants: 0x2e2e2c, hair: 'short', hairC: 0x55534e, beard: 'beard', eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 15011 });
  const pen = K.cyl(0.02, 0.02, 0.4, 0x1e1e1e, 0, 0, 0); P.hold('R', pen, { at: [0, -0.1, -0.05], rot: [0.6, 0, 0] });
  // 눈송이(창 앞)
  const snow = []; for (let i = 0; i < 26; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), K.flat(0x55534e)); scene.add(s); snow.push([s, (i * 0.618) % 1, -2.8 + (i * 0.43) % 3.2]); }
  cam.position.set(1.0, 2.7, 6.2); cam.lookAt(-0.5, 2.2, -1.5);
  return (t, ph) => {
    P.pose({ bob: -1.05, headYaw: 0.9 + 0.12 * Math.sin(ph), headPitch: -0.05, armR: { fwd: 0.75, out: 0.1, elbow: 0.9 + 0.2 * K.win(ph, 0.55, 0.85) }, armL: { fwd: 0.7, out: 0.15, elbow: 1.0 } });
    snow.forEach(([s, k, x]) => { const p = ((t / 3) + k) % 1; s.position.set(x + 0.15 * Math.sin(ph + k * 6), 3.85 - p * 2.5, -3.0); });
    flame.scale.y = 1 + 0.25 * Math.sin(ph * 4); cur.rotation.z = 0.04 * Math.sin(ph);
  };
}
