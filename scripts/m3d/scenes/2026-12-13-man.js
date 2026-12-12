// 12/13 오늘의 사나이 차범근(3D 삽화, 실제 인물 아님·얼굴 세부·등번호·로고 없음): 축구장. 유니폼 차림 선수(rot π, 정면으로 달려옴)가 공을 몰고, 뒤로 골대·관중석(손 흔드는 관중)·코너 깃발 펄럭임. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf0efe9, fog: [0xecebe5, 30, 95], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#dcdccf', line: '#d2d2c5', tiles: 4, repeat: 4 });
  // 잔디 줄무늬·하프라인
  for (let i = 0; i < 5; i++) K.box(30, 0.01, 1.4, 0xd2d2c5, 0, 0.01, 2 - i * 2.8, scene);
  K.box(0.12, 0.02, 30, 0xfbfaf6, -3.2, 0.02, -4, scene);
  // 골대
  const goal = new THREE.Group(); goal.position.set(1.2, 0, -12); scene.add(goal); [-2.4, 2.4].forEach(x => K.cyl(0.08, 0.08, 2.4, 0xfbfaf6, x, 1.2, 0, goal, 8)); const bar = K.cyl(0.08, 0.08, 4.8, 0xfbfaf6, 0, 2.4, 0, goal, 8); bar.rotation.z = Math.PI / 2; K.box(4.8, 2.4, 0.02, 0xe4e3dc, 0, 1.2, -1, goal);
  // 관중석
  for (let r = 0; r < 4; r++) K.box(26, 0.7, 1.2, r % 2 ? 0xbcb9b1 : 0xc8c5bd, 0, 0.35 + r * 0.7, -17 - r * 1.2, scene);
  const fans = []; for (let i = 0; i < 26; i++) { const r = i % 3, x = -11 + (i * 0.9) % 22; const g = new THREE.Group(); g.position.set(x, 0.75 + r * 0.7, -17 - r * 1.2 + 0.2); scene.add(g); K.box(0.4, 0.6, 0.3, [0x55534e, 0x6e6a62, 0x45443f][i % 3], 0, 0.3, 0, g); const h = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), K.lam(0xdcd6ce)), 20); h.position.y = 0.78; g.add(h); const arm = K.box(0.08, 0.5, 0.08, 0x45443f, 0.25, 0.75, 0, g); fans.push([arm, i]); }
  const flags = []; [[-5, -16.4], [4, -16.6]].forEach(([x, z]) => { K.cyl(0.03, 0.03, 2.2, 0x2e2e2c, x, 2.4, z, scene, 5); const f = new THREE.Group(); f.position.set(x, 3.2, z); scene.add(f); K.box(1.0, 0.55, 0.02, 0x55534e, 0.5, 0, 0, f); flags.push(f); });
  K.cyl(0.03, 0.03, 1.4, 0x2e2e2c, -6.5, 0.7, -6, scene, 5); const cflag = new THREE.Group(); cflag.position.set(-6.5, 1.25, -6); scene.add(cflag); K.box(0.5, 0.35, 0.02, 0x45443f, 0.25, 0, 0, cflag);
  // 선수
  const A = K.athlete(scene, { kind: 'runner', x: 0, z: 0.6, rot: Math.PI, top: 0x6e6a62, bottom: 0x2a2a2a, scale: 1.0 });
  const ball = new THREE.Group(); scene.add(ball); const bm = K.inked(new THREE.Mesh(new THREE.IcosahedronGeometry(0.3, 1), K.lam(0xf6f4ee)), 20); ball.add(bm); [0, 1, 2].forEach(k => { const p = K.box(0.14, 0.14, 0.02, 0x2e2e2c, 0, 0, 0.29, bm); p.parent.remove(p); const g = new THREE.Group(); g.rotation.y = k * 2.1; g.rotation.x = k; g.add(p); bm.add(g); });
  cam.position.set(0.3, 2.9, 11.5); cam.lookAt(0.2, 2.2, -0.5);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    A.pose({ lean: 0.18, bob: 0.06 * Math.abs(s), headPitch: 0.15, armL: { fwd: 0.7 * s, out: 0.15, elbow: 1.2 }, armR: { fwd: -0.7 * s, out: 0.15, elbow: 1.2 }, legL: { fwd: -0.6 * s, knee: 0.5 + 0.4 * Math.max(0, s) }, legR: { fwd: 0.6 * s, knee: 0.5 + 0.4 * Math.max(0, -s) } });
    ball.position.set(0.35, 0.3, 1.8 + 0.25 * Math.abs(Math.sin(ph))); bm.rotation.x = ph * 4;
    fans.forEach(([a, i]) => { a.rotation.z = 0.6 + 0.5 * Math.sin(ph * 2 + i); });
    flags.forEach((f, i) => { f.rotation.y = 0.4 * Math.sin(ph * 3 + i); }); cflag.rotation.y = 0.5 * Math.sin(ph * 3);
  };
}
