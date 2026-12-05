// 12/6 「최척전」 장면3: 눈 덮인 들판 나무 울타리 곁, 솜 두루마기의 수염 난 최척과 군복 차림 젊은 몽석이 서로 두 손을 맞잡고 마주 본다. 뒤로 천막 둘·모닥불, 눈발·깃발 흔들림. 폭력 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xefeee9, fog: [0xebeae5, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1263 });
  K.ground(scene, { color: '#eeede8', line: '#e2e0da', tiles: 5, repeat: 5 });
  for (let i = 0; i < 10; i++) K.box(0.14, 1.3, 0.14, 0x55534e, -6 + i * 1.1, 0.65, -2.4, scene); [0.5, 1.05].forEach(y => K.box(11, 0.1, 0.1, 0x55534e, -1, y, -2.4, scene));
  [[-5, -7], [3.5, -8]].forEach(([x, z]) => { const t = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.8, 4), K.lam(0xc8c6be)), 20); t.rotation.y = Math.PI / 4; t.position.set(x, 1.4, z); scene.add(t); K.box(0.8, 1.4, 0.05, 0x45443f, x, 0.7, z + 1.5, scene); });
  K.cyl(0.07, 0.07, 4.5, 0x3a3a38, 6, 2.25, -6, scene, 6); const flag = K.box(1.4, 0.8, 0.04, 0x6e6a62, 6.7, 4.0, -6, scene);
  [0, 1, 2].forEach(i => { const s = K.cyl(0.06, 0.06, 1, 0x3a3a38, 0.5, 0.12, -5, scene, 5); s.rotation.set(Math.PI / 2, 0, i * 1.05); });
  const fire = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 7), K.lam(0xfaf9f4)), 30); fire.position.set(0.5, 0.5, -5); scene.add(fire);
  const F = K.person(scene, { x: -1.0, z: 0.2, rot: -Math.PI / 2 + 0.35, coat: 0x8a867e, outfit: 'durumagi', hair: 'topknot', beard: 'beard', eyes: 'closed', brows: 'worried', mouth: 'open', seed: 12069 });
  const S = K.person(scene, { x: 1.0, z: 0.2, rot: Math.PI / 2 - 0.35, coat: 0x3a3a38, outfit: 'vest', sleeve: 0x6e6a62, hair: 'cap', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12070 });
  const fl = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), K.flat(0xffffff)); scene.add(m); fl.push({ m, k: i / 40, x: -7 + (i * 2.9) % 14, z: -5 + (i * 1.7) % 8 }); }
  cam.position.set(0.3, 3.2, 8.4); cam.lookAt(0, 1.9, -0.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), sh = 0.06 * Math.sin(ph * 3);
    F.pose({ lean: 0.1, headPitch: 0.1, headTilt: 0.1, armL: { fwd: 1.1 + sh, elbow: 0.5 }, armR: { fwd: 1.1 - sh, elbow: 0.5 } });
    S.pose({ lean: 0.05, headPitch: -0.05, armL: { fwd: 1.1 - sh, elbow: 0.5 }, armR: { fwd: 1.1 + sh, elbow: 0.5 } });
    flag.rotation.y = 0.3 * Math.sin(ph * 2); fire.scale.set(1, 1 + 0.25 * Math.sin(ph * 4), 1);
    fl.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + Math.sin(ph + o.k * 9) * 0.3, 6 - p * 6, o.z); });
  };
}
