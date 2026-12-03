// 12/4 『인생』 장면①: 흙벽돌 집 대문 앞. 해진 긴 군용 외투+모자의 푸구이(오른쪽, rot π/2+0.6 왼쪽·카메라 쪽)가 왼손에 보따리를 들고 멈춰 선다. 대문 앞 외투+긴 치마+쪽머리 아내 자전(눈물 닦는 손, 걱정 눈썹)과 땋은 머리 딸 펑샤(0.75, 엄마 옆에 붙어 고개 내밂)가 그를 본다. 암탉 셋 모이 쪼기, 빨랫줄 옷 흔들림. 진행하는 탈것 없음, 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeebe3, fog: [0xeae7df, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#dcd8ce', line: '#d4d0c6', tiles: 6, repeat: 4 });
  K.backdrop(scene, { kind: 'country', seed: 1214, near: false });
  // 흙벽돌 담 + 벽돌 줄눈 + 대문(기둥·지붕·열린 문짝)
  const wallC = 0xcdc8bb;
  K.box(5.6, 4.2, 0.5, wallC, -5.6, 2.1, -4.5, scene); K.box(5.0, 4.2, 0.5, wallC, 3.9, 2.1, -4.5, scene);
  for (let r = 0; r < 7; r++) { const y = 0.5 + r * 0.55; K.line([[-8.4, y, -4.24], [-2.8, y, -4.24]], scene); K.line([[1.4, y, -4.24], [6.4, y, -4.24]], scene);
    for (let c = 0; c < 6; c++) { const x = -8.2 + c * 1.0 + (r % 2) * 0.5; K.line([[x, y, -4.24], [x, y + 0.55, -4.24]], scene); const x2 = 1.6 + c * 0.9 + (r % 2) * 0.45; K.line([[x2, y, -4.24], [x2, y + 0.55, -4.24]], scene); } }
  [-2.6, 1.2].forEach(x => K.box(0.5, 4.8, 0.6, 0x6e6a62, x, 2.4, -4.5, scene));
  K.box(4.6, 0.35, 0.9, 0x55534e, -0.7, 4.9, -4.5, scene);
  const rf = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 3.4, 1.0, 4, 1), K.lam(0x4a4844)), 30); rf.rotation.y = Math.PI / 4; rf.scale.set(1.0, 1, 0.45); rf.position.set(-0.7, 5.55, -4.5); scene.add(rf);
  const door = K.box(1.7, 4.2, 0.12, 0x8a867c, 0, 2.1, 0, scene); door.position.set(-1.6, 2.1, -5.2); door.rotation.y = 0.9;
  K.box(3.4, 4.2, 0.1, 0x7a776f, -0.7, 2.1, -6.6, scene); // 마당 안 어두운 벽
  // 마당 안 초가 본채
  K.box(7, 3.2, 3, 0xd6d2c6, -1, 1.6, -9.5, scene);
  // 빨랫줄(두 장대 + 줄 + 흔들리는 옷)
  [3.2, 7.6].forEach(x => K.cyl(0.08, 0.1, 5.2, 0x4a4844, x, 2.6, -2.6, scene, 6));
  K.line([[3.2, 4.9, -2.6], [5.4, 4.6, -2.6], [7.6, 4.9, -2.6]], scene);
  const cloths = [[3.9, 0.9, 1.2, 0x8a867c], [5.0, 1.1, 1.5, 0x55534e], [6.3, 0.8, 1.0, 0xe4e2da], [7.0, 0.5, 0.8, 0x6e6a62]].map(([x, w, h, c]) => { const g = new THREE.Group(); g.position.set(x, 4.72, -2.6); scene.add(g); K.box(w, h, 0.05, c, 0, -h / 2, 0, g); return g; });
  // 항아리·장작더미
  K.cyl(0.45, 0.35, 1.1, 0x55534e, -7.2, 0.55, -3.4, scene, 12); K.cyl(0.3, 0.45, 0.2, 0x55534e, -7.2, 1.2, -3.4, scene, 12);
  for (let i = 0; i < 6; i++) { const l = K.cyl(0.18, 0.18, 1.6, 0x8a867c, -5.4 + (i % 3) * 0.38, 0.2 + Math.floor(i / 3) * 0.34, -3.6, scene, 8); l.rotation.x = Math.PI / 2; }
  // 암탉
  const hens = [[-4.2, 0.6, 0.6], [-3.0, 1.8, -2.0], [5.4, 0.2, 2.6]].map(([x, z, r], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g);
    const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 9), K.lam(i === 1 ? 0x4a4844 : 0xe8e6de)), 60); b.scale.set(1, 0.85, 1.3); b.position.y = 0.72; g.add(b);
    const tl = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 6), K.lam(0x2e2e2c)), 40); tl.position.set(0, 1.05, 0.5); tl.rotation.x = -0.6; g.add(tl);
    [-0.12, 0.12].forEach(sx => K.cyl(0.03, 0.03, 0.4, 0x2a2a28, sx, 0.2, 0, g, 4));
    const nk = new THREE.Group(); nk.position.set(0, 0.9, -0.42); g.add(nk);
    const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), K.lam(i === 1 ? 0x4a4844 : 0xe8e6de)), 60); hd.position.set(0, 0.2, -0.1); nk.add(hd);
    const bk = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 5), K.lam(0x1e1e1e)); bk.rotation.x = -Math.PI / 2; bk.position.set(0, 0.18, -0.3); nk.add(bk);
    K.box(0.04, 0.14, 0.18, 0x2a2a28, 0, 0.38, -0.08, nk); return { nk, k: i * 1.9 }; });
  // 사람들
  const W = K.person(scene, { x: -1.6, z: -2.4, rot: -(Math.PI / 2 + 0.55), coat: 0x7a776f, outfit: 'coat', skirt: 'long', skirtC: 0x3a3936, hair: 'bun', eyes: 'oval', brows: 'worried', mouth: 'frown', seed: 12043 });
  const D = K.person(scene, { x: -0.3, z: -1.4, rot: -(Math.PI / 2 + 0.75), scale: 0.75, coat: 0xe4e2da, outfit: 'coat', pants: 0x45443f, hair: 'braid', eyes: 'wide', brows: 'up', mouth: 'small', seed: 12044 });
  const M = K.person(scene, { x: 3.0, z: 0.2, rot: Math.PI / 2 + 0.6, coat: 0x55534e, outfit: 'longcoat', pants: 0x2e2e2c, hair: 'cap', eyes: 'dot', brows: 'stern', mouth: 'line', beard: 'mustache', seed: 12045 });
  const bundle = new THREE.Group(); const bb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 9), K.lam(0xb8b4aa)), 60); bb.scale.set(1.1, 0.85, 0.9); bb.position.y = -0.4; bundle.add(bb);
  const knot = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), K.lam(0x8a867c)), 60); knot.position.y = 0.02; bundle.add(knot);
  M.hold('L', bundle, { at: [0, -0.05, 0] });
  cam.position.set(0.4, 4.4, 9.4); cam.lookAt(0.4, 2.6, -2);
  return (t, ph) => {
    const s = Math.sin(ph), wipe = K.win(ph, 0.1, 0.75, 0.15), lift = K.win(ph, 0.35, 0.9, 0.15);
    W.pose({ lean: 0.08, headPitch: 0.15 - 0.1 * wipe, headYaw: -0.45, headTilt: -0.1, armR: { fwd: 0.4 + 0.85 * wipe, elbow: 0.6 + 1.3 * wipe, out: 0.05 }, armL: { fwd: 0.5 + 0.25 * (1 - wipe), elbow: 0.6, out: 0.15 } });
    D.pose({ headYaw: -0.4 + 0.15 * s, headPitch: -0.15, lean: -0.04, armR: { fwd: 0.5, elbow: 0.4 }, armL: { fwd: 0.9, elbow: 0.9, out: -0.1 } });
    M.pose({ headPitch: 0.12 - 0.1 * lift, headYaw: -0.1, lean: 0.06, armL: { fwd: 0.15 + 0.25 * lift, elbow: 0.15 + 0.2 * lift }, armR: { fwd: 0.35 * lift, elbow: 0.4 + 0.6 * lift, out: 0.1 } });
    hens.forEach(h => { const p = Math.max(0, Math.sin(ph * 3 + h.k)); h.nk.rotation.x = -0.1 - 1.1 * p * p; });
    cloths.forEach((g, i) => { g.rotation.x = 0.22 * Math.sin(ph + i * 0.9); g.rotation.z = 0.05 * Math.cos(ph * 2 + i); });
  };
}
