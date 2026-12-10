// 12/11 「주생전」 장면2: 승상 댁 별채의 밤. 둥근 달창 아래 낮은 탁자, 비단옷 아가씨(rot π-0.9 → 왼쪽 앞, 선비 쪽)가 시를 적은 종이를 건네고, 선비(rot π+0.9 → 오른쪽 앞)가 받는다. 걸린 등롱 흔들림·촛불·창밖 달. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe2e0d8, fog: [0xdedcd4, 20, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1442 });
  K.ground(scene, { color: '#d6d2c6', line: '#cac6ba', tiles: 6, repeat: 6 });
  K.box(10, 4.5, 0.3, 0xd2d0c8, 0, 2.25, -3, scene);
  const mw = K.cyl(1.2, 1.2, 0.1, 0x55534e, 0, 2.6, -2.84, scene, 32); mw.rotation.x = Math.PI / 2; const moon = K.cyl(0.35, 0.35, 0.05, 0xfbfaf6, 0.4, 2.9, -2.78, scene, 20); moon.rotation.x = Math.PI / 2;
  for (let i = 0; i < 3; i++) K.box(0.04, 2.4, 0.06, 0x8a867e, -0.6 + i * 0.6, 2.6, -2.78, scene);
  // 병풍·화분·서안
  for (let i = 0; i < 4; i++) { const p = K.box(0.9, 2.2, 0.06, i % 2 ? 0xc8c6be : 0xeeece6, -4.2 + i * 0.85, 1.1, -2.4 + (i % 2) * 0.2, scene); }
  K.cyl(0.3, 0.22, 0.5, 0x45443f, 3.6, 0.25, -2.2, scene, 12); const pl = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), K.lam(0x6e6a62)), 40); pl.position.set(3.6, 0.9, -2.2); scene.add(pl);
  K.box(1.8, 0.1, 0.9, 0x45443f, 0, 0.75, -0.6, scene); [[-0.8, -0.35], [0.8, -0.35], [-0.8, 0.35], [0.8, 0.35]].forEach(([x, z]) => K.box(0.08, 0.7, 0.08, 0x2e2e2c, x, 0.37, -0.6 + z, scene));
  K.box(0.5, 0.02, 0.35, 0xf6f4ee, -0.3, 0.81, -0.6, scene); const brush = K.cyl(0.02, 0.02, 0.4, 0x1e1e1e, 0.4, 0.83, -0.6, scene, 6); brush.rotation.z = Math.PI / 2;
  K.cyl(0.05, 0.07, 0.25, 0xeeece6, 0.6, 0.92, -0.75, scene, 8); const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 8), K.flat(0xfbfaf6)), 60); flame.position.set(0.6, 1.12, -0.75); scene.add(flame);
  const lan = new THREE.Group(); lan.position.set(-1.6, 4.2, -1.2); scene.add(lan); K.box(0.02, 0.8, 0.02, 0x2e2e2c, 0, -0.4, 0, lan); const lb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), K.lam(0xf2f0ea)), 40); lb.scale.y = 1.3; lb.position.y = -1.1; lan.add(lb);
  const W = K.person(scene, { x: 1.1, z: -0.4, rot: Math.PI / 2 + 0.2, coat: 0x8a867e, outfit: 'jeogori', skirt: 'long', skirtC: 0xc8c5bd, hair: 'bun', eyes: 'closed', brows: 'flat', mouth: 'smile', seed: 14421 });
  const M = K.person(scene, { x: -1.1, z: -0.4, rot: -Math.PI / 2 - 0.2, coat: 0x45443f, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'topknot', eyes: 'oval', brows: 'up', mouth: 'small', seed: 14422 });
  const paper = K.box(0.3, 0.02, 0.4, 0xfbfaf6, 0, 0, 0, scene); W.hold('R', paper, { at: [0, -0.12, 0.1], rot: [0.4, 0, 0] });
  cam.position.set(0.0, 2.2, 5.0); cam.lookAt(0, 1.6, -1.0);
  return (t, ph) => {
    W.pose({ bob: -0.35, headPitch: 0.1, armR: { fwd: 1.25 + 0.15 * Math.sin(ph), out: -0.05, elbow: 0.4 }, armL: { fwd: 0.6, elbow: 1.5 } });
    M.pose({ bob: -0.35, headTilt: 0.06 * Math.sin(ph), armL: { fwd: 1.1 + 0.2 * Math.sin(ph + 0.6), out: 0, elbow: 0.5 }, armR: { fwd: 0.5, elbow: 1.4 } });
    lan.rotation.z = 0.08 * Math.sin(ph); flame.scale.set(1 + 0.15 * Math.sin(ph * 6), 1 + 0.2 * Math.sin(ph * 4), 1);
  };
}
