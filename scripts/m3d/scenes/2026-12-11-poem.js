// 12/11 오늘의 시 「공무도하가」: 새벽안개 강가. 흰 옷 여인(rot -0.5 → 강 쪽, 화면 안쪽 오른편)이 물가에서 오른팔을 강으로 뻗는다. 강 한가운데 흰머리를 푼 사내가 등을 보이며 물속으로 걸어 들어감(뒷모습). 나루 배 곁 사공이 놀라 바라봄. 갈대 흔들림·물결 고리·새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede8, fog: [0xeceae4, 22, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'shore', seed: 1411 });
  K.ground(scene, { color: '#dcd8cc', line: '#d2cec2', tiles: 4, repeat: 4 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(60, 16), K.lam(0x8f8c84)); water.rotation.x = -Math.PI / 2; water.position.set(0, 0.05, -11.2); scene.add(water);
  // 먼 산 능선(안개)
  [[-9, 2.6], [0, 3.4], [10, 2.8]].forEach(([x, h], i) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(7, h * 2, 5), K.lam(0xcfccc4)), 60); m.position.set(x, h, -26); scene.add(m); });
  // 나루 말뚝·배·사공
  K.cyl(0.08, 0.08, 1.4, 0x45443f, 3.6, 0.7, -1.2, scene, 6);
  const boat = new THREE.Group(); boat.position.set(4.6, 0.1, -1.6); boat.rotation.y = 0.3; scene.add(boat);
  K.box(3.0, 0.4, 1.1, 0x55534e, 0, 0.2, 0, boat); K.box(3.2, 0.08, 1.25, 0x2f2e2b, 0, 0.42, 0, boat);
  const F = K.person(scene, { x: 3.4, z: -0.2, rot: Math.PI / 2 + 0.3, coat: 0x6e6a62, outfit: 'vest', sleeve: 0xd8d6ce, pants: 0x45443f, hair: 'kerchief', eyes: 'wide', brows: 'up', mouth: 'open', beard: 'mustache', seed: 14111 });
  const pole = K.cyl(0.035, 0.035, 3.2, 0x45443f, 0, 0, 0, scene, 6); F.hold('L', pole, { at: [0, -0.1, 0] });
  // 여인(물가)
  const W = K.person(scene, { x: -1.6, z: -2.0, rot: -0.35, coat: 0xbcb9b1, outfit: 'jeogori', skirt: 'chima', skirtC: 0xc8c5bd, hair: 'braid', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 14112 });
  // 사내(강 속, 뒷모습, 흰머리)
  const M = K.person(scene, { x: 0.9, z: -7.6, rot: 0.2, coat: 0xe2e0d8, pants: 0xc8c5bd, outfit: 'durumagi', hair: 'long', hairC: 0xf2f0ea, scale: 0.95, seed: 14113 });
  M.root.position.y = -0.8;
  for (let i = 0; i < 9; i++) K.box(2.5 + (i % 3), 0.02, 0.04, 0xd8d6ce, -6 + (i * 2.7) % 13, 0.07, -4 - (i * 1.9) % 12, scene);
  const gourd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.lam(0x55534e)), 30); M.hold('R', gourd, { at: [0, -0.15, 0] });
  const rings = [0, 1, 2].map(i => { const r = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.58, 28), K.flat(0xf6f5f0)); r.rotation.x = -Math.PI / 2; r.position.set(0.9, 0.08, -7.6); scene.add(r); return r; });
  // 갈대
  const reeds = []; for (let i = 0; i < 22; i++) { const g = new THREE.Group(); g.position.set(-7 + (i * 0.47) % 5.2 + (i % 2) * 0.2, 0, -0.6 - (i * 0.37) % 2.2); scene.add(g); K.cyl(0.02, 0.03, 1.6 + (i % 3) * 0.3, 0x6e6a62, 0, 0.8, 0, g, 4); const h = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), K.lam(0x9a968c)), 30); h.scale.y = 2.4; h.position.y = 1.75 + (i % 3) * 0.3; g.add(h); reeds.push(g); }
  const b1 = K.bird(scene, { cx: 1, cy: 5.5, cz: -12, rx: 5, rz: 2, s: 1.1 });
  cam.position.set(-0.2, 3.2, 9.0); cam.lookAt(0.6, 1.9, -4.0);
  [[-3.5, 1.5, 0.5], [-2.2, 2.4, 0.3], [1.4, 1.8, 0.4], [2.6, 3.0, 0.25], [-0.4, 3.2, 0.3]].forEach(([x, z, r]) => { const st = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), K.lam(0x9a968c)), 30); st.scale.y = 0.5; st.position.set(x, r * 0.25, z); scene.add(st); });
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    W.pose({ lean: 0.18, headPitch: -0.05, armR: { fwd: 1.4 + 0.25 * Math.sin(ph), out: 0.15, elbow: 0.2 }, armL: { fwd: 0.6, out: 0.1, elbow: 1.6 } });
    M.pose({ headPitch: -0.1, armR: { fwd: 0.5, out: 0.2, elbow: 0.6 }, armL: { fwd: 0.3 + 0.2 * Math.sin(ph), out: 0.3, elbow: 0.3 } }); M.root.position.y = -1.0 + 0.04 * Math.sin(ph * 2);
    F.pose({ headYaw: -0.4, armL: { fwd: 0.7, elbow: 0.5 }, armR: { fwd: 1.2 + 0.2 * Math.sin(ph * 2), out: 0.2, elbow: 0.3, point: true } });
    rings.forEach((r, i) => { const p = (u + i / 3) % 1; r.scale.setScalar(0.6 + 3.5 * p); r.material.opacity = 1 - p; r.material.transparent = true; });
    reeds.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph + i * 0.5); });
    boat.position.y = 0.1 + 0.05 * Math.sin(ph * 2); b1.update(ph);
  };
}
