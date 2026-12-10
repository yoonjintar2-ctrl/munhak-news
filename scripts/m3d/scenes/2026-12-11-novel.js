// 12/11 오늘의 소설 구절 『댈러웨이 부인』: 1923년 6월 아침 런던 꽃가게 앞. 모자(beret)·긴 외투·펜슬 치마의 클러리사(rot π+0.7 → 오른쪽 앞, 꽃집 주인 쪽)가 꽃다발을 받아 들며 미소, 앞치마 꽃집 주인(rot π-0.7 → 왼쪽 앞)이 건넨다. 가게 차양·양동이 꽃들(흔들림)·먼 시계탑·지나가는 2층 버스(왼→오른, +x). 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1421 });
  K.ground(scene, { color: '#dedad0', line: '#d0ccc2', tiles: 8, repeat: 8 });
  // 가게 정면·창·차양
  K.box(7, 3.6, 0.3, 0xd8d6ce, -0.5, 1.8, -3.2, scene);
  const bd = K.bird(scene, { cx: 0, cy: 6, cz: -8, rx: 5, rz: 2, s: 1 });
  const lamp = new THREE.Group(); lamp.position.set(-4.6, 0, -0.4); scene.add(lamp); K.cyl(0.07, 0.1, 3.6, 0x2e2e2c, 0, 1.8, 0, lamp, 8); K.box(0.4, 0.5, 0.4, 0x45443f, 0, 3.8, 0, lamp);
  [[-2.0, 1.2], [2.4, 1.6], [-0.2, 2.6]].forEach(([x, z]) => { const pv = K.box(1.0, 0.02, 1.0, 0xc8c6be, x, 0.02, z, scene); });
  K.box(2.6, 2.0, 0.08, 0xf6f4ee, -2.2, 1.7, -3.0, scene); K.box(2.6, 2.0, 0.08, 0xf6f4ee, 1.4, 1.7, -3.0, scene);
  K.box(1.0, 2.4, 0.1, 0x45443f, -0.4, 1.2, -3.0, scene);
  const awn = K.box(7.2, 0.12, 1.4, 0x6e6a62, -0.5, 3.2, -2.5, scene); awn.rotation.x = 0.35;
  for (let i = 0; i < 7; i++) K.box(0.5, 0.13, 1.42, 0xeeece6, -3.6 + i * 1.03, 3.21, -2.5, scene).rotation.x = 0.35;
  // 시계탑
  K.box(1.4, 9, 1.4, 0xb0aea6, 9.5, 4.5, -20, scene); const cf = K.cyl(0.5, 0.5, 0.1, 0xf6f4ee, 9.5, 7.6, -19.25, scene, 20); cf.rotation.x = Math.PI / 2;
  // 버스(진행 +x, 앞이 +x)
  const bus = new THREE.Group(); scene.add(bus); K.box(4.2, 2.6, 1.6, 0x55534e, 0, 1.5, 0, bus); for (let i = 0; i < 4; i++) { K.box(0.7, 0.5, 0.02, 0xeeece6, -1.4 + i * 0.95, 2.3, 0.81, bus); K.box(0.7, 0.5, 0.02, 0xeeece6, -1.4 + i * 0.95, 1.3, 0.81, bus); } K.box(0.1, 1.0, 1.4, 0xeeece6, 2.1, 1.3, 0, bus);
  [-1.3, 1.3].forEach(x => { const w = K.cyl(0.4, 0.4, 0.3, 0x1e1e1e, x, 0.4, 0.8, bus, 14); w.rotation.x = Math.PI / 2; });
  // 꽃 양동이
  const fl = []; [[-3.6, -2.0], [-2.8, -1.7], [2.2, -2.0], [3.0, -1.6], [3.8, -2.1]].forEach(([x, z], i) => { K.cyl(0.35, 0.28, 0.6, 0x8a867e, x, 0.3, z, scene, 12); const g = new THREE.Group(); g.position.set(x, 0.6, z); scene.add(g); for (let k = 0; k < 7; k++) { K.cyl(0.015, 0.015, 0.8, 0x45443f, Math.cos(k) * 0.15, 0.4, Math.sin(k) * 0.15, g, 4); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), K.lam([0xf6f4ee, 0x9a968c, 0x6e6a62][(i + k) % 3])), 30); b.position.set(Math.cos(k) * 0.18, 0.85 + (k % 3) * 0.08, Math.sin(k) * 0.18); g.add(b); } fl.push(g); });
  // 인물
  const C = K.person(scene, { x: -0.9, z: -0.6, rot: Math.PI + 0.7, coat: 0x6e6a62, outfit: 'longcoat', skirt: 'pencil', skirtC: 0x45443f, hair: 'beret', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 14211 });
  const S = K.person(scene, { x: 0.9, z: -1.0, rot: Math.PI - 0.7, coat: 0x9a968c, outfit: 'apron', pants: 0x45443f, hair: 'cap', eyes: 'oval', brows: 'flat', mouth: 'smile', beard: 'mustache', seed: 14212 });
  const bq = new THREE.Group(); for (let k = 0; k < 6; k++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), K.lam(k % 2 ? 0xf6f4ee : 0x8a867e)), 25); b.position.set(Math.cos(k) * 0.12, -0.35 - (k % 2) * 0.06, Math.sin(k) * 0.12); bq.add(b); } K.cyl(0.05, 0.03, 0.35, 0x45443f, 0, -0.12, 0, bq, 6);
  C.hold('R', bq, { at: [0, 0, 0], rot: [Math.PI, 0, 0] });
  cam.position.set(0.0, 2.2, 5.8); cam.lookAt(0, 1.9, -1.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    C.pose({ headTilt: 0.08 * Math.sin(ph), headPitch: -0.05, armR: { fwd: 1.0 + 0.15 * Math.sin(ph), out: 0.1, elbow: 1.0 }, armL: { fwd: 0.3, elbow: 0.6 } });
    S.pose({ headYaw: 0.1 * Math.sin(ph), lean: 0.08, armR: { fwd: 1.1 + 0.2 * Math.sin(ph), out: 0.15, elbow: 0.7 }, armL: { fwd: 0.4, elbow: 1.2 } });
    bus.position.set(-16 + 32 * u, 0, -9.5); bd.update(ph); lamp.rotation.z = 0;
    fl.forEach((g, i) => { g.rotation.z = 0.06 * Math.sin(ph * 2 + i); });
  };
}
