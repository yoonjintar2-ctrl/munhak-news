// 12/4 1분 현대문학 위화 『인생』 대표 — 진행 방향: 화면 왼쪽(-x). 노을 진 논. 늙은 물소(머리·굽은 뿔 -x 쪽)가 나무 쟁기를 끌고, 조끼+모자 쓴 마른 노인 푸구이(턱수염, 입 벌려 노래, rot π/2+0.5 왼쪽·카메라 쪽 비스듬히)가 쟁기 손잡이를 잡고 제자리 걸음으로 뒤따른다. 오른쪽 논둑에 중절모 젊은이가 걸터앉아 듣는다. 물소 다리·노인 다리 교차, 꼬리 휘휘, 버드나무 가지 흔들림, 새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeebe2, fog: [0xeae6dc, 30, 95] };
function legPivots(K, P) { const ch = P.root.children.slice(0, 4); return [0, 1].map(i => { const g = new K.THREE.Group(); g.position.set(i ? 0.22 : -0.22, 1.8, 0); P.root.add(g); g.add(ch[i]); ch[i].position.set(0, -0.9, 0); g.add(ch[i + 2]); ch[i + 2].position.set(0, -1.72, -0.08); return g; }); }
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#dcd8cc', line: '#d2cec2', tiles: 6, repeat: 4 });
  K.backdrop(scene, { kind: 'country', seed: 1204, near: false });
  // 지는 해(지평선 위 큰 원 + 테)
  const sun = new THREE.Mesh(new THREE.CircleGeometry(5, 40), K.flat(0xfbfaf4)); sun.position.set(-10, 12, -75); scene.add(sun);
  const sr = K.inked(new THREE.Mesh(new THREE.TorusGeometry(5.1, 0.12, 6, 40), K.lam(0x6e6c66)), 40); sr.position.set(-10, 12, -74.9); scene.add(sr);
  // 논: 물 댄 판 + 벼 그루터기 줄 + 갈아엎은 고랑
  [[-4, -7], [4, -7], [-4, 3], [4, 3]].forEach(([x, z]) => K.box(7.6, 0.06, 7.6, 0xe6e4dc, x, 0.03, z, scene));
  for (let r = 0; r < 6; r++) for (let c = 0; c < 14; c++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.4, 4), K.lam(0x7a7870)); t.position.set(-7.5 + c * 1.1, 0.2, -9.5 - r * 0.9); scene.add(t); }
  for (let i = 0; i < 5; i++) K.box(9, 0.12, 0.18, 0xb8b4aa, -1.5, 0.08, -0.8 - i * 0.5, scene);
  // 오른쪽 논둑(젊은이가 앉는 곳) + 물항아리
  K.box(5, 1.05, 14, 0xaeaa9e, 6.6, 0.52, -3, scene); for (let i = 0; i < 12; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.35, 4), K.lam(0x6e6c66)); t.position.set(4.3 + (i % 4) * 0.6, 1.2, 3.2 - Math.floor(i / 4) * 2.6 - (i % 2) * 0.7); scene.add(t); }
  K.cyl(0.35, 0.28, 0.8, 0x55534e, 5.4, 1.45, -4.6, scene, 12); K.cyl(0.22, 0.35, 0.18, 0x55534e, 5.4, 1.9, -4.6, scene, 12);
  // 버드나무: 줄기 + 늘어진 가지(흔들림)
  const wl = new THREE.Group(); wl.position.set(6.4, 1.05, -7.5); scene.add(wl);
  K.cyl(0.25, 0.4, 5, 0x4a4844, 0, 2.5, 0, wl, 10); const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.8, 12, 9), K.lam(0x9a978e)), 70); crown.scale.set(1.3, 0.8, 1.1); crown.position.y = 5.2; wl.add(crown);
  const strands = []; for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2, rr = 0.9 + (i % 3) * 0.45; const g = new THREE.Group(); g.position.set(Math.cos(a) * rr * 1.25, 4.8, Math.sin(a) * rr); wl.add(g); K.cyl(0.035, 0.05, 2.4, 0xb4b2aa, 0, -1.2, 0, g, 5); strands.push({ g, a }); }
  // 물소: 머리는 -x
  const B = new THREE.Group(); B.position.set(-3.6, 0, -2.6); B.scale.setScalar(0.9); scene.add(B);
  const bodyC = 0x45433f;
  const body = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.95, 2.6, 6, 14), K.lam(bodyC)), 50); body.rotation.z = Math.PI / 2; body.scale.set(1, 1, 0.85); body.position.y = 2.6; B.add(body);
  K.box(0.9, 0.5, 1.0, bodyC, -1.0, 3.45, 0, B); // 어깨 혹
  const head = new THREE.Group(); head.position.set(-2.6, 2.9, 0); B.add(head);
  K.box(1.0, 0.85, 0.85, bodyC, -0.3, -0.25, 0, head); K.box(0.55, 0.55, 0.65, 0x5a5854, -0.95, -0.5, 0, head);
  [-1, 1].forEach(sd => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), K.flat(0xf2f0ea)); e.position.set(-0.6, -0.05, sd * 0.43); head.add(e); const ear = K.box(0.15, 0.12, 0.35, bodyC, -0.1, 0.05, sd * 0.55, head); ear.rotation.x = sd * 0.4;
    const hg = new THREE.Group(); hg.position.set(-0.1, 0.25, sd * 0.3); hg.rotation.x = sd * -0.45; head.add(hg); const horn = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.15, 6, 18, Math.PI * 0.85), K.lam(0x9a978e)), 40); horn.rotation.x = sd * Math.PI / 2; horn.position.x = 0.75; horn.rotation.z = 0; hg.add(horn); });
  const bl = []; [[-1.7, 0.45], [-1.7, -0.45], [1.5, 0.45], [1.5, -0.45]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 2.2, z); B.add(g); K.cyl(0.22, 0.17, 2.0, bodyC, 0, -1.0, 0, g, 8); K.box(0.32, 0.18, 0.34, 0x1e1e1e, -0.05, -2.0, 0, g); bl.push({ g, k: i === 0 || i === 3 ? 0 : Math.PI }); });
  const tail = new THREE.Group(); tail.position.set(2.75, 3.0, 0); B.add(tail); K.cyl(0.05, 0.07, 1.6, bodyC, 0, -0.8, 0, tail, 6); const tuft = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), K.lam(0x1e1e1e)), 50); tuft.scale.y = 1.8; tuft.position.y = -1.65; tail.add(tuft);
  // 멍에 + 끌줄 + 나무 쟁기
  K.box(0.25, 0.25, 1.6, 0x8a877f, -2.0, 3.35, 0, B);
  [-0.55, 0.55].forEach(dz => K.line([[-5.3, 3.0, -2.6 + dz], [-1.0, 0.6, -2.6 + dz * 0.4]], scene));
  const plow = new THREE.Group(); plow.position.set(0.0, 0, -2.6); scene.add(plow);
  const beam = K.box(2.4, 0.2, 0.2, 0x6e6a62, 0, 0.9, 0, plow); beam.rotation.z = 0.35;
  const share = K.box(0.7, 0.18, 0.4, 0x3a3936, -0.7, 0.15, 0, plow); share.rotation.z = -0.4;
  const handle = K.box(0.16, 2.7, 0.16, 0x6e6a62, 0.95, 1.6, 0, plow); handle.rotation.z = -0.55;
  K.box(0.12, 0.12, 0.8, 0x6e6a62, 1.62, 2.75, 0, plow);
  // 노인 푸구이(조끼·모자·턱수염, 노래)
  const F = K.person(scene, { x: 2.1, z: -2.5, rot: Math.PI / 2 + 0.75, coat: 0x5a5852, outfit: 'vest', sleeve: 0xe2e0d8, pants: 0x2e2e2c, hair: 'cap', beard: 'goatee', hairC: 0x2a2a28, eyes: 'narrow', brows: 'worried', mouth: 'open', scale: 0.92, seed: 12041 });
  const FL = legPivots(K, F);
  // 논둑의 젊은이(중절모, 걸터앉아 듣기)
  const Y = K.person(scene, { x: 4.45, z: 0.4, rot: Math.PI / 2 + 0.35, coat: 0x45443f, outfit: 'coat', pants: 0x2a2a28, hair: 'fedora', eyes: 'oval', brows: 'flat', mouth: 'line', seed: 12042 });
  const YL = legPivots(K, Y); YL.forEach((g, i) => { g.rotation.x = 0.85; g.rotation.z = (i ? -0.08 : 0.08); });
  const birds = [K.bird(scene, { cx: -2, cy: 10, cz: -16, rx: 9, rz: 3, s: 0.8 }), K.bird(scene, { cx: 1, cy: 11.5, cz: -18, rx: 8, rz: 3, s: 0.7 })];
  cam.position.set(0, 4.6, 8.6); cam.lookAt(0, 2.5, -2);
  return (t, ph) => {
    const s2 = Math.sin(ph * 2), c2 = Math.cos(ph * 2);
    bl.forEach(o => { o.g.rotation.z = 0.28 * Math.sin(ph * 2 + o.k); });
    B.position.y = 0.06 * Math.abs(c2); head.rotation.z = 0.08 * s2; head.rotation.x = 0.05 * c2;
    tail.rotation.x = 0.45 * Math.sin(ph * 3); tail.rotation.z = -0.25 + 0.15 * Math.cos(ph * 3);
    plow.rotation.z = 0.03 * s2;
    FL[0].rotation.x = 0.4 * Math.sin(ph * 2); FL[1].rotation.x = -0.4 * Math.sin(ph * 2);
    F.pose({ bob: 0.04 * Math.abs(c2), lean: 0.22, headPitch: -0.25 + 0.08 * Math.sin(ph * 4), headYaw: 0.15, headTilt: 0.08 * Math.sin(ph * 2), armL: { fwd: 1.0, elbow: 0.5, out: 0.1 }, armR: { fwd: 1.0, elbow: 0.5, out: 0.05 } });
    Y.pose({ bob: -0.55, lean: 0.1, headYaw: 0.55 + 0.08 * Math.sin(ph), headPitch: 0.05, headTilt: 0.12, armL: { fwd: 0.7, elbow: 1.2 }, armR: { fwd: 0.6, elbow: 1.4, out: 0.1 } });
    strands.forEach(o => { o.g.rotation.z = 0.16 * Math.sin(ph + o.a); o.g.rotation.x = 0.1 * Math.cos(ph + o.a * 0.5); });
    birds.forEach((b, i) => b.update(ph, i * 2.4));
  };
}
