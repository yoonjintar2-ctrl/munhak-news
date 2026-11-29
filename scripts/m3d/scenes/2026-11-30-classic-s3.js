// 11/30 「B사감과 러브레터」 장면③(after 5): 등잔불 켠 사감실. 쪽머리·안경의 사감이 방바닥 편지들 사이에 무릎 꿇은 듯 낮게 앉아, 편지 한 장을 가슴에 끌어안고 고개를 갸웃거리며 혼자 말을 주고받는다. 등잔불 깜박임·흩어진 편지 펄럭임·그림자 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe4e2dc, fog: [0xe0ded8, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d2cec4', line: '#c8c4ba', tiles: 6, repeat: 4 });
  K.box(40, 10, 0.3, 0xe8e6e0, 0, 5, -5, scene); K.box(0.3, 10, 20, 0xe2e0da, -6, 5, 0, scene);
  // 장롱·경대·등잔·벽 액자
  K.box(2.6, 4.2, 1.0, 0x6e6c66, 3.8, 2.1, -4.4, scene); K.line([[3.8, 0.2, -3.88], [3.8, 4.0, -3.88]], scene); K.cyl(0.06, 0.06, 0.1, 0x2a2a28, 3.6, 2.2, -3.85, scene, 6).rotation.x = Math.PI / 2; K.cyl(0.06, 0.06, 0.1, 0x2a2a28, 4.0, 2.2, -3.85, scene, 6).rotation.x = Math.PI / 2;
  K.box(1.4, 0.9, 0.7, 0x55534e, -3.8, 0.45, -4.3, scene); K.box(0.9, 1.1, 0.06, 0xfbfaf6, -3.8, 1.5, -4.5, scene);
  K.cyl(0.08, 0.16, 1.4, 0x3a3936, 1.6, 0.7, -2.8, scene, 8); K.cyl(0.22, 0.22, 0.08, 0x55534e, 1.6, 1.42, -2.8, scene, 10);
  const fl = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); fl.scale.y = 1.8; fl.position.set(1.6, 1.62, -2.8); scene.add(fl);
  K.box(1.6, 1.1, 0.08, 0xb0aca4, -1.6, 5.2, -4.82, scene);
  // 흩어진 편지
  const letters = []; for (let i = 0; i < 9; i++) { const l = K.box(0.55, 0.02, 0.38, 0xfbfaf6, -2.2 + (i % 5) * 0.9, 0.03, -0.6 - Math.floor(i / 5) * 1.0 + (i % 2) * 0.3, scene); l.rotation.y = i * 0.7; letters.push({ l, k: i }); }
  // 사감: 낮게 앉음(몸을 내림), 편지를 가슴에
  const B = K.person(scene, { x: -0.6, z: -2.0, rot: Math.PI - 0.25, coat: 0x45443f, outfit: 'sweater', skirt: 'long', skirtC: 0x2a2a28, hair: 'bun', glasses: true, eyes: 'closed', brows: 'up', mouth: 'smile', seed: 11309 });
  B.root.position.y = -1.2;
  const ltr = K.box(0.5, 0.34, 0.02, 0xfbfaf6, 0, 0, 0, new THREE.Group()); B.hold('R', ltr.parent, { at: [0, -0.1, 0.05], rot: [0, 0.4, 0] });
  cam.position.set(1.0, 3.4, 5.4); cam.lookAt(-0.4, 1.4, -2.0);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    B.pose({ bob: -1.1, headTilt: 0.3 * s, headYaw: 0.25 * s, lean: 0.05, torsoYaw: 0.12 * s, armR: { fwd: 1.2, elbow: 2.1, out: -0.3 }, armL: { fwd: 1.1, elbow: 2.2, out: -0.35 } });
    fl.scale.set(1 + 0.2 * Math.sin(ph * 7), 1.8 + 0.4 * Math.sin(ph * 5), 1);
    letters.forEach(o => { o.l.rotation.x = 0.1 * Math.max(0, Math.sin(ph * 2 + o.k)); o.l.position.y = 0.03 + 0.04 * Math.max(0, Math.sin(ph * 2 + o.k)); });
  };
}
