// 12/13 1분 고전 「사씨남정기」 대표: 기와집 대청. 쪽 진 사씨(rot π+0.3)가 책을 펴 들고, 관복·갓 차림의 유연수(rot π-0.6)가 곁에 서서 들여다본다. 매화 가지·처마 풍경 흔들림, 새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe9, fog: [0xedebe5, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1361 });
  K.ground(scene, { color: '#dedbd1', line: '#d4d1c7', tiles: 5, repeat: 5 });
  // 대청(마루)·기둥·처마
  K.box(8, 0.5, 4, 0xa8a59d, 0, 0.25, -2.4, scene); for (let i = 0; i < 8; i++) K.box(0.04, 0.02, 4, 0x8a867e, -3.5 + i, 0.51, -2.4, scene);
  [-3.7, 3.7].forEach(x => K.cyl(0.16, 0.16, 4, 0x55534e, x, 2.5, -0.6, scene, 10)); [-3.7, 3.7].forEach(x => K.cyl(0.16, 0.16, 4, 0x55534e, x, 2.5, -4.2, scene, 10));
  K.box(9, 0.25, 5.2, 0x45443f, 0, 4.6, -2.4, scene); const eave = K.box(9.6, 0.15, 1.2, 0x2e2e2c, 0, 4.4, 0.4, scene); eave.rotation.x = 0.25;
  K.box(7.2, 2.6, 0.1, 0xe8e6de, 0, 1.8, -4.4, scene); for (let i = 0; i < 4; i++) K.box(0.05, 2.6, 0.05, 0x8a867e, -2.7 + i * 1.8, 1.8, -4.33, scene);
  const chime = new THREE.Group(); chime.position.set(-3.2, 4.2, 0.4); scene.add(chime); K.box(0.02, 0.5, 0.02, 0x2e2e2c, 0, -0.25, 0, chime); K.cyl(0.12, 0.16, 0.3, 0x45443f, 0, -0.6, 0, chime, 8); K.box(0.2, 0.25, 0.02, 0x6e6a62, 0, -0.95, 0, chime);
  const plum = new THREE.Group(); plum.position.set(5.2, 0, -1.0); scene.add(plum); K.cyl(0.12, 0.2, 3.2, 0x45443f, 0, 1.6, 0, plum, 7); const br = K.cyl(0.05, 0.08, 2.0, 0x45443f, -0.6, 3.0, 0, plum, 6); br.rotation.z = 0.9; const blooms = []; for (let i = 0; i < 9; i++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), K.lam(0xf6f4ee)), 20); b.position.set(-1.4 + i * 0.25, 3.2 + 0.4 * Math.sin(i), 0.1 * (i % 3)); plum.add(b); blooms.push(b); }
  K.box(1.0, 0.35, 0.7, 0x55534e, -2.4, 0.68, -3.4, scene); K.cyl(0.2, 0.25, 0.45, 0xd8d6ce, 2.6, 0.73, -3.6, scene, 12);
  const W = K.person(scene, { x: -0.9, z: -1.6, rot: Math.PI + 0.3, coat: 0xe2dfd6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a62, hair: 'bun', eyes: 'oval', brows: 'flat', mouth: 'small', seed: 13611 });
  W.root.position.y = 0.5;
  const book = K.box(0.6, 0.05, 0.45, 0xf6f4ee, 0, 0, 0); W.hold('L', book, { at: [0.2, -0.1, -0.1], rot: [0.3, 0, 0.2] });
  const M = K.person(scene, { x: 1.1, z: -1.2, rot: Math.PI - 0.7, coat: 0x45443f, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'gat', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 13612 });
  const bird = K.bird(scene, { cx: 0, cy: 6.2, cz: -9, rx: 3, rz: 1, s: 0.7 });
  cam.position.set(0, 2.9, 10.2); cam.lookAt(0, 2.3, -1.6);
  return (t, ph) => {
    W.pose({ bob: 0.5, headPitch: 0.3, armL: { fwd: 1.1, elbow: 1.3 }, armR: { fwd: 1.0, out: 0.1, elbow: 1.2 + 0.1 * Math.sin(ph) } });
    M.pose({ lean: 0.12, headPitch: 0.35, headYaw: -0.2 + 0.1 * Math.sin(ph), armR: { fwd: 0.8, elbow: 1.1, point: true }, armL: { fwd: 0.2, elbow: 0.4 } });
    chime.rotation.z = 0.15 * Math.sin(ph); plum.rotation.z = 0.02 * Math.sin(ph); blooms.forEach((b, i) => { b.position.y += 0.002 * Math.sin(ph + i); });
    bird.update(ph);
  };
}
