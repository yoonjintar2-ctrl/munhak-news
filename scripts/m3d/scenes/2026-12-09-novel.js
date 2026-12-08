// 12/9 「대위의 딸」: 눈보라 치는 초원. 멈춰 선 썰매(앞=+x, 말은 오른쪽에 서서 고개만 흔듦), 긴 외투·털모자 그리뇨프(왼쪽, rot π+0.5 → 오른쪽 앞, 고개는 길잡이 쪽), 양가죽 길잡이(오른쪽, rot π-0.5 → 왼쪽 앞)가 오른팔로 먼 곳(안쪽 왼편)을 가리킨다. 눈발 비스듬히 흐름·말 고개. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6e0, fog: [0xe4e2dc, 18, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1291 });
  K.ground(scene, { color: '#eeece6', line: '#e2e0da', tiles: 4, repeat: 4 });
  // 눈 언덕·마른 풀·이정표
  [[-8, -10, 4], [7, -12, 5], [0, -18, 6]].forEach(([x, z, r]) => { const h = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xf2f0ea)), 20); h.scale.y = 0.3; h.position.set(x, 0, z); scene.add(h); });
  const grass = []; for (let i = 0; i < 14; i++) { const g = K.box(0.04, 0.6, 0.04, 0x55534e, -6 + i * 0.9, 0.3, 1.5 - (i % 3) * 1.4, scene); grass.push(g); }
  K.box(0.12, 2.2, 0.12, 0x45443f, -4.2, 1.1, -2.5, scene); K.box(0.9, 0.18, 0.08, 0x45443f, -3.9, 2.0, -2.5, scene);
  // 썰매(키비트카, 앞 +x)
  const sl = new THREE.Group(); sl.position.set(1.2, 0, -2.4); scene.add(sl);
  K.box(2.6, 0.9, 1.3, 0x6e6a62, 0, 0.75, 0, sl); const hood = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.7, 1.3, 12, 1, false, 0, Math.PI), K.lam(0x55534e)), 30); hood.rotation.set(Math.PI / 2, 0, Math.PI / 2); hood.position.set(-0.7, 1.2, 0); sl.add(hood);
  [-0.55, 0.55].forEach(z => { K.box(3.2, 0.08, 0.08, 0x2e2e2c, 0.2, 0.15, z, sl); });
  // 말(오른쪽, 앞 +x)
  const horse = new THREE.Group(); horse.position.set(4.2, 0, -2.4); scene.add(horse);
  const hb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 9), K.lam(0x45443f)), 40); hb.scale.set(1.6, 0.85, 0.7); hb.position.y = 1.55; horse.add(hb);
  [[-0.8, -0.25], [0.8, -0.25], [-0.8, 0.25], [0.8, 0.25]].forEach(([x, z]) => K.cyl(0.12, 0.1, 1.2, 0x2e2e2c, x * 0.9, 0.6, z, horse, 6));
  const neck = new THREE.Group(); neck.position.set(1.0, 2.0, 0); horse.add(neck); const nk = K.cyl(0.18, 0.24, 1.0, 0x45443f, 0.25, 0.35, 0, neck, 8); nk.rotation.z = -0.35;
  const hd = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.3, 0.3), K.lam(0x45443f)), 30); hd.position.set(0.55, 0.95, 0); hd.rotation.z = -0.9; neck.add(hd);
  K.line([[-1.4, 1.1, 0], [0.9, 1.9, 0]], horse);
  // 사람
  const G = K.person(scene, { x: -1.4, z: 0.6, rot: Math.PI + 0.5, coat: 0x2e2e2c, outfit: 'longcoat', pants: 0x55534e, hair: 'cap', eyes: 'oval', brows: 'worried', mouth: 'small', scarf: 0xe6e4de, seed: 12092 });
  const P = K.person(scene, { x: 1.2, z: 0.4, rot: Math.PI - 0.5, coat: 0x8a867e, outfit: 'vest', sleeve: 0x6e6a62, hair: 'kerchief', eyes: 'narrow', brows: 'thick', mouth: 'smile', beard: 'beard', seed: 12093 });
  const snow = []; for (let i = 0; i < 70; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.05 + (i % 3) * 0.02, 5, 4), K.flat(0xfbfaf6)); scene.add(s); snow.push({ s, k: (i * 0.618) % 1, y: (i * 0.37) % 5, z: -4 + (i * 1.3) % 7 }); }
  cam.position.set(0, 2.8, 8.4); cam.lookAt(0.6, 1.7, -1.2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    G.pose({ headYaw: -0.2 + 0.15 * Math.sin(ph), headPitch: 0.05, armL: { fwd: 0.9, elbow: 1.6 }, armR: { fwd: 0.3, elbow: 0.4 } });
    P.pose({ headYaw: 0.2, torsoYaw: 0.15, armR: { fwd: 1.6 + 0.15 * Math.sin(ph), out: 0.4, point: true }, armL: { fwd: 0.3, elbow: 0.6 } });
    neck.rotation.z = 0.15 * Math.sin(ph * 2);
    grass.forEach((g, i) => { g.rotation.z = -0.25 + 0.1 * Math.sin(ph * 2 + i); });
    snow.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(7 - p * 14, o.y + 0.5 - p * 1.5, o.z); });
  };
}
