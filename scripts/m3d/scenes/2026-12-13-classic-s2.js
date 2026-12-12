// 12/13 「사씨남정기」 장면2: 솟을대문. 보따리를 든 사씨(rot π-0.3, 화면 앞쪽으로 걸어 나오며 headYaw 로 뒤돌아봄)가 대문을 나서고, 문 안쪽 유연수는 등을 돌린 채(rot 0) 서 있다. 대문 곁 버드나무 가지·낙엽·까치. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece6, fog: [0xeae9e2, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1363 });
  K.ground(scene, { color: '#dfdbcf', line: '#d5d1c5', tiles: 5, repeat: 5 });
  // 담장과 대문
  [-4.6, 4.6].forEach(x => { K.box(5.4, 2.0, 0.5, 0xbcb9b1, x, 1.0, -2.6, scene); K.box(5.8, 0.3, 0.9, 0x45443f, x, 2.15, -2.6, scene); });
  [-1.0, 1.0].forEach(x => K.cyl(0.18, 0.18, 3.6, 0x45443f, x, 1.8, -2.6, scene, 10));
  K.box(3.2, 0.35, 1.6, 0x2e2e2c, 0, 3.8, -2.6, scene); const rf = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.2, 0.8, 4), K.lam(0x45443f)), 40); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.5; rf.position.set(0, 4.3, -2.6); scene.add(rf);
  const doorL = K.box(0.9, 3.0, 0.1, 0x6e6a62, -0.55, 1.5, -2.6, scene); doorL.rotation.y = 1.1; doorL.position.x = -0.9;
  const doorR = K.box(0.9, 3.0, 0.1, 0x6e6a62, 0.55, 1.5, -2.6, scene); doorR.rotation.y = -1.1; doorR.position.x = 0.9;
  K.box(5, 0.05, 3, 0xd2cfc6, 0, 0.02, -5, scene);
  const willow = new THREE.Group(); willow.position.set(-3.4, 0, 0.2); scene.add(willow); K.cyl(0.2, 0.3, 3.8, 0x45443f, 0, 1.9, 0, willow, 7); const strands = []; for (let i = 0; i < 9; i++) { const s = new THREE.Group(); s.position.set(-0.8 + i * 0.25, 3.8, 0.2 * Math.sin(i)); willow.add(s); K.box(0.04, 1.8, 0.04, 0x6e6a62, 0, -0.9, 0, s); strands.push(s); }
  const leaves = []; for (let i = 0; i < 6; i++) { const l = K.box(0.12, 0.02, 0.08, 0x8a867e, 0, 0, 0, scene); leaves.push([l, i / 6]); }
  const bird = K.bird(scene, { cx: 2.5, cy: 5.5, cz: -6, rx: 2.5, rz: 1, s: 0.6 });
  const S = K.person(scene, { x: 2.0, z: 1.0, rot: Math.PI - 0.25, coat: 0xe6e3da, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 13631, scale: 0.95 });
  const bundle = K.box(0.5, 0.4, 0.4, 0x8a867e, 0, 0, 0); S.hold('R', bundle, { at: [0, -0.3, 0] });
  const M = K.person(scene, { x: -0.1, z: -4.4, rot: 0, coat: 0x45443f, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'gat', eyes: 'dot', brows: 'stern', mouth: 'line', seed: 13632, scale: 0.9 });
  cam.position.set(0.8, 3.0, 10.4); cam.lookAt(0.2, 2.0, -1.4);
  return (t, ph) => {
    S.pose({ headYaw: 0.9 + 0.2 * Math.sin(ph), torsoYaw: 0.2, headPitch: 0.1, armR: { fwd: 0.15, out: 0.1, elbow: 0.3 }, armL: { fwd: 0.6, elbow: 1.6 }, bob: 0.03 * Math.abs(Math.sin(ph * 2)) });
    M.pose({ headPitch: 0.15, armL: { fwd: 0.1, elbow: 0.3 }, armR: { fwd: 0.1, elbow: 0.3 } });
    strands.forEach((s, i) => { s.rotation.z = 0.15 * Math.sin(ph + i * 0.4); s.rotation.x = 0.08 * Math.cos(ph + i); });
    leaves.forEach(([l, o], i) => { const f = ((t / 3) + o) % 1; l.position.set(-3 + 4 * f + 0.3 * Math.sin(ph * 2 + i), 3.6 - 3.5 * f, 0.5 + 0.3 * i); l.rotation.set(ph * 2 + i, ph, 0); });
    bird.update(ph);
  };
}
