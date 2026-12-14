// 12/15 1분 현대문학 「해산바가지」 대표: 1980년대 아파트 부엌 식탁. 스웨터·앞치마 차림 며느리(왼쪽, rot -π/2+0.5 → 오른쪽 시어머니 쪽·카메라 쪽)가 이마를 짚고, 흰 쪽머리 시어머니(오른쪽, rot π/2+0.3)가 숟가락을 든 채 멍하니 앉았다. 냄비 김, 창밖 아파트 동, 벽시계 추. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe9, fog: [0xedebe5, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1507 });
  K.ground(scene, { color: '#e4e0d6', line: '#dad6cc', tiles: 8, repeat: 8 });
  K.box(16, 9, 0.2, 0xeceae3, 0, 4.5, -3.2, scene);
  // 창과 창밖 아파트 동
  K.box(2.8, 1.8, 0.05, 0xf9f8f4, -2.4, 2.6, -3.08, scene); [3.5, 1.7].forEach(y => K.box(3.0, 0.1, 0.1, 0x55534e, -2.4, y, -3.02, scene)); [-3.85, -2.4, -0.95].forEach(x => K.box(0.1, 1.8, 0.1, 0x55534e, x, 2.6, -3.02, scene));
  [[-3.2, 1.0], [-1.7, 1.4]].forEach(([x, h]) => { K.box(1.0, h, 0.02, 0xbcb9b1, x, 1.75 + h / 2, -3.1, scene); for (let i = 0; i < 3; i++) K.box(0.8, 0.04, 0.02, 0x8a867e, x, 1.95 + i * 0.35, -3.09, scene); });
  // 싱크대·가스레인지·냄비
  K.box(3.2, 1.6, 0.9, 0xd8d6ce, 2.6, 0.8, -2.6, scene); K.box(3.3, 0.08, 1.0, 0x8a867e, 2.6, 1.64, -2.6, scene);
  K.box(0.9, 0.12, 0.6, 0x2e2e2c, 3.3, 1.74, -2.6, scene); K.cyl(0.35, 0.32, 0.4, 0x55534e, 3.3, 2.0, -2.6, scene, 14); K.cyl(0.36, 0.36, 0.05, 0x45443f, 3.3, 2.22, -2.6, scene, 14);
  const steam = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.lam(0xfbfaf6, { transparent: true, opacity: 0.75 })); scene.add(s); steam.push([s, i / 6]); }
  // 벽시계(추)
  K.box(0.5, 1.2, 0.15, 0x6e6a62, 0.6, 3.1, -3.05, scene); K.cyl(0.18, 0.18, 0.04, 0xf6f4ee, 0.6, 3.45, -2.96, scene, 16).rotation.x = Math.PI / 2;
  const pend = new THREE.Group(); pend.position.set(0.6, 3.15, -2.94); scene.add(pend); K.box(0.02, 0.45, 0.02, 0x1e1e1e, 0, -0.22, 0, pend); K.cyl(0.07, 0.07, 0.03, 0x2e2e2c, 0, -0.47, 0, pend, 12).rotation.x = Math.PI / 2;
  // 식탁
  K.box(2.8, 0.1, 1.5, 0x8a867e, 0, 1.45, -0.6, scene); [[-1.25, -1.25], [1.25, -1.25], [-1.25, 0.05], [1.25, 0.05]].forEach(([x, z]) => K.box(0.1, 1.45, 0.1, 0x45443f, x, 0.72, z, scene));
  [[-0.5, -0.4], [0.6, -0.7], [0.05, -0.9]].forEach(([x, z], i) => K.cyl(0.22, 0.17, 0.12, i === 2 ? 0x55534e : 0xf6f4ee, x, 1.56, z, scene, 14)); // 밥그릇·반찬
  // 며느리
  const W = K.person(scene, { x: -1.6, z: -0.6, rot: -Math.PI / 2 - 0.6, coat: 0x55534e, outfit: 'sweater', skirt: 'a', skirtC: 0x2e2e2c, hair: 'bob', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 15071 });
  K.box(0.9, 1.1, 0.04, 0xe2dfd6, 0, 1.55, 0.62, W.root).rotation.y = Math.PI; // 앞치마
  // 시어머니
  const M = K.person(scene, { x: 1.6, z: -0.6, rot: Math.PI / 2 + 0.35, coat: 0xbcb9b1, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a62, hair: 'bun', hairC: 0x8a867e, eyes: 'dot', brows: 'flat', mouth: 'small', seed: 15072, scale: 0.9 });
  const spoon = new THREE.Group(); K.box(0.04, 0.02, 0.5, 0x45443f, 0, 0, -0.2, spoon); M.hold('R', spoon, { at: [0, -0.05, -0.05], rot: [0.9, 0, 0] });
  cam.position.set(0.3, 3.2, 6.4); cam.lookAt(0, 1.8, -1.0);
  return (t, ph) => {
    W.pose({ bob: -1.0, lean: 0.12, headPitch: 0.25, headYaw: -0.2, armL: { fwd: 1.3, out: 0.15, elbow: 2.0 }, armR: { fwd: 0.6, out: 0.1, elbow: 0.8 } });
    M.pose({ bob: -1.0, headYaw: 0.3 + 0.25 * Math.sin(ph), headPitch: -0.05, armR: { fwd: 1.0 + 0.1 * Math.sin(ph * 2), out: 0.15, elbow: 0.8 }, armL: { fwd: 0.5, elbow: 0.6 } });
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(3.3 + 0.2 * Math.sin(ph * 2 + i), 2.3 + f * 1.3, -2.6); s.scale.setScalar(0.5 + f); });
    pend.rotation.z = 0.3 * Math.sin(ph * 2);
  };
}
