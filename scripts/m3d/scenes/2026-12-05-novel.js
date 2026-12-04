// 12/5 오늘의 소설 구절 『레 미제라블』: 주교관 식당. 늙은 주교(대머리·긴 외투, 카메라 쪽 비스듬히)가 두 손에 은촛대를 들어 내밀고, 모자·조끼·턱수염의 장 발장(배낭)이 놀라 손을 뻗음. 문가에 제복 헌병. 식탁 촛불·벽난로 불 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe6e2d8, fog: [0xe2ded4, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1206 });
  K.ground(scene, { color: '#d8d4c8', line: '#ccc8bc', tiles: 5, repeat: 5 });
  // 식탁 + 촛대 둘(불꽃)
  K.box(3.2, 0.12, 1.4, 0x6e6c66, -3.2, 1.5, -2.6, scene); [[-1.4, -0.55], [1.4, -0.55], [-1.4, 0.55], [1.4, 0.55]].forEach(([dx, dz]) => K.box(0.12, 1.5, 0.12, 0x45443f, -3.2 + dx, 0.75, -2.6 + dz, scene));
  K.cyl(0.35, 0.3, 0.12, 0xb8b4ac, -3.6, 1.62, -2.5, scene, 16); K.cyl(0.25, 0.2, 0.3, 0xd8d4cc, -2.6, 1.71, -2.7, scene, 12);
  const flames = [];
  const candle = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); K.cyl(0.14, 0.18, 0.06, 0xc8c4bc, 0, 0, 0, g, 12); K.cyl(0.04, 0.06, 0.5, 0xc8c4bc, 0, 0.28, 0, g, 8); K.cyl(0.09, 0.07, 0.08, 0xc8c4bc, 0, 0.56, 0, g, 10); K.cyl(0.04, 0.04, 0.24, 0xf4f2ec, 0, 0.72, 0, g, 8);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.flat(0xffffff)); f.scale.y = 2; f.position.y = 0.92; g.add(f); flames.push(f); return g; };
  candle(scene, -4.2, 1.56, -2.8);
  // 벽난로(오른쪽 뒤)
  K.box(2.6, 2.4, 0.8, 0xb8b4ac, 3.6, 1.2, -5.2, scene); K.box(1.6, 1.3, 0.3, 0x2a2a28, 3.6, 0.75, -4.75, scene); K.box(3.0, 0.2, 1.0, 0x8a867e, 3.6, 2.45, -5.1, scene);
  const fire = []; for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 8), K.flat(0xf2f0ea)); f.position.set(3.3 + i * 0.3, 0.45, -4.55); scene.add(f); fire.push(f); }
  // 문(왼쪽 뒤) + 헌병
  K.box(1.6, 3.2, 0.15, 0x8a867e, -4.6, 1.6, -6.4, scene);
  const G = K.person(scene, { x: -4.6, z: -4.6, rot: Math.PI + 0.5, coat: 0x3a3a38, pants: 0x55534e, outfit: 'suit', hair: 'cap', beard: 'mustache', eyes: 'narrow', brows: 'stern', mouth: 'line', scale: 0.95, seed: 12061 });
  // 주교
  const P = K.person(scene, { x: -1.2, z: -1.6, rot: -Math.PI / 2 - 0.95, coat: 0x2e2d2a, pants: 0x2a2a28, outfit: 'longcoat', hair: 'bald', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12062 });
  const cs1 = candle(scene, 0, 0, 0), cs2 = candle(scene, 0, 0, 0);
  P.hold('R', cs1, { at: [0, -0.15, -0.05], rot: [-1.8, 0, 0] }); P.hold('L', cs2, { at: [0, -0.15, -0.05], rot: [-1.8, 0, 0] });
  // 장 발장
  const V = K.person(scene, { x: 1.4, z: -1.2, rot: Math.PI / 2 + 0.6, coat: 0x6e6a62, sleeve: 0x9a968e, pants: 0x3a3a38, outfit: 'vest', hair: 'cap', beard: 'beard', eyes: 'wide', brows: 'worried', mouth: 'open', backpack: true, seed: 12063 });
  cam.position.set(0.6, 3.4, 7.5); cam.lookAt(0, 2.1, -2);
  return (t, ph) => {
    const s = Math.sin(ph), w = K.win(ph, 0.2, 0.75, 0.12);
    P.pose({ lean: 0.08, headPitch: -0.05, armR: { fwd: 1.3 + 0.1 * w, elbow: 0.5, out: -0.1 }, armL: { fwd: 1.3 + 0.1 * w, elbow: 0.5, out: -0.1 } });
    V.pose({ lean: -0.08 + 0.1 * w, headPitch: 0.05, headTilt: 0.06 * s, armR: { fwd: 0.4 + 0.8 * w, elbow: 0.4 }, armL: { fwd: 0.3 + 0.7 * w, elbow: 0.5 } });
    G.pose({ headYaw: 0.15 * s, armL: { fwd: 0.1 }, armR: { fwd: 0.1 } });
    flames.forEach((f, i) => { f.scale.set(1 + 0.15 * Math.sin(ph * 7 + i), 2 + 0.4 * Math.sin(ph * 9 + i * 2), 1); });
    fire.forEach((f, i) => { f.scale.y = 0.8 + 0.35 * Math.sin(ph * 6 + i * 2); });
  };
}
