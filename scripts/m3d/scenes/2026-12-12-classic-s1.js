// 12/12 「숙영낭자전」 장면1: 꿈속 옥연동을 찾아온 선비. 갓 쓴 선비(rot π-0.9 → 화면 왼쪽 앞, 걷지 않고 서서 한 손 듦)가 소나무 길 끝에서 손을 들고, 정자 난간의 여인(rot π+0.6)이 돌아본다. 안개 구름·소나무 가지·새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0efe9, fog: [0xedece6, 20, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1222 });
  K.ground(scene, { color: '#dfdcd1', line: '#d5d2c7', tiles: 5, repeat: 5 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(7, 3.5), K.lam(0x9a978f)); water.rotation.x = -Math.PI / 2; water.position.set(0.4, 0.04, -4.6); scene.add(water);
  const pv = new THREE.Group(); pv.position.set(-2.6, 0, -2.8); scene.add(pv);
  K.box(3.0, 0.6, 2.4, 0x8a867e, 0, 0.3, 0, pv); [[-1.3, -1], [1.3, -1], [-1.3, 1], [1.3, 1]].forEach(([x, z]) => K.cyl(0.1, 0.1, 2.6, 0x45443f, x, 1.9, z, pv, 8)); K.box(2.8, 0.08, 0.08, 0x45443f, 0, 1.3, 1, pv);
  const rf = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.5, 1.2, 4), K.lam(0x45443f)), 40); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.8; rf.position.y = 3.7; pv.add(rf);
  const pines = []; [[3.6, -2.2], [5.2, -3.8], [-5.6, -1]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); K.cyl(0.18, 0.28, 3.2, 0x45443f, 0, 1.6, 0, g, 7); [3.6, 2.9, 2.3].forEach((y, k) => { const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.2 - k * 0.1, 0.6, 7), K.lam(0x6e6a62)), 40); c.position.y = y; g.add(c); pines.push(c); }); });
  const mist = []; for (let i = 0; i < 4; i++) { const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.2, 10, 8), K.lam(0xf6f4ee)), 60); c.scale.set(2, 0.35, 1); c.position.set(-6 + i * 4, 1.6 + (i % 2) * 0.8, -9); scene.add(c); mist.push(c); }
  [[1.6, 1.2], [2.3, 1.5]].forEach(([x, z]) => K.box(0.7, 0.1, 0.5, 0x8a867e, x, 0.05, z, scene));
  const bird = K.bird ? K.bird(scene, { cx: 0, cy: 5.2, cz: -6, rx: 3, rz: 1 }) : null;
  const W = K.person(scene, { x: -2.2, z: -0.9, rot: Math.PI + 0.6, coat: 0xe2dfd6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x8a867e, hair: 'bun', eyes: 'oval', brows: 'up', mouth: 'small', seed: 12221, scale: 0.95 });
  
  const M = K.person(scene, { x: 1.8, z: 0.6, rot: Math.PI - 0.9, coat: 0xe8e6de, outfit: 'durumagi', pants: 0x6e6a62, hair: 'gat', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 12222 });
  cam.position.set(-0.2, 3.0, 8.6); cam.lookAt(-0.3, 1.8, -1.2);
  return (t, ph) => {
    M.pose({ lean: 0.1, armR: { fwd: 1.6 + 0.25 * Math.sin(ph), out: 0.2, elbow: 0.3 }, armL: { fwd: 0.2, elbow: 0.4 } });
    W.pose({ headYaw: -0.6 + 0.15 * Math.sin(ph), torsoYaw: -0.2, armL: { fwd: 0.9, elbow: 1.2 }, armR: { fwd: 0.3, elbow: 0.4 } });
    mist.forEach((c, i) => { c.position.x = -6 + i * 4 + 0.6 * Math.sin(ph + i); }); pines.forEach((c, i) => { c.rotation.z = 0.03 * Math.sin(ph + i * 0.4); });
    if (bird && bird.update) bird.update(ph);
  };
}
