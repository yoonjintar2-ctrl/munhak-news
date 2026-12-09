// 12/10 문학 한술 가자미(백석 「선우사」): 낡은 소반 위 흰 쌀밥 한 그릇(김 오름)과 노릇하게 구운 가자미 한 마리(납작한 타원, 두 눈이 한쪽), 김치 종지·놋숟가락. 뒤로 창호지 문 너머 저녁 눈 내림, 등잔 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1321 });
  K.ground(scene, { color: '#dcd6c6', line: '#d0cabb', tiles: 6, repeat: 6 });
  // 창호지 문(열린 틈으로 눈)
  K.box(8, 3.2, 0.2, 0xd8d6ce, 0, 1.6, -3, scene);
  [-1.6, 1.6].forEach(x => { K.box(1.5, 2.2, 0.06, 0xf6f4ee, x, 1.5, -2.86, scene); for (let i = 0; i < 4; i++) K.box(0.03, 2.2, 0.08, 0x8a867e, x - 0.6 + i * 0.4, 1.5, -2.84, scene); for (let j = 0; j < 5; j++) K.box(1.5, 0.03, 0.08, 0x8a867e, x, 0.5 + j * 0.5, -2.84, scene); });
  K.box(1.6, 2.2, 0.04, 0x9a968c, 0, 1.5, -3.2, scene);
  const snow = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), K.flat(0xfbfaf6)); scene.add(s); snow.push({ s, k: (i * 0.618) % 1, x: -0.6 + (i * 0.29) % 1.2 }); }
  // 소반
  K.cyl(1.2, 1.2, 0.1, 0x6e6a62, 0, 0.75, -0.6, scene, 12); [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + Math.PI / 4; K.box(0.08, 0.7, 0.08, 0x45443f, Math.cos(a) * 0.85, 0.35, -0.6 + Math.sin(a) * 0.85, scene); });
  // 밥
  K.cyl(0.3, 0.22, 0.28, 0xeeece6, -0.55, 0.94, -0.75, scene, 16); const rice = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.29, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xfbfaf6)), 30); rice.scale.y = 0.6; rice.position.set(-0.55, 1.08, -0.75); scene.add(rice);
  // 접시·가자미(머리 +x)
  const plate = K.cyl(0.55, 0.5, 0.05, 0xf2f0ea, 0.35, 0.83, -0.4, scene, 24); plate.scale.z = 0.7;
  const fish = new THREE.Group(); fish.position.set(0.35, 0.9, -0.4); fish.rotation.y = 0.15; scene.add(fish);
  const fb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 10), K.lam(0x8a867e)), 40); fb.scale.set(1.0, 0.12, 0.62); fish.add(fb);
  const ft = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 4), K.lam(0x6e6a62)), 30); ft.rotation.z = -Math.PI / 2; ft.scale.z = 0.3; ft.position.set(-0.48, 0, 0); fish.add(ft);
  [[0.25, 0.08], [0.22, 0.16]].forEach(([x, z]) => { const e = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), K.lam(0x1e1e1e)), 20); e.position.set(x, 0.05, z); fish.add(e); });
  for (let i = 0; i < 5; i++) K.box(0.02, 0.01, 0.3, 0x55534e, -0.2 + i * 0.1, 0.05, 0, fish);
  // 김치 종지·숟가락
  K.cyl(0.15, 0.12, 0.1, 0xd8d6ce, 0.0, 0.85, 0.15, scene, 12); K.cyl(0.12, 0.12, 0.03, 0x55534e, 0.0, 0.91, 0.15, scene, 12);
  const sp = K.box(0.55, 0.02, 0.05, 0xb0aea6, -0.6, 0.82, 0.2, scene); sp.rotation.y = 0.3; const bowlS = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 6), K.lam(0xb0aea6)), 30); bowlS.scale.y = 0.3; bowlS.position.set(-0.9, 0.82, 0.3); scene.add(bowlS);
  // 등잔
  K.cyl(0.04, 0.1, 0.7, 0x45443f, 1.7, 0.35, -1.6, scene, 8); const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 8), K.flat(0xfbfaf6)), 60); flame.position.set(1.7, 0.8, -1.6); scene.add(flame);
  const steam = []; for (let i = 0; i < 6; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.lam(0xf8f7f3)), 60); scene.add(m); steam.push({ m, k: i / 6 }); }
  cam.position.set(0.1, 2.3, 3.2); cam.lookAt(0, 0.95, -0.8);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-0.55 + 0.1 * Math.sin(ph * 2 + o.k * 6), 1.2 + p * 0.9, -0.75); o.m.scale.setScalar(0.6 + p * 1.0); });
    snow.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(o.x + 0.08 * Math.sin(p * 8), 2.5 - p * 2.1, -3.1); });
    flame.scale.set(1 + 0.15 * Math.sin(ph * 6), 1 + 0.2 * Math.sin(ph * 4), 1);
  };
}
