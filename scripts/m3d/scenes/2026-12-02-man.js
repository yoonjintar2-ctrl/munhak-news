// 12/2 오늘의 사나이 아베베 비킬라(3D 삽화, 실제 인물 아님): 해 질 녘 로마 돌길. 맨발 마라톤 선수(진한 러닝셔츠)가 카메라 쪽(rot π)으로 달려오고, 길 양옆 횃불(불꽃 흔들림)·줄 뒤 관중 손 흔듦, 뒤에 커다란 개선문 아치. 진행 방향 +z(카메라 쪽), 선수 rot π. 세로 720×860, 얼굴 세부 없음
export const secs = 3;
export const opts = { bg: 0xdedcd6, fog: [0xdad8d2, 35, 110], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#c8c4bb', line: '#b8b4ab', tiles: 10, repeat: 8 });
  K.box(5, 0.04, 60, 0xb8b4ab, 0, 0.02, -15, scene);
  // 개선문
  const ax = 0, az = -22;
  K.box(3.2, 9, 3, 0xb0aca4, ax - 4.6, 4.5, az, scene); K.box(3.2, 9, 3, 0xb0aca4, ax + 4.6, 4.5, az, scene); K.box(12.4, 3.4, 3, 0xa8a49c, ax, 10.7, az, scene); K.box(13, 0.5, 3.4, 0x8a8782, ax, 12.6, az, scene);
  [-5.6, -3.6, 3.6, 5.6].forEach(x => K.cyl(0.3, 0.3, 7, 0x8a8782, ax + x, 3.5, az + 1.6, scene, 10));
  const arch = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.3, 6, 20, Math.PI), K.lam(0x8a8782)); arch.position.set(ax, 6.2, az + 1.55); scene.add(arch);
  // 길가 횃불 + 줄 + 관중
  const flames = [];
  [-1, 1].forEach(sd => { for (let i = 0; i < 4; i++) { const z = 2 - i * 5; K.cyl(0.08, 0.1, 2.6, 0x2a2a28, sd * 3.4, 1.3, z, scene, 6); K.cyl(0.2, 0.12, 0.3, 0x45443f, sd * 3.4, 2.7, z, scene, 8); const f = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.6, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); f.position.set(sd * 3.4, 3.1, z); scene.add(f); flames.push(f); }
    K.box(0.05, 0.05, 20, 0x45443f, sd * 3.9, 1.0, -6, scene); });
  const crowd = []; [-1, 1].forEach(sd => { for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.position.set(sd * (4.6 + r * 0.9), 0, 1.5 - i * 2.2 - r * 0.6); scene.add(g); const c = [0x6e6c66, 0x55534e, 0x8a8782][(i + r) % 3];
    const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 0.9, 4, 8), K.lam(c)); b.position.y = 1.0; g.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), K.lam(0xdcd6ce)); h.position.y = 1.85; g.add(h);
    if ((i + r) % 2 === 0) { const a = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 4), K.lam(0xdcd6ce)); a.position.set(-sd * 0.2, 2.3, 0); g.add(a); crowd.push({ a, k: i * 0.9 + r + sd }); } } });
  // 선수: 러너, 맨발(신발을 피부색으로)
  const skin = 0x8a7f74;
  const A = K.athlete(scene, { x: 0, z: 2.0, rot: Math.PI, kind: 'runner', skin, top: 0x2a2a28, bottom: 0x3a3936, scale: 1.0 });
  A.root.traverse(m => { if (m.isMesh && m.geometry.type === 'BoxGeometry' && m.material.color && m.material.color.getHex() === 0x1a1a1a) m.material.color.set(skin); });
  cam.position.set(0.6, 3.4, 14.5); cam.lookAt(0, 3.4, 0);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    A.pose({ lean: 0.1, bob: 0.12 * Math.abs(s), armL: { fwd: 0.9 * s, elbow: 1.5 }, armR: { fwd: -0.9 * s, elbow: 1.5 }, legL: { fwd: -0.7 * s, knee: 0.5 + 0.5 * Math.max(0, s) }, legR: { fwd: 0.7 * s, knee: 0.5 + 0.5 * Math.max(0, -s) } });
    flames.forEach((f, i) => { f.scale.set(1 + 0.15 * Math.sin(ph * 6 + i), 1 + 0.3 * Math.sin(ph * 8 + i * 1.7), 1); f.rotation.z = 0.15 * Math.sin(ph * 4 + i); });
    crowd.forEach(o => { o.a.position.y = 2.3 + 0.2 * Math.sin(ph * 4 + o.k); o.a.position.x += 0; });
  };
}
