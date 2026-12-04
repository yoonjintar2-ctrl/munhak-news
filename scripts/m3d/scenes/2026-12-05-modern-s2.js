// 12/5 『박사가 사랑한 수식』 장면2: 다다미 거실 낮은 밥상. 노박사(쪽지 양복)가 소년의 공책을 가리키고, 소년이 듣고, 어머니가 밥공기를 들고 웃는다. 선반 위 라디오(안테나)·밥 김 오름·벽시계 추 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1214 });
  K.ground(scene, { color: '#dedad0', line: '#d2cec4', tiles: 4, repeat: 4 });
  // 낮은 밥상 + 그릇
  K.box(2.6, 0.1, 1.6, 0x55534e, 0, 0.65, -2.0, scene); [[-1.1, -0.6], [1.1, -0.6], [-1.1, 0.6], [1.1, 0.6]].forEach(([dx, dz]) => K.box(0.12, 0.6, 0.12, 0x45443f, dx, 0.3, -2.0 + dz, scene));
  const steams = [];
  [[-0.6, -1.7], [0.6, -1.7], [0, -2.4]].forEach(([x, z], i) => { K.cyl(0.25, 0.16, 0.22, 0xe8e6e0, x, 0.81, z, scene, 14); const st = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), K.lam(0xf8f6f2)), 60); scene.add(st); steams.push({ st, x, z, k: i / 3 }); });
  const book = K.box(0.7, 0.03, 0.5, 0xf6f4ee, 0.2, 0.72, -1.5, scene);
  // 선반 + 라디오
  K.box(2.4, 0.1, 0.6, 0x6e6a62, 3.4, 2.2, -4.2, scene); K.box(1.0, 0.6, 0.4, 0x45443f, 3.2, 2.55, -4.2, scene); K.cyl(0.18, 0.18, 0.05, 0xd8d4cc, 3.0, 2.55, -3.98, scene, 14).rotation.x = Math.PI / 2;
  const ant = new THREE.Group(); ant.position.set(3.55, 2.85, -4.2); scene.add(ant); K.line([[0, 0, 0], [0.3, 0.9, 0]], ant);
  // 벽시계 + 추
  K.box(0.6, 1.2, 0.15, 0x55534e, -3.2, 3.2, -4.6, scene); const pend = new THREE.Group(); pend.position.set(-3.2, 3.0, -4.5); scene.add(pend); K.line([[0, 0, 0], [0, -0.45, 0]], pend); K.cyl(0.1, 0.1, 0.04, 0xd8d4cc, 0, -0.5, 0, pend, 10).rotation.x = Math.PI / 2;
  // 셋(앉음: 몸 낮춤)
  const P = K.person(scene, { x: -1.0, z: -2.9, rot: Math.PI - 0.4, coat: 0x55534e, pants: 0x45443f, outfit: 'suit', hair: 'bald', glasses: true, eyes: 'dot', brows: 'thick', mouth: 'open', seed: 12141 });
  [[-0.15, 0.85], [0.2, 0.6], [-0.2, 0.3]].forEach(([x, y]) => { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.14), K.flat(0xffffff)); n.position.set(x, y, -0.34); n.rotation.y = Math.PI; P.torso.add(n); K.inked(n, 10); });
  const R = K.person(scene, { x: 0.6, z: -0.9, rot: 0.3, scale: 0.68, coat: 0x8a867e, pants: 0x3a3a38, outfit: 'sweater', hair: 'short', eyes: 'oval', brows: 'up', mouth: 'small', seed: 12142 });
  const H = K.person(scene, { x: 1.6, z: -2.8, rot: Math.PI + 0.6, coat: 0x6e6a62, outfit: 'apron', skirt: 'tiered', skirtC: 0x45443f, hair: 'ponytail', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12143 });
  [P, H].forEach(Q => Q.root.position.y = -1.0); R.root.position.y = -0.62;
  const bowl = K.cyl(0.2, 0.13, 0.18, 0xe8e6e0, 0, 0, 0, scene, 14); H.hold('L', bowl, { at: [0, -0.15, -0.05] });
  cam.position.set(0.2, 3.4, 5.2); cam.lookAt(0, 1.0, -2.0);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), w = K.win(ph, 0.1, 0.6, 0.1);
    P.pose({ lean: 0.2, headPitch: 0.2, armR: { fwd: 1.3 + 0.1 * s, elbow: 0.3, point: true }, armL: { fwd: 0.4, elbow: 0.9 } });
    R.pose({ lean: 0.15, headPitch: 0.25 - 0.2 * w, headYaw: -0.4 * w, armL: { fwd: 0.9, elbow: 0.9 }, armR: { fwd: 0.9, elbow: 0.9 } });
    H.pose({ headTilt: 0.1 * Math.sin(ph), armL: { fwd: 1.0, elbow: 1.1 }, armR: { fwd: 0.7, elbow: 1.0 } });
    steams.forEach(o => { const p = (u + o.k) % 1; o.st.position.set(o.x + 0.1 * Math.sin(p * 6), 1.0 + p * 1.2, o.z); o.st.scale.setScalar(0.6 + p * 1.2); });
    ant.rotation.z = 0.05 * Math.sin(ph * 3); pend.rotation.z = 0.35 * Math.sin(ph * 2);
  };
}
