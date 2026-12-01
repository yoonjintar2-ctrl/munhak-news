// 12/2 오늘의 시 「그날이 오면」: 새벽빛 종로 큰길. 두루마기 청년이 큰 북을 등에 메고 오른쪽 앞(+x, 카메라 쪽)으로 앞장서 걷고, 저고리·치마 여인과 학생모 소년이 두 팔을 들어 환호. 뒤에 종각(큰 종 흔들림), 먼 산, 까마귀 두 마리. 진행 방향 +x·카메라 쪽, 청년 rot π+0.6
export const secs = 3;
export const opts = { bg: 0xeae7e0, fog: [0xe6e3dc, 40, 120] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1202 });
  K.ground(scene, { color: '#d8d4ca', line: '#ccc8be', tiles: 6, repeat: 6 });
  // 종각: 기단 + 기둥 4 + 지붕 + 큰 종(흔들림)
  const bx = -6.5, bz = -6;
  K.box(5, 0.8, 4, 0xb0aca4, bx, 0.4, bz, scene);
  [[-2, -1.6], [2, -1.6], [-2, 1.6], [2, 1.6]].forEach(([x, z]) => K.cyl(0.18, 0.2, 4.2, 0x55534e, bx + x, 2.9, bz + z, scene, 10));
  const roof = K.cyl(0.4, 4.2, 1.6, 0x3a3936, bx, 5.8, bz, scene, 4); roof.rotation.y = Math.PI / 4; roof.scale.z = 0.8;
  K.box(5.2, 0.25, 4.2, 0x45443f, bx, 5.0, bz, scene);
  const bell = new THREE.Group(); bell.position.set(bx, 4.85, bz); scene.add(bell);
  K.cyl(0.05, 0.05, 0.5, 0x2a2a28, 0, -0.25, 0, bell, 6); K.cyl(0.55, 0.95, 1.9, 0x6e6c66, 0, -1.4, 0, bell, 20); K.cyl(0.97, 0.97, 0.12, 0x45443f, 0, -2.3, 0, bell, 20);
  // 길가 가게(글자 없음)·전봇대·지게
  [[5.5, -7, 3.2], [9.2, -7.5, 3.6]].forEach(([x, z, h], i) => { K.box(3.4, h, 2.4, [0xc8c4bb, 0xb0aca4][i], x, h / 2, z, scene); K.box(3.8, 0.3, 2.8, 0x45443f, x, h + 0.15, z, scene); K.box(1.2, 1.8, 0.1, 0x55534e, x - 0.6, 0.9, z + 1.25, scene); });
  K.cyl(0.12, 0.14, 7.5, 0x55534e, 2.6, 3.75, -4.5, scene, 8); K.box(1.6, 0.1, 0.1, 0x45443f, 2.6, 7.0, -4.5, scene);
  K.line([[2.6, 7.0, -4.5], [12, 6.4, -6]], scene); K.line([[2.6, 7.0, -4.5], [-12, 6.6, -5]], scene);
  const jige = K.box(0.7, 2.0, 0.5, 0x8a8782, 4.6, 1.0, -2.6, scene); jige.rotation.z = 0.15; K.box(0.9, 0.7, 0.6, 0x6e6c66, 4.6, 0.9, -2.3, scene);
  // 청년 + 북(등에)
  const M = K.person(scene, { x: -0.4, z: 0.8, rot: Math.PI + 0.6, coat: 0xe8e6e0, outfit: 'durumagi', hair: 'short', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12021 });
  const drum = new THREE.Group(); drum.position.set(0, 0.6, 0.75); M.torso.add(drum);
  const db = K.cyl(0.85, 0.85, 1.2, 0x6e6c66, 0, 0, 0, drum, 20); db.rotation.x = Math.PI / 2;
  [-0.62, 0.62].forEach(z => { const s = K.cyl(0.88, 0.88, 0.06, 0xf2f0ea, 0, 0, z, drum, 20); s.rotation.x = Math.PI / 2; });
  const stick = K.box(0.07, 0.07, 1.0, 0x2a2a28, 0, 0, 0, new THREE.Group()); M.hold('R', stick.parent, { at: [0, -0.15, 0.2], rot: [0.6, 0, 0] });
  // 여인(저고리·층치마 대신 한복 치마) + 소년(학생모)
  const W = K.person(scene, { x: 2.2, z: -1.6, rot: Math.PI - 0.3, coat: 0xf0eee8, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'braid', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12022, scale: 0.92 });
  const B = K.person(scene, { x: -3.8, z: -0.6, rot: Math.PI + 0.3, coat: 0x3a3936, outfit: 'coat', hair: 'cap', eyes: 'wide', brows: 'flat', mouth: 'open', seed: 12023, scale: 0.75 });
  const crows = [K.bird(scene, { cx: -2, cy: 9.5, cz: -10, rx: 7, rz: 3, s: 0.9 }), K.bird(scene, { cx: 3, cy: 10.5, cz: -12, rx: 8, rz: 3, s: 0.8 })];
  cam.position.set(0.6, 3.4, 9.2); cam.lookAt(-0.6, 3.0, -2);
  return (t, ph) => {
    const s = Math.sin(ph * 2), c = Math.cos(ph * 2);
    M.pose({ bob: 0.06 * Math.abs(Math.sin(ph * 4)), lean: 0.08, headPitch: -0.15, armR: { fwd: 1.4 + 0.5 * s, elbow: 1.0, out: 0.2 }, armL: { fwd: 0.4 - 0.3 * s, elbow: 0.3 } });
    W.pose({ bob: 0.05 * Math.max(0, s), headPitch: -0.25, armL: { fwd: 2.6, elbow: 0.2, out: 0.35 + 0.15 * s }, armR: { fwd: 2.6, elbow: 0.2, out: 0.35 + 0.15 * s } });
    B.pose({ bob: 0.08 * Math.max(0, c), headPitch: -0.2, armR: { fwd: 2.8, elbow: 0.1, out: 0.2 + 0.2 * c }, armL: { fwd: 0.3, elbow: 0.4 } });
    bell.rotation.z = 0.12 * Math.sin(ph * 2); bell.rotation.x = 0.04 * Math.cos(ph * 2);
    crows.forEach((b, i) => b.update(ph, i * 2.5));
  };
}
