// 설국: 밤, 터널(왼쪽)에서 나온 기차가 +x(오른쪽)로 간다(배경 고정, 연기가 -x로 흐름). 등불 든 역장은 기차 쪽. 눈. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xcfd0d0, fog: [0xcdcecf, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'country', seed: 1284, near: false });
  K.ground(scene, { color: '#f2f1ec', line: '#e8e7e2', tiles: 4, repeat: 4 });
  const hill = ball(4.6, 0x8a8c8c, -9, 0, -4); hill.scale.set(1.2, 1, 0.8);
  const hole = K.cyl(1.7, 1.7, 0.5, 0x222222, -6, 1.2, -2.3, scene, 20); hole.rotation.set(Math.PI / 2, 0, 0.9);
  [-0.2, 0.9].forEach(z => K.box(30, 0.1, 0.1, 0x45443f, 0, 0.1, z - 1, scene));
  const tr = new THREE.Group(); tr.position.set(-1, 0, -0.6); scene.add(tr);
  K.cyl(0.8, 0.8, 2.2, 0x2e2e2c, 3.3, 1.45, 0, tr, 18).rotation.z = Math.PI / 2; K.box(1.3, 1.9, 1.7, 0x3a3a38, 1.6, 1.65, 0, tr); K.cyl(0.18, 0.25, 0.7, 0x1e1e1e, 3.9, 2.5, 0, tr, 10);
  ball(0.22, 0xfbfaf4, 4.5, 1.5, 0, tr);
  K.box(4.4, 1.7, 1.7, 0x55534e, -1.6, 1.6, 0, tr); for (let i = 0; i < 5; i++) K.box(0.55, 0.65, 0.05, 0xfbfaf4, -3.3 + i * 0.85, 1.9, 0.88, tr);
  [-3.2, -2.2, -0.6, 0.3, 1.4, 2.7, 3.6].forEach(x => { const wl = K.cyl(0.36, 0.36, 0.25, 0x1e1e1e, x, 0.45, 0.8, tr, 16); wl.rotation.x = Math.PI / 2; });
  K.box(2, 1.8, 1.4, 0xb0aea6, 6.8, 0.9, -3, scene); K.box(2.5, 0.35, 1.9, 0xfbfaf4, 6.8, 2, -3, scene);
  const P = K.person(scene, { x: 5.2, z: 1.4, rot: Math.PI / 2 + 0.7, coat: 0x2e2e2c, outfit: 'longcoat', hair: 'cap', beard: 'mustache', scarf: 0xe6e4de, scale: 0.75, seed: 1285 });
  const lamp = ball(0.2, 0xfbfaf4, 0, 0, 0); P.hold('L', lamp, { at: [0, -0.2, 0] });
  [-3.5, 2.2, 8.5].forEach(x => { K.cyl(0.08, 0.1, 3.4, 0x45443f, x, 1.7, -4, scene, 6); K.box(0.9, 0.08, 0.08, 0x45443f, x, 3.2, -4, scene); });
  const smoke = []; for (let i = 0; i < 9; i++) smoke.push({ m: ball(0.3, 0xe8e8e6, 0, 0, 0), k: i / 9 });
  const flakes = []; for (let i = 0; i < 130; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), K.flat(0xffffff)); scene.add(m); flakes.push({ m, x: -9 + (i * 6.18) % 18, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); }
  const snow = u => flakes.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x, 7 - p * 7, o.z); });
  cam.position.set(1.2, 3.2, 10.5); cam.lookAt(0.2, 1.9, -1);
  return (t, ph) => { const u = ph / (Math.PI * 2);
    smoke.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(2.9 - p * 6, 3 + p * 1.8, -0.6); o.m.scale.setScalar(0.5 + p * 1.4); });
    tr.position.y = 0.025 * Math.sin(ph * 6);
    P.pose({ armL: { fwd: 1.1 + 0.2 * Math.sin(ph * 2), elbow: 0.4 }, headPitch: 0.05 }); snow(u); };
}
