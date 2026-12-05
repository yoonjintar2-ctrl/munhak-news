// 12/6 문학 한술 포크 파이(『위대한 유산』): 19세기 영국 시골 부엌 나무 식탁. 높고 둥근 돼지고기 파이(두툼한 껍질 테두리) 하나와 잘라 낸 조각(고기 속·젤리 단면), 머스터드 단지·맥주잔·호랑가시 가지. 뒤 창밖 늪지 안개, 촛불 흔들림, 김. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1276 });
  K.ground(scene, { color: '#d6d2c6', line: '#cac6ba', tiles: 8, repeat: 8 });
  // 뒤 창(늪지·안개)
  K.box(4, 2.6, 0.1, 0x45443f, 0, 3.6, -6.85, scene); K.box(3.7, 2.3, 0.12, 0xe6e5e0, 0, 3.6, -6.8, scene); K.box(3.7, 0.1, 0.14, 0x45443f, 0, 3.6, -6.76, scene); K.box(0.1, 2.3, 0.14, 0x45443f, 0, 3.6, -6.76, scene);
  const mist = [0, 1, 2].map(i => { const m = K.box(3.4, 0.15, 0.02, 0xfaf9f4, 0, 2.9 + i * 0.3, -6.7, scene); return m; });
  // 식탁 + 천
  K.box(7, 0.3, 4, 0x6e6a62, 0, 1.8, -1, scene); [[-3.2, -2.7], [3.2, -2.7], [-3.2, 0.7], [3.2, 0.7]].forEach(([x, z]) => K.box(0.25, 1.8, 0.25, 0x45443f, x, 0.9, z, scene));
  K.box(3.6, 0.02, 2.4, 0xf2f0ea, -0.3, 1.96, -1, scene);
  // 접시 + 파이
  const plate = K.cyl(1.3, 1.2, 0.08, 0xfaf9f4, -0.5, 2.0, -1, scene, 28);
  const pie = K.cyl(0.95, 1.0, 0.7, 0xc8c6be, -0.5, 2.38, -1, scene, 28);
    const lid = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xd8d6ce)), 40); lid.scale.y = 0.28; lid.position.set(-0.5, 2.73, -1); scene.add(lid);
  const rim = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.08, 8, 36), K.lam(0x8a867e)), 40); rim.rotation.x = Math.PI / 2; rim.position.set(-0.5, 2.74, -1); scene.add(rim);
  K.cyl(0.07, 0.07, 0.05, 0x45443f, -0.5, 2.99, -1, scene, 10);
  // 잘라 낸 조각(옆 작은 접시): 껍질 + 고기 + 젤리 층
  K.cyl(0.6, 0.55, 0.06, 0xfaf9f4, 1.4, 2.0, 0.2, scene, 20);
  const slice = new THREE.Group(); slice.position.set(1.5, 2.05, -0.4); slice.rotation.y = 0.5; scene.add(slice);
  const wedge = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.78, 0.6, 10, 1, false, 0, 0.9), K.lam(0xc8c6be)), 30); wedge.position.y = 0.32; slice.add(wedge); const meat = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.69, 0.5, 10, 1, false, 0, 0.9), K.lam(0x6e6a62, { side: THREE.DoubleSide })); meat.position.y = 0.32; slice.add(meat); slice.position.set(1.62, 2.05, 0.65); slice.rotation.y = Math.PI;
  // 머스터드 단지 + 맥주잔 + 칼
  K.cyl(0.22, 0.25, 0.4, 0x45443f, 2.4, 2.15, -1.6, scene, 14); K.cyl(0.24, 0.24, 0.08, 0x1e1e1e, 2.4, 2.39, -1.6, scene, 14);
  K.cyl(0.3, 0.26, 0.8, 0xd0cec6, -2.6, 2.35, -1.6, scene, 16);
  const knife = K.box(1.0, 0.03, 0.12, 0x9a968c, 0.2, 2.0, 0.5, scene); knife.rotation.y = -0.4;
  // 호랑가시 가지(잎 셋 + 열매)
  [[-2.2, -0.2, 0.4], [-1.9, -0.05, -0.3], [-2.4, 0.1, 1.2]].forEach(([x, z, r]) => { const l = K.box(0.45, 0.02, 0.2, 0x3a3a38, x, 1.99, z, scene); l.rotation.y = r; });
  [[-2.05, 0.05], [-2.15, 0.12]].forEach(([x, z]) => { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), K.lam(0x1e1e1e)), 40); b.position.set(x, 2.05, z); scene.add(b); });
  // 촛대 + 불꽃
  K.cyl(0.25, 0.3, 0.1, 0x45443f, 1.2, 2.0, -2.4, scene, 12); K.cyl(0.08, 0.08, 0.9, 0xf6f4ee, 1.2, 2.5, -2.4, scene, 10);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.28, 8), K.lam(0xfbfaf6)), 30); flame.position.set(1.2, 3.1, -2.4); scene.add(flame);
  const steam = []; for (let i = 0; i < 5; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), K.lam(0xf6f5f1)), 60); scene.add(m); steam.push({ m, k: i / 5 }); }
  cam.position.set(0.4, 3.9, 4.6); cam.lookAt(0.2, 2.4, -1);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    flame.scale.set(1, 1 + 0.25 * Math.sin(ph * 5), 1); flame.rotation.z = 0.12 * Math.sin(ph * 3);
    mist.forEach((m, i) => { m.position.x = 0.3 * Math.sin(ph + i * 1.5); });
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-0.5 + 0.15 * Math.sin(ph * 2 + o.k * 6), 3.0 + p * 1.0, -1); o.m.scale.setScalar(0.6 + p * 0.8); });
    lid.rotation.y = 0;
  };
}
