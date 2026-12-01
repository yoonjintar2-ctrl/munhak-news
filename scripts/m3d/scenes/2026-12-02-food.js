// 12/2 문학 한술 「바베트의 만찬」 메추라기 석관 요리: 19세기 노르웨이 응접실 식탁. 흰 식탁보 위 접시에 바삭한 페이스트리 그릇(관 모양 타원) 속 통메추라기, 포도주잔 셋·은촛대 둘(불꽃 흔들림), 빵 바구니. 창밖 눈 내리는 바닷가 마을 지붕. 김 오름. 사람 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d2cec4', line: '#c8c4ba', tiles: 8, repeat: 3 });
  K.box(30, 10, 0.3, K.flat(0xf0eee8), 0, 5, -5, scene);
  // 창: 밤 바다 마을(지붕 실루엣) + 눈
  const nt = K.canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#a8a6a0'; c.fillRect(0, 0, w, h); c.fillStyle = '#6e6c66'; [[10, 110, 40], [60, 100, 50], [120, 115, 36], [170, 98, 52], [220, 112, 30]].forEach(([x, y, s]) => { c.beginPath(); c.moveTo(x, h); c.lineTo(x, y); c.lineTo(x + s / 2, y - s * 0.5); c.lineTo(x + s, y); c.lineTo(x + s, h); c.fill(); }); c.fillStyle = '#d8d6d0'; c.fillRect(0, 140, w, 20); });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.8), new THREE.MeshBasicMaterial({ map: nt })); win.position.set(0, 5.4, -4.82); scene.add(win);
  K.box(4.7, 0.15, 0.3, 0x55534e, 0, 3.95, -4.75, scene); K.box(4.7, 0.15, 0.2, 0x55534e, 0, 6.85, -4.75, scene); K.box(0.1, 2.9, 0.2, 0x55534e, 0, 5.4, -4.75, scene);
  const flakes = []; for (let i = 0; i < 16; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); flakes.push({ f, x: -2.0 + (i * 0.27) % 4.0, k: (i * 0.137) % 1 }); }
  // 식탁 + 흰 식탁보
  K.box(7.0, 0.12, 3.6, 0xfbfaf6, 0, 1.9, -0.8, scene); K.box(7.0, 0.7, 0.04, 0xf4f3ef, 0, 1.55, 1.0, scene); [[-3.2, -2.3], [3.2, -2.3], [-3.2, 0.7], [3.2, 0.7]].forEach(([x, z]) => K.box(0.18, 1.9, 0.18, 0x45443f, x, 0.95, z, scene));
  // 접시 + 페이스트리 석관 + 메추라기
  K.cyl(1.05, 0.95, 0.08, 0xfbfaf6, 0, 2.0, -0.6, scene, 28); K.cyl(0.8, 0.8, 0.02, 0xd8d4cc, 0, 2.05, -0.6, scene, 28);
  const shell = new THREE.Group(); shell.position.set(0, 2.2, -0.6); scene.add(shell);
  const sh = K.cyl(0.62, 0.55, 0.36, 0xb0aca4, 0, 0, 0, shell, 20); sh.scale.set(1.2, 1, 0.8); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.07, 6, 20), K.lam(0x8a8782)); rim.rotation.x = Math.PI / 2; rim.scale.set(1.2, 0.8, 1); rim.position.y = 0.18; shell.add(rim);
  for (let i = 0; i < 10; i++) K.box(0.03, 0.3, 0.05, 0x6e6c66, 0.7 * Math.cos(i * 0.63), 0, 0.5 * Math.sin(i * 0.63), shell); // 결
  const q = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 10), K.lam(0x55534e)), 50); q.scale.set(1.25, 0.75, 0.9); q.position.set(0, 0.32, 0); shell.add(q);
  [-1, 1].forEach(sd => { const lg = K.cyl(0.05, 0.08, 0.35, 0x45443f, 0.42, 0.42, sd * 0.14, shell, 6); lg.rotation.z = -1.0; });
  // 소스 한 줄, 포도주잔 셋, 촛대 둘, 빵 바구니, 포크·나이프
  const glass = (x, z) => { K.cyl(0.18, 0.12, 0.42, 0xd8d4cc, x, 2.55, z, scene, 12); K.cyl(0.02, 0.02, 0.4, 0xb0aca4, x, 2.15, z, scene, 6); K.cyl(0.15, 0.15, 0.03, 0xb0aca4, x, 1.97, z, scene, 12); K.cyl(0.15, 0.15, 0.12, 0x45443f, x, 2.5, z, scene, 12); };
  glass(1.5, -1.3); glass(-1.6, -1.2); glass(2.3, -0.4);
  const flames = []; [-2.6, 2.7].forEach(x => { K.cyl(0.25, 0.3, 0.08, 0xb0aca4, x, 2.0, -1.8, scene, 12); K.cyl(0.07, 0.09, 1.0, 0x8a8782, x, 2.5, -1.8, scene, 8); K.cyl(0.07, 0.07, 0.6, 0xfbfaf6, x, 3.3, -1.8, scene, 8); const f = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); f.position.set(x, 3.75, -1.8); scene.add(f); flames.push(f); });
  K.cyl(0.5, 0.4, 0.3, 0x6e6c66, -2.2, 2.1, 0.0, scene, 14); for (let i = 0; i < 3; i++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.lam(0xd8d4cc)), 50); b.scale.y = 0.7; b.position.set(-2.4 + i * 0.22, 2.32, -0.05 + (i % 2) * 0.12); scene.add(b); }
  K.box(0.06, 0.03, 0.9, 0x8a8782, 1.25, 1.98, -0.4, scene); K.box(0.08, 0.03, 0.9, 0x8a8782, -1.25, 1.98, -0.4, scene);
  const steam = []; for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(s); steam.push({ s, k: i / 5, x: -0.3 + (i % 3) * 0.3 }); }
  cam.position.set(0, 4.6, 5.6); cam.lookAt(0, 2.3, -1.2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    flames.forEach((f, i) => { f.scale.set(1 + 0.12 * Math.sin(ph * 6 + i), 1 + 0.25 * Math.sin(ph * 8 + i * 2), 1); f.rotation.z = 0.12 * Math.sin(ph * 4 + i); });
    steam.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(o.x + 0.1 * Math.sin(p * 8 + o.k * 5), 2.7 + p * 1.4, -0.6); o.s.scale.setScalar(0.6 + p * 1.6); o.s.material.opacity = 0.7 * (1 - p); });
    flakes.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(o.x + 0.06 * Math.sin(p * 9), 6.7 - p * 2.6, -4.75); });
  };
}
