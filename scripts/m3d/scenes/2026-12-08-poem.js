// 시: 달밤 누각. 황진이(저고리·치마, 오른쪽 보고 rot -π/2-0.4)가 술잔을 건네고 선비(갓, rot π/2+0.4)가 받는다. 거문고·들국화·잎 지는 오동. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xd8d8d6, fog: [0xd4d4d2, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'country', seed: 1281 });
  K.ground(scene, { color: '#dad8d0', line: '#cecbc2', tiles: 6, repeat: 6 });
  ball(1.1, 0xfbfaf4, -7.4, 6.4, -9);
  K.box(8, 0.3, 4.5, 0x8a867e, 0, 0.15, 0, scene);
  [-3.8, 3.8].forEach(x => K.cyl(0.18, 0.18, 4.6, 0x45443f, x, 2.4, -2, scene, 10));
  K.box(9.4, 0.45, 1.6, 0x55534e, 0, 4.8, -2, scene); K.box(8.4, 0.4, 1.2, 0x6e6a62, 0, 5.25, -2, scene);
  for (let i = 0; i < 9; i++) K.box(0.1, 0.8, 0.1, 0x55534e, -3.6 + i * 0.9, 0.7, -2, scene); K.box(7.6, 0.1, 0.1, 0x55534e, 0, 1.15, -2, scene);
  dead(-5.8, -3, 1.4); for (let i = 0; i < 14; i++) ball(0.14, 0x9a968c, 4.4 + (i % 5) * 0.35, 0.3 + (i % 3) * 0.18, 0.6 + (i % 4) * 0.3).scale.y = 0.5;
  const A = K.person(scene, { x: -1.4, z: 0, rot: -Math.PI / 2 - 0.5, coat: 0xe2e0d8, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'small', scale: 0.95, seed: 1282 });
  const B = K.person(scene, { x: 1.4, z: 0, rot: Math.PI / 2 + 0.5, coat: 0x55534e, outfit: 'durumagi', hair: 'gat', eyes: 'oval', brows: 'worried', mouth: 'line', beard: 'goatee', seed: 1283 });
  K.box(1.9, 0.22, 0.55, 0x2e2e2c, -0.2, 0.55, 1.5, scene); for (let i = 0; i < 6; i++) K.box(1.8, 0.02, 0.02, 0xe8e6de, -0.2, 0.68, 1.32 + i * 0.07, scene);
  K.cyl(0.12, 0.2, 0.5, 0xeeece4, 1.6, 0.55, 1.4, scene, 12);
  const cup = K.cyl(0.13, 0.08, 0.14, 0xf8f7f3, 0, 0, 0, scene, 12); A.hold('R', cup, { at: [0, -0.1, 0] });
  const leaf = falling(14, 0x6e6a62, 0.07);
  cam.position.set(0, 3.1, 8.6); cam.lookAt(0, 2.3, -0.5);
  return (t, ph) => { const g = K.win(ph, 0.2, 0.75, 0.15);
    A.pose({ headPitch: 0.15, headTilt: 0.12, armR: { fwd: 0.6 + 0.6 * g, elbow: 0.6 }, armL: { fwd: 0.4, elbow: 1.2 } });
    B.pose({ headPitch: 0.1 + 0.08 * g, armL: { fwd: 0.3 + 0.7 * g, elbow: 0.6 }, armR: { fwd: 0.1, elbow: 0.2 } });
    leaf(ph / (Math.PI * 2)); };
}
