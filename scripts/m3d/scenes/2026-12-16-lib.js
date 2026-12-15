// 12/16 장면들이 함께 쓰는 소품(초가·돌다리·개울·나무·등잔·선반)
export const grp = (K, p, x, y, z, ry = 0) => { const g = new K.THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; p.add(g); return g; };
export const ball = (K, p, r, c, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = K.inked(new K.THREE.Mesh(new K.THREE.SphereGeometry(r, 14, 10), K.lam(c)), 60); m.scale.set(sx, sy, sz); m.position.set(x, y, z); p.add(m); return m; };
export function thatch(K, p, x, z, s = 1, ry = 0, win = 0xfbfaf4, roof = 0xbdb8a8) { // 초가집
  const g = grp(K, p, x, 0, z, ry); g.scale.setScalar(s);
  K.box(6, 2.4, 3, 0xe2ded2, 0, 1.2, 0, g); ball(K, g, 1, roof, 0, 2.4, 0, 3.8, 1.35, 2.3);
  [-2.9, -0.9, 0.9, 2.9].forEach(a => K.box(0.14, 2.4, 0.14, 0x55534e, a, 1.2, 1.55, g));
  K.box(1.3, 1.6, 0.06, win, 0, 1.15, 1.54, g); [-0.4, 0, 0.4].forEach(a => K.box(0.04, 1.6, 0.04, 0x55534e, a, 1.15, 1.58, g)); [0.8, 1.5].forEach(a => K.box(1.3, 0.04, 0.04, 0x55534e, 0, a, 1.58, g));
  K.box(0.9, 0.9, 0.06, win, -1.9, 1.4, 1.54, g); K.box(0.04, 0.9, 0.04, 0x55534e, -1.9, 1.4, 1.58, g);
  K.box(6, 0.3, 0.9, 0x8a867e, 0, 0.15, 2.0, g); return g; }
export function bare(K, p, x, z, s = 1) { const g = grp(K, p, x, 0, z); g.scale.setScalar(s); K.cyl(0.14, 0.26, 3.6, 0x55534e, 0, 1.8, 0, g, 7);
  [[0.5, 3.3, -0.7], [-0.5, 3.0, 0.7], [0.15, 4.0, -0.2], [-0.35, 3.8, 0.4], [0.7, 2.6, -1]].forEach(([a, b, r]) => { const m = K.cyl(0.03, 0.08, 1.5, 0x55534e, a, b, 0, g, 5); m.rotation.z = r; }); return g; }
export function stream(K, p, z, w) { // 가로로 흐르는 개울(+x)
  const m = new K.THREE.Mesh(new K.THREE.PlaneGeometry(60, w), K.lam(0xc9d0d0)); m.rotation.x = -Math.PI / 2; m.position.set(0, 0.03, z); p.add(m);
  const rip = []; for (let i = 0; i < 14; i++) { const r = K.box(0.9, 0.01, 0.04, 0xf8f8f4, 0, 0.06, z - w / 2 + 0.3 + (i * 0.618 % 1) * (w - 0.6), p); rip.push([r, (i * 0.37) % 1]); }
  return u => rip.forEach(([r, k]) => { r.position.x = -9 + 18 * ((u + k) % 1); }); }
export function snowfall(K, p, n, B) { const a = []; for (let i = 0; i < n; i++) { const s = new K.THREE.Mesh(new K.THREE.SphereGeometry(0.04 + (i % 3) * 0.014, 5, 4), K.flat(0xffffff)); p.add(s); a.push([s, (i * 0.618) % 1, B[0] + ((i * 0.7543) % 1) * (B[1] - B[0]), B[2] + ((i * 0.4142) % 1) * (B[3] - B[2])]); }
  return (u, wind = 1.2) => a.forEach(([s, k, x, z]) => { const q = (u + k) % 1; s.position.set(x + wind * q, 7 - q * 7, z); }); }
export function steam(K, p, x, y, z, r = 0.09, n = 6) { const a = []; for (let i = 0; i < n; i++) { const m = new K.THREE.Mesh(new K.THREE.SphereGeometry(r, 8, 6), K.lam(0xffffff, { transparent: true, opacity: 0.45 })); p.add(m); a.push([m, i / n]); }
  return u => a.forEach(([m, k]) => { const q = (u + k) % 1; m.position.set(x + 0.12 * Math.sin(q * 7 + k * 9), y + q * r * 13, z); m.scale.setScalar(0.5 + q * 1.4); m.material.opacity = 0.5 * Math.sin(q * Math.PI); }); }
export function bike(K, p) { // 앞 = +x
  const ws = [-0.95, 0.95].map(x => { const w = new K.THREE.Group(); w.position.set(x, 0.65, 0); p.add(w); w.add(new K.THREE.Mesh(new K.THREE.TorusGeometry(0.62, 0.05, 6, 28), K.lam(0x1e1e1e))); for (let i = 0; i < 4; i++) { const s = K.box(1.2, 0.02, 0.02, 0x55534e, 0, 0, 0, w); s.rotation.z = i * Math.PI / 4; } return w; });
  const tube = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); const m = K.cyl(0.045, 0.045, d, 0x2e2e2c, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, p, 6); m.rotation.z = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 2; };
  tube([-0.95, 0.65], [-0.3, 1.45]); tube([-0.3, 1.45], [0.05, 0.65]); tube([-0.95, 0.65], [0.05, 0.65]); tube([0.05, 0.65], [0.72, 1.5]); tube([-0.3, 1.4], [0.7, 1.45]); tube([0.95, 0.65], [0.68, 1.95]);
  K.box(0.45, 0.1, 0.25, 0x1e1e1e, -0.32, 1.55, 0, p); K.box(0.06, 0.06, 0.9, 0x1e1e1e, 0.66, 1.98, 0, p); K.box(0.8, 0.05, 0.35, 0x45443f, -1.05, 1.4, 0, p); return ws; }
export const bright = (K, a = 0.55) => K.scene.add(new K.THREE.AmbientLight(0xffffff, a)); // 종이처럼 밝게
export function whiten(K, P, c = 0xfbfaf5) { // 흰 저고리·가운: K.person 이 대비 때문에 진하게 바꾼 윗옷을 다시 희게(윤곽선으로 구분)
  const n = new Map(); P.torso.traverse(o => { if (o.isMesh && o.material.color && !P.headG.getObjectById(o.id)) { const h = o.material.color.getHex(); n.set(h, (n.get(h) || 0) + (o.geometry.type === 'CapsuleGeometry' ? 1 : 0)); } });
  const top = [...n].sort((a, b) => b[1] - a[1])[0][0]; P.torso.traverse(o => { if (o.isMesh && o.material.color && o.material.color.getHex() === top && !P.headG.getObjectById(o.id)) { o.material = o.material.clone(); o.material.color.set(c); } }); }
