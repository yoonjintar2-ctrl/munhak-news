// 12/6 잭 런던 「불을 지피다」: 눈 덮인 가문비나무 숲 샛길. 털모자·두꺼운 외투의 사내가 쪼그려 앉아(bob 낮춤) 작은 모닥불에 두 손을 내밀고, 곁에서 개가 지켜본다. 불꽃 일렁임, 가지에서 눈 덩이 떨어짐, 눈발. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0efea, fog: [0xecebe6, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#f2f1ec', line: '#e4e2dc', tiles: 4, repeat: 4 });
  // 가문비나무 숲(겹겹)
  const spruce = (x, z, s) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); K.cyl(0.15, 0.2, 1.2, 0x45443f, 0, 0.6, 0, g, 6); [0, 1, 2, 3].forEach(i => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.5 - i * 0.32, 1.6, 8), K.lam(i % 2 ? 0x6e6a62 : 0x55534e)), 40); m.position.y = 1.6 + i * 0.9; g.add(m); const sn = new THREE.Mesh(new THREE.ConeGeometry(1.2 - i * 0.3, 0.5, 8), K.flat(0xf6f5f1)); sn.position.y = 2.1 + i * 0.9; g.add(sn); }); return g; };
  [[-7, -6, 1.6], [-4, -9, 1.9], [-1, -12, 2.1], [3, -10, 1.8], [6.5, -7, 1.7], [9, -11, 2], [-9, -11, 2], [5, -15, 2.4], [-5, -16, 2.4]].forEach(a => spruce(...a));
  // 눈 쌓인 통나무 + 눈 둔덕
  const log = K.cyl(0.35, 0.35, 3.2, 0x6e6a62, 3.6, 0.35, -1, scene, 10); log.rotation.z = Math.PI / 2; K.box(3.2, 0.15, 0.6, 0xf6f5f1, 3.6, 0.72, -1, scene);
  [[-4, -2], [5.5, 1.5]].forEach(([x, z]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8), K.lam(0xf2f1ec)), 60); m.scale.y = 0.35; m.position.set(x, 0, z); scene.add(m); });
  // 모닥불: 잔가지 + 불꽃 셋
  [0, 1, 2].forEach(i => { const s = K.cyl(0.05, 0.05, 1, 0x3a3a38, 0.7, 0.15, 0.8, scene, 5); s.rotation.set(Math.PI / 2, 0, i * 1.05); });
  const flames = [0, 1, 2].map(i => { const f = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.18 - i * 0.03, 0.7, 7), K.lam(i === 1 ? 0xfaf9f4 : 0x9a968c)), 30); f.position.set(0.7 + (i - 1) * 0.15, 0.45, 0.8); scene.add(f); return f; });
  // 사내(쪼그려 앉음)
  const P = K.person(scene, { x: -0.9, z: 0.3, rot: -Math.PI / 2 - 0.35, coat: 0x3a3a38, outfit: 'longcoat', hair: 'cap', beard: 'beard', eyes: 'narrow', brows: 'stern', mouth: 'line', scarf: 0x8a867e, seed: 12062 });
  // 개
  const dog = new THREE.Group(); dog.position.set(2.3, 0, -0.2); dog.rotation.y = Math.PI - 0.5; scene.add(dog);
  K.box(1.1, 0.5, 0.45, 0x8a867e, 0, 0.75, 0, dog); [[-0.4, 0.15], [-0.4, -0.15], [0.4, 0.15], [0.4, -0.15]].forEach(([a, b]) => K.box(0.12, 0.55, 0.12, 0x6e6a62, a, 0.28, b, dog));
  const head = new THREE.Group(); head.position.set(0.65, 1.05, 0); dog.add(head); K.box(0.42, 0.38, 0.36, 0x9a968c, 0, 0, 0, head); K.box(0.3, 0.18, 0.2, 0x8a867e, 0.28, -0.08, 0, head); K.box(0.08, 0.18, 0.08, 0x45443f, -0.05, 0.25, 0.1, head); K.box(0.08, 0.18, 0.08, 0x45443f, -0.05, 0.25, -0.1, head);
  const tail = new THREE.Group(); tail.position.set(-0.55, 0.9, 0); dog.add(tail); K.box(0.5, 0.12, 0.12, 0x6e6a62, -0.25, 0.1, 0, tail);
  // 떨어지는 눈 덩이(가지) + 눈발
  const clump = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), K.lam(0xf6f5f1)), 60); scene.add(clump);
  const fl = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), K.flat(0xffffff)); scene.add(m); fl.push({ m, k: i / 40, x: -6 + (i * 2.9) % 12, z: -4 + (i * 1.7) % 7 }); }
  cam.position.set(0.6, 2.8, 7.6); cam.lookAt(0.3, 1.3, -1);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2);
    P.pose({ bob: -0.35, lean: -0.4, headPitch: 0.3, headYaw: -0.15 * K.win(ph, 0.55, 0.9, 0.1),
      armL: { fwd: 0.95 + 0.08 * s, out: 0.15, elbow: 0.5 }, armR: { fwd: 0.95 - 0.08 * s, out: 0.1, elbow: 0.5 } });
    flames.forEach((f, i) => { const k = 1 + 0.25 * Math.sin(ph * 4 + i * 2); f.scale.set(1, k, 1); f.rotation.z = 0.15 * Math.sin(ph * 3 + i); });
    head.rotation.z = 0.12 * Math.sin(ph); tail.rotation.y = 0.5 * Math.sin(ph * 2);
    const c = (u * 1.6) % 1; clump.position.set(-2.6, 4.2 - c * 4.2, -3.2); clump.visible = c < 0.95;
    fl.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + Math.sin(ph + o.k * 9) * 0.3, 6 - p * 6, o.z); });
  };
}
