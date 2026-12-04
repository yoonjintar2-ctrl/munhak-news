// 12/5 「운영전」 장면2: 대군의 사랑방. 두루마기의 젊은 선비 김 진사가 낮은 서안 앞에 앉아 붓으로 시를 쓰고, 곁에 무릎 꿇은 궁녀 운영이 벼루를 받치고 살며시 바라본다. 촛불·창밖 매화 가지 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae2, fog: [0xe8e6de, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1209 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 5, repeat: 5 });
  // 병풍(여섯 폭)
  for (let i = 0; i < 6; i++) { const p = K.box(0.9, 2.6, 0.06, i % 2 ? 0xd2cec4 : 0xc8c4ba, -3.4 + i * 0.88, 1.3, -4.2 + (i % 2) * 0.12, scene); K.line([[-3.6 + i * 0.88, 0.6, -4.1], [-3.2 + i * 0.88, 1.9, -4.1]], scene); }
  // 서안 + 종이 + 촛대
  K.box(2.2, 0.55, 0.9, 0x45443f, 0, 0.5, -1.8, scene); K.box(1.0, 0.02, 0.7, 0xf6f4ee, 0, 0.79, -1.8, scene);
  K.cyl(0.12, 0.18, 0.6, 0x55534e, 0.9, 1.1, -1.9, scene, 8); const flame = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), K.flat(0xffffff)); flame.position.set(0.9, 1.55, -1.9); scene.add(flame);
  // 창(오른쪽 벽 쪽) + 매화 가지
  K.box(2.2, 1.8, 0.1, 0xf2f0ea, 3.6, 2.4, -4.3, scene); for (let i = 0; i < 3; i++) K.box(0.05, 1.8, 0.12, 0x55534e, 2.9 + i * 0.7, 2.4, -4.25, scene);
  const branch = new THREE.Group(); branch.position.set(4.6, 3.3, -4.5); scene.add(branch); K.line([[0, 0, 0], [-1.2, -0.4, 0], [-2.0, -0.2, 0]], branch); K.line([[-1.2, -0.4, 0], [-1.6, -0.9, 0]], branch);
  [[-1.2, -0.4], [-2.0, -0.2], [-1.6, -0.9], [-0.6, -0.2]].forEach(([x, y]) => { const b = new THREE.Mesh(new THREE.CircleGeometry(0.1, 6), K.flat(0xffffff)); b.position.set(x, y, 0.05); branch.add(b); });
  // 방석 둘
  K.box(1.2, 0.12, 1.2, 0x8a867e, 0, 0.06, -2.7, scene); K.box(1.0, 0.12, 1.0, 0x6e6a62, 1.7, 0.06, -2.2, scene);
  const Kj = K.person(scene, { x: 0, z: -2.7, rot: Math.PI, coat: 0xe2ded4, pants: 0x8a867e, outfit: 'durumagi', hair: 'gat', eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 12091 });
  Kj.root.position.y = -0.95;
  const U = K.person(scene, { x: 1.7, z: -2.2, rot: Math.PI / 2 + 0.5, coat: 0x45443f, outfit: 'jeogori', skirt: 'chima', skirtC: 0x9a968c, hair: 'bun', eyes: 'oval', brows: 'up', mouth: 'small', seed: 12092 });
  U.root.position.y = -0.85;
  const ink = K.box(0.4, 0.1, 0.6, 0x1e1e1e, 0, 0, 0, scene); U.hold('L', ink, { at: [0, -0.1, -0.1] });
  const brush = K.cyl(0.03, 0.02, 0.6, 0x1e1e1e, 0, 0, 0, scene, 6); Kj.hold('R', brush, { at: [0, -0.15, 0] });
  cam.position.set(0.8, 3.0, 5.2); cam.lookAt(0.6, 1.2, -2.2);
  return (t, ph) => {
    const s = Math.sin(ph * 2), w = K.win(ph, 0.35, 0.8, 0.1);
    Kj.pose({ lean: 0.3, headPitch: 0.25, armR: { fwd: 1.0 + 0.1 * s, elbow: 0.8 }, armL: { fwd: 0.4, elbow: 0.9 } });
    U.pose({ lean: 0.1, headYaw: 0.5 * w, headTilt: 0.1, armL: { fwd: 1.2, elbow: 0.7 }, armR: { fwd: 0.6, elbow: 1.0 } });
    flame.scale.set(1, 1.6 + 0.4 * Math.sin(ph * 8), 1);
    branch.rotation.z = 0.06 * Math.sin(ph);
  };
}
