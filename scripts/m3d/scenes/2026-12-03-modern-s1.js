// 12/3 「네 인생의 이야기」 장면①(after 1): 둥근 거울 화면 앞 탁자. 카디건+주름치마 루이즈(단발, 왼쪽)와 안경·턱수염 물리학자 게리(목폴라, 오른쪽)가 나란히 앉아(카메라 쪽, rot π±0.3) 종이에 고리 문자를 따라 그리다 서로를 돌아본다. 화면 속 고리 문자가 천천히 돌고 갈래가 자람, 탁상 스탠드·커피 김. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c8', line: '#ccc8be', tiles: 8, repeat: 4 });
  K.box(30, 10, 0.3, K.flat(0xf0eee8), 0, 5, -8, scene);
  const scr = new THREE.Mesh(new THREE.CircleGeometry(3.2, 48), K.flat(0xd8d6d2)); scr.position.set(0, 5.2, -7.6); scene.add(scr);
  const rim = K.inked(new THREE.Mesh(new THREE.TorusGeometry(3.3, 0.16, 8, 48), K.lam(0x2a2a28)), 40); rim.position.set(0, 5.2, -7.55); scene.add(rim);
  const sym = new THREE.Group(); sym.position.set(0, 5.2, -7.5); scene.add(sym);
  sym.add(new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.1, 6, 40, Math.PI * 1.8), K.flat(0x1e1e1e)));
  const br = []; [0.3, 1.5, 2.9, 4.2, 5.4].forEach((a, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.1, 0.02), K.flat(0x1e1e1e)); b.position.set(Math.cos(a) * 1.65, Math.sin(a) * 1.65, 0); b.rotation.z = a; sym.add(b); br.push(b); });
  // 탁자 + 종이 + 머그 + 스탠드
  K.box(5.2, 0.15, 1.6, 0x55534e, 0, 2.3, -0.6, scene); [[-2.4, -1.3], [2.4, -1.3], [-2.4, 0.1], [2.4, 0.1]].forEach(([x, z]) => K.box(0.12, 2.3, 0.12, 0x2a2a28, x, 1.15, z, scene));
  [-1.1, 1.1].forEach(x => { K.box(1.0, 0.03, 0.7, 0xfbfaf6, x, 2.4, -0.6, scene); const c = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 4, 18), K.flat(0x1e1e1e)); c.rotation.x = -Math.PI / 2; c.position.set(x, 2.43, -0.6); scene.add(c); });
  K.cyl(0.16, 0.14, 0.32, 0xf2f0ea, 0.2, 2.53, -1.0, scene, 12); const steam = []; for (let i = 0; i < 4; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(p); steam.push({ p, k: i / 4 }); }
  K.cyl(0.25, 0.3, 0.08, 0x2a2a28, 2.1, 2.42, -1.1, scene, 10); const arm = K.cyl(0.04, 0.04, 1.2, 0x2a2a28, 2.1, 3.0, -1.1, scene, 5); const shade = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.4, 12, 1, true), K.lam(0x45443f, { side: THREE.DoubleSide })), 30); shade.position.set(1.9, 3.6, -0.9); shade.rotation.z = 0.6; scene.add(shade);
  // 의자 두 개(사람 뒤)
  [-1.1, 1.1].forEach(x => { K.box(1.0, 0.1, 1.0, 0x6e6c66, x, 1.5, -2.2, scene); K.box(1.0, 1.6, 0.1, 0x6e6c66, x, 2.3, -2.75, scene); });
  const Lu = K.person(scene, { x: -1.1, z: -2.2, rot: Math.PI + 0.2, coat: 0x8a8782, outfit: 'coat', skirt: 'pleat', skirtC: 0x45443f, hair: 'bob', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12035, scale: 0.95 });
  const G = K.person(scene, { x: 1.1, z: -2.2, rot: Math.PI - 0.2, coat: 0x45443f, outfit: 'sweater', hair: 'curly', glasses: true, beard: 'beard', eyes: 'oval', brows: 'up', mouth: 'open', seed: 12036 });
  cam.position.set(0.2, 4.6, 5.6); cam.lookAt(0, 3.5, -2.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), turn = K.win(ph, 0.45, 0.9, 0.1);
    Lu.pose({ bob: -0.75, lean: 0.25 * (1 - turn), headPitch: 0.45 * (1 - turn), headYaw: -0.7 * turn, armR: { fwd: 1.0, elbow: 0.8, out: 0.05 }, armL: { fwd: 0.9, elbow: 1.0 } });
    G.pose({ bob: -0.75, lean: 0.25 * (1 - turn), headPitch: 0.45 * (1 - turn), headYaw: 0.7 * turn, armL: { fwd: 1.0, elbow: 0.8 + 0.2 * s, out: 0.05 }, armR: { fwd: 0.9, elbow: 1.0 } });
    sym.rotation.z = -0.3 * ph; br.forEach((b, i) => { b.scale.x = 0.6 + 0.5 * (0.5 + 0.5 * Math.sin(ph + i * 1.3)); });
    steam.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(0.2 + 0.1 * Math.sin(p * 8), 2.75 + p * 0.9, -1.0); o.p.material.opacity = 0.8 * (1 - p); });
  };
}
