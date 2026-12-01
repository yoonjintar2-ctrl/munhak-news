// 12/2 「이생규장전」 장면③(after 5): 달빛 아래 불탄 집터. 기울고 부러진 기둥·무너진 지붕 조각 곁에 선비(갓·도포)가 고개 숙여 기대 섰다가 돌아보고, 소복(흰 저고리·치마) 여인이 다가와 손을 내민다. 안개(motes)·마른 풀 흔들림·달. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xcac8c2, fog: [0xc6c4be, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1443, night: true });
  K.ground(scene, { color: '#bcb8ae', line: '#b2aea4', tiles: 5, repeat: 5 });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.3, 32), new THREE.MeshBasicMaterial({ color: 0xffffff })); moon.position.set(8, 12, -32); scene.add(moon);
  // 무너진 누각: 기단, 서 있는 기둥 1, 기운 기둥 2, 쓰러진 들보, 기와 조각
  K.box(6, 0.7, 4, 0x8a8782, -2.5, 0.35, -3.5, scene);
  K.cyl(0.18, 0.2, 4.4, 0x2a2a28, -0.6, 2.9, -1.8, scene, 8);
  const p2 = K.cyl(0.16, 0.18, 3.2, 0x1e1e1e, -4.6, 2.0, -5.0, scene, 8); p2.rotation.z = 0.5;
  const p3 = K.cyl(0.16, 0.18, 2.0, 0x1e1e1e, -4.2, 1.6, -2.0, scene, 8); p3.rotation.x = 0.3;
  const beam = K.box(5.0, 0.3, 0.3, 0x2a2a28, -2.8, 0.9, -2.6, scene); beam.rotation.z = -0.25; beam.rotation.y = 0.3;
  for (let i = 0; i < 8; i++) { const t = K.box(0.6, 0.12, 0.5, 0x45443f, -5 + (i * 0.9) % 5.2, 0.76 + (i % 3) * 0.05, -4.6 + (i * 0.7) % 2.6, scene); t.rotation.set(i * 0.4, i, i * 0.2); }
  // 돌담 조각, 우물
  for (let i = 0; i < 4; i++) K.box(1.6, 1.2 - (i % 2) * 0.5, 0.7, 0x8a8782, 3 + i * 1.6, 0.6, -6, scene);
  K.cyl(0.9, 0.9, 1.0, 0x8a8782, 5.2, 0.5, -2.5, scene, 16); K.cyl(0.7, 0.7, 1.02, 0x2a2a28, 5.2, 0.52, -2.5, scene, 16);
  // 마른 풀
  const grass = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); g.position.set(-6 + (i * 0.93) % 12, 0, 1.5 + (i % 4) * 0.6); scene.add(g); K.line([[0, 0, 0], [0.1, 0.9, 0]], g); K.line([[0, 0, 0], [-0.15, 0.7, 0]], g); grass.push(g); }
  const fog = K.motes(scene, { n: 30, box: [20, 3, 8], z0: -3, size: 0.2 });
  const S = K.person(scene, { x: -0.3, z: -0.9, rot: Math.PI / 2 + 0.6, coat: 0xd8d4cc, outfit: 'durumagi', hair: 'gat', eyes: 'narrow', brows: 'worried', mouth: 'frown', seed: 14431 });
  const W = K.person(scene, { x: 2.4, z: 0.2, rot: Math.PI / 2 + 1.0, coat: 0xfbfaf6, outfit: 'jeogori', skirt: 'chima', skirtC: 0xe8e6e0, hair: 'bun', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 14432, scale: 0.88 });
  cam.position.set(1.2, 3.4, 9.4); cam.lookAt(0.4, 2.4, -1.2);
  return (t, ph) => {
    const s = Math.sin(ph * 2), turn = K.win(ph, 0.3, 0.9, 0.15);
    S.pose({ lean: 0.2 - 0.15 * turn, headPitch: 0.4 - 0.35 * turn, headYaw: -0.6 * turn, torsoYaw: -0.2 * turn, armR: { fwd: 0.3 + 0.6 * turn, elbow: 0.4 }, armL: { fwd: 0.9, elbow: 1.2, out: -0.2 } });
    W.pose({ bob: 0.04 * s, headTilt: 0.15, armR: { fwd: 1.3 + 0.15 * s, elbow: 0.3, out: 0.05 }, armL: { fwd: 0.3, elbow: 0.3 } });
    W.root.position.x = 2.4 - 0.25 * (1 - Math.cos(ph)) / 2;
    grass.forEach((g, i) => { g.rotation.z = 0.15 * Math.sin(ph * 2 + i * 0.7); });
    fog.update(ph);
  };
}
