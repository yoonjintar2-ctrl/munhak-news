// 12/6 「사평역」 장면2: 대합실 창가. 목도리 두른 앳된 청년이 긴 의자에 고개 숙여 앉았고, 조금 떨어진 의자에 짧은 머리 중년 사내가 무릎에 손을 얹고 창밖 눈을 바라본다. 창밖 눈, 연통 김, 청년 손가락 꼼지락. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6de, fog: [0xe4e2da, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1273 });
  K.ground(scene, { color: '#d6d2c6', line: '#cac6ba', tiles: 8, repeat: 8 });
  K.box(5.5, 2.6, 0.1, 0x55534e, 0, 3.3, -6.85, scene); K.box(5.2, 2.3, 0.12, 0x8a867e, 0, 3.3, -6.8, scene); [-1.3, 0, 1.3].forEach(x => K.box(0.08, 2.3, 0.14, 0x3a3a38, x, 3.3, -6.76, scene));
  const snow = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.05, 6), K.flat(0xffffff)); scene.add(m); snow.push({ m, k: (i * 0.618) % 1, x: -2.5 + (i * 0.53) % 5 }); }
  const bench = (x, z, r) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g); K.box(3.2, 0.15, 0.7, 0x6e6a62, 0, 0.75, 0, g); K.box(3.2, 0.7, 0.1, 0x6e6a62, 0, 1.2, -0.35, g); [-1.4, 1.4].forEach(a => K.box(0.12, 0.75, 0.6, 0x45443f, a, 0.37, 0, g)); };
  bench(-2.6, -2.8, 0); bench(2.6, -2.8, 0);
  K.cyl(0.15, 0.15, 6, 0x45443f, 5.6, 3, -4.5, scene, 8); K.cyl(0.6, 0.7, 1.4, 0x3a3a38, 5.6, 0.7, -4.5, scene, 16);
  const steam = []; for (let i = 0; i < 5; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), K.lam(0xf6f5f1)), 60); scene.add(m); steam.push({ m, k: i / 5 }); }
  const bag = K.box(0.8, 0.6, 0.4, 0x3a3a38, -1.0, 1.1, -2.8, scene);
  const Y = K.person(scene, { x: -2.8, z: -2.6, rot: Math.PI, coat: 0x45443f, outfit: 'sweater', hair: 'short', eyes: 'closed', brows: 'worried', mouth: 'frown', scarf: 0xeeece4, seed: 12076 });
  const O = K.person(scene, { x: 2.6, z: -2.6, rot: Math.PI - 0.9, coat: 0x6e6a62, outfit: 'coat', hair: 'bald', eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 12077 });
  cam.position.set(0.2, 3.0, 6.0); cam.lookAt(0, 2.0, -3);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    Y.pose({ bob: -0.75, lean: -0.35, headPitch: 0.45, armL: { fwd: 0.45, elbow: 1.1 + 0.1 * Math.sin(ph * 3) }, armR: { fwd: 0.45, elbow: 1.1 - 0.1 * Math.sin(ph * 3) } });
    O.pose({ bob: -0.75, headYaw: -0.5 + 0.15 * K.win(ph, 0.4, 0.8, 0.1), armL: { fwd: 0.5, elbow: 1.0 }, armR: { fwd: 0.5, elbow: 1.0 } });
    snow.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.1 * Math.sin(ph + o.k * 7), 4.4 - p * 2.2, -6.7); });
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(5.6 + 0.2 * Math.sin(ph + o.k * 6), 1.6 + p * 1.5, -4.5); o.m.scale.setScalar(0.5 + p); });
  };
}
