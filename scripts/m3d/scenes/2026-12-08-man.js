// 미후네 도시로(실제 인물 아님, 얼굴 세부 없음): 바람 부는 들판의 검객이 칼을 어깨에 메고 정면(rot π). 억새·흙먼지. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xeceae4, 30, 110], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'country', seed: 1301, near: false });
  K.ground(scene, { color: '#e2ded2', line: '#d6d2c6', tiles: 4, repeat: 4 });
  const grass = []; for (let i = 0; i < 60; i++) { const x = (i % 2 ? 1 : -1) * (1.4 + (i * 0.37) % 4), z = -5 + (i * 1.9) % 6; const m = K.cyl(0.01, 0.04, 1 + (i % 4) * 0.2, 0x8a867e, x, 0.55, z, scene, 4); grass.push(m); }
  [-4, 4].forEach(x => K.box(0.15, 2.6, 0.15, 0x55534e, x, 1.3, -6, scene)); K.box(8.4, 0.12, 0.12, 0x55534e, 0, 2.4, -6, scene);
  const flag = K.box(0.9, 1.6, 0.04, 0x6e6a62, -4, 3.3, -6, scene);
  const P = K.person(scene, { x: 0, z: 0.3, rot: Math.PI, coat: 0x45443f, outfit: 'jeogori', skirt: 'long', skirtC: 0x2e2e2c, hair: 'topknot', eyes: 'narrow', brows: 'stern', mouth: 'line', beard: 'mustache', seed: 1302 });
  const sw = new THREE.Group(); scene.add(sw); K.box(0.08, 2.4, 0.04, 0xfbfaf4, 0, 1.3, 0, sw); K.box(0.12, 0.7, 0.1, 0x1e1e1e, 0, -0.2, 0, sw); K.box(0.4, 0.08, 0.12, 0x1e1e1e, 0, 0.15, 0, sw);
  sw.position.set(-0.95, 3.15, 1.0); sw.rotation.z = -0.55;
  const dust = []; for (let i = 0; i < 30; i++) dust.push({ m: ball(0.06 + (i % 3) * 0.03, 0xe8e6de, 0, 0, 0), k: (i * 0.618) % 1, y: 0.2 + (i * 0.29) % 1.4, z: -3 + (i * 1.7) % 4 });
  cam.position.set(0.3, 2.6, 9.6); cam.lookAt(0, 2.2, 0);
  return (t, ph) => { const u = ph / (Math.PI * 2);
    P.pose({ headYaw: 0.3 * Math.sin(ph), armR: { fwd: 0.9, out: 0.15, elbow: 1.9 }, armL: { fwd: 0.2, out: 0.2, elbow: 0.6 } });
    grass.forEach((g, i) => { g.rotation.z = -0.2 + 0.12 * Math.sin(ph * 2 + i); }); flag.rotation.y = 0.5 * Math.sin(ph * 3);
    dust.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-7 + p * 14, o.y, o.z); }); };
}
