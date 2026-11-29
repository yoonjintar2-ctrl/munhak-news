// 11/30 문학 한술 「쌍화점」 쌍화(만두): 고려풍 낮은 나무 소반 위, 뚜껑을 비스듬히 연 대나무 찜통에 둥글고 하얀 만두(윗부분 주름)가 소복. 간장 종지·놋수저·찻잔. 찜통 김 오름, 창호지 창밖 눈발, 뚜껑 살짝 들썩. 사람 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6e0, fog: [0xe4e2dc, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c8', line: '#ccc8be', tiles: 6, repeat: 3 });
  K.box(30, 10, 0.3, 0xeae8e2, 0, 5, -5, scene);
  // 창호지 창(창밖 어둑한 회색 + 눈)
  const nt = K.canvasTex(128, 96, (c, w, h) => { c.fillStyle = '#9a9790'; c.fillRect(0, 0, w, h); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 2.6), new THREE.MeshBasicMaterial({ map: nt })); win.position.set(0, 5.0, -4.84); scene.add(win);
  for (let i = 0; i < 5; i++) K.box(0.06, 2.6, 0.1, 0x55534e, -2 + i, 5.0, -4.78, scene); for (let j = 0; j < 4; j++) K.box(4.0, 0.06, 0.1, 0x55534e, 0, 3.7 + j * 0.87, -4.78, scene);
  const flakes = []; for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); flakes.push({ f, x: -1.9 + (i * 0.29) % 3.8, k: (i * 0.137) % 1 }); }
  // 소반(둥근 상) + 다리
  K.cyl(2.6, 2.6, 0.2, 0x8a8782, 0, 1.4, 0, scene, 32); K.cyl(2.65, 2.5, 0.12, 0x6e6c66, 0, 1.25, 0, scene, 32); [0, 1, 2, 3].forEach(i => K.box(0.25, 1.2, 0.25, 0x45443f, 1.9 * Math.cos(i * Math.PI / 2 + 0.7), 0.6, 1.9 * Math.sin(i * Math.PI / 2 + 0.7), scene));
  // 찜통 + 만두
  K.cyl(1.25, 1.25, 0.6, 0xb0aca4, -0.3, 1.8, -0.2, scene, 28); for (let i = 0; i < 3; i++) K.cyl(1.27, 1.27, 0.05, 0x6e6c66, -0.3, 1.6 + i * 0.2, -0.2, scene, 28);
  const dumpling = (x, z) => { const g = new THREE.Group(); g.position.set(x, 2.12, z); scene.add(g); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), K.lam(0xfbfaf6)), 40); b.scale.y = 0.72; g.add(b);
    for (let j = 0; j < 6; j++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.12), K.lam(0xb0aca4)); r.position.set(0.08 * Math.cos(j), 0.2, 0.08 * Math.sin(j)); r.rotation.y = -j; g.add(r); } K.cyl(0.04, 0.06, 0.06, 0xd8d4cc, 0, 0.24, 0, g, 8); return g; };
  [[-0.3, -0.2], [0.35, -0.2], [-0.95, -0.2], [-0.3, 0.45], [-0.3, -0.85], [0.2, 0.3], [-0.8, 0.3], [0.2, -0.7], [-0.8, -0.7]].forEach(([x, z]) => dumpling(x, z));
  const lid = new THREE.Group(); lid.position.set(1.7, 1.55, -0.6); scene.add(lid); const ld = K.cyl(1.25, 1.25, 0.35, 0xb0aca4, 0, 0.18, 0, lid, 28); K.cyl(0.9, 1.1, 0.25, 0xc8c4bb, 0, 0.45, 0, lid, 24);
  // 간장 종지·놋수저·찻잔·젓가락
  K.cyl(0.32, 0.25, 0.18, 0xfbfaf6, 1.3, 1.6, 1.2, scene, 14); K.cyl(0.26, 0.26, 0.02, 0x2a2a28, 1.3, 1.69, 1.2, scene, 14);
  const sp = K.box(0.08, 0.03, 1.2, 0x8a8782, 0.4, 1.53, 1.6, scene); sp.rotation.y = 0.5; const ch = K.box(0.04, 0.04, 1.3, 0x55534e, 0.65, 1.54, 1.5, scene); ch.rotation.y = 0.45;
  K.cyl(0.3, 0.22, 0.35, 0x6e6c66, -1.8, 1.68, 0.7, scene, 12);
  const steam = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(s); steam.push({ s, k: i / 6, x: -0.9 + (i % 3) * 0.6 }); }
  cam.position.set(0, 5.0, 6.6); cam.lookAt(0, 2.4, -1.0);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(o.x + 0.12 * Math.sin(p * 8 + o.k * 5), 2.4 + p * 1.8, -0.2); o.s.scale.setScalar(0.6 + p * 1.8); o.s.material.opacity = 0.75 * (1 - p); });
    lid.rotation.z = 0.25 + 0.03 * Math.sin(ph * 4); lid.position.y = 1.7 + 0.02 * Math.max(0, Math.sin(ph * 4));
    flakes.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(o.x + 0.08 * Math.sin(p * 9), 6.2 - p * 2.4, -4.8); });
  };
}
