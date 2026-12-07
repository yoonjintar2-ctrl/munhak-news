// 도련님의 튀김 메밀국수 네 그릇. 새우튀김, 젓가락, 뒤에 칠판과 포렴. 김 오름·포렴 흔들림
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 28, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ball = (r, c, x, y, z, p = scene) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.position.set(x, y, z); p.add(m); return m; };
  const dead = (x, z, s) => { K.cyl(0.1 * s, 0.22 * s, 3 * s, 0x45443f, x, 1.5 * s, z, scene, 7); [[-0.5, 2.4, 0.9], [0.5, 2.7, -0.8], [-0.25, 3.1, 0.4]].forEach(([dx, y, r]) => { K.cyl(0.04 * s, 0.07 * s, 1.3 * s, 0x45443f, x + dx * s, y * s, z, scene, 5).rotation.z = r; }); };
  const falling = (n, c, r) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(r, c, 0, 0, 0), x: -8 + (i * 6.18) % 16, k: (i * 0.618) % 1, z: -4 + (i * 2.7) % 7 }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.2 * Math.sin(p * 12), 7 - p * 7, o.z); }); };
  const steam = (x, y, z, n = 5) => { const a = []; for (let i = 0; i < n; i++) a.push({ m: ball(0.08, 0xf8f7f3, x, y, z), k: i / n }); return u => a.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(x + 0.12 * Math.sin(p * 9), y + p * 1.1, z); o.m.scale.setScalar(0.5 + p); }); };

  K.backdrop(scene, { kind: 'room', seed: 1303 });
  K.ground(scene, { color: '#dedacd', line: '#d2cec1', tiles: 6, repeat: 6 });
  K.box(3, 1.9, 0.12, 0x2e2e2c, -2.4, 3, -3.5, scene);
  const cur = [0.8, 1.9, 3.0].map(x => K.box(1, 1.4, 0.05, 0x55534e, x, 3.5, -3.4, scene));
  K.box(6.4, 0.25, 3, 0x8a867e, 0, 0.9, 0, scene); [-2.9, 2.9].forEach(x => K.box(0.2, 0.9, 2.6, 0x45443f, x, 0.45, 0, scene));
  const st = [];
  [[-1.9, 0.3], [-0.35, -0.45], [0.5, 0.6], [1.95, -0.2]].forEach(([x, z]) => {
    K.cyl(0.68, 0.42, 0.55, 0x3a3a38, x, 1.3, z, scene, 24); K.cyl(0.6, 0.6, 0.02, 0xb0aea6, x, 1.58, z, scene, 24);
    for (let i = 0; i < 5; i++) { const n = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.1 + i * 0.07, 0.018, 4, 24, 5), K.lam(0x6e6a62)), 60); n.rotation.set(Math.PI / 2, 0, i); n.position.set(x, 1.61, z); scene.add(n); }
    const sh = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.5, 5, 10), K.lam(0xf2eee0)), 30); sh.rotation.set(0, 0.5, Math.PI / 2); sh.position.set(x, 1.74, z); scene.add(sh);
    const tail = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.24, 4), K.lam(0x55534e)), 30); tail.rotation.set(0, 0.5, Math.PI / 2); tail.position.set(x + 0.42, 1.74, z - 0.23); scene.add(tail);
    st.push(steam(x - 0.2, 1.8, z)); });
  [1.2, 1.34].forEach(z => K.box(1.6, 0.04, 0.05, 0x2e2e2c, -0.6, 1.06, z, scene)); K.cyl(0.2, 0.17, 0.42, 0xfbfaf4, 2.6, 1.23, 0.9, scene, 14);
  cam.position.set(0, 4, 5.4); cam.lookAt(0, 1.5, -0.4);
  return (t, ph) => { st.forEach(f => f(ph / (Math.PI * 2))); cur.forEach((c, i) => { c.rotation.x = 0.14 * Math.sin(ph + i); }); };
}
