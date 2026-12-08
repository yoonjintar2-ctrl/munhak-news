// 12/9 「황만근은 이렇게 말했다」 장면3: 마을 어귀 큰 느티나무 아래. 안경 쓴 민 씨(가운데, rot -0.4 → 안쪽 오른쪽 먼 길)와 마을 사람 둘(긴 외투 노인 rot 0.3, 앞치마 아낙 rot -0.1)이 등을 보이며 먼 들길을 바라본다. 노인은 손차양. 낙엽 흩날림·장승 곁 깃발·까치. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xeceae4, 30, 110] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1299 });
  K.ground(scene, { color: '#dedacd', line: '#d2cec1', tiles: 6, repeat: 6 });
  // 먼 길(안쪽으로 뻗음)
  const road = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 60), K.lam(0xf0ece2)); road.rotation.x = -Math.PI / 2; road.rotation.z = -0.15; road.position.set(1.5, 0.03, -25); scene.add(road);
  // 느티나무
  K.cyl(0.6, 0.9, 5, 0x45443f, -4.2, 2.5, -1.5, scene, 12); const crowns = []; [[-4.2, 6, -1.5, 3], [-2.4, 5.4, -1.0, 2], [-6, 5.4, -2, 2.2]].forEach(([x, y, z, r]) => { const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), K.lam(0x9a968c)), 50); c.scale.y = 0.7; c.position.set(x, y, z); scene.add(c); crowns.push(c); });
  K.box(2.4, 0.4, 0.8, 0x6e6a62, -3.4, 0.4, 0.4, scene);
  // 장승·깃발
  [3.6, 4.4].forEach((x, i) => { K.cyl(0.22, 0.25, 2.8, 0x6e6a62, x, 1.4, -0.6, scene, 8); K.cyl(0.3, 0.3, 0.12, 0x2e2e2c, x, 2.9, -0.6, scene, 10); });
  K.cyl(0.04, 0.04, 3.6, 0x2e2e2c, 5.2, 1.8, -0.8, scene, 6); const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.6), K.lam(0xe6e4de, { side: THREE.DoubleSide })); flag.position.set(5.7, 3.3, -0.8); scene.add(flag);
  // 사람들(등)
  const M = K.person(scene, { x: 0.2, z: 1.2, rot: -0.4, coat: 0x2e2e2c, outfit: 'sweater', pants: 0x6e6a62, hair: 'short', glasses: true, eyes: 'oval', brows: 'worried', mouth: 'line', seed: 12111 });
  const O = K.person(scene, { x: -1.5, z: 1.6, rot: 0.3, coat: 0x8a867e, outfit: 'longcoat', hair: 'fedora', eyes: 'narrow', brows: 'worried', mouth: 'frown', beard: 'mustache', seed: 12112 });
  const A = K.person(scene, { x: 1.8, z: 1.8, rot: -0.1, coat: 0xb0aea6, outfit: 'apron', skirt: 'tiered', skirtC: 0x55534e, hair: 'curly', eyes: 'dot', brows: 'worried', mouth: 'small', seed: 12113 });
  const bird = K.bird(scene, { cx: 2, cy: 6, cz: -12, rx: 6, rz: 2, s: 0.8 });
  const leaves = []; for (let i = 0; i < 16; i++) { const l = K.box(0.18, 0.02, 0.12, 0x6e6a62, 0, 0, 0, scene); leaves.push({ l, k: i / 16, x: -6 + (i * 0.73) % 5 }); }
  cam.position.set(-0.4, 3.0, 8.6); cam.lookAt(0.4, 2.0, -2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    M.pose({ headPitch: -0.05, headYaw: 0.1 * Math.sin(ph), armL: { fwd: 0.2, elbow: 0.4 }, armR: { fwd: 0.2, elbow: 0.4 } });
    O.pose({ headYaw: -0.2, armR: { fwd: 1.5, elbow: 2.0 }, armL: { fwd: 0.2, elbow: 0.3 } });
    A.pose({ headYaw: 0.25 * Math.sin(ph), armL: { fwd: 0.9, elbow: 1.6 }, armR: { fwd: 0.9, elbow: 1.6 } });
    leaves.forEach(o => { const p = (u + o.k) % 1; o.l.position.set(o.x + p * 4, 5 - p * 5, -1 + o.k * 2); o.l.rotation.set(p * 9, p * 6, o.k * 3); });
    crowns.forEach((c, i) => { c.rotation.z = 0.03 * Math.sin(ph + i); });
    flag.rotation.y = 0.35 * Math.sin(ph * 2);
    bird.update(ph);
  };
}
