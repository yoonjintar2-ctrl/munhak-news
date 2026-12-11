// 12/12 문학 한술 가지 요리 가상(『홍루몽』): 붉은 칠 탁자 위 청화 자기 접시에 잘게 썬 가지·버섯·죽순 버무림 소복, 상아 젓가락 한 벌, 작은 술잔·술병. 뒤로 둥근 달창(밖 대나무 흔들림)·매달린 등롱 흔들림·김 오름. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1230 });
  K.ground(scene, { color: '#dcd6c6', line: '#d2ccbc', tiles: 6, repeat: 6 });
  K.box(9, 3.8, 0.2, 0xe4e1d8, 0, 1.9, -3, scene);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.05, 32), K.lam(0x45443f)); ring.position.set(1.4, 2.3, -2.88); scene.add(ring); const hole = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), K.lam(0xf6f4ee)); hole.position.set(1.4, 2.3, -2.89); scene.add(hole);
  const bam = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(0.9 + i * 0.33, 1.5, -2.92); scene.add(g); K.box(0.04, 1.3, 0.01, 0x8a867e, 0, 0.65, 0, g); K.box(0.25, 0.06, 0.01, 0x8a867e, 0.1, 1.1, 0, g); bam.push(g); }
  const lan = new THREE.Group(); lan.position.set(-1.6, 3.3, -2.2); scene.add(lan); K.box(0.02, 0.4, 0.02, 0x2e2e2c, 0, -0.2, 0, lan); const lb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), K.lam(0xd8d6ce)), 40); lb.scale.y = 1.2; lb.position.y = -0.7; lan.add(lb); K.box(0.03, 0.3, 0.03, 0x2e2e2c, 0, -1.15, 0, lan);
  // 탁자
  K.box(4.2, 0.14, 2.4, 0x55534e, 0, 1.2, -0.2, scene); [[-1.9, -1.2], [1.9, -1.2], [-1.9, 0.8], [1.9, 0.8]].forEach(([x, z]) => K.box(0.14, 1.2, 0.14, 0x45443f, x, 0.6, z, scene));
  // 접시와 가상
  K.cyl(0.75, 0.55, 0.1, 0xf6f4ee, 0, 1.33, 0, scene, 24); const rim = new THREE.Mesh(new THREE.RingGeometry(0.55, 0.65, 24), K.lam(0x45443f)); rim.rotation.x = -Math.PI / 2; rim.position.set(0, 1.39, 0); scene.add(rim);
  const pile = new THREE.Group(); pile.position.set(0, 1.38, 0); scene.add(pile); for (let i = 0; i < 40; i++) { const a = i * 2.4, r = 0.45 * Math.sqrt((i % 20) / 20), y = (i < 20 ? 0.04 : 0.13); K.box(0.11, 0.08, 0.11, [0x45443f, 0x6e6a62, 0x55534e, 0x8a867e][i % 4], Math.cos(a) * r, y, Math.sin(a) * r, pile); }
  K.box(0.9, 0.03, 0.03, 0xf2f0ea, 1.05, 1.3, 0.5, scene); K.box(0.9, 0.03, 0.03, 0xf2f0ea, 1.05, 1.3, 0.58, scene);
  K.cyl(0.13, 0.09, 0.14, 0xf6f4ee, -1.0, 1.34, 0.4, scene, 14); K.cyl(0.12, 0.2, 0.5, 0xd8d6ce, -1.5, 1.52, -0.5, scene, 14); K.cyl(0.05, 0.08, 0.2, 0xd8d6ce, -1.5, 1.86, -0.5, scene, 10);
  K.cyl(0.3, 0.25, 0.12, 0xe8e6de, 1.3, 1.33, -0.7, scene, 18);
  const steam = []; for (let i = 0; i < 6; i++) { const s = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), K.lam(0xfbfaf6)), 10); scene.add(s); steam.push([s, i / 6]); }
  cam.position.set(0, 3.2, 4.6); cam.lookAt(0, 1.4, -0.4);
  return (t, ph) => {
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(0.12 * Math.sin(ph * 2 + i), 1.55 + f * 1.1, 0.05 * Math.cos(ph + i)); s.scale.setScalar(0.4 + 0.8 * f); });
    lan.rotation.z = 0.08 * Math.sin(ph); bam.forEach((g, i) => { g.rotation.z = 0.06 * Math.sin(ph + i); });
  };
}
