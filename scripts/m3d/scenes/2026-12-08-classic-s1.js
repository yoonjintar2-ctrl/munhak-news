// 박씨전 장면1: 뒤뜰 초당 앞, 머릿수건 쓴 박씨와 몸종 계화. 빨랫줄 흔들림
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'country', seed: 1290 });
  K.ground(scene, { color: '#dedacd', line: '#d2cec1', tiles: 6, repeat: 6 });
  K.box(4.4, 2.4, 0.5, 0xd8d6ce, 2.8, 1.2, -3, scene); const roof = ball(3, 0x8a867e, 2.8, 2.4, -3); roof.scale.set(1.1, 0.45, 0.7); K.box(1.1, 1.7, 0.1, 0x45443f, 2.2, 0.85, -2.7, scene);
  [-5, -1.6].forEach(x => K.cyl(0.07, 0.07, 2.8, 0x45443f, x, 1.4, -2.5, scene, 6)); K.line([[-5, 2.7, -2.5], [-1.6, 2.7, -2.5]], scene);
  const cl = [-4.2, -3.2, -2.3].map((x, i) => K.box(0.7, 1.1, 0.04, [0xfbfaf4, 0x9a968c, 0xe6e4de][i], x, 2.1, -2.5, scene));
  [3.9, 4.8].forEach(x => ball(0.45, 0x55534e, x, 0.45, -1).scale.y = 1.15); ball(0.35, 0x6e6a62, 5.4, 0.35, -0.2);
  const M = K.person(scene, { x: -0.7, z: 0.3, rot: Math.PI - 0.15, coat: 0xe6e4de, outfit: 'jeogori', skirt: 'chima', skirtC: 0x3a3a38, hair: 'kerchief', eyes: 'closed', brows: 'worried', mouth: 'line', seed: 1291 });
  const G = K.person(scene, { x: 1.2, z: 0.6, rot: Math.PI + 0.5, coat: 0x8a867e, outfit: 'apron', skirt: 'long', skirtC: 0x45443f, hair: 'braid', eyes: 'oval', brows: 'worried', mouth: 'small', scale: 0.85, seed: 1292 });
  const leaf = falling(12, 0x8a867e, 0.07);
  cam.position.set(0, 2.9, 7.8); cam.lookAt(0, 1.9, -0.8);
  return (t, ph) => { const s = Math.sin(ph);
    M.pose({ headPitch: 0.2 + 0.08 * s, armL: { fwd: 0.5, elbow: 1.5 }, armR: { fwd: 0.5, elbow: 1.5 } });
    G.pose({ headYaw: 0.5 + 0.2 * s, armL: { fwd: 0.4 + 0.3 * K.win(ph, 0.3, 0.7, 0.15), elbow: 0.8 } });
    cl.forEach((c, i) => { c.rotation.x = 0.18 * Math.sin(ph * 2 + i); }); leaf(ph / (Math.PI * 2)); };
}
