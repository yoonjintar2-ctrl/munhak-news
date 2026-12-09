// 12/10 「비둘기」 장면2: 파리 공원 벤치. 경비원 제복(양복+모자) 사내가 벤치에 앉아(rot π) 찢어진 바지 무릎을 한 손으로 가리고 굳은 얼굴. 플라타너스·가로등·분수대, 발치 비둘기 셋이 쪼아 댐, 지나가는 여인(왼쪽 → 오른쪽 걸음, rot -π/2). 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'city', seed: 1318 });
  K.ground(scene, { color: '#e4e0d4', line: '#d8d4c8', tiles: 8, repeat: 8 });
  // 플라타너스
  const trees = []; [[-4, -3], [4.2, -3.5], [-1.5, -6]].forEach(([x, z]) => { K.cyl(0.2, 0.28, 3.2, 0x6e6a62, x, 1.6, z, scene, 8); const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 9), K.lam(0x8a867e)), 30); c.position.set(x, 3.9, z); scene.add(c); trees.push(c); });
  // 가로등·분수
  K.cyl(0.06, 0.08, 3.4, 0x2e2e2c, 2.4, 1.7, -1.6, scene, 8); K.box(0.3, 0.4, 0.3, 0x45443f, 2.4, 3.5, -1.6, scene);
  K.cyl(1.2, 1.3, 0.4, 0xb0aea6, -3.2, 0.2, -1.2, scene, 20); const jet = K.cyl(0.05, 0.08, 1.0, 0xf6f4ee, -3.2, 0.9, -1.2, scene, 8);
  // 벤치
  K.box(2.4, 0.08, 0.6, 0x55534e, 0, 0.55, -0.6, scene); K.box(2.4, 0.5, 0.06, 0x55534e, 0, 0.9, -0.92, scene); [-1.0, 1.0].forEach(x => K.box(0.08, 0.55, 0.6, 0x2e2e2c, x, 0.27, -0.6, scene));
  // 사내
  const P = K.person(scene, { x: 0.1, z: -0.55, rot: Math.PI, coat: 0x2e2e2c, outfit: 'suit', pants: 0x45443f, hair: 'cap', eyes: 'narrow', brows: 'worried', mouth: 'frown', seed: 12217 });
  // 지나가는 여인
  const W = K.person(scene, { x: -2.0, z: -2.6, rot: -Math.PI / 2, scale: 0.95, coat: 0x8a867e, outfit: 'longcoat', skirt: 'pleat', skirtC: 0x45443f, hair: 'ponytail', eyes: 'dot', brows: 'flat', mouth: 'smile', seed: 12218 });
  // 비둘기 셋
  const pigs = [[-0.9, 0.7], [0.9, 0.9], [1.5, 0.3]].map(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = i * 1.3; scene.add(g); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.lam(0x8a867e)), 30); b.scale.set(0.8, 0.8, 1.3); b.position.y = 0.2; g.add(b); const h = new THREE.Group(); h.position.set(0, 0.32, 0.15); g.add(h); h.add(K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.lam(0x6e6a62)), 30)); return h; });
  cam.position.set(0.2, 2.0, 5.6); cam.lookAt(0.0, 1.1, -0.8);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ bob: -0.95, headPitch: 0.3, headYaw: 0.05 * Math.sin(ph), armL: { fwd: 0.6, out: -0.1, elbow: 0.9 }, armR: { fwd: 0.5, out: 0.05, elbow: 0.6 } });
    W.pose({ armL: { fwd: 0.3 * Math.sin(ph * 2) }, armR: { fwd: -0.3 * Math.sin(ph * 2) }, headYaw: 0.4 });
    pigs.forEach((h, i) => { h.rotation.x = 0.6 * Math.max(0, Math.sin(ph * 4 + i * 2)); });
    jet.scale.y = 1 + 0.15 * Math.sin(ph * 6);
    trees.forEach((c, i) => { c.rotation.z = 0.03 * Math.sin(ph + i); });
  };
}
