// 12/2 1분 고전 「이생규장전」 대표: 봄날 기와 담장. 담 밖(앞) 갓 쓴 도포 선비가 담 너머를 엿보고(rot 0.5, 안쪽), 담 안 누각의 저고리·치마 처녀가 수틀을 든 채 고개를 들어 이쪽을 본다(rot π-0.3). 꽃잎 날림·버들가지 흔들림·처녀 고개 듦. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 40, 120] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1440 });
  K.ground(scene, { color: '#dad6cc', line: '#cfcbc1', tiles: 5, repeat: 5 });
  // 담장(돌+기와)
  for (let i = 0; i < 9; i++) K.box(2.0, 2.4, 0.8, i % 2 ? 0xc8c4bb : 0xbdb9b0, -9 + i * 2.0, 1.2, -1.5, scene);
  K.box(18.6, 0.35, 1.3, 0x3a3936, -1, 2.55, -1.5, scene); for (let i = 0; i < 16; i++) K.box(0.1, 0.18, 1.3, 0x55534e, -9.5 + i * 1.2, 2.8, -1.5, scene);
  // 담 안 누각
  const px = 1.6, pz = -4.6;
  K.box(4.4, 1.2, 3.4, 0x8a8782, px, 0.6, pz, scene);
  [[-1.9, -1.4], [1.9, -1.4], [-1.9, 1.4], [1.9, 1.4]].forEach(([x, z]) => K.cyl(0.14, 0.16, 4.8, 0x45443f, px + x, 3.6, pz + z, scene, 8));
  const rf = K.cyl(0.3, 3.6, 1.4, 0x3a3936, px, 6.7, pz, scene, 4); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.8;
  K.box(4.8, 0.2, 3.8, 0x45443f, px, 6.0, pz, scene);
  // 꽃나무 두 그루 + 버들
  const blossom = (x, z, s) => { K.cyl(0.18, 0.26, 2.6, 0x45443f, x, 1.3, z, scene, 8); [[0, 3.2, 0, 1.3], [0.9, 2.8, 0.3, 0.9], [-0.9, 2.9, -0.2, 1.0]].forEach(([a, b, c, r]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r * s, 12, 9), K.lam(0xf2f0ea)), 70); m.position.set(x + a, b * s, z + c); scene.add(m); }); };
  blossom(-2.5, -5.5, 1.0); blossom(6.5, -4.5, 0.9); blossom(-7.5, 1.2, 0.8);
  K.cyl(0.2, 0.3, 4.5, 0x45443f, 8.5, 2.25, 1.0, scene, 8);
  const wil = []; for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.position.set(7.6 + i * 0.22, 4.5, 0.6 + (i % 3) * 0.3); scene.add(g); K.line([[0, 0, 0], [0, -2.6 - (i % 3) * 0.4, 0]], g); wil.push(g); }
  const petals = []; for (let i = 0; i < 16; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.1), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); scene.add(p); petals.push({ p, k: i / 16, x: -4 + (i * 0.61) % 9 }); }
  // 선비(담 밖, 엿봄) — 갓·도포
  const S = K.person(scene, { x: -3.4, z: 0.2, rot: 0.75, coat: 0xeeece6, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'small', seed: 14401 });
  // 처녀(누각) — 저고리·치마, 수틀
  const W = K.person(scene, { x: px, z: pz + 0.2, rot: Math.PI - 0.45, coat: 0xf2f0ea, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'braid', eyes: 'oval', brows: 'up', mouth: 'open', seed: 14402, scale: 0.95 });
  const hoop = K.cyl(0.35, 0.35, 0.05, 0xd8d4cc, 0, 0, 0, new THREE.Group(), 16); W.hold('L', hoop.parent, { at: [0, -0.2, 0.15], rot: [1.2, 0, 0] });
  cam.position.set(-0.6, 5.6, 8.6); cam.lookAt(0.4, 3.2, -2.8);
  return (t, ph) => {
    const s = Math.sin(ph * 2), u = ph / (Math.PI * 2), up = K.win(ph, 0.25, 0.85, 0.12);
    S.pose({ lean: 0.18, bob: 0.08, headPitch: -0.1, armL: { fwd: 1.6, elbow: 0.5, out: 0.1 }, armR: { fwd: 1.5 + 0.1 * s, elbow: 0.6, out: -0.1 } });
    W.pose({ bob: 1.2, headPitch: 0.3 - 0.55 * up, headYaw: 0.1 * up, armL: { fwd: 1.1, elbow: 1.2 }, armR: { fwd: 1.0 - 0.3 * up, elbow: 1.3 } });
    wil.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph * 2 + i * 0.6); });
    petals.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(o.x + 1.4 * p + 0.3 * Math.sin(p * 9 + o.k * 7), 5.5 - p * 5.3, -3 + 4 * o.k); o.p.rotation.set(p * 8, p * 5, o.k * 4); });
  };
}
