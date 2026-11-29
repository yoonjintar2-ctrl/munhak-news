// 11/30 『이처럼 사소한 것들』 장면②(after 3): 이른 겨울 아침 수녀원 뒤뜰(밝은 눈 바닥). 납작모자·작업복 사내가 석탄 창고 문을 열고 놀라 멈추고, 창고 안 석탄 더미 곁에 맨발의 소녀(긴 치마·머릿수건 없이 단발)가 웅크려 고개를 든다. 사내 입김·문짝 흔들림·눈송이. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6e0, fog: [0xe4e2dc, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#eae8e2', line: '#dedad2', tiles: 6, repeat: 4 });
  K.backdrop(scene, { kind: 'town', seed: 1130, near: false });
  // 수녀원 담 + 아치 창 + 종탑
  K.box(20, 6, 1.0, 0xc8c4bb, 2, 3, -9, scene); for (let i = 0; i < 5; i++) { K.box(1.0, 2.0, 0.1, 0x55534e, -4 + i * 3, 3.6, -8.45, scene); K.cyl(0.5, 0.5, 0.1, 0x55534e, -4 + i * 3, 4.6, -8.45, scene, 12).rotation.x = Math.PI / 2; }
  K.box(2.2, 4, 2.2, 0xb0aca4, 8.5, 8, -9.5, scene); const roofT = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.8, 2, 4), K.lam(0x45443f)), 30); roofT.position.set(8.5, 11, -9.5); roofT.rotation.y = Math.PI / 4; scene.add(roofT); K.box(0.12, 1.0, 0.12, 0x2a2a28, 8.5, 12.4, -9.5, scene); K.box(0.6, 0.12, 0.12, 0x2a2a28, 8.5, 12.6, -9.5, scene);
  // 석탄 창고: 벽 3면 + 지붕 + 안 어둡게 + 석탄 더미
  const S = new THREE.Group(); S.position.set(-2.6, 0, -3.8); scene.add(S);
  K.box(4.2, 3.6, 0.2, 0x6e6c66, 0, 1.8, -1.6, S); K.box(0.2, 3.6, 3.2, 0x6e6c66, -2.1, 1.8, 0, S); K.box(0.2, 3.6, 3.2, 0x6e6c66, 2.1, 1.8, 0, S); K.box(4.6, 0.2, 3.6, 0x3a3936, 0, 3.7, 0, S);
  const dark = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 3.5), K.lam(0x55534e)); dark.position.set(0, 1.8, -1.45); S.add(dark);
  const pile = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x2a2a28)), 40); pile.position.set(-1.0, 0, -0.6); S.add(pile);
  const door = new THREE.Group(); door.position.set(2.1, 0, 1.6); S.add(door); K.box(2.0, 3.4, 0.12, 0x8a8782, -1.0, 1.7, 0, door); K.box(1.8, 0.12, 0.14, 0x45443f, -1.0, 2.6, 0, door); K.box(1.8, 0.12, 0.14, 0x45443f, -1.0, 0.8, 0, door);
  // 소녀: 웅크림(bob), 단발, 맨발
  const G = K.person(scene, { x: -2.2, z: -3.8, rot: Math.PI - 0.2, coat: 0xb0aca4, outfit: 'sweater', skirt: 'long', skirtC: 0x6e6c66, hair: 'bob', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 11314, scale: 0.85 });
  // 사내
  const P = K.person(scene, { x: 1.4, z: -1.4, rot: Math.PI / 2 - 0.3, coat: 0x45443f, outfit: 'coat', hair: 'cap', scarf: 0xeeece6, beard: 'mustache', eyes: 'wide', brows: 'up', mouth: 'open', seed: 11310 });
  // 손수레·양동이
  K.box(1.2, 0.6, 0.8, 0x55534e, 4.0, 0.7, -2.6, scene); K.cyl(0.3, 0.3, 0.1, 0x2a2a28, 4.0, 0.3, -2.1, scene, 12).rotation.x = Math.PI / 2; K.cyl(0.3, 0.25, 0.6, 0x6e6c66, 3.0, 0.3, -0.6, scene, 10);
  const breath = []; for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(b); breath.push({ b, k: i / 3 }); }
  const snow = []; for (let i = 0; i < 26; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); snow.push({ f, x: -8 + (i * 2.37) % 16, z: -6 + (i * 1.31) % 8, k: (i * 0.173) % 1 }); }
  cam.position.set(2.6, 3.4, 6.8); cam.lookAt(-0.6, 1.8, -2.8);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ lean: -0.1, headPitch: 0.1, armL: { fwd: 1.4, elbow: 0.4, out: 0.3 }, armR: { fwd: 0.6 + 0.2 * Math.sin(ph * 2), elbow: 1.0 } });
    G.pose({ bob: -0.9, lean: 0.3, headPitch: -0.25, armL: { fwd: 1.2, elbow: 2.2, out: -0.3 }, armR: { fwd: 1.2, elbow: 2.2, out: -0.3 } });
    door.rotation.y = -1.7 + 0.06 * Math.sin(ph * 2);
    breath.forEach(o => { const p = (u * 2 + o.k) % 1; o.b.position.set(0.9 - p * 0.7, 3.25 + p * 0.3, -1.4); o.b.scale.setScalar(0.5 + p * 1.5); o.b.material.opacity = 0.8 * (1 - p); });
    snow.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(o.x + 0.3 * Math.sin(p * 6 + o.k * 9), 8 - p * 8, o.z); });
  };
}
