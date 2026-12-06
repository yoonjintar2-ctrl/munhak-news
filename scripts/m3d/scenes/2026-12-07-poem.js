// 12/7 「미라보 다리」: 저녁 파리 센강의 쇠 아치 다리 위, 긴 외투의 남자(오른쪽 x+, rot +π/2 → 왼쪽을 봄)와 주름치마의 여자(왼쪽, rot -π/2 → 오른쪽을 봄)가 두 손을 맞잡고 마주 선다. 다리 아래 물결이 오른쪽→왼쪽으로 흐르고(배경 흐름, 사람은 서 있음), 가로등 불빛 흔들림, 먼 종탑, 새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede8, fog: [0xeae9e4, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1271 });
  // 강물
  const water = new THREE.Mesh(new THREE.PlaneGeometry(120, 40), K.flat(0xd6d5d0)); water.rotation.x = -Math.PI / 2; water.position.set(0, -2.5, -6); scene.add(water);
  const waves = []; for (let i = 0; i < 30; i++) { const w = K.box(1.6 + (i % 3) * 0.6, 0.02, 0.08, 0x8a867e, 0, -2.45, -14 + (i * 0.9) % 22, scene); waves.push({ w, k: (i * 0.37) % 1 }); }
  // 강둑 + 종탑(뒤)
  K.box(80, 1.5, 3, 0xc8c6be, 0, -1.8, -18, scene);
  K.box(1.6, 9, 1.6, 0x8a867e, -14, 3, -22, scene); const spire = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.3, 3, 4), K.lam(0x55534e)), 30); spire.position.set(-14, 9, -22); spire.rotation.y = Math.PI / 4; scene.add(spire);
  const bell = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.6, 12, 1, true), K.lam(0x2e2e2c, { side: THREE.DoubleSide })), 30); bell.position.set(-14, 6.6, -21.1); scene.add(bell);
  // 다리 상판 + 아치 + 난간
  K.box(30, 0.5, 4, 0xa8a69e, 0, -0.25, 0, scene);
  for (const z of [-2, 2]) { const arch = K.inked(new THREE.Mesh(new THREE.TorusGeometry(9, 0.25, 6, 40, Math.PI), K.lam(0x45443f)), 40); arch.position.set(0, -9.6, z); scene.add(arch); K.box(30, 0.12, 0.12, 0x2e2e2c, 0, 1.1, z, scene); for (let x = -14; x <= 14; x += 2) K.box(0.06, 1.1, 0.06, 0x45443f, x, 0.55, z, scene); }
  // 가로등 둘
  const lamps = [];
  for (const x of [-5, 5]) { K.cyl(0.09, 0.12, 4.2, 0x2e2e2c, x, 2.1, -2.2, scene, 8); const g = new THREE.Group(); g.position.set(x, 4.2, -2.2); scene.add(g); const lb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 8), K.lam(0xfbfaf6)), 40); lb.position.y = -0.4; g.add(lb); K.line([[0, 0, 0], [0, -0.1, 0]], g); lamps.push({ g, lb }); }
  // 두 사람
  const M = K.person(scene, { x: 0.75, z: 0.2, rot: Math.PI / 2, coat: 0x3a3a38, outfit: 'longcoat', hair: 'fedora', eyes: 'closed', brows: 'worried', mouth: 'line', seed: 12071 });
  const W = K.person(scene, { x: -0.75, z: 0.2, rot: -Math.PI / 2, coat: 0x8a867e, outfit: 'coat', skirt: 'pleat', skirtC: 0x55534e, hair: 'bun', eyes: 'oval', brows: 'worried', mouth: 'small', scarf: 0xf2f0ea, seed: 12072 });
  const B = K.bird(scene, { cx: 4, cy: 8, cz: -16, rx: 8, rz: 3, s: 0.8 });
  cam.position.set(0.5, 3.6, 9.5); cam.lookAt(0, 1.2, -0.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    M.pose({ headPitch: 0.15, headTilt: 0.06 * Math.sin(ph), lean: 0.04, armL: { fwd: 0.75, elbow: 0.5 }, armR: { fwd: 0.75, elbow: 0.5 } });
    W.pose({ headPitch: -0.05 + 0.05 * Math.sin(ph), headTilt: -0.08, armL: { fwd: 0.75, elbow: 0.5 }, armR: { fwd: 0.75, elbow: 0.5 } });
    waves.forEach(o => { const p = (u + o.k) % 1; o.w.position.x = 16 - p * 32; });
    lamps.forEach((l, i) => { l.lb.scale.setScalar(1 + 0.08 * Math.sin(ph * 4 + i)); });
    bell.rotation.z = 0.35 * Math.sin(ph * 2);
    if (B && B.update) B.update(ph);
  };
}
