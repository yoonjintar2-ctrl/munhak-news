// 12/5 「운영전」 장면4: 궁궐 뜰. 갓에 짙은 도포 차림의 안평대군이 서 있고, 한복 궁녀 셋이 고개 숙여 무릎 꿇었으며 맨 앞 궁녀가 두 손으로 글(종이)을 올린다. 처마 풍경·나뭇가지 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1211 });
  K.ground(scene, { color: '#dcd8ce', line: '#d0ccc2', tiles: 7, repeat: 7 });
  // 전각(기단·기둥·지붕) + 처마 풍경
  K.box(10, 0.8, 3.4, 0xb8b4aa, 0, 0.4, -6.4, scene);
  for (let i = 0; i < 5; i++) K.cyl(0.18, 0.2, 3.2, 0x55534e, -4 + i * 2, 2.4, -5.2, scene, 10);
  K.box(10, 3.2, 0.2, 0xd2cec4, 0, 2.4, -7.2, scene);
  const roof = K.box(12, 0.5, 4.6, 0x3a3a38, 0, 4.2, -6.2, scene); roof.rotation.x = 0.12;
  const bells = []; [-5.5, 5.5].forEach(x => { const g = new THREE.Group(); g.position.set(x, 4.0, -4.0); scene.add(g); K.line([[0, 0, 0], [0, -0.5, 0]], g); K.cyl(0.1, 0.16, 0.3, 0x2a2a28, 0, -0.65, 0, g, 8); bells.push(g); });
  // 돌계단·석등
  K.box(2.4, 0.4, 0.8, 0x9a968c, 0, 0.2, -4.4, scene);
  K.cyl(0.25, 0.3, 1.2, 0x8a867e, -4.8, 0.6, -2.0, scene, 6); K.box(0.7, 0.6, 0.7, 0xa8a49a, -4.8, 1.5, -2.0, scene); K.cyl(0.05, 0.5, 0.4, 0x6e6a62, -4.8, 2.0, -2.0, scene, 4);
  // 나무
  K.cyl(0.25, 0.32, 3.5, 0x45443f, 5.2, 1.75, -2.6, scene, 8); const crown = new THREE.Group(); crown.position.set(5.2, 4.0, -2.6); scene.add(crown); [[0, 0, 1.3], [-0.9, -0.3, 0.9], [0.8, -0.2, 1.0]].forEach(([x, y, r]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), K.lam(0x8a867c)), 40); m.position.set(x, y, 0); crown.add(m); });
  // 대군
  const P = K.person(scene, { x: 0, z: -3.4, rot: Math.PI, coat: 0x3a3a38, pants: 0x2a2a28, outfit: 'durumagi', hair: 'gat', beard: 'mustache', eyes: 'narrow', brows: 'stern', mouth: 'frown', seed: 12111 });
  P.root.position.y = 0.4;
  // 궁녀 셋(무릎 꿇음)
  const L = [[-2.3, -0.4, 0x55534e, 0xb8b4aa, 'bun'], [0, -1.0, 0x8a867e, 0x45443f, 'braid'], [2.3, -0.4, 0x45443f, 0x9a968c, 'bun']].map(([x, z, c, sc, h], i) => {
    const Q = K.person(scene, { x, z, rot: 0, coat: c, outfit: 'jeogori', skirt: 'chima', skirtC: sc, hair: h, eyes: 'closed', brows: 'worried', mouth: 'small', seed: 12112 + i }); Q.root.position.y = -0.75; return Q; });
  const letter = K.box(0.7, 0.04, 0.5, 0xf6f4ee, 0, 0, 0, scene); L[1].hold('R', letter, { at: [-0.25, -0.12, -0.05] });
  cam.position.set(4.6, 6.2, 9.5); cam.lookAt(0, 1.6, -2.6);
  return (t, ph) => {
    const s = Math.sin(ph), w = K.win(ph, 0.25, 0.75, 0.12);
    P.pose({ headPitch: 0.15, headYaw: 0.15 * s, armL: { fwd: 0.2, out: 0.15 }, armR: { fwd: 0.9 * w, elbow: 0.6 } });
    L.forEach((Q, i) => Q.pose({ lean: i === 1 ? 0.25 : 0.45 + 0.05 * Math.sin(ph + i), headPitch: 0.35, armL: { fwd: i === 1 ? 1.3 : 0.6, elbow: i === 1 ? 0.3 : 1.2 }, armR: { fwd: i === 1 ? 1.3 : 0.6, elbow: i === 1 ? 0.3 : 1.2 } }));
    bells.forEach((g, i) => { g.rotation.z = 0.2 * Math.sin(ph * 2 + i); });
    crown.rotation.z = 0.04 * Math.sin(ph);
  };
}
