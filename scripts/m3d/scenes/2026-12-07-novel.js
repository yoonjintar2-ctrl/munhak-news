// 12/7 「술 권하는 사회」: 1920년대 서울 한옥 방, 새벽. 등잔불 아래 저고리·치마의 아내(왼쪽, rot -2.2 → 오른쪽 앞, 문 쪽)가 바느질감을 든 채 돌아보고, 오른쪽 문간에 양복 차림 남편(rot 2.1 → 왼쪽 앞, 아내 쪽)이 문설주를 붙잡고 비틀거린다. 등잔불·창밖 달·남편 몸 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe2e0d8, fog: [0xdedcd4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1272 });
  K.ground(scene, { color: '#d4cfc0', line: '#c8c3b4', tiles: 6, repeat: 6 });
  // 뒤 벽 창(달)
  K.box(2.6, 2, 0.1, 0x45443f, -2.5, 3.4, -5.9, scene); K.box(2.4, 1.8, 0.12, 0x8a867e, -2.5, 3.4, -5.85, scene);
  for (let i = -1; i <= 1; i++) K.box(0.05, 1.8, 0.14, 0x45443f, -2.5 + i * 0.6, 3.4, -5.8, scene);
  const moon = K.inked(new THREE.Mesh(new THREE.CircleGeometry(0.3, 20), K.flat(0xfbfaf6)), 40); moon.position.set(-2.1, 3.8, -5.75); scene.add(moon);
  // 오른쪽 문(열림) + 문설주
  K.box(0.2, 4, 0.3, 0x45443f, 3.2, 2, -2.5, scene); K.box(0.2, 4, 0.3, 0x45443f, 4.8, 2, -2.5, scene); K.box(1.8, 0.2, 0.3, 0x45443f, 4, 4, -2.5, scene);
  const door = K.box(1.5, 3.8, 0.08, 0xd8d6ce, 4.9, 1.9, -1.8, scene); door.rotation.y = -1.2;
  // 바느질 상·반짇고리·이불·등잔
  K.box(1.6, 0.5, 0.9, 0x55534e, -1.5, 0.25, -1.2, scene); K.box(0.6, 0.25, 0.4, 0x8a867e, -1.3, 0.62, -1.3, scene);
  K.box(2.4, 0.4, 1.2, 0xc8c6be, -3.6, 0.2, -3.6, scene); K.box(2.4, 0.3, 1.2, 0xe6e4de, -3.6, 0.55, -3.6, scene);
  K.cyl(0.25, 0.3, 0.1, 0x2e2e2c, 0.6, 0.55, 0.6, scene, 12); K.cyl(0.06, 0.06, 0.9, 0x2e2e2c, 0.6, 1.0, 0.6, scene, 8); K.cyl(0.18, 0.14, 0.18, 0x45443f, 0.6, 1.5, 0.6, scene, 12);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 8), K.lam(0xfbfaf6)), 30); flame.position.set(0.6, 1.75, 0.6); scene.add(flame);
  const glow = new THREE.PointLight(0xffffff, 0.6, 8); glow.position.set(0.6, 2, 0.8); scene.add(glow);
  // 아내
  const W = K.person(scene, { x: -1.6, z: 0.1, rot: -2.2, coat: 0xd8d6ce, outfit: 'jeogori', skirt: 'chima', skirtC: 0x3a3a38, hair: 'bun', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 12073 });
  const cloth = K.box(0.6, 0.4, 0.04, 0xf6f4ee, 0, 0, 0, scene); W.hold('L', cloth, { at: [0, -0.15, -0.05], rot: [0.4, 0, 0] });
  // 남편
  const H = K.person(scene, { x: 3.3, z: -1.6, rot: 2.1, coat: 0x2e2e2c, outfit: 'suit', hair: 'short', eyes: 'narrow', brows: 'flat', mouth: 'open', seed: 12074 });
  cam.position.set(0.6, 3.2, 7.4); cam.lookAt(0.6, 1.8, -1.5);
  return (t, ph) => {
    const sway = Math.sin(ph);
    W.pose({ headYaw: 0.2, headPitch: 0.05, armL: { fwd: 0.9, elbow: 1.2 }, armR: { fwd: 0.4 + 0.3 * K.win(ph, 0.3, 0.7), elbow: 1.0 } });
    H.pose({ lean: 0.08 + 0.06 * sway, torsoYaw: 0.1 * sway, headTilt: 0.25 * sway, headPitch: 0.2, armR: { fwd: 1.4, out: 0.6, elbow: 0.4 }, armL: { fwd: 0.3, out: 0.3 + 0.2 * Math.sin(ph * 2), elbow: 0.8 } });
    flame.scale.set(1, 1 + 0.3 * Math.sin(ph * 6), 1); flame.rotation.z = 0.15 * Math.sin(ph * 3);
    door.rotation.y = -1.2 + 0.08 * Math.sin(ph);
  };
}
