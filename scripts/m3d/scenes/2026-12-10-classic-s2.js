// 12/10 「양반전」 장면2: 시골 흙길. 벙거지·짧은 잠방이 차림 양반(앞으로 엎드림, rot +π/2 → 왼쪽, 군수 쪽)이 무릎 꿇고 엎드리고, 관복·갓 군수(왼쪽, rot -π/2-0.6 → 오른쪽 앞)가 놀라 두 손을 들며, 뒤에 상투 튼 아전이 고개를 갸웃. 길가 볏섬 더미·초가·참새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1314 });
  K.ground(scene, { color: '#e0dbca', line: '#d4cfbe', tiles: 6, repeat: 6 });
  // 길(밝은 띠)
  K.box(14, 0.02, 2.4, 0xeae6d8, 0, 0.01, 0, scene);
  // 볏섬 더미
  [[3.2, -1.8], [3.9, -1.8], [3.55, -1.8, 1]].forEach(([x, z, up]) => { const c = K.cyl(0.35, 0.35, 0.9, 0xb0aea6, x, up ? 0.95 : 0.35, z, scene, 12); c.rotation.x = Math.PI / 2; });
  // 초가 둘
  [[-4.5, -5], [5.5, -6]].forEach(([x, z]) => { K.box(3, 1.8, 2, 0xd8d6ce, x, 0.9, z, scene); const r = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.9, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x9a968c)), 30); r.scale.set(1, 0.5, 0.75); r.position.set(x, 1.8, z); scene.add(r); });
  // 양반(엎드림)
  const Y = K.person(scene, { x: 0.9, z: 0.2, rot: Math.PI / 2, coat: 0x9a968c, outfit: 'vest', sleeve: 0xb0aea6, pants: 0x6e6a62, hair: 'beret', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 12208 });
  // 군수
  const G = K.person(scene, { x: -1.3, z: 0.1, rot: -Math.PI / 2 - 0.6, coat: 0x2e2e2c, outfit: 'durumagi', pants: 0x45443f, hair: 'gat', beard: 'mustache', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12209 });
  // 아전
  const A = K.person(scene, { x: -3.4, z: -0.6, rot: -Math.PI / 2 - 0.9, scale: 0.95, coat: 0x6e6a62, outfit: 'jeogori', pants: 0x55534e, hair: 'topknot', eyes: 'dot', brows: 'thick', mouth: 'line', seed: 12210 });
  const birds = [0, 1, 2].map(i => { const g = new THREE.Group(); g.position.set(2.8 + i * 0.5, 1.4, -1.6 + i * 0.2); scene.add(g); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), K.lam(0x45443f)), 30); b.scale.set(1.4, 0.9, 0.9); g.add(b); return g; });
  cam.position.set(1.0, 2.8, 10.0); cam.lookAt(0.0, 1.3, -0.6);
  return (t, ph) => {
    Y.pose({ bob: -0.95, lean: -0.6 - 0.05 * Math.sin(ph * 2), headPitch: -0.3, armL: { fwd: 0.7, out: 0.15, elbow: 0.2 }, armR: { fwd: 0.7, out: 0.15, elbow: 0.2 } });
    const k = K.win(ph, 0.15, 0.55);
    G.pose({ lean: -0.1 * k, headPitch: 0.25, armL: { fwd: 1.2 + 0.4 * k, out: 0.4, elbow: 0.6 }, armR: { fwd: 1.2 + 0.4 * k, out: 0.4, elbow: 0.6 } });
    A.pose({ headTilt: 0.25 * Math.sin(ph), headYaw: 0.2, armR: { fwd: 1.1, elbow: 1.9 }, armL: { fwd: 0.3, elbow: 0.4 } });
    birds.forEach((g, i) => { g.position.y = 1.4 + Math.abs(Math.sin(ph * 3 + i)) * 0.25; g.rotation.y = 0.4 * Math.sin(ph * 2 + i); });
  };
}
