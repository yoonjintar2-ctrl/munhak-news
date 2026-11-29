// 11/30 1분 고전 「B사감과 러브레터」 대표: 한밤 기숙사 복도(벽·바닥 밝게). 흰 잠옷 차림 세 여학생(단발·땋은 머리·포니테일)이 사감실 문 앞에 붙어 서로 돌아보며 놀라고, 맨 앞 학생이 촛불을 든다. 문틈으로 빛줄기, 촛불 흔들림, 벽 그림자 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe2e0da, fog: [0xdedcd6, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d0ccc2', line: '#c6c2b8', tiles: 12, repeat: 4 });
  K.box(40, 10, 0.3, 0xe8e6e0, 0, 5, -5, scene); K.box(40, 0.5, 0.4, 0x8a8782, 0, 0.25, -4.8, scene);
  // 사감실 문 + 문틈 빛
  K.box(2.4, 4.6, 0.2, 0x6e6c66, 2.2, 2.3, -4.75, scene); K.box(2.8, 0.25, 0.3, 0x45443f, 2.2, 4.7, -4.7, scene); K.cyl(0.08, 0.08, 0.2, 0x2a2a28, 1.3, 2.2, -4.55, scene, 8).rotation.x = Math.PI / 2;
  const gap = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 4.4), new THREE.MeshBasicMaterial({ color: 0xffffff })); gap.position.set(1.0, 2.3, -4.62); scene.add(gap);
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 3.2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 })); beam.rotation.x = -Math.PI / 2; beam.position.set(0.9, 0.03, -3.0); scene.add(beam);
  // 복도 소품: 다른 방문, 액자, 창(달), 신발장
  K.box(2.2, 4.4, 0.2, 0x8a8782, -5.5, 2.2, -4.75, scene); K.box(1.4, 1.0, 0.08, 0xfbfaf6, -1.6, 5.4, -4.82, scene);
  K.box(2.0, 1.6, 0.1, 0x6e6c66, 6.6, 5.4, -4.82, scene); K.cyl(0.35, 0.35, 0.05, 0xfbfaf6, 6.9, 5.6, -4.74, scene, 16).rotation.x = Math.PI / 2;
  K.box(2.4, 1.2, 0.8, 0x8a8782, -3.0, 0.6, -4.3, scene); [0, 1, 2].forEach(i => K.box(0.5, 0.15, 0.3, 0x2a2a28, -3.8 + i * 0.8, 1.28, -4.2, scene));
  // 세 학생
  const G = [];
  [[1.3, -3.7, 'bob', 0xc8c4bb, 'wide', 'open'], [-0.3, -3.0, 'braid', 0xb0aca4, 'oval', 'small'], [-1.7, -2.0, 'ponytail', 0xd0ccc4, 'narrow', 'line']].forEach(([x, z, hair, c, eyes, mouth], i) => {
    const p = K.person(scene, { x, z, rot: [0.2, Math.PI + 0.35, Math.PI + 0.6][i], coat: c, outfit: 'jeogori', skirt: ['long','pleat','a'][i], skirtC: [0x3a3936,0x45443f,0x2a2a28][i], hair, eyes, brows: 'up', mouth, seed: 11303 + i, scale: 0.84 }); G.push(p); });
  const candle = new THREE.Group(); K.cyl(0.07, 0.07, 0.4, 0xfbfaf6, 0, 0.2, 0, candle, 8); K.cyl(0.2, 0.2, 0.04, 0x55534e, 0, 0, 0, candle, 10);
  const fl = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); fl.scale.y = 1.8; fl.position.y = 0.5; candle.add(fl);
  G[2].hold('R', candle, { at: [0, -0.1, 0], rot: [0, 0, 0] });
  cam.position.set(2.8, 3.3, 5.2); cam.lookAt(-0.2, 2.0, -3.0);
  return (t, ph) => {
    const s = Math.sin(ph * 2);
    G[0].pose({ lean: 0.2, headYaw: 0.3 + 0.2 * s, armL: { fwd: 0.9, elbow: 1.0, out: 0.1 }, armR: { fwd: 0.6, elbow: 1.4 } });
    G[1].pose({ headYaw: -0.4 * s, headTilt: 0.1, armL: { fwd: 1.2, elbow: 1.9 }, armR: { fwd: 1.2, elbow: 1.9 } });
    G[2].pose({ headYaw: 0.25 * Math.sin(ph), armR: { fwd: 0.8, elbow: 0.7 }, armL: { fwd: 0.9, elbow: 1.7 } });
    fl.scale.set(1 + 0.2 * Math.sin(ph * 8), 1.8 + 0.4 * Math.sin(ph * 6), 1);
    gap.material.color.setHex(Math.sin(ph * 3) > 0.7 ? 0xd8d4cc : 0xffffff); beam.material.opacity = 0.35 + 0.15 * Math.sin(ph * 3);
  };
}
