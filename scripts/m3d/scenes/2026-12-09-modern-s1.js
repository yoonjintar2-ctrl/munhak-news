// 12/9 「황만근은 이렇게 말했다」 장면1: 이른 아침 시골 마을 길. 작업모 황만근(가운데, rot π-0.4 → 앞 왼쪽)이 대빗자루로 길을 쓴다. 돌담 너머 조끼 노인(rot π+0.5)과 앞치마·머릿수건 아낙(rot π-0.2)이 보며 웃는다. 비질·낙엽 날림·감나무 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xeceae4, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1297 });
  K.ground(scene, { color: '#e0dccf', line: '#d4d0c3', tiles: 6, repeat: 6 });
  // 돌담
  for (let i = 0; i < 18; i++) for (let j = 0; j < 2; j++) { const st = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.33, 0), K.lam(0x9a968c)), 30); st.position.set(-6 + i * 0.65 + (j % 2) * 0.3, 0.3 + j * 0.5, -2.4); st.rotation.set(i, j, i * j); scene.add(st); }
  // 초가·감나무
  K.box(5, 2.4, 3, 0xd8d6ce, -3, 1.2, -6.5, scene); const roof = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x8a867e)), 40); roof.scale.set(1, 0.42, 0.62); roof.position.set(-3, 2.35, -6.5); scene.add(roof);
  K.cyl(0.18, 0.25, 3, 0x45443f, 4, 1.5, -4, scene, 8); const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 9), K.lam(0xa8a69e)), 50); crown.position.set(4, 3.6, -4); scene.add(crown);
  const fruits = []; for (let i = 0; i < 7; i++) { const f = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), K.lam(0x45443f)), 30); f.position.set(4 + Math.cos(i) * 1.3, 3.3 + Math.sin(i * 2) * 0.7, -3.1); scene.add(f); fruits.push(f); }
  K.cyl(0.35, 0.3, 0.7, 0x55534e, 2.6, 0.35, -1.6, scene, 12);
  // 황만근 + 대빗자루
  const H = K.person(scene, { x: 0.4, z: 0.6, rot: Math.PI - 0.4, coat: 0x55534e, outfit: 'vest', sleeve: 0xb0aea6, pants: 0x45443f, hair: 'cap', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12106 });
  const broom = new THREE.Group(); K.cyl(0.04, 0.04, 2.0, 0x6e6a62, 0, -0.9, 0, broom, 6); const bh = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.8, 10), K.lam(0x8a867e)), 30); bh.position.y = -2.0; broom.add(bh); H.hold('R', broom, { at: [0, 0, 0], rot: [0.3, 0, 0.2] });
  // 담 너머 둘
  const O = K.person(scene, { x: -2.6, z: -3.4, rot: Math.PI + 0.5, coat: 0x8a867e, outfit: 'vest', sleeve: 0xe6e4de, hair: 'bald', eyes: 'smile', brows: 'up', mouth: 'open', beard: 'goatee', seed: 12107 });
  const A = K.person(scene, { x: -0.8, z: -3.3, rot: Math.PI - 0.2, coat: 0xb0aea6, outfit: 'apron', skirt: 'long', skirtC: 0x55534e, hair: 'kerchief', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12108 });
  const leaves = []; for (let i = 0; i < 12; i++) { const l = K.box(0.16, 0.02, 0.1, 0x6e6a62, 0, 0, 0, scene); leaves.push({ l, k: i / 12 }); }
  cam.position.set(0, 3.0, 8.2); cam.lookAt(0, 1.9, -1.2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), sw = Math.sin(ph * 2);
    H.pose({ lean: 0.25, headPitch: 0.2, torsoYaw: 0.25 * sw, armR: { fwd: 0.6 + 0.3 * sw, out: 0.1, elbow: 0.3 }, armL: { fwd: 0.8, elbow: 0.8 } });
    O.pose({ headTilt: 0.15 * Math.sin(ph), armR: { fwd: 1.3, point: true }, armL: { fwd: 0.4, elbow: 1.2 } });
    A.pose({ headTilt: -0.12 * Math.sin(ph), armL: { fwd: 1.3, elbow: 1.9 }, armR: { fwd: 0.3, elbow: 0.6 } });
    leaves.forEach(o => { const p = (u + o.k) % 1; o.l.position.set(-1.2 + p * 3 + 0.3 * Math.sin(p * 9), 0.1 + Math.sin(p * Math.PI) * 1.2, 1.0 + o.k); o.l.rotation.set(p * 8, p * 5, o.k * 3); });
    crown.rotation.z = 0.04 * Math.sin(ph); fruits.forEach((f, i) => { f.position.y += 0.003 * Math.sin(ph * 2 + i); });
  };
}
