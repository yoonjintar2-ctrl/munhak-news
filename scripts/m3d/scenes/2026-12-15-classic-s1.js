// 12/15 「치숙」 장면1: 낡은 셋방. 야윈 아저씨(이불 위 일어나 앉음, rot π/2+0.3 → 왼쪽 아내 쪽)와 머릿수건 쓴 아주머니(무릎 꿇고, rot -π/2-0.3 → 오른쪽)가 약사발을 내민다. 약탕관 김, 반짇고리, 창호지 문 햇살. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee7, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1504 });
  K.ground(scene, { color: '#d8d0bc', line: '#cec6b2', tiles: 4, repeat: 4 });
  K.box(16, 9, 0.2, 0xe8e4d8, 0, 4.5, -3, scene);
  // 창호지 문(격자)
  K.box(2.2, 2.4, 0.05, 0xfaf9f4, 2.6, 1.8, -2.88, scene); for (let i = 0; i < 5; i++) K.box(2.2, 0.04, 0.04, 0x6e6a62, 2.6, 0.7 + i * 0.55, -2.84, scene); for (let j = 0; j < 4; j++) K.box(0.04, 2.4, 0.04, 0x6e6a62, 1.6 + j * 0.66, 1.8, -2.84, scene);
  // 요·이불·베개
  K.box(1.8, 0.15, 3.2, 0xe8e6e0, 1.0, 0.08, -0.4, scene);
  const quilt = K.box(1.9, 0.35, 2.0, 0x8a867e, 1.0, 0.3, 0.3, scene);
  K.box(0.9, 0.35, 0.45, 0xf2f0ea, 1.0, 0.35, -1.7, scene);
  // 약탕관(화로 위)과 김
  K.cyl(0.45, 0.5, 0.4, 0x45443f, -2.6, 0.2, -1.6, scene, 14); K.cyl(0.32, 0.36, 0.45, 0x6e6a62, -2.6, 0.62, -1.6, scene, 14);
  const steam = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.lam(0xfbfaf6, { transparent: true, opacity: 0.75 })); scene.add(s); steam.push([s, i / 6]); }
  // 반짇고리·벽 선반 책
  K.box(0.6, 0.2, 0.4, 0x6e6a62, -2.8, 0.1, 0.8, scene); K.cyl(0.08, 0.08, 0.14, 0xf2f0ea, -2.7, 0.27, 0.8, scene, 8);
  K.box(1.8, 0.06, 0.35, 0x55534e, -1.6, 2.6, -2.75, scene); for (let i = 0; i < 5; i++) K.box(0.2, 0.5, 0.3, i % 2 ? 0x2e2e2c : 0xa8a59d, -2.3 + i * 0.3, 2.88, -2.75, scene);
  // 아저씨(이불 위 일어나 앉음)
  const U = K.person(scene, { x: 1.0, z: -0.9, rot: Math.PI / 2 + 0.35, coat: 0xf2f0ea, outfit: 'jeogori', pants: 0xe8e6e0, hair: 'short', beard: 'mustache', eyes: 'narrow', brows: 'flat', mouth: 'small', seed: 15041, scale: 0.92 });
  // 아주머니(무릎 꿇음)
  const A = K.person(scene, { x: -0.7, z: -0.4, rot: -Math.PI / 2 - 0.55, coat: 0x6e6a62, outfit: 'jeogori', skirt: 'long', skirtC: 0x45443f, hair: 'kerchief', eyes: 'oval', brows: 'worried', mouth: 'line', seed: 15042, scale: 0.95 });
  const bowl = K.cyl(0.2, 0.13, 0.14, 0x45443f, 0, 0, 0); A.hold('R', bowl, { at: [0, -0.05, -0.15], rot: [0, 0, 0] });
  cam.position.set(-0.2, 3.0, 6.2); cam.lookAt(0, 1.2, -0.8);
  return (t, ph) => {
    U.pose({ bob: -1.35, lean: -0.1, headYaw: -0.1, headPitch: 0.1 + 0.05 * Math.sin(ph * 2), armL: { fwd: 0.6, elbow: 0.8 }, armR: { fwd: 0.4 + 0.3 * K.win(ph, 0.4, 0.8), out: 0.1, elbow: 0.6 } });
    A.pose({ bob: -0.55, lean: 0.12, headPitch: 0.05, armR: { fwd: 1.25 + 0.1 * Math.sin(ph), out: 0.1, elbow: 0.5 }, armL: { fwd: 1.1, out: 0.25, elbow: 0.7 } });
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(-2.6 + 0.2 * Math.sin(ph * 2 + i), 0.9 + f * 1.4, -1.6); s.scale.setScalar(0.5 + f); });
    quilt.rotation.y = 0.01 * Math.sin(ph);
  };
}
