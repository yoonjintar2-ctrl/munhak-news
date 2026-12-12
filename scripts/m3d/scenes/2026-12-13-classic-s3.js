// 12/13 「사씨남정기」 장면3: 동정호 가 군산의 작은 암자. 사씨(rot π+0.5)와 머릿수건을 쓴 늙은 여승(rot π-0.4)이 언덕에 나란히 서서 호수를 바라본다. 호수 위 돛단배가 지나가고 갈대·구름·종이 흔들린다. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1f0ea, fog: [0xedece6, 25, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'shore', seed: 1364 });
  K.ground(scene, { color: '#e0ddd2', line: '#d6d3c8', tiles: 5, repeat: 5 });
  const lake = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), K.lam(0xc8c5bd)); lake.rotation.x = -Math.PI / 2; lake.position.set(0, 0.03, -7); scene.add(lake);
  // 암자
  const am = new THREE.Group(); am.position.set(-4.2, 0, -2.2); scene.add(am); K.box(2.6, 1.8, 2.0, 0xe4e1d8, 0, 0.9, 0, am); const rf = K.inked(new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.0, 4), K.lam(0x45443f)), 40); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.8; rf.position.y = 2.3; am.add(rf); K.box(0.8, 1.2, 0.05, 0x8a867e, 0.4, 0.6, 1.02, am);
  const bell = new THREE.Group(); bell.position.set(-2.6, 1.6, -1.1); scene.add(bell); K.box(0.02, 0.3, 0.02, 0x2e2e2c, 0, -0.15, 0, bell); K.cyl(0.1, 0.16, 0.3, 0x45443f, 0, -0.45, 0, bell, 10);
  K.cyl(0.2, 0.3, 0.6, 0x8a867e, -1.8, 0.3, -0.4, scene, 8); K.cyl(0.35, 0.3, 0.2, 0x6e6a62, -1.8, 0.7, -0.4, scene, 8);
  const reeds = []; for (let i = 0; i < 16; i++) { const g = new THREE.Group(); g.position.set(-1 + (i * 1.31) % 7, 0, -2.6 - (i % 3) * 0.5); scene.add(g); K.cyl(0.02, 0.03, 1.3, 0x6e6a62, 0, 0.65, 0, g, 4); K.box(0.06, 0.25, 0.06, 0x45443f, 0, 1.35, 0, g); reeds.push(g); }
  const boat = new THREE.Group(); scene.add(boat); K.box(1.6, 0.25, 0.5, 0x55534e, 0, 0.12, 0, boat); K.cyl(0.03, 0.03, 1.8, 0x2e2e2c, 0, 1.1, 0, boat, 5); const sail = K.box(0.04, 1.2, 0.9, 0xf2f0ea, 0, 1.2, 0.0, boat); sail.rotation.y = Math.PI / 2;
  const S = K.person(scene, { x: 1.0, z: 0.4, rot: Math.PI - 0.55, coat: 0xd8d5cc, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a62, hair: 'bun', eyes: 'narrow', brows: 'worried', mouth: 'small', seed: 13641 });
  const N = K.person(scene, { x: -1.2, z: 0.2, rot: Math.PI + 0.55, coat: 0x8a867e, outfit: 'longcoat', skirt: 'long', skirtC: 0x6e6a62, hair: 'kerchief', eyes: 'closed', brows: 'flat', mouth: 'smile', seed: 13642, scale: 0.92 });
  cam.position.set(1.0, 3.0, 10.5); cam.lookAt(-0.6, 2.2, -2.5);
  return (t, ph) => {
    S.pose({ headYaw: -0.4 + 0.3 * K.win(ph, 0.5, 0.9), headPitch: -0.05, armL: { fwd: 0.6, elbow: 1.5 }, armR: { fwd: 0.6, elbow: 1.5 } });
    N.pose({ headYaw: 0.5, armL: { fwd: 1.3 + 0.2 * Math.sin(ph), out: 0.6, elbow: 0.2, point: true }, armR: { fwd: 0.4, elbow: 1.2 } });
    const u = ph / (Math.PI * 2); boat.position.set(-4 + 7 * u, 0.05 + 0.03 * Math.sin(ph * 3), -7.5); boat.rotation.z = 0.04 * Math.sin(ph * 2);
    reeds.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph + i * 0.6); }); bell.rotation.z = 0.2 * Math.sin(ph);
  };
}
