// 12/12 오늘의 소설 구절 『마담 보바리』: 시골집 창가. 머리를 올린 여인(rot -0.3, 화면 안쪽 탁자)이 탁자 위 큰 지도를 오른손 검지로 짚으며 창밖으로 고개를 돌림. 뒤 안락의자의 조끼 차림 남편이 신문을 읽음. 커튼·촛불 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xefede7, fog: [0xebe9e3, 24, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1212 });
  K.ground(scene, { color: '#ddd8cb', line: '#d3cec1', tiles: 6, repeat: 6 });
  K.box(10, 4, 0.2, 0xe4e1d8, 0, 2, -3.4, scene);
  K.box(1.8, 2.2, 0.05, 0xf8f6f0, -2.2, 2.1, -3.28, scene); K.box(0.05, 2.2, 0.08, 0x45443f, -2.2, 2.1, -3.25, scene); K.box(1.8, 0.05, 0.08, 0x45443f, -2.2, 2.1, -3.25, scene);
  const cur = []; [-3.3, -1.1].forEach(x => { const g = new THREE.Group(); g.position.set(x, 3.3, -3.15); scene.add(g); K.box(0.5, 2.6, 0.05, 0x8a867e, 0, -1.3, 0, g); cur.push(g); });
  // 탁자·지도·촛대
  K.box(2.2, 0.08, 1.2, 0x55534e, -0.6, 1.0, -0.8, scene); [[-1.6, -1.3], [0.4, -1.3], [-1.6, -0.3], [0.4, -0.3]].forEach(([x, z]) => K.box(0.08, 1.0, 0.08, 0x45443f, x, 0.5, z, scene));
  const map = K.box(1.3, 0.02, 0.9, 0xf4f2ea, -0.7, 1.05, -0.8, scene); for (let i = 0; i < 5; i++) K.box(1.2, 0.025, 0.015, 0x8a867e, -0.7, 1.06, -1.15 + i * 0.18, scene); for (let i = 0; i < 4; i++) K.box(0.015, 0.025, 0.85, 0x8a867e, -1.2 + i * 0.32, 1.06, -0.8, scene);
  K.cyl(0.07, 0.1, 0.3, 0x45443f, 0.2, 1.19, -1.1, scene, 8); const fl = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 8), K.lam(0x2e2e2c)), 30); fl.position.set(0.2, 1.45, -1.1); scene.add(fl);
  // 안락의자·남편·액자·시계
  K.box(1.3, 0.6, 1.0, 0x6e6a62, 2.6, 0.3, -1.9, scene); K.box(1.3, 1.6, 0.25, 0x6e6a62, 2.7, 0.8, -2.45, scene);
  K.box(0.9, 0.7, 0.05, 0x8a867e, 0.6, 2.6, -3.28, scene); K.cyl(0.25, 0.25, 0.06, 0xd8d6ce, 2.6, 2.7, -3.28, scene, 16);
  const H = K.person(scene, { x: 2.5, z: -1.4, rot: Math.PI - 0.7, coat: 0x45443f, outfit: 'vest', sleeve: 0xe8e6de, pants: 0x2e2e2c, hair: 'short', beard: 'mustache', eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 12122, scale: 0.92 }); H.root.position.y = -0.7;
  const paper = K.box(0.7, 0.5, 0.02, 0xf4f2ea, 0, 0, 0, scene); H.hold('R', paper, { at: [0, -0.05, 0.1] });
  const E = K.person(scene, { x: -0.7, z: -1.9, rot: Math.PI - 0.15, coat: 0x55534e, outfit: 'coat', skirt: 'long', skirtC: 0x6e6a62, hair: 'bob', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 12123 });
  cam.position.set(0.3, 2.8, 7.4); cam.lookAt(0, 1.5, -1.2);
  return (t, ph) => {
    E.pose({ headYaw: -0.55 + 0.25 * Math.sin(ph), headPitch: -0.1, lean: 0.15, armR: { fwd: 0.55, out: -0.25, elbow: 0.2, point: true }, armL: { fwd: 0.3, elbow: 0.6 } });
    H.pose({ headPitch: -0.3, armR: { fwd: 1.2, elbow: 1.5 }, armL: { fwd: 1.2, elbow: 1.5 } });
    cur.forEach((g, i) => { g.rotation.x = 0.06 * Math.sin(ph + i); g.rotation.z = 0.03 * Math.sin(ph * 2 + i); });
    fl.scale.y = 1 + 0.25 * Math.sin(ph * 3);
  };
}
