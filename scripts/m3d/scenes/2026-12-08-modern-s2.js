// 로드 장면2: 잿빛 바닷가. 아버지와 담요 두른 아이가 바다(-z)를 보며 선다. 파도·재
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'shore', seed: 1300 });
  K.ground(scene, { color: '#dcd9d0', line: '#d0cdc4', tiles: 4, repeat: 4 });
  K.cyl(0.28, 0.34, 4, 0x6e6a62, -3.6, 0.3, -1.5, scene, 8).rotation.z = 1.5; ball(0.6, 0x8a867e, 4, 0.3, -2).scale.y = 0.6; ball(0.35, 0x6e6a62, 3, 0.2, -0.8).scale.y = 0.6;
  const F = K.person(scene, { x: -0.9, z: 0, rot: 0.35, coat: 0x3a3a38, outfit: 'longcoat', hair: 'short', beard: 'beard', seed: 1297 });
  const C = K.person(scene, { x: 1.0, z: 0.5, rot: -0.35, coat: 0x8a867e, outfit: 'longcoat', hair: 'cap', scarf: 0xfbfaf4, scale: 0.66, seed: 1298 });
  const waves = []; for (let i = 0; i < 16; i++) waves.push({ m: K.box(2.2, 0.06, 0.12, 0xfbfaf4, -9 + (i * 5.3) % 18, 0.1, 0, scene), k: (i * 0.618) % 1 });
  const ash = falling(40, 0x9a968c, 0.035);
  cam.position.set(1.6, 3.2, 7.4); cam.lookAt(0, 1.8, -2);
  return (t, ph) => { const u = ph / (Math.PI * 2);
    F.pose({ headYaw: -0.6 * K.win(ph, 0.25, 0.8, 0.18), headPitch: 0.1, armR: { fwd: 0.2, out: 0.25 } });
    C.pose({ headYaw: 0.7 * K.win(ph, 0.4, 0.9, 0.15), armL: { fwd: 0.5, elbow: 1.6 }, armR: { fwd: 0.5, elbow: 1.6 } });
    waves.forEach(o => { const p = (u + o.k) % 1; o.m.position.z = -16 + p * 10; o.m.scale.x = Math.sin(p * Math.PI) + 0.05; }); ash(u); };
}
