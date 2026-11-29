// 11/30 오늘의 사나이 모하메드 알리 라시완(3D 삽화, 실제 인물 아님): 1984년 실내 유도 경기장 매트. 흰 도복·검은 띠의 거구 선수가 카메라 쪽(rot ≈ π)을 보고 두 팔을 벌려 맞잡기를 청하며 가볍게 스텝, 등 돌린 상대 선수(진한 도복)는 오른다리를 살짝 들고 선다. 심판(양복)·관중 박수·천장 조명·깃발 흔들림. 세로 720×860, 얼굴 세부 없음
export const secs = 3;
export const opts = { bg: 0xe4e2dc, fog: [0xe0ded8, 30, 90], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.box(60, 0.2, 40, 0xc8c4bb, 0, -0.1, 0, scene);
  K.box(10, 0.3, 10, 0xd8d4cc, 0, 0.15, 0, scene); K.box(6.4, 0.32, 6.4, 0xeeece6, 0, 0.16, 0, scene); // 매트 안쪽 경기장
  const crowd = []; for (let r = 0; r < 4; r++) { K.box(40, 1.0, 1.6, 0xb0aca4, 0, 0.5 + r * 1.1, -8 - r * 1.8, scene);
    for (let i = 0; i < 20; i++) { const g = new THREE.Group(); g.position.set(-15 + i * 1.6 + (r % 2) * 0.8, 1.0 + r * 1.1, -8 - r * 1.8); scene.add(g); const c = [0x6e6c66, 0x55534e, 0x8a8782][(i + r) % 3];
      const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.4, 0.45, 4, 8), K.lam(c)); b.position.y = 0.45; g.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), K.lam(0xdcd6ce)); h.position.y = 1.25; g.add(h);
      if ((i + r) % 3 === 0) { const hs = [-1, 1].map(sx => { const a = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 4), K.lam(0xdcd6ce)); a.position.set(0.18 * sx, 0.9, 0.35); g.add(a); return a; }); crowd.push({ hs, k: i * 0.9 + r }); } } }
  const lamps = []; [-3, 0, 3].forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 9, -1); scene.add(g); K.cyl(0.02, 0.02, 1.6, 0x2a2a28, 0, -0.8, 0, g, 4); K.cyl(0.2, 0.7, 0.5, 0x2a2a28, 0, -1.8, 0, g, 12); const b = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); b.position.y = -2.05; g.add(b); lamps.push({ g, k: i }); });
  const flags = []; [-5, -2.5, 2.5, 5].forEach((x, i) => { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0, 4, 2), new THREE.MeshLambertMaterial({ color: [0xeeece6, 0x55534e, 0xb0aca4, 0x3a3936][i], side: THREE.DoubleSide })); f.position.set(x, 8.2, -14); scene.add(f); flags.push({ f, k: i }); });
  // 심판석 탁자
  K.box(3.0, 0.9, 0.8, 0x6e6c66, -5.5, 0.45, -4.5, scene); K.box(0.6, 0.4, 0.4, 0xfbfaf6, -5.8, 1.1, -4.5, scene);
  const A = K.athlete(scene, { x: 0.9, z: 0.2, rot: Math.PI + 0.35, kind: 'judoka', gear: 0x1e1e1e, scale: 1.1 });
  A.root.position.y = 0.32;
  const O = K.athlete(scene, { x: -2.4, z: 1.6, rot: -0.9, kind: 'judoka', top: 0x55534e, bottom: 0x55534e, gear: 0x1e1e1e, scale: 1.05 });
  O.root.position.y = 0.32;
  const R = K.person(scene, { x: 2.6, z: -1.8, rot: Math.PI + 0.5, coat: 0x3a3936, outfit: 'suit', hair: 'short', eyes: 'dot', brows: 'stern', mouth: 'line', seed: 3011, scale: 0.9 });
  cam.position.set(0.4, 4.0, 12.0); cam.lookAt(0.2, 3.0, 0);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    A.pose({ lean: 0.12, torsoYaw: 0.08 * s, armL: { fwd: 1.1, elbow: 0.6, out: 0.5 + 0.1 * s }, armR: { fwd: 1.1, elbow: 0.6, out: 0.5 + 0.1 * s }, legL: { fwd: 0.2, knee: 0.3 }, legR: { fwd: -0.2, knee: 0.3 }, bob: 0.05 * Math.abs(Math.sin(ph * 2)) });
    A.root.position.y = 0.32; A.root.position.x = 0.9 + 0.12 * s;
    O.pose({ lean: 0.1, armL: { fwd: 1.0, elbow: 0.7, out: 0.4 }, armR: { fwd: 1.0, elbow: 0.7, out: 0.4 }, legL: { fwd: 0.1, knee: 0.2 }, legR: { fwd: 0.35, knee: 0.6 } });
    O.root.position.y = 0.32;
    R.pose({ headYaw: -0.4, armR: { fwd: 1.0, elbow: 0.4, out: 0.4 }, armL: { fwd: 0.2, elbow: 0.3 } });
    crowd.forEach(o => { const c = Math.max(0, Math.sin(ph * 6 + o.k)); o.hs[0].position.x = -0.18 + 0.1 * c; o.hs[1].position.x = 0.18 - 0.1 * c; });
    lamps.forEach(o => { o.g.rotation.z = 0.03 * Math.sin(ph + o.k); });
    flags.forEach(o => { o.f.rotation.y = 0.2 * Math.sin(ph * 2 + o.k); });
  };
}
