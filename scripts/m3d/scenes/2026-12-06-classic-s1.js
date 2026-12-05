// 12/6 「최척전」 장면1: 봄날 남원. 낮은 흙담 너머로 저고리·치마 차림 옥영이 접은 시 쪽지를 내밀고, 담 이쪽 마당의 두루마기 선비 최척이 책을 든 채 놀라 손을 뻗는다. 초가·장독·매화 꽃잎·버들. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1261 });
  K.ground(scene, { color: '#dad6ca', line: '#cec9bd', tiles: 6, repeat: 6 });
  // 초가(뒤 왼쪽)
  K.box(6, 2.8, 3.2, 0xb0aea6, -5, 1.4, -6.5, scene); const roof = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.9, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x8a867e)), 40); roof.scale.set(1, 0.42, 0.62); roof.position.set(-5, 2.75, -6.5); scene.add(roof);
  K.box(1, 1.8, 0.1, 0x45443f, -5, 0.9, -4.85, scene); K.box(6, 0.4, 1, 0x8a867e, -5, 0.2, -4.4, scene);
  // 흙담(가운데 가로)
  K.box(9, 1.2, 0.6, 0xa8a69e, 1.5, 0.6, -1.6, scene); K.box(9.2, 0.22, 0.9, 0x55534e, 1.5, 1.3, -1.6, scene);
  // 장독 셋
  [[-1.6, -4.2], [-0.8, -4.6], [-2.3, -4.8]].forEach(([x, z], i) => { const j = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.45 + i * 0.05, 12, 8), K.lam(0x55534e)), 40); j.scale.y = 1.1; j.position.set(x, 0.5, z); scene.add(j); });
  // 매화나무(오른쪽) + 버들(왼쪽 앞)
  K.cyl(0.2, 0.3, 3, 0x45443f, 6.5, 1.5, -3.5, scene, 8); const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.8, 12, 9), K.lam(0xe6e4de)), 60); crown.position.set(6.5, 3.6, -3.5); scene.add(crown);
  K.cyl(0.22, 0.3, 4.2, 0x45443f, -6.8, 2.1, 0.5, scene, 8);
  const strands = []; for (let i = 0; i < 7; i++) { const g = new THREE.Group(); g.position.set(-7.4 + i * 0.25, 4.2, 0.2 + (i % 2) * 0.6); scene.add(g); K.line([[0, 0, 0], [0.1, -1.4, 0], [0, -2.6, 0]], g); strands.push(g); }
  // 옥영(담 너머)
  const O = K.person(scene, { x: 2.4, z: -2.6, rot: Math.PI - 0.35, coat: 0xd0cec6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'braid', eyes: 'smile', brows: 'up', mouth: 'small', seed: 12065 });
  const note = K.box(0.4, 0.28, 0.03, 0xf6f4ee, 0, 0, 0, scene); O.hold('R', note, { at: [0, -0.2, -0.05] });
  // 최척(마당, 책)
  const C = K.person(scene, { x: -0.3, z: 0.6, rot: -0.9, coat: 0xeeece4, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12066 });
  const book = K.box(0.5, 0.65, 0.1, 0x3a3a38, 0, 0, 0, scene); C.hold('L', book, { at: [0, -0.2, -0.05], rot: [0.3, 0, 0] });
  const petals = []; for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.08, 6), K.flat(0xfaf9f4)); scene.add(p); petals.push({ p, k: i / 12, x: 2 + (i * 1.3) % 6, z: -3 + (i % 4) }); }
  cam.position.set(2.6, 3.4, 8.6); cam.lookAt(1.2, 1.9, -1.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), give = K.win(ph, 0.15, 0.8, 0.12);
    O.pose({ headPitch: 0.1, headTilt: 0.12 * give, armR: { fwd: 1.1 + 0.4 * give, elbow: 0.4 }, armL: { fwd: 0.3, elbow: 1.2 } });
    C.pose({ headPitch: -0.1, lean: -0.05 * give, armR: { fwd: 0.5 + 0.8 * give, elbow: 0.4 }, armL: { fwd: 0.8, elbow: 1.4 } });
    strands.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph + i * 0.6); });
    petals.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(o.x - p * 3, 4.8 - p * 4.6, o.z); o.p.rotation.set(p * 7, p * 4, 0); });
  };
}
