// 12/3 오늘의 시 정지용 「유리창 1」: 겨울밤 방 안. 셔츠+조끼 차림 사내(rot -0.35, 창 쪽을 봄, 옆얼굴 보이게)가 유리창에 입김을 불고 오른손 손바닥으로 닦는다. 창밖 밤하늘 별 반짝임, 작은 새 한 마리가 멀리 날아감, 책상 위 등잔불 흔들림, 성에. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdcdad4, fog: [0xd8d6d0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#cfcbc2', line: '#c4c0b8', tiles: 6, repeat: 4 });
  // 벽(창 구멍 둘레)
  const wallM = K.flat(0xeceae4);
  K.box(10, 9, 0.3, wallM, -7.5, 4.5, -5, scene); K.box(10, 9, 0.3, wallM, 7.5, 4.5, -5, scene);
  K.box(5, 2.2, 0.3, wallM, 0, 1.1, -5, scene); K.box(5, 2.4, 0.3, wallM, 0, 7.8, -5, scene);
  // 창밖 밤하늘(어둡게) + 별 + 새
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 4.6), K.flat(0x141418)); sky.position.set(0, 4.4, -5.6); scene.add(sky);
  const stars = []; [[-1.6, 5.6], [-0.4, 6.1], [1.2, 5.4], [1.9, 6.2], [-1.9, 4.2], [0.6, 4.6], [-0.9, 3.4], [1.6, 3.6]].forEach(([x, y], i) => { const s = new THREE.Mesh(new THREE.CircleGeometry(0.07, 8), K.flat(0xffffff)); s.position.set(x, y, -5.55); scene.add(s); stars.push(s); });
  const bird = new THREE.Group(); scene.add(bird); const wl = K.box(0.35, 0.03, 0.1, K.flat(0xd8d8d8), -0.16, 0, 0, bird), wr = K.box(0.35, 0.03, 0.1, K.flat(0xd8d8d8), 0.16, 0, 0, bird);
  // 창틀 + 유리(성에)
  K.box(5.4, 0.25, 0.4, 0x45443f, 0, 2.1, -4.85, scene); K.box(5.4, 0.25, 0.4, 0x45443f, 0, 6.7, -4.85, scene); [-2.6, 0, 2.6].forEach(x => K.box(0.2, 4.6, 0.4, 0x45443f, x, 4.4, -4.85, scene));
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 4.4), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.12 })); glass.position.set(0, 4.4, -4.8); scene.add(glass);
  const fog = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0 })); fog.position.set(-0.9, 4.3, -4.75); scene.add(fog);
  [[-2.3, 2.4], [2.3, 2.4], [-2.3, 6.4], [2.3, 6.4]].forEach(([x, y]) => { const f = new THREE.Mesh(new THREE.CircleGeometry(0.4, 12, 0, Math.PI / 2), K.flat(0xf0f0f0)); f.position.set(x, y, -4.78); f.rotation.z = x < 0 ? (y < 4 ? 0 : -Math.PI / 2) : (y < 4 ? Math.PI / 2 : Math.PI); scene.add(f); });
  // 책상·등잔·책·의자
  K.box(3.2, 0.15, 1.4, 0x55534e, 4.2, 2.4, -3.6, scene); [[2.8, -4.1], [5.6, -4.1], [2.8, -3.1], [5.6, -3.1]].forEach(([x, z]) => K.box(0.12, 2.4, 0.12, 0x45443f, x, 1.2, z, scene));
  K.cyl(0.25, 0.3, 0.3, 0x2a2a28, 4.8, 2.62, -3.7, scene, 12); const flame = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.35, 8), K.flat(0xffffff)); flame.position.set(4.8, 2.98, -3.7); scene.add(flame);
  K.box(0.9, 0.2, 0.6, 0x8a8782, 3.6, 2.58, -3.5, scene); K.box(0.8, 0.03, 0.55, 0xfbfaf6, 3.6, 2.7, -3.5, scene);
  K.box(1.0, 0.1, 1.0, 0x6e6c66, 4.2, 1.5, -2.2, scene); K.box(1.0, 1.4, 0.1, 0x6e6c66, 4.2, 2.2, -1.75, scene);
  // 벽 액자·걸린 외투
  K.box(1.2, 1.5, 0.1, 0x3c3c3a, -5.5, 5.0, -4.8, scene); K.box(0.9, 1.2, 0.12, 0xd8d6d0, -5.5, 5.0, -4.76, scene);
  K.cyl(0.05, 0.05, 0.3, 0x2a2a28, -3.8, 6.0, -4.7, scene, 6); const coatH = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.35, 1.4, 4, 10), K.lam(0x45443f)), 40); coatH.position.set(-3.8, 4.9, -4.55); scene.add(coatH);
  const M = K.person(scene, { x: -0.4, z: -3.4, rot: -0.6, coat: 0x45443f, outfit: 'vest', sleeve: 0xdedad2, hair: 'short', eyes: 'narrow', brows: 'worried', mouth: 'small', seed: 12031 });
  cam.position.set(4.6, 4.3, 2.6); cam.lookAt(-0.6, 3.9, -3.8);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), g = K.win(ph, 0.1, 0.45, 0.08), w = K.win(ph, 0.45, 0.95, 0.1);
    M.pose({ lean: 0.12 * g, headPitch: -0.12, headYaw: 0.15, armR: { fwd: 1.9 + 0.3 * w * Math.sin(ph * 6), elbow: 0.7, out: 0.25 + 0.2 * w * Math.sin(ph * 6) }, armL: { fwd: 0.2, elbow: 0.3 } });
    fog.material.opacity = 0.5 * g * (1 - w * 0.9);
    stars.forEach((st, i) => st.scale.setScalar(0.7 + 0.6 * (0.5 + 0.5 * Math.sin(ph * 3 + i * 1.7))));
    bird.position.set(-2.2 + 4.4 * u, 5.0 + 0.8 * u, -5.5); const f = Math.sin(ph * 12) * 0.5; wl.rotation.z = f; wr.rotation.z = -f; bird.scale.setScalar(1 - 0.5 * u);
    flame.scale.set(1 + 0.15 * Math.sin(ph * 7), 1 + 0.25 * Math.sin(ph * 5 + 1), 1); flame.rotation.z = 0.08 * s;
  };
}
