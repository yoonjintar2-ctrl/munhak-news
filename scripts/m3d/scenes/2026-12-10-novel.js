// 12/10 오늘의 소설 「킬리만자로의 눈」: 아프리카 초원 사냥 캠프. 천막 앞 간이침대에 앉은 사내(앉음, rot π+0.5 → 오른쪽 앞, 먼 눈 봉우리 쪽으로 고개), 곁에 의자에 앉은 여인이 책을 든다(rot π-0.6). 먼 설산(흰 머리), 아카시아 나무, 맴도는 큰 새 둘. 천막 자락·풀 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee6, fog: [0xecebe2, 30, 110] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1311, near: false });
  K.ground(scene, { color: '#e2ddcc', line: '#d8d3c2', tiles: 6, repeat: 6 });
  // 설산
  const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(26, 16, 7), K.lam(0x9a968c)), 20); m.position.set(14, 8, -60); scene.add(m);
  const cap = K.inked(new THREE.Mesh(new THREE.ConeGeometry(9.8, 6, 7), K.lam(0xfbfaf6)), 20); cap.position.set(14, 13.1, -59.6); scene.add(cap);
  // 아카시아
  const trees = []; [[-7, -9], [6, -12], [-12, -18]].forEach(([x, z], i) => { K.cyl(0.18, 0.25, 3, 0x45443f, x, 1.5, z, scene, 7); const c = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.4, 0.7, 12), K.lam(0x55534e)), 30); c.position.set(x, 3.3, z); scene.add(c); trees.push(c); });
  // 천막
  const tent = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.6, 3, 4), K.lam(0xd8d6ce)), 30); tent.rotation.y = Math.PI / 4; tent.position.set(-4.4, 1.5, -3.8); scene.add(tent);
  const flap = K.box(1.0, 1.8, 0.04, 0x6e6a62, -3.6, 0.9, -2.35, scene);
  // 간이침대·의자·탁자·물병
  K.box(2.4, 0.12, 0.9, 0x8a867e, -0.6, 0.55, -0.6, scene); [[-1.7, -0.95], [0.5, -0.95], [-1.7, -0.25], [0.5, -0.25]].forEach(([x, z]) => K.box(0.06, 0.55, 0.06, 0x45443f, x, 0.27, z, scene));
  K.box(0.7, 0.08, 0.6, 0x6e6a62, 1.9, 0.5, -0.4, scene); K.box(0.06, 0.5, 0.6, 0x45443f, 1.9, 0.25, -0.4, scene);
  K.box(0.6, 0.06, 0.6, 0x8a867e, 0.8, 0.7, 0.6, scene); K.cyl(0.03, 0.03, 0.7, 0x45443f, 0.8, 0.35, 0.6, scene, 6); K.cyl(0.08, 0.1, 0.3, 0x45443f, 0.8, 0.88, 0.6, scene, 10);
  // 사람
  const H = K.person(scene, { x: -0.9, z: -0.6, rot: Math.PI + 0.5, coat: 0xeeece6, outfit: 'vest', sleeve: 0xeeece6, pants: 0x55534e, hair: 'short', beard: 'mustache', eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 12202 });
  const W = K.person(scene, { x: 1.9, z: -0.4, rot: Math.PI - 0.6, coat: 0x6e6a62, outfit: 'sweater', skirt: 'pencil', skirtC: 0x45443f, hair: 'bob', eyes: 'oval', brows: 'up', mouth: 'small', seed: 12203 });
  const book = K.box(0.4, 0.04, 0.3, 0xf2f0ea, 0, 0, 0); W.hold('R', book, { at: [0, -0.12, -0.15] });
  const b1 = K.bird(scene, { cx: 6, cy: 7, cz: -20, rx: 6, rz: 3, s: 2 }), b2 = K.bird(scene, { cx: 3, cy: 8, cz: -24, rx: 5, rz: 3, s: 1.8 });
  const grass = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(); g.position.set(-5 + i * 0.9, 0, 1.8 - (i % 3) * 0.6); scene.add(g); K.box(0.04, 0.5, 0.04, 0x6e6a62, 0, 0.25, 0, g); grass.push(g); }
  cam.position.set(0.6, 2.6, 8.8); cam.lookAt(0.6, 1.8, -2.0);
  return (t, ph) => {
    H.pose({ bob: -0.85, headYaw: -0.5, headPitch: -0.1, armL: { fwd: 0.6, elbow: 0.8 }, armR: { fwd: 0.6, elbow: 0.8 } });
    W.pose({ bob: -0.95, headYaw: 0.3 + 0.25 * Math.sin(ph), headPitch: 0.2, armR: { fwd: 1.0, elbow: 1.3 }, armL: { fwd: 0.9, elbow: 1.2 } });
    b1.update(ph); b2.update(ph, Math.PI);
    flap.rotation.y = 0.15 * Math.sin(ph * 2);
    grass.forEach((g, i) => { g.rotation.z = 0.1 * Math.sin(ph * 2 + i); });
  };
}
