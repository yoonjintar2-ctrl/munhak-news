// 12/11 「주생전」 장면1: 전당 나루. 배에서 막 내린 선비(rot -π/2-0.35 → 오른쪽 앞, 여인 쪽)가 놀라 손을 내밀고, 머리를 올린 여인(rot π/2+0.35 → 왼쪽 앞, 선비 쪽)이 알아보고 두 손을 모은다. 나루 말뚝·매인 배·갈대·버드나무(흔들림)·물결. 걷기 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xefede6, fog: [0xebe9e2, 28, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1441 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 5, repeat: 5 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(60, 10), K.lam(0x9a978f)); water.rotation.x = -Math.PI / 2; water.position.set(0, 0.05, 4.5); scene.add(water);
  // 나루 널판(물 위로)
  K.box(2.2, 0.15, 4.0, 0x8a867e, -2.8, 0.12, 1.4, scene); [[-3.8, 3.2], [-1.8, 3.2], [-3.8, 0.4], [-1.8, 0.4]].forEach(([x, z]) => K.cyl(0.1, 0.1, 1.2, 0x45443f, x, 0.4, z, scene, 6));
  const boat = new THREE.Group(); boat.position.set(-0.4, 0.1, 3.4); boat.rotation.y = 0.15; scene.add(boat); K.box(3.4, 0.4, 1.2, 0x55534e, 0, 0.2, 0, boat); K.box(3.6, 0.08, 1.35, 0x2f2e2b, 0, 0.42, 0, boat);
  // 버드나무·주막 초가 같은 지붕
  const wil = []; [[4.8, -3.5], [-6, -3]].forEach(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); K.cyl(0.25, 0.35, 3.4, 0x45443f, 0, 1.7, 0, g, 8); for (let k = 0; k < 9; k++) { const s = new THREE.Group(); s.position.set(Math.cos(k * 0.7) * 1.1, 3.6, Math.sin(k * 0.7) * 0.8); g.add(s); K.box(0.05, 2.2, 0.05, 0x6e6a62, 0, -1.1, 0, s); wil.push(s); } const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.4, 12, 8), K.lam(0x9a968c)), 50); c.scale.y = 0.7; c.position.y = 3.8; g.add(c); });
  K.box(4, 2.2, 2.4, 0xd8d6ce, 1.8, 1.1, -5, scene); const rf = K.inked(new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.2, 4), K.lam(0x55534e)), 40); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.7; rf.position.set(1.8, 2.8, -5); scene.add(rf);
  // 항아리·짐 꾸러미
  [[2.8, -2.6], [3.3, -2.4]].forEach(([x, z]) => K.cyl(0.3, 0.25, 0.7, 0x45443f, x, 0.35, z, scene, 12)); K.box(0.8, 0.5, 0.6, 0x6e6a62, -2.4, 0.45, 2.6, scene);
  const reeds = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); g.position.set(2 + (i * 0.43) % 5, 0, 1.4 + (i * 0.31) % 1.4); scene.add(g); K.cyl(0.02, 0.03, 1.4, 0x6e6a62, 0, 0.7, 0, g, 4); reeds.push(g); }
  const M = K.person(scene, { x: -2.6, z: 0.9, rot: -Math.PI / 2 - 0.35, coat: 0x45443f, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'topknot', eyes: 'wide', brows: 'up', mouth: 'open', seed: 14411 });
  const W = K.person(scene, { x: -0.2, z: 0.2, rot: Math.PI / 2 + 0.35, coat: 0xbcb9b1, outfit: 'coat', skirt: 'tiered', skirtC: 0x8a867e, hair: 'bun', eyes: 'wide', brows: 'up', mouth: 'smile', seed: 14412 });
  cam.position.set(-0.8, 2.4, 7.6); cam.lookAt(-1.0, 1.7, -0.6);
  return (t, ph) => {
    M.pose({ lean: 0.1, armR: { fwd: 1.3 + 0.2 * Math.sin(ph), out: 0.1, elbow: 0.2 }, armL: { fwd: 0.3, elbow: 0.4 } });
    W.pose({ headTilt: 0.1 * Math.sin(ph), armL: { fwd: 1.1, out: -0.2, elbow: 1.6 }, armR: { fwd: 1.1 + 0.15 * Math.sin(ph), out: -0.2, elbow: 1.6 } });
    boat.position.y = 0.1 + 0.05 * Math.sin(ph * 2); wil.forEach((s, i) => { s.rotation.z = 0.08 * Math.sin(ph + i * 0.3); }); reeds.forEach((g, i) => { g.rotation.z = 0.1 * Math.sin(ph + i); });
  };
}
