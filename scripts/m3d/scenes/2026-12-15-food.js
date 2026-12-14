// 12/15 문학 한술 굴(헤밍웨이 『파리는 날마다 축제』): 비 오는 파리 카페의 둥근 대리석 탁자. 얼음 깐 쟁반 위 껍데기째 생굴(길쭉·우묵) 여러 개, 레몬 조각, 화이트 와인 작은 카라프와 잔(술이 살짝 출렁), 펼친 공책과 연필. 창밖 빗줄기·젖은 거리, 벽 거울. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee7, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1512 });
  K.ground(scene, { color: '#e0dacb', line: '#d6d0c1', tiles: 8, repeat: 8 });
  K.box(16, 9, 0.2, 0xe8e5dc, 0, 4.5, -3, scene);
  // 창(빗줄기)과 바깥 거리 건물 실루엣
  K.box(3.4, 2.0, 0.05, 0xf8f7f2, -1.4, 2.3, -2.88, scene); K.box(3.5, 0.08, 0.08, 0x45443f, -1.4, 3.3, -2.84, scene); K.box(3.5, 0.08, 0.08, 0x45443f, -1.4, 1.3, -2.84, scene); [-3.1, -1.4, 0.3].forEach(x => K.box(0.08, 2.0, 0.08, 0x45443f, x, 2.3, -2.84, scene));
  [[-2.6, 0.9], [-1.6, 1.3], [-0.4, 0.8]].forEach(([x, h]) => K.box(0.9, h, 0.02, 0xbcb9b1, x, 1.35 + h / 2, -2.92, scene));
  const rain = []; for (let i = 0; i < 22; i++) { const r = K.box(0.012, 0.28, 0.01, 0x6e6a62, 0, 0, 0, scene); rain.push([r, (i * 0.618) % 1, -3.0 + (i * 0.33) % 3.2]); }
  // 벽 거울·외투걸이
  K.box(1.4, 1.6, 0.06, 0x55534e, 2.4, 2.4, -2.88, scene); K.box(1.2, 1.4, 0.02, 0xd8d6ce, 2.4, 2.4, -2.84, scene);
  K.cyl(0.04, 0.04, 2.4, 0x2e2e2c, 3.7, 1.2, -2.4, scene, 6); const hat = K.cyl(0.25, 0.3, 0.2, 0x2e2e2c, 3.7, 2.45, -2.4, scene, 14);
  // 둥근 대리석 탁자
  K.cyl(1.4, 1.4, 0.1, 0xf2f0ea, 0, 1.05, 0, scene, 32); K.cyl(0.08, 0.1, 1.0, 0x2e2e2c, 0, 0.5, 0, scene, 8); K.cyl(0.5, 0.5, 0.05, 0x2e2e2c, 0, 0.03, 0, scene, 16);
  // 쟁반·얼음
  K.cyl(0.8, 0.8, 0.05, 0x8a867e, -0.15, 1.13, 0.1, scene, 24); K.cyl(0.74, 0.74, 0.06, 0xf6f5f1, -0.15, 1.16, 0.1, scene, 24);
  // 굴 12개(길쭉·우묵, 진한 껍데기에 밝은 속살)
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, rr = i % 2 ? 0.5 : 0.28; const g = new THREE.Group(); g.position.set(-0.15 + Math.cos(a) * rr, 1.21, 0.1 + Math.sin(a) * rr); g.rotation.y = -a; scene.add(g);
    const sh = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), K.lam(0x45443f, { side: THREE.DoubleSide })), 40); sh.scale.set(1.0, 0.5, 0.55); g.add(sh);
    const meat = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 6), K.lam(0xeceae4)); meat.scale.set(1.0, 0.25, 0.5); meat.position.y = 0.02; g.add(meat); }
  // 레몬 조각
  [[0.75, 0.55], [-0.95, -0.35]].forEach(([x, z]) => { const l = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 6, 0, Math.PI), K.lam(0xbcb9b1)), 30); l.position.set(x, 1.17, z); l.rotation.x = -Math.PI / 2; scene.add(l); });
  // 카라프·잔
  K.cyl(0.14, 0.22, 0.5, K.lam(0xe8e6e0, { transparent: true, opacity: 0.55 }), 0.85, 1.35, -0.45, scene, 16); K.cyl(0.07, 0.09, 0.2, K.lam(0xe8e6e0, { transparent: true, opacity: 0.55 }), 0.85, 1.7, -0.45, scene, 12);
  const wine = K.cyl(0.19, 0.2, 0.22, 0xbcb9b1, 0.85, 1.22, -0.45, scene, 16);
  K.cyl(0.13, 0.08, 0.2, K.lam(0xe8e6e0, { transparent: true, opacity: 0.5 }), 0.4, 1.5, -0.7, scene, 14); K.cyl(0.015, 0.015, 0.2, 0x8a867e, 0.4, 1.3, -0.7, scene, 6); K.cyl(0.08, 0.08, 0.02, 0x8a867e, 0.4, 1.11, -0.7, scene, 12);
  const sip = K.cyl(0.115, 0.1, 0.06, 0xbcb9b1, 0.4, 1.47, -0.7, scene, 14);
  // 공책·연필
  const nb = new THREE.Group(); nb.position.set(-0.6, 1.11, -0.75); nb.rotation.y = 0.35; scene.add(nb); K.box(0.9, 0.03, 0.6, 0x2e2e2c, 0, 0, 0, nb); K.box(0.42, 0.02, 0.56, 0xf6f4ee, -0.22, 0.025, 0, nb); K.box(0.42, 0.02, 0.56, 0xf6f4ee, 0.22, 0.025, 0, nb); for (let i = 0; i < 4; i++) K.box(0.34, 0.005, 0.01, 0x8a867e, -0.22, 0.04, -0.18 + i * 0.12, nb);
  const pencil = K.cyl(0.02, 0.02, 0.5, 0x45443f, 0.3, 1.14, -0.4, scene, 6); pencil.rotation.z = Math.PI / 2; pencil.rotation.y = 0.6;
  cam.position.set(0.3, 3.0, 3.2); cam.lookAt(-0.1, 1.2, -0.3);
  return (t, ph) => {
    rain.forEach(([r, k, x]) => { const p = ((t / 3) + k) % 1; r.position.set(x, 3.2 - p * 1.8, -2.84); });
    wine.scale.y = 1 + 0.03 * Math.sin(ph * 2); sip.position.y = 1.47 + 0.01 * Math.sin(ph * 2 + 1);
    hat.rotation.y = 0.05 * Math.sin(ph);
  };
}
