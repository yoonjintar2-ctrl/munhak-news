// 12/11 「키친」 장면4(결말): 달밤, 일본식 여관 기와지붕 위에 오른 단발머리 아가씨(rot -0.3 → 안쪽, 뒤 2층 창 쪽, 비스듬히 옆모습)가 보자기에 싼 그릇을 들고 2층 창(불 켜짐)을 두드린다. 창에 청년 그림자. 소나무 가지·달·지붕 위 고양이 없음. 카메라 고정(밤이라 약간 어둡게)
export const secs = 3;
export const opts = { bg: 0xd2d0c8, fog: [0xcecbc3, 25, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1455, night: true });
  K.ground(scene, { color: '#c8c4ba', line: '#bcb8ae', tiles: 6, repeat: 6 });
  // 여관 2층 벽·창
  K.box(6, 5.5, 2.0, 0xbcb9b1, -2.2, 2.75, -2.6, scene);
  K.box(1.6, 1.3, 0.06, 0xfbfaf6, -1.6, 3.9, -1.52, scene); for (let i = 0; i < 4; i++) K.box(0.03, 1.3, 0.08, 0x6e6a62, -2.2 + i * 0.4, 3.9, -1.5, scene); for (let j = 0; j < 3; j++) K.box(1.6, 0.03, 0.08, 0x6e6a62, -1.6, 3.4 + j * 0.45, -1.5, scene);
  const shadow = K.box(0.5, 0.8, 0.02, 0x6e6a62, -1.8, 3.8, -1.49, scene);
  // 1층 지붕(기와, 완만한 경사) — 아가씨가 그 위에 선다
  const roof = K.box(7, 0.2, 2.4, 0x45443f, -2.2, 2.45, -0.4, scene); roof.rotation.x = 0.12; for (let i = 0; i < 12; i++) { const r = K.box(0.08, 0.1, 2.4, 0x2e2e2c, -5.4 + i * 0.6, 2.58, -0.4, scene); r.rotation.x = 0.12; }
  K.box(6, 2.3, 2.0, 0xa8a59d, -2.2, 1.15, -0.6, scene); K.box(1.0, 1.6, 0.05, 0x6e6a62, -1.0, 0.8, 0.42, scene); const lantern = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.flat(0xfbfaf6)), 40); lantern.position.set(0.2, 1.9, 0.6); scene.add(lantern);
  const moon = K.cyl(0.6, 0.6, 0.1, 0xfbfaf6, 4.0, 7.0, -12, scene, 24); moon.rotation.x = Math.PI / 2;
  const pine = new THREE.Group(); pine.position.set(3.4, 0, -2.5); scene.add(pine); K.cyl(0.18, 0.28, 4.6, 0x2e2e2c, 0, 2.3, 0, pine, 8); const br = []; for (let k = 0; k < 3; k++) { const g = new THREE.Group(); g.position.set(0, 2.6 + k * 0.9, 0); pine.add(g); const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.2 - k * 0.25, 1.0, 10), K.lam(0x45443f)), 40); g.add(c); br.push(g); }
  const G = K.person(scene, { x: -1.0, z: -0.6, rot: -0.3, coat: 0x6e6a62, outfit: 'longcoat', skirt: 'pencil', skirtC: 0x2e2e2c, hair: 'bob', eyes: 'wide', brows: 'up', mouth: 'smile', seed: 14551, scale: 0.92 });
  G.root.position.y = 2.55;
  const pkg = K.box(0.35, 0.28, 0.35, 0xeeece6, 0, 0, 0, scene); G.hold('L', pkg, { at: [0, -0.2, 0] });
  cam.position.set(0.6, 3.6, 5.2); cam.lookAt(-1.2, 3.4, -1.6);
  return (t, ph) => {
    const knock = Math.max(0, Math.sin(ph * 4));
    G.pose({ lean: 0.05, headPitch: -0.25, armR: { fwd: 2.0, out: 0.05, elbow: 0.4 + 0.6 * knock }, armL: { fwd: 0.7, elbow: 1.2 } }); lantern.rotation.z = 0.1 * Math.sin(ph);
    shadow.position.x = -1.8 + 0.15 * Math.sin(ph); br.forEach((g, i) => { g.rotation.y = 0.05 * Math.sin(ph + i); });
  };
}
