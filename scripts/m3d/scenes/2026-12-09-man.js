// 12/9 오늘의 사나이 김영옥(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 1950년대 눈 내린 고아원 마당. 긴 군용 외투·군모 장교가 정면(rot π)으로 서서 왼손을 아이 어깨에 얹고, 아이 셋(목도리·털모자)이 곁에 선다. 뒤로 기와집·장독대·담, 눈발·아이 손 흔들기·연기. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xeceae4, 30, 100], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1300 });
  K.ground(scene, { color: '#f2f0ea', line: '#e8e6e0', tiles: 4, repeat: 4 });
  // 기와집
  K.box(8, 2.6, 3, 0xd8d6ce, 0, 1.3, -6, scene); const roof = K.box(9.4, 0.5, 4, 0x45443f, 0, 2.9, -6, scene); K.box(9.6, 0.25, 4.2, 0xf6f4ee, 0, 3.2, -6, scene);
  [-2, 0, 2].forEach(x => K.box(1.2, 1.4, 0.1, 0xeeece6, x, 1.4, -4.45, scene));
  const smoke = []; K.cyl(0.25, 0.25, 1.4, 0x55534e, 3.2, 3.8, -6.5, scene, 8); for (let i = 0; i < 5; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), K.lam(0xf6f4ee)), 60); scene.add(m); smoke.push({ m, k: i / 5 }); }
  // 장독대·담
  [[-3.8, -3.2], [-3.1, -3.4], [-3.5, -2.6]].forEach(([x, z], i) => { K.cyl(0.35, 0.3, 0.8 - i * 0.1, 0x45443f, x, 0.4, z, scene, 12); K.cyl(0.3, 0.3, 0.08, 0xf6f4ee, x, 0.82 - i * 0.1, z, scene, 12); });
  K.box(12, 1.1, 0.3, 0xc8c6be, 0, 0.55, -8.5, scene);
  // 장교
  const P = K.person(scene, { x: 0.1, z: 0.4, rot: Math.PI, coat: 0x45443f, outfit: 'longcoat', pants: 0x2e2e2c, hair: 'cap', eyes: 'narrow', brows: 'flat', mouth: 'smile', seed: 12114 });
  // 아이들
  const kids = [[-1.0, 0.9, 0.55, 'beret', 0x8a867e, 'a'], [1.2, 0.9, 0.5, 'bob', 0x6e6a62, 'pleat'], [1.9, 0.6, 0.45, 'cap', 0x55534e, null]].map(([x, z, s, hair, c, sk], i) =>
    K.person(scene, { x, z, rot: Math.PI + (i - 1) * 0.15, scale: s, coat: c, outfit: i === 2 ? 'sweater' : 'coat', skirt: sk, skirtC: 0x45443f, hair, scarf: 0xeeece6, eyes: 'smile', brows: 'up', mouth: i ? 'smile' : 'open', seed: 12115 + i }));
  const snow = []; for (let i = 0; i < 60; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.05 + (i % 3) * 0.015, 5, 4), K.flat(0xfbfaf6)); scene.add(s); snow.push({ s, k: (i * 0.618) % 1, x: -4 + (i * 0.53) % 8, z: -4 + (i * 1.1) % 6 }); }
  cam.position.set(0.2, 2.6, 9.6); cam.lookAt(0.2, 2.0, -0.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    P.pose({ headYaw: -0.1 + 0.1 * Math.sin(ph), headPitch: 0.05, armR: { fwd: 0.9, out: 0.25, elbow: 0.4 }, armL: { fwd: 0.2, out: 0.1, elbow: 0.3 } });
    kids.forEach((k, i) => k.pose({ headTilt: 0.12 * Math.sin(ph + i), headPitch: -0.15, armR: i === 1 ? { fwd: 2.4, out: 0.3 + 0.3 * Math.sin(ph * 4), elbow: 0.3 } : { fwd: 0.3, elbow: 0.5 }, armL: { fwd: 0.4, elbow: 0.6 } }));
    snow.forEach(o => { const p = (u + o.k) % 1; o.s.position.set(o.x + 0.2 * Math.sin(p * 7), 6 - p * 6, o.z); });
    smoke.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(3.2 + p * 0.8, 4.6 + p * 2, -6.5); o.m.scale.setScalar(0.6 + p * 1.5); });
  };
}
