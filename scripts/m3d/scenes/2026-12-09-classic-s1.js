// 12/9 「장화홍련전」 장면1: 등잔불 안방. 자리에 누운 어머니 장씨(lay, 왼쪽 안)가 손을 뻗고, 저고리·치마 두 딸(앉음 bob -0.9, rot 2.6/2.9 → 어머니 쪽)이 머리맡에서 손을 잡는다. 문간 갓 쓴 배좌수(오른쪽, rot π-0.8 → 왼쪽 앞)가 고개 숙임. 등잔불·문 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe2e0d8, fog: [0xdedcd4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1293 });
  K.ground(scene, { color: '#d6d1c2', line: '#cac5b6', tiles: 6, repeat: 6 });
  // 요·이불
  K.box(1.6, 0.2, 3.4, 0xe6e4de, -1.6, 0.1, -2.6, scene); const quilt = K.box(1.7, 0.2, 2.0, 0x8a867e, -1.6, 0.3, -1.6, scene);
  K.box(0.7, 0.25, 0.4, 0xf2f0ea, -1.6, 0.35, -4.1, scene);
  // 어머니(누움)
  const M = K.person(scene, { x: 0, z: 0, coat: 0xd8d6ce, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a62, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 12096 });
  const lay = new THREE.Group(); lay.position.set(-1.6, 0.5, -0.7); lay.rotation.x = -Math.PI / 2; lay.scale.setScalar(0.9); scene.add(lay); scene.remove(M.root); lay.add(M.root); M.root.position.set(0, 0, 0); M.root.rotation.set(0, Math.PI, 0);
  // 두 딸
  const A = K.person(scene, { x: 0.0, z: -2.9, rot: Math.PI / 2 + 0.2, scale: 0.8, coat: 0xeeece6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x2e2e2c, hair: 'braid', eyes: 'oval', brows: 'worried', mouth: 'frown', seed: 12097 });
  const B = K.person(scene, { x: 0.4, z: -1.6, rot: Math.PI / 2 + 0.5, scale: 0.7, coat: 0xb0aea6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'bob', eyes: 'closed', brows: 'worried', mouth: 'open', seed: 12098 });
  // 문·아버지
  K.box(0.2, 4, 0.3, 0x45443f, 2.6, 2, -2.8, scene); K.box(0.2, 4, 0.3, 0x45443f, 4.2, 2, -2.8, scene); K.box(1.8, 0.2, 0.3, 0x45443f, 3.4, 4, -2.8, scene);
  const door = K.box(1.5, 3.8, 0.08, 0xeeece6, 4.3, 1.9, -2.1, scene); door.rotation.y = -1.1;
  const F = K.person(scene, { x: 3.3, z: -2.2, rot: Math.PI - 0.8, coat: 0xd8d6ce, outfit: 'durumagi', hair: 'gat', eyes: 'closed', brows: 'worried', mouth: 'line', beard: 'beard', seed: 12099 });
  // 등잔·약사발·반닫이
  K.cyl(0.25, 0.3, 0.1, 0x2e2e2c, 1.4, 0.05, -0.2, scene, 12); K.cyl(0.05, 0.05, 1.0, 0x2e2e2c, 1.4, 0.55, -0.2, scene, 8); K.cyl(0.2, 0.12, 0.15, 0x45443f, 1.4, 1.1, -0.2, scene, 12);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 8), K.lam(0xfbfaf6)), 30); flame.position.set(1.4, 1.33, -0.2); scene.add(flame);
  K.cyl(0.22, 0.15, 0.18, 0xe6e4de, -0.4, 0.09, -0.8, scene, 12);
  K.box(2.2, 1.2, 0.8, 0x55534e, -4.4, 0.6, -5.4, scene); K.box(2.3, 0.08, 0.85, 0x2e2e2c, -4.4, 1.22, -5.4, scene);
  cam.position.set(1.0, 4.4, 5.4); cam.lookAt(-0.2, 1.0, -2.6);
  return (t, ph) => {
    M.pose({ headYaw: -0.3, armL: { fwd: 0.2, elbow: 0.2 }, armR: { fwd: 0.9 + 0.1 * Math.sin(ph), out: -0.4, elbow: 0.3 } });
    A.pose({ bob: -0.75, lean: 0.25, headPitch: 0.3, armL: { fwd: 1.0 + 0.1 * Math.sin(ph), elbow: 0.4 }, armR: { fwd: 1.0, elbow: 0.6 } });
    B.pose({ bob: -0.65, lean: 0.15, headPitch: 0.2 + 0.08 * Math.sin(ph * 2), armL: { fwd: 1.1, elbow: 1.8 }, armR: { fwd: 1.1, elbow: 1.8 } });
    F.pose({ headPitch: 0.4, lean: 0.1, armL: { fwd: 0.3, elbow: 0.8 }, armR: { fwd: 0.3, elbow: 0.8 } });
    flame.scale.set(1, 1 + 0.35 * Math.sin(ph * 6), 1);
    door.rotation.y = -1.1 + 0.06 * Math.sin(ph);
  };
}
