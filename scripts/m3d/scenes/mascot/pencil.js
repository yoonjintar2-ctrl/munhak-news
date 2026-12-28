// 문학늬우스 마스코트 '연필이': 육각 연필 몸통(뾰족한 심이 머리), 몸통에 눈, 가는 팔다리
export function makePencil(K, { x = 0, y = 0, z = 0, s = 1, line = 0.028 } = {}) {
  const { THREE, scene } = K;
  // 11/14 발행인 "선이 너무 얇다, 살짝만 두껍게": WebGL 선은 1px 라 화면이 커질수록 가늘어 보임 → 뒷면만 그리는 살짝 큰 검은 껍데기(외곽선)를 덧씌운다
  const hullMat = new THREE.MeshBasicMaterial({ color: 0x1c1c1c, side: THREE.BackSide });
  const hull = (mesh, t = line) => { mesh.geometry.computeBoundingBox(); const b = mesh.geometry.boundingBox, sz = new THREE.Vector3(); b.getSize(sz);
    const h = new THREE.Mesh(mesh.geometry, hullMat); h.scale.set((sz.x + 2 * t) / sz.x, (sz.y + 2 * t) / sz.y, (sz.z + 2 * t) / sz.z); mesh.add(h); return mesh; };
  // 11/14 발행인 "내부 선이 뚝뚝 끊긴다": 면 위에 딱 붙은 1px 선이 면과 깊이를 다투며 점선처럼 보임 → 면을 아주 살짝 뒤로 밀어(polygonOffset) 선이 끊기지 않게
  const solidLines = (root) => root.traverse(o => { if (o.isMesh && o.material && !o.material.side !== undefined && o.material !== hullMat) { o.material.polygonOffset = true; o.material.polygonOffsetFactor = 1; o.material.polygonOffsetUnits = 2; } });
  const root = new THREE.Group(); root.position.set(x, y, z); root.scale.setScalar(s); scene.add(root);
  const hip = new THREE.Group(); hip.position.y = 1.5; root.add(hip);          // 다리 위(몸 전체 회전·통통 튀기 기준)
  const body = new THREE.Group(); hip.add(body);
  // 몸통: 지우개(아래) → 쇠 띠 → 육각 몸통 → 깎인 나무 → 심(위)
  // 12/29 발행인 "캐릭터 퀄리티 개선 — 질감": 지우개는 고무 알갱이, 쇠 띠는 반짝이는 금속, 몸통은 칠 아래 나무결, 깎인 부분은 나뭇결 무늬
  const er = hull(K.cyl(0.62, 0.62, 0.55, 0xf29aa6, 0, 0.27, 0, body, 24)); er.material = new THREE.MeshLambertMaterial({ color: 0xf29aa6, bumpMap: K.grainTex('skin'), bumpScale: 3 });   // 지우개(분홍)
  const fe = hull(K.cyl(0.66, 0.66, 0.42, 0xc9ccd1, 0, 0.75, 0, body, 24)); fe.material = new THREE.MeshPhongMaterial({ color: 0xb8bcc4, specular: 0xffffff, shininess: 70 });   // 쇠 띠
  for (let i = 0; i < 5; i++) K.cyl(0.668, 0.668, 0.018, 0x9a9ea6, 0, 0.6 + i * 0.075, 0, body, 24);   // 쇠 띠 주름
  [0.62, 0.88].forEach(y2 => K.cyl(0.675, 0.675, 0.05, 0x6f6f6b, 0, y2, 0, body, 24));
  const hex = hull(K.cyl(0.68, 0.68, 3.4, 0xf7c325, 0, 2.66, 0, body, 6)); hex.rotation.y = Math.PI / 6;
  hex.material = new THREE.MeshPhongMaterial({ color: 0xf7c325, specular: 0x554422, shininess: 18, bumpMap: K.grainTex('wood'), bumpScale: 0.8 });   // 반광 칠
  const woodTex = K.canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e8c9a0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(150,105,60,${0.12 + (i % 3) * 0.06})`; g.lineWidth = 1 + (i % 4); g.beginPath(); const x0 = i * 10 + (i % 5) * 2; g.moveTo(x0, 0); g.bezierCurveTo(x0 + 6, h * 0.3, x0 - 6, h * 0.7, x0 + 3, h); g.stroke(); } });
  const wood = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.2, 6, 1, true), new THREE.MeshLambertMaterial({ map: woodTex, side: THREE.DoubleSide, bumpMap: K.grainTex('wood'), bumpScale: 1.5 })); wood.position.y = 4.96; wood.rotation.y = Math.PI / 6; body.add(hull(K.inked(wood)));
  const lead = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.42, 12), K.lam(0x2a2a2a)); lead.position.y = 5.42; body.add(lead);
  // 눈(무광, 작은 흰 반사점 하나)
  const eyes = new THREE.Group(); eyes.position.set(0, 3.55, 0.62); body.add(eyes);
  const lids = [], eyeS = [], pupils = [];
  [-0.26, 0.26].forEach(ex => {
    const es = new THREE.Group(); es.position.x = ex; eyes.add(es); eyeS.push(es);
    const w = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), K.lam(0xffffff)); w.scale.set(1, 1.25, 0.45); es.add(hull(w, 0.02));
    const pg = new THREE.Group(); es.add(pg); pupils.push(pg);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), K.flat(0x111111)); p.scale.set(1, 1.2, 0.5); p.position.set(0, -0.02, 0.09); pg.add(p);
    const hl = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), K.flat(0xffffff)); hl.position.set(0.04, 0.05, 0.14); pg.add(hl);
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.235, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xf7c325)); lid.scale.set(1, 1.25, 0.5); lid.position.set(0, 0, 0.005); lid.visible = false; es.add(lid); lids.push(lid);
  });
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 16, Math.PI), K.flat(0x111111)); mouth.rotation.z = Math.PI; mouth.position.set(0, 3.15, 0.66); body.add(mouth);
  // 팔: 어깨 → 위팔 → 팔꿈치 → 아래팔 → 손
  const arm = (sd) => {
    const sp = new THREE.Group(); sp.position.set(sd * 0.7, 2.75, 0); body.add(sp);
    K.cyl(0.063, 0.063, 1.0, 0x2b2b2b, 0, -0.5, 0, sp, 8);
    const el = new THREE.Group(); el.position.y = -1.0; sp.add(el);
    K.cyl(0.063, 0.063, 0.9, 0x2b2b2b, 0, -0.45, 0, el, 8);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), K.lam(0xffffff)); hand.position.y = -0.95; el.add(hull(K.inked(hand), 0.022));
    return { sp, el, sd };
  };
  const A = { L: arm(-1), R: arm(1) };
  solidLines(body);
  // 다리
  const leg = (sd) => {
    const g = new THREE.Group(); g.position.set(sd * 0.3, 1.5, 0); root.add(g);
    K.cyl(0.07, 0.07, 1.4, 0x2b2b2b, 0, -0.7, 0, g, 8);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), K.lam(0xffffff)); f.scale.set(1, 0.55, 1.5); f.position.set(0, -1.42, 0.12); g.add(hull(K.inked(f), 0.022));
    return g;
  };
  const Lg = { L: leg(-1), R: leg(1) };
  solidLines(root);
  const setArm = (a, o = {}) => { a.sp.rotation.x = -(o.fwd || 0); a.sp.rotation.z = a.sd * (0.35 + (o.out || 0)); a.el.rotation.x = -Math.abs(o.elbow || 0); a.sp.rotation.y = a.sd * (o.twist || 0); };
  return {
    root, body, hip,
    // 12/29 저절로 움직임: 숨(몸통이 살짝 늘었다 줄었다), 눈 깜박임 두 번, 눈동자 굴림, 팔 끝 흔들림 — blink·look 을 주면 그대로
    pose({ lean = 0, side = 0, turn = 0, bob = 0, armL = {}, armR = {}, legL = 0, legR = 0, blink, blinkL, blinkR, smile = 1, eyeBig = 1, look = null, life = 1, fly = 0 } = {}) {
      const ph = K.CLK ? K.CLK.ph : 0, u = ((ph / 6.283) % 1 + 1) % 1;
      const br = Math.sin(ph * 2) * life; body.scale.set(1 + 0.01 * br, 1 + 0.018 * br, 1 + 0.01 * br);
      hip.position.y = 1.5 + bob; body.rotation.x = lean; body.rotation.z = side + 0.012 * life * Math.sin(ph + 1); root.rotation.y = turn; root.position.y = y + fly;   // fly: 다리째 공중으로(점프)
      const sw = 0.05 * life; setArm(A.L, Object.assign({}, armL, { elbow: (armL.elbow || 0) + sw * Math.sin(ph * 2 + 0.6) })); setArm(A.R, Object.assign({}, armR, { elbow: (armR.elbow || 0) + sw * Math.sin(ph * 2 + 2.1) }));
      Lg.L.rotation.x = legL; Lg.R.rotation.x = legR; Lg.L.position.y = Lg.R.position.y = 1.5 + Math.min(0, bob);
      const auto = life * Math.max(...[0.31, 0.83].map(a => { const d = Math.abs(((u - a) % 1 + 1.5) % 1 - 0.5); return d < 0.025 ? 1 - d / 0.025 : 0; }));
      const bl = blink != null ? blink : auto, bL = blinkL != null ? blinkL : bl, bR = blinkR != null ? blinkR : bl;
      eyes.scale.set(eyeBig, eyeBig, 1); eyeS[0].scale.y = bL > 0.5 ? 0.12 : 1; eyeS[1].scale.y = bR > 0.5 ? 0.12 : 1;
      const lx = look ? look[0] : 0.035 * life * Math.sin(ph + 0.4) + 0.025 * life * Math.sin(ph * 3), ly = look ? look[1] : 0.02 * life * Math.sin(ph * 2 + 1.3);
      pupils.forEach(pg => pg.position.set(lx, ly, 0));
      mouth.scale.set(1, smile, 1);
    },
  };
}

// 무대: 기본은 크림 바탕 + 둥근 바닥(사이트용 원래 모습).
// --stage grad (쇼츠용, 발행인 11/14 "단색 그라데이션 톤, 바닥과 배경이 어딘지만 살짝 느껴지게"):
//   한 가지 색(따뜻한 크림)의 위→아래 그라데이션 벽 + 같은 색 바닥, 안개로 바닥 끝을 벽에 녹여 경계만 은은하게, 발밑엔 옅은 그림자.
export function stage(K) {
  const { THREE, scene } = K;
  if (K.stage !== 'grad') {
    const fl = new THREE.Mesh(new THREE.CircleGeometry(4.5, 48), K.lam(0xf3dfb4)); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.01; scene.add(fl); return;
  }
  const c = document.createElement('canvas'); c.width = 4; c.height = 512; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#fbf4e4'); gr.addColorStop(0.3, '#f6ead1'); gr.addColorStop(0.42, '#f1e1bf'); gr.addColorStop(1, '#f1e1bf');   // 지평선 근처부터는 안개색과 같게(경계가 칼선처럼 보이지 않게)
  g.fillStyle = gr; g.fillRect(0, 0, 4, 512);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; scene.background = tex;
  scene.fog = new THREE.Fog(0xf1e1bf, 15, 36);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshLambertMaterial({ color: 0xecd8ad })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(1.15, 40), new THREE.MeshBasicMaterial({ color: 0x8a6a3a, transparent: true, opacity: 0.16, depthWrite: false }));
  sh.rotation.x = -Math.PI / 2; sh.position.y = 0.02; sh.scale.set(1, 0.7, 1); scene.add(sh);
}
