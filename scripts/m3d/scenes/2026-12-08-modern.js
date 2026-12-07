// 로드: 아버지(뒤, 수레 밀기)와 아이가 +x(오른쪽)로 걷는다(rot -π/2). 죽은 나무, 재가 내림
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'country', seed: 1296, near: false });
  K.ground(scene, { color: '#dcdbd5', line: '#d0cfc9', tiles: 4, repeat: 4 });
  K.box(30, 0.04, 2.8, 0xb8b6ae, 0, 0.03, 0.3, scene);
  [[-6.5, -3, 1.3], [-3.2, -5, 1.1], [1.5, -4, 1.4], [5.8, -3, 1.2], [8, -6, 1.5]].forEach(a => dead(...a));
  K.cyl(0.1, 0.12, 2.2, 0x55534e, 4.4, 1.1, -2, scene, 8).rotation.z = 0.2;
  const F = K.person(scene, { x: -1.7, z: 0.2, rot: -Math.PI / 2 + 0.25, coat: 0x3a3a38, outfit: 'longcoat', hair: 'short', beard: 'beard', eyes: 'narrow', brows: 'worried', mouth: 'line', scarf: 0x9a968c, seed: 1297 });
  const cart = new THREE.Group(); cart.position.set(0.5, 0, 0.2); scene.add(cart);
  K.box(1.5, 0.75, 0.9, 0x8a867e, 0, 1.2, 0, cart); K.box(0.9, 0.45, 0.7, 0xe6e4de, 0.1, 1.75, 0, cart); K.box(0.1, 0.1, 0.9, 0x2e2e2c, -0.95, 1.6, 0, cart);
  [-0.55, 0.55].forEach(x => { K.cyl(0.04, 0.04, 0.6, 0x45443f, x, 0.55, 0.4, cart, 6); K.cyl(0.24, 0.24, 0.14, 0x1e1e1e, x, 0.25, 0.45, cart, 14).rotation.x = Math.PI / 2; });
  const C = K.person(scene, { x: 2.5, z: 0.7, rot: -Math.PI / 2 + 0.35, coat: 0x6e6a62, outfit: 'sweater', hair: 'cap', eyes: 'wide', brows: 'worried', mouth: 'small', scarf: 0xfbfaf4, scale: 0.62, seed: 1298 });
  const ash = falling(60, 0x9a968c, 0.04);
  cam.position.set(0.4, 3, 8.6); cam.lookAt(0.4, 1.9, -0.8);
  return (t, ph) => { const s = Math.sin(ph * 2);
    F.pose({ lean: 0.16, headPitch: 0.1, bob: 0.05 * Math.abs(s), armL: { fwd: 1.0, elbow: 0.3 }, armR: { fwd: 1.0, elbow: 0.3 } });
    C.pose({ bob: 0.08 * Math.abs(s), headYaw: 0.5 * K.win(ph, 0.3, 0.7, 0.15), armL: { fwd: 0.4 * s }, armR: { fwd: -0.4 * s } });
    cart.position.y = 0.03 * Math.abs(s); ash(ph / (Math.PI * 2)); };
}
