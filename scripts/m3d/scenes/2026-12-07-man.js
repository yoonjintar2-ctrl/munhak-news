// 12/7 오늘의 사나이 스티브 매퀸(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 사막 흙길. 가죽 재킷 사내가 정면(rot π)을 보고 낡은 오프로드 오토바이 곁에 서서 왼손으로 핸들을 잡고 있다(오토바이는 멈춰 있음, 앞바퀴 오른쪽 +x). 뒤로 선인장·나무 울타리·먼 바위산, 흙먼지 흐름·손수건 끝 흔들림. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xeceae4, 30, 110], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#e2ded2', line: '#d6d2c6', tiles: 4, repeat: 4 });
  // 먼 바위산(메사)
  [[-14, -40, 10, 6], [10, -45, 14, 8], [26, -38, 7, 5]].forEach(([x, z, w, h]) => K.box(w, h, 5, 0xc8c6be, x, h / 2, z, scene));
  // 울타리
  for (let i = 0; i < 10; i++) K.box(0.15, 1.2, 0.15, 0x6e6a62, -7 + i * 1.6, 0.6, -6, scene);
  K.box(16, 0.1, 0.08, 0x55534e, 0.2, 1.0, -6, scene); K.box(16, 0.1, 0.08, 0x55534e, 0.2, 0.5, -6, scene);
  // 선인장
  [[-4.5, -3.5], [5, -4.5]].forEach(([x, z]) => { K.cyl(0.3, 0.35, 2.6, 0x55534e, x, 1.3, z, scene, 10); K.cyl(0.18, 0.18, 0.9, 0x55534e, x + 0.5, 1.6, z, scene, 8); K.cyl(0.18, 0.18, 0.7, 0x55534e, x - 0.5, 1.9, z, scene, 8); });
  // 오토바이(앞 +x)
  const bike = new THREE.Group(); bike.position.set(1.4, 0, -0.4); scene.add(bike);
  const wheel = (x) => { const w = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.14, 8, 24), K.lam(0x1e1e1e)), 40); w.position.set(x, 0.62, 0); bike.add(w); K.cyl(0.08, 0.08, 0.2, 0x8a867e, x, 0.62, 0, bike, 8).rotation.x = Math.PI / 2; };
  wheel(-1.1); wheel(1.1);
  const fr = K.box(1.6, 0.18, 0.18, 0x45443f, 0, 1.05, 0, bike); fr.rotation.z = -0.15;
  K.box(0.9, 0.35, 0.4, 0x2e2e2c, 0.25, 1.35, 0, bike); K.box(0.9, 0.12, 0.35, 0x1e1e1e, -0.45, 1.3, 0, bike);
  K.box(0.5, 0.45, 0.4, 0x6e6a62, 0, 0.75, 0, bike);
  const fork = K.box(0.1, 1.1, 0.1, 0x8a867e, 0.95, 1.05, 0, bike); fork.rotation.z = -0.3;
  K.box(0.08, 0.08, 0.9, 0x2e2e2c, 0.75, 1.7, 0, bike);
  K.cyl(0.07, 0.07, 1.0, 0x8a867e, -0.3, 0.75, 0.25, bike, 8).rotation.z = Math.PI / 2;
  // 사내
  const P = K.person(scene, { x: -0.6, z: 0.4, rot: Math.PI, coat: 0x2e2e2c, outfit: 'coat', pants: 0x55534e, hair: 'short', eyes: 'narrow', brows: 'flat', mouth: 'line', scarf: 0xe6e4de, seed: 12094 });
  // 흙먼지
  const dust = []; for (let i = 0; i < 40; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.08 + (i % 3) * 0.04, 6, 5), K.lam(0xe8e6de)), 60); scene.add(m); dust.push({ m, k: (i * 0.618) % 1, y: 0.2 + (i * 0.29) % 1.6, z: -3 + (i * 1.7) % 5 }); }
  cam.position.set(0.2, 2.4, 9.2); cam.lookAt(0.2, 1.7, -0.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ headYaw: 0.12 * Math.sin(ph), headPitch: 0.02, torsoYaw: -0.08, armR: { fwd: 0.15, out: 0.1, elbow: 0.3 }, armL: { fwd: 0.6, out: -0.25, elbow: 0.5 } });
    dust.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-8 + p * 16, o.y + p * 0.4, o.z); o.m.scale.setScalar(0.6 + p); });
  };
}
