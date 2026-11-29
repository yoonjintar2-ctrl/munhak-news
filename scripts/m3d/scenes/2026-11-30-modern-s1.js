// 11/30 『이처럼 사소한 것들』 장면①(after 1): 1950년대 오래된 저택 부엌(밝게). 머리를 틀어 올린 나이 든 부인(카디건·긴 치마·안경)이 식탁 앞 어린 소년에게 책을 건네고, 앞치마 두른 젊은 어머니가 화덕 곁에서 돌아본다. 주전자 김·창가 커튼·식탁 위 고양이 꼬리 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6e0, fog: [0xe4e2dc, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d6d2c8', line: '#ccc8be', tiles: 10, repeat: 4 });
  K.box(40, 10, 0.3, 0xeceae4, 0, 5, -6, scene);
  // 화덕(레인지) + 주전자 + 선반 접시 + 창 + 커튼
  K.box(2.6, 2.0, 1.2, 0x45443f, 4.2, 1.0, -5.2, scene); K.box(2.8, 0.15, 1.3, 0x2a2a28, 4.2, 2.05, -5.2, scene); K.cyl(0.4, 0.5, 0.6, 0x6e6c66, 3.8, 2.45, -5.0, scene, 14); K.cyl(0.05, 0.08, 0.4, 0x55534e, 4.25, 2.6, -5.0, scene, 6).rotation.z = -1.0;
  K.box(3.6, 0.12, 0.5, 0x6e6c66, -3.6, 5.0, -5.7, scene); for (let i = 0; i < 5; i++) K.cyl(0.32, 0.32, 0.05, 0xfbfaf6, -5.0 + i * 0.7, 5.4, -5.7, scene, 16).rotation.x = Math.PI / 2 - 0.2;
  K.box(2.4, 2.2, 0.08, 0xfbfaf6, 0.4, 5.0, -5.82, scene); K.box(0.1, 2.2, 0.12, 0x55534e, 0.4, 5.0, -5.76, scene);
  const curt = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.6, 3, 8), new THREE.MeshLambertMaterial({ color: 0xc8c4bb, side: THREE.DoubleSide })); curt.position.set(-1.2, 4.9, -5.6); scene.add(curt); const cb = curt.geometry.attributes.position.array.slice();
  // 식탁 + 의자 + 빵·찻주전자
  K.box(3.2, 0.12, 1.6, 0x8a8782, -0.6, 1.7, -2.6, scene); [[-2.0, -3.3], [0.8, -3.3], [-2.0, -1.9], [0.8, -1.9]].forEach(([x, z]) => K.box(0.1, 1.7, 0.1, 0x2a2a28, x, 0.85, z, scene));
  K.cyl(0.35, 0.3, 0.35, 0x55534e, -1.6, 1.95, -2.8, scene, 12); K.box(0.6, 0.25, 0.3, 0xc8c4bb, 0.2, 1.88, -2.9, scene);
  const cat = new THREE.Group(); cat.position.set(0.6, 1.9, -2.3); scene.add(cat); const cb2 = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), K.lam(0x2a2a28)), 40); cb2.scale.set(1.3, 0.7, 0.8); cat.add(cb2);
  const tail = new THREE.Group(); tail.position.set(0.38, 0.05, 0); cat.add(tail); K.cyl(0.04, 0.04, 0.6, 0x2a2a28, 0.1, 0.25, 0, tail, 5).rotation.z = -0.4;
  // 소년(작게), 부인, 어머니
  const B = K.person(scene, { x: -0.6, z: -1.2, rot: Math.PI + 0.3, coat: 0x6e6c66, outfit: 'sweater', hair: 'short', eyes: 'wide', brows: 'up', mouth: 'smile', seed: 11311, scale: 0.62 });
  const W = K.person(scene, { x: -2.6, z: -1.3, rot: -Math.PI / 2 + 0.3, coat: 0x55534e, outfit: 'longcoat', skirt: 'tiered', skirtC: 0x3a3936, hair: 'bun', hairC: 0x8a8782, glasses: true, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 11312 });
  const book = K.box(0.5, 0.36, 0.12, 0x2a2a28, 0, 0, 0, new THREE.Group()); W.hold('L', book.parent, { at: [0, -0.1, 0.05], rot: [0, 0, 0] });
  const M = K.person(scene, { x: 2.8, z: -3.6, rot: Math.PI - 0.6, coat: 0xb0aca4, outfit: 'apron', skirt: 'a', skirtC: 0x55534e, hair: 'ponytail', eyes: 'oval', brows: 'flat', mouth: 'small', seed: 11313 });
  const steam = []; for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true })); scene.add(s); steam.push({ s, k: i / 4 }); }
  cam.position.set(0.2, 3.6, 6.6); cam.lookAt(-0.2, 2.2, -2.4);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    W.pose({ lean: 0.15, headPitch: 0.2, armL: { fwd: 1.2 + 0.1 * s, elbow: 0.5, out: -0.1 }, armR: { fwd: 0.2, elbow: 0.3 } });
    B.pose({ headPitch: -0.2, armL: { fwd: 1.3, elbow: 0.6, out: 0.1 }, armR: { fwd: 1.0 + 0.2 * s, elbow: 0.8 } });
    M.pose({ headYaw: 0.4 * Math.sin(ph), armR: { fwd: 0.8, elbow: 1.2 }, armL: { fwd: 0.4, elbow: 0.8 } });
    tail.rotation.z = 0.5 * Math.sin(ph * 3);
    for (let i = 0; i < cb.length / 3; i++) { const y = cb[i * 3 + 1]; curt.geometry.attributes.position.array[i * 3 + 2] = 0.1 * (1.3 - y) / 2.6 * Math.sin(ph * 2 + cb[i * 3] * 2); } curt.geometry.attributes.position.needsUpdate = true;
    steam.forEach(o => { const p = (ph / (Math.PI * 2) + o.k) % 1; o.s.position.set(4.5 + 0.3 * p, 2.9 + p * 1.2, -5.0); o.s.scale.setScalar(0.6 + p * 1.6); o.s.material.opacity = 0.7 * (1 - p); });
  };
}
