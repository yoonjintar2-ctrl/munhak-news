// 12/14 「비단」 장면3: 남프랑스 호숫가 정원. 나무 벤치에 숄을 두른 엘렌(왼쪽, 주름치마 pleat, 땋은 머리, 책)과 조끼 차림 에르베(오른쪽)가 나란히 앉아(bob -0.95) 있고, 엘렌은 책을, 에르베는 먼 호수를 본다. 버드나무 가지 흔들림·잔물결·새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'shore', seed: 1404 });
  K.ground(scene, { color: '#e2ded2', line: '#d8d4c8', tiles: 5, repeat: 5 });
  // 호수와 물결
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), K.lam(0xd8d6ce)); lake.rotation.x = -Math.PI / 2; lake.position.set(0, 0.02, -9); scene.add(lake);
  const rip = []; for (let i = 0; i < 9; i++) { const r = K.box(1.6, 0.02, 0.05, 0x8a867e, -6 + (i * 1.7) % 12, 0.05, -4.5 - (i % 3) * 2, scene); rip.push([r, i]); }
  // 벤치
  K.box(3.6, 0.12, 0.8, 0x6e6a62, 0, 0.95, -0.6, scene); K.box(3.6, 0.7, 0.1, 0x6e6a62, 0, 1.5, -1.0, scene); [-1.6, 1.6].forEach(x => K.box(0.12, 0.95, 0.7, 0x45443f, x, 0.47, -0.6, scene));
  // 버드나무
  const wil = new THREE.Group(); wil.position.set(-4.2, 0, -2.4); scene.add(wil); K.cyl(0.25, 0.35, 4.2, 0x45443f, 0, 2.1, 0, wil, 8);
  const strands = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(); const a = i / 12 * Math.PI * 2; g.position.set(Math.cos(a) * 1.3, 4.3, Math.sin(a) * 0.8); wil.add(g); K.box(0.05, 2.6, 0.05, 0x6e6a62, 0, -1.3, 0, g); strands.push(g); }
  const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.4, 10, 8), K.lam(0x8a867e)), 40); crown.position.y = 4.6; crown.scale.y = 0.55; wil.add(crown);
  // 화분·가로등·장미 덤불
  K.cyl(0.35, 0.25, 0.6, 0x77736b, 3.4, 0.3, -0.4, scene, 12); const bush = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), K.lam(0x6e6a62)), 30); bush.position.set(3.4, 0.95, -0.4); scene.add(bush);
  K.cyl(0.06, 0.08, 3.2, 0x2e2e2c, 4.6, 1.6, -2.0, scene, 6); K.box(0.4, 0.5, 0.4, 0xf2f0ea, 4.6, 3.4, -2.0, scene);
  const bird = K.bird(scene, { cx: 1, cy: 5.2, cz: -9, rx: 4, rz: 1, s: 0.7 });
  const E = K.person(scene, { x: -0.8, z: -0.6, rot: Math.PI + 0.25, coat: 0x8a867e, outfit: 'sweater', skirt: 'pleat', skirtC: 0x45443f, scarf: 0xf2f0ea, hair: 'braid', eyes: 'closed', brows: 'flat', mouth: 'smile', seed: 14041, scale: 0.92 });
  const H = K.person(scene, { x: 0.9, z: -0.6, rot: Math.PI - 0.1, coat: 0xd2cfc6, outfit: 'vest', sleeve: 0xe6e3da, pants: 0x45443f, hair: 'short', beard: 'mustache', eyes: 'dot', brows: 'flat', mouth: 'small', seed: 14042 });
  const book = new THREE.Group(); K.box(0.3, 0.4, 0.04, 0x45443f, -0.16, 0, 0, book).rotation.y = 0.35; K.box(0.3, 0.4, 0.04, 0x45443f, 0.16, 0, 0, book).rotation.y = -0.35; E.hold('R', book, { at: [0.1, -0.15, -0.1], rot: [1.0, 0, 0] });
  cam.position.set(0.3, 2.6, 7.2); cam.lookAt(0, 1.6, -1.2);
  return (t, ph) => {
    E.pose({ bob: -0.95, headPitch: 0.35, headYaw: -0.05, armR: { fwd: 0.9, out: -0.2, elbow: 1.3 }, armL: { fwd: 0.8, out: -0.3, elbow: 1.3 } });
    H.pose({ bob: -0.95, headPitch: -0.05, headYaw: 0.2 + 0.15 * Math.sin(ph), armR: { fwd: 0.4, elbow: 1.2 }, armL: { fwd: 0.3, elbow: 1.0 } });
    strands.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph + i * 0.5); g.rotation.x = 0.08 * Math.sin(ph + i); });
    rip.forEach(([r, i]) => { r.position.x = -6 + ((i * 1.7 + 0.5 * Math.sin(ph + i)) % 12); r.scale.x = 1 + 0.3 * Math.sin(ph * 2 + i); });
    bird.update(ph);
  };
}
