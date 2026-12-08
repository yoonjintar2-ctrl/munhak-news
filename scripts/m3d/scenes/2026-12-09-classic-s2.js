// 12/9 「장화홍련전」 장면2: 달밤 깊은 산속 못가. 말(멈춰 섬, 머리 -x 왼쪽 = 못 쪽) 위에 저고리·치마 장화(rot π-0.5 → 왼쪽 앞, 소매로 얼굴 가림), 고삐 쥔 상투 장쇠(왼쪽, rot π+0.6 → 오른쪽 앞, 왼팔로 못 가리킴). 말 고개·갈대·소나무 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xd8d6ce, fog: [0xd4d2ca, 22, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1294, night: true });
  K.ground(scene, { color: '#c8c4b6', line: '#bcb8aa', tiles: 6, repeat: 6 });
  const moon = K.inked(new THREE.Mesh(new THREE.CircleGeometry(0.9, 24), K.flat(0xfbfaf6)), 40); moon.position.set(-7, 9, -24); scene.add(moon);
  const pond = new THREE.Mesh(new THREE.CircleGeometry(3, 32), K.lam(0x55534e)); pond.rotation.x = -Math.PI / 2; pond.scale.set(1.5, 1, 1); pond.position.set(-5, 0.02, -2.5); scene.add(pond);
  const pines = []; [[-8, -6], [5.5, -5], [7, -2.5], [-2, -7]].forEach(([x, z], i) => { K.cyl(0.18, 0.25, 3, 0x2e2e2c, x, 1.5, z, scene, 8); const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.3, 3.2, 9), K.lam(0x45443f)), 40); c.position.set(x, 4.2, z); scene.add(c); pines.push(c); });
  [[3.6, -1.2, 0.7], [-2.6, -3.8, 0.9]].forEach(([x, z, r]) => { const b = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), K.lam(0x6e6a62)), 30); b.position.set(x, r * 0.5, z); scene.add(b); });
  const reeds = []; for (let i = 0; i < 10; i++) { const g = new THREE.Group(); g.position.set(-7 + i * 0.6, 0, -0.4 - (i % 3) * 0.5); scene.add(g); K.box(0.04, 1.2, 0.04, 0x45443f, 0, 0.6, 0, g); reeds.push(g); }
  // 말(머리 -x)
  const horse = new THREE.Group(); horse.position.set(1.4, 0, -1.2); scene.add(horse);
  const hb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 9), K.lam(0x8a867e)), 40); hb.scale.set(1.6, 0.8, 0.7); hb.position.y = 1.6; horse.add(hb);
  [[-0.85, -0.25], [0.85, -0.25], [-0.85, 0.25], [0.85, 0.25]].forEach(([x, z]) => K.cyl(0.12, 0.1, 1.25, 0x55534e, x, 0.62, z, horse, 6));
  const neck = new THREE.Group(); neck.position.set(-1.1, 1.9, 0); horse.add(neck); const nk = K.cyl(0.2, 0.26, 1.0, 0x8a867e, -0.25, 0.35, 0, neck, 8); nk.rotation.z = 0.4;
  const hd = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, 0.32), K.lam(0x8a867e)), 30); hd.position.set(-0.6, 0.9, 0); hd.rotation.z = 0.9; neck.add(hd);
  const tail = K.box(0.08, 0.9, 0.08, 0x2e2e2c, 1.4, 1.4, 0, horse); tail.rotation.z = -0.4;
  K.box(1.0, 0.1, 0.9, 0x45443f, 0, 2.2, 0, horse);
  // 장화(말 위, 앉음)
  const J = K.person(scene, { x: 1.4, z: -1.0, rot: Math.PI - 0.5, scale: 0.8, coat: 0xeeece6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'braid', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 12100 });
  // 장쇠
  const S = K.person(scene, { x: -2.7, z: 0.4, rot: Math.PI + 0.6, coat: 0x6e6a62, outfit: 'vest', sleeve: 0x8a867e, pants: 0x45443f, hair: 'topknot', eyes: 'narrow', brows: 'stern', mouth: 'open', seed: 12101 });
  cam.position.set(-0.6, 3.0, 8.2); cam.lookAt(-0.4, 1.9, -1.4);
  return (t, ph) => {
    J.pose({ bob: 1.0, headPitch: 0.3, headTilt: 0.1 * Math.sin(ph), armR: { fwd: 1.3, elbow: 2.0 }, armL: { fwd: 1.2, elbow: 2.1 } });
    S.pose({ headYaw: -0.6, torsoYaw: -0.2, armL: { fwd: 1.3 + 0.15 * Math.sin(ph), out: 0.5, point: true }, armR: { fwd: 0.7, out: -0.2, elbow: 0.6 } });
    neck.rotation.z = 0.12 * Math.sin(ph * 2);
    tail.rotation.z = -0.4 + 0.15 * Math.sin(ph * 2);
    reeds.forEach((g, i) => { g.rotation.z = 0.08 * Math.sin(ph * 2 + i); });
    pines.forEach((c, i) => { c.rotation.z = 0.03 * Math.sin(ph + i); });
  };
}
