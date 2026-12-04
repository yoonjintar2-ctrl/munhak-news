// 12/5 1분 현대문학 『박사가 사랑한 수식』 대표: 책·종이 쌓인 서재. 쪽지(작은 흰 종이)가 잔뜩 붙은 양복의 노박사(안경·대머리 옆머리)가 검지로 허공에 수를 그려 보이고, 앞치마 여인과 납작머리 소년(0.65배)이 바라본다. 쪽지 팔랑임·창밖 가지 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae2, fog: [0xe8e6de, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1212 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 5, repeat: 5 });
  // 책상 + 책 더미 + 종이
  K.box(2.8, 0.12, 1.3, 0x6e6c66, -3.2, 1.5, -3.0, scene); [[-1.3, -0.55], [1.3, -0.55], [-1.3, 0.55], [1.3, 0.55]].forEach(([dx, dz]) => K.box(0.1, 1.5, 0.1, 0x45443f, -3.2 + dx, 0.75, -3.0 + dz, scene));
  for (let i = 0; i < 4; i++) K.box(0.8, 0.16, 0.6, i % 2 ? 0x55534e : 0x8a867e, -4.0, 1.64 + i * 0.16, -3.0, scene);
  for (let i = 0; i < 5; i++) K.box(0.7, 0.18, 0.5, i % 2 ? 0x6e6a62 : 0x9a968c, 2.6 + (i % 2) * 0.1, 0.09 + i * 0.18, -2.8, scene);
  for (let i = 0; i < 3; i++) K.box(0.7, 0.18, 0.5, i % 2 ? 0x45443f : 0xa8a49a, 3.5, 0.09 + i * 0.18, -2.2, scene);
  const papers = []; for (let i = 0; i < 5; i++) { const p = K.box(0.5, 0.01, 0.7, 0xf6f4ee, -2.8 + i * 0.25, 1.58 + i * 0.01, -2.9 + (i % 2) * 0.2, scene); p.rotation.y = i * 0.4; papers.push(p); }
  // 박사
  const P = K.person(scene, { x: -0.6, z: -1.6, rot: Math.PI - 0.5, coat: 0x55534e, pants: 0x45443f, outfit: 'suit', hair: 'bald', glasses: true, eyes: 'dot', brows: 'thick', mouth: 'open', seed: 12121 });
  const notes = []; [[-0.25, 0.9], [0.2, 1.0], [0.0, 0.6], [-0.3, 0.35], [0.28, 0.45], [0.15, 0.15], [-0.15, 1.15]].forEach(([x, y], i) => { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.14), K.flat(0xffffff)); n.position.set(x, y, -0.34); n.rotation.y = Math.PI; P.torso.add(n); K.inked(n, 10); notes.push(n); });
  // 여인(앞치마)
  const H = K.person(scene, { x: 1.4, z: -1.2, rot: Math.PI / 2 + 0.7, coat: 0x6e6a62, outfit: 'apron', skirt: 'pleat', skirtC: 0x45443f, hair: 'ponytail', eyes: 'oval', brows: 'up', mouth: 'smile', seed: 12122 });
  // 소년(납작 머리)
  const R = K.person(scene, { x: 0.6, z: -0.6, rot: Math.PI / 2 + 0.9, scale: 0.65, coat: 0x3a3a38, pants: 0x55534e, outfit: 'sweater', hair: 'short', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12123 });
  const branch = new THREE.Group(); branch.position.set(4.5, 3.8, -4.6); scene.add(branch); K.line([[0, 0, 0], [-1.4, -0.4, 0], [-2.2, -0.1, 0]], branch); K.line([[-1.4, -0.4, 0], [-1.8, -0.9, 0]], branch);
  cam.position.set(0.4, 3.2, 6.4); cam.lookAt(0, 2.0, -1.6);
  return (t, ph) => {
    const s = Math.sin(ph * 2), w = K.win(ph, 0.15, 0.7, 0.1);
    P.pose({ headPitch: 0.1, headTilt: 0.06 * s, armR: { fwd: 1.8 + 0.25 * Math.sin(ph * 3), out: 0.2 * Math.cos(ph * 3), elbow: 0.4, point: true }, armL: { fwd: 0.3, elbow: 0.6 } });
    H.pose({ headPitch: -0.05, headTilt: 0.08 * w, armL: { fwd: 0.5, elbow: 1.2 }, armR: { fwd: 0.5, elbow: 1.2 } });
    R.pose({ headPitch: -0.25, headYaw: 0.1 * s, armR: { fwd: 0.4 + 1.2 * w, elbow: 0.4 }, armL: { fwd: 0.2 } });
    notes.forEach((n, i) => { n.rotation.x = 0.35 * Math.sin(ph * 3 + i * 1.3); });
    branch.rotation.z = 0.06 * Math.sin(ph);
  };
}
