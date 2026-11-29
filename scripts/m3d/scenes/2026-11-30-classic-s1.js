// 11/30 「B사감과 러브레터」 장면①(after 1): 사감실(밝은 벽). 안경·쪽머리·긴 치마의 사감이 책상 앞에 서서 편지를 높이 쳐들고 꾸짖고, 맞은편 단발머리 여학생(저고리·주름치마)이 두 손으로 얼굴을 가린다. 벽시계 추·창가 커튼 흔들림, 책상 위 편지 더미. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe6e4de, fog: [0xe2e0da, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d2cec4', line: '#c8c4ba', tiles: 8, repeat: 4 });
  K.box(40, 10, 0.3, 0xebe9e3, 0, 5, -6, scene);
  // 창 + 커튼
  K.box(3.2, 2.6, 0.08, 0xfbfaf6, -4.2, 4.2, -5.82, scene); K.box(0.12, 2.6, 0.12, 0x55534e, -4.2, 4.2, -5.76, scene); K.box(3.2, 0.12, 0.12, 0x55534e, -4.2, 4.2, -5.76, scene);
  const curt = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 3.2, 3, 8), new THREE.MeshLambertMaterial({ color: 0xc8c4bb, side: THREE.DoubleSide })); curt.position.set(-2.4, 4.0, -5.6); scene.add(curt); const cb = curt.geometry.attributes.position.array.slice();
  // 벽시계(추) + 십자 액자 + 책장
  K.box(1.0, 2.2, 0.3, 0x45443f, 1.2, 5.4, -5.75, scene); K.cyl(0.38, 0.38, 0.08, 0xfbfaf6, 1.2, 6.0, -5.55, scene, 18).rotation.x = Math.PI / 2;
  const pend = new THREE.Group(); pend.position.set(1.2, 5.4, -5.5); scene.add(pend); K.box(0.04, 0.8, 0.04, 0x2a2a28, 0, -0.4, 0, pend); K.cyl(0.14, 0.14, 0.05, 0xb0aca4, 0, -0.85, 0, pend, 12).rotation.x = Math.PI / 2;
  K.box(0.12, 0.9, 0.06, 0x3a3936, 3.6, 6.0, -5.8, scene); K.box(0.6, 0.12, 0.06, 0x3a3936, 3.6, 6.2, -5.8, scene);
  K.box(2.4, 4.0, 0.8, 0x8a8782, 5.6, 2.0, -5.3, scene); for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) K.box(0.25, 0.9, 0.6, [0x45443f, 0x6e6c66, 0x3a3936][(i + j) % 3], 4.7 + i * 0.35, 0.8 + j * 1.2, -5.2, scene);
  // 책상 + 편지 더미
  K.box(3.0, 0.12, 1.4, 0x6e6c66, -0.6, 1.8, -3.0, scene); [[-1.9, -0.6], [0.7, -0.6], [-1.9, 0.6], [0.7, 0.6]].forEach(([x, z]) => K.box(0.1, 1.8, 0.1, 0x2a2a28, -0.6 + x + 0.6, 0.9, -3.0 + z, scene));
  for (let i = 0; i < 5; i++) { const l = K.box(0.55, 0.03, 0.38, 0xfbfaf6, -1.2 + (i % 3) * 0.2, 1.88 + i * 0.03, -3.0 + (i % 2) * 0.1, scene); l.rotation.y = i * 0.4; }
  // 사감: 안경, 쪽머리, 조끼+긴 치마
  const B = K.person(scene, { x: -1.6, z: -4.1, rot: Math.PI + 0.75, coat: 0x3a3936, outfit: 'vest', sleeve: 0xd8d4cc, skirt: 'pencil', skirtC: 0x2a2a28, hair: 'bun', glasses: true, eyes: 'narrow', brows: 'stern', mouth: 'open', seed: 11306 });
  const ltr = K.box(0.5, 0.34, 0.02, 0xfbfaf6, 0, 0, 0, new THREE.Group()); B.hold('R', ltr.parent, { at: [0, -0.12, 0.05], rot: [0, 0, 0] });
  // 학생: 단발, 저고리 + 주름치마
  const S = K.person(scene, { x: 1.6, z: -1.6, rot: Math.PI / 2 - 0.5, coat: 0xd0ccc4, outfit: 'jeogori', skirt: 'pleat', skirtC: 0x45443f, hair: 'bob', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 11307, scale: 0.88 });
  cam.position.set(2.4, 3.4, 6.6); cam.lookAt(-0.2, 2.4, -2.8);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    B.pose({ lean: -0.05, headYaw: -0.3, armR: { fwd: 1.9 + 0.25 * s, elbow: 0.9, out: -0.1 }, armL: { fwd: 0.6, elbow: 1.5, out: -0.1 } });
    S.pose({ headPitch: 0.3, lean: 0.1, bob: 0.02 * Math.sin(ph * 4), armL: { fwd: 1.3, elbow: 2.0, out: -0.15 }, armR: { fwd: 1.3, elbow: 2.0, out: -0.15 } });
    pend.rotation.z = 0.3 * Math.sin(ph * 2);
    for (let i = 0; i < cb.length / 3; i++) { const y = cb[i * 3 + 1]; curt.geometry.attributes.position.array[i * 3 + 2] = 0.12 * (1.6 - y) / 3 * Math.sin(ph * 2 + cb[i * 3] * 2); } curt.geometry.attributes.position.needsUpdate = true;
  };
}
