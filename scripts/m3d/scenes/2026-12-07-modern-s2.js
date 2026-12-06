// 12/7 「연금술사」 장면2: 사막 오아시스 우물가. 머릿수건·긴 치마의 파티마(오른쪽, rot π/2+0.6 → 왼쪽 앞, 산티아고 쪽)가 물동이를 들고, 망토 차림 산티아고(왼쪽, rot -π/2-0.6 → 오른쪽 앞)가 마주 본다. 야자잎 흔들림·두레박 줄·낙타 고개. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece6, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#e6e2d6', line: '#dcd8cc', tiles: 4, repeat: 4 });
  // 모래 언덕
  [[-14, -24, 9], [6, -28, 11], [20, -22, 8]].forEach(([x, z, r]) => { const d = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xdcd8cc)), 20); d.scale.y = 0.35; d.position.set(x, 0, z); scene.add(d); });
  // 천막 둘
  [[-6, -7], [5.5, -8]].forEach(([x, z]) => { const t = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2, 2.4, 6), K.lam(0xc8c6be)), 20); t.position.set(x, 1.2, z); scene.add(t); K.box(0.8, 1.2, 0.05, 0x45443f, x, 0.6, z + 1.75, scene); });
  // 야자나무 셋
  const fronds = [];
  [[-4, -3], [4.4, -3.5], [-7, -1]].forEach(([x, z]) => { K.cyl(0.18, 0.26, 5, 0x6e6a62, x, 2.5, z, scene, 8); for (let i = 0; i < 6; i++) { const g = new THREE.Group(); g.position.set(x, 5, z); g.rotation.y = i * 1.05; scene.add(g); const f = K.box(2.2, 0.05, 0.4, 0x45443f, 1.1, -0.3, 0, g); f.rotation.z = -0.35; fronds.push(g); } });
  // 우물
  K.cyl(1.0, 1.1, 1.0, 0xa8a69e, 0, 0.5, -1.6, scene, 20); K.cyl(0.85, 0.85, 0.05, 0x2e2e2c, 0, 1.02, -1.6, scene, 20);
  K.box(0.12, 2.2, 0.12, 0x45443f, -1, 1.6, -1.6, scene); K.box(0.12, 2.2, 0.12, 0x45443f, 1, 1.6, -1.6, scene); K.box(2.2, 0.12, 0.12, 0x45443f, 0, 2.7, -1.6, scene);
  const rope = new THREE.Group(); rope.position.set(0, 2.7, -1.6); scene.add(rope); K.line([[0, 0, 0], [0, -1.2, 0]], rope); K.cyl(0.15, 0.12, 0.25, 0x6e6a62, 0, -1.3, 0, rope, 10);
  // 낙타(뒤 오른쪽)
  const cam_ = new THREE.Group(); cam_.position.set(3.6, 0, -4.5); cam_.rotation.y = -0.6; scene.add(cam_);
  const body = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 9), K.lam(0x8a867e)), 40); body.scale.set(1.5, 0.75, 0.7); body.position.y = 2; cam_.add(body);
  const hump = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), K.lam(0x8a867e)), 40); hump.position.set(0, 2.6, 0); cam_.add(hump);
  [[-0.9, -0.3], [0.9, -0.3], [-0.9, 0.3], [0.9, 0.3]].forEach(([x, z]) => K.cyl(0.1, 0.09, 1.7, 0x6e6a62, x, 0.85, z, cam_, 6));
  const neck = new THREE.Group(); neck.position.set(1.2, 2.2, 0); cam_.add(neck); const nk = K.cyl(0.16, 0.2, 1.2, 0x8a867e, 0.3, 0.5, 0, neck, 8); nk.rotation.z = -0.5; const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), K.lam(0x8a867e)), 40); hd.scale.set(1.6, 0.8, 0.8); hd.position.set(0.75, 1.05, 0); neck.add(hd);
  // 산티아고
  const P = K.person(scene, { x: -1.6, z: 0.3, rot: -Math.PI / 2 - 0.6, coat: 0x55534e, outfit: 'longcoat', hair: 'curly', eyes: 'oval', brows: 'up', mouth: 'smile', scarf: 0xeeece4, seed: 12088 });
  // 파티마 + 물동이
  const F = K.person(scene, { x: 1.6, z: 0.3, rot: Math.PI / 2 + 0.6, coat: 0x8a867e, outfit: 'apron', skirt: 'long', skirtC: 0x45443f, hair: 'kerchief', eyes: 'closed', brows: 'flat', mouth: 'smile', seed: 12089 });
  const jar = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 9), K.lam(0x6e6a62)), 40); jar.scale.y = 1.2; F.hold('L', jar, { at: [0, -0.2, -0.1] });
  cam.position.set(0, 2.9, 8); cam.lookAt(0, 1.8, -1.2);
  return (t, ph) => {
    P.pose({ headTilt: 0.1 * Math.sin(ph), headPitch: 0.05, armR: { fwd: 0.5 + 0.2 * Math.sin(ph), elbow: 0.6 }, armL: { fwd: 0.2, elbow: 0.4 } });
    F.pose({ headPitch: 0.25 + 0.05 * Math.sin(ph), headYaw: 0.15, armL: { fwd: 0.7, elbow: 1.2 }, armR: { fwd: 0.4, elbow: 1.4 } });
    fronds.forEach((g, i) => { g.rotation.z = 0.08 * Math.sin(ph * 2 + i); });
    rope.rotation.z = 0.12 * Math.sin(ph * 2);
    neck.rotation.z = 0.15 * Math.sin(ph);
  };
}
