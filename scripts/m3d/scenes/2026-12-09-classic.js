// 12/9 「장화홍련전」 대표: 달밤 산속 연못가. 저고리·치마 홍련(가운데, rot π-0.35 → 앞 살짝 왼쪽)이 물가에 서서 앞에서 날갯짓하는 파랑새를 올려다본다. 버드나무 가지 흔들림·새 날갯짓·물결. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xd8d6ce, fog: [0xd4d2ca, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1292, night: true });
  K.ground(scene, { color: '#cbc7b9', line: '#bfbbad', tiles: 6, repeat: 6 });
  const moon = K.inked(new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), K.flat(0xfbfaf6)), 40); moon.position.set(5, 9, -22); scene.add(moon);
  // 연못
  const pond = new THREE.Mesh(new THREE.CircleGeometry(4, 32), K.lam(0x6e6a62)); pond.rotation.x = -Math.PI / 2; pond.scale.set(1.4, 1, 1); pond.position.set(0.5, 0.02, -3.5); scene.add(pond);
  const rip = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.56, 32), K.flat(0xd8d6ce)); r.rotation.x = -Math.PI / 2; r.position.set(0.8, 0.04, -3.2); scene.add(r); rip.push({ r, k: i / 3 }); }
  const moonR = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), K.flat(0xe6e4de)); moonR.rotation.x = -Math.PI / 2; moonR.position.set(2.5, 0.03, -5); scene.add(moonR);
  // 바위·갈대
  [[-3.6, -1.6, 0.8], [4.2, -2, 1.0], [-4.5, -4, 1.2]].forEach(([x, z, r]) => { const b = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), K.lam(0x55534e)), 30); b.position.set(x, r * 0.5, z); scene.add(b); });
  const reeds = []; for (let i = 0; i < 12; i++) { const g = new THREE.Group(); g.position.set(-4 + i * 0.75, 0, -1.4 - (i % 3) * 0.3); scene.add(g); K.box(0.04, 1.3, 0.04, 0x45443f, 0, 0.65, 0, g); K.cyl(0.06, 0.06, 0.3, 0x2e2e2c, 0, 1.35, 0, g, 6); reeds.push(g); }
  // 버드나무
  const willows = []; [[-5.5, -3], [5.5, -4.5]].forEach(([x, z]) => { K.cyl(0.25, 0.35, 4.5, 0x45443f, x, 2.25, z, scene, 8); for (let i = 0; i < 10; i++) { const g = new THREE.Group(); g.position.set(x + Math.cos(i) * 1.2, 4.4, z + Math.sin(i) * 0.6); scene.add(g); K.box(0.03, 1.8, 0.03, 0x8a867e, 0, -0.9, 0, g); willows.push(g); } });
  // 홍련
  const H = K.person(scene, { x: -0.2, z: 0.4, rot: Math.PI - 0.35, coat: 0xe6e4de, outfit: 'jeogori', skirt: 'chima', skirtC: 0x55534e, hair: 'braid', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 12095 });
  // 파랑새
  const bird = new THREE.Group(); scene.add(bird);
  const bb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), K.lam(0x2e2e2c)), 30); bb.scale.set(1.4, 0.9, 0.9); bird.add(bb);
  const wings = [-1, 1].map(s => { const w = K.box(0.35, 0.03, 0.2, 0x45443f, 0, 0.05, 0, bird); w.position.z = s * 0.15; return w; });
  cam.position.set(0, 2.8, 7.6); cam.lookAt(0, 2.0, -1.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    H.pose({ headPitch: -0.35, headYaw: 0.35 + 0.12 * Math.sin(ph), armR: { fwd: 1.3 + 0.2 * Math.sin(ph), out: 0.1, elbow: 0.5 }, armL: { fwd: 0.5, elbow: 1.6 } });
    bird.position.set(-2.3 + 0.4 * Math.sin(ph), 4.0 + 0.3 * Math.sin(ph * 2), 0.8 + 0.2 * Math.cos(ph)); bird.scale.setScalar(1.6);
    wings.forEach((w, i) => { w.rotation.x = (i ? 1 : -1) * 0.7 * Math.sin(ph * 12); });
    willows.forEach((g, i) => { g.rotation.z = 0.08 * Math.sin(ph + i * 0.7); });
    reeds.forEach((g, i) => { g.rotation.z = 0.07 * Math.sin(ph * 2 + i); });
    rip.forEach(o => { const p = (u + o.k) % 1; o.r.scale.setScalar(1 + p * 3); o.r.material.opacity = 1 - p; o.r.material.transparent = true; });
  };
}
