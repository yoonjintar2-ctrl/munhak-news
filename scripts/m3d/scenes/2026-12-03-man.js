// 12/3 오늘의 사나이 고상돈(3D 삽화, 실제 인물 아님): 눈 덮인 높은 산 정상 능선. 두꺼운 방한복·털모자·배낭의 등반가(rot π, 카메라 쪽)가 오른팔로 얼음도끼를 번쩍 들고 선다. 꽂아 둔 깃대 깃발(무늬 없음)·줄에 매단 천 조각 펄럭임·아래 구름바다 흐름·날리는 눈. 세로 720×860, 얼굴 세부 없음
export const secs = 3;
export const opts = { bg: 0xe6e6e2, fog: [0xe2e2de, 30, 110], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  // 정상 봉우리(눈) + 능선
  const peak = K.inked(new THREE.Mesh(new THREE.ConeGeometry(7, 5, 7), K.lam(0xf4f4f0)), 30); peak.position.set(0, -2.5, -1); scene.add(peak);
  const ridge = K.inked(new THREE.Mesh(new THREE.ConeGeometry(5, 4, 6), K.lam(0xeaeae6)), 30); ridge.position.set(-6, -3.5, -5); scene.add(ridge);
  const r2 = K.inked(new THREE.Mesh(new THREE.ConeGeometry(6, 5, 6), K.lam(0xdcdcd8)), 30); r2.position.set(8, -4.5, -10); scene.add(r2);
  // 바위 몇 개
  [[-1.8, -0.3, 0.6], [2.0, -0.4, 0.2], [1.2, -0.2, -1.6]].forEach(([x, y, z], i) => { const r = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.45 + i * 0.1), K.lam(0x55534e)), 30); r.position.set(x, y, z); scene.add(r); });
  // 먼 봉우리들
  for (let i = 0; i < 5; i++) { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(5 + i, 7 + (i % 2) * 3, 5), K.lam(0xd0d0cc)), 30); m.position.set(-20 + i * 10, -6, -34 - (i % 2) * 6); scene.add(m); }
  // 구름바다(흐름)
  const clouds = []; for (let i = 0; i < 9; i++) { const c = new THREE.Mesh(new THREE.SphereGeometry(2.4, 10, 8), K.lam(0xfafaf8)); c.scale.set(1.8, 0.45, 1); scene.add(c); clouds.push({ c, x: -24 + i * 6, z: -14 - (i % 3) * 5, y: -3.2 - (i % 2) * 0.6 }); }
  // 깃대 + 깃발 + 천 줄
  K.cyl(0.04, 0.04, 3.2, 0x2a2a28, 1.4, 1.4, -0.6, scene, 6);
  const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9, 10, 1), K.lam(0x55534e, { side: THREE.DoubleSide })); flag.position.set(2.1, 2.55, -0.6); scene.add(flag); const fp = flag.geometry.attributes.position, fx = []; for (let i = 0; i < fp.count; i++) fx.push(fp.getX(i));
  K.line([[1.4, 2.6, -0.6], [-2.6, 0.2, -1.2]], scene);
  const cloths = []; for (let i = 0; i < 6; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.42), K.lam(i % 2 ? 0x8a8782 : 0xf0eee8, { side: THREE.DoubleSide })); const g = new THREE.Group(); const k = (i + 1) / 7; g.position.set(1.4 - 4.0 * k, 2.6 - 2.4 * k - 0.05, -0.6 - 0.6 * k); p.position.y = -0.22; g.add(p); scene.add(g); cloths.push(g); }
  // 등반가
  const C = K.person(scene, { x: -0.2, z: 0.4, rot: Math.PI - 0.15, coat: 0x45443f, outfit: 'longcoat', hair: 'beret', pants: 0x2a2a28, backpack: true, scarf: 0xe8e6e0, glasses: true, eyes: 'smile', brows: 'up', mouth: 'open', seed: 12041 });
  const axe = new THREE.Group(); K.cyl(0.04, 0.04, 1.4, 0x2a2a28, 0, -0.6, 0, axe, 6); const hd = K.box(0.6, 0.08, 0.1, 0x8a8782, 0, -1.3, 0, axe); hd.rotation.z = 0.1;
  C.hold('R', axe, { at: [0, -0.1, 0], rot: [Math.PI, 0, 0] });
  const flakes = []; for (let i = 0; i < 20; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), K.flat(0xffffff)); scene.add(f); flakes.push({ f, k: (i * 0.137) % 1, y: -0.5 + (i * 0.41) % 6, z: -2 + (i % 5) }); }
  cam.position.set(0.6, 2.8, 11.5); cam.lookAt(0.2, 1.8, 0);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), g = K.win(ph, 0.1, 0.9, 0.15);
    C.pose({ headPitch: -0.15, headYaw: 0.05 * s, armR: { fwd: 2.0 + 0.5 * g, elbow: 0.25, out: 0.35 }, armL: { fwd: 0.5 + 0.2 * g, elbow: 0.8, out: 0.15 }, bob: 0.03 * s });
    for (let i = 0; i < fp.count; i++) { const x = fx[i]; fp.setZ(i, 0.18 * (x + 0.7) * Math.sin(ph * 3 - x * 4)); } fp.needsUpdate = true;
    cloths.forEach((c, i) => { c.rotation.x = 0.5 * Math.sin(ph * 3 + i); c.rotation.y = 0.3 * Math.sin(ph * 2 + i * 0.7); });
    clouds.forEach(o => { o.c.position.set(o.x + 2 * Math.sin(ph + o.x), o.y, o.z); });
    flakes.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(-5 + p * 10, o.y - p * 0.8, o.z); });
  };
}
