// 12/12 「숙영낭자전」 장면3: 한옥 섬돌 앞, 한복 여인(rot π, 정면)이 하늘을 우러러 오른손의 옥비녀를 높이 들고, 시아버지(rot π-1.2)와 시어머니(rot π-1.0)가 놀라 물러선다. 처마 풍경·나뭇가지·비녀 흔들림. 폭력 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede6, fog: [0xebeae3, 24, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1224 });
  K.ground(scene, { color: '#dcd9ce', line: '#d2cfc4', tiles: 5, repeat: 5 });
  const h = new THREE.Group(); h.position.set(0, 0, -3.8); scene.add(h);
  K.box(9, 0.7, 2.6, 0x8a867e, 0, 0.35, 0, h); K.box(8.2, 2.4, 0.2, 0xe2dfd6, 0, 1.9, -0.5, h);
  [-3.9, -1.3, 1.3, 3.9].forEach(x => K.cyl(0.12, 0.12, 2.6, 0x45443f, x, 2.0, 0.9, h, 8)); [-2.6, 0, 2.6].forEach(x => K.box(1.6, 1.8, 0.06, 0xd8d6ce, x, 1.7, -0.38, h));
  const rf = K.inked(new THREE.Mesh(new THREE.BoxGeometry(10, 0.4, 3.6), K.lam(0x45443f)), 40); rf.position.set(0, 3.5, 0.2); rf.rotation.x = 0.12; h.add(rf);
  // 섬돌
  [[-0.6, -2.2], [0.6, -2.2]].forEach(([x, z]) => K.box(1.0, 0.3, 0.6, 0x6e6a62, x, 0.15, z, scene));
  const bell = new THREE.Group(); bell.position.set(3.9, 3.2, -2.6); scene.add(bell); K.box(0.02, 0.3, 0.02, 0x2e2e2c, 0, -0.15, 0, bell); K.cyl(0.08, 0.14, 0.25, 0x45443f, 0, -0.4, 0, bell, 8);
  const tree = new THREE.Group(); tree.position.set(-5.4, 0, -1.4); scene.add(tree); K.cyl(0.2, 0.3, 3.2, 0x45443f, 0, 1.6, 0, tree, 7); const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.3, 10, 8), K.lam(0x9a968c)), 50); crown.position.y = 3.8; tree.add(crown);
  K.cyl(0.4, 0.34, 0.9, 0x55534e, 5.0, 0.45, -0.6, scene, 12);
  const W = K.person(scene, { x: 0, z: -0.6, rot: Math.PI, coat: 0xe8e6de, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'long', eyes: 'closed', brows: 'worried', mouth: 'line', seed: 12241 });
  const pin = K.cyl(0.03, 0.03, 0.5, 0x2e2e2c, 0, 0, 0, scene, 6); W.hold('R', pin, { at: [0, -0.05, 0], rot: [0, 0, 0] });
  const F = K.person(scene, { x: 2.7, z: 0.6, rot: Math.PI - 1.2, coat: 0xd2cfc6, outfit: 'durumagi', pants: 0x6e6a62, hair: 'gat', beard: 'beard', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12242, scale: 0.97 });
  const Mo = K.person(scene, { x: -2.6, z: 0.8, rot: Math.PI + 1.0, coat: 0x8a867e, outfit: 'jeogori', skirt: 'chima', skirtC: 0xbcb9b1, hair: 'bun', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 12243, scale: 0.93 });
  cam.position.set(0, 2.8, 8.6); cam.lookAt(0, 1.9, -1.0);
  return (t, ph) => {
    W.pose({ headPitch: 0.45, armR: { fwd: 2.6 + 0.12 * Math.sin(ph), out: 0.15, elbow: 0.1 }, armL: { fwd: 0.4, out: 0.2, elbow: 0.3 } });
    F.pose({ lean: -0.12, armL: { fwd: 1.0, out: 0.3, elbow: 0.5 }, armR: { fwd: 0.6 + 0.2 * Math.sin(ph), elbow: 0.8 } });
    Mo.pose({ lean: -0.1, armL: { fwd: 1.3, elbow: 1.9 }, armR: { fwd: 1.3, elbow: 1.9 }, headTilt: 0.08 * Math.sin(ph) });
    bell.rotation.z = 0.2 * Math.sin(ph * 2); crown.rotation.z = 0.04 * Math.sin(ph);
  };
}
