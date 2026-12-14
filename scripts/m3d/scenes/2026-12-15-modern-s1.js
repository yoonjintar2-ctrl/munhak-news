// 12/15 「해산바가지」 장면1: 한밤중 아파트 거실(밤이라 조금 어둡게). 잠옷 차림 흰 머리 시어머니(가운데, rot π-0.4)가 두 손을 더듬듯 내밀고 헤매고, 카디건 며느리(오른쪽 방문 앞, rot π/2+0.4 → 왼쪽)가 지쳐 바라본다. 탁상시계, 소파, 창밖 가로등 깜박임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xd8d6d0, fog: [0xd4d2cc, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1508 });
  K.ground(scene, { color: '#cfcac0', line: '#c6c1b7', tiles: 8, repeat: 8 });
  K.box(16, 9, 0.2, 0xd8d5cc, 0, 4.5, -3.2, scene);
  // 창·창밖 가로등
  K.box(2.6, 2.0, 0.05, 0x8a867e, -2.6, 2.4, -3.08, scene); [-2.6].forEach(x => K.box(0.08, 2.0, 0.1, 0x45443f, x, 2.4, -3.02, scene)); K.box(2.7, 0.08, 0.1, 0x45443f, -2.6, 3.4, -3.02, scene); K.box(2.7, 0.08, 0.1, 0x45443f, -2.6, 1.4, -3.02, scene);
  K.cyl(0.03, 0.03, 1.4, 0x2e2e2c, -3.2, 2.0, -3.1, scene, 5); const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), K.flat(0xfbfaf6)); lampL.position.set(-3.2, 2.75, -3.1); scene.add(lampL);
  // 소파
  K.box(2.8, 0.6, 1.0, 0x6e6a62, -2.4, 0.5, -2.2, scene); K.box(2.8, 0.9, 0.3, 0x55534e, -2.4, 1.1, -2.65, scene); [-3.75, -1.05].forEach(x => K.box(0.3, 0.8, 1.0, 0x55534e, x, 0.6, -2.2, scene));
  // 탁자·탁상시계
  K.box(1.2, 0.5, 0.6, 0x45443f, -2.4, 0.25, -0.9, scene); K.box(0.35, 0.4, 0.15, 0x8a867e, -2.4, 0.7, -0.9, scene); K.cyl(0.12, 0.12, 0.03, 0xf6f4ee, -2.4, 0.75, -0.82, scene, 14).rotation.x = Math.PI / 2;
  // 방문(열림)
  K.box(1.4, 3.0, 0.1, 0x6e6a62, 3.2, 1.5, -3.05, scene); const door = new THREE.Group(); door.position.set(2.5, 0, -2.95); scene.add(door); K.box(1.3, 2.9, 0.08, 0xbcb9b1, 0.65, 1.45, 0, door); door.rotation.y = -1.1;
  // 액자
  K.box(0.9, 0.7, 0.05, 0x45443f, 0.6, 3.0, -3.05, scene); K.box(0.75, 0.55, 0.02, 0xd8d6ce, 0.6, 3.0, -3.01, scene);
  // 시어머니
  const M = K.person(scene, { x: 0.0, z: -0.6, rot: Math.PI - 0.4, coat: 0xe8e6e0, outfit: 'longcoat', pants: 0xd8d6ce, hair: 'bun', hairC: 0x8a867e, eyes: 'wide', brows: 'worried', mouth: 'open', seed: 15081, scale: 0.9 });
  // 며느리
  const W = K.person(scene, { x: 2.8, z: -1.6, rot: Math.PI / 2 + 0.5, coat: 0x45443f, outfit: 'longcoat', skirt: 'long', skirtC: 0x2e2e2c, hair: 'long', eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 15082 });
  cam.position.set(0.4, 3.1, 6.8); cam.lookAt(0.2, 1.9, -1.2);
  return (t, ph) => {
    M.pose({ headYaw: 0.4 * Math.sin(ph), headPitch: -0.05, lean: 0.05, armL: { fwd: 1.1 + 0.2 * Math.sin(ph * 2), out: 0.25, elbow: 0.4 }, armR: { fwd: 1.0 + 0.2 * Math.sin(ph * 2 + 1.5), out: 0.2, elbow: 0.5 } });
    W.pose({ headTilt: 0.2, headPitch: 0.1, armL: { fwd: 1.2, out: 0.1, elbow: 1.9 }, armR: { fwd: 0.3, elbow: 0.4 } });
    lampL.scale.setScalar(1 + 0.25 * K.win(ph, 0.3, 0.4, 0.03));
  };
}
