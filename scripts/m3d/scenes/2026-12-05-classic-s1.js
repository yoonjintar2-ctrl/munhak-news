// 12/5 「운영전」 장면1: 궁궐 정자. 한복 궁녀 셋 — 둘은 낮은 서안 앞에 앉아 붓으로 시를 쓰고, 한 궁녀는 서서 종이를 들고 읽는다. 연못·버들가지·꽃잎 움직임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1208 });
  K.ground(scene, { color: '#dad6ca', line: '#cec9bd', tiles: 6, repeat: 6 });
  // 정자 마루 + 기둥 넷 + 지붕
  K.box(7, 0.5, 4.4, 0x9a968c, 0, 0.25, -2.2, scene);
  [[-3.2, -0.3], [3.2, -0.3], [-3.2, -4.1], [3.2, -4.1]].forEach(([x, z]) => K.cyl(0.16, 0.18, 4.2, 0x55534e, x, 2.6, z, scene, 10));
  const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.6, 4, 1, true), K.lam(0x45443f, { side: THREE.DoubleSide })), 20); roof.rotation.y = Math.PI / 4; roof.position.set(0, 5.4, -2.2); roof.scale.set(1.05, 1, 0.75); scene.add(roof);
  // 연못(앞 오른쪽) + 연잎
  const pond = new THREE.Mesh(new THREE.CircleGeometry(2.2, 24), K.flat(0xc8c6be)); pond.rotation.x = -Math.PI / 2; pond.position.set(5.4, 0.02, 1.2); scene.add(pond);
  const pads = []; [[4.8, 0.8], [5.9, 1.6], [5.2, 2.0]].forEach(([x, z]) => { const p = K.inked(new THREE.Mesh(new THREE.CircleGeometry(0.4, 12), K.lam(0x6e6a62)), 10); p.rotation.x = -Math.PI / 2; p.position.set(x, 0.05, z); scene.add(p); pads.push(p); });
  // 서안 + 종이
  K.box(2.4, 0.5, 0.9, 0x45443f, -0.6, 0.75, -2.0, scene); K.box(0.8, 0.02, 0.6, 0xf6f4ee, -1.1, 1.01, -2.0, scene); K.box(0.8, 0.02, 0.6, 0xf6f4ee, 0.0, 1.01, -2.0, scene);
  // 버들
  K.cyl(0.25, 0.35, 4.5, 0x45443f, -5.8, 2.25, -3, scene, 8);
  const strands = []; for (let i = 0; i < 10; i++) { const g = new THREE.Group(); g.position.set(-6.6 + (i % 5) * 0.4, 4.6, -3.4 + Math.floor(i / 5) * 0.9); scene.add(g); K.line([[0, 0, 0], [0.1, -1.4, 0], [0, -2.8, 0]], g); strands.push(g); }
  // 궁녀 셋(앉은 둘은 치마로 다리를 가리고 몸을 낮춤)
  const A = K.person(scene, { x: -1.1, z: -1.1, rot: Math.PI - 0.15, coat: 0x55534e, outfit: 'jeogori', skirt: 'chima', skirtC: 0x8a867e, hair: 'bun', eyes: 'narrow', brows: 'flat', mouth: 'small', seed: 12081 });
  const B = K.person(scene, { x: 0.1, z: -1.15, rot: Math.PI + 0.15, coat: 0x8a867e, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'braid', eyes: 'dot', brows: 'up', mouth: 'smile', seed: 12082 });
  [A, B].forEach(P => P.root.position.y = -0.55);
  const C = K.person(scene, { x: 2.0, z: -2.6, rot: Math.PI / 2 + 0.7, coat: 0x3a3a38, outfit: 'jeogori', skirt: 'chima', skirtC: 0x9a968c, hair: 'bun', eyes: 'smile', brows: 'up', mouth: 'open', seed: 12083 });
  C.root.position.y = 0.5;
  const paper = K.box(0.7, 0.9, 0.02, 0xf6f4ee, 0, 0, 0, scene); C.hold('R', paper, { at: [0, -0.3, -0.1], rot: [0.2, 0, 0] });
  const brushA = K.cyl(0.03, 0.02, 0.6, 0x1e1e1e, 0, 0, 0, scene, 6); A.hold('R', brushA, { at: [0, -0.15, 0] });
  const brushB = K.cyl(0.03, 0.02, 0.6, 0x1e1e1e, 0, 0, 0, scene, 6); B.hold('R', brushB, { at: [0, -0.15, 0] });
  const petals = []; for (let i = 0; i < 10; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.08, 6), K.flat(0xf6f4ee)); scene.add(p); petals.push({ p, k: i / 10, x: -4 + (i * 1.7) % 9, z: -1 + (i % 3) }); }
  cam.position.set(0.5, 3.6, 7.4); cam.lookAt(0.2, 1.7, -2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2);
    A.pose({ lean: 0.25, headPitch: 0.3, armR: { fwd: 0.9 + 0.08 * s, elbow: 0.9 }, armL: { fwd: 0.5, elbow: 1.0 } });
    B.pose({ lean: 0.2, headPitch: 0.25, headYaw: -0.3 * K.win(ph, 0.5, 0.9, 0.1), armR: { fwd: 0.9 - 0.08 * s, elbow: 0.9 }, armL: { fwd: 0.4, elbow: 1.0 } });
    C.pose({ headPitch: 0.1, armR: { fwd: 1.3, elbow: 0.8 }, armL: { fwd: 0.5 + 0.3 * K.win(ph, 0.2, 0.6, 0.1), out: 0.4, elbow: 0.5 } });
    strands.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph + i * 0.5); });
    pads.forEach((p, i) => { p.position.y = 0.05 + 0.03 * Math.sin(ph * 2 + i); });
    petals.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(o.x - p * 2, 5 - p * 5, o.z); o.p.rotation.set(p * 8, p * 5, 0); });
  };
}
