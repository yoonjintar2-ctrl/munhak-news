// 12/3 오늘의 소설 구절 콘래드 『어둠의 심연』: 해 질 녘 안개 낀 열대 강. 낡은 외륜 증기선(정박, 진행 없음)이 화면 가로로 떠 있고, 선장 모자 쓴 선원 말로(rot π/2 → -x, 왼쪽 밀림 쪽을 봄)가 난간을 잡고 서 있다. 굴뚝 연기 피어오름·외륜 천천히 돎·물결선·야자수 잎 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdedcd6, fog: [0xd8d6d0, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  // 강물
  const water = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), K.lam(0xc4c2bc)); water.rotation.x = -Math.PI / 2; scene.add(water);
  const rip = []; for (let i = 0; i < 14; i++) { const l = K.line([[0, 0.03, 0], [1.6, 0.03, 0]], scene); l.position.set(-14 + (i * 2.3) % 28, 0, 3 - (i * 1.7) % 12); rip.push({ l, x: l.position.x, k: i }); }
  // 강 건너 밀림(야자수·덤불)
  const palms = [];
  for (let i = 0; i < 11; i++) {
    const x = -20 + i * 4 + (i % 3), z = -14 - (i % 2) * 3, h = 4 + (i % 3) * 1.2;
    const tr = K.cyl(0.15, 0.25, h, 0x45443f, x, h / 2, z, scene, 6); tr.rotation.z = (i % 2 ? 0.12 : -0.1);
    const top = new THREE.Group(); top.position.set(x + (i % 2 ? -0.5 : 0.4), h, z); scene.add(top);
    for (let j = 0; j < 7; j++) { const arm = new THREE.Group(); arm.rotation.y = j * 0.9; top.add(arm); const lf = K.box(2.2, 0.08, 0.5, 0x55534e, 1.0, -0.35, 0, arm); lf.rotation.z = -0.45; }
    palms.push(top);
  }
  for (let i = 0; i < 9; i++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(2.2, 10, 8), K.lam(0x6e6c66)), 70); b.scale.set(1.4, 0.7, 1); b.position.set(-22 + i * 5.5, 0.8, -12); scene.add(b); }
  // 증기선: 선체·갑판·선실·굴뚝·지붕·외륜
  const ship = new THREE.Group(); ship.position.set(0, 0, -2); scene.add(ship);
  K.box(10, 1.2, 3.2, 0x55534e, 0, 0.5, 0, ship); const bow = K.cyl(0.01, 1.6, 2.2, 0x55534e, 5.9, 0.5, 0, ship, 3); bow.rotation.z = -Math.PI / 2; bow.scale.z = 1.0;
  K.box(10, 0.12, 3.2, 0x8a8782, 0, 1.15, 0, ship);
  K.box(3.2, 2.0, 2.4, 0xd8d6d0, -2.2, 2.2, 0, ship); [-3.2, -2.2, -1.2].forEach(x => K.box(0.5, 0.5, 0.05, 0x2a2a28, x, 2.5, 1.22, ship));
  K.box(9.6, 0.12, 3.4, 0x45443f, -0.2, 4.0, 0, ship); [[-4.6, 1.5], [4.2, 1.5], [-4.6, -1.5], [4.2, -1.5]].forEach(([x, z]) => K.cyl(0.07, 0.07, 2.8, 0x2a2a28, x, 2.6, z, ship, 6));
  K.cyl(0.35, 0.4, 3.2, 0x2a2a28, 1.2, 5.4, 0, ship, 12);
  for (let i = 0; i < 9; i++) K.box(0.06, 0.8, 0.06, 0x2a2a28, 0.8 + i * 0.45, 1.6, 1.55, ship); K.box(4.0, 0.08, 0.08, 0x2a2a28, 2.6, 2.0, 1.55, ship);
  const wheel = new THREE.Group(); wheel.position.set(-5.4, 1.0, 0); ship.add(wheel);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.08, 6, 20), K.lam(0x2a2a28)); rim.rotation.y = Math.PI / 2; wheel.add(rim);
  for (let i = 0; i < 6; i++) { const p = K.box(0.1, 2.8, 2.4, 0x45443f, 0, 0, 0, wheel); p.rotation.x = i * Math.PI / 6; }
  // 연기
  const puffs = []; for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), new THREE.MeshLambertMaterial({ color: 0x8a8782, transparent: true, opacity: 0.8 })); scene.add(p); puffs.push({ p, k: i / 6 }); }
  // 말로
  const M = K.person(scene, { x: 2.4, z: -1.4, rot: Math.PI / 2 - 0.5, coat: 0xd2cec6, outfit: 'longcoat', hair: 'cap', beard: 'beard', hairC: 0x2a2a28, eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 12032 });
  M.root.position.y = 1.2;
  cam.position.set(4.0, 3.4, 7.6); cam.lookAt(0.8, 2.9, -2.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2);
    M.pose({ lean: 0.08, headYaw: 0.25 + 0.2 * K.win(ph, 0.3, 0.8, 0.12), headPitch: 0.05, armL: { fwd: 1.0, elbow: 0.6, out: -0.1 }, armR: { fwd: 0.2 + 0.9 * K.win(ph, 0.4, 0.75, 0.1), elbow: 0.9, out: 0.1 } });
    wheel.rotation.x = -ph;
    puffs.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(1.2 - p * 2.5, 7.2 + p * 3.5, -2 - p * 0.5); o.p.scale.setScalar(0.6 + p * 1.6); o.p.material.opacity = 0.75 * (1 - p); });
    rip.forEach(o => { o.l.position.x = o.x + 0.6 * Math.sin(ph + o.k); });
    palms.forEach((g, i) => { g.rotation.z = 0.06 * Math.sin(ph * 2 + i); });
    ship.position.y = 0.06 * s; ship.rotation.z = 0.01 * Math.sin(ph * 2 + 1);
  };
}
