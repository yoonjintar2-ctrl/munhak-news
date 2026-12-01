// 12/2 1분 현대문학 「곰이 산을 넘어오다」 대표: 밝은 요양원 휴게실. 카드 탁자에 휠체어의 노신사(오브리)와 흰머리 여인(피오나, 카디건)이 붙어 앉아 카드를 짚고, 뒤에 외투 차림 노신사(그랜트)가 꽃다발을 든 채 멈춰 섰다. 창밖 눈발·화분 잎·여인 손짓. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c8', line: '#ccc8be', tiles: 8, repeat: 4 });
  K.box(30, 9, 0.3, K.flat(0xf0eee8), 0, 4.5, -6, scene);
  // 창 + 눈
  const nt = K.canvasTex(64, 48, (c, w, h) => { c.fillStyle = '#b8b6b0'; c.fillRect(0, 0, w, h); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(6, 3.2), new THREE.MeshBasicMaterial({ map: nt })); win.position.set(-1, 4.4, -5.8); scene.add(win);
  K.box(6.3, 0.15, 0.2, 0x55534e, -1, 2.75, -5.75, scene); K.box(6.3, 0.15, 0.2, 0x55534e, -1, 6.05, -5.75, scene); [-4, -1, 2].forEach(x => K.box(0.12, 3.3, 0.2, 0x55534e, x, 4.4, -5.75, scene));
  const flakes = []; for (let i = 0; i < 18; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); flakes.push({ f, x: -3.8 + (i * 0.33) % 5.6, k: (i * 0.137) % 1 }); }
  // 화분·소파·벽시계·액자
  K.cyl(0.5, 0.4, 0.9, 0x6e6c66, 4.6, 0.45, -4.6, scene, 12); const pl = []; for (let i = 0; i < 6; i++) { const g = new THREE.Group(); g.position.set(4.6, 0.9, -4.6); g.rotation.y = i * 1.05; scene.add(g); const l = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), K.lam(0x55534e)), 60); l.scale.set(0.3, 1.2, 0.7); l.position.set(0.35, 0.7, 0); g.add(l); pl.push(g); }
  K.box(3.6, 1.0, 1.2, 0x8a8782, 6.5, 0.5, -3.2, scene); K.box(3.6, 1.2, 0.3, 0x8a8782, 6.5, 1.4, -3.8, scene);
  K.cyl(0.4, 0.4, 0.08, 0xfbfaf6, 4.0, 5.6, -5.8, scene, 18).rotation.x = Math.PI / 2; K.box(1.4, 1.0, 0.08, 0x8a8782, -5.5, 4.6, -5.8, scene);
  // 카드 탁자 + 카드
  K.cyl(1.4, 1.4, 0.1, 0x6e6c66, -0.4, 1.7, -1.8, scene, 24); K.cyl(0.12, 0.12, 1.7, 0x2a2a28, -0.4, 0.85, -1.8, scene, 8);
  for (let i = 0; i < 5; i++) { const c = K.box(0.3, 0.02, 0.42, 0xfbfaf6, -0.9 + i * 0.25, 1.77, -1.6 + (i % 2) * 0.15, scene); c.rotation.y = i * 0.3; }
  // 휠체어(바퀴) + 오브리(앉음: bob 낮춤)
  [-0.7, 0.7].forEach(dz => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.07, 6, 20), K.lam(0x2a2a28)); w.position.set(-2.5, 0.78, -2.0 + dz); scene.add(w); });
  K.box(1.0, 0.12, 1.2, 0x45443f, -2.4, 1.2, -2.0, scene); K.box(0.12, 1.3, 1.2, 0x45443f, -2.95, 1.9, -2.0, scene);
  const A = K.person(scene, { x: -2.4, z: -2.0, rot: -Math.PI / 2 + 0.3, coat: 0x6e6c66, outfit: 'vest', sleeve: 0xd8d4cc, hair: 'bald', beard: 'mustache', eyes: 'dot', brows: 'flat', mouth: 'small', seed: 12031 });
  const F = K.person(scene, { x: 1.4, z: -2.2, rot: Math.PI / 2 - 0.3, coat: 0xb0aca4, outfit: 'sweater', skirt: 'pleat', skirtC: 0x55534e, hair: 'bob', hairC: 0x8a8782, eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12032, scale: 0.95 });
  const G = K.person(scene, { x: 3.2, z: 0.4, rot: Math.PI - 0.7, coat: 0x2a2a28, outfit: 'longcoat', hair: 'short', hairC: 0x55534e, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 12033 });
  const bq = new THREE.Group(); K.cyl(0.05, 0.12, 0.7, 0x45443f, 0, -0.1, 0, bq, 8); for (let i = 0; i < 5; i++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), K.lam(0xf2f0ea)), 60); b.position.set(0.15 * Math.cos(i * 1.3), -0.55, 0.15 * Math.sin(i * 1.3)); bq.add(b); } G.hold('L', bq, { at: [0, -0.1, 0.1], rot: [Math.PI, 0, 0] });
  cam.position.set(0.6, 4.4, 9.0); cam.lookAt(-0.3, 2.4, -1.6);
  return (t, ph) => {
    const s = Math.sin(ph * 2), u = ph / (Math.PI * 2);
    A.pose({ bob: -0.75, headYaw: -0.3, headPitch: 0.15, armR: { fwd: 1.1, elbow: 0.9, out: -0.1 }, armL: { fwd: 0.9, elbow: 1.3 } });
    F.pose({ bob: -0.75, lean: 0.15, headYaw: 0.4 + 0.1 * s, armR: { fwd: 1.2 + 0.25 * s, elbow: 0.5, out: -0.25, point: true }, armL: { fwd: 0.9, elbow: 1.4 } });
    G.pose({ headYaw: -0.2, headPitch: 0.1, armL: { fwd: 0.9, elbow: 1.1, out: 0.1 }, armR: { fwd: 0.1, elbow: 0.2 } });
    pl.forEach((g, i) => { g.rotation.z = 0.05 * Math.sin(ph * 2 + i); });
    flakes.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(-1 + (o.x - 1) * 0.95 + 0.1 * Math.sin(p * 9), 5.9 - p * 3.0, -5.7); });
  };
}
