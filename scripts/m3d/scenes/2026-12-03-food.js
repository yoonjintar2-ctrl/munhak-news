// 12/3 문학 한술 「서울, 1964년 겨울」 군참새: 겨울밤 포장마차 안 나무 판대. 접시에 대꼬치에 꿴 작은 통참새구이 넷(진한 갈색), 어묵 꼬치가 꽂힌 국물 냄비(김 오름), 소주잔 둘·양은 주전자, 카바이드 등(불꽃 흔들림), 천막 자락 펄럭임, 바깥 어두운 거리와 눈발. 사람 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xd2d0ca, fog: [0xcecac4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#c0bcb2', line: '#b6b2a8', tiles: 6, repeat: 4 });
  // 천막: 뒤 벽(밝은 천) + 양옆 자락 + 지붕
  K.box(16, 8, 0.1, K.lam(0xd8d4cc), 0, 4, -6, scene);
  const flapL = K.box(0.1, 6, 3.4, K.lam(0xc8c4bc), -6.5, 4.2, -3.2, scene), flapR = K.box(0.1, 6, 3.4, K.lam(0xc8c4bc), 6.5, 4.2, -3.2, scene);
  K.box(14, 0.1, 7, K.lam(0xbab6ae), 0, 7.3, -2.6, scene);
  // 뒤 천막 틈으로 보이는 바깥 밤거리 + 눈
  const out = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.4), K.flat(0x2a2a2e)); out.position.set(-3.2, 4.4, -5.9); scene.add(out);
  const snow = []; for (let i = 0; i < 14; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), K.flat(0xffffff)); scene.add(f); snow.push({ f, x: -4.6 + (i * 0.23) % 2.9, k: (i * 0.173) % 1 }); }
  // 판대(카운터)
  K.box(9, 0.3, 2.6, 0x8a8782, 0, 2.4, -2.4, scene); K.box(9, 2.25, 2.4, 0x55534e, 0, 1.12, -2.4, scene); K.line([[-4.5, 2.56, -1.1], [4.5, 2.56, -1.1]], scene);
  // 접시 + 참새 꼬치 넷
  K.cyl(0.95, 0.8, 0.1, 0xf2f0ea, -0.8, 2.6, -1.9, scene, 24);
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group(); g.position.set(-1.3 + i * 0.33, 2.72, -1.9 + (i % 2) * 0.12); g.rotation.y = 0.5 + i * 0.08; scene.add(g);
    K.cyl(0.02, 0.02, 1.6, 0xb0aca4, 0, 0, 0, g, 4).rotation.x = Math.PI / 2;
    const body = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), K.lam(0x3a3632)), 40); body.scale.set(0.8, 0.75, 1.35); body.position.z = -0.25; g.add(body);
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), K.lam(0x2e2a26)); hd.position.z = -0.52; g.add(hd);
    [-1, 1].forEach(sd => { const w = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), K.lam(0x2a2622)); w.scale.set(0.5, 0.4, 1.3); w.position.set(sd * 0.12, 0.03, -0.22); g.add(w); });
  }
  // 국물 냄비 + 어묵 꼬치 + 김
  K.cyl(1.0, 0.9, 0.7, 0x8a8782, 2.2, 2.9, -2.6, scene, 20); const soup = new THREE.Mesh(new THREE.CircleGeometry(0.92, 20), K.lam(0xa8a49c)); soup.rotation.x = -Math.PI / 2; soup.position.set(2.2, 3.2, -2.6); scene.add(soup);
  for (let i = 0; i < 6; i++) { const a = i * 1.05; const sk = K.cyl(0.02, 0.02, 1.4, 0xb0aca4, 2.2 + Math.cos(a) * 0.55, 3.5, -2.6 + Math.sin(a) * 0.55, scene, 4); sk.rotation.z = Math.cos(a) * 0.35; sk.rotation.x = -Math.sin(a) * 0.35; const fc = K.box(0.28, 0.4, 0.08, 0xd2cdc2, 0, -0.3, 0, sk); }
  const steam = []; for (let i = 0; i < 7; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(p); steam.push({ p, k: i / 7, dx: (i % 3 - 1) * 0.3 }); }
  // 소주잔 둘 + 주전자 + 젓가락통
  [[0.6, -1.5], [1.0, -1.3]].forEach(([x, z]) => K.cyl(0.12, 0.09, 0.25, 0xe8e6e0, x, 2.68, z, scene, 10));
  K.cyl(0.32, 0.4, 0.55, 0xbab6ae, -2.8, 2.83, -2.5, scene, 14); const spout = K.cyl(0.04, 0.07, 0.5, 0xbab6ae, -2.4, 2.95, -2.5, scene, 6); spout.rotation.z = -0.9; const hnd = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.03, 4, 12, Math.PI), K.lam(0x45443f)); hnd.position.set(-2.8, 3.1, -2.5); scene.add(hnd);
  K.cyl(0.15, 0.15, 0.4, 0x45443f, -3.6, 2.75, -2.9, scene, 8); for (let i = 0; i < 5; i++) K.cyl(0.015, 0.015, 0.7, 0xd8d6d0, -3.65 + i * 0.03, 3.05, -2.9, scene, 3);
  // 카바이드 등(매달림)
  const lamp = new THREE.Group(); lamp.position.set(0.6, 7.2, -2.0); scene.add(lamp); K.cyl(0.015, 0.015, 1.8, 0x1e1e1e, 0, -0.9, 0, lamp, 4); K.cyl(0.18, 0.22, 0.5, 0x45443f, 0, -2.0, 0, lamp, 10);
  const fl = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.4, 8), K.flat(0xffffff)); fl.position.y = -1.55; lamp.add(fl);
  cam.position.set(0.4, 4.4, 2.0); cam.lookAt(0.3, 2.8, -2.3);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(2.2 + o.dx + 0.15 * Math.sin(p * 7 + o.k * 5), 3.4 + p * 2.2, -2.6); o.p.scale.setScalar(0.6 + p * 1.5); o.p.material.opacity = 0.75 * (1 - p); });
    fl.scale.set(1 + 0.15 * Math.sin(ph * 7), 1 + 0.3 * Math.sin(ph * 5 + 1), 1); lamp.rotation.z = 0.04 * s;
    flapL.rotation.y = 0.08 * Math.sin(ph * 2); flapR.rotation.y = -0.08 * Math.sin(ph * 2 + 1);
    snow.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(o.x + 0.1 * Math.sin(p * 9), 6.0 - p * 3.3, -5.85); });
  };
}
