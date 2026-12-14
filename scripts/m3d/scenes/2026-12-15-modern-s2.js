// 12/15 「해산바가지」 장면2: 늦가을 요양 시설 앞마당. 코트 차림 중년 부부(아내 왼쪽 rot 0.15, 남편 오른쪽 rot -0.25, 둘 다 건물 쪽 -z)가 흰 건물을 올려다본다. 남편 손이 아내 어깨 쪽, 낙엽이 바람에 구르고 앙상한 나뭇가지가 흔들림, 벤치. 카메라 비스듬히 뒤에서
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece6, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1509 });
  K.ground(scene, { color: '#e2ded2', line: '#d8d4c8', tiles: 6, repeat: 6 });
  // 흰 시설 건물(창 격자)
  K.box(10, 5.5, 3, 0xf0eee8, 0, 2.75, -8, scene);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) K.box(0.8, 0.9, 0.05, 0x8a867e, -4.2 + c * 1.4, 1.3 + r * 1.6, -6.47, scene);
  K.box(1.8, 2.2, 0.1, 0x55534e, 0, 1.1, -6.45, scene); K.box(3.0, 0.15, 1.2, 0xbcb9b1, 0, 2.5, -6.0, scene); // 현관·차양
  // 앙상한 나무 2
  const trees = [[-4.5, -3], [4.8, -2.5]].map(([x, z]) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); K.cyl(0.15, 0.25, 3.4, 0x45443f, 0, 1.7, 0, g, 7); [[0.6, 3.4, 0.6], [-0.7, 3.0, -0.5], [0.2, 3.8, 0.1]].forEach(([a, b, r]) => { const br = K.cyl(0.04, 0.07, 1.4, 0x45443f, a * 0.5, b, 0, g, 5); br.rotation.z = r; }); return g; });
  // 벤치
  K.box(2.0, 0.1, 0.5, 0x6e6a62, 3.0, 0.8, -1.0, scene); K.box(2.0, 0.5, 0.08, 0x6e6a62, 3.0, 1.1, -1.25, scene); [2.2, 3.8].forEach(x => K.box(0.08, 0.8, 0.5, 0x2e2e2c, x, 0.4, -1.0, scene));
  // 화단·가로등
  K.box(2.4, 0.4, 0.8, 0xa8a59d, -3.0, 0.2, -4.6, scene); K.cyl(0.05, 0.05, 3.2, 0x2e2e2c, 2.2, 1.6, -4.8, scene, 6); K.box(0.4, 0.3, 0.4, 0x45443f, 2.2, 3.3, -4.8, scene);
  // 낙엽
  const leaves = []; for (let i = 0; i < 16; i++) { const l = K.box(0.14, 0.02, 0.09, i % 2 ? 0x55534e : 0x8a867e, 0, 0, 0, scene); leaves.push([l, (i * 0.618) % 1, -1 + (i * 0.53) % 3]); }
  // 부부(뒷모습 비스듬히)
  const W = K.person(scene, { x: -1.1, z: 0.4, rot: 0.15, coat: 0x6e6a62, outfit: 'longcoat', skirt: 'pencil', skirtC: 0x2e2e2c, hair: 'bob', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 15091 });
  const bag = K.box(0.4, 0.35, 0.15, 0x2e2e2c, 0, 0, 0); W.hold('L', bag, { at: [0, -0.25, 0], rot: [0, 0, 0] });
  const H = K.person(scene, { x: 0.8, z: 0.6, rot: -0.25, coat: 0x2e2e2c, outfit: 'longcoat', pants: 0x45443f, hair: 'short', glasses: true, eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 15092 });
  cam.position.set(3.4, 3.0, 7.4); cam.lookAt(-0.2, 2.4, -3.0);
  return (t, ph) => {
    W.pose({ headPitch: 0.25 + 0.05 * Math.sin(ph), headYaw: 0.2, armL: { fwd: 0.2, elbow: 0.3 }, armR: { fwd: 0.3, out: 0.1, elbow: 0.5 } });
    H.pose({ headPitch: -0.2, headYaw: 0.3 + 0.2 * Math.sin(ph), armL: { fwd: 0.4, out: 0.55, elbow: 0.9 }, armR: { fwd: 0.1, elbow: 0.3 } });
    leaves.forEach(([l, k, z]) => { const p = ((t / 3) + k) % 1; l.position.set(-5 + p * 10, 0.05 + 0.25 * Math.abs(Math.sin(p * 9)), z); l.rotation.y = p * 8; });
    trees.forEach((g, i) => g.rotation.z = 0.02 * Math.sin(ph + i));
  };
}
