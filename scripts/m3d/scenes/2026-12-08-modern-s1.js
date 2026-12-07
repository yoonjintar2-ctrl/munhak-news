// 로드 장면1: 버려진 집 안. 아버지가 선반으로 손을 뻗고 아이가 통조림을 들어 보인다. 먼지
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'room', seed: 1299 });
  K.ground(scene, { color: '#dcdad2', line: '#d0cec6', tiles: 6, repeat: 6 });
  [1.2, 2.2, 3.2].forEach(y => { K.box(2.8, 0.1, 0.7, 0x55534e, -2.4, y, -2.4, scene); for (let i = 0; i < 3; i++) K.cyl(0.18, 0.18, 0.4, [0x9a968c, 0xe6e4de, 0x6e6a62][(i + Math.round(y)) % 3], -3.3 + i * 0.8 + y * 0.1, y + 0.25, -2.4, scene, 12); });
  [-3.8, -1].forEach(x => K.box(0.12, 3.6, 0.7, 0x45443f, x, 1.8, -2.4, scene));
  const ch = new THREE.Group(); ch.position.set(3.2, 0.45, -0.6); ch.rotation.z = 1.3; scene.add(ch); K.box(0.9, 0.12, 0.9, 0x6e6a62, 0, 0, 0, ch); K.box(0.12, 1.2, 0.9, 0x6e6a62, -0.4, 0.6, 0, ch);
  K.box(1.4, 0.8, 0.9, 0x8a867e, 4, 0.4, -2.4, scene);
  const F = K.person(scene, { x: -1.2, z: -0.4, rot: Math.PI / 2 - 0.9, coat: 0x3a3a38, outfit: 'longcoat', hair: 'short', beard: 'beard', eyes: 'dot', brows: 'worried', mouth: 'line', seed: 1297 });
  const C = K.person(scene, { x: 1.0, z: 0.7, rot: Math.PI - 0.2, coat: 0x6e6a62, outfit: 'sweater', hair: 'cap', eyes: 'wide', brows: 'up', mouth: 'smile', scarf: 0xfbfaf4, scale: 0.65, seed: 1298 });
  const can = K.cyl(0.22, 0.22, 0.45, 0xe6e4de, 0, 0, 0, scene, 14); C.hold('R', can, { at: [0, -0.2, 0] });
  const dust = falling(24, 0xb0aea6, 0.025);
  cam.position.set(0, 2.8, 7.2); cam.lookAt(0, 1.8, -0.8);
  return (t, ph) => { const g = K.win(ph, 0.2, 0.8, 0.15);
    F.pose({ headPitch: -0.05, headYaw: -0.4 * g, armL: { fwd: 1.5, elbow: 0.3 + 0.2 * Math.sin(ph * 2) } });
    C.pose({ armR: { fwd: 0.6 + 1.0 * g, elbow: 0.6 }, headTilt: 0.1 * Math.sin(ph), bob: 0.05 * g }); dust(ph / (Math.PI * 2)); };
}
