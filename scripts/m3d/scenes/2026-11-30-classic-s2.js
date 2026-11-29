// 11/30 「B사감과 러브레터」 장면②(after 3): 달밤 기숙사 방(방 안 밝게, 창밖만 어둑). 이불 덮고 나란히 누운 세 여학생 — 가운데 학생이 이불을 젖히고 몸을 일으켜 귀를 기울이고, 양옆 둘은 이불을 끌어당긴다. 창밖 나뭇가지 흔들림·달빛 먼지·벽에 걸린 저고리 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe2e0da, fog: [0xdedcd6, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d4d0c6', line: '#cac6bc', tiles: 8, repeat: 4 });
  K.box(40, 10, 0.3, 0xe8e6e0, 0, 5, -6, scene);
  const nt = K.canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#6a6964'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f2ec'; c.beginPath(); c.arc(70, 50, 22, 0, 7); c.fill(); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map: nt })); win.position.set(2.6, 5.0, -5.84); scene.add(win);
  K.box(3.4, 0.15, 0.2, 0x45443f, 2.6, 6.05, -5.8, scene); K.box(3.4, 0.15, 0.2, 0x45443f, 2.6, 3.95, -5.8, scene); K.box(0.12, 2.1, 0.2, 0x45443f, 2.6, 5.0, -5.8, scene);
  const br = new THREE.Group(); br.position.set(3.8, 5.6, -5.75); scene.add(br); for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.12, 5), K.lam(0x2a2a28, { side: THREE.DoubleSide })); l.position.set(-i * 0.4, -i * 0.15, 0); br.add(l); } K.line([[0, 0, 0], [-1.4, -0.5, 0]], br);
  // 옷걸이 + 걸린 저고리(흔들림), 책상·책
  K.box(3.0, 0.1, 0.1, 0x3a3936, -3.6, 5.8, -5.7, scene); const hang = K.box(1.0, 1.0, 0.1, 0xb0aca4, -4.0, 5.2, -5.6, scene); K.box(0.8, 1.4, 0.1, 0x55534e, -2.8, 5.0, -5.6, scene);
  K.box(2.0, 1.0, 0.8, 0x8a8782, -0.6, 0.5, -5.3, scene); K.box(0.6, 0.3, 0.4, 0x45443f, -0.9, 1.15, -5.3, scene); K.box(0.6, 0.2, 0.4, 0x6e6c66, -0.3, 1.1, -5.3, scene);
  // 이불 셋(누운 학생: 베개 위 머리)
  const heads = []; [-2.4, 0, 2.4].forEach((x, i) => { K.box(1.9, 0.4, 3.4, [0xc8c4bb, 0xb0aca4, 0xd0ccc4][i], x, 0.2, -1.8, scene); K.box(1.2, 0.3, 0.6, 0xfbfaf6, x, 0.55, -3.3, scene);
    if (i !== 1) { const h = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10), K.lam(0x2a2a28)), 40); h.position.set(x, 0.85, -3.1); scene.add(h); heads.push(h); } });
  const quilt = [K.box(1.95, 0.5, 2.6, 0xc8c4bb, -2.4, 0.5, -1.6, scene), K.box(1.95, 0.5, 2.6, 0xd0ccc4, 2.4, 0.5, -1.6, scene)];
  // 가운데 학생: 몸을 일으켜 귀 기울임(이불 속 하반신 → 낮게)
  const P = K.person(scene, { x: 0, z: -2.6, rot: Math.PI, coat: 0xd8d4cc, outfit: 'jeogori', hair: 'braid', eyes: 'wide', brows: 'up', mouth: 'small', seed: 11308, scale: 0.9 });
  P.root.position.y = -1.6; K.box(1.95, 0.55, 2.2, 0xb0aca4, 0, 0.45, -1.0, scene);
  const dust = []; for (let i = 0; i < 6; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(d); dust.push({ d, k: i / 6 }); }
  cam.position.set(0.5, 4.6, 5.6); cam.lookAt(0, 1.6, -2.6);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    P.pose({ bob: -1.5, headYaw: 0.5 * Math.sin(ph), headTilt: 0.25, armR: { fwd: 1.5, elbow: 2.2, out: 0.2 }, armL: { fwd: 0.5, elbow: 0.6 } });
    quilt.forEach((q, i) => { q.position.z = -1.6 - 0.25 * Math.max(0, Math.sin(ph * 2 + i)); q.scale.y = 1 + 0.15 * Math.max(0, Math.sin(ph * 2 + i)); });
    heads.forEach((h, i) => h.position.y = 0.85 - 0.1 * Math.max(0, Math.sin(ph * 2 + i)));
    br.rotation.z = 0.08 * s; hang.rotation.z = 0.06 * Math.sin(ph * 2 + 1);
    dust.forEach(o => { const p = (ph / (Math.PI * 2) + o.k) % 1; o.d.position.set(1.4 + o.k * 2.4, 4.4 - p * 3, -5 + p * 2); o.d.material.opacity = 0.7 * Math.sin(p * Math.PI); });
  };
}
