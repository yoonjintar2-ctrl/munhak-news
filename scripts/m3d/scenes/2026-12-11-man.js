// 12/11 오늘의 사나이 에드먼드 힐러리(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 눈보라 치는 히말라야 설산 능선. 두꺼운 방한복·털모자·배낭의 등반가가 정면(rot π)으로 서서 얼음도끼를 짚는다. 뒤로 깃발 꽂힌 봉우리·능선의 텐트 둘·밧줄, 흩날리는 눈·펄럭이는 깃발. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf0efea, fog: [0xecebe6, 25, 90], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#eceae4', line: '#e0ded8', tiles: 4, repeat: 4 });
  // 봉우리들
  [[-6, -18, 7, 9], [3, -24, 9, 13], [10, -16, 6, 7]].forEach(([x, z, r, h], i) => { const m = K.inked(new THREE.Mesh(new THREE.ConeGeometry(r, h, 6), K.lam(i === 1 ? 0xd8d6ce : 0xc8c6be)), 40); m.position.set(x, h / 2 - 0.5, z); scene.add(m); const cap = K.inked(new THREE.Mesh(new THREE.ConeGeometry(r * 0.35, h * 0.35, 6), K.lam(0xfbfaf6)), 40); cap.position.set(x, h - 0.5 - h * 0.175, z); scene.add(cap); });
  // 능선(앞쪽 눈 언덕)
  const ridge = K.inked(new THREE.Mesh(new THREE.SphereGeometry(6, 16, 10), K.lam(0xf2f1ec)), 30); ridge.scale.set(1.6, 0.35, 1); ridge.position.set(-1, -1.2, -6); scene.add(ridge);
  // 텐트·밧줄
  [[-3.2, -5.2], [-1.6, -6.4]].forEach(([x, z], i) => { const t = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.9, 1.1, 4), K.lam(i ? 0x6e6a62 : 0x45443f)), 30); t.rotation.y = Math.PI / 4; t.position.set(x, 0.75, z); scene.add(t); });
  K.line([new THREE.Vector3(2.5, 0.1, -2), new THREE.Vector3(1.5, 0.5, -4), new THREE.Vector3(0.5, 1.0, -7)], scene);
  // 깃발
  K.cyl(0.04, 0.04, 1.8, 0x2e2e2c, 3.4, 9.5, -24, scene, 6); const flag = new THREE.Group(); flag.position.set(3.4, 10.2, -24); scene.add(flag); K.box(1.0, 0.6, 0.03, 0x55534e, 0.5, 0, 0, flag);
  // 등반가
  const P = K.person(scene, { x: 0, z: 0.4, rot: Math.PI, coat: 0x55534e, outfit: 'coat', pants: 0x2e2e2c, hair: 'cap', hairC: 0x2e2e2c, backpack: true, scarf: 0xeeece6, eyes: 'narrow', brows: 'stern', mouth: 'line', beard: 'mustache', seed: 14611, scale: 1.1 });
  const axe = new THREE.Group(); K.cyl(0.03, 0.03, 1.3, 0x45443f, 0, -0.6, 0, axe, 6); K.box(0.4, 0.06, 0.06, 0x2e2e2c, 0, -0.02, 0, axe); P.hold('R', axe, { at: [0, -0.05, 0] });
  const gog = K.box(0.5, 0.1, 0.08, 0x1e1e1e, 0, 0.55, 0.32, P.headG);
  // 눈송이
  const snow = []; for (let i = 0; i < 60; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.03, 5, 4), K.flat(0xfbfaf6)); scene.add(s); snow.push({ s, k: (i * 0.618) % 1, x: -4 + (i * 1.37) % 8, z: -3 + (i * 0.71) % 5 }); }
  cam.position.set(0.2, 2.4, 9.2); cam.lookAt(0.2, 2.0, -0.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ headYaw: 0.12 * Math.sin(ph), armR: { fwd: 0.35, out: 0.15, elbow: 0.4 }, armL: { fwd: 0.2, out: 0.1, elbow: 0.6 } });
    snow.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(o.x + 2.5 * p, 5 - p * 5.2, o.z); });
    flag.rotation.y = 0.4 * Math.sin(ph * 3);
  };
}
