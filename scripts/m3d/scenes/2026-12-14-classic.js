// 12/14 1분 고전 「이춘풍전」 대표: 초가 툇마루. 쪽 진 아내 김씨(왼쪽, 마루에 앉아, rot π+0.4)가 등잔 아래 바느질, 갓을 삐딱하게 쓴 춘풍(오른쪽, 대문 쪽으로, rot π-0.9)이 술병을 들고 손을 흔들며 나선다. 빨랫줄 옷가지·등잔불 흔들림, 새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe8, fog: [0xedebe4, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1401 });
  K.ground(scene, { color: '#e0dcd0', line: '#d6d2c6', tiles: 5, repeat: 5 });
  // 초가: 툇마루·벽·초가지붕
  K.box(5.2, 0.5, 2.2, 0xa8a59d, -2.2, 0.25, -2.6, scene); for (let i = 0; i < 5; i++) K.box(0.04, 0.02, 2.2, 0x8a867e, -4.3 + i, 0.51, -2.6, scene);
  K.box(5.4, 2.8, 0.15, 0xe6e3da, -2.2, 1.9, -3.7, scene); K.box(1.0, 1.6, 0.05, 0xf8f7f2, -3.0, 1.7, -3.6, scene); K.box(1.0, 1.6, 0.05, 0xf8f7f2, -1.4, 1.7, -3.6, scene);
  [-4.7, 0.3].forEach(x => K.cyl(0.13, 0.13, 4.7, 0x55534e, x, 2.35, -1.6, scene, 8));
  const roof = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.4, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x8a867e)), 30); roof.scale.set(0.95, 0.4, 0.45); roof.position.set(-2.2, 4.7, -3.0); scene.add(roof);
  // 등잔과 불꽃
  K.box(0.35, 0.5, 0.35, 0x55534e, -1.2, 0.75, -2.2, scene); K.cyl(0.12, 0.08, 0.1, 0x45443f, -1.2, 1.05, -2.2, scene, 10);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 8), K.lam(0xfbfaf6)), 10); flame.position.set(-1.2, 1.2, -2.2); scene.add(flame);
  // 반짇고리
  K.box(0.5, 0.15, 0.35, 0x6e6a62, -3.2, 0.58, -2.0, scene);
  // 빨랫줄과 옷가지
  K.line([[1.2, 2.8, -4.2], [5.2, 2.8, -4.2]], scene); [1.2, 5.2].forEach(x => K.cyl(0.06, 0.06, 2.8, 0x45443f, x, 1.4, -4.2, scene, 6));
  const cloths = [[1.9, 0xf2f0ea], [3.1, 0xbcb9b1], [4.3, 0xf2f0ea]].map(([x, c]) => { const g = new THREE.Group(); g.position.set(x, 2.8, -4.2); scene.add(g); K.box(0.7, 0.9, 0.03, c, 0, -0.45, 0, g); return g; });
  // 싸리 담장과 대문
  for (let i = 0; i < 10; i++) K.box(0.08, 1.4, 0.08, 0x6e6a62, 1.8 + i * 0.35, 0.7, -2.0, scene); K.box(3.6, 0.06, 0.06, 0x45443f, 3.4, 1.1, -1.95, scene);
  [5.6, 7.0].forEach(x => K.cyl(0.1, 0.1, 2.2, 0x45443f, x, 1.1, -2.0, scene, 8)); K.box(1.6, 0.12, 0.15, 0x45443f, 6.3, 2.2, -2.0, scene);
  K.cyl(0.35, 0.45, 0.8, 0x55534e, 4.6, 0.4, -2.8, scene, 12);
  const W = K.person(scene, { x: -2.0, z: -1.9, rot: Math.PI + 0.3, coat: 0xe2dfd6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'bun', eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 14011, scale: 0.95 });
  W.root.position.y = 0.5;
  const cloth = K.box(0.55, 0.04, 0.4, 0xf6f4ee, 0, 0, 0); W.hold('L', cloth, { at: [0.15, -0.1, -0.1], rot: [0.3, 0, 0.1] });
  const M = K.person(scene, { x: 3.2, z: -0.4, rot: Math.PI - 0.7, coat: 0xf2f0ea, outfit: 'durumagi', pants: 0x6e6a62, hair: 'gat', eyes: 'smile', brows: 'up', mouth: 'open', seed: 14012 });
  M.head && (M.head.rotation.z = 0.15);
  const bottle = K.cyl(0.1, 0.14, 0.45, 0x45443f, 0, 0, 0); M.hold('R', bottle, { at: [0, -0.15, -0.05], rot: [0, 0, 0] });
  const bird = K.bird(scene, { cx: 1, cy: 6.0, cz: -9, rx: 3, rz: 1, s: 0.7 });
  cam.position.set(0.6, 2.6, 8.2); cam.lookAt(0.6, 2.0, -1.6);
  return (t, ph) => {
    W.pose({ bob: 0.5, headPitch: 0.35, headYaw: -0.15 + 0.35 * K.win(ph, 0.5, 0.85), armL: { fwd: 1.0, elbow: 1.3 }, armR: { fwd: 0.9 + 0.25 * Math.sin(ph * 2), out: 0.1, elbow: 1.2 } });
    M.pose({ headYaw: 0.5, headTilt: 0.15, lean: -0.05, armR: { fwd: 0.4, elbow: 0.6 }, armL: { fwd: 2.2, out: 0.4 + 0.3 * Math.sin(ph * 2), elbow: 0.4 } });
    flame.scale.y = 1 + 0.25 * Math.sin(ph * 4); cloths.forEach((g, i) => { g.rotation.x = 0.12 * Math.sin(ph + i); });
    bird.update(ph);
  };
}
