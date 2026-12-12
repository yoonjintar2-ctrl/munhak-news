// 12/13 「대성당」 장면3: 거실 낮은 탁자 위 펼친 갈색 종이(쇼핑백). 두 남자가 탁자 뒤에 무릎 꿇고(bob -1.1) 한 펜을 함께 쥔다 — 남편(오른쪽, rot π-0.3)이 오른손 펜, 로버트(왼쪽 가까이, rot π-0.9)가 오른손을 남편 손 위로 뻗음. 종이 위 첨탑 그림이 자라남(선 길이 변화). 스탠드·찢긴 봉투. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xebe8e0, fog: [0xe7e4dc, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1374 });
  K.ground(scene, { color: '#d6d1c4', line: '#ccc7ba', tiles: 6, repeat: 6 });
  K.box(4.2, 0.7, 2.0, 0x55534e, 0, 0.35, 0.4, scene);
  const paper = K.box(2.4, 0.03, 1.5, 0xd8d6ce, 0.2, 0.72, 0.5, scene);
  // 그림: 첨탑 선들(자라남)
  const strokes = []; const mk = (w, h, x, z, ry) => { const s = K.box(w, 0.012, h, 0x1e1e1e, x, 0.745, z, scene); s.rotation.y = ry; strokes.push(s); return s; };
  mk(1.2, 0.04, 0.2, 0.9, 0); mk(0.04, 0.7, -0.4, 0.55, 0); mk(0.04, 0.7, 0.8, 0.55, 0); mk(0.04, 0.6, -0.2, 0.05, 0.35); mk(0.04, 0.6, 0.6, 0.05, -0.35); mk(0.04, 0.5, 0.2, 0.35, 0);
  K.box(0.9, 0.5, 0.06, 0xa8a59d, -2.6, 0.25, 1.2, scene); K.box(0.3, 0.02, 0.6, 0xd2cfc6, 2.6, 0.01, 1.4, scene);
  const lamp = new THREE.Group(); lamp.position.set(-3.4, 0, -1.8); scene.add(lamp); K.cyl(0.05, 0.05, 3.0, 0x2e2e2c, 0, 1.5, 0, lamp, 6); K.cyl(0.35, 0.55, 0.6, 0xf2f0ea, 0, 3.1, 0, lamp, 14);
  K.box(4, 1.0, 1.1, 0x8a867e, 0.5, 0.5, -2.6, scene);
  const H = K.person(scene, { x: 0.6, z: -0.6, rot: Math.PI - 0.15, coat: 0xd2cfc6, outfit: 'vest', sleeve: 0xe6e3da, pants: 0x55534e, hair: 'short', eyes: 'closed', brows: 'flat', mouth: 'small', seed: 13741 });
  const pen = K.cyl(0.03, 0.03, 0.4, 0x1e1e1e, 0, 0, 0); H.hold('R', pen, { at: [0, -0.15, 0] });
  const R = K.person(scene, { x: -0.9, z: -0.5, rot: Math.PI - 0.6, coat: 0x45443f, outfit: 'coat', pants: 0x2e2e2c, hair: 'curly', beard: 'beard', eyes: 'closed', brows: 'up', mouth: 'smile', seed: 13742 });
  cam.position.set(0.4, 3.6, 6.6); cam.lookAt(0, 1.3, -0.2);
  return (t, ph) => {
    const a = Math.sin(ph);
    H.pose({ bob: -1.1, lean: 0.35, headPitch: 0.2, armR: { fwd: 1.0 + 0.1 * a, out: -0.15 + 0.08 * Math.cos(ph), elbow: 0.7 }, armL: { fwd: 0.6, out: 0.1, elbow: 0.9 } });
    R.pose({ bob: -1.1, lean: 0.3, headTilt: 0.2, headPitch: -0.1, armR: { fwd: 1.15 + 0.1 * a, out: -0.4, elbow: 0.5 }, armL: { fwd: 0.4, elbow: 1.0 } });
    const u = ph / (Math.PI * 2); strokes.forEach((s, i) => { const g = Math.min(1, Math.max(0.05, u * 6 - i)); s.scale.set(1, 1, 1); s.visible = g > 0.06 || i < 2; });
    lamp.rotation.z = 0.01 * a;
  };
}
