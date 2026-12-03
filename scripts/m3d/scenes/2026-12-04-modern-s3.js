// 12/4 『인생』 장면③: 진행 방향: 화면 왼쪽(-x, 살짝 카메라 쪽, 제자리 걸음). 저녁 콩밭. 대머리 조끼 할아버지 푸구이(rot π/2+0.3)가 외손자 쿠건(0.45배, 등에 업혀 두 팔로 목을 감음)을 업고 걷고, 오른쪽에 고개가 한쪽으로 기운 외투 차림 사위 얼시(짧은 머리)가 괭이를 메고 나란히 걷는다. 콩 포기·바구니·작은 오두막, 새 세 마리, 지는 해. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xedeae2, fog: [0xe9e6de, 30, 95] };
function legPivots(K, P) { const ch = P.root.children.slice(0, 4); return [0, 1].map(i => { const g = new K.THREE.Group(); g.position.set(i ? 0.22 : -0.22, 1.8, 0); P.root.add(g); g.add(ch[i]); ch[i].position.set(0, -0.9, 0); g.add(ch[i + 2]); ch[i + 2].position.set(0, -1.72, -0.08); return g; }); }
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c6', line: '#cec9be', tiles: 6, repeat: 4 });
  K.backdrop(scene, { kind: 'country', seed: 1234, near: false });
  const sun = new THREE.Mesh(new THREE.CircleGeometry(4.5, 40), K.flat(0xfbfaf4)); sun.position.set(12, 8, -74); scene.add(sun);
  const sr = K.inked(new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.12, 6, 40), K.lam(0x6e6c66)), 40); sr.position.set(12, 8, -73.9); scene.add(sr);
  // 콩밭 이랑 + 콩 포기(흔들림)
  const beans = [];
  for (let r = 0; r < 4; r++) { K.box(18, 0.25, 0.7, 0xb8b4a8, 0, 0.12, -4.2 - r * 1.6, scene);
    for (let c = 0; c < 11; c++) { const g = new THREE.Group(); g.position.set(-8.5 + c * 1.7 + (r % 2) * 0.8, 0.25, -4.2 - r * 1.6); scene.add(g);
      K.cyl(0.03, 0.04, 1.1, 0x45443f, 0, 0.55, 0, g, 5);
      [[0.25, 0.7], [-0.25, 0.9], [0.18, 1.1], [-0.15, 0.5]].forEach(([dx, y]) => { const l = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.2, 7, 5), K.lam(0x8a877f)), 70); l.scale.set(1.2, 0.5, 0.9); l.position.set(dx, y, 0); g.add(l); });
      beans.push({ g, k: r * 0.7 + c * 0.5 }); } }
  // 작은 오두막(짚 지붕)
  K.box(3.6, 2.4, 2.6, 0xd2cec2, -7.4, 1.2, -9.5, scene); K.box(0.8, 1.5, 0.08, 0x3a3936, -7.0, 0.75, -8.18, scene);
  const rf = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 2.9, 1.6, 4, 1), K.lam(0x77746c)), 30); rf.rotation.y = Math.PI / 4; rf.scale.set(1.0, 1, 0.75); rf.position.set(-7.4, 3.2, -9.5); scene.add(rf);
  // 바구니(대나무 엮음)
  const bk = K.cyl(0.6, 0.45, 0.8, 0xa8a49a, 5.2, 0.4, 1.4, scene, 14); for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.TorusGeometry(0.5 + i * 0.05, 0.02, 4, 20), K.flat(0x3a3936)); b.rotation.x = Math.PI / 2; b.position.y = -0.25 + i * 0.25; bk.add(b); }
  const hdl = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.04, 4, 16, Math.PI), K.lam(0x55534e)); hdl.position.y = 0.4; bk.add(hdl);
  for (let i = 0; i < 4; i++) { const p = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.14, 7, 5), K.lam(0x6e6c66)), 60); p.position.set(5.0 + (i % 2) * 0.3, 0.85, 1.3 + (i > 1 ? 0.25 : 0)); scene.add(p); }
  // 할아버지 푸구이(대머리·조끼)
  const G = K.person(scene, { x: -1.4, z: -1.0, rot: Math.PI / 2 + 0.3, coat: 0x55534e, outfit: 'vest', sleeve: 0xe0ded6, pants: 0x2e2e2c, hair: 'bald', eyes: 'narrow', brows: 'worried', mouth: 'line', beard: 'goatee', hairC: 0x3a3a38, scale: 0.95, seed: 12048 });
  const GL = legPivots(K, G);
  // 등에 업힌 쿠건
  const C = K.person(scene, { x: 0, z: 0, rot: 0, scale: 0.45, coat: 0xe2e0d8, outfit: 'sweater', pants: 0x45443f, hair: 'short', eyes: 'dot', brows: 'flat', mouth: 'small', seed: 12049 });
  scene.remove(C.root); G.torso.add(C.root); C.root.position.set(-0.4, 0.45, 0.72);
  const CL = legPivots(K, C); CL.forEach((g, i) => { g.rotation.x = 1.35; g.rotation.z = i ? -0.7 : 0.7; });
  // 사위 얼시(기운 고개·외투·짧은 머리) + 괭이
  const E = K.person(scene, { x: 2.8, z: 0.2, rot: Math.PI / 2 + 0.4, coat: 0x6e6c66, outfit: 'coat', pants: 0x2a2a28, hair: 'short', eyes: 'oval', brows: 'flat', mouth: 'frown', seed: 12050 });
  const EL = legPivots(K, E);
  const hoe = new THREE.Group(); K.cyl(0.06, 0.06, 3.4, 0x8a867c, 0, 0, 0, hoe, 6); const blade = K.box(0.12, 0.7, 0.5, 0x3a3936, 0, 1.55, -0.3, hoe); blade.rotation.x = 0.4;
  E.hold('R', hoe, { at: [0, 0, 0], rot: [0.9, 0, 0] });
  const birds = [0, 1, 2].map(i => K.bird(scene, { cx: -2 + i * 3, cy: 10 + i * 0.8, cz: -16 - i * 2, rx: 8 + i, rz: 3, s: 0.75 }));
  cam.position.set(0.4, 4.4, 9.0); cam.lookAt(0.4, 2.6, -1.5);
  return (t, ph) => {
    const w = Math.sin(ph * 2), c = Math.abs(Math.cos(ph * 2));
    GL[0].rotation.x = 0.3 * w; GL[1].rotation.x = -0.3 * w;
    G.pose({ bob: 0.04 * c, lean: 0.28, headPitch: -0.1, headYaw: 0.75, torsoYaw: 0.15, armL: { fwd: -0.35, out: 0.35, elbow: 0.9 }, armR: { fwd: -0.35, out: 0.35, elbow: 0.9 } });
    C.pose({ lean: 0.15, headYaw: 0.9 + 0.2 * Math.sin(ph), headPitch: 0.1, headTilt: -0.15, armL: { fwd: 1.6, out: -0.35, elbow: 1.5 }, armR: { fwd: 1.6, out: -0.35, elbow: 1.5 } });
    EL[0].rotation.x = -0.3 * w; EL[1].rotation.x = 0.3 * w;
    E.pose({ bob: 0.04 * c, lean: 0.08, headTilt: 0.42, headYaw: 0.6 + 0.08 * Math.sin(ph), headPitch: 0.05, armR: { fwd: 0.6 + 0.08 * w, elbow: 1.0 }, armL: { fwd: 0.25 * w, elbow: 0.3 } });
    beans.forEach(o => { o.g.rotation.z = 0.12 * Math.sin(ph + o.k); });
    birds.forEach((b, i) => b.update(ph, i * 2.1));
  };
}
