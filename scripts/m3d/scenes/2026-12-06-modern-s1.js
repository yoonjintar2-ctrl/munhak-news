// 12/6 「사평역」 장면1: 함박눈 내리는 밤, 작은 시골 역사 앞 승강장. 털모자·외투의 늙은 역장이 등불을 들고 선로 끝을 바라본다. 역사 창 불빛, 등불 흔들림, 눈발, 신호등 깜박임. 밤 장면. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xc8c6c0, fog: [0xc4c2bc, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1272, night: true });
  K.ground(scene, { color: '#e6e5e0', line: '#dad8d2', tiles: 5, repeat: 5 });
  // 역사 건물(왼쪽)
  K.box(7, 3.6, 4, 0x8a867e, -5, 1.8, -5, scene); const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(5.2, 1.6, 4), K.lam(0x45443f)), 20); roof.rotation.y = Math.PI / 4; roof.position.set(-5, 4.4, -5); roof.scale.set(1, 1, 0.6); scene.add(roof);
  K.box(7.2, 0.25, 4.3, 0xf2f1ec, -5, 3.75, -5, scene);
  const winL = [-6.8, -3.2].map(x => K.box(1.3, 1.2, 0.1, 0xfbfaf6, x, 2.0, -2.95, scene)); K.box(1.1, 2.2, 0.1, 0x3a3a38, -5, 1.1, -2.95, scene);
  // 승강장 + 선로
  K.box(30, 0.5, 3, 0xd0cec6, 0, 0.25, -0.5, scene);
  [1.8, 3.2].forEach(z => K.box(40, 0.12, 0.15, 0x45443f, 0, 0.06, z, scene)); for (let i = 0; i < 20; i++) K.box(0.4, 0.08, 2.2, 0x6e6a62, -19 + i * 2, 0.03, 2.5, scene);
  // 신호등 + 가로등 + 눈 쌓인 나무
  K.cyl(0.08, 0.1, 4, 0x1e1e1e, 6, 2.5, -1.4, scene, 6); const sig = K.box(0.4, 0.4, 0.3, 0xfbfaf6, 6, 4.3, -1.3, scene);
  K.cyl(0.08, 0.1, 4.5, 0x1e1e1e, 1, 2.5, -1.6, scene, 6); K.box(0.6, 0.3, 0.6, 0xfbfaf6, 1, 4.8, -1.6, scene);
  // 역장(등불)
  const M = K.person(scene, { x: 2.6, z: -0.4, rot: -Math.PI / 2 + 0.5, coat: 0x2e2e2c, outfit: 'longcoat', hair: 'cap', beard: 'mustache', eyes: 'narrow', brows: 'flat', mouth: 'line', scarf: 0xdcdad2, seed: 12075 });
  const lamp = K.box(0.35, 0.45, 0.35, 0xfbfaf6, 0, 0, 0, scene); M.hold('R', lamp, { at: [0, -0.4, 0] });
  const fl = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 5, 4), K.flat(0xffffff)); scene.add(m); fl.push({ m, k: (i * 0.618) % 1, x: -8 + (i * 2.9) % 16, z: -5 + (i * 1.7) % 9 }); }
  cam.position.set(1.5, 3.2, 9.5); cam.lookAt(0.5, 2.0, -1.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    M.pose({ bob: 0.5, headYaw: -0.3 + 0.25 * Math.sin(ph), armR: { fwd: 0.9 + 0.1 * Math.sin(ph * 2), elbow: 0.3 }, armL: { fwd: 0.2, elbow: 0.8 } });
    lamp.rotation.z = 0.2 * Math.sin(ph * 2);
    sig.scale.setScalar(K.win(ph, 0, 0.5, 0.05) > 0.5 ? 1 : 0.85);
    winL.forEach((w, i) => w.scale.setScalar(1 + 0.02 * Math.sin(ph * 3 + i)));
    fl.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + Math.sin(ph + o.k * 9) * 0.4, 7 - p * 7, o.z); });
  };
}
