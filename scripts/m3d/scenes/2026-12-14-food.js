// 12/14 문학 한술 국밥(함민복 「긍정적인 밥」): 장터 국밥집 나무 탁자. 검은 뚝배기에 밥 만 국밥(김 오름), 깍두기 종지, 긴 숟가락, 굵은 소금 종지, 얇은 시집 한 권. 뒤로 창밖 눈발, 벽 선반의 항아리·주전자. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee7, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1440 });
  K.ground(scene, { color: '#e0dacb', line: '#d6d0c1', tiles: 6, repeat: 6 });
  K.box(9, 3.8, 0.2, 0xe8e5dc, 0, 1.9, -3, scene);
  // 창(바깥 눈)
  K.box(2.6, 1.6, 0.05, 0xf8f7f2, -1.6, 2.4, -2.88, scene); K.box(2.7, 0.08, 0.08, 0x55534e, -1.6, 3.2, -2.84, scene); K.box(2.7, 0.08, 0.08, 0x55534e, -1.6, 1.6, -2.84, scene); [-2.9, -1.6, -0.3].forEach(x => K.box(0.08, 1.6, 0.08, 0x55534e, x, 2.4, -2.84, scene));
  const snow = []; for (let i = 0; i < 20; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), K.flat(0x45443f)); scene.add(s); snow.push([s, (i * 0.618) % 1, -2.8 + (i * 0.37) % 2.4]); }
  // 선반·항아리·주전자
  K.box(2.4, 0.08, 0.4, 0x6e6a62, 1.8, 2.6, -2.75, scene); K.cyl(0.2, 0.26, 0.5, 0x45443f, 1.2, 2.9, -2.75, scene, 12); K.cyl(0.16, 0.2, 0.4, 0x55534e, 1.8, 2.85, -2.75, scene, 12); K.cyl(0.18, 0.22, 0.3, 0x8a867e, 2.5, 2.8, -2.75, scene, 12);
  // 탁자
  K.box(3.6, 0.14, 2.0, 0x8a867e, 0, 1.0, 0, scene); [[-1.6, -0.85], [1.6, -0.85], [-1.6, 0.85], [1.6, 0.85]].forEach(([x, z]) => K.box(0.12, 1.0, 0.12, 0x45443f, x, 0.5, z, scene));
  for (let i = 0; i < 4; i++) K.box(3.6, 0.005, 0.02, 0x6e6a62, 0, 1.075, -0.7 + i * 0.45, scene);
  // 뚝배기 + 국 + 밥
  K.cyl(0.55, 0.42, 0.45, 0x2a2a28, 0, 1.3, 0.05, scene, 24); K.cyl(0.5, 0.5, 0.03, 0xc8c5bd, 0, 1.5, 0.05, scene, 24);
  const rice = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 8), K.lam(0xf2f0ea)), 40); rice.scale.y = 0.35; rice.position.set(0.08, 1.52, 0.1); scene.add(rice);
  [[-0.2, -0.1], [0.25, 0.25], [-0.1, 0.3]].forEach(([x, z]) => K.box(0.14, 0.03, 0.08, 0x55534e, x, 1.53, 0.05 + z, scene)); // 고기·파
  K.cyl(0.7, 0.7, 0.04, 0x6e6a62, 0, 1.09, 0.05, scene, 24); // 받침
  // 깍두기 종지
  K.cyl(0.25, 0.2, 0.14, 0xf6f4ee, 1.05, 1.15, 0.35, scene, 16); [[0, 0], [0.1, 0.06], [-0.08, 0.05], [0.04, -0.09]].forEach(([x, z]) => K.box(0.1, 0.1, 0.1, 0x8a867e, 1.05 + x, 1.25, 0.35 + z, scene));
  // 소금 종지
  K.cyl(0.16, 0.13, 0.1, 0xf6f4ee, 1.0, 1.12, -0.35, scene, 14); K.cyl(0.13, 0.13, 0.02, 0xd8d6ce, 1.0, 1.17, -0.35, scene, 14);
  // 숟가락
  const sp = new THREE.Group(); sp.position.set(-0.85, 1.1, 0.45); sp.rotation.y = 0.3; scene.add(sp); K.box(0.05, 0.02, 0.9, 0x45443f, 0, 0, 0, sp); const bowl = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 6), K.lam(0x45443f))); bowl.scale.y = 0.3; bowl.position.z = -0.5; sp.add(bowl);
  // 시집
  const book = new THREE.Group(); book.position.set(-1.1, 1.1, -0.35); book.rotation.y = -0.25; scene.add(book); K.box(0.7, 0.05, 0.95, 0x55534e, 0, 0, 0, book); K.box(0.66, 0.03, 0.91, 0xf6f4ee, 0, 0.035, 0, book);
  // 김
  const steam = []; for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), K.lam(0xfbfaf6, { transparent: true, opacity: 0.75 })); scene.add(s); steam.push([s, i / 7]); }
  cam.position.set(0.2, 2.6, 3.7); cam.lookAt(-0.1, 1.5, -0.6);
  return (t, ph) => {
    snow.forEach(([s, k, x]) => { const p = ((t / 3) + k) % 1; s.position.set(x + 0.12 * Math.sin(ph + k * 6), 3.1 - p * 1.4, -2.84); });
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(0.25 * Math.sin(ph * 2 + i * 1.7), 1.6 + f * 1.3, 0.05 + 0.08 * Math.cos(ph + i)); s.scale.setScalar(0.4 + 0.9 * f); });
    sp.rotation.y = 0.3 + 0.03 * Math.sin(ph);
  };
}
