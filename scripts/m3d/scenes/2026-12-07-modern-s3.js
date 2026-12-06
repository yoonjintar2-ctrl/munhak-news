// 12/7 「연금술사」 장면3: 모래 언덕 꼭대기에서 망토 차림 산티아고(rot π, 정면)가 두 팔을 벌리고, 둘레로 모래바람이 휘돈다. 아래 천막 앞에서 수염 난 연금술사(왼쪽, rot π-0.4)와 병사 둘(오른쪽, rot π+0.5)이 팔로 얼굴을 가리며 올려다본다. 모래 알갱이 회오리·망토·천막 펄럭. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 25, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#e2ded2', line: '#d8d4c8', tiles: 4, repeat: 4 });
  const dune = K.inked(new THREE.Mesh(new THREE.SphereGeometry(4, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xd6d2c6)), 20); dune.scale.y = 0.45; dune.position.set(0, 0, -4); scene.add(dune);
  [[-14, -22, 8], [12, -26, 10]].forEach(([x, z, r]) => { const d = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xdcd8cc)), 20); d.scale.y = 0.35; d.position.set(x, 0, z); scene.add(d); });
  // 천막 + 깃발 + 창 무더기
  const tents = [[-5, -2.5], [5.2, -2]].map(([x, z]) => { const t = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.6, 2, 6), K.lam(0xc8c6be)), 20); t.position.set(x, 1, z); scene.add(t); const flag = K.box(0.7, 0.35, 0.03, 0x2e2e2c, x + 0.4, 2.6, z, scene); K.cyl(0.03, 0.03, 1.2, 0x2e2e2c, x, 2.4, z, scene, 6); return flag; });
  [-0.3, 0, 0.3].forEach(r => { const s = K.cyl(0.03, 0.03, 2.4, 0x45443f, 6.8, 1.1, 0, scene, 6); s.rotation.z = r; });
  // 산티아고(언덕 위)
  const P = K.person(scene, { x: 0, z: -4, rot: Math.PI, coat: 0x45443f, outfit: 'longcoat', hair: 'curly', eyes: 'closed', brows: 'flat', mouth: 'line', scarf: 0xe6e4de, seed: 12090 });
  // 연금술사 + 병사 둘
  const A = K.person(scene, { x: -2.6, z: 1.2, rot: Math.PI - 0.5, coat: 0xd8d6ce, outfit: 'durumagi', hair: 'kerchief', eyes: 'narrow', brows: 'thick', mouth: 'line', beard: 'beard', seed: 12091 });
  const S1 = K.person(scene, { x: 2.4, z: 1.0, rot: Math.PI + 0.6, coat: 0x6e6a62, outfit: 'coat', hair: 'kerchief', eyes: 'wide', brows: 'worried', mouth: 'open', beard: 'mustache', seed: 12092 });
  const S2 = K.person(scene, { x: 3.6, z: 0.2, rot: Math.PI + 0.7, coat: 0x3a3a38, outfit: 'vest', sleeve: 0x8a867e, hair: 'kerchief', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12093 });
  const sand = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 4, 3), K.flat(0x6e6a62)); scene.add(m); sand.push({ m, k: (i * 0.618) % 1, r: 1.2 + (i % 7) * 0.45, h: (i * 0.37) % 4.5 }); }
  cam.position.set(0, 3.4, 10); cam.lookAt(0, 2.4, -1.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ bob: 1.75, headPitch: -0.35, armL: { fwd: 0.4, out: 1.3, elbow: 0.1 }, armR: { fwd: 0.4, out: 1.3, elbow: 0.1 } });
    A.pose({ headPitch: -0.3, armL: { fwd: 0.3, elbow: 0.4 }, armR: { fwd: 1.0, elbow: 1.5 } });
    S1.pose({ lean: -0.1, headPitch: -0.2, armL: { fwd: 1.3, elbow: 1.9 }, armR: { fwd: 1.2 + 0.1 * Math.sin(ph * 3), elbow: 1.9 } });
    S2.pose({ lean: -0.12, headPitch: -0.3, armL: { fwd: 1.4, elbow: 2.0 }, armR: { fwd: 0.5, elbow: 0.5 } });
    sand.forEach(o => { const a = (u * 2 + o.k) * Math.PI * 2; o.m.position.set(Math.cos(a) * o.r, 1.8 + o.h, -4 + Math.sin(a) * o.r * 0.6); });
    tents.forEach((f, i) => { f.rotation.y = 0.5 * Math.sin(ph * 4 + i); });
  };
}
