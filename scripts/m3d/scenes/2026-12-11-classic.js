// 12/11 1분 고전 「주생전」 대표: 버드나무 늘어진 강, 작은 배 위에서 도포 차림 선비(rot -π/2 → +x 오른쪽, 여인 쪽)와 머리를 올린 여인(rot +π/2 → -x 왼쪽, 선비 쪽)이 마주 앉아 시를 주고받는다(선비 손에 종이). 배 흔들림·버들가지·물결 줄·새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede6, fog: [0xeae9e2, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'shore', seed: 1431 });
  K.ground(scene, { color: '#dcd9cf', line: '#d0cdc3', tiles: 4, repeat: 4 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(60, 14), K.lam(0x9a978f)); water.rotation.x = -Math.PI / 2; water.position.set(0, 0.05, -2); scene.add(water);
  const lines = []; for (let i = 0; i < 10; i++) lines.push(K.box(1.8 + (i % 3), 0.02, 0.04, 0xdedcd4, -7 + (i * 2.3) % 14, 0.08, 2.5 - (i * 1.3) % 8, scene));
  // 건너편 둑과 정자
  K.box(40, 0.6, 3, 0xc8c5bd, 0, 0.3, -10, scene);
  const pav = new THREE.Group(); pav.position.set(-6, 0.6, -10); scene.add(pav); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => K.cyl(0.08, 0.08, 2, 0x45443f, x, 1, z, pav, 6)); const rf = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.9, 1.0, 4), K.lam(0x55534e)), 40); rf.rotation.y = Math.PI / 4; rf.position.y = 2.5; pav.add(rf);
  // 버드나무
  const wil = []; [[4.5, -6], [7.5, -8], [-3, -8.5]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0.3, z); scene.add(g); K.cyl(0.25, 0.35, 3.4, 0x45443f, 0, 1.7, 0, g, 8); for (let k = 0; k < 9; k++) { const s = new THREE.Group(); s.position.set(Math.cos(k * 0.7) * 1.1, 3.6, Math.sin(k * 0.7) * 0.8); g.add(s); K.box(0.05, 2.4, 0.05, 0x6e6a62, 0, -1.2, 0, s); wil.push(s); } const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8), K.lam(0x9a968c)), 50); c.scale.y = 0.7; c.position.y = 3.8; g.add(c); });
  // 배
  const boat = new THREE.Group(); boat.position.set(0, 0.1, -0.6); scene.add(boat);
  K.box(4.4, 0.45, 1.5, 0x55534e, 0, 0.22, 0, boat); K.box(4.6, 0.1, 1.65, 0x2f2e2b, 0, 0.5, 0, boat); K.box(0.5, 0.25, 0.8, 0x45443f, 2.0, 0.65, 0, boat);
  const M = K.person(boat, { x: -1.0, z: 0, rot: -Math.PI / 2, coat: 0x55534e, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'topknot', eyes: 'smile', brows: 'up', mouth: 'small', seed: 14311, scale: 0.85 });
  const W = K.person(boat, { x: 1.0, z: 0, rot: Math.PI / 2, coat: 0xc8c5bd, outfit: 'coat', skirt: 'long', skirtC: 0x8a867e, hair: 'bun', eyes: 'closed', brows: 'flat', mouth: 'smile', seed: 14312, scale: 0.85 });
  M.root.position.y = 0.15; W.root.position.y = 0.15;
  const paper = K.box(0.35, 0.02, 0.45, 0xf8f7f2, 0, 0, 0, scene); M.hold('R', paper, { at: [0, -0.15, 0.1], rot: [0.3, 0, 0] });
  const bd = K.bird(scene, { cx: 2, cy: 6, cz: -12, rx: 6, rz: 2, s: 1.1 });
  cam.position.set(0.4, 2.6, 6.4); cam.lookAt(0, 1.7, -1.6);
  return (t, ph) => {
    M.pose({ bob: -0.35, headPitch: 0.05, armR: { fwd: 1.2 + 0.25 * Math.sin(ph), out: 0.05, elbow: 0.6 }, armL: { fwd: 0.6, elbow: 1.4 } });
    W.pose({ bob: -0.35, headTilt: 0.1 * Math.sin(ph), armL: { fwd: 0.9 + 0.2 * Math.sin(ph + 1), elbow: 1.3 }, armR: { fwd: 0.5, elbow: 1.6 } });
    boat.position.y = 0.1 + 0.05 * Math.sin(ph * 2); boat.rotation.z = 0.02 * Math.sin(ph * 2 + 1);
    wil.forEach((s, i) => { s.rotation.z = 0.08 * Math.sin(ph + i * 0.3); });
    lines.forEach((l, i) => { l.position.x += 0; l.scale.x = 1 + 0.15 * Math.sin(ph * 2 + i); });
    bd.update(ph);
  };
}
