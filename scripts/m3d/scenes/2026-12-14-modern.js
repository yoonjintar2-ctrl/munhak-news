// 12/14 1분 현대문학 바리코 「비단」 대표: 1860년대 일본 산속 마을의 다다미방. 낮은 탁자를 사이에 두고 서양 상인 에르베(오른쪽, 긴 외투, 무릎 꿇고 앉음 bob -0.95, rot π-0.9 → 여인 쪽)와 기모노풍 젊은 여인(왼쪽, 긴 치마·쪽머리, rot π+0.9 → 에르베 쪽)이 마주 앉고, 여인이 찻잔을 두 손으로 건넨다. 장지문 너머 대숲 흔들림·찻잔 김. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0ede6, fog: [0xece9e2, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1401 });
  K.ground(scene, { color: '#e2dccb', line: '#cfc8b4', tiles: 4, repeat: 4 });
  // 뒷벽 장지문(열린 틈으로 대숲)
  K.box(12, 4.2, 0.2, 0xe8e4da, 0, 2.1, -3.4, scene);
  for (let i = 0; i < 4; i++) { const x = -4.5 + i * 1.5; if (i === 2) continue; K.box(1.45, 3.2, 0.06, 0xf8f6f0, x, 1.8, -3.25, scene); for (let j = 0; j < 4; j++) K.box(1.45, 0.03, 0.03, 0x8a867e, x, 0.6 + j * 0.8, -3.2, scene); K.box(0.03, 3.2, 0.03, 0x8a867e, x, 1.8, -3.2, scene); }
  K.box(2.6, 3.2, 0.06, 0xf8f6f0, 3.6, 1.8, -3.25, scene);
  const bamboo = []; for (let i = 0; i < 7; i++) { const g = new THREE.Group(); g.position.set(-1.5 + i * 0.32, 0, -5 - (i % 3) * 0.5); scene.add(g); K.cyl(0.06, 0.07, 5, 0x77736b, 0, 2.5, 0, g, 6); for (let k = 0; k < 3; k++) K.box(0.6, 0.04, 0.2, 0x8a867e, 0.25, 3.2 + k * 0.6, 0, g); bamboo.push(g); }
  // 낮은 탁자·찻주전자·족자·꽃병
  K.box(2.2, 0.5, 1.2, 0x55534e, 0, 0.25, -0.4, scene);
  K.cyl(0.25, 0.3, 0.35, 0x45443f, -0.5, 0.68, -0.5, scene, 14); K.cyl(0.06, 0.06, 0.12, 0x45443f, -0.5, 0.92, -0.5, scene, 8);
  K.box(0.9, 2.0, 0.04, 0xf2f0ea, 5.0, 2.2, -3.2, scene); K.box(0.5, 1.0, 0.03, 0x8a867e, 5.0, 2.3, -3.17, scene);
  K.cyl(0.15, 0.22, 0.6, 0x6e6a62, -5.0, 0.3, -2.4, scene, 12); K.box(0.02, 1.0, 0.02, 0x45443f, -5.0, 1.0, -2.4, scene);
  const W = K.person(scene, { x: -1.6, z: -0.4, rot: Math.PI + 1.0, coat: 0x6e6a62, outfit: 'jeogori', skirt: 'long', skirtC: 0x45443f, sleeve: 0x8a867e, hair: 'bun', eyes: 'narrow', brows: 'flat', mouth: 'small', seed: 14011, scale: 0.9 });
  const H = K.person(scene, { x: 1.7, z: -0.3, rot: Math.PI - 1.0, coat: 0x2e2e2c, outfit: 'longcoat', pants: 0x45443f, hair: 'short', beard: 'mustache', eyes: 'wide', brows: 'up', mouth: 'line', seed: 14012 });
  const cup = K.cyl(0.17, 0.12, 0.22, 0xfbfaf6, 0, 0, 0, null, 14); W.hold('L', cup, { at: [0, -0.22, 0] });
  const steam = []; for (let i = 0; i < 5; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), K.lam(0xfbfaf6)), 10); scene.add(s); steam.push([s, i / 5]); }
  const wp = new THREE.Vector3();
  cam.position.set(0, 2.9, 7.0); cam.lookAt(0, 1.3, -0.8);
  return (t, ph) => {
    const off = K.win(ph, 0.2, 0.85, 0.12);
    W.pose({ bob: -0.95, lean: 0.12 + 0.08 * off, headPitch: -0.05, armR: { fwd: 1.0 + 0.35 * off, elbow: 0.7 - 0.3 * off }, armL: { fwd: 0.9 + 0.3 * off, out: -0.15, elbow: 0.9 } });
    H.pose({ bob: -0.95, headPitch: 0.05 + 0.05 * Math.sin(ph), headYaw: 0.1 * Math.sin(ph), armR: { fwd: 0.6 + 0.4 * off, elbow: 1.0 }, armL: { fwd: 0.4, elbow: 1.2 } });
    cup.getWorldPosition(wp);
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(wp.x + 0.05 * Math.sin(ph * 2 + i), wp.y + 0.15 + f * 0.8, wp.z); s.scale.setScalar(0.4 + f); });
    bamboo.forEach((g, i) => { g.rotation.z = 0.04 * Math.sin(ph + i * 0.7); });
  };
}
