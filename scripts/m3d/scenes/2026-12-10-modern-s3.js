// 12/10 「비둘기」 장면3: 밤의 좁은 호텔 방. 철제 침대에 반쯤 몸을 일으킨 속셔츠 사내(침대 위, rot π-0.8 → 왼쪽 앞, 창 쪽)가 창을 본다. 창밖 번개 번쩍임·빗줄기, 커튼 펄럭임. 세면대·옷 걸친 의자·전등. 밤 장면이라 조금 어둡게. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xc8c6c0, fog: [0xc4c2bc, 25, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1319, night: true });
  K.ground(scene, { color: '#bcb8ae', line: '#b2aea4', tiles: 8, repeat: 8 });
  K.box(8, 3.2, 0.2, 0xc8c6be, 0, 1.6, -3, scene); K.box(0.2, 3.2, 6, 0xc0beb6, -3.0, 1.6, -0.5, scene);
  // 창(왼쪽 벽) + 번개
  const glass = K.box(0.05, 1.4, 1.2, 0x55534e, -2.88, 1.9, -1.2, scene);
  K.box(0.07, 1.4, 0.05, 0x2e2e2c, -2.86, 1.9, -1.2, scene); K.box(0.07, 0.05, 1.2, 0x2e2e2c, -2.86, 1.9, -1.2, scene);
  const rain = []; for (let i = 0; i < 10; i++) { const r = K.box(0.01, 0.25, 0.01, 0xeeece6, -2.84, 2, -1.7 + i * 0.1, scene); rain.push({ r, k: (i * 0.37) % 1 }); }
  const curtain = new THREE.Group(); curtain.position.set(-2.75, 2.65, -0.5); scene.add(curtain); K.box(0.04, 1.5, 0.5, 0xeeece6, 0, -0.75, 0, curtain);
  // 침대
  K.box(1.3, 0.5, 2.4, 0xeeece6, -0.6, 0.4, -1.5, scene); K.box(1.35, 1.0, 0.06, 0x2e2e2c, -0.6, 0.6, -2.75, scene); K.box(1.0, 0.15, 0.5, 0xf6f4ee, -0.6, 0.72, -2.4, scene);
  const blanket = K.box(1.32, 0.12, 1.3, 0x9a968c, -0.6, 0.7, -0.9, scene);
  // 세면대·의자·전등
  K.box(0.6, 0.1, 0.4, 0xf2f0ea, 2.2, 1.0, -2.7, scene); K.cyl(0.05, 0.05, 1.0, 0x8a867e, 2.2, 0.5, -2.7, scene, 6); K.box(0.4, 0.5, 0.03, 0xd8d6ce, 2.2, 1.6, -2.88, scene);
  K.box(0.5, 0.06, 0.5, 0x45443f, 1.3, 0.5, -1.0, scene); K.box(0.5, 0.6, 0.06, 0x45443f, 1.3, 0.8, -1.25, scene); K.box(0.5, 0.3, 0.08, 0x6e6a62, 1.3, 0.75, -1.18, scene);
  const bulb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), K.lam(0xf6f4ee)), 40); bulb.position.set(0.5, 3.0, -1.2); scene.add(bulb); K.line([[0.5, 3.2, -1.2], [0.5, 3.12, -1.2]], scene);
  // 사내
  const P = K.person(scene, { x: -0.6, z: -1.3, rot: Math.PI - 0.8, coat: 0xd8d6ce, outfit: 'sweater', pants: 0x6e6a62, hair: 'short', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 12219 });
  cam.position.set(1.0, 2.3, 4.6); cam.lookAt(-0.6, 1.2, -1.4);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ bob: -0.45, lean: -0.15, headYaw: 0.35, headPitch: -0.05, armL: { fwd: 0.4, out: 0.2, elbow: 0.3 }, armR: { fwd: 0.6, out: -0.1, elbow: 1.2 } });
    const flash = K.win(ph, 0.3, 0.36, 0.02) + 0.6 * K.win(ph, 0.42, 0.46, 0.02);
    glass.material.color.setScalar(0.33 + 0.62 * flash);
    rain.forEach(o => { const p = (u * 3 + o.k) % 1; o.r.position.y = 2.5 - p * 1.1; });
    curtain.rotation.x = 0.25 + 0.15 * Math.sin(ph * 3);
  };
}
