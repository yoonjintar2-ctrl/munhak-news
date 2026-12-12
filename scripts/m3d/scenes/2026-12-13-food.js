// 12/13 문학 한술 인절미(백석 「여우난골족」): 명절날 시골 큰집 방. 둥근 나무 소반 위 접시에 콩고물 묻힌 네모난 인절미 소복, 조청 종지·젓가락. 곁에 떡메와 나무 안반. 뒤로 창호문 너머 눈 내림, 화로 김 오름. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee7, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1380 });
  K.ground(scene, { color: '#e0dacb', line: '#d6d0c1', tiles: 6, repeat: 6 });
  K.box(9, 3.8, 0.2, 0xe8e5dc, 0, 1.9, -3, scene);
  // 창호문(창살) + 바깥 눈
  K.box(2.8, 2.0, 0.05, 0xf8f7f2, 1.6, 2.2, -2.88, scene); for (let i = 0; i < 5; i++) K.box(0.04, 2.0, 0.04, 0x6e6a62, 0.4 + i * 0.6, 2.2, -2.84, scene); for (let j = 0; j < 4; j++) K.box(2.8, 0.04, 0.04, 0x6e6a62, 1.6, 1.4 + j * 0.53, -2.84, scene);
  const snow = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), K.flat(0x6e6a62)); scene.add(s); snow.push([s, (i * 0.618) % 1, 0.4 + (i * 0.37) % 2.4]); }
  // 소반
  K.cyl(1.1, 1.1, 0.12, 0x6e6a62, 0, 1.0, 0, scene, 28); [0, 1, 2, 3].forEach(k => { const a = k * Math.PI / 2 + 0.4; K.box(0.1, 0.95, 0.1, 0x45443f, 0.75 * Math.cos(a), 0.48, 0.75 * Math.sin(a), scene); });
  K.cyl(0.6, 0.45, 0.08, 0xf6f4ee, -0.1, 1.1, 0.05, scene, 22);
  const pile = new THREE.Group(); pile.position.set(-0.1, 1.16, 0.05); scene.add(pile); let n = 0; [[3, 0.0], [2, 0.18], [1, 0.36]].forEach(([m, y]) => { for (let a = 0; a < m; a++) for (let b = 0; b < m; b++) { K.box(0.22, 0.16, 0.22, [0xc8c5bd, 0xbcb9b1, 0xd2cfc6][n++ % 3], (a - (m - 1) / 2) * 0.25, y + 0.08, (b - (m - 1) / 2) * 0.25, pile); } });
  K.cyl(0.16, 0.12, 0.12, 0xf6f4ee, 0.7, 1.12, 0.35, scene, 14); K.cyl(0.13, 0.13, 0.03, 0x2e2e2c, 0.7, 1.17, 0.35, scene, 14);
  K.box(0.8, 0.03, 0.03, 0x45443f, 0.55, 1.08, -0.4, scene); K.box(0.8, 0.03, 0.03, 0x45443f, 0.55, 1.08, -0.33, scene);
  // 안반과 떡메
  K.box(2.0, 0.25, 1.0, 0x8a867e, -2.8, 0.13, 0.6, scene); const mallet = new THREE.Group(); mallet.position.set(-2.6, 0.5, 0.6); mallet.rotation.z = -0.4; scene.add(mallet); const mh = K.cyl(0.25, 0.25, 0.8, 0x55534e, 0, 0, 0, mallet, 14); mh.rotation.z = Math.PI / 2; K.cyl(0.05, 0.05, 1.6, 0x6e6a62, 0, 0.8, 0, mallet, 6);
  // 화로와 김
  K.cyl(0.4, 0.3, 0.5, 0x45443f, 2.6, 0.25, 0.4, scene, 16); const steam = []; for (let i = 0; i < 6; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), K.lam(0xfbfaf6)), 10); scene.add(s); steam.push([s, i / 6]); }
  cam.position.set(0.2, 3.1, 5.4); cam.lookAt(-0.2, 1.2, -0.4);
  return (t, ph) => {
    snow.forEach(([s, k, x]) => { const p = ((t / 3) + k) % 1; s.position.set(x + 0.15 * Math.sin(ph + k * 6), 3.1 - p * 1.8, -2.95); });
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(2.6 + 0.1 * Math.sin(ph * 2 + i), 0.55 + f * 1.4, 0.4); s.scale.setScalar(0.4 + 0.9 * f); });
    mallet.rotation.z = -0.4 + 0.05 * Math.sin(ph);
  };
}
