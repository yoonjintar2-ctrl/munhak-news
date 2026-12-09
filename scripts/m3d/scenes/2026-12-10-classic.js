// 12/10 「양반전」 대표: 초가 방 안 등잔불 아래, 갓·두루마기 마른 선비가 앉아(rot π-0.3) 책을 읽고, 곁에 빈 쌀독. 오른쪽에 저고리·치마·머릿수건 아내(rot π-0.9 → 왼쪽 앞, 선비 쪽)가 팔짱 끼고 내려다본다. 등잔불 흔들림·선비 고개 끄덕임·아내 고개 젓기. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6de, fog: [0xe4e2da, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1312 });
  K.ground(scene, { color: '#d8d2c0', line: '#ccc6b4', tiles: 6, repeat: 6 });
  // 벽·문살
  K.box(10, 3.6, 0.2, 0xd8d6ce, 0, 1.8, -3, scene); for (let i = 0; i < 5; i++) K.box(0.05, 2.2, 0.05, 0x6e6a62, 1.2 + i * 0.4, 1.6, -2.88, scene); for (let j = 0; j < 4; j++) K.box(1.7, 0.05, 0.05, 0x6e6a62, 2.0, 0.7 + j * 0.6, -2.88, scene);
  K.box(0.2, 3.6, 4, 0xc8c6be, -4.5, 1.8, -1, scene);
  // 서안·책·등잔
  K.box(1.4, 0.35, 0.7, 0x55534e, -0.3, 0.35, -0.3, scene);
  const book = K.box(0.6, 0.05, 0.4, 0xf2f0ea, -0.3, 0.55, -0.3, scene);
  K.cyl(0.05, 0.12, 0.6, 0x45443f, 0.6, 0.3, -0.4, scene, 8); K.cyl(0.12, 0.08, 0.06, 0x6e6a62, 0.6, 0.62, -0.4, scene, 10);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 8), K.flat(0xfbfaf6)), 60); flame.position.set(0.6, 0.74, -0.4); scene.add(flame);
  // 빈 쌀독(뚜껑 열림)·바가지
  K.cyl(0.35, 0.28, 0.8, 0x45443f, -1.9, 0.4, -1.4, scene, 14); const lid = K.cyl(0.36, 0.36, 0.05, 0x55534e, -1.5, 0.05, -1.0, scene, 14);
  const gourd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xd8d6ce)), 30); gourd.rotation.x = Math.PI; gourd.position.set(-1.3, 0.18, -0.6); scene.add(gourd);
  // 선비(앉음)
  const S = K.person(scene, { x: -0.3, z: -1.0, rot: Math.PI - 0.3, coat: 0xeeece6, outfit: 'durumagi', pants: 0x8a867e, hair: 'gat', beard: 'goatee', eyes: 'narrow', brows: 'worried', mouth: 'small', seed: 12204 });
  // 아내(서 있음)
  const W = K.person(scene, { x: 2.0, z: -1.2, rot: Math.PI - 0.9, coat: 0x6e6a62, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'kerchief', eyes: 'narrow', brows: 'stern', mouth: 'frown', seed: 12205 });
  cam.position.set(0.5, 2.5, 7.2); cam.lookAt(0.5, 1.4, -1.2);
  return (t, ph) => {
    S.pose({ bob: -0.95, headPitch: 0.35 + 0.1 * Math.sin(ph * 2), armL: { fwd: 0.55, elbow: 0.9 }, armR: { fwd: 0.55, elbow: 0.9 } });
    W.pose({ headYaw: 0.25 * Math.sin(ph * 2), headPitch: 0.2, armL: { fwd: 1.2, out: -0.3, elbow: 2.1 }, armR: { fwd: 1.2, out: -0.3, elbow: 2.1 } });
    flame.scale.set(1 + 0.15 * Math.sin(ph * 6), 1 + 0.25 * Math.sin(ph * 4), 1); flame.rotation.z = 0.1 * Math.sin(ph * 5);
  };
}
