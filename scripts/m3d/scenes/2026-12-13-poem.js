// 12/13 오늘의 시 하이네 「로렐라이」: 저녁 라인강 가 높은 바위 위에 긴 머리 여인(rot π+0.4, 강 쪽)이 금빗으로 머리를 빗으며 노래하고, 아래 강물 위 작은 배의 뱃사공(rot π-0.5)이 노를 멈추고 올려다본다. 물결·머리카락(빗질 팔)·배 흔들림·새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe8, fog: [0xedebe4, 25, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'shore', seed: 1313 });
  K.ground(scene, { color: '#dcd9cf', line: '#d3d0c6', tiles: 5, repeat: 5 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(30, 9), K.lam(0xb4b1a8)); water.rotation.x = -Math.PI / 2; water.position.set(0, 0.03, 1.2); scene.add(water);
  const waves = []; for (let i = 0; i < 10; i++) { const w = K.box(0.9, 0.04, 0.08, 0x8a867e, -6 + (i * 1.7) % 12, 0.06, -1.5 + (i * 0.9) % 5, scene); waves.push([w, w.position.x, i]); }
  // 바위 절벽
  const rock = new THREE.Group(); rock.position.set(-3.2, 0, -2.6); scene.add(rock);
  const r1 = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(1.3, 2.4, 3.6, 7), K.lam(0x8a867e)), 30); r1.position.y = 1.8; rock.add(r1);
  const r2 = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(1.2, 0), K.lam(0x6e6a62)), 30); r2.position.set(1.6, 0.8, 1.0); rock.add(r2);
  const r3 = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.8, 0), K.lam(0x77736b)), 30); r3.position.set(-1.8, 0.5, 0.9); rock.add(r3);
  // 먼 언덕 위 성채 하나(작게)
  K.box(0.8, 1.2, 0.8, 0xbcb9b1, 6.5, 3.2, -14, scene); K.cyl(0.35, 0.35, 1.8, 0xa8a59d, 7.2, 3.5, -14, scene, 8);
  // 여인(바위 위)
  const W = K.person(scene, { x: -3.0, z: -2.4, rot: Math.PI + 0.45, coat: 0x6e6a62, outfit: 'coat', skirt: 'long', skirtC: 0x8a867e, hair: 'long', eyes: 'closed', brows: 'flat', mouth: 'open', seed: 13131, scale: 0.72 });
  W.root.position.y = 3.6;
  const comb = K.box(0.3, 0.08, 0.04, 0x2e2e2c, 0, 0, 0); W.hold('R', comb, { at: [0, -0.15, 0] });
  // 배와 뱃사공
  const boat = new THREE.Group(); boat.position.set(2.0, 0.05, 1.4); boat.rotation.y = -0.3; scene.add(boat);
  K.box(2.6, 0.35, 0.9, 0x55534e, 0, 0.18, 0, boat); K.box(2.2, 0.1, 0.7, 0x8a867e, 0, 0.38, 0, boat);
  const oar = K.box(0.06, 0.06, 2.2, 0x45443f, 0.3, 0.6, 0.5, boat); oar.rotation.x = 0.5;
  const M = K.person(scene, { x: 0, z: 0, rot: 0, coat: 0x45443f, outfit: 'vest', sleeve: 0xd8d6ce, pants: 0x2e2e2c, hair: 'cap', eyes: 'wide', brows: 'up', mouth: 'open', beard: 'beard', seed: 13132, scale: 0.6 });
  boat.add(M.root); M.root.position.set(-0.2, 0.3, 0); M.root.rotation.y = Math.PI / 2 + 0.5;
  const birds = [K.bird(scene, { cx: 1, cy: 6.5, cz: -8, rx: 3, rz: 1, s: 0.7 })];
  cam.position.set(0.0, 3.6, 10.0); cam.lookAt(-0.6, 3.0, -1.0);
  return (t, ph) => {
    W.pose({ headYaw: 0.1 * Math.sin(ph), headPitch: -0.15, armR: { fwd: 2.6, out: 0.35, elbow: 1.6 + 0.4 * Math.sin(ph * 2) }, armL: { fwd: 0.4, out: 0.2, elbow: 0.6 } });
    W.root.position.y = 3.6;
    M.pose({ headPitch: 0.45, headYaw: 0.1, lean: -0.15, armL: { fwd: 0.8, elbow: 0.6 }, armR: { fwd: 0.9 + 0.15 * Math.sin(ph), elbow: 0.5 } });
    M.root.position.y = 0.3;
    boat.rotation.z = 0.04 * Math.sin(ph); boat.position.y = 0.05 + 0.04 * Math.sin(ph * 2);
    waves.forEach(([w, x0, i]) => { w.position.x = x0 + 0.4 * Math.sin(ph + i); });
    birds.forEach(b => b.update(ph));
  };
}
