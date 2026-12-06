// 12/7 문학 한술 보리밥(정약용 「타맥행」): 초여름 농가 마당의 낮은 소반. 수북이 담은 보리밥 놋사발·막걸리 사발·풋고추·된장 종지·수저. 뒤로 보릿단과 벽에 기댄 도리깨, 흙벽 초가. 밥 김 오름·보리 이삭 흔들림·도리깨 끝 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1280 });
  K.ground(scene, { color: '#dcd8ca', line: '#d0ccbe', tiles: 6, repeat: 6 });
  // 초가 흙벽
  K.box(9, 3, 0.4, 0xc8c6be, 0, 1.5, -4.5, scene); const roof = K.box(10, 0.7, 2, 0x8a867e, 0, 3.2, -4.2, scene); roof.rotation.x = 0.25;
  K.box(1.2, 2, 0.1, 0x45443f, 2.8, 1, -4.25, scene);
  // 보릿단
  const sheaves = []; [-3.6, -2.7, -1.8].forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 0, -3.4); scene.add(g); K.cyl(0.25, 0.4, 1.6, 0xb0aea6, 0, 0.8, 0, g, 10); K.cyl(0.42, 0.42, 0.12, 0x45443f, 0, 0.8, 0, g, 10); const top = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.7, 10), K.lam(0x9a968c)), 30); top.position.y = 1.9; top.rotation.x = Math.PI; g.add(top); sheaves.push(top); });
  // 도리깨(벽에 기댐)
  const handle = K.cyl(0.05, 0.05, 2.6, 0x45443f, 1.4, 1.3, -4.0, scene, 6); handle.rotation.z = 0.25;
  const swing = new THREE.Group(); swing.position.set(1.07, 2.55, -4.0); scene.add(swing); [-0.1, 0, 0.1].forEach(dx => K.cyl(0.03, 0.03, 0.9, 0x55534e, dx, -0.45, 0, swing, 5));
  // 소반
  K.cyl(1.5, 1.5, 0.12, 0x6e6a62, 0, 0.75, 0, scene, 24); [0, 1, 2, 3].forEach(i => K.box(0.1, 0.7, 0.1, 0x45443f, Math.cos(i * 1.57 + 0.78) * 1.1, 0.35, Math.sin(i * 1.57 + 0.78) * 1.1, scene));
  // 보리밥 사발(수북)
  K.cyl(0.55, 0.38, 0.5, 0x8a867e, -0.3, 1.06, 0, scene, 20);
  const rice = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xe6e2d4)), 40); rice.scale.y = 1.2; rice.position.set(-0.3, 1.3, 0); scene.add(rice);
  for (let i = 0; i < 26; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), K.flat(0x8a867e)); const a = i * 2.4, r = 0.1 + (i % 5) * 0.09; g.position.set(-0.3 + Math.cos(a) * r, 1.3 + Math.sqrt(Math.max(0, 0.33 - r * r)) * 1.1, Math.sin(a) * r); scene.add(g); }
  // 막걸리 사발
  K.cyl(0.42, 0.28, 0.32, 0xeeece4, 0.85, 0.97, -0.25, scene, 20); K.cyl(0.38, 0.38, 0.02, 0xf6f4ee, 0.85, 1.12, -0.25, scene, 20);
  // 된장 종지·풋고추·수저
  K.cyl(0.2, 0.16, 0.14, 0x55534e, 0.6, 0.88, 0.6, scene, 14); K.cyl(0.17, 0.17, 0.02, 0x45443f, 0.6, 0.95, 0.6, scene, 14);
  [[-0.9, 0.7, 0.3], [-0.7, 0.8, -0.2]].forEach(([x, z, r]) => { const p = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.4, 4, 8), K.lam(0x55534e)), 30); p.rotation.set(Math.PI / 2, 0, r); p.position.set(x, 0.86, z); scene.add(p); });
  const sp = K.box(0.06, 0.02, 0.9, 0x9a968c, 0.15, 0.83, 0.85, scene); sp.rotation.y = 0.2; const ch = K.box(0.04, 0.02, 0.95, 0x9a968c, 0.3, 0.83, 0.85, scene); ch.rotation.y = 0.2;
  const steam = []; for (let i = 0; i < 6; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), K.lam(0xf8f7f3)), 60); scene.add(m); steam.push({ m, k: i / 6 }); }
  cam.position.set(0.2, 3.0, 4.4); cam.lookAt(0, 1.2, -0.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-0.3 + 0.15 * Math.sin(ph * 2 + o.k * 6), 1.95 + p * 1.1, 0); o.m.scale.setScalar(0.6 + p * 0.9); });
    sheaves.forEach((s, i) => { s.rotation.z = 0.08 * Math.sin(ph * 2 + i); });
    swing.rotation.z = 0.12 * Math.sin(ph);
  };
}
