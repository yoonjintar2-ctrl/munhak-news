// 12/14 「비단」 장면2: 리옹의 작은 응접실. 둥근 탁자 앞에 쪽머리 블랑슈 부인(왼쪽, 어두운 원피스 pencil, rot π+0.7 → 사내 쪽)이 쪽지를 두 손으로 펴 들고 읽어 주고, 맞은편 외투 차림 에르베(오른쪽, rot π-0.8)가 몸을 앞으로 숙여 듣는다. 등잔불 흔들림·커튼 출렁임·찻주전자 김. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeebe3, fog: [0xeae7df, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1403 });
  K.ground(scene, { color: '#dcd6c8', line: '#d0cabc', tiles: 6, repeat: 6 });
  // 창과 커튼
  K.box(2.2, 2.4, 0.08, 0xfbfaf6, -0.2, 2.6, -3.2, scene); K.box(0.06, 2.4, 0.06, 0x6e6a62, -0.2, 2.6, -3.15, scene); K.box(2.2, 0.06, 0.06, 0x6e6a62, -0.2, 2.6, -3.15, scene);
  const curtains = [-1.5, 1.1].map(x => { const g = new THREE.Group(); g.position.set(x, 4.0, -3.0); scene.add(g); K.box(0.6, 2.8, 0.1, 0x77736b, 0, -1.4, 0, g); return g; });
  // 둥근 탁자·찻주전자·잔·등잔
  K.cyl(1.0, 1.0, 0.08, 0x6e6a62, 0, 1.15, -0.6, scene, 24); K.cyl(0.12, 0.2, 1.1, 0x45443f, 0, 0.55, -0.6, scene, 10);
  K.cyl(0.2, 0.25, 0.3, 0xe8e6de, 0.45, 1.35, -0.8, scene, 14); K.cyl(0.08, 0.06, 0.1, 0xf6f4ee, 0.15, 1.24, -0.3, scene, 10);
  K.cyl(0.14, 0.18, 0.25, 0x45443f, -0.4, 1.32, -1.0, scene, 12); K.cyl(0.12, 0.14, 0.4, 0xf2f0ea, -0.4, 1.64, -1.0, scene, 12);
  const flame = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), K.lam(0xfbfaf6)), 10); flame.scale.y = 1.8; flame.position.set(-0.4, 1.95, -1.0); scene.add(flame);
  // 장식장·액자
  K.box(1.4, 2.6, 0.6, 0x6e6a62, 4.2, 1.3, -2.6, scene); [0.9, 1.7].forEach(y => K.box(1.3, 0.05, 0.55, 0x45443f, 4.2, y, -2.5, scene)); K.box(0.9, 0.7, 0.05, 0x8a867e, -4.2, 2.8, -3.1, scene);
  const B = K.person(scene, { x: -1.5, z: -0.4, rot: Math.PI + 0.75, coat: 0x2e2e2c, outfit: 'coat', skirt: 'pencil', skirtC: 0x45443f, hair: 'bun', eyes: 'oval', brows: 'flat', mouth: 'open', seed: 14031, scale: 0.95 });
  const H = K.person(scene, { x: 1.6, z: -0.2, rot: Math.PI - 0.85, coat: 0x55534e, outfit: 'longcoat', pants: 0x2e2e2c, hair: 'short', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 14032 });
  const note = K.box(0.36, 0.5, 0.02, 0xfbfaf6, 0, 0, 0); B.hold('R', note, { at: [0.05, -0.2, -0.05], rot: [0.3, 0, 0] });
  const steam = []; for (let i = 0; i < 5; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), K.lam(0xfbfaf6)), 10); scene.add(s); steam.push([s, i / 5]); }
  cam.position.set(0, 3.0, 7.4); cam.lookAt(0, 1.7, -0.7);
  return (t, ph) => {
    B.pose({ headPitch: 0.25 + 0.05 * Math.sin(ph), headYaw: -0.1, armR: { fwd: 0.85, out: -0.1, elbow: 1.0 }, armL: { fwd: 0.8, out: -0.25, elbow: 1.05 } });
    H.pose({ lean: 0.25 + 0.08 * Math.sin(ph), headPitch: 0.15, headYaw: 0.1, armR: { fwd: 0.5, elbow: 1.4 }, armL: { fwd: 0.5 + 0.2 * K.win(ph, 0.4, 0.8), elbow: 0.9 } });
    flame.scale.x = 1 + 0.25 * Math.sin(ph * 5);
    curtains.forEach((g, i) => { g.rotation.x = 0.05 * Math.sin(ph + i); });
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(0.45 + 0.06 * Math.sin(ph * 2 + i), 1.55 + f * 0.8, -0.8); s.scale.setScalar(0.4 + f); });
  };
}
