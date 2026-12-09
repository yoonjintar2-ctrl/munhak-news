// 12/10 오늘의 시 이육사 「절정」: 눈발 날리는 북방 고원의 바위 끝, 두루마기 사내가 눈을 감고 꼿꼿이 선다(rot π-0.3, 카메라 쪽 비스듬히). 먼 하늘 희미한 무지개 고리, 서릿발 얼음 기둥, 옷자락(목도리) 펄럭임·눈발·마른 풀 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede8, fog: [0xeae9e4, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1310 });
  K.ground(scene, { color: '#eceae4', line: '#e2e0da', tiles: 5, repeat: 5 });
  // 바위 고원
  [[-1.2, -0.6, 1.6], [1.6, -1.4, 1.2], [-3.6, -2.4, 1.3], [3.8, -3.2, 1.5], [0.2, -4.5, 1.0]].forEach(([x, z, r], i) => { const b = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), K.lam(i % 2 ? 0x8a867e : 0x6e6a62)), 30); b.position.set(x, r * 0.35, z); b.rotation.y = i; scene.add(b); });
  // 서릿발 얼음 기둥
  const ice = []; for (let i = 0; i < 14; i++) { const c = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.5 + (i % 4) * 0.15, 5), K.lam(0xf6f5f1)), 40); c.position.set(-2.6 + i * 0.4, 0.3, 0.8 + (i % 3) * 0.25); scene.add(c); ice.push(c); }
  // 무지개(먼 하늘)
  const rb = []; [0x9a968c, 0xb0aea6, 0xc8c6be].forEach((c, i) => { const t = new THREE.Mesh(new THREE.TorusGeometry(14 - i * 0.6, 0.22, 6, 60, Math.PI), K.flat(c)); t.position.set(12, -2, -45); scene.add(t); rb.push(t); });
  // 마른 풀
  const grass = []; for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.position.set(-3.5 + i * 0.9, 0, 1.6 - (i % 2) * 0.8); scene.add(g); K.box(0.04, 0.6, 0.04, 0x55534e, 0, 0.3, 0, g); grass.push(g); }
  // 사내
  const P = K.person(scene, { x: -1.4, z: 0.6, rot: Math.PI - 0.35, coat: 0x45443f, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'short', eyes: 'closed', brows: 'stern', mouth: 'line', scarf: 0xeeece6, seed: 12201 });
  const snow = []; for (let i = 0; i < 70; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.05 + (i % 3) * 0.015, 5, 4), K.flat(0xfbfaf6)); scene.add(s); snow.push({ s, k: (i * 0.618) % 1, x: -6 + (i * 0.53) % 12, z: -4 + (i * 1.1) % 7 }); }
  cam.position.set(-0.6, 2.8, 10.5); cam.lookAt(0.4, 2.0, -1.0);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ headPitch: -0.12, headTilt: 0.04 * Math.sin(ph), armL: { fwd: 0.15, out: 0.08, elbow: 0.2 }, armR: { fwd: 0.15, out: 0.08, elbow: 0.2 }, lean: 0.03 * Math.sin(ph * 2) });
    snow.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(o.x - p * 2.5 + 0.2 * Math.sin(p * 9), 6 - p * 6, o.z); });
    grass.forEach((g, i) => { g.rotation.z = 0.25 + 0.12 * Math.sin(ph * 3 + i); });
    rb.forEach((r, i) => { r.material.color.setScalar(0.62 + i * 0.1 + 0.05 * Math.sin(ph)); });
  };
}
