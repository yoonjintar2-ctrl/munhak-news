// 12/15 「해산바가지」 장면3(회상): 옛 집 우물가. 쪽 찐 머리 젊은 시어머니(저고리·치마·흰 앞치마, rot π+0.4 → 카메라 쪽)가 허리를 숙여 새 둥근 바가지에 쌀을 씻는다. 곁에 미역 묶음·무쇠솥(김)·처마 아래 아기 바구니(살짝 흔들림), 빨랫줄. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf1efe8, fog: [0xedebe4, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1510 });
  K.ground(scene, { color: '#e0dcd0', line: '#d6d2c6', tiles: 5, repeat: 5 });
  // 초가 처마·벽
  K.box(6, 2.8, 0.2, 0xe6e3da, -1.5, 1.4, -3.6, scene); const roof = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.6, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x8a867e)), 30); roof.scale.set(0.95, 0.35, 0.45); roof.position.set(-1.5, 2.8, -3.2); scene.add(roof);
  K.box(5, 0.4, 1.4, 0xa8a59d, -1.5, 0.2, -2.7, scene); // 툇마루
  // 우물
  K.cyl(0.8, 0.85, 0.9, 0x8a867e, 1.8, 0.45, -1.4, scene, 16); K.cyl(0.65, 0.65, 0.05, 0x45443f, 1.8, 0.91, -1.4, scene, 16);
  [1.0, 2.6].forEach(x => K.box(0.12, 2.0, 0.12, 0x45443f, x, 1.0, -1.4, scene)); K.box(1.8, 0.12, 0.12, 0x45443f, 1.8, 2.0, -1.4, scene);
  const bucket = new THREE.Group(); bucket.position.set(1.8, 1.9, -1.4); scene.add(bucket); K.line([[0, 0, 0], [0, -0.6, 0]], bucket); K.cyl(0.2, 0.16, 0.3, 0x55534e, 0, -0.75, 0, bucket, 12);
  // 무쇠솥(아궁이)·김
  K.box(1.0, 0.6, 0.8, 0x6e6a62, -3.2, 0.3, -1.6, scene); K.cyl(0.5, 0.35, 0.45, 0x1e1e1e, -3.2, 0.82, -1.6, scene, 16); K.cyl(0.55, 0.55, 0.06, 0x2e2e2c, -3.2, 1.06, -1.6, scene, 16);
  const steam = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), K.lam(0xfbfaf6, { transparent: true, opacity: 0.75 })); scene.add(s); steam.push([s, i / 6]); }
  // 미역 묶음
  K.box(0.7, 0.12, 0.3, 0x2e2e2c, -0.8, 0.46, -2.4, scene); K.box(0.7, 0.12, 0.3, 0x45443f, -0.75, 0.58, -2.4, scene);
  // 아기 바구니(포대기)
  const cradle = new THREE.Group(); cradle.position.set(-2.2, 0.55, -2.5); scene.add(cradle); K.box(1.0, 0.3, 0.6, 0x8a867e, 0, 0.1, 0, cradle); const baby = K.inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.4, 4, 10), K.lam(0xf2f0ea))); baby.rotation.z = Math.PI / 2; baby.position.y = 0.32; cradle.add(baby); const bh = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), K.lam(0xdcd6ce)); bh.position.set(0.38, 0.34, 0); cradle.add(bh);
  // 빨랫줄
  K.line([[-4, 2.6, -2.0], [0, 2.6, -2.0]], scene); const cloth = new THREE.Group(); cloth.position.set(-1.0, 2.6, -2.0); scene.add(cloth); K.box(0.8, 0.7, 0.03, 0xf2f0ea, 0, -0.35, 0, cloth);
  // 젊은 시어머니
  const P = K.person(scene, { x: 0.3, z: -0.4, rot: Math.PI + 0.35, coat: 0x8a867e, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'bun', eyes: 'closed', brows: 'flat', mouth: 'small', seed: 15101 });
  K.box(0.9, 1.3, 0.04, 0xf2f0ea, 0, 1.6, -0.64, P.root); // 흰 앞치마
  // 둥근 새 바가지(쌀) — 두 손 앞에
  const gourd = new THREE.Group(); const gb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), K.lam(0xe8e4d6, { side: THREE.DoubleSide })), 40); gourd.add(gb); const rice = new THREE.Mesh(new THREE.CircleGeometry(0.36, 16), K.lam(0xfbfaf6)); rice.rotation.x = -Math.PI / 2; rice.position.y = -0.12; gourd.add(rice);
  P.hold('R', gourd, { at: [-0.25, -0.15, -0.3], rot: [0, 0, 0] });
  cam.position.set(0.4, 3.0, 8.8); cam.lookAt(-0.4, 1.7, -1.6);
  return (t, ph) => {
    P.pose({ lean: 0.18, headPitch: 0.12, armR: { fwd: 0.9, out: 0.05, elbow: 0.6 }, armL: { fwd: 0.95 + 0.12 * Math.sin(ph * 3), out: 0.3, elbow: 0.7 } });
    gourd.rotation.z = 0.06 * Math.sin(ph * 3);
    steam.forEach(([s, o], i) => { const f = ((t / 3) + o) % 1; s.position.set(-3.2 + 0.2 * Math.sin(ph * 2 + i), 1.15 + f * 1.3, -1.6); s.scale.setScalar(0.5 + f); });
    cradle.rotation.z = 0.06 * Math.sin(ph * 2); cloth.rotation.x = 0.12 * Math.sin(ph); bucket.rotation.z = 0.05 * Math.sin(ph);
  };
}
