// 12/14 「비단」 장면1 — 진행 방향 +x(오른쪽), 사람·말 rot -π/2. 눈 덮인 고개를 긴 외투·털모자(beret) 사내가 짐 실은 말을 끌고 오른쪽으로 걷는다(사내가 앞=오른쪽, 말은 뒤 왼쪽, 말 머리 +x). 배경은 멈추고 눈발이 바람 따라 비스듬히 날림, 사내·말 몸이 걸음에 맞춰 출렁, 말 꼬리·고개 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf2f1ec, fog: [0xeeede8, 22, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1402 });
  K.ground(scene, { color: '#fbfaf7', line: '#efede8', tiles: 4, repeat: 4 });
  // 눈 덮인 먼 봉우리
  [[-9, -16, 7], [0, -20, 9], [9, -17, 6.5]].forEach(([x, z, h]) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(h * 0.9, h, 6), K.lam(0xd8d6ce)), 30); m.position.set(x, h / 2, z); scene.add(m); const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(h * 0.35, h * 0.38, 6), K.lam(0xfbfaf6)), 30); c.position.set(x, h * 0.81, z); scene.add(c); });
  // 침엽수
  const pine = (x, z, s) => { K.cyl(0.12 * s, 0.15 * s, 1 * s, 0x45443f, x, 0.5 * s, z, scene, 6); [0, 1, 2].forEach(k => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry((1.1 - k * 0.3) * s, 1.3 * s, 8), K.lam(k === 2 ? 0xe8e6e0 : 0x55534e)), 30); m.position.set(x, (1.3 + k * 0.8) * s, z); scene.add(m); }); };
  [[-6, -4, 1.4], [-4.6, -6, 1.1], [5.5, -4.5, 1.5], [7, -7, 1.2], [3.6, -8, 1], [-7.5, -1.5, 1.2]].forEach(a => pine(...a));
  // 눈 둔덕·바위·길 표지 말뚝
  [[-3, -2.5, 1.2], [2.8, -2.8, 0.9]].forEach(([x, z, r]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 6), K.lam(0xf6f5f0)), 30); m.scale.y = 0.35; m.position.set(x, 0, z); scene.add(m); });
  K.box(0.9, 0.6, 0.7, 0x6e6a62, 4.6, 0.3, 1.2, scene); K.box(0.12, 1.4, 0.12, 0x45443f, -5.2, 0.7, 1.4, scene);
  // 말(머리 +x)
  const horse = new THREE.Group(); horse.position.set(-1.6, 0, 0); horse.rotation.y = 0; scene.add(horse);
  const hc = 0x55534e;
  const body = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.5, 4, 10), K.lam(hc)), 30); body.rotation.z = Math.PI / 2; body.position.set(0, 1.75, 0); horse.add(body);
  const legs = []; [[0.7, 0.3], [0.7, -0.3], [-0.75, 0.3], [-0.75, -0.3]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 1.5, z); horse.add(g); K.cyl(0.11, 0.09, 1.5, hc, 0, -0.75, 0, g, 8); K.box(0.2, 0.12, 0.22, 0x2e2e2c, 0.03, -1.48, 0, g); legs.push(g); });
  const neck = new THREE.Group(); neck.position.set(1.0, 2.0, 0); horse.add(neck);
  const nk = K.cyl(0.2, 0.32, 1.2, hc, 0.3, 0.42, 0, neck, 10); nk.rotation.z = -0.75;
  const head = K.box(0.8, 0.34, 0.34, hc, 0.98, 0.72, 0, neck); head.rotation.z = -0.95;
  K.box(0.1, 0.24, 0.08, 0x45443f, 0.72, 1.12, 0.1, neck); K.box(0.1, 0.24, 0.08, 0x45443f, 0.72, 1.12, -0.1, neck);
  K.box(0.9, 0.16, 0.1, 0x2e2e2c, 0.2, 0.6, 0, neck).rotation.z = -0.75; // 갈기
  const tail = new THREE.Group(); tail.position.set(-1.25, 2.0, 0); horse.add(tail); const tl = K.cyl(0.08, 0.15, 1.0, 0x2e2e2c, 0, -0.5, 0, tail, 8);
  // 짐(자루·상자)
  K.box(1.0, 0.6, 1.3, 0xe8e6de, -0.2, 2.5, 0, horse); K.cyl(0.25, 0.25, 0.9, 0x8a867e, -0.2, 3.0, 0, horse, 10).rotation.x = Math.PI / 2;
  // 사내(앞, 오른쪽)
  const P = K.person(scene, { x: 1.9, z: 0.3, rot: -Math.PI / 2, coat: 0x45443f, outfit: 'longcoat', pants: 0x2e2e2c, hair: 'beret', scarf: 0xf2f0ea, beard: 'beard', eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 14021 });
  // 고삐(사내 왼손 → 말 머리): 줄 끝은 매 프레임 갱신
  const rein = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 5), K.lam(0x1e1e1e)); scene.add(rein);
  const grip = new THREE.Object3D(); P.hold('L', grip, { at: [0, -0.1, 0] }); const bit = new THREE.Object3D(); bit.position.set(1.25, 0.4, 0); neck.add(bit);
  const snow = []; for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.04, 5, 4), K.flat(0x8a867e)); scene.add(s); snow.push([s, (i * 0.618) % 1, -7 + (i * 2.71) % 14, -3 + (i * 1.37) % 6]); }
  const a = new THREE.Vector3(), b = new THREE.Vector3();
  cam.position.set(0.6, 2.9, 9.0); cam.lookAt(0.2, 1.8, -0.4);
  return (t, ph) => {
    const st = Math.sin(ph * 2);
    P.pose({ bob: 0.05 * Math.abs(st), lean: 0.15, headPitch: 0.1, headYaw: 0.15 * Math.sin(ph), armL: { fwd: -0.45, out: 0.2, elbow: 0.3 }, armR: { fwd: 0.3 * st, elbow: 0.3 } });
    horse.position.y = 0.04 * Math.abs(st);
    legs.forEach((g, i) => { g.rotation.z = 0.25 * Math.sin(ph * 2 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)); });
    neck.rotation.z = 0.08 * Math.sin(ph * 2); tail.rotation.z = -0.4 + 0.15 * Math.sin(ph * 2 + 1); tail.rotation.x = 0.2 * Math.sin(ph);
    grip.getWorldPosition(a); bit.getWorldPosition(b); rein.position.copy(a).add(b).multiplyScalar(0.5); rein.scale.y = a.distanceTo(b); rein.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    snow.forEach(([s, k, x, z]) => { const f = ((t / 3) + k) % 1; s.position.set(x - f * 2.5 + 0.2 * Math.sin(ph + k * 9), 5.5 - f * 5.5, z); });
  };
}
