// 12/15 오늘의 소설 구절 김동인 「배따라기」: 봄날 대동강 언덕 소나무 숲. 흰 옷 뱃사람(바위에 앉아 강 쪽 -z, rot 0.3)이 노래하고, 양복 차림 젊은이(뒤 오른쪽, rot 0.6)가 귀를 기울인다. 강 위 돛단배 둘이 천천히 흔들리며 감, 새, 소나무 가지 흔들림. 카메라 고정(인물 뒤 비스듬히)
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece6, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'shore', seed: 1502 });
  K.ground(scene, { color: '#e2ded2', line: '#d8d4c8', tiles: 5, repeat: 5 });
  // 강물(앞쪽 언덕 아래)
  const river = new THREE.Mesh(new THREE.PlaneGeometry(80, 30), K.lam(0xdcdad3)); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.02, -20); scene.add(river);
  for (let i = 0; i < 6; i++) K.line([[-12 + i * 4, 0.05, -10 - i], [-9 + i * 4, 0.05, -10 - i]], scene);
  // 돛단배
  const boats = [[-6, -16], [7, -22]].map(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); K.box(2.6, 0.4, 0.8, 0x45443f, 0, 0.25, 0, g); K.cyl(0.05, 0.05, 3.2, 0x2e2e2c, 0, 1.9, 0, g, 6); const sail = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.0, 2.6, 3), K.lam(0xf2f0ea))); sail.scale.z = 0.08; sail.position.set(0.55, 2.0, 0); g.add(sail); return [g, x, i]; });
  // 소나무들
  const pines = []; [[-4.5, -1.5, 1.2], [4.8, -2.5, 1.4], [-6.5, -4.5, 1.0]].forEach(([x, z, s]) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); K.cyl(0.18, 0.28, 4.2, 0x45443f, 0, 2.1, 0, g, 8); [[0.8, 3.6], [-0.7, 4.3], [0.4, 4.9]].forEach(([dx, y]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.0, 10, 6), K.lam(0x6e6a62)), 60); m.scale.set(1.3, 0.4, 0.9); m.position.set(dx, y, 0); g.add(m); }); pines.push(g); });
  // 바위
  const rock = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.9), K.lam(0x8a867e)), 30); rock.scale.set(1.3, 0.7, 1.0); rock.position.set(-0.6, 0.5, -0.4); scene.add(rock);
  [[1.6, 0.2], [-2.4, 0.6]].forEach(([x, z]) => { const r = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.4), K.lam(0xa8a59d)), 30); r.scale.y = 0.6; r.position.set(x, 0.2, z); scene.add(r); });
  // 진달래 덤불
  [[2.6, -1.0], [-3.0, 0.8]].forEach(([x, z]) => { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.6, 10, 6), K.lam(0xbcb9b1)), 50); b.scale.y = 0.6; b.position.set(x, 0.35, z); scene.add(b); });
  // 뱃사람(바위에 앉음): 흰 옷, 망건
  const S = K.person(scene, { x: -0.6, z: -0.3, rot: 0.3, coat: 0xf2f0ea, outfit: 'jeogori', pants: 0xe8e6e0, hair: 'topknot', beard: 'mustache', eyes: 'closed', brows: 'worried', mouth: 'open', seed: 15021 });
  // 젊은이(양복, 서서 듣는다)
  const Y = K.person(scene, { x: 2.3, z: 0.9, rot: 1.0, coat: 0x45443f, outfit: 'suit', pants: 0x2e2e2c, hair: 'short', eyes: 'wide', brows: 'up', mouth: 'small', seed: 15022 });
  const bird = K.bird(scene, { cx: 0, cy: 7, cz: -14, rx: 5, rz: 2, s: 0.8 });
  cam.position.set(-5.2, 2.8, 4.6); cam.lookAt(0.6, 1.6, -0.9);
  return (t, ph) => {
    S.pose({ bob: -1.0, headPitch: -0.2 + 0.08 * Math.sin(ph * 2), headYaw: 0.1 * Math.sin(ph), armL: { fwd: 0.5, out: 0.2, elbow: 1.2 }, armR: { fwd: 0.7 + 0.35 * K.win(ph, 0.2, 0.7), out: 0.5, elbow: 0.6 } });
    Y.pose({ headYaw: 0.1 + 0.1 * Math.sin(ph), headTilt: 0.15, armL: { fwd: 0.15, elbow: 0.3 }, armR: { fwd: 1.2, out: 0.1, elbow: 1.9 } });
    boats.forEach(([g, x, i]) => { g.position.x = x + 0.6 * Math.sin(ph + i); g.rotation.z = 0.05 * Math.sin(ph * 2 + i); });
    pines.forEach((g, i) => { g.rotation.z = 0.015 * Math.sin(ph + i); });
    bird.update(ph);
  };
}
