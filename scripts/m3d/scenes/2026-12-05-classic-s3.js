// 12/5 「운영전」 장면3: 달밤 궁궐 담. 기와 담에 나무 사다리를 걸고 갓 쓴 젊은 선비 김 진사가 오르고, 아래에서 머리띠 두른 노비 특이 사다리를 붙잡고 둘레를 살핀다. 구름 흐름·소나무 흔들림·등불 흔들림. 밤 장면. 카메라 고정
export const secs = 3;
export const opts = { bg: 0x9a988f, fog: [0x96948b, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1210, night: true });
  K.ground(scene, { color: '#8a877e', line: '#828077', tiles: 6, repeat: 6 });
  // 달 + 구름
  const moon = new THREE.Mesh(new THREE.CircleGeometry(1.6, 28), K.flat(0xffffff)); moon.position.set(5, 11, -30); scene.add(moon);
  const clouds = []; for (let i = 0; i < 3; i++) { const c = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 8), K.lam(0xbab8b0)), 60); c.scale.set(2.2, 0.5, 1); c.position.set(-6 + i * 6, 12 + i, -29); scene.add(c); clouds.push(c); }
  // 높은 기와 담
  K.box(16, 4.2, 0.8, 0xc8c4ba, 0, 2.1, -3.4, scene); K.box(16.6, 0.4, 1.4, 0x3a3a38, 0, 4.35, -3.4, scene);
  for (let i = 0; i < 16; i++) K.cyl(0.12, 0.12, 1.4, 0x2a2a28, -8 + i * 1.05, 4.55, -3.4, scene, 6).rotation.x = Math.PI / 2;
  // 사다리
  const lad = new THREE.Group(); lad.position.set(0, 0, -2.6); lad.rotation.x = -0.22; scene.add(lad);
  [-0.45, 0.45].forEach(x => K.box(0.12, 5.2, 0.12, 0x55534e, x, 2.6, 0, lad)); for (let i = 0; i < 8; i++) K.box(0.9, 0.08, 0.08, 0x55534e, 0, 0.5 + i * 0.6, 0, lad);
  // 소나무 둘
  const pines = []; [[-5.5, -1.5], [6, -1.8]].forEach(([x, z], k) => { K.cyl(0.2, 0.3, 4.5, 0x2a2a28, x, 2.25, z, scene, 8); const g = new THREE.Group(); g.position.set(x, 4.6, z); scene.add(g); [[0, 0, 1.4], [-0.8, -0.6, 1.0], [0.9, -0.5, 1.1]].forEach(([dx, dy, r]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 6), K.lam(0x45443f)), 40); m.scale.y = 0.45; m.position.set(dx, dy, 0); g.add(m); }); pines.push(g); });
  // 등불(담 모퉁이 기둥)
  K.cyl(0.08, 0.08, 2.6, 0x2a2a28, -3.2, 1.3, -2.4, scene, 6); const lamp = new THREE.Group(); lamp.position.set(-3.2, 2.6, -2.4); scene.add(lamp); const lb = K.box(0.4, 0.5, 0.4, 0xf2f0ea, 0, -0.35, 0, lamp);
  // 김 진사(사다리 위, 담 쪽 -z 를 봄)
  const Kj = K.person(scene, { x: 0, z: -2.0, rot: 0, coat: 0xe2ded4, pants: 0x8a867e, outfit: 'durumagi', hair: 'gat', eyes: 'oval', brows: 'up', mouth: 'line', seed: 12101 });
  Kj.root.position.y = 1.7;
  // 특(아래, 사다리 붙잡고 돌아봄)
  const T = K.person(scene, { x: 1.2, z: -1.3, rot: Math.PI / 2 + 0.7, coat: 0x55534e, sleeve: 0x8a867e, pants: 0x3a3a38, outfit: 'vest', hair: 'kerchief', beard: 'goatee', eyes: 'narrow', brows: 'stern', mouth: 'frown', seed: 12102 });
  cam.position.set(3.4, 3.2, 7.2); cam.lookAt(0, 2.6, -2.4);
  return (t, ph) => {
    const s = Math.sin(ph), w = K.win(ph, 0.2, 0.7, 0.12);
    Kj.pose({ lean: 0.15, headYaw: -0.4 * w, armR: { fwd: 2.4 + 0.1 * s, elbow: 0.3 }, armL: { fwd: 2.0 - 0.1 * s, elbow: 0.4 } });
    Kj.root.position.y = 1.7 + 0.1 * Math.sin(ph);
    T.pose({ headYaw: 0.8 * Math.sin(ph), armR: { fwd: 1.2, elbow: 0.4 }, armL: { fwd: 1.1, elbow: 0.5 } });
    clouds.forEach((c, i) => { c.position.x = -6 + i * 6 + 1.2 * Math.sin(ph + i); });
    pines.forEach((g, i) => { g.rotation.z = 0.04 * Math.sin(ph + i); });
    lamp.rotation.z = 0.12 * Math.sin(ph * 2); lb.material.color.setScalar(0.85 + 0.15 * Math.sin(ph * 7));
  };
}
