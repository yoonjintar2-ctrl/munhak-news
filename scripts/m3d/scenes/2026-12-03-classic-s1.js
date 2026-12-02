// 12/3 「꺼삐딴 리」 장면①(after 1): 일제강점기 양옥 응접실. 양복 차림 이인국(rot π-0.4, 카메라 쪽 비스듬히)이 벽의 표창 액자를 흐뭇하게 올려다보며 가리키고, 저고리·치마 아내(rot π+0.5)와 검은 교복·학생모 아들(작게)이 소파 곁에 서 있다. 축음기 판 돎·커튼 흔들림·괘종 추. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1931 });
  K.ground(scene, { color: '#d2cec4', line: '#c8c4ba', tiles: 8, repeat: 4 });
  // 표창 액자(글자 없이 도형)
  K.box(2.4, 1.6, 0.12, 0x2a2a28, -1.0, 5.6, -6.7, scene); K.box(2.1, 1.3, 0.14, 0xfbfaf6, -1.0, 5.6, -6.66, scene); const seal = new THREE.Mesh(new THREE.CircleGeometry(0.22, 16), K.flat(0x55534e)); seal.position.set(-0.3, 5.2, -6.58); scene.add(seal);
  // 커튼(창 x≈6)
  const curt = []; [3.3, 8.7].forEach(x => { const c = K.box(1.0, 4.4, 0.15, 0xb0aca4, x, 4.9, -6.5, scene); curt.push(c); });
  // 소파·탁자·축음기
  K.box(4.2, 1.0, 1.6, 0x55534e, -4.0, 0.5, -4.6, scene); K.box(4.2, 1.4, 0.4, 0x55534e, -4.0, 1.3, -5.3, scene); [-6.2, -1.8].forEach(x => K.box(0.4, 1.4, 1.6, 0x45443f, x, 0.9, -4.6, scene));
  K.box(1.8, 0.12, 1.0, 0x45443f, 3.0, 1.6, -3.2, scene); K.cyl(0.1, 0.1, 1.5, 0x2a2a28, 3.0, 0.8, -3.2, scene, 8);
  K.box(0.8, 0.4, 0.8, 0x55534e, 3.0, 1.86, -3.2, scene); const rec = K.cyl(0.32, 0.32, 0.03, 0x1e1e1e, 3.0, 2.08, -3.2, scene, 20);
  const horn = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.2, 16, 1, true), K.lam(0x8a8782, { side: THREE.DoubleSide })), 40); horn.position.set(3.3, 2.7, -3.4); horn.rotation.set(0.3, 0, -0.9); scene.add(horn);
  // 괘종시계
  K.box(0.9, 2.8, 0.5, 0x45443f, -7.6, 3.8, -6.5, scene); const pend = new THREE.Group(); pend.position.set(-7.6, 3.6, -6.2); scene.add(pend); K.cyl(0.02, 0.02, 0.9, 0x1e1e1e, 0, -0.45, 0, pend, 4); K.cyl(0.14, 0.14, 0.05, 0xd8d6d0, 0, -0.95, 0, pend, 12).rotation.x = Math.PI / 2;
  const L = K.person(scene, { x: 0.4, z: -3.2, rot: Math.PI - 0.4, coat: 0x2a2a28, outfit: 'suit', hair: 'short', glasses: true, beard: 'mustache', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 19311 });
  const W = K.person(scene, { x: -2.4, z: -3.0, rot: Math.PI + 0.5, coat: 0xe6e2da, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'bun', eyes: 'dot', brows: 'worried', mouth: 'small', seed: 19312, scale: 0.9 });
  const B = K.person(scene, { x: -1.0, z: -2.2, rot: Math.PI + 0.3, coat: 0x1e1e1e, outfit: 'coat', hair: 'cap', eyes: 'oval', brows: 'flat', mouth: 'line', seed: 19313, scale: 0.68 });
  cam.position.set(-0.6, 4.0, 4.0); cam.lookAt(-0.8, 3.3, -3.4);
  return (t, ph) => {
    const s = Math.sin(ph * 2), g = K.win(ph, 0.15, 0.8, 0.12);
    L.pose({ headYaw: 0.5, headPitch: -0.35, armL: { fwd: 1.6 + 0.4 * g, elbow: 0.3, out: 0.1, point: true }, armR: { fwd: 0.3, elbow: 1.2 } });
    W.pose({ headYaw: -0.3 + 0.15 * s, headPitch: 0.15, armL: { fwd: 0.7, elbow: 1.4 }, armR: { fwd: 0.7, elbow: 1.4 } });
    B.pose({ headYaw: -0.6 * g, headPitch: -0.2, armL: { fwd: 0.1 }, armR: { fwd: 0.1 } });
    rec.rotation.y = ph * 3; horn.rotation.z = -0.9 + 0.02 * s;
    curt.forEach((c, i) => { c.rotation.z = 0.04 * Math.sin(ph * 2 + i); c.position.y = 4.9; });
    pend.rotation.z = 0.3 * Math.sin(ph * 2);
  };
}
