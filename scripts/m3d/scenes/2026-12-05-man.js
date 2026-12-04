// 12/5 오늘의 사나이 리 마빈(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 옛 할리우드 촬영장. 철모·군복의 건장한 사내(soldier 몸, rot π 카메라 쪽)가 모래 자루 앞에 우뚝 서 있고, 앞쪽 양옆에 삼각대 카메라·접이식 감독 의자, 뒤로 야자수 세트. 매달린 조명 흔들림·깜박임, 야자 잎 흔들림. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xe6e4de, fog: [0xe2e0da, 30, 100], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), K.flat(0xdcd9d0)); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  // 세트 모래밭 + 모래 자루 벽
  const sand = new THREE.Mesh(new THREE.CircleGeometry(7, 32), K.flat(0xe8e4d8)); sand.rotation.x = -Math.PI / 2; sand.position.set(0, 0.01, -3); scene.add(sand);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6 - r; i++) { const b = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.7, 3, 8), K.lam(r % 2 ? 0x9a968c : 0x8a867e)), 30); b.rotation.z = Math.PI / 2; b.position.set(-2.6 + i * 1.05 + r * 0.52, 0.32 + r * 0.6, -4.2); scene.add(b); }
  // 야자수 세트 둘
  const fronds = []; [[-4.8, -6], [5.2, -6.5]].forEach(([x, z], k) => { const tr = K.cyl(0.25, 0.35, 6, 0x6e6a62, x, 3, z, scene, 8); tr.rotation.z = k ? -0.08 : 0.08; const g = new THREE.Group(); g.position.set(x + (k ? -0.4 : 0.4), 6.1, z); scene.add(g); for (let i = 0; i < 6; i++) { const f = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.35, 2.6, 4), K.lam(0x55534e)), 20); f.rotation.z = Math.PI / 2 + 0.5; f.position.set(1.1, -0.4, 0); const p = new THREE.Group(); p.rotation.y = i * Math.PI / 3; p.add(f); g.add(p); } fronds.push(g); });
  // 뒤 배경 막(밝은 천)
  const back = new THREE.Mesh(new THREE.PlaneGeometry(40, 20), K.flat(0xeceae4)); back.position.set(0, 9, -12); scene.add(back);
  // 삼각대 카메라(앞 왼쪽)
  const cg = new THREE.Group(); cg.position.set(-3.4, 0, 2.6); cg.rotation.y = 0.5; scene.add(cg);
  [[0.6, 0], [-0.3, 0.5], [-0.3, -0.5]].forEach(([dx, dz]) => K.line([[0, 2.6, 0], [dx, 0, dz]], cg)); K.box(0.9, 0.8, 1.3, 0x2a2a28, 0, 3.0, 0, cg); const reel1 = K.cyl(0.45, 0.45, 0.15, 0x45443f, 0, 3.7, 0.35, cg, 16); reel1.rotation.z = Math.PI / 2; const reel2 = K.cyl(0.45, 0.45, 0.15, 0x45443f, 0, 3.7, -0.35, cg, 16); reel2.rotation.z = Math.PI / 2; K.cyl(0.18, 0.22, 0.6, 0x1e1e1e, 0, 3.0, -0.9, cg, 12).rotation.x = Math.PI / 2;
  // 접이식 감독 의자(앞 오른쪽)
  const ch = new THREE.Group(); ch.position.set(3.4, 0, 2.4); ch.rotation.y = -0.5; scene.add(ch);
  K.line([[-0.5, 0, -0.4], [0.5, 1.2, 0.4]], ch); K.line([[0.5, 0, -0.4], [-0.5, 1.2, 0.4]], ch); K.line([[-0.5, 0, 0.4], [0.5, 1.2, -0.4]], ch); K.line([[0.5, 0, 0.4], [-0.5, 1.2, -0.4]], ch);
  K.box(1.1, 0.06, 0.9, 0x45443f, 0, 1.2, 0, ch); K.box(1.1, 0.6, 0.06, 0x45443f, 0, 1.9, 0.45, ch);
  // 매달린 조명 셋
  const lamps = []; [-3, 0, 3].forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 11.5, -2.5); scene.add(g); K.cyl(0.02, 0.02, 2.4, 0x1e1e1e, 0, -1.2, 0, g, 4); K.cyl(0.3, 0.75, 0.6, 0x2a2a28, 0, -2.7, 0, g, 14); const b = new THREE.Mesh(new THREE.CircleGeometry(0.6, 16), K.flat(0xffffff)); b.rotation.x = Math.PI / 2; b.position.y = -3.02; g.add(b); lamps.push({ g, b, k: i }); });
  // 사나이
  const A = K.athlete(scene, { x: 0, z: -1.6, rot: Math.PI, kind: 'soldier', scale: 1.1 });
  cam.position.set(0, 4.0, 13.5); cam.lookAt(0, 3.0, -1.5);
  return (t, ph) => {
    const s = Math.sin(ph), w = K.win(ph, 0.3, 0.75, 0.12);
    A.pose({ headPitch: -0.05, headYaw: 0.2 * s, torsoYaw: 0.08 * s, armL: { fwd: 0.1, out: 0.15 }, armR: { fwd: 0.4 + 0.9 * w, out: 0.1, elbow: 1.6 * w }, legL: { side: -0.1 }, legR: { side: 0.1 } });
    lamps.forEach(o => { o.g.rotation.z = 0.05 * Math.sin(ph * 2 + o.k); o.b.material.color.setScalar(0.82 + 0.18 * (0.5 + 0.5 * Math.sin(ph * 8 + o.k * 2))); });
    fronds.forEach((g, i) => { g.rotation.z = 0.08 * Math.sin(ph + i); });
    reel1.rotation.x = ph * 2; reel2.rotation.x = ph * 2;
  };
}
