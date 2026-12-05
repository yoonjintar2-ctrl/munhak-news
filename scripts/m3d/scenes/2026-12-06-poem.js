// 12/6 윤동주 「십자가」: 해 질 녘 작은 벽돌 교회당. 높은 첨탑 꼭대기 십자가 뒤로 지는 해(빛 원반)가 걸렸고, 학생모·긴 외투의 청년이 길에서 서성이다 고개를 들어 올려다본다. 새 둘, 마른 가지 흔들림, 햇살 반짝임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 35, 110] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1206 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 6, repeat: 6 });
  // 교회당 몸체 + 지붕 + 첨탑
  K.box(6, 4.5, 5, 0x9a968c, -2.5, 2.25, -9, scene);
  const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.2, 4), K.lam(0x55534e)), 20); roof.rotation.y = Math.PI / 4; roof.position.set(-2.5, 5.6, -9); roof.scale.set(1, 1, 0.85); scene.add(roof);
  K.box(2, 7, 2, 0x8a867e, 1.2, 3.5, -8.5, scene);
  const sp = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.4, 4.5, 4), K.lam(0x45443f)), 20); sp.rotation.y = Math.PI / 4; sp.position.set(1.2, 9.25, -8.5); scene.add(sp);
  K.box(0.18, 1.6, 0.18, 0x1e1e1e, 1.2, 12.2, -8.5, scene); K.box(1.0, 0.18, 0.18, 0x1e1e1e, 1.2, 12.5, -8.5, scene);
  // 문·창
  K.box(1.2, 2.2, 0.1, 0x3a3a38, -2.5, 1.1, -6.45, scene);
  [-4.4, -0.6].forEach(x => K.box(0.8, 1.4, 0.1, 0xf2f0ea, x, 2.8, -6.45, scene));
  // 지는 해(십자가 뒤 빛 원반)
  const sun = new THREE.Mesh(new THREE.CircleGeometry(1.3, 32), K.flat(0xfbfaf6)); sun.position.set(1.2, 12.4, -9.2); scene.add(sun);
  // 울타리 + 가로등 + 마른 나무
  for (let i = 0; i < 9; i++) K.box(0.12, 1.0, 0.12, 0x6e6a62, -7 + i * 1.0, 0.5, -5.2, scene); K.box(8.2, 0.1, 0.1, 0x6e6a62, -3, 0.85, -5.2, scene);
  K.cyl(0.08, 0.1, 4, 0x3a3a38, 5, 2, -3, scene, 8); K.box(0.5, 0.5, 0.5, 0xf2f0ea, 5, 4.1, -3, scene);
  K.cyl(0.2, 0.3, 4, 0x45443f, 6.5, 2, -6, scene, 8);
  const br = []; for (let i = 0; i < 5; i++) { const g = new THREE.Group(); g.position.set(6.5, 3.4 + i * 0.3, -6); g.rotation.z = (i % 2 ? 1 : -1) * 0.9; scene.add(g); K.line([[0, 0, 0], [0, 1.4 + i * 0.1, 0]], g); br.push(g); }
  // 벤치
  K.box(2.2, 0.15, 0.6, 0x6e6a62, -4, 0.8, -1.5, scene); [-4.9, -3.1].forEach(x => K.box(0.12, 0.8, 0.5, 0x45443f, x, 0.4, -1.5, scene));
  // 청년(뒤 3/4, 첨탑 쪽을 올려다봄)
  const P = K.person(scene, { x: -0.6, z: 0.6, rot: -0.35, coat: 0x45443f, outfit: 'longcoat', hair: 'cap', eyes: 'narrow', brows: 'worried', mouth: 'small', scarf: 0xf2f0ea, seed: 12061 });
  const b1 = K.bird(scene, { cx: 0, cy: 11, cz: -12, rx: 7, rz: 2, s: 0.8 }), b2 = K.bird(scene, { cx: -3, cy: 10, cz: -14, rx: 6, rz: 2, s: 0.7 });
  cam.position.set(1.5, 3.0, 10); cam.lookAt(0, 5.2, -5);
  return (t, ph) => {
    const look = K.win(ph, 0.3, 0.85, 0.12);
    P.pose({ headPitch: -0.15 - 0.45 * look, headYaw: 0.25 * look, torsoYaw: 0.1 * Math.sin(ph), bob: 0.03 * Math.sin(ph * 2),
      armL: { fwd: 0.15 + 0.1 * Math.sin(ph), elbow: 0.6 }, armR: { fwd: 0.15 - 0.1 * Math.sin(ph), elbow: 0.6 } });
    P.root.position.x = -0.6 + 0.35 * Math.sin(ph);
    br.forEach((g, i) => { g.rotation.z = (i % 2 ? 1 : -1) * 0.9 + 0.06 * Math.sin(ph + i); });
    sun.scale.setScalar(1 + 0.04 * Math.sin(ph * 2));
    b1.update(ph); b2.update(ph, 2);
  };
}
