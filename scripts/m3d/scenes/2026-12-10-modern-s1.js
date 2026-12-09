// 12/10 「비둘기」 장면1: 기울어진 천장의 파리 다락방. 좁은 침대 끝에 앉은 셔츠·조끼 사내(rot π-0.3)가 몸을 숙여 구두끈을 맨다. 탁자·전열기·선반 위 자명종(흔들림), 작은 창 너머 회색 지붕들·굴뚝 연기. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae2, fog: [0xe8e6de, 25, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1317 });
  K.ground(scene, { color: '#d8d2c4', line: '#ccc6b8', tiles: 8, repeat: 8 });
  // 벽·기운 천장
  K.box(8, 3.2, 0.2, 0xd8d6ce, 0, 1.6, -3, scene); const ceil = K.box(8, 0.15, 3.0, 0xe4e2da, 0, 3.9, -1.8, scene); ceil.rotation.x = -0.35;
  // 창(지붕들)
  const win = K.box(1.4, 1.0, 0.05, 0xf2f0ea, 1.6, 2.1, -2.88, scene); K.box(0.05, 1.0, 0.06, 0x45443f, 1.6, 2.1, -2.85, scene); K.box(1.4, 0.05, 0.06, 0x45443f, 1.6, 2.1, -2.85, scene);
  [[1.1, 1.75], [1.6, 1.85], [2.05, 1.7]].forEach(([x, y]) => K.box(0.35, 0.25, 0.03, 0x8a867e, x, y, -2.84, scene));
  const puff = []; for (let i = 0; i < 4; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.lam(0xd8d6ce)), 60); scene.add(m); puff.push({ m, k: i / 4 }); }
  // 침대
  K.box(1.2, 0.45, 2.6, 0xeeece6, -1.4, 0.35, -1.6, scene); K.box(1.2, 0.15, 0.5, 0xf6f4ee, -1.4, 0.65, -2.6, scene); K.box(1.25, 0.9, 0.08, 0x45443f, -1.4, 0.45, -2.95, scene);
  // 탁자·전열기·선반·자명종
  K.box(0.9, 0.06, 0.6, 0x6e6a62, 2.3, 0.8, -2.3, scene); [[1.9, -2.55], [2.7, -2.55], [1.9, -2.05], [2.7, -2.05]].forEach(([x, z]) => K.box(0.05, 0.8, 0.05, 0x45443f, x, 0.4, z, scene));
  K.box(0.35, 0.08, 0.3, 0x2e2e2c, 2.1, 0.87, -2.3, scene); K.cyl(0.12, 0.1, 0.18, 0x8a867e, 2.5, 0.92, -2.3, scene, 10);
  K.box(1.2, 0.05, 0.3, 0x55534e, -0.2, 2.2, -2.82, scene);
  const clock = new THREE.Group(); clock.position.set(-0.4, 2.36, -2.8); scene.add(clock); const cf = K.cyl(0.12, 0.12, 0.07, 0xf2f0ea, 0, 0, 0, clock, 16); cf.rotation.x = Math.PI / 2; [-0.08, 0.08].forEach(x => K.cyl(0.04, 0.04, 0.03, 0x2e2e2c, x, 0.13, 0, clock, 8));
  K.box(0.3, 0.4, 0.2, 0x8a867e, 0.2, 2.42, -2.8, scene);
  // 사내
  const P = K.person(scene, { x: -1.3, z: -0.9, rot: Math.PI - 0.2, coat: 0x55534e, outfit: 'vest', sleeve: 0xeeece6, pants: 0x2e2e2c, hair: 'short', eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 12216 });
  cam.position.set(0.4, 2.4, 6.2); cam.lookAt(0.0, 1.3, -1.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ bob: -0.45, lean: -0.55, headPitch: -0.35, armL: { fwd: 0.35 + 0.1 * Math.sin(ph * 4), out: 0.1, elbow: 0.3 }, armR: { fwd: 0.35 - 0.1 * Math.sin(ph * 4), out: 0.1, elbow: 0.3 } });
    clock.rotation.z = 0.06 * Math.sin(ph * 8);
    puff.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(1.15 + p * 0.25, 2.0 + p * 0.5, -2.82); o.m.scale.setScalar(0.6 + p); });
  };
}
