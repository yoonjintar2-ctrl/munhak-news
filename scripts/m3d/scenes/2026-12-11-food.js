// 12/11 문학 한술 회향두(루쉰 「공을기」): 낡은 나무 술청 위 작은 흰 접시에 갈색으로 졸인 누에콩(쪼글쪼글한 타원) 수북, 황주 사발(김 오름), 네모 구멍 엽전 몇 닢, 술 데우는 주석 주전자. 뒤로 술독·벽 선반·창 너머 처마 등롱 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1461 });
  K.ground(scene, { color: '#dcd6c6', line: '#d0cabb', tiles: 6, repeat: 6 });
  K.box(9, 3.6, 0.2, 0xd8d6ce, 0, 1.8, -3, scene);
  // 창·등롱
  K.box(1.6, 1.2, 0.05, 0xf6f4ee, 1.6, 2.2, -2.88, scene); for (let i = 0; i < 3; i++) K.box(0.03, 1.2, 0.07, 0x6e6a62, 1.1 + i * 0.5, 2.2, -2.86, scene);
  const lan = new THREE.Group(); lan.position.set(1.6, 2.75, -3.3); scene.add(lan); K.box(0.02, 0.3, 0.02, 0x2e2e2c, 0, -0.15, 0, lan); const lb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), K.lam(0xeeece6)), 40); lb.scale.y = 1.3; lb.position.y = -0.45; lan.add(lb);
  // 술독·선반
  [[-2.2, -2.4], [-1.5, -2.5]].forEach(([x, z]) => { K.cyl(0.4, 0.32, 0.9, 0x45443f, x, 0.45, z, scene, 14); K.cyl(0.25, 0.25, 0.1, 0x6e6a62, x, 0.95, z, scene, 12); });
  K.box(2.4, 0.06, 0.4, 0x55534e, -1.5, 2.2, -2.75, scene); [-2.3, -1.8, -1.3, -0.8].forEach(x => K.cyl(0.1, 0.12, 0.3, 0x8a867e, x, 2.38, -2.75, scene, 10));
  // 술청(긴 나무 판)
  K.box(4.2, 0.12, 1.4, 0x6e6a62, 0, 0.85, -0.6, scene); K.box(4.2, 0.85, 0.1, 0x55534e, 0, 0.42, 0.1, scene);
  // 접시 + 회향두
  const plate = K.cyl(0.42, 0.36, 0.05, 0xf6f4ee, 0.25, 0.94, -0.55, scene, 24);
  const beans = []; for (let i = 0; i < 26; i++) { const a = i * 2.39, r = 0.05 + 0.27 * Math.sqrt(i / 26); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), K.lam(i % 3 ? 0x6e6a62 : 0x55534e)), 20); b.scale.set(1.25, 0.6, 0.85); b.rotation.y = a; b.position.set(0.25 + Math.cos(a) * r, 1.0 + (i < 8 ? 0.06 : 0) , -0.55 + Math.sin(a) * r * 0.9); scene.add(b); beans.push(b); }
  // 황주 사발
  K.cyl(0.3, 0.2, 0.26, 0xd8d6ce, -0.7, 1.04, -0.7, scene, 18); K.cyl(0.27, 0.27, 0.02, 0x8a867e, -0.7, 1.15, -0.7, scene, 18);
  const steam = []; for (let i = 0; i < 5; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), K.lam(0xf8f7f3)), 60); scene.add(m); steam.push({ m, k: i / 5 }); }
  // 주전자
  K.cyl(0.18, 0.24, 0.45, 0x9a968c, -1.5, 1.13, -0.8, scene, 14); const sp = K.cyl(0.03, 0.04, 0.3, 0x9a968c, -1.3, 1.25, -0.8, scene, 6); sp.rotation.z = -0.8;
  // 엽전
  const coins = []; [[0.95, -0.3], [1.15, -0.45], [1.05, -0.2]].forEach(([x, z], i) => { const c = K.cyl(0.07, 0.07, 0.015, 0x55534e, x, 0.92 + i * 0.016, z, scene, 14); const h = K.box(0.03, 0.02, 0.03, 0xf0eee8, x, 0.93 + i * 0.016, z, scene); coins.push(c); });
  cam.position.set(0.1, 1.75, 1.6); cam.lookAt(-0.15, 1.0, -0.65);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-0.7 + 0.08 * Math.sin(ph * 2 + o.k * 6), 1.2 + p * 0.8, -0.7); o.m.scale.setScalar(0.6 + p); });
    lan.rotation.z = 0.12 * Math.sin(ph); lan.rotation.x = 0.05 * Math.sin(ph + 1);
  };
}
