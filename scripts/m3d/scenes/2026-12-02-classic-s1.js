// 12/2 「이생규장전」 장면①(after 2): 보름달 밤 꽃나무 뜰의 작은 누각. 갓 쓴 도포 선비(rot -π/2+0.6)가 접은 시 종이를 내밀고, 저고리·치마 처녀(rot π/2-0.6)가 두 손으로 받으며 수줍게 고개 숙임. 등롱 흔들림·꽃잎·달. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xc8c6c0, fog: [0xc4c2bc, 35, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1441, night: true });
  K.ground(scene, { color: '#b8b4aa', line: '#aeaaa0', tiles: 5, repeat: 5 });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32), new THREE.MeshBasicMaterial({ color: 0xffffff })); moon.position.set(-7, 11, -30); scene.add(moon);
  // 누각 바닥·기둥·지붕
  K.box(7, 0.8, 5, 0x8a8782, 0, 0.4, -2.5, scene);
  [[-3.2, -4.8], [3.2, -4.8], [-3.2, -0.2], [3.2, -0.2]].forEach(([x, z]) => K.cyl(0.15, 0.17, 4.2, 0x2a2a28, x, 2.9, z, scene, 8));
  K.box(7.6, 0.25, 5.6, 0x2a2a28, 0, 5.0, -2.5, scene); const rf = K.cyl(0.3, 5.4, 1.5, 0x3a3936, 0, 5.8, -2.5, scene, 4); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.75;
  // 난간
  K.box(7, 0.1, 0.1, 0x45443f, 0, 1.6, -0.2, scene); for (let i = 0; i < 8; i++) K.box(0.08, 0.8, 0.08, 0x45443f, -3 + i * 0.86, 1.2, -0.2, scene);
  // 작은 상 + 벼루·종이
  K.box(1.4, 0.5, 0.8, 0x55534e, 0, 1.05, -3.6, scene); K.box(0.5, 0.06, 0.35, 0x1e1e1e, -0.3, 1.33, -3.6, scene); K.box(0.5, 0.02, 0.4, 0xfbfaf6, 0.35, 1.32, -3.6, scene);
  // 등롱(흔들림)
  const lan = new THREE.Group(); lan.position.set(2.4, 4.85, -1.2); scene.add(lan); K.cyl(0.02, 0.02, 0.6, 0x2a2a28, 0, -0.3, 0, lan, 4);
  const lb = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.7, 12), new THREE.MeshBasicMaterial({ color: 0xfffdf6 })); lb.position.y = -0.95; lan.add(lb);
  // 꽃나무
  [[-6, -4], [6.5, -5], [-5.5, 2]].forEach(([x, z]) => { K.cyl(0.2, 0.28, 2.8, 0x2a2a28, x, 1.4, z, scene, 8); const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 9), K.lam(0xe8e6e0)), 70); m.position.set(x, 3.6, z); scene.add(m); });
  const petals = []; for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.09), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })); scene.add(p); petals.push({ p, k: i / 12, x: -4 + (i * 0.73) % 8 }); }
  const S = K.person(scene, { x: -1.0, z: -2.2, rot: -Math.PI / 2 - 0.5, coat: 0xeeece6, outfit: 'durumagi', hair: 'gat', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 14411 });
  S.root.position.y = 0.8;
  const W = K.person(scene, { x: 1.1, z: -2.0, rot: Math.PI / 2 + 0.5, coat: 0xf2f0ea, outfit: 'jeogori', skirt: 'chima', skirtC: 0x3a3936, hair: 'bun', eyes: 'closed', brows: 'up', mouth: 'smile', seed: 14412, scale: 0.88 });
  const paper = K.box(0.45, 0.32, 0.02, 0xfbfaf6, 0, 0, 0, new THREE.Group()); S.hold('R', paper.parent, { at: [0, -0.15, 0.05] });
  cam.position.set(0, 3.6, 8.6); cam.lookAt(0, 2.8, -2.2);
  return (t, ph) => {
    const s = Math.sin(ph * 2), u = ph / (Math.PI * 2), g = K.win(ph, 0.2, 0.8, 0.15);
    S.pose({ bob: 0.8, lean: 0.08, headPitch: 0.1, armR: { fwd: 1.2 + 0.35 * g, elbow: 0.5, out: -0.1 }, armL: { fwd: 0.3, elbow: 0.4 } });
    W.pose({ bob: 0.8, headPitch: 0.35 - 0.1 * s, headTilt: 0.1, armL: { fwd: 1.0 + 0.3 * g, elbow: 0.9, out: -0.15 }, armR: { fwd: 1.0 + 0.3 * g, elbow: 0.9, out: -0.15 } });
    lan.rotation.z = 0.15 * Math.sin(ph * 2); lan.rotation.x = 0.06 * Math.cos(ph * 2);
    petals.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(o.x + 0.3 * Math.sin(p * 8 + o.k * 6), 5.2 - p * 4.8, 0.5 + o.k); o.p.rotation.set(p * 7, p * 4, o.k * 3); });
  };
}
