// 12/11 1분 현대문학 「키친」 대표: 한밤의 아파트 부엌. 단발머리 아가씨가 바닥에 이불을 펴 둔 채 담요(목도리)를 두르고 냉장고에 기대 서서 눈을 감고 소리를 듣는다. 걸린 냄비 흔들림·창가 화분·냉장고 위 작은 등 깜박임·창밖 달. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe6e4dc, fog: [0xe2e0d8, 20, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1451 });
  K.ground(scene, { color: '#dad6cc', line: '#ceCAC0'.toLowerCase(), tiles: 8, repeat: 8 });
  K.box(10, 4.2, 0.3, 0xd6d4cc, 0, 2.1, -3, scene);
  // 냉장고
  K.box(1.3, 3.0, 1.0, 0xeeece6, 1.6, 1.5, -2.3, scene); K.box(1.32, 0.03, 1.02, 0x8a867e, 1.6, 2.1, -2.3, scene); K.box(0.06, 0.6, 0.08, 0x45443f, 1.05, 2.5, -1.78, scene); K.box(0.06, 0.9, 0.08, 0x45443f, 1.05, 1.4, -1.78, scene);
  const lamp = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), K.flat(0xfbfaf6)), 40); lamp.position.set(1.6, 3.2, -2.3); scene.add(lamp);
  // 싱크대·찬장·창
  K.box(3.4, 1.0, 0.9, 0x8a867e, -1.4, 0.5, -2.4, scene); K.box(3.4, 0.08, 0.95, 0xd8d6ce, -1.4, 1.04, -2.4, scene); K.box(3.4, 0.9, 0.5, 0x9a968c, -1.4, 3.3, -2.6, scene);
  K.box(1.8, 1.1, 0.05, 0x6e6a62, -1.4, 2.1, -2.84, scene); K.box(1.7, 1.0, 0.05, 0xb0aea6, -1.4, 2.1, -2.82, scene); const moon = K.cyl(0.18, 0.18, 0.04, 0xfbfaf6, -1.0, 2.35, -2.79, scene, 16); moon.rotation.x = Math.PI / 2;
  [[-2.3, 1.2], [-1.9, 1.2]].forEach(([x, y]) => { K.cyl(0.12, 0.1, 0.2, 0x45443f, x, y, -2.3, scene, 10); const lf = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), K.lam(0x6e6a62)), 30); lf.position.set(x, y + 0.22, -2.3); scene.add(lf); });
  const pots = []; [-2.4, -1.6, -0.8].forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 2.75, -2.3); scene.add(g); K.box(0.02, 0.3, 0.02, 0x2e2e2c, 0, -0.15, 0, g); const pt = K.cyl(0.18 + i * 0.03, 0.16, 0.18, 0x55534e, 0, -0.4, 0, g, 12); pots.push(g); });
  // 바닥에 편 이불·베개, 냉장고에 기대 선 아가씨(담요를 두름, 눈 감음, 정면 rot π)
  K.box(1.4, 0.12, 2.2, 0xeeece6, -0.4, 0.06, -0.3, scene); K.box(0.8, 0.18, 0.45, 0xc8c6be, -0.4, 0.2, -1.2, scene); K.box(1.4, 0.14, 1.2, 0x9a968c, -0.4, 0.15, 0.2, scene);
  const G = K.person(scene, { x: 0.65, z: -1.55, rot: Math.PI - 0.25, coat: 0x6e6a62, outfit: 'sweater', skirt: 'a', skirtC: 0x45443f, hair: 'bob', scarf: 0xc8c6be, eyes: 'closed', brows: 'flat', mouth: 'small', seed: 14511 });
  cam.position.set(-0.4, 2.3, 5.4); cam.lookAt(0.0, 1.5, -1.3);
  return (t, ph) => {
    G.pose({ lean: -0.08, headTilt: 0.25 + 0.05 * Math.sin(ph), armL: { fwd: 0.8, out: -0.2, elbow: 1.7 }, armR: { fwd: 0.8, out: -0.2, elbow: 1.7 } });
    pots.forEach((g, i) => { g.rotation.z = 0.06 * Math.sin(ph + i); }); lamp.scale.setScalar(1 + 0.12 * Math.sin(ph * 3));
  };
}
