// 12/2 소설 구절 「소설가 구보씨의 일일」: 1930년대 경성 기와집 마당. 양복·중절모 청년 구보가 단장을 들고 오른쪽 대문(+x)으로 걸어 나가고(rot -π/2+0.5), 마루 끝 어머니(저고리·치마·쪽머리)가 손을 들어 묻는다. 빨랫줄 옷 흔들림, 감잎 떨어짐, 장독대. 진행 방향 +x, 구보 rot -π/2-0.45(카메라 쪽으로 비스듬히)
export const secs = 3;
export const opts = { bg: 0xebe9e3, fog: [0xe7e5df, 40, 120] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 3412 });
  K.ground(scene, { color: '#dcd8ce', line: '#d0ccc2', tiles: 5, repeat: 5 });
  // 안채: 벽 + 기와지붕 + 마루 + 기둥
  K.box(12, 5.4, 0.4, 0xe2dfd8, -2, 2.7, -6.2, scene);
  const rf = K.box(13.5, 0.5, 4.2, 0x3a3936, -2, 6.1, -5.2, scene); rf.rotation.x = 0.35;
  for (let i = 0; i < 12; i++) K.box(0.12, 0.2, 4.0, 0x55534e, -8.2 + i * 1.12, 6.35, -5.0, scene).rotation.x = 0.35;
  K.box(10, 0.7, 2.4, 0x8a8782, -3, 0.35, -4.6, scene); for (let i = 0; i < 9; i++) K.box(0.05, 0.02, 2.4, 0x6e6c66, -7.5 + i * 1.1, 0.71, -4.6, scene);
  [-7.5, -3, 1.5].forEach(x => K.cyl(0.16, 0.18, 5.4, 0x55534e, x, 2.7, -3.5, scene, 8));
  // 문짝(창호)
  [-6, -4.5, -1.5, 0].forEach(x => { K.box(1.3, 2.4, 0.1, 0xf6f5f1, x, 2.1, -5.95, scene); K.box(0.04, 2.4, 0.12, 0x6e6c66, x, 2.1, -5.9, scene); K.box(1.3, 0.04, 0.12, 0x6e6c66, x, 2.4, -5.9, scene); });
  // 구두 한 켤레 자국(댓돌)
  K.box(1.4, 0.3, 0.8, 0xb0aca4, -0.6, 0.15, -3.1, scene);
  // 대문(오른쪽)
  K.box(0.5, 4.0, 0.5, 0x45443f, 6.2, 2.0, -1.8, scene); K.box(0.5, 4.0, 0.5, 0x45443f, 6.2, 2.0, 1.6, scene); K.box(0.6, 0.5, 4.2, 0x2a2a28, 6.2, 4.2, -0.1, scene);
  const door = K.box(0.12, 3.4, 1.6, 0x6e6c66, 6.3, 1.7, -1.0, scene); door.rotation.y = 0.9;
  // 장독대
  [[-7.5, 0.5], [-6.6, 0.9], [-7.0, 1.6]].forEach(([x, z], i) => { const j = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.55 - i * 0.08, 14, 10), K.lam(0x55534e)), 50); j.scale.y = 1.1; j.position.set(x, 0.55, z); scene.add(j); K.cyl(0.3, 0.32, 0.15, 0x45443f, x, 1.12 - i * 0.08, z, scene, 12); });
  // 감나무
  K.cyl(0.25, 0.35, 4, 0x45443f, 3.6, 2, -5.0, scene, 8); const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(2.0, 12, 9), K.lam(0x8a8782)), 70); crown.position.set(3.6, 5.0, -5.0); scene.add(crown);
  const leaves = []; for (let i = 0; i < 7; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.15), new THREE.MeshLambertMaterial({ color: 0x6e6c66, side: THREE.DoubleSide })); scene.add(l); leaves.push({ l, k: i / 7, x: 2.4 + (i * 0.43) % 2.6 }); }
  // 빨랫줄
  K.cyl(0.06, 0.06, 4, 0x45443f, -9, 2, -1.5, scene, 6); K.cyl(0.06, 0.06, 4, 0x45443f, -4.5, 2, -1.0, scene, 6); K.line([[-9, 3.9, -1.5], [-4.5, 3.9, -1.0]], scene);
  const cloths = [0, 1, 2].map(i => { const g = new THREE.Group(); g.position.set(-8.2 + i * 1.4, 3.9, -1.4 + i * 0.05); scene.add(g); K.box(0.9, 1.1, 0.03, [0xf6f5f1, 0xc8c4bb, 0xf2f0ea][i], 0, -0.55, 0, g); return g; });
  // 어머니(마루 끝) + 구보
  const Mo = K.person(scene, { x: -0.6, z: -4.0, rot: Math.PI + 0.5, coat: 0xeeece6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6c66, hair: 'bun', eyes: 'oval', brows: 'worried', mouth: 'open', seed: 12024, scale: 0.9 });
  Mo.root.position.y = 0.7;
  const G = K.person(scene, { x: 2.6, z: -0.6, rot: -Math.PI / 2 - 0.45, coat: 0x3a3936, outfit: 'suit', hair: 'fedora', glasses: true, eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 12025 });
  const cane = K.cyl(0.04, 0.04, 2.0, 0x1e1e1e, 0, 0, 0, new THREE.Group(), 6); G.hold('R', cane.parent, { at: [0, -0.9, 0.1], rot: [0.15, 0, 0] });
  cam.position.set(0.8, 3.0, 9.6); cam.lookAt(0.2, 2.6, -2.2);
  return (t, ph) => {
    const s = Math.sin(ph * 2), u = ph / (Math.PI * 2);
    Mo.pose({ bob: 0.7, headYaw: 0.1, lean: 0.06, armR: { fwd: 1.5 + 0.3 * s, elbow: 0.6, out: 0.2 }, armL: { fwd: 0.6, elbow: 1.6 } });
    G.pose({ bob: 0.05 * Math.abs(Math.sin(ph * 4)), headPitch: 0.12, armR: { fwd: 0.25 + 0.2 * s, elbow: 0.2 }, armL: { fwd: -0.2 * s, elbow: 0.3 } });
    G.root.position.x = 2.6 + 0.25 * s;
    cloths.forEach((g, i) => { g.rotation.x = 0.18 * Math.sin(ph * 2 + i); g.rotation.z = 0.05 * Math.sin(ph * 2 + i * 2); });
    leaves.forEach(o => { const p = (u + o.k) % 1; o.l.position.set(o.x + 0.4 * Math.sin(p * 7 + o.k * 9), 4.6 - p * 4.4, -3.6 + o.k); o.l.rotation.set(p * 9, p * 6, o.k * 3); });
  };
}
