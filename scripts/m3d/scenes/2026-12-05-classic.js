// 12/5 1분 고전 「운영전」 대표: 무너진 수성궁 터. 바위 곁에 앉은 갓 쓴 선비 유영(술병 곁)이 놀라 돌아보고, 그 앞에 한복의 운영과 두루마기의 김 진사가 나란히 서 있다. 버들가지·풀·꽃잎 움직임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1207 });
  K.ground(scene, { color: '#dad6ca', line: '#cec9bd', tiles: 6, repeat: 6 });
  const wall = (x, z, w, h, r) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g); K.box(w, h, 0.6, 0xb8b4aa, 0, h / 2, 0, g); K.box(w + 0.3, 0.25, 1.0, 0x45443f, 0, h + 0.1, 0, g); };
  wall(-5.5, -6, 4, 2.2, 0.1); wall(-1.2, -7.2, 2.2, 1.3, 0); wall(4.5, -6.5, 3.2, 1.8, -0.15);
  for (let i = 0; i < 9; i++) { const t = K.box(0.5, 0.08, 0.35, 0x55534e, -3 + (i * 1.37) % 6.5, 0.05, -4 + (i * 0.71) % 2.4, scene); t.rotation.y = i * 0.9; }
  [[2.6, -3.6], [4.4, -3.4], [3.5, -5.0]].forEach(([x, z]) => K.cyl(0.45, 0.55, 0.35, 0x8a867e, x, 0.17, z, scene, 10));
  const rock = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(1.1, 0), K.lam(0x9a968c)), 30); rock.scale.set(1.3, 0.8, 1); rock.position.set(-3.0, 0.6, -1.6); scene.add(rock);
  const bottle = K.inked(new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [0.2, 0], [0.26, 0.2], [0.2, 0.42], [0.07, 0.55], [0.08, 0.7], [0, 0.7]].map(([r, h]) => new THREE.Vector2(r, h)), 14), K.lam(0x6e6a62)), 30); bottle.position.set(-1.3, 0, -0.6); scene.add(bottle);
  K.cyl(0.25, 0.35, 4, 0x45443f, 5.6, 2, -2.6, scene, 8);
  const strands = []; for (let i = 0; i < 11; i++) { const g = new THREE.Group(); g.position.set(4.6 + (i % 6) * 0.4, 4.1, -3.2 + Math.floor(i / 6) * 1.1); scene.add(g); K.line([[0, 0, 0], [0.1, -1.2, 0], [0.05, -2.4, 0]], g); strands.push(g); }
  const seat = (P, s, hip, c) => { const sh = hip / s; [-0.22, 0.22].forEach(x => { K.box(0.38, 0.38, 1.0, c, x, 1.8, -0.45, P.root); K.box(0.36, sh, 0.36, c, x, 1.8 - sh / 2, -0.95, P.root); }); return hip - 1.8 * s; };
  const Y = K.person(scene, { x: -2.2, z: -0.5, rot: -Math.PI / 2 - 0.3, coat: 0xd6d2c8, pants: 0x8a867e, outfit: 'durumagi', hair: 'gat', beard: 'beard', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12071 });
  const yb = seat(Y, 1, 0.7, 0x8a867e);
  const U = K.person(scene, { x: 1.0, z: -1.4, rot: Math.PI / 2 + 0.55, coat: 0x45443f, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a62, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 12072 });
  const Kj = K.person(scene, { x: 2.3, z: -2.0, rot: Math.PI / 2 + 0.45, coat: 0x9a968c, pants: 0x55534e, outfit: 'durumagi', hair: 'topknot', eyes: 'oval', brows: 'flat', mouth: 'line', seed: 12073 });
  const petals = []; for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.08, 6), K.flat(0xf6f4ee)); scene.add(p); petals.push({ p, k: i / 12, x: -2 + (i * 1.9) % 8, z: -3 + (i % 3) }); }
  const grass = []; for (let i = 0; i < 10; i++) { const g = new THREE.Group(); g.position.set(-4.6 + i * 1.05, 0, 1.0 + (i % 3) * 0.35); scene.add(g); K.line([[0, 0, 0], [0.12, 0.8, 0]], g); K.line([[0, 0, 0], [-0.2, 0.6, 0]], g); grass.push(g); }
  cam.position.set(0, 3.0, 7.6); cam.lookAt(0, 1.8, -1.4);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph), w = K.win(ph, 0.15, 0.6, 0.12);
    Y.pose({ bob: yb, lean: -0.15 - 0.1 * w, headPitch: 0.15, headYaw: -0.3, armR: { fwd: 0.6 + 0.6 * w, elbow: 0.6 }, armL: { fwd: 0.5, elbow: 0.9 } });
    U.pose({ headPitch: -0.15 + 0.05 * s, headTilt: 0.08, armL: { fwd: 0.6, elbow: 1.4 }, armR: { fwd: 0.6, elbow: 1.4 } });
    Kj.pose({ headYaw: 0.35 + 0.1 * s, armL: { fwd: 0.3, elbow: 0.4 }, armR: { fwd: 0.6 + 0.15 * s, elbow: 0.5 } });
    strands.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph + i * 0.5); g.rotation.x = 0.06 * Math.cos(ph + i); });
    petals.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(o.x - p * 2.5, 4.8 - p * 4.8, o.z); o.p.rotation.set(p * 8, p * 5, 0); });
    grass.forEach((g, i) => { g.rotation.z = 0.2 * Math.sin(ph + i * 0.7); });
  };
}
