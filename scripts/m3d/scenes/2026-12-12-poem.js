// 12/12 오늘의 시 「동동」 섣달: 한옥 방 안 밤. 쪽 진 한복 여인(rot 0.4 → 화면 안쪽 왼편 소반 쪽)이 소반 앞에 홀로 앉아(낮게) 젓가락을 바라봄. 창호지 창 너머 눈 내림, 촛불 흔들림, 매화 가지. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece6, fog: [0xeae8e2, 22, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1211 });
  K.ground(scene, { color: '#dcd6c6', line: '#d2ccbc', tiles: 6, repeat: 6 });
  K.box(10, 4, 0.2, 0xe2dfd6, 0, 2, -3.2, scene);
  // 창호지 창(격자)과 눈
  K.box(2.6, 1.8, 0.05, 0xf8f6f0, 1.8, 2.2, -3.08, scene); for (let i = 0; i < 5; i++) K.box(0.03, 1.8, 0.07, 0x6e6a62, 0.7 + i * 0.55, 2.2, -3.05, scene); for (let j = 0; j < 4; j++) K.box(2.6, 0.03, 0.07, 0x6e6a62, 1.8, 1.4 + j * 0.53, -3.05, scene);
  const snow = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), K.lam(0x45443f)); m.position.set(0.6 + (i * 0.37) % 2.4, 0, -3.0); scene.add(m); snow.push([m, (i * 0.61) % 1]); }
  // 소반·밥그릇·젓가락
  const ban = new THREE.Group(); ban.position.set(-0.1, 0, 0.9); scene.add(ban);
  K.cyl(0.75, 0.75, 0.08, 0x55534e, 0, 0.42, 0, ban, 16); [0, 1, 2, 3].forEach(k => K.box(0.06, 0.4, 0.06, 0x45443f, Math.cos(k * 1.57 + 0.78) * 0.5, 0.2, Math.sin(k * 1.57 + 0.78) * 0.5, ban));
  K.cyl(0.2, 0.14, 0.2, 0xf2f0ea, -0.2, 0.56, 0, ban, 14); K.box(0.6, 0.025, 0.025, 0x2e2e2c, 0.25, 0.48, 0.18, ban); K.box(0.6, 0.025, 0.025, 0x2e2e2c, 0.25, 0.48, 0.24, ban);
  // 촛대·촛불, 매화 병, 병풍
  K.cyl(0.08, 0.12, 0.6, 0x45443f, -1.9, 0.3, 0.2, scene, 8); K.cyl(0.05, 0.05, 0.35, 0xf6f4ee, -1.9, 0.78, 0.2, scene, 8);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 8), K.lam(0x2e2e2c)), 30); flame.position.set(-1.9, 1.07, 0.2); scene.add(flame);
  K.cyl(0.18, 0.25, 0.6, 0x6e6a62, 3.2, 0.3, -2.4, scene, 10); const br = new THREE.Group(); br.position.set(3.2, 0.6, -2.4); scene.add(br); for (let k = 0; k < 5; k++) { const b = K.box(0.04, 1.0, 0.04, 0x2e2e2c, 0, 0.5, 0, br); b.rotation.z = -0.6 + k * 0.3; }
  for (let k = 0; k < 4; k++) K.box(0.9, 1.8, 0.05, k % 2 ? 0xd2cfc6 : 0xc6c3ba, -3.8 + k * 0.92, 0.9, -2.6, scene);
  const W = K.person(scene, { x: 0.2, z: -0.5, rot: Math.PI - 0.3, coat: 0x6e6a62, outfit: 'jeogori', skirt: 'chima', skirtC: 0x8a867e, hair: 'bun', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 12121, scale: 0.9 }); W.root.position.y = -0.85;
  cam.position.set(0.3, 2.5, 7.0); cam.lookAt(0, 1.2, -0.6);
  return (t, ph) => {
    W.pose({ headPitch: -0.35 + 0.06 * Math.sin(ph), headYaw: 0.15, lean: 0.2, armL: { fwd: 0.5, elbow: 1.2 }, armR: { fwd: 0.6 + 0.1 * Math.sin(ph), elbow: 1.3 } });
    flame.scale.set(1 + 0.15 * Math.sin(ph * 3), 1 + 0.25 * Math.sin(ph * 2), 1); flame.rotation.z = 0.12 * Math.sin(ph * 2);
    snow.forEach(([m, o]) => { const f = ((t / 3) + o) % 1; m.position.y = 3.1 - f * 1.8; });
    br.rotation.z = 0.03 * Math.sin(ph);
  };
}
