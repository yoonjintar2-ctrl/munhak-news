// 12/9 「황만근은 이렇게 말했다」 대표: 늦가을 들판 사이 시골길. 진행 방향 +x(오른쪽). 경운기 앞(엔진·핸들 쪽)이 +x, 짐칸이 -x. 작업모 황만근이 짐칸 앞 의자에 앉아 핸들을 잡음(rot -π/2 → +x). 배경은 고정, 바퀴 회전·엔진 흔들림·억새·미루나무 잎 흔들림·배기 연기. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xeceae4, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1296 });
  K.ground(scene, { color: '#dcd8ca', line: '#d0ccbe', tiles: 6, repeat: 6 });
  // 흙길
  const road = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), K.lam(0xeae6da)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.03, 0); scene.add(road);
  // 논 그루터기·볏가리
  for (let i = 0; i < 30; i++) K.box(0.05, 0.25, 0.05, 0x8a867e, -9 + (i % 10) * 2, 0.12, -3 - Math.floor(i / 10) * 1.5, scene);
  [[-6, -6], [4, -7]].forEach(([x, z]) => { K.cyl(0.9, 1.1, 1.4, 0xb0aea6, x, 0.7, z, scene, 12); const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.2, 1, 12), K.lam(0x8a867e)), 30); c.position.set(x, 1.9, z); scene.add(c); });
  // 미루나무·억새
  const tops = []; [[-7.5, -3.5], [7.5, -4], [-3, -9]].forEach(([x, z]) => { K.cyl(0.15, 0.22, 5, 0x55534e, x, 2.5, z, scene, 8); const t = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), K.lam(0x9a968c)), 40); t.scale.set(0.8, 2.2, 0.8); t.position.set(x, 5.8, z); scene.add(t); tops.push(t); });
  const grass = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); g.position.set(-8 + i * 1.2, 0, 1.6 + (i % 2) * 0.4); scene.add(g); K.box(0.03, 1.0, 0.03, 0x6e6a62, 0, 0.5, 0, g); K.cyl(0.08, 0.02, 0.4, 0xe6e4de, 0, 1.15, 0, g, 6); grass.push(g); g.position.z = -1.8 - (i % 2) * 0.4; }
  // 경운기(앞 +x)
  const T = new THREE.Group(); T.position.set(0, 0, 0); scene.add(T);
  const mkW = (x, r) => { const w = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.3, 16), K.lam(0x1e1e1e)), 40); w.rotation.x = Math.PI / 2; w.position.set(x, r, 0.75); T.add(w); const w2 = w.clone(); w2.position.z = -0.75; T.add(w2); return [w, w2]; };
  const wheels = [...mkW(1.2, 0.55), ...mkW(-1.4, 0.4)];
  const eng = K.box(0.9, 0.7, 0.8, 0x55534e, 1.3, 1.2, 0, T); K.cyl(0.12, 0.12, 0.6, 0x2e2e2c, 1.6, 1.8, 0.2, T, 8);
  [0.4, -0.4].forEach(z => { const h = K.box(1.6, 0.06, 0.06, 0x2e2e2c, 0.4, 1.4, z, T); h.rotation.z = -0.25; });
  K.box(2.0, 0.5, 1.6, 0x8a867e, -1.4, 0.9, 0, T); K.box(2.0, 0.08, 1.6, 0x6e6a62, -1.4, 0.65, 0, T);
  K.box(0.5, 0.4, 0.5, 0xc8c6be, -1.8, 1.35, 0.3, T); K.box(0.5, 0.3, 0.5, 0xb0aea6, -1.1, 1.3, -0.35, T);
  const P = K.person(scene, { x: -0.25, z: 0, rot: -Math.PI / 2, scale: 0.85, coat: 0x45443f, outfit: 'vest', sleeve: 0x8a867e, pants: 0x6e6a62, hair: 'cap', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12105 });
  const smoke = []; for (let i = 0; i < 6; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), K.lam(0xf2f0ea)), 60); scene.add(m); smoke.push({ m, k: i / 6 }); }
  cam.position.set(0.2, 2.3, 5.8); cam.lookAt(0.1, 1.5, -0.3);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    wheels.forEach(w => { w.rotation.y = -ph * 2; });
    eng.position.y = 1.2 + 0.02 * Math.sin(ph * 12);
    P.pose({ bob: -0.25 + 0.02 * Math.sin(ph * 6), lean: 0.1, headYaw: 0.15 * Math.sin(ph), armL: { fwd: 1.2, elbow: 0.5 }, armR: { fwd: 1.2, elbow: 0.5 } });
    smoke.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(1.6 - p * 1.0, 2.2 + p * 1.6, 0.2); o.m.scale.setScalar(0.4 + p * 1.0); });
    tops.forEach((t, i) => { t.rotation.z = 0.05 * Math.sin(ph * 2 + i); });
    grass.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph * 2 + i * 0.6); });
  };
}
