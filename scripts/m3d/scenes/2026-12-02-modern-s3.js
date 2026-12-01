// 12/2 「곰이 산을 넘어오다」 장면③(after 5): 작은 주택 부엌. 단발·앞치마의 매리언이 팔짱 끼고 서서 고개를 젓고(rot π/2+0.5), 맞은편 외투 차림 그랜트가 모자를 두 손에 쥐고 부탁한다(rot -π/2-0.5). 주전자 김·벽시계 추·창밖 눈. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c8', line: '#cbc7bd', tiles: 10, repeat: 4 });
  K.box(30, 9, 0.3, K.flat(0xf2f0ea), 0, 4.5, -5, scene);
  // 조리대·찬장·가스레인지·주전자
  K.box(7, 2.0, 1.2, 0x8a8782, -2.5, 1.0, -4.2, scene); K.box(7.2, 0.12, 1.3, 0xd8d4cc, -2.5, 2.06, -4.2, scene);
  for (let i = 0; i < 3; i++) K.box(2.0, 1.4, 0.8, 0xb0aca4, -4.8 + i * 2.3, 5.4, -4.5, scene);
  K.box(1.6, 0.1, 1.0, 0x2a2a28, 0.2, 2.15, -4.2, scene);
  K.cyl(0.4, 0.5, 0.6, 0x55534e, 0.2, 2.5, -4.2, scene, 14); const sp = K.cyl(0.05, 0.08, 0.5, 0x45443f, 0.6, 2.7, -4.2, scene, 6); sp.rotation.z = -0.9;
  const steam = []; for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(s); steam.push({ s, k: i / 5 }); }
  // 창 + 눈
  const nt = K.canvasTex(64, 48, (c, w, h) => { c.fillStyle = '#b4b2ac'; c.fillRect(0, 0, w, h); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), new THREE.MeshBasicMaterial({ map: nt })); win.position.set(-3.4, 3.7, -4.82); scene.add(win); K.box(0.08, 1.8, 0.12, 0x55534e, -3.4, 3.7, -4.78, scene);
  const flakes = []; for (let i = 0; i < 10; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); flakes.push({ f, x: -4.5 + (i * 0.23) % 2.2, k: (i * 0.19) % 1 }); }
  // 벽시계(추)
  K.box(0.8, 1.8, 0.25, 0x45443f, 3.6, 4.6, -4.8, scene); K.cyl(0.3, 0.3, 0.06, 0xfbfaf6, 3.6, 5.1, -4.62, scene, 16).rotation.x = Math.PI / 2;
  const pend = new THREE.Group(); pend.position.set(3.6, 4.6, -4.6); scene.add(pend); K.box(0.04, 0.6, 0.04, 0x2a2a28, 0, -0.3, 0, pend); K.cyl(0.1, 0.1, 0.04, 0xb0aca4, 0, -0.65, 0, pend, 10).rotation.x = Math.PI / 2;
  // 식탁 + 서류 봉투
  K.box(2.4, 0.12, 1.4, 0x6e6c66, 1.6, 1.8, -2.4, scene); [[-1, -0.6], [1, -0.6], [-1, 0.6], [1, 0.6]].forEach(([x, z]) => K.box(0.1, 1.8, 0.1, 0x2a2a28, 1.6 + x, 0.9, -2.4 + z, scene)); K.box(0.7, 0.02, 0.5, 0xfbfaf6, 1.4, 1.87, -2.3, scene);
  const M = K.person(scene, { x: -1.4, z: -1.6, rot: Math.PI / 2 + 0.6, coat: 0x6e6c66, outfit: 'apron', skirt: 'a', skirtC: 0x3a3936, hair: 'bob', eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 12051, scale: 0.93 });
  const G = K.person(scene, { x: 1.6, z: -0.6, rot: -Math.PI / 2 - 0.6, coat: 0x2a2a28, outfit: 'longcoat', hair: 'short', hairC: 0x55534e, eyes: 'oval', brows: 'worried', mouth: 'open', seed: 12052 });
  const hat = new THREE.Group(); K.cyl(0.42, 0.42, 0.04, 0x1e1e1e, 0, 0, 0, hat, 16); K.cyl(0.26, 0.28, 0.3, 0x1e1e1e, 0, 0.17, 0, hat, 14); G.hold('R', hat, { at: [0.1, -0.15, 0.15], rot: [1.4, 0, 0] });
  cam.position.set(0.2, 3.8, 8.0); cam.lookAt(0, 2.4, -1.8);
  return (t, ph) => {
    const s = Math.sin(ph * 2), u = ph / (Math.PI * 2);
    M.pose({ headYaw: 0.25 * Math.sin(ph * 4), headPitch: -0.05, armL: { fwd: 1.2, elbow: 2.0, out: -0.35 }, armR: { fwd: 1.1, elbow: 2.0, out: -0.35 } });
    G.pose({ lean: 0.1, headPitch: 0.05, armR: { fwd: 1.0 + 0.1 * s, elbow: 1.0, out: -0.2 }, armL: { fwd: 1.0 + 0.1 * s, elbow: 1.0, out: -0.2 } });
    pend.rotation.z = 0.3 * Math.sin(ph * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(0.95 + 0.4 * p + 0.08 * Math.sin(p * 8), 3.0 + p * 1.5, -4.2); o.s.scale.setScalar(0.6 + p * 1.6); o.s.material.opacity = 0.7 * (1 - p); });
    flakes.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(o.x + 0.06 * Math.sin(p * 9), 4.5 - p * 1.7, -4.78); });
  };
}
