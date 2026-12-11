// 12/12 「원미동 시인」 대표: 1980년대 동네 슈퍼 앞. 평상에 앉은(낮춤) 머리 긴 청년 몽달씨(rot π-0.5)가 시집을 펴 들고 읊고, 단발 여자아이 경옥(rot π+0.8, scale 0.62)이 곁에 서서 올려다본다. 차양·전깃줄의 새·병 상자. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 26, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1225 });
  K.ground(scene, { color: '#dedbd2', line: '#d4d1c8', tiles: 6, repeat: 6 });
  const shop = new THREE.Group(); shop.position.set(0, 0, -3.4); scene.add(shop);
  K.box(7, 3.4, 2.4, 0xc8c5bd, 0, 1.7, -0.6, shop); K.box(2.4, 2.2, 0.06, 0xbcb9b1, -1.2, 1.1, 0.62, shop); K.box(2.0, 1.4, 0.06, 0xf6f4ee, 1.8, 1.6, 0.62, shop);
  K.box(7.2, 0.5, 0.1, 0x45443f, 0, 3.1, 0.66, shop);
  const awn = new THREE.Group(); awn.position.set(0, 2.75, 0.7); shop.add(awn); for (let i = 0; i < 7; i++) K.box(1.0, 0.06, 1.2, i % 2 ? 0x6e6a62 : 0xe8e6de, -3 + i, 0, 0.5, awn); awn.rotation.x = 0.25;
  // 병 상자·평상·전봇대·전깃줄
  for (let i = 0; i < 3; i++) K.box(0.8, 0.4, 0.6, 0x55534e, 2.6, 0.2 + i * 0.42, -1.6, scene);
  K.box(2.6, 0.12, 1.2, 0x8a867e, -0.6, 0.6, -0.4, scene); [[-1.8, -0.9], [0.6, -0.9], [-1.8, 0.1], [0.6, 0.1]].forEach(([x, z]) => K.box(0.1, 0.6, 0.1, 0x45443f, x, 0.3, z, scene));
  K.cyl(0.14, 0.16, 7, 0x55534e, -4.4, 3.5, -2.0, scene, 8); K.box(1.4, 0.1, 0.1, 0x45443f, -4.4, 6.4, -2.0, scene);
  const wire = K.box(14, 0.025, 0.025, 0x2e2e2c, 2.6, 6.2, -2.0, scene);
  const birds = []; [0.6, 1.4, 3.6].forEach((x, i) => { const b = new THREE.Group(); b.position.set(x, 6.32, -2.0); scene.add(b); const bd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), K.lam(0x2e2e2c)), 30); bd.scale.set(1.3, 1, 1); b.add(bd); birds.push(b); });
  const M = K.person(scene, { x: -1.6, z: 0.1, rot: Math.PI + 0.7, coat: 0x6e6a62, outfit: 'sweater', pants: 0x45443f, hair: 'long', eyes: 'closed', brows: 'up', mouth: 'open', seed: 12251 });

  const book = K.box(0.5, 0.35, 0.04, 0xf2f0ea, 0, 0, 0, scene); M.hold('R', book, { at: [0, -0.05, 0.1] });
  const G = K.person(scene, { x: 0.3, z: 0.6, rot: Math.PI - 1.0, coat: 0x45443f, outfit: 'coat', skirt: 'a', skirtC: 0x8a867e, hair: 'bob', eyes: 'wide', brows: 'flat', mouth: 'small', seed: 12252, scale: 0.62 });
  cam.position.set(0, 2.6, 7.6); cam.lookAt(0, 1.5, -1.0);
  return (t, ph) => {
    M.pose({ headPitch: -0.2 + 0.08 * Math.sin(ph), armR: { fwd: 0.8, elbow: 0.9 }, armL: { fwd: 1.0 + 0.4 * K.win(ph, 0.3, 0.7), out: 0.3, elbow: 0.4 } });
    G.pose({ headPitch: 0.35, headYaw: 0.1 * Math.sin(ph), armL: { fwd: 0.2, elbow: 0.3 }, armR: { fwd: 0.3, elbow: 0.5 } });
    awn.rotation.x = 0.25 + 0.04 * Math.sin(ph * 2); birds.forEach((b, i) => { b.rotation.z = 0.25 * Math.sin(ph * 2 + i); b.position.y = 6.32 + 0.05 * Math.max(0, Math.sin(ph * 2 + i)); });
  };
}
