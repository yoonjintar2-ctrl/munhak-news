// 12/7 「배비장전」 장면2: 봄 계곡. 개울가 바위 위 애랑(오른쪽, 머리 풀고 숙여 머리를 감음, rot π-0.6, 카메라 쪽)과 왼쪽 바위 뒤에서 고개만 내민 배비장(rot -1.97 → 오른쪽 앞, 애랑 쪽). 물 흐름(왼→오), 꽃잎·버들 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xefeee8, fog: [0xebeae4, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1275 });
  K.ground(scene, { color: '#d8d4c6', line: '#ccc8ba', tiles: 6, repeat: 6 });
  // 개울(가운데 비스듬히)
  const st = new THREE.Mesh(new THREE.PlaneGeometry(30, 2.6), K.flat(0xcfcec8)); st.rotation.x = -Math.PI / 2; st.rotation.z = 0.15; st.position.set(0, 0.02, -0.6); scene.add(st);
  const ripples = []; for (let i = 0; i < 16; i++) { const r = K.box(0.9, 0.02, 0.05, 0x8a867e, 0, 0.05, -1.4 + (i % 4) * 0.5, scene); ripples.push({ r, k: i / 16 }); }
  // 바위들
  const rock = (x, z, s, c = 0x8a867e) => { const m = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), K.lam(c)), 30); m.scale.y = 0.7; m.position.set(x, s * 0.5, z); scene.add(m); return m; };
  rock(2.4, 0.6, 0.9); rock(-2.8, -1.6, 1.4, 0x6e6a62); rock(4.6, -2.2, 0.8); rock(-5, 1, 0.6);
  // 버들 + 진달래 덤불
  K.cyl(0.2, 0.3, 4, 0x45443f, 5.5, 2, -3.5, scene, 8);
  const strands = []; for (let i = 0; i < 8; i++) { const g = new THREE.Group(); g.position.set(4.9 + i * 0.2, 4, -3.4 + (i % 2) * 0.5); scene.add(g); K.line([[0, 0, 0], [0.1, -1.4, 0], [0, -2.5, 0]], g); strands.push(g); }
  [[-6, -3], [-4.2, -4.5], [1, -5]].forEach(([x, z]) => { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8), K.lam(0xe0deda)), 50); b.scale.y = 0.7; b.position.set(x, 0.6, z); scene.add(b); });
  // 애랑(바위 위 무릎 꿇듯 숙임)
  const A = K.person(scene, { x: 2.3, z: 0.4, rot: Math.PI - 0.6, coat: 0xe6e4de, outfit: 'jeogori', skirt: 'chima', skirtC: 0x8a867e, hair: 'long', eyes: 'closed', brows: 'flat', mouth: 'small', scale: 0.95, seed: 12080 });

  // 배비장(바위 뒤에서 고개만)
  const B = K.person(scene, { x: -2.6, z: -2.6, rot: -1.97, coat: 0x55534e, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'open', beard: 'mustache', seed: 12081 });
  const petals = []; for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(new THREE.CircleGeometry(0.07, 6), K.flat(0xfaf9f4)); scene.add(p); petals.push({ p, k: i / 12, x: -3 + (i * 1.1) % 7, z: -2 + (i % 3) }); }
  cam.position.set(0, 2.8, 8.4); cam.lookAt(0, 1.5, -1);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    A.pose({ bob: 0.5, lean: 0.15, headPitch: 0.25, headTilt: 0.3, armL: { fwd: 1.2 + 0.15 * Math.sin(ph * 2), elbow: 1.8 }, armR: { fwd: 0.9 - 0.15 * Math.sin(ph * 2), out: 0.3, elbow: 1.6 } });
    B.pose({ lean: 0.15, headYaw: 0.1 * Math.sin(ph), headPitch: -0.05, armL: { fwd: 0.9, elbow: 0.8 }, armR: { fwd: 1.1, elbow: 1.8 } });
    ripples.forEach(o => { const p = (u + o.k) % 1; o.r.position.x = -12 + p * 24; });
    strands.forEach((g, i) => { g.rotation.z = 0.1 * Math.sin(ph + i * 0.7); });
    petals.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(o.x + p * 2, 4.5 - p * 4.3, o.z); o.p.rotation.set(p * 6, p * 3, 0); });
  };
}
