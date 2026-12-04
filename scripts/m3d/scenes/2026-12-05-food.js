// 12/5 문학 한술 김장(「농가월령가」): 초가 마당. 큰 나무 함지에 반 가른 절인 배추가 쌓이고, 앞 소반에 김칫소 사발과 배추쌈·수육 접시. 곁에 장독 줄, 감나무 끝 까치밥 감 흔들림, 김 오름, 마른 풀 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1217 });
  K.ground(scene, { color: '#dad6ca', line: '#cec9bd', tiles: 6, repeat: 6 });
  // 초가(뒤)
  K.box(6, 2.6, 3, 0xd6d2c6, -2.5, 1.3, -8, scene); const thatch = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.6, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x9a968c)), 30); thatch.scale.set(1.15, 0.5, 0.75); thatch.position.set(-2.5, 2.6, -8); scene.add(thatch);
  // 장독대
  const jarG = s => new THREE.LatheGeometry([[0, 0], [0.3, 0], [0.5, 0.25], [0.55, 0.6], [0.4, 0.95], [0.3, 1.0], [0, 1.0]].map(([r, h]) => new THREE.Vector2(r * s, h * s)), 18);
  K.box(4.2, 0.3, 1.6, 0xb8b4aa, 3.6, 0.15, -4.6, scene);
  [[2.2, -4.8, 1.1], [3.2, -4.4, 1.3], [4.3, -4.8, 1.0], [5.1, -4.3, 0.8]].forEach(([x, z, s], i) => { const m = K.inked(new THREE.Mesh(jarG(s), K.lam(i % 2 ? 0x55534e : 0x6e6a62)), 30); m.position.set(x, 0.3, z); scene.add(m); K.cyl(0.32 * s, 0.32 * s, 0.08, 0x45443f, x, 0.3 + s, z, scene, 14); });
  // 큰 함지 + 절인 배추
  K.cyl(1.8, 1.4, 0.6, 0x6e6a62, -1.4, 0.3, -2.2, scene, 24);
  for (let i = 0; i < 9; i++) { const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8, 0, Math.PI), K.lam(i % 3 ? 0xd8d4c8 : 0xa8a49a)), 30); c.scale.set(0.7, 1, 1.4); c.rotation.set(-Math.PI / 2, 0, i * 0.7); c.position.set(-1.4 + Math.cos(i * 0.7) * (i < 6 ? 0.9 : 0.3), 0.7 + (i < 6 ? 0 : 0.25), -2.2 + Math.sin(i * 0.7) * (i < 6 ? 0.9 : 0.3)); scene.add(c); }
  // 소반 + 김칫소 사발 + 쌈 + 수육
  K.cyl(0.9, 0.9, 0.08, 0x55534e, 1.4, 0.9, 0.2, scene, 20); [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + 0.4; K.box(0.08, 0.86, 0.08, 0x45443f, 1.4 + Math.cos(a) * 0.6, 0.43, 0.2 + Math.sin(a) * 0.6, scene); });
  K.cyl(0.36, 0.22, 0.24, 0xe8e6e0, 1.1, 1.06, 0.0, scene, 16); const fill = new THREE.Mesh(new THREE.CircleGeometry(0.33, 16), K.flat(0x55534e)); fill.rotation.x = -Math.PI / 2; fill.position.set(1.1, 1.17, 0.0); scene.add(fill);
  K.cyl(0.34, 0.3, 0.05, 0xe8e6e0, 1.75, 0.97, 0.45, scene, 16); for (let i = 0; i < 4; i++) K.box(0.22, 0.08, 0.12, 0x8a867e, 1.62 + i * 0.09, 1.04, 0.45, scene);
  const wrap = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.4, 10), K.lam(0xc8c4b8)), 20); wrap.rotation.z = Math.PI / 2; wrap.position.set(1.55, 1.02, -0.15); scene.add(wrap);
  // 김
  const steam = []; for (let i = 0; i < 4; i++) { const p = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), K.lam(0xf8f6f2)), 60); scene.add(p); steam.push({ p, k: i / 4 }); }
  // 감나무 + 감
  K.cyl(0.25, 0.35, 4.2, 0x45443f, 5.6, 2.1, -2.2, scene, 8); K.line([[5.6, 3.8, -2.2], [4.2, 4.8, -2.0]], scene); K.line([[5.6, 3.6, -2.2], [6.8, 4.6, -2.4]], scene);
  const kaki = []; [[4.3, 4.7], [6.7, 4.5]].forEach(([x, y]) => { const g = new THREE.Group(); g.position.set(x, y, -2.1); scene.add(g); K.line([[0, 0, 0], [0, -0.3, 0]], g); const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), K.lam(0x6e6a62)), 30); m.scale.y = 0.8; m.position.y = -0.45; g.add(m); kaki.push(g); });
  const grass = []; for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.position.set(-4.5 + i * 1.1, 0, 1.6 + (i % 3) * 0.3); scene.add(g); K.line([[0, 0, 0], [0.1, 0.7, 0]], g); K.line([[0, 0, 0], [-0.15, 0.55, 0]], g); grass.push(g); }
  cam.position.set(0.8, 2.9, 4.4); cam.lookAt(0.5, 1.1, -1.8);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(1.1 + 0.12 * Math.sin(p * 6), 1.25 + p * 1.4, 0.0); o.p.scale.setScalar(0.6 + p * 1.4); });
    kaki.forEach((g, i) => { g.rotation.z = 0.25 * Math.sin(ph + i * 1.5); });
    grass.forEach((g, i) => { g.rotation.z = 0.2 * Math.sin(ph + i * 0.7); });
  };
}
