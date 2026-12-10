// 12/11 「키친」 장면2: 넓은 거실. 긴 웨이브 머리·발목 치마의 키 큰 여인 에리코(rot π+0.6 → 오른쪽 앞, 아가씨 쪽)가 두 팔을 벌려 반기고, 단발머리 아가씨(rot π-0.6 → 왼쪽 앞)가 여행 가방을 든 채 수줍게 웃는다. 큰 화분 잎·창밖 도시 불빛 깜박임·스탠드 등. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae2, fog: [0xe8e6de, 22, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1453 });
  K.ground(scene, { color: '#dcd8ce', line: '#d0ccc2', tiles: 6, repeat: 6 });
  K.box(12, 4.4, 0.3, 0xd8d6ce, 0, 2.2, -3.2, scene);
  K.box(4.4, 2.4, 0.06, 0x55534e, -0.4, 2.3, -3.02, scene); const lights = []; for (let i = 0; i < 16; i++) lights.push(K.box(0.12, 0.12, 0.02, 0xfbfaf6, -2.3 + (i * 0.61) % 4, 1.4 + (i * 0.37) % 1.6, -2.97, scene)); for (let i = 0; i < 3; i++) K.box(0.05, 2.4, 0.08, 0xd8d6ce, -1.9 + i * 1.5, 2.3, -2.96, scene);
  K.box(3.0, 0.6, 1.0, 0x6e6a62, 2.8, 0.3, -2.2, scene); K.box(3.0, 0.7, 0.25, 0x55534e, 2.8, 0.9, -2.65, scene); K.box(0.8, 0.3, 0.3, 0xc8c6be, 2.0, 0.75, -2.2, scene);
  const plants = []; [[-3.6, -2.2], [4.6, -1.6]].forEach(([x, z]) => { K.cyl(0.4, 0.3, 0.7, 0x45443f, x, 0.35, z, scene, 12); const p = new THREE.Group(); p.position.set(x, 0.7, z); scene.add(p); for (let k = 0; k < 8; k++) { const lf = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), K.lam(0x6e6a62)), 30); lf.scale.set(0.4, 1.4, 0.15); lf.position.set(Math.cos(k) * 0.3, 0.8 + (k % 3) * 0.25, Math.sin(k) * 0.3); lf.rotation.z = Math.cos(k) * 0.5; p.add(lf); } plants.push(p); });
  K.cyl(0.03, 0.03, 2.2, 0x2e2e2c, -2.6, 1.1, -1.8, scene, 6); const shade = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.4, 14, 1, true), K.lam(0xf2f0ea)), 30); shade.position.set(-2.6, 2.3, -1.8); scene.add(shade);
  const E = K.person(scene, { x: -0.6, z: -1.2, rot: Math.PI + 0.6, coat: 0x2e2e2c, outfit: 'sweater', skirt: 'long', skirtC: 0x45443f, hair: 'curly', eyes: 'smile', brows: 'up', mouth: 'open', seed: 14531, scale: 1.12 });
  const G = K.person(scene, { x: 1.1, z: -0.5, rot: Math.PI - 0.6, coat: 0x9a968c, outfit: 'coat', skirt: 'a', skirtC: 0x6e6a62, hair: 'bob', eyes: 'smile', brows: 'worried', mouth: 'small', seed: 14532 });
  const bag = K.box(0.6, 0.45, 0.25, 0x45443f, 0, 0, 0, scene); G.hold('R', bag, { at: [0, -0.3, 0] });
  cam.position.set(0.2, 2.4, 5.6); cam.lookAt(0.1, 1.6, -1.2);
  return (t, ph) => {
    const open = 0.5 + 0.5 * Math.sin(ph);
    E.pose({ headTilt: 0.12 * Math.sin(ph), armL: { fwd: 0.9, out: 0.6 + 0.4 * open, elbow: 0.3 }, armR: { fwd: 0.9, out: 0.6 + 0.4 * open, elbow: 0.3 } });
    G.pose({ headPitch: 0.15, headTilt: -0.1, armR: { fwd: 0.1, elbow: 0.1 }, armL: { fwd: 0.8, elbow: 1.7 } });
    plants.forEach((p, i) => { p.rotation.y = 0.12 * Math.sin(ph + i); }); lights.forEach((l, i) => { l.visible = Math.sin(ph * 3 + i * 1.7) > -0.7; });
  };
}
