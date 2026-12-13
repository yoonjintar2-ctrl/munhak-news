// 12/14 오늘의 소설 구절 김동리 「역마」: 강가 장터 어귀의 세 갈래 길. 엿판(나무 상자)을 등에 멘 청년 성기(가운데, rot π-0.5 → 오른쪽 길 쪽을 보며 반쯤 돌아섬)가 갈림길에 서서 한쪽 길을 바라보고, 주막 처마 아래 옥화(왼쪽, jeogori+chima, rot π+0.6)가 손을 들어 배웅. 버드나무 가지·강물 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 25, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1424 });
  K.ground(scene, { color: '#e2ded1', line: '#d8d4c7', tiles: 5, repeat: 5 });
  // 세 갈래 길(밝은 띠)
  const road = (x, z, w, l, ry) => { const m = K.box(w, 0.02, l, 0xf4f2ec, x, 0.02, z, scene); m.rotation.y = ry; };
  road(0.6, 2.5, 1.6, 5, 0); road(-1.8, -3.2, 1.3, 7, 0.55); road(3.0, -3.2, 1.3, 7, -0.55);
  // 강물(오른쪽 뒤) — 잔물결 막대
  K.box(30, 0.02, 3.0, 0xcfd0cb, 0, 0.03, -9.5, scene); const ripples = []; for (let i = 0; i < 10; i++) { const r = K.box(0.9, 0.03, 0.05, 0x8a867e, -8 + i * 1.8, 0.06, -9 - (i % 3) * 0.7, scene); ripples.push(r); }
  // 주막: 초가 처마·기둥·평상
  const inn = new THREE.Group(); inn.position.set(-4.3, 0, -2.0); scene.add(inn);
  K.box(3.2, 2.6, 0.2, 0xe2ded2, 0, 1.3, -1.2, inn); [-1.4, 1.4].forEach(x => K.box(0.18, 2.7, 0.18, 0x55534e, x, 1.35, 0.4, inn));
  const roof = K.box(4.0, 0.5, 2.4, 0x8a867e, 0, 2.85, -0.3, inn); roof.rotation.x = 0.15;
  K.box(2.0, 0.15, 1.0, 0x6e6a62, 0.2, 0.5, -0.2, inn); [[-0.7, 0.2], [1.1, 0.2], [-0.7, -0.6], [1.1, -0.6]].forEach(([x, z]) => K.box(0.1, 0.5, 0.1, 0x45443f, x, 0.25, z, inn));
  K.cyl(0.25, 0.35, 0.6, 0x45443f, -1.2, 0.3, 0.6, inn, 12); K.cyl(0.2, 0.28, 0.5, 0x55534e, -0.8, 0.25, 0.9, inn, 12); // 항아리
  // 버드나무(오른쪽)
  const wil = new THREE.Group(); wil.position.set(4.4, 0, -1.5); scene.add(wil); K.cyl(0.22, 0.32, 3.4, 0x45443f, 0, 1.7, 0, wil, 8);
  const strands = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); const a = i / 14 * Math.PI * 2; g.position.set(Math.cos(a) * 1.0, 3.5, Math.sin(a) * 0.7); wil.add(g); K.box(0.06, 2.0, 0.06, 0x6e6a62, 0, -1.0, 0, g); strands.push(g); }
  const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.3, 10, 8), K.lam(0x9a968e)), 40); crown.position.y = 3.6; crown.scale.y = 0.5; wil.add(crown);
  // 이정표 장승 느낌 말뚝
  K.box(0.2, 1.4, 0.2, 0x55534e, 1.9, 0.7, 0.2, scene); K.box(0.7, 0.18, 0.05, 0x6e6a62, 2.1, 1.2, 0.2, scene);
  // 인물
  const S = K.person(scene, { x: 1.0, z: 0.8, rot: -0.75, coat: 0x55534e, outfit: 'jeogori', pants: 0xd8d6ce, hair: 'short', eyes: 'narrow', brows: 'flat', mouth: 'small', seed: 14241, scarf: 0x45443f });
  const tray = new THREE.Group(); K.box(1.1, 0.8, 0.4, 0xc8c5bd, 0, 0, 0, tray); K.box(1.05, 0.08, 0.4, 0x2e2e2c, 0, 0.36, 0, tray); [-0.3, 0.3].forEach(x => K.box(0.05, 0.9, 0.05, 0x2e2e2c, x, 0.1, 0.2, tray));
  tray.position.set(0, 0.6, 0.5); S.torso.add(tray); // 등에 멘 엿판(몸통에 붙여 함께 움직임)
  const O = K.person(scene, { x: -2.7, z: -1.2, rot: Math.PI + 0.3, coat: 0xb5b2aa, outfit: 'jeogori', skirt: 'chima', skirtC: 0x2e2e2c, hair: 'bun', eyes: 'oval', brows: 'flat', mouth: 'small', seed: 14242, scale: 0.95 });
  cam.position.set(0, 3.0, 8.8); cam.lookAt(0, 2.0, -1.5);
  return (t, ph) => {
    S.pose({ headYaw: 1.0 - 0.6 * K.win(ph, 0.45, 0.95), torsoYaw: 0.3, armL: { fwd: 0.5, out: 0.2, elbow: 1.2 }, armR: { fwd: 0.5, out: 0.2, elbow: 1.2 } });
    O.pose({ headYaw: -0.1, armR: { fwd: 2.0 + 0.3 * Math.sin(ph * 2), out: 0.4, elbow: 0.4 }, armL: { fwd: 0.3, elbow: 0.8 } });
    strands.forEach((g, i) => { g.rotation.z = 0.15 * Math.sin(ph + i * 0.6); g.rotation.x = 0.08 * Math.cos(ph + i); });
    ripples.forEach((r, i) => { r.position.x = -8 + i * 1.8 + 0.4 * Math.sin(ph + i); });
  };
}
