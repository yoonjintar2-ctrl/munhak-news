// 12/3 「네 인생의 이야기」 장면②(after 2): 햇살 드는 거실 러그. 카디건+층층치마 엄마(머리 땋음, 무릎 꿇음: bob 낮춤, rot -π/2 → +x 아기 쪽)가 두 팔을 벌리고, 오른쪽에서 아기(작게, rot π/2 → -x 엄마 쪽)가 뒤뚱뒤뚱 첫걸음. 진행 방향 -x(아기). 모빌 돎·커튼 흔들림·창가 화분. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xeceae4, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 2026 });
  K.ground(scene, { color: '#dedad0', line: '#d4d0c6', tiles: 8, repeat: 4 });
  // 커튼·소파·책장·화분·모빌
  const curt = [3.3, 8.7].map(x => K.box(0.9, 4.4, 0.15, 0xd0ccc4, x, 4.9, -6.5, scene));
  K.box(4.6, 1.0, 1.6, 0x8a8782, -3.6, 0.5, -5.0, scene); K.box(4.6, 1.4, 0.4, 0x8a8782, -3.6, 1.3, -5.7, scene); K.box(0.8, 0.6, 0.3, 0xd8d6d0, -4.6, 1.2, -5.0, scene);
  K.cyl(0.45, 0.35, 0.8, 0x6e6c66, 6.0, 0.4, -5.6, scene, 12); for (let i = 0; i < 5; i++) { const l = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.4, 8, 6), K.lam(0x55534e)), 60); l.scale.set(0.35, 1.3, 0.8); l.position.set(6.0 + Math.cos(i * 1.3) * 0.3, 1.4, -5.6 + Math.sin(i * 1.3) * 0.3); l.rotation.z = Math.cos(i * 1.3) * 0.4; scene.add(l); }
  const mob = new THREE.Group(); mob.position.set(0.8, 6.6, -2.2); scene.add(mob); K.line([[0, 0, 0], [0, 1.6, 0]], mob); K.box(1.6, 0.04, 0.04, 0x2a2a28, 0, 0, 0, mob);
  [[-0.8, 0], [0.8, 0]].forEach(([x]) => { K.line([[x, 0, 0], [x, -0.6, 0]], mob); const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.2), K.lam(0xd8d6d0)); st.position.set(x, -0.75, 0); mob.add(st); });
  const ball = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), K.lam(0x6e6c66)), 40); ball.position.set(-3.0, 0.3, -1.2); scene.add(ball);
  const M = K.person(scene, { x: -1.6, z: -1.4, rot: -Math.PI / 2 + 0.55, coat: 0x8a8782, outfit: 'coat', skirt: 'tiered', skirtC: 0x55534e, hair: 'braid', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12037 });
  const B = K.person(scene, { x: 1.4, z: -1.2, rot: Math.PI / 2 + 0.45, coat: 0x6e6c66, outfit: 'sweater', hair: 'curly', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12038, scale: 0.42 });
  cam.position.set(0.2, 3.0, 5.6); cam.lookAt(-0.1, 1.8, -1.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), st = Math.sin(ph * 4);
    M.pose({ bob: -1.35, lean: 0.2, headPitch: 0.1, headYaw: -0.1, armL: { fwd: 1.3, elbow: 0.2, out: 0.6 + 0.15 * s }, armR: { fwd: 1.3, elbow: 0.2, out: 0.6 + 0.15 * s } });
    B.root.position.x = 1.4 - 0.35 * (0.5 - 0.5 * Math.cos(ph)); B.root.rotation.z = 0.12 * st;
    B.pose({ bob: 0.04 * Math.abs(st), armL: { fwd: 1.0, elbow: 0.2, out: 0.6 }, armR: { fwd: 1.0, elbow: 0.2, out: 0.6 }, headPitch: -0.2 });
    mob.rotation.y = ph; curt.forEach((c, i) => { c.rotation.z = 0.04 * Math.sin(ph * 2 + i * 2); });
  };
}
