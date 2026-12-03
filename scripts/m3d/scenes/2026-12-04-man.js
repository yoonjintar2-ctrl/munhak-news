// 12/4 오늘의 사나이 룰런 가드너(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 둥근 레슬링 매트(테두리 원) 위에서 큰 체구의 레슬러(fighter 몸 + 싱글렛, rot π, 카메라 쪽)가 두 팔을 번쩍 들어 승리를 외친다. 매트 가장자리에 가지런히 벗어 둔 레슬링화 한 켤레, 뒤 관중석의 작은 깃발 흔들림(무늬 없음), 매달린 경기장 조명 흔들림·깜박임. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xe4e2dc, fog: [0xe0ded8, 30, 100], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), K.flat(0xdcd9d2)); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  // 둥근 매트 + 원 테두리(바깥 보호구역 띠·경기 원·가운데 원)
  K.cyl(6.2, 6.4, 0.2, 0xeceae4, 0, 0.1, -1, scene, 48);
  const ring = (r, w, c, y = 0.21) => { const m = new THREE.Mesh(new THREE.RingGeometry(r - w, r, 64), K.flat(c)); m.rotation.x = -Math.PI / 2; m.position.set(0, y, -1); scene.add(m); };
  ring(6.2, 0.9, 0x8a8782); ring(4.3, 0.35, 0x6e6c66); ring(0.6, 0.12, 0x55534e);
  // 벗어 둔 레슬링화 한 켤레(매트 가장자리)
  [-0.25, 0.25].forEach(dx => { const sh = new THREE.Group(); sh.position.set(-1.9 + dx, 0.22, 4.3); sh.rotation.y = 0.35; sh.scale.setScalar(0.75); scene.add(sh);
    K.box(0.34, 0.22, 0.75, 0x2a2a28, 0, 0.11, 0, sh); K.box(0.3, 0.32, 0.32, 0x2a2a28, 0, 0.3, 0.2, sh); const toe = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), K.lam(0x2a2a28)); toe.scale.set(1, 0.65, 1); toe.position.set(0, 0.12, -0.36); sh.add(toe); K.box(0.36, 0.05, 0.78, 0xd8d6d0, 0, 0.0, 0, sh); K.line([[-0.16, 0.5, 0.05], [0.16, 0.5, 0.05]], sh); });
  // 관중석(계단 셋) + 관중 머리·몸 + 작은 깃발
  const flags = [];
  for (let r = 0; r < 4; r++) {
    const y = 0.8 + r * 1.1, z = -12 - r * 1.6;
    K.box(34, 1.1 + r * 1.1, 1.6, r % 2 ? 0xc4c0b8 : 0xd2cec6, 0, (1.1 + r * 1.1) / 2, z, scene);
    for (let i = 0; i < 16; i++) { const x = -15 + i * 2 + (r % 2), sh = 0.3 + ((i * 7 + r * 3) % 5) * 0.12;
      const b = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.4, 3, 8), K.lam(sh < 0.5 ? 0x55534e : 0x8a8782)), 40); b.position.set(x, y + 1.0, z); scene.add(b);
      const h = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), K.lam(0xd6d0c8)); h.position.set(x, y + 1.65, z); scene.add(h);
      if ((i + r) % 3 === 0) { const g = new THREE.Group(); g.position.set(x + 0.35, y + 1.6, z + 0.2); scene.add(g); K.cyl(0.02, 0.02, 1.0, 0x2a2a28, 0, 0.5, 0, g, 4);
        const f = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.36), K.lam(r % 2 ? 0x45443f : 0xf2f0ea, { side: THREE.DoubleSide })); f.position.set(0.28, 0.82, 0); g.add(f); K.inked(f, 10); flags.push({ g, k: i + r * 5 }); } }
  }
  // 뒤 벽
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(120, 40), K.flat(0xe8e6e0)); wall.position.set(0, 10, -22); scene.add(wall);
  // 매달린 경기장 조명 넷(흔들림·깜박임)
  const lamps = [];
  [-3.9, -1.3, 1.3, 3.9].forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 12.4, -5 - (i % 2) * 0.5); scene.add(g); K.cyl(0.02, 0.02, 3.0, 0x1e1e1e, 0, -1.5, 0, g, 4);
    const sh = K.cyl(0.25, 0.8, 0.6, 0x2a2a28, 0, -3.2, 0, g, 14); const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.62, 16), K.flat(0xffffff)); bulb.rotation.x = Math.PI / 2; bulb.position.y = -3.52; g.add(bulb);
    lamps.push({ g, bulb, k: i }); });
  // 레슬러(큰 체구)
  const A = K.athlete(scene, { x: 0, z: -1, rot: Math.PI, kind: 'fighter', scale: 1.12, top: 0x3a3a38, bottom: 0x3a3a38, gear: 0xd9d2c8 });
  A.torso.scale.set(1.18, 1.0, 1.12);
  cam.position.set(0, 4.0, 14); cam.lookAt(0, 2.9, -1);
  return (t, ph) => {
    const s = Math.sin(ph * 2), up = 0.5 + 0.5 * Math.sin(ph * 2 - 1);
    A.pose({ headPitch: -0.18 - 0.05 * up, headYaw: 0.06 * Math.sin(ph), bob: 0.05 * up,
      armL: { fwd: 0.15, out: 2.25 + 0.2 * up, elbow: 0.35 }, armR: { fwd: 0.15, out: 2.25 + 0.2 * up, elbow: 0.35 },
      legL: { side: -0.08 }, legR: { side: 0.08 } });
    flags.forEach(o => { o.g.rotation.z = 0.35 * Math.sin(ph * 3 + o.k); });
    lamps.forEach(o => { o.g.rotation.z = 0.05 * Math.sin(ph * 2 + o.k); o.bulb.material.color.setScalar(0.82 + 0.18 * (0.5 + 0.5 * Math.sin(ph * 9 + o.k * 2.1))); });
  };
}
