// 12/3 1분 현대문학 「네 인생의 이야기」 대표: 밝은 임시 연구 천막 안. 벽처럼 선 커다란 둥근 화면('거울') 앞, 스웨터+펜슬 치마 언어학자(포니테일, rot -0.5 화면 쪽 비스듬히)가 오른팔을 들어 화면 속 동그라미 문자를 가리킨다. 화면 너머 다리 일곱 개 생명체 그림자가 천천히 흔들리고, 고리 문자가 돌며 번짐. 탁자 위 녹음기 릴 돎·서류·칠판. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c8', line: '#ccc8be', tiles: 8, repeat: 4 });
  K.box(30, 10, 0.3, K.flat(0xf0eee8), 0, 5, -8, scene);
  // 둥근 거울 화면(테두리) + 안쪽 안개 빛
  const scr = new THREE.Mesh(new THREE.CircleGeometry(3.4, 48), K.flat(0xd8d6d2)); scr.position.set(-0.8, 4.6, -7.6); scene.add(scr);
  const rim = K.inked(new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.18, 8, 48), K.lam(0x2a2a28)), 40); rim.position.set(-0.8, 4.6, -7.55); scene.add(rim);
  // 헵타포드 그림자: 통 몸 + 일곱 다리
  const H = new THREE.Group(); H.position.set(-2.6, 2.0, -7.45); scene.add(H);
  const hb = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 2.4, 14), K.flat(0x3a3936)); hb.position.y = 2.2; H.add(hb);
  const legs = []; for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.12, 2.0, 6), K.flat(0x3a3936)); lg.position.set(Math.cos(a) * 0.9, 0.6, 0); lg.rotation.z = Math.cos(a) * 0.5; H.add(lg); legs.push({ lg, a }); }
  // 고리 문자(획 굵기가 다른 원 + 갈래)
  const sym = new THREE.Group(); sym.position.set(0.4, 6.0, -7.4); scene.add(sym);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.09, 6, 40, Math.PI * 1.7), K.flat(0x1e1e1e)); sym.add(ring);
  [0.4, 2.1, 3.7, 5.0].forEach((a, i) => { const b = new THREE.Mesh(new THREE.BoxGeometry(0.45 + i * 0.1, 0.1, 0.02), K.flat(0x1e1e1e)); b.position.set(Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0); b.rotation.z = a; sym.add(b); });
  // 칠판(동그라미 낙서) · 탁자 · 녹음기 · 서류 · 의자
  K.box(3.2, 2.2, 0.15, 0x45443f, 5.6, 4.6, -7.7, scene); [[5.0, 4.9], [6.2, 4.3]].forEach(([x, y]) => { const c = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 4, 24), K.flat(0xf0f0f0)); c.position.set(x, y, -7.6); scene.add(c); });
  K.box(3.0, 0.15, 1.4, 0x55534e, 4.0, 2.2, -4.2, scene); [[2.7, -4.7], [5.3, -4.7], [2.7, -3.7], [5.3, -3.7]].forEach(([x, z]) => K.box(0.1, 2.2, 0.1, 0x2a2a28, x, 1.1, z, scene));
  K.box(1.0, 0.35, 0.7, 0x2a2a28, 4.6, 2.45, -4.3, scene); const reels = [4.35, 4.85].map(x => { const r = K.cyl(0.18, 0.18, 0.05, 0xd8d6d0, x, 2.66, -4.3, scene, 12); return r; });
  K.box(0.8, 0.04, 0.6, 0xfbfaf6, 3.4, 2.3, -4.0, scene); K.box(0.8, 0.04, 0.6, 0xfbfaf6, 3.5, 2.34, -4.1, scene).rotation.y = 0.3;
  K.box(1.0, 0.1, 1.0, 0x6e6c66, -4.6, 1.5, -3.6, scene); K.box(1.0, 1.4, 0.1, 0x6e6c66, -4.6, 2.2, -4.1, scene); [[-5, -4], [-4.2, -4], [-5, -3.2], [-4.2, -3.2]].forEach(([x, z]) => K.box(0.08, 1.5, 0.08, 0x2a2a28, x, 0.75, z, scene));
  const L = K.person(scene, { x: 1.6, z: -3.4, rot: -0.55 + Math.PI * 0 + 0.0, coat: 0x6e6c66, outfit: 'sweater', skirt: 'pencil', skirtC: 0x2a2a28, hair: 'ponytail', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12034 });
  cam.position.set(3.2, 4.4, 5.6); cam.lookAt(0.0, 4.0, -5.0);
  return (t, ph) => {
    const s = Math.sin(ph * 2), g = K.win(ph, 0.15, 0.8, 0.12);
    L.pose({ headYaw: 0.3, headPitch: -0.25, lean: 0.05, armL: { fwd: 1.9 + 0.3 * g, elbow: 0.2, out: 0.3, point: true }, armR: { fwd: 0.6, elbow: 1.3 } });
    sym.rotation.z = 0.25 * ph; sym.scale.setScalar(1 + 0.06 * s);
    H.position.x = -2.6 + 0.25 * Math.sin(ph); hb.rotation.z = 0.06 * s;
    legs.forEach(o => { o.lg.rotation.z = Math.cos(o.a) * 0.5 + 0.12 * Math.sin(ph * 2 + o.a * 2); });
    reels.forEach(r => { r.rotation.y = ph * 2; });
  };
}
