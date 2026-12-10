// 12/11 「키친」 장면3: 밤 부엌 식탁. 단발머리 아가씨(rot -π/2 → +x, 청년 쪽)와 스웨터 청년(rot +π/2 → -x, 아가씨 쪽)이 여러 접시 음식을 사이에 두고 말없이 마주 앉아 먹는다(젓가락). 냄비 김·천장 등 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe4e2da, fog: [0xe0ded6, 20, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1454 });
  K.ground(scene, { color: '#d8d4ca', line: '#ccc8be', tiles: 8, repeat: 8 });
  K.box(10, 4.2, 0.3, 0xd2d0c8, 0, 2.1, -3, scene);
  K.box(3.0, 1.0, 0.8, 0x8a867e, 2.6, 0.5, -2.4, scene); K.box(1.2, 2.6, 0.9, 0xeeece6, -3.4, 1.3, -2.4, scene); K.box(2.6, 0.8, 0.5, 0x9a968c, 2.6, 3.0, -2.6, scene);
  // 식탁
  K.box(2.6, 0.1, 1.4, 0x55534e, 0, 1.0, -0.8, scene); [[-1.2, -0.6], [1.2, -0.6], [-1.2, 0.6], [1.2, 0.6]].forEach(([x, z]) => K.box(0.08, 1.0, 0.08, 0x2e2e2c, x, 0.5, -0.8 + z, scene));
  const dishes = [[-0.6, -0.5], [0, -1.1], [0.6, -0.6], [-0.2, -0.3], [0.4, -0.9]]; dishes.forEach(([x, z], i) => { K.cyl(0.22, 0.18, 0.06, 0xf6f4ee, x, 1.09, z, scene, 16); const f = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), K.lam([0x8a867e, 0x6e6a62, 0xb0aea6][i % 3])), 25); f.scale.y = 0.45; f.position.set(x, 1.14, z); scene.add(f); });
  K.cyl(0.32, 0.28, 0.3, 0x45443f, 0.05, 1.2, -0.75, scene, 16);
  const steam = []; for (let i = 0; i < 4; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), K.lam(0xf8f7f3)), 60); scene.add(m); steam.push({ m, k: i / 4 }); }
  const pend = new THREE.Group(); pend.position.set(0, 4.2, -0.8); scene.add(pend); K.box(0.02, 1.2, 0.02, 0x2e2e2c, 0, -0.6, 0, pend); const sh = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.35, 16, 1, true), K.lam(0x45443f)), 30); sh.position.y = -1.3; pend.add(sh);
  const G = K.person(scene, { x: -1.5, z: -0.8, rot: -Math.PI / 2, coat: 0x9a968c, outfit: 'sweater', skirt: 'a', skirtC: 0x45443f, hair: 'bob', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 14541 });
  const Y = K.person(scene, { x: 1.5, z: -0.8, rot: Math.PI / 2, coat: 0x45443f, outfit: 'sweater', pants: 0x2e2e2c, hair: 'curly', eyes: 'dot', brows: 'worried', mouth: 'line', seed: 14542 });
  [G, Y].forEach(p => { const ch = K.box(0.4, 0.02, 0.02, 0x1e1e1e, 0, 0, 0, scene); p.hold('R', ch, { at: [0, -0.12, 0.05], rot: [0, Math.PI / 2, 0.4] }); });
  cam.position.set(0.0, 2.6, 4.6); cam.lookAt(0, 1.4, -0.9);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    G.pose({ bob: -0.5, headPitch: 0.2, armR: { fwd: 1.2 + 0.25 * Math.max(0, Math.sin(ph)), elbow: 1.3 }, armL: { fwd: 0.9, elbow: 1.2 } });
    Y.pose({ bob: -0.5, headPitch: 0.25, armR: { fwd: 1.2 + 0.25 * Math.max(0, Math.sin(ph + Math.PI)), elbow: 1.3 }, armL: { fwd: 0.9, elbow: 1.2 } });
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(0.05 + 0.18 * Math.sin(ph * 2 + o.k * 6), 1.4 + p * 0.6, -0.75 + 0.15 * Math.cos(o.k * 6)); o.m.scale.setScalar(0.6 + p); });
    pend.rotation.z = 0.05 * Math.sin(ph);
  };
}
