// 12/7 「배비장전」 대표: 달밤 제주 돌담 아래 개구멍. 털가죽 두루마기 배비장(가운데, 몸 숙임, rot -π/2 → +x 구멍 쪽)이 구멍으로 기어들 채비, 초롱 든 방자(왼쪽, rot -2.3 → 오른쪽 앞)가 웃으며 비춘다. 담 너머 초가 창 불빛, 초롱 흔들림, 귤나무 잎. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdcdad2, fog: [0xd8d6ce, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1273, night: true });
  K.ground(scene, { color: '#cfcbbd', line: '#c4c0b2', tiles: 6, repeat: 6 });
  const moon = K.inked(new THREE.Mesh(new THREE.CircleGeometry(1.2, 24), K.flat(0xfbfaf6)), 40); moon.position.set(-6, 9, -20); scene.add(moon);
  // 돌담(현무암 덩이) + 개구멍
  for (let i = 0; i < 22; i++) { const x = -6 + i * 0.6; if (x > 1.6 && x < 2.6) continue; for (let j = 0; j < 3; j++) { const st = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), K.lam(0x55534e)), 30); st.position.set(x + (j % 2) * 0.3, 0.35 + j * 0.55, -1.5); st.rotation.set(i, j, i * j); scene.add(st); } }
  for (let x = 1.7; x <= 2.6; x += 0.45) { const st = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), K.lam(0x55534e)), 30); st.position.set(x, 1.45, -1.5); scene.add(st); }
  K.box(0.9, 0.8, 0.2, 0x1e1e1e, 2.15, 0.4, -1.45, scene);
  // 담 너머 초가 + 불 켜진 창
  K.box(5, 2.4, 3, 0xb0aea6, 3, 1.2, -6, scene); const roof = K.inked(new THREE.Mesh(new THREE.SphereGeometry(3.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x8a867e)), 40); roof.scale.set(1, 0.42, 0.62); roof.position.set(3, 2.35, -6); scene.add(roof);
  const win = K.box(1.0, 0.8, 0.1, 0xfbfaf6, 3.4, 1.4, -4.45, scene);
  // 귤나무
  K.cyl(0.15, 0.22, 2, 0x45443f, -5, 1, -3, scene, 8); const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.3, 12, 9), K.lam(0x6e6a62)), 60); crown.position.set(-5, 2.6, -3); scene.add(crown);
  const fruits = []; for (let i = 0; i < 6; i++) { const f = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), K.lam(0xe6e4de)), 40); f.position.set(-5 + Math.cos(i) * 1.1, 2.4 + Math.sin(i * 2) * 0.6, -2.2); scene.add(f); fruits.push(f); }
  // 배비장(털가죽 두루마기, 숙임)
  const B = K.person(scene, { x: 0.6, z: -0.4, rot: -Math.PI / 2, coat: 0x6e6a62, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'worried', mouth: 'small', beard: 'mustache', seed: 12075 });
  // 방자(초롱)
  const S = K.person(scene, { x: -1.9, z: 0.4, rot: -2.3, coat: 0xd8d6ce, outfit: 'vest', sleeve: 0xe6e4de, hair: 'topknot', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12076 });
  const lan = new THREE.Group(); const lb = K.cyl(0.22, 0.22, 0.45, 0xfbfaf6, 0, -0.45, 0, lan, 12); K.line([[0, 0, 0], [0, -0.22, 0]], lan); S.hold('R', lan, { at: [0, -0.1, -0.05] });
  cam.position.set(0, 3.2, 9.2); cam.lookAt(0.4, 1.3, -1.2);
  return (t, ph) => {
    const crawl = Math.sin(ph);
    B.pose({ lean: 0.4 + 0.05 * crawl, headPitch: -0.2, armL: { fwd: 0.9 + 0.15 * crawl, elbow: 0.3 }, armR: { fwd: 0.9 - 0.15 * crawl, elbow: 0.3 }, bob: 0.03 * crawl });
    S.pose({ headYaw: -0.2, headTilt: 0.12 * Math.sin(ph * 2), lean: 0.06, armR: { fwd: 1.2, out: 0.2, elbow: 0.4 }, armL: { fwd: 1.1, elbow: 1.9 } });
    lan.rotation.z = 0.2 * Math.sin(ph * 2);
    win.scale.y = 1 + 0.05 * Math.sin(ph * 3);
    fruits.forEach((f, i) => { f.position.y += 0.004 * Math.sin(ph * 2 + i); });
  };
}
