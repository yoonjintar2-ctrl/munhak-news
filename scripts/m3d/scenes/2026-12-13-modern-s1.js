// 12/13 「대성당」 장면1: 저녁 식탁. 식탁 뒤에 셋이 앉음(bob -0.95). 가운데 수염 난 로버트(rot π, 고개 들고 웃음), 왼쪽 아내(rot π+0.5 → 로버트 쪽, 몸 기울임), 오른쪽 끝 남편(rot π-0.9, 잔 들고 화면 오른쪽 텔레비전을 멀뚱히). 접시·파이·촛불 흔들림·김. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0ede6, fog: [0xece9e2, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1372 });
  K.ground(scene, { color: '#dad5c8', line: '#d0cbbe', tiles: 6, repeat: 6 });
  K.box(5.4, 1.1, 2.0, 0x6e6a62, 0, 0.55, 0.2, scene); K.box(5.6, 0.08, 2.2, 0xf2f0ea, 0, 1.12, 0.2, scene);
  [-1.6, 0, 1.6].forEach(x => { K.cyl(0.35, 0.3, 0.05, 0xfbfaf6, x, 1.18, 0.4, scene, 18); K.box(0.4, 0.12, 0.3, 0x55534e, x - 0.05, 1.25, 0.4, scene); });
  K.cyl(0.4, 0.4, 0.14, 0xd8d6ce, 0.7, 1.22, -0.2, scene, 18); const pie = K.cyl(0.32, 0.32, 0.1, 0x8a867e, 0.7, 1.32, -0.2, scene, 18);
  K.cyl(0.18, 0.14, 0.3, 0xe8e6de, -0.8, 1.3, -0.3, scene, 12);
  const candle = K.cyl(0.05, 0.05, 0.5, 0xf6f4ee, -0.2, 1.4, -0.4, scene, 8); const flame = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.lam(0xfbfaf6)), 10); flame.scale.y = 1.8; flame.position.set(-0.2, 1.72, -0.4); scene.add(flame);
  const tv = new THREE.Group(); tv.position.set(4.6, 0, -1.6); tv.rotation.y = -0.8; scene.add(tv); K.box(1.4, 0.8, 0.9, 0x45443f, 0, 0.4, 0, tv); K.box(1.5, 1.2, 1.0, 0x2e2e2c, 0, 1.4, 0, tv); const glow = K.box(1.2, 0.9, 0.02, 0xd8d6ce, 0, 1.4, 0.51, tv);
  K.box(1.4, 2.2, 0.1, 0xa8a59d, -3.6, 2.2, -3.0, scene); K.box(0.06, 2.2, 0.06, 0x55534e, -3.6, 2.2, -2.93, scene);
  const steam = []; for (let i = 0; i < 6; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), K.lam(0xfbfaf6)), 10); scene.add(s); steam.push([s, i / 6, [-1.6, 0, 1.6][i % 3]]); }
  const R = K.person(scene, { x: 0, z: -1.2, rot: Math.PI, coat: 0x45443f, outfit: 'sweater', pants: 0x2e2e2c, hair: 'curly', beard: 'beard', eyes: 'closed', brows: 'up', mouth: 'open', seed: 13721 });
  const W = K.person(scene, { x: -1.9, z: -1.1, rot: Math.PI + 0.55, coat: 0x6e6a62, outfit: 'coat', skirt: 'pleat', skirtC: 0x55534e, hair: 'ponytail', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 13722, scale: 0.95 });
  const H = K.person(scene, { x: 2.0, z: -1.0, rot: Math.PI - 1.0, coat: 0xd2cfc6, outfit: 'vest', sleeve: 0xe6e3da, pants: 0x55534e, hair: 'short', eyes: 'dot', brows: 'flat', mouth: 'line', seed: 13723 });
  const glass = K.cyl(0.08, 0.07, 0.22, 0xf2f0ea, 0, 0, 0); H.hold('L', glass, { at: [0, -0.1, 0] });
  cam.position.set(0, 3.2, 8.2); cam.lookAt(0, 1.8, -0.6);
  return (t, ph) => {
    R.pose({ bob: -0.95, headPitch: -0.2, headYaw: 0.15 * Math.sin(ph), armR: { fwd: 1.2 + 0.3 * Math.sin(ph * 2), out: 0.3, elbow: 0.8 }, armL: { fwd: 0.6, elbow: 1.0 } });
    W.pose({ bob: -0.95, lean: 0.15, headYaw: -0.2, armR: { fwd: 0.8, elbow: 1.0 }, armL: { fwd: 0.6, elbow: 1.2 } });
    H.pose({ bob: -0.95, headYaw: -0.3, armL: { fwd: 1.0, elbow: 1.2 }, armR: { fwd: 0.5, elbow: 1.0 } });
    flame.scale.x = 1 + 0.2 * Math.sin(ph * 5); glow.scale.y = 1 + 0.03 * Math.sin(ph * 6);
    steam.forEach(([s, o, x], i) => { const f = ((t / 3) + o) % 1; s.position.set(x + 0.08 * Math.sin(ph * 2 + i), 1.35 + f * 0.9, 0.4); s.scale.setScalar(0.5 + f); });
  };
}
