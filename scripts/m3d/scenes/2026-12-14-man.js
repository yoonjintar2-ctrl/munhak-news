// 12/14 오늘의 사나이 로알 아문센(3D 삽화, 실제 인물 아님·얼굴 세부·국기 문양 없음): 끝없는 설원. 털옷·털모자 차림 탐험가(rot π, 정면)가 개썰매 곁에서 무늬 없는 깃발 깃대를 오른손에 쥐고 눈에 꽂는다. 뒤로 썰매 개들·작은 천막·깃발 펄럭임·눈발. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf2f1ec, fog: [0xeeede8, 25, 90], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#f0efea', line: '#e6e5e0', tiles: 3, repeat: 3 });
  // 먼 설원 능선
  [[-12, -30, 14, 3], [6, -34, 18, 4], [18, -28, 10, 2.5]].forEach(([x, z, r, h]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xdedcd6)), 50); m.scale.y = h / r; m.position.set(x, 0, z); scene.add(m); });
  // 눈 언덕(발치)
  [[-2.5, 1.5], [2.8, 0.8], [0.6, -2.5]].forEach(([x, z]) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0xf6f5f1)); m.scale.y = 0.25; m.position.set(x, 0, z); scene.add(m); });
  // 천막(피라미드)
  const tent = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.6, 2.4, 4), K.lam(0x8a867e))); tent.position.set(-3.2, 1.2, -6); tent.rotation.y = Math.PI / 4; scene.add(tent);
  K.cyl(0.03, 0.03, 1.2, 0x2e2e2c, -3.2, 2.8, -6, scene, 5); const tflag = new THREE.Group(); tflag.position.set(-3.2, 3.25, -6); scene.add(tflag); K.box(0.7, 0.4, 0.02, 0x45443f, 0.35, 0, 0, tflag);
  // 썰매(오른쪽)
  const sled = new THREE.Group(); sled.position.set(2.4, 0, -1.6); sled.rotation.y = -0.4; scene.add(sled);
  [-0.45, 0.45].forEach(x => { K.box(0.08, 0.08, 3.0, 0x2e2e2c, x, 0.08, 0, sled); K.box(0.06, 0.4, 0.06, 0x45443f, x, 0.3, -1.0, sled); K.box(0.06, 0.4, 0.06, 0x45443f, x, 0.3, 1.0, sled); });
  K.box(1.0, 0.06, 2.6, 0x6e6a62, 0, 0.5, 0, sled); K.box(0.9, 0.5, 1.6, 0x8a867e, 0, 0.8, 0.2, sled); K.box(0.95, 0.06, 0.06, 0x2e2e2c, 0, 1.08, 0.2, sled);
  K.box(0.06, 0.8, 0.06, 0x2e2e2c, -0.45, 0.9, 1.25, sled); K.box(0.06, 0.8, 0.06, 0x2e2e2c, 0.45, 0.9, 1.25, sled); K.box(0.96, 0.06, 0.06, 0x2e2e2c, 0, 1.3, 1.25, sled);
  // 썰매 개들
  const dogs = []; [[3.6, -4.6], [4.6, -5.2], [3.0, -5.8], [4.1, -6.5]].forEach(([x, z], i) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = 0.6; scene.add(g); K.box(0.4, 0.38, 0.95, i % 2 ? 0x55534e : 0xb5b2aa, 0, 0.55, 0, g); [[-0.13, -0.35], [0.13, -0.35], [-0.13, 0.35], [0.13, 0.35]].forEach(([a, b]) => K.box(0.09, 0.38, 0.09, 0x45443f, a, 0.19, b, g)); const hd = new THREE.Group(); hd.position.set(0, 0.85, -0.55); g.add(hd); K.box(0.32, 0.3, 0.38, i % 2 ? 0x45443f : 0x8a867e, 0, 0, 0, hd); [-0.1, 0.1].forEach(a => { const e = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.16, 4), K.lam(0x2e2e2c))); e.position.set(a, 0.22, 0.05); hd.add(e); }); const tl = K.box(0.08, 0.08, 0.35, 0x45443f, 0, 0.75, 0.55, g); tl.rotation.x = -0.7; dogs.push([hd, tl, i]); });
  // 탐험가
  const P = K.person(scene, { x: 0, z: 0.6, rot: Math.PI, coat: 0x6e6a62, outfit: 'longcoat', pants: 0x2e2e2c, hair: 'cap', scarf: 0xe8e6e0, beard: 'beard', eyes: 'narrow', brows: 'thick', mouth: 'line', seed: 14451, scale: 1.05 });
  // 털모자 테두리
  const fur = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.1, 8, 18), K.lam(0xe8e6e0)); fur.rotation.x = Math.PI / 2; fur.position.y = 0.52; P.headG.add(fur);
  // 깃대(손에 쥠) + 무늬 없는 깃발
  const pole = new THREE.Group(); pole.position.set(-1.5, 0, 0.75); scene.add(pole); K.cyl(0.05, 0.05, 4.0, 0x2e2e2c, 0, 2.0, 0, pole, 6); const flag = new THREE.Group(); flag.position.set(0, 3.6, 0); pole.add(flag); K.box(1.1, 0.7, 0.02, 0x55534e, -0.56, 0, 0, flag);
  // 깃대는 눈에 꽂혀 서 있고, 오른손이 깃대를 붙잡는다(손 높이에 맞춤)
  // 눈발
  const snow = []; for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.04, 5, 4), K.flat(0x8a867e)); scene.add(s); snow.push([s, (i * 0.618) % 1, -5 + (i * 1.37) % 10, -3 + (i * 0.71) % 6]); }
  cam.position.set(0.3, 2.6, 10.5); cam.lookAt(0.3, 2.2, -0.5);
  return (t, ph) => {
    P.pose({ headPitch: 0.05, headYaw: 0.1 * Math.sin(ph), armR: { fwd: 0.9, out: 0.45, elbow: 0.5 }, armL: { fwd: 0.3 + 0.15 * Math.sin(ph), out: 0.15, elbow: 0.5 } });
    flag.rotation.y = 0.45 * Math.sin(ph * 3); tflag.rotation.y = 0.5 * Math.sin(ph * 3 + 1);
    dogs.forEach(([hd, tl, i]) => { hd.rotation.y = 0.25 * Math.sin(ph * 2 + i); tl.rotation.z = 0.5 * Math.sin(ph * 4 + i); });
    snow.forEach(([s, k, x, z]) => { const p = ((t / 3) + k) % 1; s.position.set(x + 1.2 * p, 6 - p * 6, z); });
  };
}
