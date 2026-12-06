// 12/7 「연금술사」 대표: 별밤, 지붕 무너진 옛 성당 안 커다란 무화과나무 아래. 양치기 산티아고(누운 듯 비스듬히 앉아 하늘을 봄, rot π-0.3 카메라 쪽)와 양 다섯 마리(고개 흔듦), 모닥불 일렁임, 별 반짝임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xd6d4cc, fog: [0xd2d0c8, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1278, night: true });
  K.ground(scene, { color: '#ccc8ba', line: '#c2beb0', tiles: 6, repeat: 6 });
  // 무너진 성당 벽(돌) + 아치 창
  K.box(10, 4.5, 0.6, 0xa8a69e, 0, 2.25, -5, scene); K.box(1.4, 2.4, 0.7, 0x45443f, -2.5, 2.6, -5, scene); K.box(1.4, 2.4, 0.7, 0x45443f, 2.5, 2.6, -5, scene);
  K.box(0.6, 3, 5, 0xa8a69e, -5, 1.5, -2.5, scene); K.box(0.6, 1.8, 3, 0xa8a69e, 5, 0.9, -3.5, scene);
  [[-3, 0.2, -3], [3.6, 0.15, 0.4], [-4, 0.2, 1]].forEach(([x, y, z]) => K.box(0.8, 0.4, 0.6, 0x8a867e, x, y, z, scene));
  // 무화과나무
  K.cyl(0.35, 0.5, 4.2, 0x45443f, 0.8, 2.1, -3.2, scene, 10);
  const leaves = []; [[0.8, 5, -3.2, 2.2], [-0.8, 4.6, -3, 1.5], [2.3, 4.5, -3.4, 1.5]].forEach(([x, y, z, r]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), K.lam(0x6e6a62)), 60); m.position.set(x, y, z); scene.add(m); leaves.push(m); });
  // 별
  const stars = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.08, 5), K.flat(0xffffff)); s.position.set(-9 + (i * 2.3) % 18, 6.5 + (i * 0.7) % 3, -12); scene.add(s); stars.push(s); }
  // 양 다섯
  const sheep = []; [[-2.4, 0.6], [-1.6, 1.6], [2.8, 1.2], [1.8, -1.4], [-3.2, -1]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = i * 1.2; scene.add(g); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 9), K.lam(0xeeece4)), 50); b.scale.set(1.3, 0.85, 0.9); b.position.y = 0.75; g.add(b); [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]].forEach(([lx, lz]) => K.cyl(0.06, 0.06, 0.5, 0x2e2e2c, lx, 0.25, lz, g, 6)); const hd = new THREE.Group(); hd.position.set(0.75, 0.95, 0); g.add(hd); const h = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.lam(0x2e2e2c)), 40); h.scale.set(1.3, 1, 0.9); h.position.x = 0.15; hd.add(h); sheep.push(hd); });
  // 모닥불
  [0, 1, 2].forEach(i => { const l = K.box(0.9, 0.12, 0.12, 0x45443f, -0.4, 0.08, 1.6, scene); l.rotation.y = i * 1.05; });
  const fire = [0, 1, 2].map(i => { const f = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.18 - i * 0.03, 0.6, 8), K.lam(0xfbfaf6)), 30); f.position.set(-0.4 + (i - 1) * 0.15, 0.4, 1.6); scene.add(f); return f; });
  // 산티아고(지팡이)
  const P = K.person(scene, { x: 0.9, z: 0.2, rot: Math.PI - 0.3, coat: 0x55534e, outfit: 'vest', sleeve: 0xe6e4de, hair: 'curly', eyes: 'oval', brows: 'up', mouth: 'small', scarf: 0x8a867e, seed: 12084 });
  const staff = K.cyl(0.05, 0.05, 2.8, 0x2e2e2c, 0, 0, 0, scene, 6); P.hold('R', staff, { at: [0, -0.2, 0] });
  cam.position.set(0, 3.2, 9); cam.lookAt(0.2, 2.1, -1.5);
  return (t, ph) => {
    P.pose({ lean: -0.12, headPitch: -0.45 + 0.05 * Math.sin(ph), headYaw: 0.15 * Math.sin(ph), armR: { fwd: 0.35, elbow: 0.4 }, armL: { fwd: 0.6, out: 0.2, elbow: 1.0 } });
    fire.forEach((f, i) => { f.scale.set(1, 1 + 0.35 * Math.sin(ph * 5 + i * 2), 1); f.rotation.z = 0.15 * Math.sin(ph * 3 + i); });
    sheep.forEach((h, i) => { h.rotation.z = 0.25 * Math.sin(ph * 2 + i); });
    stars.forEach((s, i) => { s.scale.setScalar(0.7 + 0.5 * Math.abs(Math.sin(ph * 2 + i))); });
    leaves.forEach((m, i) => { m.rotation.z = 0.03 * Math.sin(ph + i); });
  };
}
