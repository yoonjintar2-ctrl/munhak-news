// 12/7 「연금술사」 장면1: 언덕 위 크리스털 가게. 산티아고(가운데, rot π-0.6 → 카메라·왼쪽 손님 쪽)가 찻잔 쟁반을 내밀고, 손님(왼쪽, rot -2.4)이 받으려 손을 뻗으며, 터번 쓴 늙은 주인(오른쪽 뒤, rot π+0.4)이 흐뭇하게 고개를 끄덕인다. 유리그릇 반짝임·찻김·차양 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0efe9, fog: [0xecebe5, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1279 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 6, repeat: 6 });
  // 가게 벽 + 선반 + 유리그릇
  K.box(9, 4.6, 0.3, 0xe0ded6, 0, 2.3, -3.5, scene);
  const shine = [];
  [0.9, 1.9, 2.9].forEach(y => { K.box(7, 0.1, 0.8, 0x6e6a62, 0, y, -3.0, scene); for (let i = 0; i < 9; i++) { const g = K.inked(new THREE.Mesh(i % 2 ? new THREE.CylinderGeometry(0.15, 0.1, 0.4, 10) : new THREE.SphereGeometry(0.2, 10, 8), K.lam(0xf6f5f0, { transparent: true, opacity: 0.85 })), 40); g.position.set(-3.2 + i * 0.8, y + 0.25, -3.0); scene.add(g); shine.push(g); } });
  // 진열장(밖) + 차양
  K.box(2, 1, 0.9, 0x8a867e, -3.6, 0.5, -0.6, scene); for (let i = 0; i < 4; i++) { const g = K.cyl(0.12, 0.09, 0.35, 0xf6f5f0, -4.2 + i * 0.4, 1.18, -0.6, scene, 10); shine.push(g); }
  const awning = K.box(9, 0.08, 1.8, 0x55534e, 0, 4.4, -2.4, scene);
  // 탁자 + 주전자
  K.box(1.4, 1, 0.8, 0x6e6a62, 2.6, 0.5, -1.0, scene); K.cyl(0.22, 0.28, 0.45, 0x45443f, 2.4, 1.22, -1.0, scene, 12);
  // 산티아고 + 쟁반
  const P = K.person(scene, { x: 0.2, z: 0.4, rot: Math.PI - 0.7, coat: 0x55534e, outfit: 'vest', sleeve: 0xeeece4, hair: 'curly', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12085 });
  const tray = new THREE.Group(); K.cyl(0.4, 0.4, 0.04, 0x8a867e, 0, 0, 0, tray, 16); [-0.18, 0.18].forEach(x => K.cyl(0.08, 0.06, 0.16, 0xfbfaf6, x, 0.1, 0, tray, 10)); P.hold('R', tray, { at: [0, -0.15, -0.25] });
  // 손님
  const C = K.person(scene, { x: -1.9, z: 0.9, rot: -2.3, coat: 0xa8a69e, outfit: 'longcoat', hair: 'kerchief', eyes: 'oval', brows: 'flat', mouth: 'smile', beard: 'beard', seed: 12086 });
  // 주인
  const O = K.person(scene, { x: 2.0, z: -1.9, rot: Math.PI + 0.5, coat: 0xd8d6ce, outfit: 'durumagi', hair: 'kerchief', eyes: 'closed', brows: 'up', mouth: 'smile', beard: 'beard', seed: 12087 });
  const steam = []; for (let i = 0; i < 4; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.lam(0xf6f5f1)), 60); scene.add(m); steam.push({ m, k: i / 4 }); }
  cam.position.set(0, 3, 8.2); cam.lookAt(0, 1.8, -1.2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), give = K.win(ph, 0.2, 0.75, 0.12);
    P.pose({ headYaw: -0.3, armR: { fwd: 0.9 + 0.3 * give, elbow: 0.6 }, armL: { fwd: 0.3, elbow: 0.8 } });
    C.pose({ headYaw: 0.1, armR: { fwd: 0.3 + 0.7 * give, elbow: 0.4 }, armL: { fwd: 0.2, elbow: 0.5 } });
    O.pose({ headPitch: 0.15 * Math.max(0, Math.sin(ph * 2)), armL: { fwd: 0.6, elbow: 1.6 }, armR: { fwd: 0.6, elbow: 1.6 } });
    shine.forEach((g, i) => { g.scale.setScalar(1 + 0.08 * Math.max(0, Math.sin(ph * 3 + i))); });
    awning.rotation.x = 0.04 * Math.sin(ph * 2);
    const hp = new THREE.Vector3(); P.hands.R.getWorldPosition(hp);
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(hp.x + 0.1 * Math.sin(ph * 2 + o.k * 6), hp.y + 0.3 + p * 0.8, hp.z - 0.2); o.m.scale.setScalar(0.6 + p); });
  };
}
