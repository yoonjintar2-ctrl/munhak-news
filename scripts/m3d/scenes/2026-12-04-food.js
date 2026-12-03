// 12/4 문학 한술 김삿갓 죽 한 그릇: 초가 산골집 툇마루. 네 다리 작은 소반 위에 묽은 흰죽 한 그릇(죽 수면에 구름 그림자가 비침)과 숟가락. 옆 기둥에 큰 삿갓과 지팡이가 기대 있고, 마루 너머로 먼 산. 김 세 가닥 오름·처마 끝 이엉 풀 흔들림·구름 흐름. 사람 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe6e4de, fog: [0xe2e0da, 30, 110] };
export default function (K) {
  const { THREE, scene, cam } = K;
  // 먼 산 세 겹 + 마당
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), K.flat(0xe2dfd8)); yard.rotation.x = -Math.PI / 2; yard.position.y = -1.6; scene.add(yard);
  [[-80, 0xdcdad4, 26, 0.42], [-60, 0xd0cec8, 20, 0.36], [-42, 0xc4c2bc, 15, 0.3]].forEach(([z, c, r, sy], li) => { for (let i = -3; i <= 3; i++) {
    const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(c)), 80); m.scale.set(1.2, sy + ((i + li) % 2) * 0.12, 0.6); m.position.set(i * r * 1.7 + li * 7, -1.6, z); scene.add(m); } });
  for (let i = 0; i < 6; i++) { const x = -12 + i * 5, z = -18 - (i % 2) * 4; const tp = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.3, 10, 8), K.lam(0xaaa69e)), 70); tp.scale.set(1.2, 0.8, 1); tp.position.set(x, -0.9, z); scene.add(tp); }
  // 흐르는 구름
  const cloud = new THREE.Group(); scene.add(cloud);
  for (let j = 0; j < 4; j++) { const p = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.6 + (j % 2) * 0.6, 12, 8), K.lam(0xf8f7f3)), 80); p.scale.y = 0.5; p.position.set(j * 2.0 - 3, (j % 2) * 0.4, 0); cloud.add(p); }
  // 툇마루(널판) + 기둥 + 처마 이엉
  K.box(12, 0.3, 4.4, 0xb4b0a8, 0, -0.15, -0.6, scene);
  for (let i = 0; i < 10; i++) K.line([[-6 + i * 1.2, 0.01, -2.8], [-6 + i * 1.2, 0.01, 1.6]], scene);
  K.box(12, 1.3, 0.3, 0x8a8782, 0, -0.95, 1.5, scene);
  const post = K.cyl(0.22, 0.25, 6, 0x6e6c66, 3.4, 2.85, -1.6, scene, 10); K.box(14, 0.35, 0.4, 0x55534e, 0, 4.9, -1.6, scene);
    const eave = K.inked(new THREE.Mesh(new THREE.BoxGeometry(16, 0.7, 4.0), K.lam(0x9a968e)), 30); eave.position.set(0, 4.35, -0.6); eave.rotation.x = -0.12; scene.add(eave);
  const fringe = []; for (let i = 0; i < 60; i++) { const g = new THREE.Group(); g.position.set(-5.4 + i * 0.18, 4.0, 0.0); scene.add(g); const fh = 0.32 + (i % 4) * 0.09; const f = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, fh, 4), K.lam(0x8a8782)), 40); f.rotation.x = Math.PI; f.position.y = -fh / 2; g.add(f); fringe.push({ g, k: i }); }
  // 소반(네 다리)
  const T = new THREE.Group(); T.position.set(-0.3, 0, -0.6); scene.add(T);
  const tt = K.cyl(1.45, 1.45, 0.14, 0x55534e, 0, 1.15, 0, T, 12); K.cyl(1.5, 1.5, 0.06, 0x45443f, 0, 1.24, 0, T, 12);
  K.cyl(1.25, 1.25, 0.18, 0x45443f, 0, 0.98, 0, T, 12);
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const lg = K.box(0.14, 1.0, 0.14, 0x45443f, a * 0.85, 0.5, b * 0.85, T); lg.rotation.z = -a * 0.06; lg.rotation.x = b * 0.06; });
  K.box(1.9, 0.06, 0.06, 0x45443f, 0, 0.25, 0.85, T); K.box(1.9, 0.06, 0.06, 0x45443f, 0, 0.25, -0.85, T);
  // 흰 사발 + 묽은 죽(구름 그림자)
  const bowl = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.45, 0.6, 28, 1, true), K.lam(0xf4f2ec, { side: THREE.DoubleSide })), 40); bowl.position.set(0, 1.58, 0); T.add(bowl);
  K.cyl(0.4, 0.42, 0.1, 0xe8e6e0, 0, 1.25, 0, T, 20);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.03, 6, 32), K.lam(0xe4e2dc)); rim.rotation.x = Math.PI / 2; rim.position.set(0, 1.88, 0); T.add(rim);
  const gruel = new THREE.Mesh(new THREE.CircleGeometry(0.8, 32), K.flat(0xd6d3cc)); gruel.rotation.x = -Math.PI / 2; gruel.position.set(0, 1.8, 0); T.add(gruel);
  const refl = new THREE.Group(); refl.position.set(0, 1.805, 0); T.add(refl);
  [[-0.15, 0, 0.22], [0.1, 0.05, 0.18], [0.3, -0.03, 0.14]].forEach(([x, z, r]) => { const c = new THREE.Mesh(new THREE.CircleGeometry(r, 16), K.flat(0xf6f5f1)); c.rotation.x = -Math.PI / 2; c.scale.set(1.4, 1, 1); c.position.set(x, 0, z); refl.add(c); });
  // 숟가락
  const sp = new THREE.Group(); sp.position.set(1.05, 1.27, 0.35); sp.rotation.y = 0.35; T.add(sp);
  K.box(0.07, 0.03, 0.95, 0x6e6c66, 0, 0, 0.1, sp); const sb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 8), K.lam(0x8a8782)); sb.scale.set(0.8, 0.22, 1.1); sb.position.set(0, 0.01, -0.48); sp.add(sb);
  // 기둥에 기댄 삿갓 + 지팡이
  const hat = new THREE.Group(); hat.position.set(2.45, 1.25, -1.2); hat.rotation.set(0.3, 0, -0.75); scene.add(hat);
  const cone = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.5, 0.75, 28, 1, true), K.lam(0xd2cec6, { side: THREE.DoubleSide })), 30); hat.add(cone);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; K.line([[0, 0.37, 0], [Math.cos(a) * 1.5, -0.37, Math.sin(a) * 1.5]], hat); }
  const hr = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.04, 4, 32), K.lam(0x55534e)); hr.rotation.x = Math.PI / 2; hr.position.y = -0.37; hat.add(hr);
  const stick = K.cyl(0.05, 0.06, 4.2, 0x45443f, 3.75, 2.0, -1.2, scene, 6); stick.rotation.z = 0.2; stick.rotation.x = -0.05;
  // 김
  const steam = []; for (let i = 0; i < 3; i++) { const g = new THREE.Group(); scene.add(g); for (let j = 0; j < 3; j++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); g.add(p); } steam.push({ g, k: i / 3, dx: (i - 1) * 0.3 }); }
  cam.position.set(-0.5, 3.2, 4.0); cam.lookAt(0.15, 1.75, -0.9);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.g.children.forEach((c, j) => { const q = (p + j * 0.12) % 1; c.position.set(-0.3 + o.dx + 0.15 * Math.sin(q * 6 + o.k * 6), 1.95 + q * 1.8, -0.6); c.scale.setScalar(0.4 + q * 0.9); c.material.opacity = 0.4 * Math.sin(Math.PI * q); }); });
    fringe.forEach(o => { o.g.rotation.x = 0.18 * Math.sin(ph * 2 + o.k * 0.5); o.g.rotation.z = 0.08 * Math.sin(ph * 2 + o.k); });
    cloud.position.set(-4 + 3 * Math.sin(ph), 6.5, -45);
    refl.position.x = 0.06 * Math.sin(ph); refl.rotation.y = 0.15 * Math.sin(ph);
  };
}
