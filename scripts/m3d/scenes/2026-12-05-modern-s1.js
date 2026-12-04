// 12/5 『박사가 사랑한 수식』 장면1: 탁상등 켜진 책상 앞. 쪽지 붙은 양복의 노박사가 손목시계를 들어 뒷면을 보여 주고, 앞치마 여인이 몸을 숙여 들여다본다. 탁상등 깜박임·창밖 나뭇잎·종이 팔랑임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae2, fog: [0xe8e6de, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1213 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 5, repeat: 5 });
  K.box(3.2, 0.12, 1.4, 0x6e6c66, 0, 1.5, -2.8, scene); [[-1.5, -0.6], [1.5, -0.6], [-1.5, 0.6], [1.5, 0.6]].forEach(([dx, dz]) => K.box(0.1, 1.5, 0.1, 0x45443f, dx, 0.75, -2.8 + dz, scene));
  // 탁상등
  K.cyl(0.25, 0.3, 0.08, 0x2a2a28, 1.2, 1.6, -3.1, scene, 12); K.line([[1.2, 1.6, -3.1], [1.0, 2.3, -3.0], [0.7, 2.4, -2.9]], scene); const shade = K.cyl(0.08, 0.32, 0.35, 0x2a2a28, 0.7, 2.3, -2.9, scene, 12); const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.28, 14), K.flat(0xffffff)); bulb.rotation.x = Math.PI / 2; bulb.position.set(0.7, 2.12, -2.9); scene.add(bulb);
  for (let i = 0; i < 4; i++) K.box(0.8, 0.15, 0.6, i % 2 ? 0x55534e : 0x9a968c, -1.0, 1.63 + i * 0.15, -3.1, scene);
  const papers = []; for (let i = 0; i < 3; i++) { const p = K.box(0.5, 0.01, 0.7, 0xf6f4ee, 0.0 + i * 0.3, 1.58, -2.6, scene); p.rotation.y = i * 0.5; papers.push(p); }
  // 의자
  K.box(0.9, 0.1, 0.9, 0x55534e, -0.6, 1.0, -1.6, scene); K.box(0.9, 1.0, 0.1, 0x55534e, -0.6, 1.5, -1.15, scene); [[-0.4, -0.4], [0.4, -0.4], [-0.4, 0.4], [0.4, 0.4]].forEach(([dx, dz]) => K.box(0.08, 1.0, 0.08, 0x45443f, -0.6 + dx, 0.5, -1.6 + dz, scene));
  const P = K.person(scene, { x: -0.6, z: -1.7, rot: Math.PI / 2 + 0.6, coat: 0x55534e, pants: 0x45443f, outfit: 'suit', hair: 'bald', glasses: true, eyes: 'smile', brows: 'thick', mouth: 'smile', seed: 12131 });
  const seat = (Q, hip, c) => { [-0.22, 0.22].forEach(x => { K.box(0.38, 0.38, 1.0, c, x, 1.8, -0.45, Q.root); K.box(0.36, hip, 0.36, c, x, 1.8 - hip / 2, -0.95, Q.root); }); return hip - 1.8; };
  const pb = seat(P, 1.05, 0x45443f);
  [[-0.2, 0.9], [0.2, 0.7], [0.0, 0.4], [-0.25, 0.2]].forEach(([x, y]) => { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.14), K.flat(0xffffff)); n.position.set(x, y, -0.34); n.rotation.y = Math.PI; P.torso.add(n); K.inked(n, 10); });
  const watch = K.cyl(0.14, 0.14, 0.05, 0xc8c4bc, 0, 0, 0, scene, 16); P.hold('R', watch, { at: [0, -0.15, -0.05], rot: [Math.PI / 2, 0, 0] });
  const H = K.person(scene, { x: 1.4, z: -1.2, rot: Math.PI / 2 + 0.9, coat: 0x8a867e, outfit: 'apron', skirt: 'a', skirtC: 0x45443f, hair: 'bob', eyes: 'wide', brows: 'up', mouth: 'small', seed: 12132 });
  const leaf = new THREE.Group(); leaf.position.set(4.0, 3.6, -4.6); scene.add(leaf); K.line([[0, 0, 0], [-1.2, -0.5, 0]], leaf); [[-0.4, -0.2], [-0.8, -0.35], [-1.2, -0.5]].forEach(([x, y]) => { const l = new THREE.Mesh(new THREE.CircleGeometry(0.14, 6), K.flat(0x6e6a62)); l.position.set(x, y, 0.05); leaf.add(l); });
  cam.position.set(1.4, 3.0, 5.2); cam.lookAt(0.2, 1.9, -1.6);
  return (t, ph) => {
    const s = Math.sin(ph), w = K.win(ph, 0.2, 0.75, 0.12);
    P.pose({ bob: pb, headPitch: 0.05, armR: { fwd: 1.2 + 0.4 * w, elbow: 0.9, out: 0.1 }, armL: { fwd: 0.6, elbow: 0.8 } });
    H.pose({ lean: 0.2 + 0.15 * w, headPitch: 0.25, armL: { fwd: 0.4, elbow: 1.0 }, armR: { fwd: 0.4, elbow: 1.0 } });
    bulb.material.color.setScalar(0.88 + 0.12 * Math.sin(ph * 6));
    papers.forEach((p, i) => { p.rotation.z = 0.05 * Math.sin(ph * 2 + i); });
    leaf.rotation.z = 0.1 * Math.sin(ph);
  };
}
