// 12/4 「독 짓는 늙은이」 장면①: 가난한 초가 방 안. 앞치마·긴치마·머릿수건 이웃 할머니(오른쪽, rot π/2+0.55 왼쪽·카메라 쪽)가 두 손으로 죽 그릇 얹은 소반을 내밀고, 멍석에 앉은 늙은 독장이(rot π+0.35)는 성난 얼굴로 고개를 왼쪽으로 돌린다. 아이는 뒤 문가에서 지켜본다. 죽 김 오름·매달린 박 흔들림·호롱불 깜박임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e4da, fog: [0xe4e0d6, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1214, near: false });
  K.ground(scene, { color: '#d0cabc', line: '#c6c0b2', tiles: 6, repeat: 4 });
  // 흙벽 + 기둥·서까래 + 열린 문(밖이 밝게)
  K.box(7.2, 6.4, 0.4, 0xd6d0c2, -4.2, 3.2, -6.4, scene); K.box(5.0, 6.4, 0.4, 0xd6d0c2, 5.3, 3.2, -6.4, scene); K.box(2.6, 1.4, 0.4, 0xd6d0c2, 1.5, 5.7, -6.4, scene);
  [-7.6, -2.0, 0.2, 2.8, 7.6].forEach(x => K.box(0.3, 6.4, 0.5, 0x55534e, x, 3.2, -6.2, scene)); K.box(16, 0.35, 0.5, 0x45443f, 0, 6.3, -6.1, scene);
  K.box(2.4, 0.15, 0.5, 0x45443f, 1.5, 5.0, -6.1, scene);
  // 창호(문살) — 왼쪽 벽
  const lat = K.canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f6f4ee'; c.fillRect(0, 0, w, h); c.strokeStyle = '#4a4844'; c.lineWidth = 6; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * w / 4, 0); c.lineTo(i * w / 4, h); c.stroke(); c.beginPath(); c.moveTo(0, i * h / 4); c.lineTo(w, i * h / 4); c.stroke(); } });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.0), new THREE.MeshBasicMaterial({ map: lat })); win.position.set(-4.6, 3.8, -6.18); scene.add(win);
  // 시렁 위 빈 독·바가지
  K.box(3.0, 0.12, 0.7, 0x45443f, 5.0, 4.2, -5.9, scene);
  [4.1, 5.0, 5.9].forEach((x, i) => K.cyl(0.25, 0.32 - i * 0.03, 0.6, 0x6e6a62, x, 4.56, -5.9, scene, 12));
  // 멍석 + 소반 없는 빈 사발 몇 개 + 짚단
  const mat = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.0), K.lam(0xb0aa9c)); mat.rotation.x = -Math.PI / 2; mat.position.set(-1.8, 0.02, -2.6); scene.add(mat);
  for (let i = 0; i < 7; i++) K.line([[-4.0, 0.04, -4.0 + i * 0.47], [0.4, 0.04, -4.0 + i * 0.47]], scene);
  K.cyl(0.6, 0.7, 1.4, 0x8a8478, -5.6, 0.7, -4.6, scene, 10); K.cyl(0.55, 0.65, 1.2, 0x7a7468, -6.4, 0.6, -3.8, scene, 10);
  // 매달린 박(조롱박) + 호롱
  const gourd = new THREE.Group(); gourd.position.set(-2.8, 6.1, -4.4); scene.add(gourd); K.cyl(0.015, 0.015, 1.2, 0x1e1e1e, 0, -0.6, 0, gourd, 4);
  const g1 = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), K.lam(0xd0ccc0)), 50); g1.position.y = -1.7; gourd.add(g1); const g2 = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 9), K.lam(0xd0ccc0)), 50); g2.position.y = -1.25; gourd.add(g2);
  K.box(0.5, 0.1, 0.4, 0x45443f, 6.6, 3.0, -6.0, scene); K.cyl(0.14, 0.18, 0.3, 0x2a2a28, 6.6, 3.2, -6.0, scene, 10);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.26, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); flame.position.set(6.6, 3.5, -6.0); scene.add(flame);
  // 앉은 사람 도우미
  const seat = (P, s, hip, c) => { const sh = hip / s; [-0.22, 0.22].forEach(x => { K.box(0.38, 0.38, 1.0, c, x, 1.8, -0.45, P.root); K.box(0.36, Math.max(0.2, sh), 0.36, c, x, 1.8 - sh / 2, -0.95, P.root); }); return hip - 1.8 * s; };
  const O = K.person(scene, { x: -1.6, z: -2.4, rot: Math.PI + 0.45, coat: 0x9a968e, pants: 0x3a3936, outfit: 'jeogori', hair: 'topknot', beard: 'goatee', eyes: 'dot', brows: 'stern', mouth: 'frown', seed: 12043 });
  const ob = seat(O, 1, 0.4, 0x3a3936);
  const G = K.person(scene, { x: 1.7, z: -2.2, rot: Math.PI / 2 + 0.55, coat: 0x5e5a52, outfit: 'apron', skirt: 'long', skirtC: 0x45443f, hair: 'kerchief', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 12044, scale: 0.92 });
  // 소반 + 죽 그릇 + 김
  const tray = new THREE.Group(); K.cyl(0.55, 0.55, 0.07, 0x45443f, 0, 0, 0, tray, 20); const bowl = K.cyl(0.26, 0.17, 0.24, 0xe4e0d6, 0, 0.15, 0, tray, 16);
  const por = new THREE.Mesh(new THREE.CircleGeometry(0.23, 16), K.lam(0xf4f2ec)); por.rotation.x = -Math.PI / 2; por.position.y = 0.26; tray.add(por);
  const steam = []; for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })); tray.add(p); steam.push({ p, k: i / 4 }); }
  G.hold('R', tray, { at: [-0.4, -0.05, -0.1] });
  const B = K.person(scene, { x: 3.5, z: -4.4, rot: Math.PI / 2 + 0.9, scale: 0.62, coat: 0x45443f, pants: 0x2a2a28, outfit: 'coat', hair: 'bald', eyes: 'wide', brows: 'worried', mouth: 'line', seed: 12045 });
  cam.position.set(0.0, 3.6, 5.6); cam.lookAt(0.0, 2.3, -2.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), g = K.win(ph, 0.1, 0.7, 0.15);
    const fwd = 1.15 + 0.2 * g, el = 0.4;
    G.pose({ lean: -0.12 * g, headPitch: -0.12, headYaw: 0.1, armR: { fwd, elbow: el, out: -0.25 }, armL: { fwd, elbow: el, out: -0.25 } });
    tray.rotation.x = -(fwd + el) + 0.0;
    O.pose({ bob: ob, torsoYaw: -0.25 - 0.1 * g, headYaw: -0.65 - 0.25 * g, headPitch: 0.1, headTilt: -0.05, armL: { fwd: 0.75, elbow: 1.7, out: -0.35 }, armR: { fwd: 0.85, elbow: 1.7, out: -0.35 } });
    B.pose({ headYaw: -0.3 + 0.25 * Math.sin(ph), headPitch: -0.05, armL: { fwd: 0.2, elbow: 0.4 }, armR: { fwd: 0.3, elbow: 0.8 } });
    steam.forEach(o => { const p = (u * 2 + o.k) % 1; o.p.position.set(0.08 * Math.sin(p * 9 + o.k * 5), 0.35 + p * 0.9, 0); o.p.scale.setScalar(0.6 + p * 1.2); o.p.material.opacity = 0.9 * (1 - p); });
    gourd.rotation.z = 0.12 * Math.sin(ph); gourd.rotation.x = 0.05 * Math.cos(ph * 2);
    flame.scale.set(1 + 0.15 * Math.sin(ph * 6), 1 + 0.25 * Math.sin(ph * 8 + 1), 1);
  };
}
