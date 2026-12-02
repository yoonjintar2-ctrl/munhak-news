// 12/3 「꺼삐딴 리」 장면③(after 5): 1950년대 사무실. 양복·안경 이인국(rot -π/2+0.5, 오른쪽 브라운 쪽)이 두 손으로 청자 꽃병을 내밀고, 책상 뒤 키 큰 미국인 관리 브라운(셔츠+조끼, rot π/2-0.5)이 반가워 두 손을 뻗는다. 책상 선풍기 날개 돎·창밖 깃발 펄럭임·서류 팔랑임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece6, fog: [0xeae8e2, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1957 });
  K.ground(scene, { color: '#d6d2c8', line: '#ccc8be', tiles: 8, repeat: 4 });
  // 창밖 깃대 + 깃발(무늬 없이)
  K.cyl(0.04, 0.04, 3.2, 0x2a2a28, 7.2, 5.0, -6.85, scene, 5); const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.8, 8, 1), K.lam(0x8a8782, { side: THREE.DoubleSide })); flag.position.set(7.85, 6.1, -6.85); scene.add(flag); const fp = flag.geometry.attributes.position, fx = []; for (let i = 0; i < fp.count; i++) fx.push(fp.getX(i));
  // 책상 + 서류 + 선풍기 + 전화
  K.box(4.0, 0.2, 1.8, 0x45443f, 2.6, 2.4, -3.6, scene); K.box(3.8, 2.3, 1.6, 0x55534e, 2.6, 1.15, -3.6, scene);
  const papers = []; for (let i = 0; i < 3; i++) { const pp = K.box(0.7, 0.02, 0.5, 0xfbfaf6, 1.5 + i * 0.3, 2.52 + i * 0.02, -3.4, scene); pp.rotation.y = i * 0.2; papers.push(pp); }
  K.cyl(0.25, 0.3, 0.1, 0x2a2a28, 3.9, 2.55, -4.0, scene, 12); K.cyl(0.04, 0.04, 0.6, 0x2a2a28, 3.9, 2.85, -4.0, scene, 6);
  const fan = new THREE.Group(); fan.position.set(3.9, 3.2, -3.85); scene.add(fan); const cage = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.02, 4, 20), K.lam(0x2a2a28)); fan.add(cage); const blades = new THREE.Group(); fan.add(blades); for (let i = 0; i < 3; i++) { const b = K.box(0.12, 0.38, 0.02, 0x6e6c66, 0, 0.2, 0, new THREE.Group()); const bg = b.parent; bg.rotation.z = i * 2.09; blades.add(bg); }
  K.box(0.5, 0.25, 0.35, 0x1e1e1e, 1.2, 2.62, -4.1, scene);
  // 의자·서류장·코트걸이
  K.box(1.2, 2.6, 0.2, 0x2a2a28, 3.2, 1.6, -5.1, scene); K.box(1.6, 3.4, 1.0, 0x8a8782, -6.0, 1.7, -6.0, scene); [2.6, 1.6, 0.6].forEach(y => K.box(1.4, 0.05, 0.05, 0x2a2a28, -6.0, y, -5.48, scene));
  const D = K.person(scene, { x: -0.6, z: -2.2, rot: -Math.PI / 2 + 0.5, coat: 0x3a3936, outfit: 'suit', hair: 'short', glasses: true, beard: 'mustache', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 19571, scale: 0.95 });
  const Bn = K.person(scene, { x: 2.3, z: -4.6, rot: Math.PI / 2 - 0.5, coat: 0x6e6c66, outfit: 'vest', sleeve: 0xe8e4dc, hair: 'curly', eyes: 'wide', brows: 'up', mouth: 'open', seed: 19572, scale: 1.08 });
  // 청자 꽃병(매병 모양)
  const vase = new THREE.Group(); const pts = [[0.0, 0], [0.18, 0], [0.22, 0.1], [0.3, 0.45], [0.34, 0.7], [0.3, 0.85], [0.14, 0.95], [0.1, 1.05], [0.14, 1.1]].map(([r, y]) => new THREE.Vector2(r, y));
  const vm = K.inked(new THREE.Mesh(new THREE.LatheGeometry(pts, 18), K.lam(0xb8bdb6)), 40); vm.position.y = -0.55; vase.add(vm);
  D.hold('R', vase, { at: [0.05, -0.55, -0.2], rot: [0, 0, 0] });
  cam.position.set(0.6, 4.0, 4.2); cam.lookAt(0.8, 3.2, -3.2);
  return (t, ph) => {
    const s = Math.sin(ph * 2), g = K.win(ph, 0.2, 0.85, 0.12);
    D.pose({ lean: 0.12, headPitch: 0.05, armR: { fwd: 1.25, elbow: 0.5, out: -0.25 }, armL: { fwd: 1.25, elbow: 0.5, out: -0.25 } });
    Bn.pose({ lean: 0.15 * g, headPitch: 0.25, armL: { fwd: 0.6 + 0.7 * g, elbow: 0.5, out: -0.1 }, armR: { fwd: 0.6 + 0.7 * g, elbow: 0.5, out: -0.1 } });
    blades.rotation.z = -ph * 6; fan.rotation.y = 0.4 * s;
    for (let i = 0; i < fp.count; i++) { const x = fx[i]; fp.setZ(i, 0.12 * (x + 0.65) * Math.sin(ph * 3 - x * 4)); } fp.needsUpdate = true;
    papers.forEach((pp, i) => { pp.rotation.z = 0.05 * Math.sin(ph * 6 + i) * (0.5 + 0.5 * Math.sin(ph)); });
  };
}
