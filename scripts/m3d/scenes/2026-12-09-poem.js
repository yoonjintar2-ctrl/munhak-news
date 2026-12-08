// 12/9 「국경의 밤」: 북방 국경 마을 겨울밤 방 안. 저고리·치마 아낙(가운데 왼쪽, 앉음 bob -0.9, rot -π/2-0.45 → 오른쪽 앞, 고개를 창 쪽으로)이 물레 앞에서 손을 멈추고 창밖을 본다. 오른쪽 벽 창 너머 얼어붙은 강·눈발, 어유 등잔 불꽃 흔들림, 물레 바퀴 천천히. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdedcd4, fog: [0xdad8d0, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1290 });
  K.ground(scene, { color: '#d6d1c2', line: '#cac5b6', tiles: 6, repeat: 6 });
  // 창(밖: 밤 강가, 눈)
  K.box(3.4, 2.6, 0.1, 0x2e2e2c, 2.2, 3.4, -5.9, scene); K.box(3.2, 2.4, 0.12, 0x6e6a62, 2.2, 3.4, -5.85, scene);
  K.box(3.2, 0.5, 0.13, 0xe6e4de, 2.2, 2.45, -5.83, scene);
  [0.9, 2.2, 3.5].forEach(x => K.box(0.06, 2.4, 0.15, 0x2e2e2c, x, 3.4, -5.8, scene)); K.box(3.2, 0.06, 0.15, 0x2e2e2c, 2.2, 3.4, -5.8, scene);
  const snow = []; for (let i = 0; i < 26; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.04, 5, 4), K.flat(0xfbfaf6)); scene.add(s); snow.push({ s, k: (i * 0.618) % 1, x: 0.7 + (i * 0.37) % 3 }); }
  // 물레(바퀴+틀)
  const wheel = new THREE.Group(); wheel.position.set(0.2, 1.1, -0.6); scene.add(wheel);
  const rim = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.05, 6, 24), K.lam(0x45443f)), 30); wheel.add(rim);
  for (let i = 0; i < 6; i++) { const sp = K.box(0.04, 1.4, 0.04, 0x55534e, 0, 0, 0, wheel); sp.rotation.z = i * Math.PI / 6; }
  K.box(1.8, 0.12, 0.5, 0x45443f, -0.2, 0.3, -0.6, scene); K.box(0.1, 0.9, 0.1, 0x45443f, 0.2, 0.7, -0.4, scene); K.box(0.1, 0.9, 0.1, 0x45443f, 0.2, 0.7, -0.8, scene);
  // 등잔·실꾸리·궤
  K.cyl(0.25, 0.3, 0.1, 0x2e2e2c, -2.8, 0.05, 0.2, scene, 12); K.cyl(0.05, 0.05, 1.0, 0x2e2e2c, -2.8, 0.55, 0.2, scene, 8); K.cyl(0.2, 0.12, 0.15, 0x45443f, -2.8, 1.1, 0.2, scene, 12);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 8), K.lam(0xfbfaf6)), 30); flame.position.set(-2.8, 1.33, 0.2); scene.add(flame);
  const glow = new THREE.PointLight(0xffffff, 0.5, 7); glow.position.set(-2.8, 1.6, 0.5); scene.add(glow);
  K.box(1.8, 1.1, 0.8, 0x55534e, -3.6, 0.55, -4.6, scene); K.box(1.9, 0.08, 0.85, 0x2e2e2c, -3.6, 1.12, -4.6, scene);
  [[-0.9, 0.9], [-0.6, 1.1]].forEach(([x, z]) => K.cyl(0.14, 0.14, 0.3, 0xe6e4de, x, 0.15, z, scene, 10));
  // 아낙
  const W = K.person(scene, { x: -1.4, z: 0.1, rot: -Math.PI / 2 - 0.45, coat: 0xd8d6ce, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'braid', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 12091 });
  cam.position.set(-0.4, 2.6, 6.6); cam.lookAt(0, 1.4, -1.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    W.pose({ bob: -0.9, headYaw: 0.25 + 0.1 * Math.sin(ph), headPitch: 0.08, lean: 0.12, armR: { fwd: 0.9, elbow: 0.6 }, armL: { fwd: 0.6 + 0.1 * K.win(ph, 0.5, 0.8), elbow: 1.2 } });
    wheel.rotation.z = 0.25 * Math.sin(ph);
    flame.scale.set(1, 1 + 0.35 * Math.sin(ph * 6), 1); flame.rotation.z = 0.15 * Math.sin(ph * 3);
    snow.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(o.x + 0.15 * Math.sin(p * 9), 4.5 - p * 2.1, -5.75); });
  };
}
