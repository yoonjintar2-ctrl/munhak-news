// 12/2 「이생규장전」 장면②(after 3): 방 안. 요 위에 누운 처녀(옆으로 눕힘), 곁에 선 어머니(저고리·치마·머릿수건)가 시 종이 뭉치를 들어 보이고, 갓 쓴 아버지(두루마기)가 놀라 몸을 숙여 들여다봄. 촛불 깜박·문풍지 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe6e4de, fog: [0xe2e0da, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d8d2c4', line: '#cec8ba', tiles: 6, repeat: 3 });
  K.box(30, 9, 0.3, K.flat(0xeeece6), 0, 4.5, -5, scene); K.box(0.3, 9, 20, K.flat(0xe4e2dc), -7, 4.5, 0, scene);
  // 창호 문(문풍지)
  const dt = K.canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f8f7f3'; c.fillRect(0, 0, w, h); });
  [-1.5, 1.5].forEach(x => { const d = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.6), new THREE.MeshBasicMaterial({ map: dt })); d.position.set(x + 2, 3.0, -4.82); scene.add(d); for (let i = 0; i < 4; i++) K.box(0.05, 3.6, 0.08, 0x55534e, x + 1.0 + i * 0.66, 3.0, -4.78, scene); for (let j = 0; j < 5; j++) K.box(2.6, 0.05, 0.08, 0x55534e, x + 2, 1.4 + j * 0.8, -4.78, scene); });
  const flap = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.4), new THREE.MeshLambertMaterial({ color: 0xfbfaf6, side: THREE.DoubleSide })); flap.position.set(3.0, 4.4, -4.7); scene.add(flap);
  // 요·이불·베개
  K.box(2.4, 0.2, 4.4, 0xd8d4cc, -2.6, 0.1, -1.2, scene); K.box(2.3, 0.35, 3.0, 0x8a8782, -2.6, 0.38, -0.6, scene); K.box(1.0, 0.35, 0.5, 0xf2f0ea, -2.6, 0.38, -3.0, scene);
  // 장롱·서안·촛대
  K.box(3.0, 4.0, 1.2, 0x55534e, -4.6, 2.0, -4.2, scene); K.box(1.4, 1.8, 0.05, 0x6e6c66, -5.3, 2.4, -3.58, scene); K.box(1.4, 1.8, 0.05, 0x6e6c66, -3.8, 2.4, -3.58, scene);
  K.box(1.8, 0.7, 0.9, 0x45443f, 4.6, 0.35, -2.8, scene); K.cyl(0.08, 0.2, 1.2, 0x2a2a28, 4.3, 1.3, -2.8, scene, 8);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.32, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); flame.position.set(4.3, 2.08, -2.8); scene.add(flame);
  // 누운 처녀
  const W = K.person(scene, { x: 0, z: 0, rot: 0, coat: 0xf2f0ea, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6c66, hair: 'braid', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 14421, scale: 0.85 });
  const lay = new THREE.Group(); lay.position.set(-2.6, 0.75, -2.9); lay.rotation.x = Math.PI / 2; scene.add(lay); scene.remove(W.root); lay.add(W.root); W.root.position.set(0, 0, 0); W.root.rotation.set(0, Math.PI, 0);
  // 어머니(머릿수건·앞치마) + 아버지(갓·두루마기)
  const Mo = K.person(scene, { x: -0.4, z: -1.0, rot: Math.PI + 0.9, coat: 0xd8d4cc, outfit: 'jeogori', skirt: 'long', skirtC: 0x45443f, hair: 'kerchief', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 14422, scale: 0.92 });
  const pages = new THREE.Group(); for (let i = 0; i < 3; i++) { const p = K.box(0.5, 0.36, 0.02, 0xfbfaf6, 0.05 * i, 0.03 * i, 0.03 * i, pages); p.rotation.z = (i - 1) * 0.15; } Mo.hold('R', pages, { at: [0, -0.15, 0.08] });
  const Fa = K.person(scene, { x: 1.8, z: -0.2, rot: Math.PI + 1.3, coat: 0xe6e4de, outfit: 'durumagi', hair: 'gat', beard: 'beard', eyes: 'wide', brows: 'up', mouth: 'open', seed: 14423 });
  cam.position.set(2.6, 4.0, 7.6); cam.lookAt(-0.8, 1.8, -1.4);
  return (t, ph) => {
    const s = Math.sin(ph * 2), g = K.win(ph, 0.15, 0.75, 0.12);
    W.pose({ headYaw: 0.1 * s, armL: { fwd: 0.2, elbow: 0.4 }, armR: { fwd: 0.6, elbow: 1.4 } });
    Mo.pose({ headYaw: -0.4, armR: { fwd: 0.9 + 0.4 * g, elbow: 0.9, out: 0.1 }, armL: { fwd: 0.8, elbow: 1.6 } });
    Fa.pose({ lean: 0.15 + 0.12 * g, headPitch: 0.15, headYaw: 0.3, armL: { fwd: 0.9, elbow: 0.7, out: 0.2 }, armR: { fwd: 0.4, elbow: 1.2 } });
    flame.scale.set(1 + 0.15 * Math.sin(ph * 6), 1 + 0.25 * Math.sin(ph * 8 + 1), 1); flame.position.x = 4.3 + 0.03 * Math.sin(ph * 4);
    flap.rotation.x = 0.4 * Math.sin(ph * 2);
  };
}
