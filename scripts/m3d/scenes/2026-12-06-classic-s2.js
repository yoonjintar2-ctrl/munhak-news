// 12/6 「최척전」 장면2: 장삿배 갑판. 머리를 묶고 조끼 차림(사내 행세)의 옥영이 짐 상자 곁에서 먼 바다를 바라보고, 뱃머리 쪽에서 머릿수건 뱃사람이 밧줄을 당긴다. 갈매기·부푼 돛·배 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede6, fog: [0xeae9e2, 35, 110] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(220, 140), K.flat(0xd2d0c8)); sea.rotation.x = -Math.PI / 2; sea.position.y = -1.2; scene.add(sea);
  [[-25, -70, 10], [20, -80, 14]].forEach(([x, z, s]) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(s, s * 0.5, 7), K.lam(0xc4c2ba)), 50); m.position.set(x, s * 0.25 - 1, z); scene.add(m); });
  const D = new THREE.Group(); scene.add(D);
  K.box(14, 0.3, 6, 0x9a968c, 0, 0, -1, D); K.box(14, 0.9, 0.25, 0x55534e, 0, 0.55, 2, D); K.box(14, 0.9, 0.25, 0x55534e, 0, 0.55, -4, D);
  for (let i = 0; i < 7; i++) K.line([[-7 + i * 2, 0.16, 2], [-7 + i * 2, 0.16, -4]], D);
  K.cyl(0.18, 0.2, 9, 0x3a3a38, 1.5, 4.6, -1.8, D, 8); const sail = K.box(0.1, 5.5, 4.4, 0xf2f0ea, 1.7, 5.6, -1.8, D); sail.rotation.y = Math.PI / 2;
  K.line([[1.5, 9, -1.8], [6.8, 0.6, -1.0]], D); 
  // 짐 상자·자루·물통
  [[-3.5, 0.6, -0.5, 1.2], [-2.4, 0.5, -1.4, 1.0], [-3.2, 1.6, -0.9, 0.8]].forEach(([x, y, z, s]) => K.box(s, s, s, 0x6e6a62, x, y, z, D));
  const sack = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), K.lam(0xb0aea6)), 40); sack.scale.y = 1.3; sack.position.set(-4.6, 0.8, 0.3); D.add(sack);
  K.cyl(0.4, 0.45, 1, 0x55534e, 4.8, 0.65, 0.6, D, 12);
  const O = K.person(D, { x: -1.0, z: 0.8, rot: 0.5, coat: 0x55534e, outfit: 'vest', sleeve: 0xc8c6be, hair: 'topknot', eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 12067 });
  const S = K.person(D, { x: 5.0, z: -2.6, rot: -Math.PI / 2 - 0.4, coat: 0x8a867e, outfit: 'apron', hair: 'kerchief', beard: 'mustache', eyes: 'dot', brows: 'thick', mouth: 'open', seed: 12068 });
  const gulls = [K.bird(scene, { cx: -2, cy: 9, cz: -10, rx: 8, rz: 3, s: 0.9 }), K.bird(scene, { cx: 4, cy: 11, cz: -14, rx: 6, rz: 2, s: 0.8 })];
  cam.position.set(0.5, 4.0, 10.5); cam.lookAt(0.4, 2.4, -1.5);
  return (t, ph) => {
    D.rotation.z = 0.03 * Math.sin(ph); D.position.y = 0.12 * Math.sin(ph * 2);
    O.pose({ headYaw: 0.2 * Math.sin(ph), headPitch: -0.05, armL: { fwd: 0.4, elbow: 1.0 }, armR: { fwd: 0.2, elbow: 0.4 } });
    const pull = 0.5 + 0.5 * Math.sin(ph * 2);
    S.pose({ lean: -0.15 * pull, armR: { fwd: 1.4 - 0.5 * pull, elbow: 0.6 }, armL: { fwd: 1.2 - 0.4 * pull, elbow: 0.7 } });
    sail.scale.z = 1 + 0.05 * Math.sin(ph * 2); sail.position.x = 1.7 + 0.12 * Math.sin(ph * 2);
    gulls[0].update(ph); gulls[1].update(ph, 2.5);
  };
}
