// 12/3 「네 인생의 이야기」 장면③(after 5): 보름달 뜬 저녁 뒷마당. 나무 의자 둘에 나란히 앉은(카메라 쪽, rot π±0.25) 게리(조끼, 오른쪽)가 몸을 돌려 조심스레 묻고, 루이즈(긴 외투+A라인, 긴 머리, 왼쪽)는 달을 올려다본다. 정원 등불 깜박·나뭇잎 흔들림·반딧불. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xc8c6c0, fog: [0xc4c2bc, 35, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 2027, night: true });
  K.ground(scene, { color: '#bcb8ae', line: '#b2aea4', tiles: 6, repeat: 4 });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.8, 32), K.flat(0xffffff)); moon.position.set(-6, 10.5, -30); scene.add(moon);
  // 데크 바닥·난간
  K.box(12, 0.3, 6, 0x8a8782, 0, 0.15, -1.5, scene); for (let i = 0; i < 13; i++) K.box(0.1, 1.2, 0.1, 0x45443f, -6 + i, 0.9, -4.5, scene); K.box(12, 0.12, 0.12, 0x45443f, 0, 1.5, -4.5, scene);
  // 의자 두 개 + 작은 탁자 + 찻잔
  [-1.3, 1.3].forEach(x => { K.box(1.2, 0.12, 1.1, 0x55534e, x, 1.5, -1.0, scene); K.box(1.2, 1.6, 0.12, 0x55534e, x, 2.3, -1.6, scene); [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.4], [0.5, 0.4]].forEach(([dx, dz]) => K.box(0.08, 1.4, 0.08, 0x2a2a28, x + dx, 0.85, -1.0 + dz, scene)); });
  K.cyl(0.5, 0.5, 0.08, 0x6e6c66, 0, 1.6, -0.6, scene, 16); K.cyl(0.06, 0.06, 1.5, 0x2a2a28, 0, 0.85, -0.6, scene, 6); [-0.15, 0.2].forEach(x => K.cyl(0.12, 0.1, 0.2, 0xf2f0ea, x, 1.74, -0.6, scene, 10));
  // 정원 등불·화분 나무
  K.cyl(0.05, 0.05, 2.6, 0x2a2a28, 4.6, 1.6, -3.4, scene, 6); const lan = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), K.flat(0xffffff)); lan.position.set(4.6, 3.05, -3.4); scene.add(lan);
  const leaves = []; [[-4.6, -3.2], [5.6, -1.2]].forEach(([x, z]) => { K.cyl(0.5, 0.4, 0.9, 0x55534e, x, 0.75, z, scene, 12); K.cyl(0.08, 0.1, 1.6, 0x2a2a28, x, 2.0, z, scene, 6); const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8), K.lam(0x6e6c66)), 60); c.position.set(x, 3.2, z); scene.add(c); leaves.push(c); });
  const flies = []; for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), K.flat(0xffffff)); scene.add(f); flies.push({ f, k: i }); }
  const Lu = K.person(scene, { x: -1.3, z: -1.0, rot: Math.PI + 0.25, coat: 0x55534e, outfit: 'longcoat', skirt: 'a', skirtC: 0x2a2a28, hair: 'long', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 12039, scale: 0.95 });
  const G = K.person(scene, { x: 1.3, z: -1.0, rot: Math.PI - 0.25, coat: 0x45443f, outfit: 'vest', sleeve: 0xd8d4cc, hair: 'short', glasses: true, beard: 'goatee', eyes: 'dot', brows: 'up', mouth: 'smile', seed: 12040 });
  cam.position.set(0.0, 3.8, 6.4); cam.lookAt(0, 3.0, -1.4);
  return (t, ph) => {
    const s = Math.sin(ph * 2), g = K.win(ph, 0.2, 0.8, 0.12);
    Lu.pose({ bob: -0.75, headPitch: -0.45, headYaw: 0.25 - 0.1 * g, armL: { fwd: 0.9, elbow: 1.3 }, armR: { fwd: 0.9, elbow: 1.3 } });
    G.pose({ bob: -0.75, torsoYaw: -0.35 * g, headYaw: -0.8 * g, headPitch: 0.05, lean: 0.1 * g, armR: { fwd: 0.8, elbow: 1.2 }, armL: { fwd: 0.9 + 0.4 * g, elbow: 0.7, out: -0.3 } });
    lan.scale.setScalar(1 + 0.12 * Math.sin(ph * 5)); leaves.forEach((c, i) => { c.rotation.z = 0.05 * Math.sin(ph * 2 + i * 2); });
    flies.forEach(o => { o.f.position.set(-3 + o.k * 1.3 + 0.4 * Math.sin(ph + o.k), 2.2 + 0.6 * Math.sin(ph * 2 + o.k * 1.7), -3.2 + 0.3 * Math.cos(ph + o.k)); o.f.visible = Math.sin(ph * 3 + o.k * 2) > -0.3; });
  };
}
