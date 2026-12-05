// 12/6 임철우 「사평역」 대표: 시골 간이역 대합실. 한가운데 둥근 톱밥 난로와 연통, 털모자 늙은 역장이 톱밥 한 줌을 던져 넣고, 나무 긴 의자에 외투 차림 사람들이 웅크려 앉았다. 창밖 함박눈, 난롯불 일렁임, 매달린 전등 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6de, fog: [0xe4e2da, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1271 });
  K.ground(scene, { color: '#d6d2c6', line: '#cac6ba', tiles: 8, repeat: 8 });
  // 뒷벽 큰 창 둘(밖은 밤 + 눈)
  const wins = [-3.2, 3.2].map(x => { K.box(3.0, 2.4, 0.1, 0x55534e, x, 3.4, -6.85, scene); K.box(2.7, 2.1, 0.12, 0x9a968c, x, 3.4, -6.8, scene); K.box(0.08, 2.1, 0.14, 0x3a3a38, x, 3.4, -6.76, scene); return x; });
  const snow = []; for (let i = 0; i < 36; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.05, 6), K.flat(0xffffff)); scene.add(m); snow.push({ m, k: i / 36, x: wins[i % 2] - 1.2 + ((i * 0.37) % 2.4) }); }
  // 매표 창구(오른쪽 벽쪽)
  K.box(2.4, 2.2, 1.0, 0x8a867e, 6.2, 1.1, -5.6, scene); K.box(1.0, 0.6, 0.05, 0xeeece4, 6.2, 1.7, -5.08, scene);
  // 벽시계
  const clock = K.cyl(0.45, 0.45, 0.08, 0xf2f0ea, 0, 5.2, -6.8, scene, 20); clock.rotation.x = Math.PI / 2; const hand = K.box(0.04, 0.35, 0.04, 0x1e1e1e, 0, 5.3, -6.7, scene);
  // 난로 + 연통 + 불빛
  K.cyl(0.75, 0.85, 1.6, 0x3a3a38, 0, 0.8, -1.5, scene, 18); K.cyl(0.8, 0.8, 0.12, 0x1e1e1e, 0, 1.65, -1.5, scene, 18);
  K.cyl(0.15, 0.15, 5, 0x45443f, 0, 4.2, -1.5, scene, 8);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(0.28, 16), K.flat(0xfbfaf6)); glow.position.set(0, 0.75, -0.62); scene.add(glow);
  // 긴 의자 셋
  [[-4.2, -2.6, 0.5], [4.2, -2.6, -0.5], [-3.8, 1.2, 0.25]].forEach(([x, z, r]) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g); K.box(3.4, 0.15, 0.7, 0x6e6a62, 0, 0.75, 0, g); K.box(3.4, 0.7, 0.1, 0x6e6a62, 0, 1.2, -0.35, g); [-1.5, 1.5].forEach(a => K.box(0.12, 0.75, 0.6, 0x45443f, a, 0.37, 0, g)); });
  // 보따리
  const bundle = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), K.lam(0xb0aea6)), 40); bundle.position.set(3.2, 1.2, -2.6); scene.add(bundle);
  // 역장(난로 곁, 톱밥 한 줌)
  const M = K.person(scene, { x: 1.4, z: -0.6, rot: Math.PI / 2 + 0.6, coat: 0x3a3a38, outfit: 'coat', hair: 'cap', beard: 'mustache', eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 12071 });
  // 앉은 사람들(낮춤)
  const A = K.person(scene, { x: -4.6, z: -2.4, rot: 0.5 + Math.PI, coat: 0x55534e, outfit: 'longcoat', hair: 'short', glasses: true, eyes: 'dot', brows: 'worried', mouth: 'line', scarf: 0xeeece4, seed: 12072 });
  const B = K.person(scene, { x: 4.6, z: -2.4, rot: -0.5 + Math.PI, coat: 0x8a867e, outfit: 'coat', skirt: 'pencil', skirtC: 0x45443f, hair: 'curly', eyes: 'oval', brows: 'flat', mouth: 'small', seed: 12073 });
  const C = K.person(scene, { x: -3.4, z: 1.4, rot: 0.25 + Math.PI, coat: 0x6e6a62, outfit: 'vest', sleeve: 0xc8c6be, hair: 'bald', beard: 'goatee', eyes: 'closed', brows: 'thick', mouth: 'frown', seed: 12074 });
  const dust = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 4, 3), K.flat(0x55534e)); scene.add(m); dust.push({ m, k: i / 8 }); }
  const lamp = new THREE.Group(); lamp.position.set(-1.5, 6.5, -2.5); scene.add(lamp); K.line([[0, 0, 0], [0, -1.2, 0]], lamp); K.box(0.5, 0.3, 0.5, 0xf6f4ee, 0, -1.3, 0, lamp);
  cam.position.set(0.3, 3.5, 8.4); cam.lookAt(0, 1.8, -2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), toss = K.win(ph, 0.2, 0.5, 0.08);
    M.pose({ lean: 0.2, headPitch: 0.3, armR: { fwd: 0.6 + 0.6 * toss, elbow: 0.8 - 0.5 * toss }, armL: { fwd: 0.3, elbow: 1.2 } });
    A.pose({ bob: -0.75, lean: -0.2, headPitch: 0.2, armL: { fwd: 0.5, elbow: 1.2 }, armR: { fwd: 0.5, elbow: 1.2 } });
    B.pose({ bob: -0.75, headYaw: 0.3 * Math.sin(ph), armL: { fwd: 0.7, elbow: 1.5 }, armR: { fwd: 0.7, elbow: 1.5 } });
    C.pose({ bob: -0.75, lean: -0.3, headPitch: 0.35 + 0.05 * Math.sin(ph * 2), armL: { fwd: 0.35, elbow: 1.0 }, armR: { fwd: 0.35, elbow: 1.0 } });
    glow.scale.setScalar(1 + 0.3 * Math.sin(ph * 4) + 0.4 * toss);
    dust.forEach(o => { const p = (u * 3 + o.k) % 1; o.m.visible = toss > 0.1; o.m.position.set(1.0 - p * 0.9 + o.k * 0.2, 2.4 - p * 0.8, -1.0 - o.k * 0.3); });
    snow.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.15 * Math.sin(ph + o.k * 7), 4.4 - p * 2.0, -6.7); });
    lamp.rotation.z = 0.08 * Math.sin(ph); hand.rotation.z = -u * 0.5;
  };
}
