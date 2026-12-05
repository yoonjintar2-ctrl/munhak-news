// 12/6 「최척전」 대표: 안남 바닷가 달밤. 배 두 척이 나란히 묶여 있다. 앞 배 위 두루마기 차림 최척이 퉁소를 불고, 건너편 배에서 머리를 묶은 사내 차림 옥영이 뱃전을 붙잡고 돌아본다. 물결·배 흔들림·돛 펄럭·달빛 반짝임. 밤 장면이지만 하늘은 밝은 편으로. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdcdad2, fog: [0xd8d6ce, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(200, 120), K.flat(0xc8c6be)); sea.rotation.x = -Math.PI / 2; scene.add(sea);
  // 먼 산·항구 언덕
  [[-30, -60, 14], [5, -70, 18], [35, -62, 12]].forEach(([x, z, s]) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(s, s * 0.6, 7), K.lam(0xbab8b0)), 50); m.position.set(x, s * 0.3, z); scene.add(m); });
  const moon = new THREE.Mesh(new THREE.CircleGeometry(2.4, 32), K.flat(0xfbfaf6)); moon.position.set(-12, 16, -50); scene.add(moon);
  // 물결 줄
  const waves = []; for (let i = 0; i < 14; i++) { const g = new THREE.Group(); g.position.set(-14 + (i % 7) * 4.5, 0.05, -2 - Math.floor(i / 7) * 6 + (i % 3)); scene.add(g); K.line([[0, 0, 0], [0.8, 0, 0.2], [1.6, 0, 0]], g); waves.push(g); }
  const ship = (x, z, s, mast) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
    K.box(7, 1.2, 2.6, 0x55534e, 0, 0.5, 0, g); K.box(7.4, 0.2, 2.8, 0x45443f, 0, 1.15, 0, g); K.box(1.2, 1.4, 2.4, 0x6e6a62, 3.2, 0.9, 0, g);
    K.cyl(0.12, 0.14, mast, 0x3a3a38, -0.5, mast / 2 + 1, 0, g, 8); const sail = K.box(0.08, mast * 0.6, 3.2, 0xeeece4, -0.35, mast * 0.6 + 1, 0, g); sail.rotation.y = Math.PI / 2; return { g, sail }; };
  const A = ship(-2.6, 0.6, 1, 6), B = ship(3.6, -4.2, 1.05, 7.5); B.g.rotation.y = 0.15;
  // 최척(앞 배, 옆모습으로 퉁소)
  const C = K.person(scene, { x: -3.2, z: 0.8, rot: -Math.PI / 2 - 0.4, coat: 0xeeece4, outfit: 'durumagi', hair: 'topknot', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 12063 });
  const flute = K.cyl(0.05, 0.05, 1.0, 0x1e1e1e, 0, 0, 0, scene, 6); C.hold('R', flute, { at: [0, -0.15, -0.3], rot: [Math.PI / 2 + 0.4, 0, 0] });
  // 옥영(뒤 배, 사내 차림)
  const O = K.person(scene, { x: 2.6, z: -3.6, rot: Math.PI / 2 + 0.7, coat: 0x45443f, outfit: 'vest', sleeve: 0xb0aea6, hair: 'topknot', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12064 });
  const lantern = K.box(0.4, 0.55, 0.4, 0xfaf9f4, 5.8, 2.1, -4.0, scene);
  cam.position.set(-0.5, 4.2, 9.0); cam.lookAt(0.6, 2.4, -2);
  return (t, ph) => {
    const rA = 0.12 * Math.sin(ph), rB = 0.12 * Math.sin(ph + 1.3);
    A.g.position.y = rA; B.g.position.y = rB; A.g.rotation.z = 0.025 * Math.sin(ph + 0.5); B.g.rotation.z = 0.025 * Math.sin(ph + 2);
    C.pose({ bob: 1.25 + rA, headPitch: -0.1, armR: { fwd: 1.0, elbow: 1.5 }, armL: { fwd: 1.1 + 0.06 * Math.sin(ph * 4), elbow: 1.2 } });
    const turn = K.win(ph, 0.35, 0.9, 0.12);
    O.pose({ bob: 1.3 + rB, headYaw: -0.9 * turn, torsoYaw: -0.3 * turn, armL: { fwd: 0.9, elbow: 0.3 }, armR: { fwd: 0.5 + 0.5 * turn, elbow: 0.8 } });
    A.sail.scale.z = 1 + 0.04 * Math.sin(ph * 2); B.sail.scale.z = 1 + 0.04 * Math.sin(ph * 2 + 1);
    waves.forEach((g, i) => { g.position.x += 0; g.position.y = 0.05 + 0.04 * Math.sin(ph * 2 + i); g.scale.x = 1 + 0.2 * Math.sin(ph + i); });
    lantern.rotation.z = 0.15 * Math.sin(ph * 2); moon.scale.setScalar(1 + 0.02 * Math.sin(ph * 2));
  };
}
