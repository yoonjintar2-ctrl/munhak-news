// 12/15 「치숙」 장면3: 셋방. 조끼 차림 '나'(무릎 꿇고 몸을 앞으로, rot -π/2+0.3 → 오른쪽)가 검지를 세워 따지고, 요 위에 일어나 앉은 아저씨(rot π/2-0.2 → 왼쪽)가 책을 무릎에 두고 빙긋 웃는다. 벽에 걸린 외투 흔들림, 책 더미, 등잔. 카메라 비스듬히 고정
export const secs = 3;
export const opts = { bg: 0xf0eee7, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1506 });
  K.ground(scene, { color: '#d8d0bc', line: '#cec6b2', tiles: 4, repeat: 4 });
  K.box(16, 9, 0.2, 0xe6e2d6, 0, 4.5, -3, scene);
  // 벽 못에 걸린 외투
  const coat = new THREE.Group(); coat.position.set(-2.4, 3.0, -2.85); scene.add(coat); K.box(0.8, 1.4, 0.1, 0x45443f, 0, -0.7, 0, coat); K.box(0.06, 0.06, 0.2, 0x1e1e1e, 0, 0.02, 0.05, coat);
  // 책 더미
  [[2.6, -2.4], [3.2, -2.2]].forEach(([x, z], k) => { for (let i = 0; i < 5 - k; i++) K.box(0.6, 0.12, 0.45, i % 2 ? 0x55534e : 0xbcb9b1, x, 0.06 + i * 0.12, z, scene); });
  // 등잔
  K.cyl(0.1, 0.15, 0.6, 0x45443f, -0.2, 0.3, -2.2, scene, 10); const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 8), K.lam(0xfbfaf6)), 10); flame.position.set(-0.2, 0.7, -2.2); scene.add(flame);
  // 요·이불
  K.box(1.8, 0.15, 3.0, 0xe8e6e0, 1.3, 0.08, -0.4, scene); K.box(1.9, 0.3, 1.6, 0x8a867e, 1.3, 0.28, 0.4, scene);
  // 아저씨
  const U = K.person(scene, { x: 1.3, z: -0.6, rot: Math.PI / 2 + 0.1, coat: 0xf2f0ea, outfit: 'jeogori', pants: 0xe8e6e0, hair: 'short', beard: 'mustache', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 15061, scale: 0.92 });
  const book = new THREE.Group(); K.box(0.5, 0.06, 0.7, 0x45443f, 0, 0, 0, book); K.box(0.46, 0.03, 0.66, 0xf6f4ee, 0, 0.04, 0, book); U.hold('L', book, { at: [0, -0.1, -0.15], rot: [0.3, 0, 0] });
  // 나(조끼, 무릎 꿇고 다그침)
  const N = K.person(scene, { x: -1.0, z: -0.3, rot: -Math.PI / 2 - 0.1, coat: 0x2e2e2c, outfit: 'vest', sleeve: 0xf2f0ea, pants: 0x45443f, hair: 'short', eyes: 'wide', brows: 'stern', mouth: 'open', seed: 15062 });
  cam.position.set(-0.6, 3.0, 6.3); cam.lookAt(0.1, 1.3, -0.6);
  return (t, ph) => {
    N.pose({ lean: 0.15 + 0.06 * Math.sin(ph * 2), headPitch: 0.05, armR: { fwd: 1.6 + 0.25 * Math.sin(ph * 3), out: 0.1, elbow: 0.5, point: true }, armL: { fwd: 0.6, out: 0.3, elbow: 0.8 } });
    U.pose({ bob: -1.35, headTilt: 0.15 * Math.sin(ph), headYaw: 0.05, armL: { fwd: 0.9, elbow: 0.9 }, armR: { fwd: 0.5, out: 0.15, elbow: 0.8 } });
    coat.rotation.z = 0.05 * Math.sin(ph); flame.scale.y = 1 + 0.25 * Math.sin(ph * 4);
  };
}
