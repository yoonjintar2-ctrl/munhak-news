// 12/5 오늘의 시 로세티 「기억해 줘요」: 가을 언덕길. 긴 치마·숄의 여인이 오른쪽(+x)으로 떠나다 반쯤 돌아서 손을 들고(half turn to go yet turning stay), 외투 차림 사내가 왼쪽에서 손을 내밀다 멈춤. 낙엽·풀·새가 움직임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1205 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 6, repeat: 6 });
  // 길(밝은 띠)
  const road = new THREE.Mesh(new THREE.PlaneGeometry(4, 40), K.flat(0xe9e6dc)); road.rotation.x = -Math.PI / 2; road.rotation.z = 0.5; road.position.set(1, 0.02, -6); scene.add(road);
  // 나무 셋(줄기+잎 뭉치)
  const tree = (x, z, s) => { K.cyl(0.18 * s, 0.28 * s, 3.2 * s, 0x45443f, x, 1.6 * s, z, scene, 8); [[0, 3.6, 0, 1.4], [-0.8, 3.1, 0.2, 1.0], [0.8, 3.2, -0.2, 1.1]].forEach(([dx, dy, dz, r]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r * s, 10, 8), K.lam(0x8a867c)), 40); m.position.set(x + dx * s, dy * s, z + dz * s); scene.add(m); }); };
  tree(-5.5, -5, 1.2); tree(5.8, -6.5, 1.1); tree(-2.5, -11, 0.9);
  // 울타리
  for (let i = 0; i < 7; i++) K.box(0.14, 1.0, 0.14, 0x55534e, -7 + i * 1.2, 0.5, -3.2, scene);
  K.box(8.2, 0.1, 0.08, 0x55534e, -3.4, 0.8, -3.2, scene); K.box(8.2, 0.1, 0.08, 0x55534e, -3.4, 0.45, -3.2, scene);
  // 벤치 하나
  K.box(1.8, 0.12, 0.5, 0x6e6c66, 4.2, 0.6, -2.6, scene); [-0.7, 0.7].forEach(dx => K.box(0.1, 0.6, 0.4, 0x45443f, 4.2 + dx, 0.3, -2.6, scene));
  // 여인: 떠나는 방향 +x, 몸 rot -π/2 + 0.9(반쯤 카메라 쪽)
  const W = K.person(scene, { x: 1.4, z: -0.8, rot: -2.3, coat: 0x45443f, outfit: 'longcoat', skirt: 'long', skirtC: 0x2e2d2a, hair: 'bun', scarf: 0xece8de, eyes: 'oval', brows: 'worried', mouth: 'small', seed: 12051 });
  // 사내: 왼쪽, 여인 쪽(+x)을 보며 손을 내밂
  const M = K.person(scene, { x: -1.4, z: -0.4, rot: -Math.PI / 2 - 0.55, coat: 0x6e6a62, pants: 0x2a2a28, outfit: 'coat', hair: 'short', eyes: 'dot', brows: 'up', mouth: 'line', seed: 12052 });
  // 낙엽
  const leaves = []; for (let i = 0; i < 14; i++) { const l = K.inked(new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.14), K.lam(i % 2 ? 0x55534e : 0x8a867c, { side: THREE.DoubleSide })), 10); scene.add(l); leaves.push({ l, k: i / 14, x: -5 + (i * 2.3) % 10, z: -2 + (i % 4) * 0.8 }); }
  const grass = []; for (let i = 0; i < 10; i++) { const g = new THREE.Group(); g.position.set(-4.5 + i * 1.0, 0, 1.6 + (i % 3) * 0.3); scene.add(g); K.line([[0, 0, 0], [0.1, 0.7, 0]], g); K.line([[0, 0, 0], [-0.15, 0.55, 0]], g); grass.push(g); }
  const B = K.bird(scene, { cx: 0, cy: 9, cz: -14, rx: 9, rz: 3, s: 1 });
  cam.position.set(0, 3.2, 8.5); cam.lookAt(0, 2.0, -1);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph);
    W.pose({ headYaw: -0.9 - 0.15 * s, torsoYaw: -0.45, armL: { fwd: 0.2, out: 0.2 }, armR: { fwd: 1.7 + 0.25 * s, out: 0.4, elbow: 0.6 } });
    M.pose({ headYaw: 0.05, lean: 0.05, armR: { fwd: 1.2 + 0.2 * s, elbow: 0.2 }, armL: { fwd: 0.1 } });
    leaves.forEach(o => { const p = (u + o.k) % 1; o.l.position.set(o.x + Math.sin(p * 9 + o.k * 7) * 0.6, 5.5 - p * 5.5, o.z); o.l.rotation.set(p * 9, p * 6, o.k * 5); });
    grass.forEach((g, i) => { g.rotation.z = 0.2 * Math.sin(ph + i * 0.6); });
    if (B && B.update) B.update(ph);
  };
}
