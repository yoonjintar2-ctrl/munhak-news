// 박씨전 장면2: 방 안. 환해진 박씨(왼쪽, 선 채 미소)와 고개 숙여 사과하는 시백(오른쪽, rot π/2+0.4). 촛불
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'room', seed: 1293 });
  K.ground(scene, { color: '#e0dccf', line: '#d4d0c3', tiles: 6, repeat: 6 });
  for (let i = 0; i < 4; i++) { K.box(1.1, 3.4, 0.08, 0xfbfaf4, -2.2 + i * 1.2, 2, -3.4, scene); ball(0.2, 0x6e6a62, -2.2 + i * 1.2, 2.4 + (i % 2) * 0.5, -3.32); K.box(0.04, 1.2, 0.02, 0x55534e, -2.2 + i * 1.2, 1.7, -3.3, scene); }
  K.box(1.4, 0.7, 0.7, 0x55534e, 3.8, 0.35, -1.5, scene); K.cyl(0.06, 0.1, 0.8, 0x45443f, 3.8, 1.1, -1.5, scene, 8); const fl = ball(0.14, 0xffffff, 3.8, 1.65, -1.5);
  K.box(1.6, 0.35, 1, 0x8a867e, -3.8, 0.18, -0.5, scene);
  const M = K.person(scene, { x: -1.3, z: 0.2, rot: -Math.PI / 2 - 0.7, coat: 0xfbfaf4, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a62, hair: 'bun', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 1294 });
  const H = K.person(scene, { x: 1.4, z: 0.3, rot: Math.PI / 2 + 0.6, coat: 0x3a3a38, outfit: 'durumagi', hair: 'gat', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 1295 });
  cam.position.set(0, 3, 7.4); cam.lookAt(0, 2, -0.8);
  return (t, ph) => { const g = K.win(ph, 0.2, 0.8, 0.18);
    H.pose({ lean: 0.1 + 0.25 * g, headPitch: 0.15 + 0.25 * g, armL: { fwd: 0.7, elbow: 1.3 }, armR: { fwd: 0.7, elbow: 1.3 } });
    M.pose({ headTilt: 0.12 * Math.sin(ph), armL: { fwd: 0.3, elbow: 1.0 + 0.2 * g }, armR: { fwd: 0.3, elbow: 1.0 } });
    fl.scale.set(1 + 0.15 * Math.sin(ph * 6), 1.5 + 0.25 * Math.sin(ph * 5), 1); };
}
