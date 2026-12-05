// 12/6 「사평역」 장면3: 대합실 긴 의자에 머릿수건 쓴 두 아낙이 큰 보따리를 끼고 수다를 떨고, 맞은편 의자에서는 낡은 외투 덮은 여자가 몸을 기대고 잠들어 있다. 난롯불, 손짓, 잠든 숨결, 창밖 눈. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6de, fog: [0xe4e2da, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1274 });
  K.ground(scene, { color: '#d6d2c6', line: '#cac6ba', tiles: 8, repeat: 8 });
  K.box(3, 2.2, 0.1, 0x55534e, -3.5, 3.4, -6.85, scene); K.box(2.7, 1.9, 0.12, 0x8a867e, -3.5, 3.4, -6.8, scene);
  const snow = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.05, 6), K.flat(0xffffff)); scene.add(m); snow.push({ m, k: (i * 0.618) % 1, x: -4.7 + (i * 0.37) % 2.4 }); }
  const bench = (x, z, r) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = r; scene.add(g); K.box(3.4, 0.15, 0.7, 0x6e6a62, 0, 0.75, 0, g); K.box(3.4, 0.7, 0.1, 0x6e6a62, 0, 1.2, -0.35, g); [-1.5, 1.5].forEach(a => K.box(0.12, 0.75, 0.6, 0x45443f, a, 0.37, 0, g)); };
  bench(-2.4, -3.0, 0.15); bench(3.0, -1.6, -0.6);
  K.cyl(0.7, 0.8, 1.5, 0x3a3a38, 0.6, 0.75, -4.6, scene, 16); K.cyl(0.14, 0.14, 5, 0x45443f, 0.6, 4, -4.6, scene, 8);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(0.25, 16), K.flat(0xfbfaf6)); glow.position.set(0.6, 0.7, -3.78); scene.add(glow);
  [[-1.0, 1.3, -2.6, 0.55], [-3.9, 1.25, -2.9, 0.5]].forEach(([x, y, z, r]) => { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), K.lam(0xb0aea6)), 40); b.scale.y = 0.85; b.position.set(x, y, z); scene.add(b); });
  const W1 = K.person(scene, { x: -2.9, z: -2.8, rot: Math.PI + 0.45, coat: 0x8a867e, outfit: 'apron', skirt: 'long', skirtC: 0x45443f, hair: 'kerchief', eyes: 'smile', brows: 'up', mouth: 'open', seed: 12078 });
  const W2 = K.person(scene, { x: -1.7, z: -2.9, rot: Math.PI - 0.5, coat: 0x55534e, outfit: 'jeogori', skirt: 'tiered', skirtC: 0x9a968c, hair: 'kerchief', eyes: 'oval', brows: 'flat', mouth: 'smile', seed: 12079 });
  const S = K.person(scene, { x: 3.1, z: -1.5, rot: Math.PI + 0.6, coat: 0x3a3a38, outfit: 'longcoat', skirt: 'a', skirtC: 0x55534e, hair: 'long', eyes: 'closed', brows: 'flat', mouth: 'small', seed: 12080 });
  cam.position.set(0.4, 3.1, 6.6); cam.lookAt(0, 1.8, -2.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), talk = K.win(ph, 0.1, 0.55, 0.1);
    W1.pose({ bob: -0.75, headYaw: 0.6, torsoYaw: 0.2, armR: { fwd: 0.9 + 0.5 * talk, elbow: 1.0, out: 0.2 }, armL: { fwd: 0.7, elbow: 1.4 } });
    W2.pose({ bob: -0.75, headYaw: -0.6, headPitch: 0.05 * Math.sin(ph * 3), armL: { fwd: 0.7 + 0.3 * (1 - talk), elbow: 1.2 }, armR: { fwd: 0.7, elbow: 1.4 } });
    S.pose({ bob: -0.75, lean: -0.25, headTilt: 0.35, headPitch: 0.15 + 0.03 * Math.sin(ph), torsoYaw: 0.02 * Math.sin(ph), armL: { fwd: 0.6, elbow: 1.6 }, armR: { fwd: 0.6, elbow: 1.6 } });
    glow.scale.setScalar(1 + 0.3 * Math.sin(ph * 4));
    snow.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(o.x + 0.1 * Math.sin(ph + o.k * 7), 4.3 - p * 1.8, -6.7); });
  };
}
