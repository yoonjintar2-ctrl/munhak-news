// 12/7 「배비장전」 장면3: 등잔불 방 안. 애랑(왼쪽, rot -2.0 → 오른쪽 앞, 궤 쪽)이 큰 나무 궤짝 뚜껑을 내리닫고, 오른쪽 창호 문 밖 상투 튼 방자(rot +π/2+0.4 → 왼쪽)가 몽둥이를 들고 문을 두드린다. 궤 틈으로 갓끈. 등잔불·문 떨림·뚜껑 덜컹. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe4e2da, fog: [0xe0ded6, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1277 });
  K.ground(scene, { color: '#d6d1c2', line: '#cac5b6', tiles: 6, repeat: 6 });
  // 궤짝
  const chest = K.box(2.2, 1.1, 1.2, 0x6e6a62, -0.6, 0.55, -1.2, scene);
  [-1.5, 0.3].forEach(x => K.box(0.12, 1.12, 1.22, 0x2e2e2c, x, 0.55, -1.2, scene));
  const lidG = new THREE.Group(); lidG.position.set(-0.6, 1.1, -1.8); scene.add(lidG); K.box(2.25, 0.16, 1.25, 0x55534e, 0, 0.08, 0.6, lidG);
  K.line([[-0.2, 1.1, -0.6], [-0.15, 0.7, -0.55], [-0.25, 0.4, -0.52]], scene);
  // 창호 문(오른쪽) + 문살
  const door = new THREE.Group(); door.position.set(3.2, 0, -1.5); scene.add(door);
  K.box(0.1, 3.4, 2, 0xf2f0ea, 0, 1.7, 0, door); for (let i = -2; i <= 2; i++) K.box(0.12, 3.4, 0.04, 0x45443f, 0, 1.7, i * 0.4, door); for (let j = 0; j < 6; j++) K.box(0.12, 0.04, 2, 0x45443f, 0, 0.3 + j * 0.6, 0, door);
  // 방자(문 밖 오른쪽)
  const S = K.person(scene, { x: 4.1, z: -1.2, rot: Math.PI / 2 + 0.5, coat: 0x3a3a38, outfit: 'vest', sleeve: 0x8a867e, hair: 'topknot', eyes: 'narrow', brows: 'stern', mouth: 'open', beard: 'beard', seed: 12082 });
  const club = K.cyl(0.06, 0.09, 1.3, 0x2e2e2c, 0, 0, 0, scene, 8); S.hold('R', club, { at: [0, -0.3, 0], rot: [0.3, 0, 0] });
  // 애랑
  const A = K.person(scene, { x: -2.6, z: -0.9, rot: -2.0, coat: 0xd8d6ce, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'bun', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 12083 });
  // 등잔 + 병풍
  K.cyl(0.06, 0.06, 1.1, 0x2e2e2c, 1.3, 0.55, -2.6, scene, 8); const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 8), K.lam(0xfbfaf6)), 30); flame.position.set(1.3, 1.3, -2.6); scene.add(flame);
  for (let i = 0; i < 4; i++) { const p = K.box(1, 2.4, 0.06, 0xe6e4de, -3.5 + i * 0.95, 1.2, -4 + (i % 2) * 0.25, scene); p.rotation.y = (i % 2 ? -0.25 : 0.25); }
  cam.position.set(0.4, 3.2, 7); cam.lookAt(0.2, 1.3, -1.4);
  return (t, ph) => {
    const knock = Math.max(0, Math.sin(ph * 6));
    lidG.rotation.x = -0.35 * (1 - K.win(ph, 0.25, 0.95, 0.1));
    A.pose({ lean: 0.15, headYaw: -0.7, armL: { fwd: 1.0, elbow: 0.4 }, armR: { fwd: 1.1, elbow: 0.3 } });
    S.pose({ lean: 0.05, headPitch: 0.1, armR: { fwd: 1.5 + 0.4 * knock, elbow: 0.5 }, armL: { fwd: 0.8, elbow: 1.0 } });
    door.position.x = 3.2 + 0.03 * knock;
    flame.scale.set(1, 1 + 0.3 * Math.sin(ph * 6), 1);
  };
}
