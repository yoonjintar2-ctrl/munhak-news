// 박씨전: 피화당 뜰. 계화(칼, 가운데 rot π/2+0.6 → 적장 쪽 = -x가 아니라 오른쪽 적장을 향해 rot -π/2-0.4), 뒤 박씨 부채, 오른쪽 적장(rot π/2+0.4). 나무 흔들림
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'country', seed: 1286 });
  K.ground(scene, { color: '#dedacd', line: '#d2cec1', tiles: 6, repeat: 6 });
  K.box(5, 2.6, 0.5, 0xd8d6ce, -3.6, 1.3, -3.6, scene); K.box(6, 0.7, 2, 0x55534e, -3.6, 2.9, -3.4, scene); K.box(1.1, 1.8, 0.1, 0x45443f, -3, 0.9, -3.3, scene);
  K.box(6, 1.1, 0.5, 0x9a968c, 4, 0.55, -3.8, scene); K.box(6.2, 0.2, 0.7, 0x45443f, 4, 1.2, -3.8, scene);
  const trees = [0.6, 2.8, 5.2].map(x => { const g = new THREE.Group(); g.position.set(x, 0, -2.6); scene.add(g); K.cyl(0.15, 0.2, 1.8, 0x45443f, 0, 0.9, 0, g, 8); ball(0.8, 0x6e6a62, 0, 2.4, 0, g); ball(0.55, 0x6e6a62, 0.5, 2.0, 0.2, g); return g; });
  [-5.2, -4.4].forEach(x => { ball(0.45, 0x55534e, x, 0.45, -1.2).scale.y = 1.15; });
  const M = K.person(scene, { x: -2.4, z: -0.8, rot: -Math.PI / 2 - 0.9, coat: 0xeeece4, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'bun', eyes: 'narrow', brows: 'up', mouth: 'line', seed: 1287 });
  const G = K.person(scene, { x: -0.4, z: 0.4, rot: -Math.PI / 2 - 0.6, coat: 0x6e6a62, outfit: 'jeogori', skirt: 'long', skirtC: 0x2e2e2c, hair: 'braid', eyes: 'wide', brows: 'stern', mouth: 'line', scale: 0.92, seed: 1288 });
  const E = K.person(scene, { x: 2.8, z: 0.4, rot: Math.PI / 2 + 0.6, coat: 0x3a3a38, outfit: 'vest', hair: 'cap', eyes: 'wide', brows: 'worried', mouth: 'open', beard: 'beard', scale: 1.05, seed: 1289 });
  const sword = K.box(0.07, 1.4, 0.03, 0xfbfaf4, 0, 0, 0, scene); G.hold('R', sword, { at: [0, -0.7, 0] });
  const fan = K.cyl(0.4, 0.4, 0.04, 0xfbfaf4, 0, 0, 0, scene, 14); M.hold('R', fan, { at: [0, -0.3, 0], rot: [Math.PI / 2, 0, 0] });
  const leaf = falling(20, 0x6e6a62, 0.08);
  cam.position.set(0, 3, 8.8); cam.lookAt(0, 2, -0.8);
  return (t, ph) => { const s = Math.sin(ph);
    G.pose({ armR: { fwd: 1.2 + 0.25 * s, elbow: 0.3 }, armL: { fwd: 0.3, out: 0.3 } });
    M.pose({ armR: { fwd: 1.0 + 0.4 * Math.sin(ph * 2), elbow: 1.0 } });
    E.pose({ lean: -0.18 - 0.05 * s, armL: { fwd: 0.9, out: 0.5, elbow: 1.2 }, armR: { fwd: 0.8, out: 0.5, elbow: 1.0 } });
    trees.forEach((g, i) => { g.rotation.z = 0.09 * Math.sin(ph * 2 + i); }); leaf(ph / (Math.PI * 2)); };
}
