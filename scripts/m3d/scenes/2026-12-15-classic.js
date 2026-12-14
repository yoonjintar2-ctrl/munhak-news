// 12/15 1분 고전 「치숙」 대표: 1930년대 서울 상점 앞. 셔츠·조끼·앞치마 차림 젊은 점원(rot π, 정면)이 왼손에 빗자루를 쥐고 오른손으로 하소연하듯 손짓. 뒤로 진열창·차양(펄럭)·나무 상자·자전거, 지나가는 새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe8, fog: [0xedebe4, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1503 });
  K.ground(scene, { color: '#e0dcd0', line: '#d6d2c6', tiles: 6, repeat: 6 });
  // 가게 정면
  K.box(8, 4.4, 0.3, 0xe6e3da, 0, 2.2, -3.4, scene);
  K.box(3.0, 2.0, 0.08, 0xf8f7f2, -2.0, 1.9, -3.2, scene); K.box(3.0, 0.1, 0.1, 0x45443f, -2.0, 2.9, -3.15, scene); K.box(0.1, 2.0, 0.1, 0x45443f, -2.0, 1.9, -3.15, scene);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) K.box(0.28, 0.4, 0.25, [0x6e6a62, 0x2e2e2c, 0xa8a59d][(i + j) % 3], -3.2 + j * 0.75, 1.15 + i * 0.6, -3.05, scene); // 진열 상자·병
  K.box(1.4, 2.6, 0.08, 0x55534e, 2.0, 1.3, -3.2, scene); // 문
  K.box(8.2, 0.5, 0.2, 0x45443f, 0, 4.0, -3.2, scene); // 간판 자리(글자 없음)
  const awning = new THREE.Group(); awning.position.set(-2.0, 3.4, -3.1); scene.add(awning); const aw = K.box(3.4, 0.06, 1.2, 0x8a867e, 0, 0, 0.6, awning); aw.rotation.x = 0.35;
  // 나무 상자 더미
  [[2.9, 0.4, -2.2], [3.6, 0.4, -2.0], [3.2, 1.2, -2.1]].forEach(([x, y, z]) => K.box(0.8, 0.8, 0.7, 0x8a867e, x, y, z, scene));
  // 자전거(옆으로 세움)
  const bike = new THREE.Group(); bike.position.set(-3.6, 0, -1.6); bike.rotation.y = 0.3; scene.add(bike);
  [-0.6, 0.6].forEach(x => { const w = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 6, 20), K.lam(0x1e1e1e)); w.position.set(x, 0.45, 0); bike.add(w); });
  K.line([[-0.6, 0.45, 0], [0, 0.9, 0], [0.6, 0.45, 0]], bike); K.line([[0, 0.9, 0], [0.5, 1.1, 0]], bike); K.box(0.3, 0.06, 0.12, 0x2e2e2c, -0.1, 1.0, 0, bike);
  // 물통
  K.cyl(0.3, 0.35, 0.6, 0x55534e, 1.2, 0.3, -2.4, scene, 12);
  // 점원
  const P = K.person(scene, { x: 0.2, z: 0.2, rot: Math.PI, coat: 0x45443f, outfit: 'vest', sleeve: 0xf2f0ea, pants: 0x2e2e2c, hair: 'short', eyes: 'wide', brows: 'up', mouth: 'open', seed: 15031 });
  const apron = K.box(0.9, 1.3, 0.04, 0xd8d6ce, 0, 1.55, -0.62, P.root); // 앞치마(몸 앞, rot π라 -z가 앞)
  const broom = new THREE.Group(); K.cyl(0.035, 0.035, 2.4, 0x55534e, 0, -1.0, 0, broom, 6); const bh = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.6, 8), K.lam(0x8a867e))); bh.position.y = -2.3; broom.add(bh);
  P.hold('L', broom, { at: [0, 0, 0], rot: [0, 0, 0] });
  const bird = K.bird(scene, { cx: 1, cy: 6.5, cz: -10, rx: 4, rz: 1.5, s: 0.7 });
  cam.position.set(0.6, 2.7, 8.6); cam.lookAt(0.3, 2.1, -1.2);
  return (t, ph) => {
    P.pose({ headYaw: 0.15 * Math.sin(ph * 2), headTilt: 0.1 * Math.sin(ph), armL: { fwd: 0.5, out: 0.15, elbow: 0.5 }, armR: { fwd: 1.3 + 0.3 * Math.sin(ph * 2), out: 0.5 + 0.2 * Math.sin(ph * 2 + 1), elbow: 0.8 } });
    awning.rotation.x = 0.04 * Math.sin(ph * 2); bird.update(ph);
  };
}
