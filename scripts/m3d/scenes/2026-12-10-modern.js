// 12/10 「비둘기」 대표: 파리 낡은 건물 꼭대기 층 좁은 복도. 오른쪽 방문을 반쯤 연 조끼 차림 사내(rot π+0.9 → 오른쪽 앞… 아래 비둘기 쪽 보도록 headYaw)가 굳어 서 있고, 복도 바닥에 비둘기가 고개를 까딱인다. 붉은 타일 바닥, 천장 창 빛, 끝에 공동 화장실 문. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 25, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1316 });
  K.ground(scene, { color: '#d4ccc0', line: '#c8c0b4', tiles: 10, repeat: 8 });
  // 복도 양 벽
  K.box(0.2, 3.4, 18, 0xd8d6ce, -2.2, 1.7, 0, scene); K.box(0.2, 3.4, 18, 0xd8d6ce, 2.2, 1.7, 0, scene);
  // 왼쪽 벽 문 둘
  [-1.5, -5.5].forEach(z => K.box(0.08, 2.2, 1.0, 0x8a867e, -2.08, 1.1, z, scene));
  // 끝 화장실 문
  K.box(4.4, 3.4, 0.2, 0xc8c6be, 0, 1.7, -9, scene); K.box(1.0, 2.2, 0.08, 0x6e6a62, 0, 1.1, -8.88, scene);
  // 천장 창 빛
  const sky = K.box(1.2, 0.05, 1.6, 0xfbfaf6, 0, 3.38, -3.5, scene);
  // 오른쪽 방문(열림)
  const door = new THREE.Group(); door.position.set(2.1, 0, 0.2); scene.add(door); K.box(0.06, 2.2, 1.0, 0x6e6a62, 0, 1.1, -0.5, door); door.rotation.y = -1.0;
  // 사내
  const P = K.person(scene, { x: 1.3, z: 0.0, rot: Math.PI / 2 + 0.6, coat: 0x45443f, outfit: 'vest', sleeve: 0xeeece6, pants: 0x55534e, hair: 'short', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 12215 });
  // 비둘기
  const pg = new THREE.Group(); pg.position.set(-0.2, 0, -0.6); pg.rotation.y = 0.6; scene.add(pg);
  const body = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 9), K.lam(0x8a867e)), 40); body.scale.set(0.8, 0.8, 1.3); body.position.y = 0.3; pg.add(body);
  const head = new THREE.Group(); head.position.set(0, 0.5, 0.2); pg.add(head); const hd = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), K.lam(0x6e6a62)), 40); head.add(hd);
  const beak = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 6), K.lam(0x2e2e2c)), 30); beak.rotation.x = Math.PI / 2; beak.position.z = 0.12; head.add(beak);
  [0.08, -0.08].forEach(x => K.box(0.02, 0.18, 0.02, 0x2e2e2c, x, 0.09, 0, pg));
  const tail = K.box(0.18, 0.04, 0.25, 0x55534e, 0, 0.32, -0.32, pg);
  // 바닥 얼룩
  [[0.2, -0.2], [-0.5, -0.1]].forEach(([x, z]) => K.cyl(0.08, 0.08, 0.01, 0x6e6a62, x, 0.02, z, scene, 8));
  cam.position.set(-0.7, 2.3, 7.0); cam.lookAt(0.2, 1.1, -1.2);
  return (t, ph) => {
    const k = K.win(ph, 0.2, 0.5);
    P.pose({ lean: 0.1 * k, headPitch: -0.45, headYaw: 0.1, armR: { fwd: 0.5 + 0.25 * k, out: 0.2, elbow: 1.2 }, armL: { fwd: 0.4, out: 0.1, elbow: 0.3 } });
    const b = Math.sin(ph * 4);
    head.position.z = 0.2 + 0.06 * b; head.rotation.y = 0.3 * Math.sin(ph * 2);
    pg.rotation.y = 0.6 + 0.15 * Math.sin(ph);
    tail.rotation.x = 0.1 * Math.sin(ph * 4);
    sky.material.color.setScalar(0.96 + 0.03 * Math.sin(ph));
  };
}
