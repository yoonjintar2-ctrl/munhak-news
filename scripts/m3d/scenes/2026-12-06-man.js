// 12/6 오늘의 사나이 어니스트 섀클턴(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 남극 얼음 벌판. 두꺼운 방한복·털모자·목도리의 사내가 정면(rot π)을 보고 우뚝 섰고, 곁에 뒤집힌 나무 구명보트·천막, 멀리 얼음에 갇힌 세 돛대 배. 눈보라·천막 펄럭·목도리 끝 흔들림. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf0efea, fog: [0xecebe6, 30, 110], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  const ice = new THREE.Mesh(new THREE.PlaneGeometry(200, 160), K.flat(0xf2f1ec)); ice.rotation.x = -Math.PI / 2; scene.add(ice);
  // 얼음 덩이·빙산
  [[-12, -30, 4], [14, -38, 6], [-25, -50, 7], [3, -55, 5]].forEach(([x, z, s]) => { const m = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), K.lam(0xe6e5e0)), 30); m.scale.y = 0.6; m.position.set(x, s * 0.3, z); scene.add(m); });
  [[-3.5, -2], [4, -3.5], [2.6, 1.6]].forEach(([x, z]) => { const m = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.7, 0), K.lam(0xe0dfda)), 30); m.position.set(x, 0.3, z); scene.add(m); });
  // 얼음에 갇힌 배(멀리)
  const ship = new THREE.Group(); ship.position.set(7, 0, -26); ship.rotation.z = 0.12; scene.add(ship);
  K.box(10, 1.8, 2.6, 0x45443f, 0, 0.6, 0, ship); [-3, 0, 3].forEach(x => { K.cyl(0.12, 0.15, 9, 0x2e2e2c, x, 5, 0, ship, 6); K.box(2.4, 0.1, 0.1, 0x2e2e2c, x, 7, 0, ship); });
  // 뒤집힌 구명보트
  const boat = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x6e6a62)), 30); boat.scale.set(3.4, 1.1, 1.3); boat.position.set(-3.2, 0, -3.8); scene.add(boat);
  // 천막
  const tent = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.8, 2.6, 4), K.lam(0xd0cec6)), 20); tent.rotation.y = Math.PI / 4; tent.position.set(3.6, 1.3, -5); scene.add(tent);
  const flap = K.box(0.9, 1.3, 0.04, 0x8a867e, 3.6, 0.65, -3.75, scene);
  // 썰매 + 상자
  K.box(2.4, 0.12, 0.9, 0x55534e, 2.6, 0.3, -1.2, scene); K.box(1.0, 0.6, 0.7, 0x8a867e, 2.4, 0.66, -1.2, scene);
  // 사내
  const P = K.person(scene, { x: 0, z: 0, rot: Math.PI, coat: 0x3a3a38, outfit: 'longcoat', hair: 'cap', eyes: 'dot', brows: 'stern', mouth: 'line', scarf: 0xeeece4, seed: 12081 });
  const fl = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), K.flat(0xffffff)); scene.add(m); fl.push({ m, k: (i * 0.618) % 1, y: 0.3 + (i * 0.37) % 5, z: -4 + (i * 1.3) % 8 }); }
  cam.position.set(0, 2.6, 9.5); cam.lookAt(0, 2.0, -1);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ headYaw: 0.15 * Math.sin(ph), headPitch: -0.05, torsoYaw: 0.05 * Math.sin(ph), armL: { fwd: 0.1, out: 0.15, elbow: 0.3 }, armR: { fwd: 0.25 + 0.1 * Math.sin(ph * 2), out: 0.1, elbow: 0.5 } });
    flap.rotation.x = -0.25 * (0.5 + 0.5 * Math.sin(ph * 2));
    fl.forEach(o => { const p = (u * 2 + o.k) % 1; o.m.position.set(-7 + p * 14, o.y - p * 0.6, o.z); });
  };
}
