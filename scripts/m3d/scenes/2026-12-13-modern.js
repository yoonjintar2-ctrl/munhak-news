// 12/13 1분 현대문학 카버 「대성당」 대표: 늦은 밤 거실. 낮은 탁자 뒤 소파에 수염 난 로버트(왼쪽, 고개 기울여 듣기)와 셔츠 차림 남편(오른쪽, 잔)이 나란히 앉아(bob -0.95) 화면 오른쪽 텔레비전을 본다. 텔레비전에 첨탑 성당 그림(도형), 왼쪽 소파에 담요 덮고 잠든 아내. 스탠드 갓 흔들림·담배 연기. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeebe3, fog: [0xeae7df, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1371 });
  K.ground(scene, { color: '#d8d3c6', line: '#cec9bc', tiles: 6, repeat: 6 });
  // 소파(인물 뒤)
  K.box(4.6, 1.0, 1.2, 0x8a867e, 0, 0.5, -1.6, scene); K.box(4.6, 1.4, 0.4, 0x77736b, 0, 1.2, -2.2, scene); [-2.4, 2.4].forEach(x => K.box(0.4, 1.2, 1.4, 0x6e6a62, x, 0.6, -1.6, scene));
  // 낮은 탁자(인물 앞)·재떨이·잔
  K.box(3.4, 0.9, 1.0, 0x55534e, 0, 0.45, 0.4, scene); K.cyl(0.25, 0.25, 0.08, 0xd8d6ce, -0.6, 0.94, 0.4, scene, 14); K.cyl(0.1, 0.09, 0.3, 0xf2f0ea, 0.9, 1.05, 0.3, scene, 12);
  // 텔레비전(오른쪽 앞, 인물 쪽으로 돌림)
  const tv = new THREE.Group(); tv.position.set(4.4, 0, 1.2); tv.rotation.y = -1.0; scene.add(tv);
  K.box(1.6, 0.8, 1.0, 0x45443f, 0, 0.4, 0, tv); K.box(1.7, 1.3, 1.1, 0x2e2e2c, 0, 1.45, 0, tv);
  const tex = K.canvasTex(256, 192, (c, w, h) => { c.fillStyle = '#e8e6e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#55534e'; c.fillRect(70, 80, 116, 112); [[70, 80], [150, 80]].forEach(([x]) => { c.beginPath(); c.moveTo(x, 80); c.lineTo(x + 18, 10); c.lineTo(x + 36, 80); c.fill(); }); c.fillStyle = '#e8e6e0'; c.beginPath(); c.arc(128, 150, 22, Math.PI, 0); c.fillRect(106, 150, 44, 42); c.fill(); c.beginPath(); c.arc(128, 110, 12, 0, 7); c.fill(); });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), new THREE.MeshBasicMaterial({ map: tex })); scr.position.set(0, 1.45, 0.56); tv.add(scr);
  // 스탠드
  const lamp = new THREE.Group(); lamp.position.set(-3.4, 0, -2.4); scene.add(lamp); K.cyl(0.05, 0.05, 3.0, 0x2e2e2c, 0, 1.5, 0, lamp, 6); const shade = K.cyl(0.35, 0.55, 0.6, 0xf2f0ea, 0, 3.1, 0, lamp, 14);
  // 잠든 아내(왼쪽 작은 소파, 누운 듯: 몸통을 눕힘)
  K.box(2.2, 0.8, 1.2, 0x8a867e, -3.6, 0.4, 0.9, scene);
  const blanket = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 1.3, 4, 10), K.lam(0xd2cfc6)), 30); blanket.rotation.z = Math.PI / 2; blanket.position.set(-3.4, 1.15, 0.9); scene.add(blanket);
  const head = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), K.lam(0xdcd6ce)), 30); head.position.set(-4.5, 1.3, 0.9); scene.add(head); const hairW = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), K.lam(0x2e2e2c)), 30); hairW.scale.set(0.8, 1, 1.05); hairW.position.set(-4.68, 1.35, 0.9); scene.add(hairW);
  const R = K.person(scene, { x: -0.9, z: -1.3, rot: Math.PI - 0.15, coat: 0x45443f, outfit: 'coat', pants: 0x2e2e2c, hair: 'curly', beard: 'beard', eyes: 'closed', brows: 'up', mouth: 'smile', seed: 13711 });
  const H = K.person(scene, { x: 1.0, z: -1.3, rot: Math.PI - 0.9, coat: 0xd2cfc6, outfit: 'vest', sleeve: 0xe6e3da, pants: 0x55534e, hair: 'short', eyes: 'dot', brows: 'flat', mouth: 'line', seed: 13712 });
  const glass = K.cyl(0.08, 0.07, 0.22, 0xf2f0ea, 0, 0, 0); H.hold('R', glass, { at: [0, -0.1, 0] });
  const smoke = []; for (let i = 0; i < 5; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), K.lam(0xf6f4ee)), 10); scene.add(s); smoke.push([s, i / 5]); }
  cam.position.set(0.4, 3.0, 8.0); cam.lookAt(0, 1.6, -0.6);
  return (t, ph) => {
    R.pose({ bob: -0.95, headTilt: 0.25 + 0.08 * Math.sin(ph), headYaw: -0.3, armL: { fwd: 0.5, elbow: 1.2 }, armR: { fwd: 0.5, elbow: 1.2 } });
    H.pose({ bob: -0.95, headYaw: -0.2, armR: { fwd: 1.0 + 0.15 * Math.sin(ph), elbow: 1.3 }, armL: { fwd: 0.3, elbow: 0.8 } });
    blanket.scale.y = 1 + 0.03 * Math.sin(ph);
    lamp.rotation.z = 0.01 * Math.sin(ph); shade.rotation.y = ph;
    smoke.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(-0.6 + 0.1 * Math.sin(ph * 2 + i), 1.05 + f * 1.6, 0.4); s.scale.setScalar(0.5 + f); });
  };
}
