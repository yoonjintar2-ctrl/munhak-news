// 12/12 「숙영낭자전」 장면2: 달밤 한옥 마당. 머릿수건 쓴 시녀 매월(rot π+0.5)이 불 켜진 창호지 문을 손가락으로 가리키며 속삭이고, 갓 쓴 시아버지(rot π-0.5)가 굳은 얼굴로 돌아본다. 처마 등롱 흔들림·달·나뭇가지. 카메라 고정(밤이지만 밝은 종이색)
export const secs = 3;
export const opts = { bg: 0xdedcd4, fog: [0xdad8d0, 22, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1223 });
  K.ground(scene, { color: '#d6d3c8', line: '#ccc9be', tiles: 5, repeat: 5 });
  // 한옥 채: 기단·벽·문·지붕
  const h = new THREE.Group(); h.position.set(0, 0, -3.6); scene.add(h);
  K.box(8, 0.6, 2.6, 0x8a867e, 0, 0.3, 0, h); K.box(7.4, 2.4, 0.2, 0xe2dfd6, 0, 1.8, -0.4, h);
  [-2.4, 0, 2.4].forEach((x, i) => { K.box(1.4, 1.8, 0.06, i === 0 ? 0xfbf8ee : 0xd8d6ce, x, 1.6, -0.28, h); for (let k = 0; k < 4; k++) K.box(0.03, 1.8, 0.08, 0x6e6a62, x - 0.6 + k * 0.4, 1.6, -0.25, h); });
  [-3.6, -1.2, 1.2, 3.6].forEach(x => K.cyl(0.12, 0.12, 2.6, 0x45443f, x, 1.9, 0.9, h, 8));
  const rf = K.inked(new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.4, 3.6), K.lam(0x45443f)), 40); rf.position.set(0, 3.4, 0.2); rf.rotation.x = 0.12; h.add(rf);
  const lan = new THREE.Group(); lan.position.set(-1.2, 3.0, -2.5); scene.add(lan); K.box(0.02, 0.4, 0.02, 0x2e2e2c, 0, -0.2, 0, lan); const lb = K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.5, 8), K.lam(0xf2f0ea)), 40); lb.position.y = -0.65; lan.add(lb);
  const moon = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 12), K.lam(0xfbfaf6)), 40); moon.position.set(4.5, 6.6, -12); scene.add(moon);
  const tree = new THREE.Group(); tree.position.set(5.2, 0, -1.6); scene.add(tree); K.cyl(0.2, 0.3, 3.4, 0x45443f, 0, 1.7, 0, tree, 7); const brs = []; for (let k = 0; k < 5; k++) { const b = K.box(0.06, 1.4, 0.06, 0x45443f, 0, 0.7, 0, tree); b.position.y = 3 + k * 0.15; b.rotation.z = -0.9 + k * 0.45; brs.push(b); }
  K.cyl(0.35, 0.3, 0.8, 0x55534e, -4.6, 0.4, -0.6, scene, 12); K.cyl(0.3, 0.26, 0.6, 0x6e6a62, -3.9, 0.3, -0.3, scene, 12);
  const Mw = K.person(scene, { x: -1.0, z: 0.2, rot: Math.PI + 0.5, coat: 0x8a867e, outfit: 'apron', skirt: 'long', skirtC: 0x55534e, hair: 'kerchief', eyes: 'narrow', brows: 'up', mouth: 'smile', seed: 12231, scale: 0.92 });
  const F = K.person(scene, { x: 1.3, z: 0.6, rot: Math.PI - 0.5, coat: 0xe8e6de, outfit: 'durumagi', pants: 0x6e6a62, hair: 'gat', beard: 'beard', eyes: 'narrow', brows: 'stern', mouth: 'frown', seed: 12232 });
  cam.position.set(0, 3.0, 8.4); cam.lookAt(0, 1.8, -1.2);
  return (t, ph) => {
    const w = K.win(ph, 0.2, 0.75);
    Mw.pose({ lean: 0.12, headYaw: -0.4, armL: { fwd: 1.3 + 0.2 * w, out: 0.3, elbow: 0.2, point: true }, armR: { fwd: 1.2, elbow: 1.9 } });
    F.pose({ headYaw: 0.5 + 0.2 * Math.sin(ph), headPitch: -0.05, armL: { fwd: 0.4, elbow: 1.0 }, armR: { fwd: 0.3, elbow: 0.6 } });
    lan.rotation.z = 0.12 * Math.sin(ph); lan.rotation.x = 0.05 * Math.cos(ph * 2); brs.forEach((b, i) => { b.rotation.x = 0.06 * Math.sin(ph + i); });
  };
}
