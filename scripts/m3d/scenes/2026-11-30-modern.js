// 11/30 1분 현대문학 『이처럼 사소한 것들』 대표: 1985년 12월 아일랜드 소도시 거리(밝은 종이색). 납작모자·작업복의 사내가 석탄 자루를 어깨에 메고 오른쪽(+x)으로 걷다가 고개를 돌려 돌아본다. 거리 위 크리스마스 전구 줄 흔들림·눈송이·굴뚝 연기. 진행 방향 +x, 사내 rot -π/2 기준에서 몸을 카메라 쪽으로 틂. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe6e4de, fog: [0xe2e0da, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#e2dfd8', line: '#d6d2ca', tiles: 8, repeat: 4 });
  K.backdrop(scene, { kind: 'town', seed: 1985 });
  // 길가 가게 줄(창·문·차양)
  [[-7, 0x8a8782], [-2.5, 0xb0aca4], [2, 0x8a8782], [6.5, 0xa09c94]].forEach(([x, c], i) => { K.box(4.2, 6 + (i % 2), 2, c, x, 3 + (i % 2) / 2, -7, scene); K.box(2.2, 1.8, 0.05, 0xfbfaf6, x - 0.7, 2.0, -5.97, scene); K.box(0.9, 2.4, 0.05, 0x3a3936, x + 1.2, 1.2, -5.97, scene);
    const ch = K.box(0.5, 1.2, 0.5, 0x55534e, x + 1.2, 6.6 + (i % 2), -7.2, scene); });
  // 트럭 뒷부분(석탄 자루 몇)
  K.box(3.2, 1.2, 2.0, 0x45443f, -5.6, 1.4, -3.2, scene); [[-6.4, 0], [-5.6, 0.1], [-4.8, -0.1]].forEach(([x, d]) => { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), K.lam(0x2a2a28)), 40); s.scale.y = 0.8; s.position.set(x, 2.3 + d, -3.2); scene.add(s); });
  [[-6.6, -2.2], [-4.6, -2.2], [-6.6, -4.2], [-4.6, -4.2]].forEach(([x, z]) => { const w = K.cyl(0.45, 0.45, 0.3, 0x2a2a28, x, 0.45, z, scene, 14); w.rotation.x = Math.PI / 2; });
  // 전구 줄
  const bulbs = []; const N = 11; for (let i = 0; i < N; i++) { const x = -9 + i * 1.8, y = 7.2 - 0.9 * Math.sin(Math.PI * i / (N - 1)); const b = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); b.position.set(x, y, -3); scene.add(b); bulbs.push({ b, y, k: i }); }
  for (let i = 0; i < N - 1; i++) K.line([[bulbs[i].b.position.x, bulbs[i].y, -3], [bulbs[i + 1].b.position.x, bulbs[i + 1].y, -3]], scene);
  // 가로등 + 우체통
  K.cyl(0.08, 0.12, 5, 0x2a2a28, 4.6, 2.5, -3.5, scene, 8); K.box(0.5, 0.6, 0.5, 0x3a3936, 4.6, 5.2, -3.5, scene); K.cyl(0.35, 0.35, 1.4, 0x45443f, 3.2, 0.7, -4.0, scene, 12);
  // 사내: 납작모자(flat cap=cap), 작업 외투, 목도리, 자루를 어깨에
  const P = K.person(scene, { x: 0.4, z: -1.2, rot: -Math.PI / 2 - 0.6, coat: 0x55534e, outfit: 'coat', hair: 'cap', scarf: 0xeeece6, beard: 'mustache', eyes: 'oval', brows: 'thick', mouth: 'line', seed: 11310 });
  const sack = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), K.lam(0x2a2a28)), 40); sack.scale.set(1.1, 0.7, 0.8); P.hold('L', sack, { at: [0, 0.05, 0.1], rot: [0, 0, 0] });
  const snow = []; for (let i = 0; i < 36; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); snow.push({ f, x: -9 + (i * 2.37) % 18, z: -5 + (i * 1.31) % 7, k: (i * 0.173) % 1 }); }
  const smoke = []; for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), new THREE.MeshBasicMaterial({ color: 0xf4f2ec, transparent: true })); scene.add(s); smoke.push({ s, k: i / 4 }); }
  cam.position.set(0.6, 3.4, 7.4); cam.lookAt(0.2, 2.8, -2.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ headYaw: 0.6 + 0.2 * Math.sin(ph), bob: 0.04 * Math.abs(Math.sin(ph * 2)), armL: { fwd: 1.0, elbow: 1.0, out: -0.1 }, armR: { fwd: 1.0, elbow: 1.0, out: -0.1 } });
    bulbs.forEach(o => { o.b.position.y = o.y + 0.08 * Math.sin(ph * 2 + o.k * 0.5); o.b.material.color.setHex(((o.k + Math.floor(u * 6)) % 3) ? 0xffffff : 0xb0aca4); });
    snow.forEach(o => { const p = (u * 2 + o.k) % 1; o.f.position.set(o.x + 0.3 * Math.sin(p * 6 + o.k * 9), 8 - p * 8, o.z); });
    smoke.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(3.2 + p * 0.6, 7.6 + p * 1.6, -7.2); o.s.scale.setScalar(0.6 + p * 1.4); o.s.material.opacity = 0.8 * (1 - p); });
  };
}
