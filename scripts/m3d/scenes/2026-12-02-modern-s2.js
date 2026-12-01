// 12/2 「곰이 산을 넘어오다」 장면②(after 4): 요양원 창가. 흰머리 여인(피오나, 카디건·주름치마)이 의자에 홀로 앉아 손수건으로 눈가를 누르고, 곁에 빈 휠체어. 창밖 눈발·커튼 흔들림·탁자 위 식은 찻잔. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xebe9e3, fog: [0xe7e5df, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d8d4ca', line: '#cec9bf', tiles: 8, repeat: 4 });
  K.box(30, 9, 0.3, K.flat(0xf0eee8), 0, 4.5, -5, scene);
  const nt = K.canvasTex(64, 48, (c, w, h) => { c.fillStyle = '#b4b2ac'; c.fillRect(0, 0, w, h); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 3.4), new THREE.MeshBasicMaterial({ map: nt })); win.position.set(0.6, 4.2, -4.82); scene.add(win);
  K.box(4.5, 0.15, 0.3, 0x55534e, 0.6, 2.45, -4.75, scene); K.box(0.12, 3.4, 0.2, 0x55534e, 0.6, 4.2, -4.75, scene); K.box(4.5, 0.15, 0.2, 0x55534e, 0.6, 5.95, -4.75, scene);
  const curt = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 4.0, 3, 8), new THREE.MeshLambertMaterial({ color: 0xc8c4bb, side: THREE.DoubleSide })); curt.position.set(3.4, 4.0, -4.6); scene.add(curt); const cb = curt.geometry.attributes.position.array.slice();
  const flakes = []; for (let i = 0; i < 16; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); flakes.push({ f, x: -1.3 + (i * 0.27) % 3.9, k: (i * 0.137) % 1 }); }
  // 의자 + 여인(앉음)
  K.box(1.4, 0.15, 1.3, 0x6e6c66, -1.2, 1.15, -2.4, scene); K.box(1.4, 1.6, 0.15, 0x6e6c66, -1.2, 2.0, -3.05, scene); [[-0.6, -0.55], [0.6, -0.55], [-0.6, 0.55], [0.6, 0.55]].forEach(([x, z]) => K.box(0.1, 1.15, 0.1, 0x45443f, -1.2 + x, 0.57, -2.4 + z, scene));
  const F = K.person(scene, { x: -1.2, z: -2.3, rot: Math.PI - 0.2, coat: 0x8a8782, outfit: 'sweater', skirt: 'pleat', skirtC: 0x45443f, hair: 'bob', hairC: 0x6e6c66, eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 12041, scale: 0.95 });
  const hk = K.box(0.35, 0.35, 0.03, 0xfbfaf6, 0, 0, 0, new THREE.Group()); F.hold('R', hk.parent, { at: [0, -0.15, 0.1] });
  // 빈 휠체어
  [-0.6, 0.6].forEach(dz => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.07, 6, 20), K.lam(0x2a2a28)); w.position.set(2.0, 0.72, -2.4 + dz); w.rotation.y = Math.PI / 2 - 0.4; scene.add(w); });
  const seat = K.box(1.0, 0.12, 1.1, 0x45443f, 2.0, 1.15, -2.4, scene); seat.rotation.y = -0.4; const back = K.box(1.0, 1.2, 0.12, 0x45443f, 2.25, 1.8, -2.9, scene); back.rotation.y = -0.4;
  // 작은 탁자 + 찻잔
  K.cyl(0.6, 0.6, 0.08, 0x8a8782, -3.2, 1.5, -2.2, scene, 16); K.cyl(0.08, 0.08, 1.5, 0x2a2a28, -3.2, 0.75, -2.2, scene, 6); K.cyl(0.16, 0.12, 0.22, 0xfbfaf6, -3.1, 1.65, -2.1, scene, 10);
  cam.position.set(0.2, 3.6, 7.6); cam.lookAt(-0.2, 2.4, -2.4);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    F.pose({ bob: -0.75, lean: 0.12, headPitch: 0.3 + 0.06 * s, headTilt: 0.12, armR: { fwd: 1.5, elbow: 2.3 + 0.06 * s, out: -0.45 }, armL: { fwd: 0.8, elbow: 1.4 }, torsoYaw: 0.03 * s });
    for (let i = 0; i < cb.length / 3; i++) { const y = cb[i * 3 + 1]; curt.geometry.attributes.position.array[i * 3 + 2] = 0.12 * (2 - y) / 4 * Math.sin(ph * 2 + cb[i * 3] * 2); } curt.geometry.attributes.position.needsUpdate = true;
    const u = ph / (Math.PI * 2); flakes.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(o.x + 0.08 * Math.sin(p * 9), 5.8 - p * 3.2, -4.75); });
  };
}
