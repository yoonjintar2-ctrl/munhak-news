// 12/12 「원미동 시인」 장면1: 좁은 골목 계단. 머리 긴 청년(rot π-0.3, 계단에 앉은 듯 낮춤)이 시집을 들고 한 손을 펼쳐 시를 읊고, 단발 여자아이(scale 0.6, 쪼그려 낮춤)가 턱을 괴고 듣는다. 빨랫줄 빨래·담 위 고양이 꼬리 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 22, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1226 });
  K.ground(scene, { color: '#dcd9d0', line: '#d2cfc6', tiles: 6, repeat: 6 });
  K.box(0.4, 2.6, 9, 0xc8c5bd, -3.6, 1.3, -2, scene); K.box(0.4, 2.2, 9, 0xd2cfc6, 3.8, 1.1, -2, scene);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) K.box(0.02, 0.02, 0.9, 0x9a968c, -3.38, 0.3 + r * 0.4, -5.6 + c * 1.0 + (r % 2) * 0.5, scene);
  for (let i = 0; i < 4; i++) K.box(3.6, 0.35, 0.8, 0xbcb9b1, 0, 0.18 + i * 0.35, -2.4 - i * 0.8, scene);
  K.box(2.2, 2.4, 0.1, 0x8a867e, 0, 2.6, -5.8, scene);
  const line = K.box(7.4, 0.02, 0.02, 0x2e2e2c, 0, 3.6, -1.4, scene);
  const cloth = []; [[-2.2, 0.7, 0xe8e6de], [-0.8, 0.9, 0x8a867e], [0.9, 0.6, 0xf2f0ea], [2.3, 0.8, 0x6e6a62]].forEach(([x, w, c]) => { const g = new THREE.Group(); g.position.set(x, 3.6, -1.4); scene.add(g); K.box(w, 0.8, 0.03, c, 0, -0.4, 0, g); cloth.push(g); });
  const cat = new THREE.Group(); cat.position.set(3.8, 2.3, -3.2); scene.add(cat); const cb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), K.lam(0x2e2e2c)), 30); cb.scale.set(1, 0.8, 1.6); cat.add(cb); const ch = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), K.lam(0x2e2e2c)), 30); ch.position.set(0, 0.2, 0.35); cat.add(ch);
  const tail = new THREE.Group(); tail.position.set(0, 0, -0.4); cat.add(tail); K.box(0.05, 0.05, 0.6, 0x2e2e2c, 0, -0.2, -0.2, tail);
  K.cyl(0.3, 0.25, 0.5, 0x55534e, 2.8, 0.25, -0.4, scene, 10);
  const M = K.person(scene, { x: -0.6, z: -1.6, rot: Math.PI - 0.3, coat: 0x55534e, outfit: 'vest', sleeve: 0xd8d6ce, pants: 0x45443f, hair: 'long', eyes: 'closed', brows: 'up', mouth: 'open', seed: 12261 });
  M.root.position.y = -0.6;
  const book = K.box(0.45, 0.32, 0.04, 0xf2f0ea, 0, 0, 0, scene); M.hold('R', book, { at: [0, -0.05, 0.1] });
  const G = K.person(scene, { x: 1.2, z: -0.4, rot: Math.PI + 0.7, coat: 0x8a867e, outfit: 'sweater', skirt: 'pleat', skirtC: 0x45443f, hair: 'bob', eyes: 'oval', brows: 'flat', mouth: 'small', seed: 12262, scale: 0.6 });
  G.root.position.y = -0.4;
  cam.position.set(0, 2.5, 7.2); cam.lookAt(0, 1.4, -1.6);
  return (t, ph) => {
    M.pose({ headPitch: 0.2, armR: { fwd: 1.1, elbow: 1.3 }, armL: { fwd: 1.2, out: 0.6 + 0.2 * Math.sin(ph), elbow: 0.3 } });
    G.pose({ headPitch: 0.3, headTilt: 0.1 * Math.sin(ph), armL: { fwd: 1.3, elbow: 2.2 }, armR: { fwd: 1.3, elbow: 2.2 } });
    cloth.forEach((g, i) => { g.rotation.x = 0.15 * Math.sin(ph + i * 0.7); }); tail.rotation.x = 0.5 * Math.sin(ph * 2);
  };
}
