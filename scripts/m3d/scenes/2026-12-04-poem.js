// 12/4 오늘의 시 김소월 「초혼」: 해 질 녘 외딴 바위 산마루. 두루마기·상투의 젊은 사내(rot -(π/2+0.55) → +x 오른쪽 먼 하늘을 보되 3/4 얼굴이 보이게)가 두 손을 입가에 모아 이름을 부른다. 먼 능선에 걸린 큰 해, 골짜기 아래 사슴 몇 마리(고개 들썩), 갈대 흔들림, 새 한 마리 날아감. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe2ded6, fog: [0xdedad2, 30, 120] };
export default function (K) {
  const { THREE, scene, cam } = K;
  // 골짜기 바닥(밝게)
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(240, 160), K.flat(0xe6e2da)); floor.rotation.x = -Math.PI / 2; floor.position.y = -6; scene.add(floor);
  // 해(먼 능선에 반쯤 걸림) — 연회색 원 + 테두리
  const sun = K.inked(new THREE.Mesh(new THREE.CircleGeometry(10, 48), new THREE.MeshBasicMaterial({ color: 0xa8a49c, fog: false })), 10); sun.position.set(34, 10, -96); sun.lookAt(0, 4, 20); scene.add(sun);
  // 먼 능선 세 겹(멀수록 밝게)
  [[-90, 0xe0dcd4, 30, 0.5], [-70, 0xd6d2ca, 24, 0.42], [-50, 0xccc8c0, 18, 0.36]].forEach(([z, c, r, sy], li) => { for (let i = -3; i <= 3; i++) {
    const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(c)), 80); m.scale.set(1.3, sy + (i % 2) * 0.12, 0.6); m.position.set(i * r * 1.8 + li * 8, -6, z); scene.add(m); } });
  // 골짜기 나무 몇 그루
  for (let i = 0; i < 7; i++) { const x = 4 + i * 4.5, z = -26 - (i % 3) * 4; K.cyl(0.15, 0.2, 1.4, 0x55534e, x, -5.3, z, scene, 6); const tp = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.6, 8), K.lam(0x8a8782)), 60); tp.position.set(x, -3.6, z); scene.add(tp); }
  // 골짜기 덤불·시냇물 선
  for (let i = 0; i < 10; i++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.9 + (i % 3) * 0.3, 10, 7), K.lam(0xa8a49c)), 70); b.scale.set(1.5, 0.55, 1); b.position.set(-2 + i * 3.1 + (i % 2) * 1.2, -6, -9 - (i * 1.7) % 9); scene.add(b); }
  K.line([[2, -5.98, -6], [6, -5.98, -9], [5, -5.98, -13], [10, -5.98, -16], [9, -5.98, -22], [14, -5.98, -28]], scene); K.line([[3, -5.98, -6], [7, -5.98, -9.5], [6, -5.98, -13], [11, -5.98, -16], [10, -5.98, -22], [15, -5.98, -28]], scene);
  // 사슴 셋(골짜기)
  const deer = [];
  [[9, -20, 0.4], [13, -23, -0.3], [16.5, -19, 0.9]].forEach(([x, z, r], i) => {
    const g = new THREE.Group(); g.position.set(x, -6, z); g.rotation.y = r; g.scale.setScalar(0.9); scene.add(g);
    const b = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.0, 4, 10), K.lam(0x45443f)), 40); b.rotation.z = Math.PI / 2; b.position.y = 1.35; g.add(b);
    [[-0.45, -0.18], [-0.45, 0.18], [0.45, -0.18], [0.45, 0.18]].forEach(([lx, lz]) => K.cyl(0.06, 0.05, 1.1, 0x3a3936, lx, 0.6, lz, g, 5));
    const nk = new THREE.Group(); nk.position.set(0.65, 1.5, 0); g.add(nk);
    const n = K.cyl(0.1, 0.14, 0.8, 0x45443f, 0, 0.35, 0, nk, 6); n.rotation.z = -0.4;
    const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), K.lam(0x45443f)), 40); hd.scale.set(1.6, 0.9, 0.9); hd.position.set(0.3, 0.75, 0); nk.add(hd);
    if (i !== 1) [-0.1, 0.1].forEach(sz => { K.line([[0.2, 0.85, sz], [0.1, 1.3, sz * 2.5], [0.25, 1.5, sz * 3]], nk); K.line([[0.13, 1.15, sz * 2], [-0.05, 1.3, sz * 2.4]], nk); });
    deer.push({ nk, k: i });
  });
  // 바위 봉우리(사내가 선 자리) — 왼쪽 앞
  const rock = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(1.6, 5.5, 9.5, 7), K.lam(0x8a8782)), 20); rock.position.set(-3.2, -4.75, 0); scene.add(rock);
  [[-6.5, -6, 2.0, 2.4], [0.8, -6, 1.2, 1.8], [-1.6, 0.2, 0.5, 0.45]].forEach(([x, y, z, s], i) => { const r = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(s), K.lam(i === 2 ? 0x6e6c66 : 0x9a9790)), 20); r.position.set(x, y + s * 0.6, z); scene.add(r); });
  [[-4.6, -1.5, 0.8], [-1.8, -2.6, 1.4], [-5.2, -3.6, -0.6]].forEach(([x, y, z]) => K.line([[x, y, z + 2.5], [x + 0.6, y - 0.8, z + 2.6]], scene));
  // 갈대(바위 위·옆)
  const reeds = [];
  for (let i = 0; i < 12; i++) {
    const g = new THREE.Group(); const top = i < 5; g.position.set(top ? -4.6 + i * 0.25 : 0.2 + (i - 5) * 0.45, top ? 0.0 : -6 + (i % 3) * 0.3, top ? 0.6 - (i % 2) * 0.8 : 2.4 - (i % 3) * 0.6); scene.add(g);
    const h = top ? 1.3 + (i % 3) * 0.25 : 2.4 + (i % 3) * 0.5;
    const st = K.cyl(0.015, 0.025, h, 0x55534e, 0, h / 2, 0, g, 4); st.rotation.z = (i % 2 ? 0.08 : -0.06);
    const plume = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.5, 3, 6), K.lam(0x9a968e)), 40); plume.rotation.z = 0.4; plume.position.set(-0.13, h + 0.3, 0); g.add(plume);
    [-1, 1].forEach(sd => { const lf = K.box(0.03, h * 0.45, 0.06, 0x6e6c66, sd * 0.1, h * 0.25, 0, g); lf.rotation.z = sd * 0.35; });
    reeds.push({ g, k: i });
  }
  // 사내
  const M = K.person(scene, { x: -3.0, z: 0.1, rot: -(Math.PI / 2 + 0.38), coat: 0x4a4944, outfit: 'durumagi', hair: 'topknot', pants: 0x2a2a28, eyes: 'wide', brows: 'worried', mouth: 'open', seed: 12041 });
  // 새
  const bird = K.bird(scene, { cx: 10, cy: 7.5, cz: -18, rx: 7, rz: 3, s: 0.9 });
  cam.position.set(2.0, 3.2, 13); cam.lookAt(2.4, 0.4, -4);
  return (t, ph) => {
    const call = K.win(ph, 0.08, 0.62, 0.1), s = Math.sin(ph * 2);
    M.pose({ lean: -0.08 - 0.06 * call, headPitch: -0.12 - 0.08 * call, headYaw: 0.12, bob: 0.03 * Math.sin(ph * 4) * call,
      armL: { fwd: 1.25 + 0.1 * call, elbow: 1.9, out: -0.22 }, armR: { fwd: 1.25 + 0.1 * call, elbow: 1.9, out: -0.22 } });
    reeds.forEach(o => { o.g.rotation.z = 0.12 * Math.sin(ph * 2 + o.k * 0.6) - 0.05; o.g.rotation.x = 0.05 * Math.sin(ph * 2 + o.k); });
    deer.forEach(o => { o.nk.rotation.z = -0.5 * K.win(ph, 0.15 + o.k * 0.22, 0.45 + o.k * 0.22, 0.1); });
    bird.update(ph);
  };
}
