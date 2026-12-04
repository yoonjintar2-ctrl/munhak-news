// 12/5 『박사가 사랑한 수식』 장면4: 해 질 녘 야구장 관중석. 양복 노박사·어머니·모자 쓴 소년이 나란히 앉아 경기장을 내려다보고, 소년이 팔을 번쩍 든다. 조명탑 깜박임·관중석 깃발 펄럭임·새 날기. 카메라는 앞쪽(경기장 쪽)에서 관중석을 봄
export const secs = 3;
export const opts = { bg: 0xeceae2, fog: [0xe8e6de, 30, 110] };
export default function (K) {
  const { THREE, scene, cam } = K;
  // 계단식 관중석(뒤로 갈수록 높게)
  for (let r = 0; r < 5; r++) K.box(20, 0.6 + r * 0.8, 1.6, r % 2 ? 0xc4c0b8 : 0xd2cec6, 0, (0.6 + r * 0.8) / 2, -1.6 * r - 1, scene);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), K.flat(0xd8d4ca)); floor.rotation.x = -Math.PI / 2; floor.position.z = 10; scene.add(floor);
  // 다른 관중(뒷줄, 단순)
  for (let r = 2; r < 5; r++) for (let i = 0; i < 9; i++) { const x = -8 + i * 2 + (r % 2); if (Math.abs(x) < 2.5 && r === 2) continue; const y = 0.6 + r * 0.8; const b = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.4, 3, 8), K.lam((i + r) % 2 ? 0x55534e : 0x8a867e)), 40); b.position.set(x, y + 0.6, -1.6 * r - 1); scene.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), K.lam(0xd6d0c8)); h.position.set(x, y + 1.2, -1.6 * r - 1); scene.add(h); }
  // 조명탑 둘
  const bulbs = []; [-9, 9].forEach(x => { K.box(0.3, 12, 0.3, 0x45443f, x, 6, -10, scene); K.box(2.4, 1.2, 0.3, 0x2a2a28, x, 12.4, -10, scene); for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.CircleGeometry(0.22, 10), K.flat(0xffffff)); b.position.set(x - 0.8 + i * 0.55, 12.4, -9.82); b.rotation.y = 0; scene.add(b); bulbs.push(b); } });
  // 깃발 줄
  const flags = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); g.position.set(-7.5 + i * 3, 0.6 + 4 * 0.8 + 1.4, -7.4); scene.add(g); K.cyl(0.03, 0.03, 1.6, 0x2a2a28, 0, 0.8, 0, g, 4); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), K.lam(i % 2 ? 0x45443f : 0xf2f0ea, { side: THREE.DoubleSide })); f.position.set(0.4, 1.35, 0); g.add(f); K.inked(f, 10); flags.push(g); }
  // 셋(둘째 줄, 카메라 쪽 rot π, 앉음)
  const y0 = 0.6 + 0.8 * 1, z0 = -2.6;
  const P = K.person(scene, { x: -1.4, z: z0, rot: Math.PI, coat: 0x55534e, pants: 0x45443f, outfit: 'suit', hair: 'bald', glasses: true, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12161 });
  const H = K.person(scene, { x: 0.0, z: z0, rot: Math.PI, coat: 0x6e6a62, outfit: 'coat', pants: 0x2a2a28, hair: 'bob', scarf: 0xece8de, eyes: 'oval', brows: 'up', mouth: 'open', seed: 12162 });
  const R = K.person(scene, { x: 1.2, z: z0 + 0.1, rot: Math.PI, scale: 0.68, coat: 0x3a3a38, pants: 0x55534e, outfit: 'sweater', hair: 'cap', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12163 });
  [P, H].forEach(Q => Q.root.position.y = y0 - 1.0); R.root.position.y = y0 - 0.65;
  const B = K.bird(scene, { cx: 0, cy: 10, cz: -14, rx: 10, rz: 3, s: 1 });
  cam.position.set(0, 3.3, 4.2); cam.lookAt(0, 2.3, -2.6);
  return (t, ph) => {
    const s = Math.sin(ph), w = K.win(ph, 0.25, 0.7, 0.1);
    P.pose({ headPitch: 0.1, armL: { fwd: 0.9, elbow: 1.0 }, armR: { fwd: 0.9 + 0.4 * w, elbow: 1.0 } });
    H.pose({ headYaw: -0.3 * w, armL: { fwd: 0.9, elbow: 1.0 }, armR: { fwd: 0.9, elbow: 1.0 } });
    R.pose({ bob: 0.15 * w, armR: { fwd: 0.2, out: 2.5 * w + 0.1, elbow: 0.2 }, armL: { fwd: 0.9 - 0.3 * w, elbow: 0.8 } });
    bulbs.forEach((b, i) => b.material.color.setScalar(0.85 + 0.15 * Math.sin(ph * 5 + i)));
    flags.forEach((g, i) => { g.rotation.y = 0.4 * Math.sin(ph * 3 + i); });
    B.update(ph);
  };
}
