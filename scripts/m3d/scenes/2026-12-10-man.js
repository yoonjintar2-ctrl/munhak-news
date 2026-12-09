// 12/10 오늘의 사나이 이수현(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 해 질 녘 도시 기차역 승강장. 점퍼에 배낭 멘 청년이 정면(rot π)으로 서서 가방끈을 쥔다. 뒤로 퇴근길 사람 셋(코트·서류가방), 기둥, 역 시계, 지붕, 승강장 끝 신호등 깜박임·천장 등 깜박임·비둘기 아님. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xefede6, fog: [0xebe9e2, 30, 100], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'city', seed: 1320 });
  K.ground(scene, { color: '#dedad0', line: '#d2cec4', tiles: 8, repeat: 8 });
  // 승강장 가장자리 선·선로
  K.box(14, 0.03, 0.25, 0xf6f4ee, 0, 0.02, 1.6, scene); K.box(14, 0.5, 2, 0x8a867e, 0, -0.25, 2.8, scene);
  // 기둥·지붕
  [-4, 0, 4].forEach(x => K.cyl(0.16, 0.16, 3.6, 0x55534e, x, 1.8, -2.4, scene, 8)); K.box(12, 0.25, 4, 0x6e6a62, 0, 3.7, -1.6, scene);
  // 역 시계
  const clk = new THREE.Group(); clk.position.set(-2.2, 3.1, -2.4); scene.add(clk); const face = K.cyl(0.35, 0.35, 0.08, 0xf6f4ee, 0, 0, 0, clk, 20); face.rotation.x = Math.PI / 2; const hand = K.box(0.03, 0.28, 0.02, 0x1e1e1e, 0, 0.12, 0.06, clk);
  // 천장 등
  const lamps = [-3, 0, 3].map(x => K.box(0.9, 0.08, 0.25, 0xf6f4ee, x, 3.52, -0.6, scene));
  // 신호등
  K.cyl(0.05, 0.05, 2.2, 0x2e2e2c, 5.2, 1.1, 1.3, scene, 6); const sig = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), K.lam(0xf6f4ee)), 40); sig.position.set(5.2, 2.3, 1.3); scene.add(sig);
  // 퇴근길 사람들
  const C = [[-2.6, -1.4, 'fedora', 'longcoat', null], [2.3, -1.8, 'bob', 'coat', 'a'], [3.4, -0.9, 'short', 'suit', null]].map(([x, z, hair, outfit, sk], i) => K.person(scene, { x, z, rot: Math.PI + (i - 1) * 0.6, scale: 0.92, coat: [0x45443f, 0x6e6a62, 0x2e2e2c][i], outfit, skirt: sk, skirtC: 0x45443f, hair, eyes: 'dot', brows: 'flat', mouth: 'line', seed: 12221 + i }));
  // 청년
  const P = K.person(scene, { x: 0.1, z: 0.4, rot: Math.PI, coat: 0x45443f, outfit: 'coat', pants: 0x2e2e2c, hair: 'short', backpack: true, eyes: 'smile', brows: 'flat', mouth: 'smile', scarf: 0xeeece6, seed: 12220 });
  cam.position.set(0.2, 2.4, 10.6); cam.lookAt(0.2, 1.9, -0.5);
  return (t, ph) => {
    P.pose({ headYaw: 0.15 * Math.sin(ph), headPitch: 0.02, armL: { fwd: 0.2, out: 0.08, elbow: 0.5 }, armR: { fwd: 0.25, out: 0.08, elbow: 1.1 } });
    C.forEach((c, i) => c.pose({ headYaw: 0.3 * Math.sin(ph + i * 2), armL: { fwd: 0.3, elbow: 0.4 }, armR: { fwd: i === 1 ? 1.1 : 0.3, elbow: i === 1 ? 1.9 : 0.5 } }));
    hand.parent.rotation.z = 0; hand.rotation.z = -ph;
    sig.material.color.setScalar(0.4 + 0.55 * (Math.sin(ph * 3) > 0 ? 1 : 0));
    lamps.forEach((l, i) => l.material.color.setScalar(0.92 + 0.05 * Math.sin(ph * 5 + i)));
  };
}
