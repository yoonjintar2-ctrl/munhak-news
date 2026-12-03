// 12/4 「독 짓는 늙은이」 장면③: 아침 초가 방. 늙은 독장이가 짚 거적을 덮고 벽 쪽으로 돌아누워 있고(머리 왼쪽, 등이 카메라 쪽), 열린 문(오른쪽 뒤)으로 머릿수건·저고리·긴치마 할머니가 아이 손을 잡고 나가며 아이(rot 0, 몸·고개를 왼쪽 뒤로)는 돌아본다. 문으로 아침빛·먼지, 문가 무명천 흔들림, 마당 위 새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1234 });
  K.ground(scene, { color: '#d2ccbe', line: '#c8c2b4', tiles: 6, repeat: 4 });
  // 흙벽(뒤) + 문(오른쪽) + 기둥
  K.box(9.4, 6.4, 0.4, 0xd6d0c2, -3.3, 3.2, -6.4, scene); K.box(4.6, 6.4, 0.4, 0xd6d0c2, 7.7, 3.2, -6.4, scene); K.box(3.8, 1.6, 0.4, 0xd6d0c2, 3.5, 5.6, -6.4, scene);
  [-8, -3.4, 1.4, 5.6].forEach(x => K.box(0.3, 6.4, 0.5, 0x55534e, x, 3.2, -6.2, scene)); K.box(18, 0.35, 0.5, 0x45443f, 0, 6.3, -6.1, scene); K.box(4.2, 0.18, 0.5, 0x45443f, 3.5, 4.8, -6.1, scene); K.box(4.2, 0.18, 0.6, 0x45443f, 3.5, 0.09, -6.3, scene);
  // 열린 문짝(안쪽으로 젖혀짐)
  const door = K.box(1.8, 4.6, 0.12, 0xc8c2b4, 0, 0, 0, null); const dg = new THREE.Group(); dg.position.set(5.5, 2.4, -6.2); dg.rotation.y = -1.2; scene.add(dg); dg.add(door); door.position.x = -0.9;
  for (let i = 1; i < 4; i++) K.box(0.05, 4.6, 0.14, 0x55534e, -1.8 + i * 0.45, 0, 0, dg);
  // 마당(문 밖) 밝게 + 문으로 든 빛
  const yard = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), K.flat(0xf6f4ee)); yard.rotation.x = -Math.PI / 2; yard.position.set(3.5, 0.01, -10.5); scene.add(yard);
  const shaft = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 5.5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 })); shaft.rotation.x = -Math.PI / 2; shaft.rotation.z = 0.35; shaft.position.set(2.3, 0.03, -3.6); scene.add(shaft);
  // 문가 무명천(흔들림)
  const cloth = new THREE.Group(); cloth.position.set(1.7, 4.65, -6.0); scene.add(cloth);
  const cm = K.inked(new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.6), new THREE.MeshLambertMaterial({ color: 0xb8b2a6, side: THREE.DoubleSide })), 40); cm.position.y = -0.8; cloth.add(cm);
  // 빈 독·물동이·벽에 건 소쿠리
  [[-7.0, -5.4, 1.0], [-6.0, -5.6, 0.8]].forEach(([x, z, s]) => { const m = K.inked(new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.32, 0], [0.5, 0.22], [0.62, 0.58], [0.56, 0.9], [0.4, 1.1], [0.36, 1.2]].map(([r, h]) => new THREE.Vector2(r * s * 1.2, h * s * 1.4)), 18), K.lam(0x6e6a62)), 30); m.position.set(x, 0, z); scene.add(m); });
  K.cyl(0.4, 0.3, 0.6, 0x55534e, 7.2, 0.3, -5.4, scene, 12);
  const bask = K.cyl(0.7, 0.7, 0.12, 0x8a8478, -1.6, 4.4, -6.1, scene, 16); bask.rotation.x = Math.PI / 2;
  // 누운 독장이: 머리 왼쪽(-x), 얼굴은 뒤 벽(-z), 옆으로 누움 + 짚 거적
  const matt = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 2.4), K.lam(0xb4ae9e)); matt.rotation.x = -Math.PI / 2; matt.position.set(-2.4, 0.02, -2.6); scene.add(matt);
  const O = K.person(scene, { coat: 0x8a867e, pants: 0x45443f, outfit: 'vest', hair: 'topknot', beard: 'beard', eyes: 'closed', brows: 'worried', mouth: 'line', seed: 12047 });
  const lay = new THREE.Group(); lay.position.set(-0.3, 0.9, -2.6); lay.rotation.z = Math.PI / 2; scene.add(lay); scene.remove(O.root); lay.add(O.root); O.root.position.set(0, 0, 0);
  K.box(0.7, 0.45, 0.6, 0x55534e, -4.5, 0.22, -2.6, scene); // 목침
  const blanket = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.25, 2.9, 16, 1, false, 0, Math.PI), K.lam(0xa49e8e)), 30); blanket.rotation.z = Math.PI / 2; blanket.scale.set(1.5, 1, 1.0); blanket.position.set(-1.15, 0.0, -2.6); scene.add(blanket);
  const blanketLines = new THREE.Group(); blanketLines.position.z = -2.6; scene.add(blanketLines); for (let i = 0; i < 9; i++) { const a = 0.25 + i * 0.33; K.line([[0.25, 1.82 * Math.sin(a), 1.24 * Math.cos(a)], [-2.55, 1.82 * Math.sin(a), 1.24 * Math.cos(a)]], blanketLines); }
  // 할머니가 아이 손을 잡고 문으로
  const G = K.person(scene, { x: 4.2, z: -5.3, rot: -0.35, coat: 0x6e6a62, outfit: 'jeogori', skirt: 'long', skirtC: 0x3a3936, hair: 'kerchief', eyes: 'dot', brows: 'worried', mouth: 'frown', seed: 12048, scale: 0.92 });
  const B = K.person(scene, { x: 3.1, z: -4.5, rot: 0.1, scale: 0.62, coat: 0x45443f, pants: 0x2a2a28, outfit: 'sweater', hair: 'short', eyes: 'oval', brows: 'worried', mouth: 'frown', seed: 12049 });
  const bird = K.bird(scene, { cx: 3.5, cy: 3.6, cz: -14, rx: 2.4, rz: 1.2, s: 0.8 });
  const mo = K.motes(scene, { n: 18, box: [3, 4, 3], z0: -5.5, size: 0.08 });
  cam.position.set(-0.4, 4.0, 5.4); cam.lookAt(0.2, 2.2, -3.6);
  return (t, ph) => {
    const s = Math.sin(ph), g = K.win(ph, 0.3, 0.8, 0.12);
    O.pose({ headPitch: 0.1, headTilt: 0.1, armL: { fwd: 0.1, elbow: 0.3 }, armR: { fwd: 0.1, elbow: 0.3 } });
    const br = 1 + 0.025 * Math.sin(ph * 2); blanket.scale.x = 1.5 * br; blanket.scale.z = br; blanketLines.scale.set(1, br, 1);
    G.pose({ headYaw: 0.55, headPitch: -0.2, armL: { fwd: 0.35, out: 0.25, elbow: 0.2 }, armR: { fwd: 0.2, elbow: 0.4 }, bob: 0.03 * Math.abs(Math.sin(ph * 2)) });
    B.pose({ torsoYaw: 0.45 + 0.1 * g, headYaw: 1.0 + 0.25 * g, headPitch: -0.05, armR: { fwd: 0.35, out: 0.3, elbow: 0.2 }, armL: { fwd: 0.15, elbow: 0.3 } });
    cloth.rotation.x = -0.12 - 0.1 * Math.sin(ph * 2); cloth.rotation.z = 0.06 * s;
    bird.update(ph);
    mo.update(ph);
  };
}
