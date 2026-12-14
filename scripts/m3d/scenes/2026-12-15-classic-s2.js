// 12/15 「치숙」 장면2: 상점 안 계산대. 앞치마 두른 젊은 점원(계산대 뒤, rot π 정면)이 장부를 펼쳐 놓고 꿈꾸듯 위를 올려다보며 웃는다. 주판, 뒤 선반의 상자·병, 천장 전등 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe8, fog: [0xedebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1505 });
  K.ground(scene, { color: '#dcd8cc', line: '#d2cec2', tiles: 6, repeat: 6 });
  K.box(16, 9, 0.2, 0xe8e5dc, 0, 4.5, -3.2, scene);
  // 뒤 선반 3단
  for (let i = 0; i < 3; i++) { K.box(5.6, 0.08, 0.5, 0x55534e, 0, 1.3 + i * 0.9, -2.9, scene); for (let j = 0; j < 9; j++) { const tall = (i + j) % 3 === 0; if (tall) K.cyl(0.12, 0.14, 0.55, j % 2 ? 0x2e2e2c : 0x8a867e, -2.4 + j * 0.6, 1.62 + i * 0.9, -2.85, scene, 10); else K.box(0.45, 0.4, 0.35, [0xa8a59d, 0x6e6a62, 0xd8d6ce][j % 3], -2.4 + j * 0.6, 1.54 + i * 0.9, -2.85, scene); } }
  // 계산대
  K.box(4.2, 1.5, 1.0, 0x6e6a62, 0, 0.75, 0.6, scene); K.box(4.3, 0.08, 1.1, 0x45443f, 0, 1.52, 0.6, scene);
  // 장부(펼침)·주판·저울
  K.box(0.9, 0.04, 0.6, 0xf6f4ee, -0.2, 1.58, 0.7, scene); K.box(0.02, 0.05, 0.6, 0x55534e, -0.2, 1.6, 0.7, scene);
  const ab = new THREE.Group(); ab.position.set(0.9, 1.6, 0.75); ab.rotation.y = 0.2; scene.add(ab); K.box(0.8, 0.05, 0.35, 0x2e2e2c, 0, 0, 0, ab); for (let i = 0; i < 5; i++) K.box(0.03, 0.06, 0.3, 0x8a867e, -0.3 + i * 0.15, 0.04, 0, ab);
  K.cyl(0.25, 0.3, 0.1, 0x55534e, -1.6, 1.62, 0.6, scene, 14); K.cyl(0.04, 0.04, 0.5, 0x2e2e2c, -1.6, 1.9, 0.6, scene, 6); K.cyl(0.3, 0.3, 0.04, 0x8a867e, -1.6, 2.17, 0.6, scene, 14);
  // 천장 전등
  const lamp = new THREE.Group(); lamp.position.set(0.6, 4.4, -0.2); scene.add(lamp); K.cyl(0.015, 0.015, 1.2, 0x1e1e1e, 0, -0.6, 0, lamp, 4); const shade = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.3, 14, 1, true), K.lam(0x45443f, { side: THREE.DoubleSide }))); shade.position.y = -1.3; lamp.add(shade); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), K.flat(0xfbfaf6)); bulb.position.y = -1.42; lamp.add(bulb);
  // 점원
  const P = K.person(scene, { x: 0, z: -0.4, rot: Math.PI, coat: 0x55534e, outfit: 'vest', sleeve: 0xf2f0ea, pants: 0x2e2e2c, hair: 'short', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 15051 });
  K.box(0.9, 1.0, 0.04, 0xd8d6ce, 0, 1.7, -0.62, P.root);
  const pencil = K.cyl(0.02, 0.02, 0.3, 0x1e1e1e, 0, 0, 0); P.hold('R', pencil, { at: [0, -0.08, -0.05], rot: [0.4, 0, 0] });
  cam.position.set(0.4, 3.0, 6.4); cam.lookAt(0, 2.1, -0.8);
  return (t, ph) => {
    P.pose({ headPitch: -0.35 - 0.1 * Math.sin(ph), headTilt: 0.15 * Math.sin(ph), headYaw: 0.15, armR: { fwd: 1.0, out: 0.15, elbow: 1.0 }, armL: { fwd: 0.9 + 0.15 * Math.sin(ph * 2), out: 0.2, elbow: 1.2 } });
    lamp.rotation.z = 0.07 * Math.sin(ph); lamp.rotation.x = 0.04 * Math.cos(ph);
  };
}
