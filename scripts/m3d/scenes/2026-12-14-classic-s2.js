// 12/14 「이춘풍전」 장면2: 기생집 뒷마당. 낡은 옷의 춘풍(가운데, 오른쪽으로 걸음, rot -π/2-0.55 → 오른쪽·카메라 쪽)이 물지게를 지고 고개를 숙이고, 툇마루의 추월(왼쪽 위, rot π+0.6)이 팔짱을 끼고 내려다본다. 장독대·빨래·아궁이 연기. 진행 방향 +x, 사람 rot -π/2 쪽. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe9, fog: [0xedebe4, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1403 });
  K.ground(scene, { color: '#dfdbcf', line: '#d5d1c5', tiles: 5, repeat: 5 });
  K.box(4.2, 0.7, 2.4, 0xa8a59d, -3.4, 0.35, -2.8, scene); K.box(4.4, 3.2, 0.12, 0xe6e3da, -3.4, 2.3, -4.0, scene); K.cyl(0.14, 0.14, 4.2, 0x55534e, -1.4, 2.1, -1.7, scene, 8); K.box(4.8, 0.2, 2.6, 0x45443f, -3.4, 4.2, -2.6, scene);
  // 장독대
  const jars = [[2.8, -3.6, 0.5], [3.6, -3.8, 0.4], [3.2, -3.0, 0.35], [4.3, -3.3, 0.45]]; K.box(2.6, 0.3, 1.6, 0xbcb9b1, 3.5, 0.15, -3.4, scene); jars.forEach(([x, z, r]) => { K.cyl(r * 0.7, r, r * 1.8, 0x55534e, x, 0.3 + r * 0.9, z, scene, 12); K.cyl(r * 0.5, r * 0.6, 0.12, 0x45443f, x, 0.3 + r * 1.85, z, scene, 12); });
  // 빨랫줄
  K.line([[0.5, 3.0, -4.6], [5.0, 3.0, -4.6]], scene); const cloths = [1.3, 2.5, 3.7].map((x, i) => { const g = new THREE.Group(); g.position.set(x, 3.0, -4.6); scene.add(g); K.box(0.8, 1.0, 0.03, i % 2 ? 0xbcb9b1 : 0xf2f0ea, 0, -0.5, 0, g); return g; });
  // 아궁이와 연기
  K.box(1.0, 0.8, 0.8, 0x6e6a62, -4.6, 0.4, -1.2, scene); K.box(0.4, 0.35, 0.05, 0x1a1a1a, -4.6, 0.3, -0.78, scene);
  const smoke = []; for (let i = 0; i < 6; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), K.lam(0xf6f4ee)), 10); scene.add(s); smoke.push([s, i / 6]); }
  const G = K.person(scene, { x: -2.6, z: -2.4, rot: Math.PI + 0.6, coat: 0xbcb9b1, outfit: 'jeogori', skirt: 'chima', skirtC: 0x2e2e2c, hair: 'long', eyes: 'narrow', brows: 'stern', mouth: 'frown', seed: 14031, scale: 0.92 });
  G.root.position.y = 0.7;
  const M = K.person(scene, { x: 0.6, z: -0.6, rot: -Math.PI / 2 - 0.55, coat: 0xd8d6ce, outfit: 'vest', sleeve: 0xe8e6de, pants: 0x8a867e, hair: 'topknot', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 14032 });
  // 물지게: 어깨 막대 + 양쪽 물통 (몸에 붙여 함께 흔들림)
  const yoke = new THREE.Group(); M.root.add(yoke); yoke.position.set(0, 3.0, 0.15); const bar = K.cyl(0.05, 0.05, 2.6, 0x45443f, 0, 0, 0, yoke, 6); bar.rotation.z = Math.PI / 2;
  [-1.2, 1.2].forEach(x => { K.line([[x, 0, 0], [x, -1.1, 0]], yoke); K.cyl(0.32, 0.28, 0.55, 0x6e6a62, x, -1.35, 0, yoke, 12); });
  cam.position.set(-0.3, 3.0, 8.8); cam.lookAt(-0.3, 2.1, -1.4);
  return (t, ph) => {
    M.pose({ bob: 0.04 * Math.abs(Math.sin(ph * 2)), lean: 0.18, headPitch: 0.45, armL: { fwd: 0.5, out: 0.25, elbow: 0.6 }, armR: { fwd: 0.5, out: 0.25, elbow: 0.6 } });
    yoke.rotation.x = 0.05 * Math.sin(ph * 2); yoke.position.y = 3.0 - 0.04 * Math.abs(Math.sin(ph * 2));
    G.pose({ headPitch: 0.25, headYaw: -0.2 + 0.1 * Math.sin(ph), armL: { fwd: 0.7, out: -0.35, elbow: 2.2 }, armR: { fwd: 0.6, out: -0.35, elbow: 2.2 } });
    cloths.forEach((g, i) => { g.rotation.x = 0.12 * Math.sin(ph + i); });
    smoke.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(-4.6 + 0.15 * Math.sin(ph * 2 + i), 0.9 + f * 2.2, -1.2); s.scale.setScalar(0.5 + 1.2 * f); });
  };
}
