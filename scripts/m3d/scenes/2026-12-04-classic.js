// 12/4 1분 고전 「독 짓는 늙은이」 대표: 산비탈 긴 오름가마(굴뚝 연기) 앞. 조끼 차림 마른 늙은 독장이(상투·수염·근심 눈썹, rot π+0.6 카메라 쪽 비스듬히)가 낮은 의자에 앉아 물레 위 큰 독을 빚고, 작은 아이(0.65배)가 곁에 쪼그려 앉아 지켜본다. 물레·독 돎·굴뚝 연기·마른 풀 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae2, fog: [0xe8e6de, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1204 });
  K.ground(scene, { color: '#d6d2c6', line: '#ccc8bc', tiles: 6, repeat: 6 });
  // 독(옹기) 모양 — 선반 회전체
  const jarG = s => new THREE.LatheGeometry([[0, 0], [0.32, 0], [0.5, 0.22], [0.62, 0.58], [0.56, 0.9], [0.4, 1.1], [0.34, 1.18], [0.4, 1.23], [0.34, 1.26]].map(([r, h]) => new THREE.Vector2(r * s, h * s)), 22);
  const jar = (x, y, z, s, c, parent = scene) => { const m = K.inked(new THREE.Mesh(jarG(s), K.lam(c)), 30); m.position.set(x, y, z); parent.add(m); const r = new THREE.Mesh(new THREE.TorusGeometry(0.6 * s, 0.018 * s, 4, 22), K.flat(0x2a2a28)); r.rotation.x = Math.PI / 2; r.position.y = 0.62 * s; m.add(r); return m; };
  // 긴 오름가마: 비탈을 따라 올라가는 낮은 둔덕 + 불구멍 + 굴뚝
  const kiln = new THREE.Group(); kiln.position.set(-1.5, 0, -9); kiln.rotation.set(0, 0.1, 0.1); kiln.scale.set(1.1, 0.75, 1.3); scene.add(kiln);
  const body = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 13, 20, 1, false, 0, Math.PI), K.lam(0x9a968a)), 30); body.rotation.z = Math.PI / 2; kiln.add(body);
  for (let i = 0; i < 6; i++) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.28, 12, 0, Math.PI), K.flat(0x2a2a28)); h.position.set(-5.2 + i * 2.0, 0.05, 1.42); kiln.add(h); K.line([[-5.5 + i * 2, 0, 1.45], [-5.5 + i * 2, 1.1, 1.0]], kiln); }
  K.cyl(0.45, 0.55, 2.6, 0x55534e, 6.4, 1.3, 0, kiln, 10);
  // 연기 뭉치
  const puffs = []; for (let i = 0; i < 5; i++) { const p = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), K.lam(0xf4f2ec)), 70); scene.add(p); puffs.push({ p, k: i / 5 }); }
  const chim = new THREE.Vector3(6.4, 2.7, 0); kiln.updateMatrixWorld(true); chim.applyMatrix4(kiln.matrixWorld);
  // 말리는 독 줄(뒤 왼쪽·오른쪽)
  [[-6.4, -4.6], [-5.1, -4.9], [-3.8, -5.1], [3.4, -4.4], [4.7, -4.6], [6.0, -4.9]].forEach(([x, z], i) => jar(x, 0, z, 0.9 + (i % 3) * 0.25, i % 2 ? 0x5e5a52 : 0x6e6a62));
  [[-5.6, -3.2], [5.2, -3.0]].forEach(([x, z]) => jar(x, 0, z, 0.6, 0x55534e));
  // 판자 위 흙덩이·물동이
  K.box(1.6, 0.5, 0.9, 0x6e6c66, 2.6, 0.25, -1.6, scene); K.box(0.7, 0.35, 0.6, 0x45443f, 2.4, 0.67, -1.6, scene); K.cyl(0.35, 0.3, 0.5, 0x55534e, 3.2, 0.75, -1.5, scene, 14);
  // 물레: 기둥 + 돌림판 + 독
  const wx = -0.4, wz = -2.1;
  K.cyl(0.15, 0.2, 0.9, 0x2a2a28, wx, 0.45, wz, scene, 8);
  const wheel = new THREE.Group(); wheel.position.set(wx, 0.95, wz); scene.add(wheel);
  K.cyl(0.85, 0.85, 0.14, 0x45443f, 0, 0, 0, wheel, 24); K.box(0.2, 0.06, 0.2, 0xd8d6d0, 0.7, 0.09, 0, wheel);
  const pot = jar(0, 0.07, 0, 1.0, 0x6a655c, wheel); K.box(0.06, 0.6, 0.05, 0x2a2a28, 0.66, 0.65, 0, pot);
  // 앉은 사람 도우미(다리는 땅 아래로, 허벅지·정강이를 앞으로 접어 붙인다)
  const seat = (P, s, hip, c) => { const sh = hip / s; [-0.22, 0.22].forEach(x => { K.box(0.38, 0.38, 1.0, c, x, 1.8, -0.45, P.root); K.box(0.36, sh, 0.36, c, x, 1.8 - sh / 2, -0.95, P.root); K.box(0.34, 0.16, 0.5, 0x1a1a1a, x, 1.8 - sh + 0.08, -1.1, P.root); }); return hip - 1.8 * s; };
  const O = K.person(scene, { x: -1.65, z: -2.55, rot: -Math.PI / 2 - 0.35, coat: 0x8a867e, sleeve: 0xb8b4ac, pants: 0x45443f, outfit: 'vest', hair: 'topknot', beard: 'beard', eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 12041 });
  const ob = seat(O, 1, 0.75, 0x45443f); K.cyl(0.4, 0.4, 0.7, 0x2a2a28, -1.65, 0.35, -2.55, scene, 10);
  const B = K.person(scene, { x: 1.15, z: -1.3, rot: Math.PI / 2 + 0.5, scale: 0.65, coat: 0x55534e, pants: 0x2a2a28, outfit: 'jeogori', hair: 'short', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 12042 });
  const bb = seat(B, 0.65, 0.42, 0x2a2a28);
  // 마른 풀(앞)
  const grass = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(); g.position.set(-4.6 + (i * 0.83) % 9.4 + (i > 5 ? 0.3 : 0), 0, 0.6 + (i % 3) * 0.5); scene.add(g); K.line([[0, 0, 0], [0.12, 1.0, 0]], g); K.line([[0, 0, 0], [-0.2, 0.8, 0]], g); K.line([[0, 0, 0], [0.3, 0.7, 0]], g); grass.push(g); }
  cam.position.set(0.2, 3.2, 5.0); cam.lookAt(-0.2, 1.9, -2.4);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2);
    wheel.rotation.y = -ph * 2;
    O.pose({ bob: ob, lean: -0.3, headPitch: -0.3, headTilt: 0.05 * s, torsoYaw: 0.05 * s, armL: { fwd: 1.05 + 0.08 * s, elbow: 0.7, out: -0.12 }, armR: { fwd: 1.05 - 0.08 * s, elbow: 0.7, out: -0.12 } });
    B.pose({ bob: bb, lean: -0.2, headYaw: 0.1 + 0.15 * K.win(ph, 0.4, 0.8, 0.1), headPitch: -0.1, armL: { fwd: 0.7, elbow: 0.5 }, armR: { fwd: 0.7, elbow: 0.5 } });
    puffs.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(chim.x + p * 2.2, chim.y + 0.3 + p * 4.5, chim.z); o.p.scale.setScalar(0.5 + p * 1.6); });
    grass.forEach((g, i) => { g.rotation.z = 0.18 * Math.sin(ph + i * 0.7); });
  };
}
