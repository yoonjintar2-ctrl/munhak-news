// 12/14 「이춘풍전」 장면1: 평양 기생집 마루. 기생 추월(왼쪽, 마루 위, rot π+0.5 → 춘풍 쪽)이 부채를 펴 들고 웃고, 갓 쓴 춘풍(오른쪽 마당, rot π-0.8 → 추월 쪽)이 엽전 꾸러미를 내밀며 넋을 놓고 바라본다. 처마 등롱·매화 가지 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece5, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1402 });
  K.ground(scene, { color: '#e2ded3', line: '#d8d4c9', tiles: 5, repeat: 5 });
  // 마루·기둥·처마·창호 벽
  K.box(6.5, 0.6, 3, 0xa8a59d, -1.6, 0.3, -2.6, scene); for (let i = 0; i < 6; i++) K.box(0.04, 0.02, 3, 0x8a867e, -4.3 + i * 1.1, 0.61, -2.6, scene);
  [-4.7, 1.5].forEach(x => K.cyl(0.15, 0.15, 4.4, 0x55534e, x, 2.2, -1.2, scene, 10));
  const eave = K.box(7.6, 0.18, 2.0, 0x2e2e2c, -1.6, 4.5, -1.6, scene); eave.rotation.x = 0.2; K.box(7.2, 0.3, 3.4, 0x45443f, -1.6, 4.7, -2.8, scene);
  K.box(6.2, 3.0, 0.1, 0xe8e6de, -1.6, 2.1, -4.0, scene); for (let i = 0; i < 5; i++) K.box(0.05, 3.0, 0.05, 0x8a867e, -4.1 + i * 1.25, 2.1, -3.93, scene);
  // 등롱 두 개
  const lanterns = [-3.6, 0.4].map(x => { const g = new THREE.Group(); g.position.set(x, 4.3, -0.8); scene.add(g); K.box(0.02, 0.5, 0.02, 0x2e2e2c, 0, -0.25, 0, g); const l = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 12), K.lam(0xf6f4ee)), 20); l.position.y = -0.75; g.add(l); K.cyl(0.24, 0.24, 0.05, 0x2e2e2c, 0, -0.5, 0, g, 12); K.cyl(0.24, 0.24, 0.05, 0x2e2e2c, 0, -1.0, 0, g, 12); return g; });
  // 소반 위 술병·잔, 병풍
  K.box(1.0, 0.3, 0.7, 0x55534e, -3.4, 0.75, -2.8, scene); K.cyl(0.1, 0.15, 0.4, 0xd8d6ce, -3.6, 1.1, -2.8, scene, 10); K.cyl(0.08, 0.05, 0.1, 0xd8d6ce, -3.2, 0.95, -2.7, scene, 8);
  K.box(1.6, 1.8, 0.06, 0xbcb9b1, -0.2, 1.5, -3.7, scene);
  // 매화
  const plum = new THREE.Group(); plum.position.set(4.6, 0, -2.2); scene.add(plum); K.cyl(0.12, 0.2, 3.4, 0x45443f, 0, 1.7, 0, plum, 7); const br = K.cyl(0.05, 0.08, 2.0, 0x45443f, -0.6, 3.1, 0, plum, 6); br.rotation.z = 0.9; for (let i = 0; i < 9; i++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 5), K.lam(0xf6f4ee)), 20); b.position.set(-1.4 + i * 0.25, 3.3 + 0.4 * Math.sin(i), 0.1 * (i % 3)); plum.add(b); }
  const G = K.person(scene, { x: -1.4, z: -1.9, rot: Math.PI + 0.5, coat: 0xf2f0ea, outfit: 'jeogori', skirt: 'chima', skirtC: 0x2e2e2c, hair: 'long', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 14021, scale: 0.92 });
  G.root.position.y = 0.6;
  const fan = new THREE.Mesh(new THREE.CircleGeometry(0.55, 16, 0, Math.PI), K.lam(0xf6f4ee)); fan.material.side = THREE.DoubleSide; K.inked(fan, 20); G.hold('L', fan, { at: [0, -0.1, -0.1], rot: [0, 0, 0] });
  const M = K.person(scene, { x: 1.9, z: -0.2, rot: Math.PI - 0.8, coat: 0x8a867e, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'open', seed: 14022 });
  const coins = new THREE.Group(); for (let i = 0; i < 6; i++) { const c = K.cyl(0.12, 0.12, 0.04, 0x45443f, 0, -i * 0.08, 0, coins, 10); } M.hold('R', coins, { at: [0, -0.1, -0.1], rot: [0, 0, 0] });
  cam.position.set(-0.2, 2.8, 8.6); cam.lookAt(-0.2, 2.2, -1.4);
  return (t, ph) => {
    G.pose({ headYaw: -0.3 + 0.15 * Math.sin(ph), headTilt: 0.1, armL: { fwd: 1.5, out: 0.3, elbow: 0.8 + 0.2 * Math.sin(ph * 2) }, armR: { fwd: 0.3, elbow: 0.5 } });
    M.pose({ lean: 0.1, headPitch: -0.1, headYaw: 0.15, armR: { fwd: 1.3 + 0.15 * Math.sin(ph), elbow: 0.3 }, armL: { fwd: 0.2, elbow: 0.3 } });
    lanterns.forEach((g, i) => { g.rotation.z = 0.08 * Math.sin(ph + i * 1.5); }); plum.rotation.z = 0.02 * Math.sin(ph);
  };
}
