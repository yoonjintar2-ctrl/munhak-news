// 12/13 「대성당」 장면2: 어두운 거실. 셔츠 차림 남편(오른쪽, rot π-0.6)이 두 손을 위로 모아 뾰족한 모양을 그리며 설명하고, 수염 난 로버트(왼쪽, rot π+0.5)가 고개를 기울여 듣는다. 둘 다 탁자 뒤에 앉음(bob -0.95). 화면 왼쪽 텔레비전 성당 화면 깜박임·스탠드 불빛. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe4e1d9, fog: [0xe0ddd5, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1373 });
  K.ground(scene, { color: '#d2cdc0', line: '#c8c3b6', tiles: 6, repeat: 6 });
  K.box(4.6, 1.0, 1.2, 0x8a867e, 0.4, 0.5, -1.6, scene); K.box(4.6, 1.4, 0.4, 0x77736b, 0.4, 1.2, -2.2, scene);
  K.box(3.0, 0.8, 0.9, 0x55534e, 0.4, 0.4, 0.5, scene); K.cyl(0.25, 0.25, 0.08, 0xd8d6ce, 1.2, 0.84, 0.5, scene, 14); K.box(0.6, 0.06, 0.4, 0xf2f0ea, -0.4, 0.83, 0.5, scene);
  const tv = new THREE.Group(); tv.position.set(-3.8, 0, 1.0); tv.rotation.y = 1.0; scene.add(tv); K.box(1.6, 0.8, 1.0, 0x45443f, 0, 0.4, 0, tv); K.box(1.7, 1.3, 1.1, 0x2e2e2c, 0, 1.45, 0, tv);
  const tex = K.canvasTex(256, 192, (c, w, h) => { c.fillStyle = '#ece9e2'; c.fillRect(0, 0, w, h); c.fillStyle = '#6e6a62'; c.beginPath(); c.moveTo(128, 8); c.lineTo(160, 90); c.lineTo(96, 90); c.fill(); c.fillRect(80, 90, 96, 100); });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.05), new THREE.MeshBasicMaterial({ map: tex })); scr.position.set(0, 1.45, 0.56); tv.add(scr);
  const lamp = new THREE.Group(); lamp.position.set(3.6, 0, -2.4); scene.add(lamp); K.cyl(0.05, 0.05, 3.0, 0x2e2e2c, 0, 1.5, 0, lamp, 6); K.cyl(0.35, 0.55, 0.6, 0xf2f0ea, 0, 3.1, 0, lamp, 14);
  K.box(1.2, 1.6, 0.1, 0xbcb9b1, -1.4, 3.0, -3.2, scene);
  const H = K.person(scene, { x: 1.4, z: -1.2, rot: Math.PI - 0.55, coat: 0xd2cfc6, outfit: 'vest', sleeve: 0xe6e3da, pants: 0x55534e, hair: 'short', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 13731 });
  const R = K.person(scene, { x: -0.6, z: -1.3, rot: Math.PI + 0.55, coat: 0x45443f, outfit: 'coat', pants: 0x2e2e2c, hair: 'curly', beard: 'beard', eyes: 'closed', brows: 'flat', mouth: 'small', seed: 13732 });
  cam.position.set(0.6, 3.0, 8.0); cam.lookAt(0.2, 1.9, -0.8);
  return (t, ph) => {
    const a = Math.sin(ph);
    H.pose({ bob: -0.95, headPitch: -0.15, armL: { fwd: 2.2 + 0.25 * a, out: -0.05, elbow: 0.5 }, armR: { fwd: 2.2 + 0.25 * a, out: -0.05, elbow: 0.5 } });
    R.pose({ bob: -0.95, headTilt: -0.3, headYaw: -0.4 + 0.1 * a, armL: { fwd: 0.5, elbow: 1.2 }, armR: { fwd: 0.5, elbow: 1.2 } });
    scr.material.color.setScalar(0.85 + 0.15 * Math.abs(Math.sin(ph * 3)));
  };
}
