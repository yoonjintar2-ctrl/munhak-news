// 12/4 오늘의 소설 구절 브론테 『제인 에어』 마지막 장: 1840년대 영국 저택 거실. 안락의자에 앉은 눈 감은 검은 곱슬머리 사내(rot π-0.35, 카메라 쪽)의 손을 작은 체구의 여인(rot -(π/2)-0.45 → +x, 사내 쪽)이 곁에 서서 맞잡는다. 벽난로 불꽃 일렁임·촛불 흔들림·창에 빗줄기 흐름. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdedbd4, fog: [0xdad7d0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d8d4cc', line: '#ccc8c0', tiles: 6, repeat: 4 });
  K.backdrop(scene, { kind: 'room', seed: 1204, cx: 0 });
  // 밝은 벽지·마루(조명 없이 밝게)
  const wp = new THREE.Mesh(new THREE.PlaneGeometry(40, 14), K.flat(0xebe8e1)); wp.position.set(0, 7, -6.79); scene.add(wp);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), K.flat(0xe2ded6)); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.01; scene.add(fl);
  for (let i = 0; i < 7; i++) K.line([[-20, 0.015, -6 + i * 2.2], [20, 0.015, -6 + i * 2.2]], scene);
  // 창(오른쪽 위, backdrop 창 x=6) — 비 오는 바깥 회색 + 빗줄기
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(4.9, 3.5), K.flat(0xb4b2ac)); outside.position.set(6, 5, -6.68); scene.add(outside);
  const rain = []; for (let i = 0; i < 16; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(0.025, 0.55), K.flat(0x55534e)); scene.add(r); rain.push({ r, x: 3.8 + (i * 0.29) % 4.5, k: (i * 0.37) % 1 }); }
  // 커튼
  [3.0, 9.0].forEach(x => { const c = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 5.2, 10, 1, true, 0, Math.PI), K.lam(0x6e6c66, { side: THREE.DoubleSide })), 40); c.position.set(x, 4.6, -6.5); scene.add(c); });
  // 벽난로(왼쪽)
  K.box(3.6, 3.2, 0.9, 0xb4b0a8, -4.6, 1.6, -6.3, scene); K.box(4.2, 0.22, 1.1, 0x55534e, -4.6, 3.3, -6.2, scene);
  K.box(2.0, 1.7, 0.2, 0x1c1c1c, -4.6, 0.95, -5.82, scene); K.box(2.4, 0.15, 0.6, 0x45443f, -4.6, 0.08, -5.5, scene);
  [[-5.1, 0], [-4.6, 0.2], [-4.1, 0]].forEach(([x, dz]) => { const lg = K.cyl(0.12, 0.12, 0.9, 0x55534e, x, 0.3, -5.85 + dz, scene, 6); lg.rotation.z = Math.PI / 2; lg.rotation.y = 0.5; });
  const fire = []; [[-5.0, 0.55, 0.9], [-4.6, 0.7, 1.2], [-4.2, 0.55, 0.85]].forEach(([x, h, s], i) => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.22 * s, h, 8), K.flat(0xf6f4ee)); f.position.set(x, 0.45 + h / 2, -5.7); scene.add(f); fire.push({ f, h, k: i }); });
  // 촛대(벽난로 위 둘 + 곁탁자 하나)
  const flames = [];
  const candle = (x, y, z) => { K.cyl(0.14, 0.18, 0.12, 0x45443f, x, y + 0.06, z, scene, 10); K.cyl(0.07, 0.07, 0.6, 0xf2f0ea, x, y + 0.42, z, scene, 8); const f = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.2, 8), K.flat(0xffffff)); f.position.set(x, y + 0.84, z); scene.add(f); const d = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 4), K.flat(0x55534e)); d.position.set(x, y + 0.78, z); scene.add(d); flames.push(f); };
  candle(-5.9, 3.41, -6.1); candle(-3.3, 3.41, -6.1);
  K.box(1.6, 0.6, 0.08, 0x3c3c3a, -4.6, 4.4, -6.7, scene); // 벽난로 위 작은 그림틀(무늬 없음)
  // 곁탁자 + 책 + 촛불
  K.cyl(0.55, 0.55, 0.08, 0x45443f, 3.0, 2.0, -2.6, scene, 16); K.cyl(0.06, 0.06, 2.0, 0x45443f, 3.0, 1.0, -2.6, scene, 6); K.cyl(0.35, 0.4, 0.06, 0x45443f, 3.0, 0.03, -2.6, scene, 12);
  K.box(0.5, 0.12, 0.36, 0x55534e, 2.75, 2.1, -2.5, scene); candle(3.25, 2.04, -2.7);
  // 사내(앉음): 다리는 의자 몸통 안에 숨기고, 앉은 허벅지·정강이를 따로 붙인다
  const M = K.person(scene, { x: 0.9, z: -2.4, rot: Math.PI - 0.35, coat: 0x2a2a28, outfit: 'suit', hair: 'curly', hairC: 0x1a1a1a, pants: 0x3c3c3a, eyes: 'closed', brows: 'flat', mouth: 'small', seed: 12042 });
  M.root.position.y = -0.4;
  const chairC = 0x6e6c66, R0 = M.root;
  K.box(2.1, 1.4, 1.8, chairC, 0, 1.1, 0.05, R0); K.box(1.5, 0.15, 1.5, 0x8a8782, 0, 1.85, 0.0, R0);
  K.box(2.2, 2.6, 0.4, chairC, 0, 2.9, 0.85, R0); const top = K.cyl(1.1, 1.1, 0.4, chairC, 0, 4.2, 0.85, R0, 16); top.rotation.x = Math.PI / 2; top.scale.set(1, 1, 0.35);
  [-1, 1].forEach(sd => { K.box(0.4, 0.7, 1.9, chairC, sd * 1.05, 2.15, 0.0, R0); const rl = K.cyl(0.22, 0.22, 1.9, chairC, sd * 1.05, 2.5, 0.0, R0, 10); rl.rotation.x = Math.PI / 2; });
  [-0.22, 0.22].forEach(sx => { K.box(0.38, 0.36, 1.15, 0x3c3c3a, sx, 1.98, -0.5, R0); K.box(0.34, 1.6, 0.34, 0x3c3c3a, sx, 1.2, -1.0, R0); K.box(0.36, 0.16, 0.56, 0x1a1a1a, sx, 0.48, -1.15, R0); });
  // 무릎 덮개
  const rug = K.box(1.2, 0.08, 0.9, 0xb4b0a8, 0, 2.2, -0.6, R0); rug.rotation.x = 0.1;
  // 여인(작은 체구)
  const J = K.person(scene, { x: -1.15, z: -1.05, rot: -(Math.PI / 2) - 0.6, scale: 0.86, coat: 0x55534e, outfit: 'coat', skirt: 'long', skirtC: 0x3c3c3a, hair: 'bun', hairC: 0x2a2a28, scarf: 0xf2f0ea, eyes: 'oval', brows: 'up', mouth: 'smile', seed: 12043 });
  cam.position.set(1.2, 4.6, 8.6); cam.lookAt(0.0, 2.6, -2.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), sq = K.win(ph, 0.2, 0.7, 0.12);
    M.pose({ headPitch: 0.05 + 0.04 * sq, headYaw: -0.45 - 0.1 * sq, headTilt: 0.08, lean: -0.08,
      armR: { fwd: 0.75, elbow: 0.7, out: 0.05 }, armL: { fwd: 0.5 + 0.08 * sq, elbow: 0.9, out: 0.15 } });
    J.pose({ lean: 0.18 + 0.05 * sq, headPitch: 0.22, headYaw: 0.1 * s, headTilt: -0.1,
      armL: { fwd: 0.75, elbow: 0.55, out: -0.25 }, armR: { fwd: 0.85 + 0.06 * sq, elbow: 0.4, out: -0.1 } });
    fire.forEach(o => { o.f.scale.set(1 + 0.15 * Math.sin(ph * 6 + o.k * 2), 1 + 0.3 * Math.sin(ph * 5 + o.k * 1.7), 1); o.f.rotation.z = 0.1 * Math.sin(ph * 4 + o.k); });
    flames.forEach((f, i) => { f.scale.set(1 + 0.12 * Math.sin(ph * 7 + i), 1 + 0.25 * Math.sin(ph * 5 + i * 2), 1); f.rotation.z = 0.12 * Math.sin(ph * 3 + i); });
    rain.forEach(o => { const p = (u * 2 + o.k) % 1; o.r.position.set(o.x - p * 0.3, 6.5 - p * 3.0, -6.6); });
  };
}
