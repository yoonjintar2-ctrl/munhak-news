// 12/15 오늘의 사나이 장 가뱅(3D 삽화, 실제 인물 아님·얼굴 세부·표식 없음): 늦겨울 진창길. 가죽 재킷·전차모 차림 전차장(rot π, 정면 — 정지 컷 확인)이 구축전차(열린 포탑) 앞에 서서 곁에 섰다. 뒤로 부서진 돌담·헐벗은 나무, 안테나 흔들림, 진눈깨비. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xefede7, fog: [0xebe9e3, 25, 90], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1511 });
  K.ground(scene, { color: '#d8d3c6', line: '#cec9bc', tiles: 4, repeat: 4 });
  // 바퀴 자국
  [-1.2, 1.2].forEach(x => K.box(0.5, 0.01, 14, 0xb5b0a3, x + 1.5, 0.01, -2, scene));
  // 구축전차(무표식): 차체·궤도·열린 포탑·포신 — 진행 방향 없음(정지), 포신은 왼쪽 앞
  const tank = new THREE.Group(); tank.position.set(2.6, 0, -3.2); tank.rotation.y = 0.35; scene.add(tank);
  [-1.25, 1.25].forEach(z => { K.box(4.8, 0.9, 0.6, 0x2e2e2c, 0, 0.5, z, tank); for (let i = 0; i < 6; i++) K.cyl(0.32, 0.32, 0.62, 0x45443f, -2.0 + i * 0.8, 0.42, z, tank, 12).rotation.x = Math.PI / 2; });
  K.box(4.6, 0.9, 2.0, 0x6e6a62, 0, 1.25, 0, tank); const glacis = K.box(1.2, 0.9, 2.0, 0x6e6a62, -2.6, 1.1, 0, tank); glacis.rotation.z = -0.6;
  const tur = new THREE.Group(); tur.position.set(0.2, 1.75, 0); tank.add(tur); tur.rotation.y = -2.4; K.cyl(1.0, 1.15, 0.9, 0x55534e, 0, 0.45, 0, tur, 6);
  const gun = K.cyl(0.11, 0.11, 3.6, 0x2e2e2c, -2.4, 0.55, 0, tur, 8); gun.rotation.z = Math.PI / 2;
  const ant = new THREE.Group(); ant.position.set(1.6, 1.7, -0.8); tank.add(ant); K.cyl(0.015, 0.02, 2.6, 0x1e1e1e, 0, 1.3, 0, ant, 4);
  // 부서진 돌담
  for (let i = 0; i < 7; i++) { const h = 0.4 + ((i * 37) % 5) * 0.15; K.box(0.7, h, 0.5, i % 2 ? 0x8a867e : 0xa8a59d, -5.2 + i * 0.72, h / 2, -5.5, scene); }
  // 헐벗은 나무
  [[-4.2, -7], [5.2, -8]].forEach(([x, z]) => { K.cyl(0.15, 0.25, 4.2, 0x45443f, x, 2.1, z, scene, 7); [[0.5, 3.6, 0.7], [-0.6, 3.1, -0.6], [0.1, 4.2, 0.2]].forEach(([a, b, r]) => { const br = K.cyl(0.04, 0.07, 1.5, 0x45443f, x + a * 0.5, b, z, scene, 5); br.rotation.z = r; }); });
  // 기름통 두 개
  K.cyl(0.32, 0.32, 0.9, 0x55534e, -2.6, 0.45, -1.6, scene, 12); K.cyl(0.32, 0.32, 0.9, 0x45443f, -2.0, 0.45, -2.2, scene, 12);
  // 전차장
  const A = K.athlete(scene, { x: -0.6, z: 0.8, rot: Math.PI, kind: 'soldier', top: 0x45443f, bottom: 0x55534e, scale: 1.0 });
  const helm = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x2e2e2c)), 30); helm.position.y = 0.12; A.headG.add(helm);
  [-1, 1].forEach(s => { const flap = K.box(0.12, 0.3, 0.25, 0x2e2e2c, s * 0.38, -0.05, 0, A.headG); });
  // 진눈깨비
  const sleet = []; for (let i = 0; i < 36; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.035, 5, 4), K.flat(0x6e6a62)); scene.add(s); sleet.push([s, (i * 0.618) % 1, -4 + (i * 1.37) % 8, -3 + (i * 0.71) % 6]); }
  cam.position.set(-0.4, 2.7, 10.0); cam.lookAt(-0.2, 2.2, -0.6);
  return (t, ph) => {
    A.pose({ headYaw: 0.12 * Math.sin(ph), headPitch: 0.02, armR: { fwd: 0.6, out: 0.5, elbow: 0.4 }, armL: { fwd: 0.3, out: 0.2, elbow: 1.4 + 0.15 * Math.sin(ph) }, legL: { fwd: 0.05 }, legR: { fwd: -0.05 } });
    ant.rotation.z = 0.12 * Math.sin(ph * 2); ant.rotation.x = 0.05 * Math.cos(ph * 2);
    sleet.forEach(([s, k, x, z]) => { const p = ((t / 3) + k) % 1; s.position.set(x + 0.9 * p, 6.5 - p * 6.5, z); });
  };
}
