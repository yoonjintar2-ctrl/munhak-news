// 12/9 「장화홍련전」 장면3: 촛불 켠 관아 동헌. 관복·사모 부사(뒤쪽, rot π → 정면)가 서안 뒤에 꼿꼿이 앉아 있고, 소복 두 자매(앞, rot 0 → 부사 쪽, 등이 보임)가 나란히 엎드려 절한다. 촛불 흔들림·문풍지 떨림·자매 몸 오르내림. 카메라 비스듬히 고정
export const secs = 3;
export const opts = { bg: 0xe0ded6, fog: [0xdcdad2, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1295 });
  K.ground(scene, { color: '#cfcabb', line: '#c3beaf', tiles: 8, repeat: 8 });
  // 기둥·병풍
  [-4, 4].forEach(x => K.cyl(0.25, 0.25, 6, 0x45443f, x, 3, -3.5, scene, 12));
  for (let i = 0; i < 6; i++) { K.box(1.1, 2.6, 0.08, i % 2 ? 0xe6e4de : 0xd8d6ce, -2.75 + i * 1.1, 1.3, -4.6, scene); K.box(0.06, 2.6, 0.1, 0x45443f, -3.3 + i * 1.1, 1.3, -4.55, scene); }
  // 부사 + 서안
  const B = K.person(scene, { x: 0, z: -3.4, rot: Math.PI, coat: 0x2e2e2c, outfit: 'durumagi', hair: 'gat', eyes: 'narrow', brows: 'stern', mouth: 'line', beard: 'beard', seed: 12102 });
  K.box(2.2, 0.6, 0.8, 0x55534e, 0, 0.3, -2.5, scene); K.box(0.6, 0.06, 0.4, 0xf2f0ea, -0.4, 0.63, -2.5, scene); K.cyl(0.08, 0.08, 0.2, 0x2e2e2c, 0.5, 0.7, -2.5, scene, 8);
  // 촛대 둘
  const flames = []; [-1.8, 1.8].forEach(x => { K.cyl(0.25, 0.3, 0.1, 0x2e2e2c, x, 0.05, -2.2, scene, 12); K.cyl(0.05, 0.05, 1.3, 0x2e2e2c, x, 0.7, -2.2, scene, 8); K.cyl(0.1, 0.1, 0.35, 0xf6f4ee, x, 1.5, -2.2, scene, 10); const f = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 8), K.lam(0xfbfaf6)), 30); f.position.set(x, 1.82, -2.2); scene.add(f); flames.push(f); });
  // 문풍지 창(오른쪽)
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.35), K.lam(0xfbfaf6, { side: THREE.DoubleSide })); flap.position.set(4.9, 3.0, -1.0); flap.rotation.y = -Math.PI / 2; scene.add(flap);
  K.box(0.1, 3, 2.4, 0xeeece6, 5, 2.5, -1.2, scene); for (let i = 0; i < 4; i++) K.box(0.12, 3, 0.05, 0x45443f, 5, 2.5, -2.3 + i * 0.75, scene);
  // 두 자매(소복, 엎드림)
  const Ps = [-0.75, 0.75].map((x, i) => K.person(scene, { x, z: 0.4, rot: 0, scale: 0.85, coat: 0xf2f0ea, outfit: 'jeogori', skirt: 'chima', skirtC: 0xe6e4de, hair: i ? 'bun' : 'braid', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 12103 + i }));
  cam.position.set(3.6, 3.6, 6.4); cam.lookAt(0, 1.3, -1.4);
  return (t, ph) => {
    B.pose({ bob: -0.95, headPitch: 0.15, headYaw: 0.05 * Math.sin(ph), armL: { fwd: 0.8, elbow: 1.2 }, armR: { fwd: 0.8, elbow: 1.2 } });
    Ps.forEach((P, i) => { const k = 0.5 + 0.5 * Math.sin(ph + i * 0.4); P.pose({ bob: -1.0, lean: 0.45 + 0.2 * k, headPitch: 0.3, armL: { fwd: 1.4, elbow: 0.3 }, armR: { fwd: 1.4, elbow: 0.3 } }); });
    flames.forEach((f, i) => { f.scale.set(1, 1 + 0.35 * Math.sin(ph * 6 + i), 1); f.rotation.z = 0.15 * Math.sin(ph * 3 + i); });
    flap.rotation.x = 0.4 * Math.sin(ph * 4);
  };
}
