// 12/4 『인생』 장면②: 진행 방향: 화면 오른쪽(+x, 살짝 카메라 쪽). 시골 흙길. 조끼 차림 짧은 머리 소년 유칭(0.7, rot -(π/2+0.35) 오른쪽을 봄)이 다리·팔을 크게 흔들며 달리고(제자리 달리기, 흙먼지는 뒤쪽 -x로 흩어짐), 왼쪽 길가에 앞치마+모자 아버지 푸구이가 손을 들어 흔들며 지켜본다. 짚더미·수레바퀴·돌·버드나무, 새. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xefece4, fog: [0xebe8e0, 30, 95] };
function legPivots(K, P) { const ch = P.root.children.slice(0, 4); return [0, 1].map(i => { const g = new K.THREE.Group(); g.position.set(i ? 0.22 : -0.22, 1.8, 0); P.root.add(g); g.add(ch[i]); ch[i].position.set(0, -0.9, 0); g.add(ch[i + 2]); ch[i + 2].position.set(0, -1.72, -0.08); return g; }); }
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#d4d0c4', line: '#ccc8bc', tiles: 6, repeat: 4 });
  K.backdrop(scene, { kind: 'country', seed: 1224, near: true });
  // 흙길(밝은 띠 + 바퀴 자국)
  const road = new THREE.Mesh(new THREE.PlaneGeometry(60, 4.2), K.lam(0xeae6dc)); road.rotation.x = -Math.PI / 2; road.rotation.z = 0.12; road.position.set(0, 0.02, 0); scene.add(road);
  [-0.9, 0.9].forEach(dz => K.line([[-30, 0.04, dz + 3.6], [30, 0.04, dz - 3.6]], scene));
  for (let i = 0; i < 10; i++) { const s = K.inked(new THREE.Mesh(new THREE.DodecahedronGeometry(0.18 + (i % 3) * 0.08), K.lam(0x8a867c)), 40); s.position.set(-8 + i * 1.9, 0.1, (i % 2 ? 2.6 : -2.7) - i * 0.03); scene.add(s); }
  // 짚더미 · 수레바퀴 · 나무
  const hay = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.6, 3.2, 12), K.lam(0xb8b4a8)), 50); hay.position.set(6.4, 1.6, -4.5); scene.add(hay); K.cyl(0.06, 0.06, 1.2, 0x3a3936, 6.4, 3.6, -4.5, scene, 5);
  const wh = K.inked(new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.1, 6, 20), K.lam(0x55534e)), 40); wh.position.set(-7.2, 0.95, -3.6); wh.rotation.y = 0.4; scene.add(wh);
  for (let i = 0; i < 4; i++) { const sp = K.box(0.06, 1.8, 0.06, 0x55534e, 0, 0, 0, wh); sp.rotation.z = i * Math.PI / 4; }
  K.cyl(0.3, 0.45, 4.2, 0x4a4844, -2.2, 2.1, -6.5, scene, 10); const cr = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.9, 12, 9), K.lam(0xa4a198)), 70); cr.scale.y = 0.85; cr.position.set(-2.2, 5.0, -6.5); scene.add(cr);
  const grass = []; for (let i = 0; i < 16; i++) { const g = new THREE.Group(); g.position.set(-9 + i * 1.2, 0, i % 2 ? 3.4 : -3.0); scene.add(g); const b = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.6, 4), K.lam(0x6e6c66)); b.position.y = 0.3; g.add(b); grass.push(g); }
  // 아버지(앞치마·모자, 왼쪽 길가)
  const F = K.person(scene, { x: -4.4, z: -2.4, rot: -(Math.PI / 2 + 0.75), coat: 0x6e6c66, outfit: 'apron', pants: 0x2e2e2c, hair: 'cap', eyes: 'narrow', brows: 'flat', mouth: 'open', beard: 'mustache', seed: 12046 });
  // 소년(조끼·짧은 머리, 오른쪽으로 달림)
  const Bo = K.person(scene, { x: 1.4, z: 0.4, rot: -(Math.PI / 2 + 0.35), scale: 0.7, coat: 0x45443f, outfit: 'vest', sleeve: 0xe4e2da, pants: 0x55534e, hair: 'short', eyes: 'wide', brows: 'up', mouth: 'open', seed: 12047 });
  const BL = legPivots(K, Bo);
  // 흙먼지(소년 뒤 -x 쪽으로 흩어짐)
  const dust = []; for (let i = 0; i < 6; i++) { const d = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), new THREE.MeshLambertMaterial({ color: 0xd6d2c8, transparent: true })), 60); scene.add(d); dust.push({ d, k: i / 6 }); }
  const birds = [K.bird(scene, { cx: 2, cy: 11, cz: -18, rx: 10, rz: 3, s: 0.8 })];
  cam.position.set(0, 4.0, 8.6); cam.lookAt(0, 2.4, -1.5);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), r = Math.sin(ph * 4), wave = Math.sin(ph * 3);
    BL[0].rotation.x = 0.75 * r; BL[1].rotation.x = -0.75 * r;
    Bo.pose({ bob: 0.18 * Math.abs(Math.cos(ph * 4)), lean: 0.3, headPitch: -0.15, headYaw: -0.25, armL: { fwd: -0.8 * r, elbow: 1.3, out: 0.1 }, armR: { fwd: 0.8 * r, elbow: 1.3, out: 0.1 } });
    F.pose({ headYaw: -0.2 + 0.1 * Math.sin(ph), headPitch: -0.05, lean: -0.03, armR: { fwd: 2.5, out: 0.35 + 0.25 * wave, elbow: 0.4 }, armL: { fwd: 0.15, elbow: 0.3 } });
    dust.forEach(o => { const p = (u * 2 + o.k) % 1; o.d.position.set(0.9 - p * 2.6, 0.2 + p * 0.6, 0.6 + 0.2 * Math.sin(o.k * 9)); o.d.scale.setScalar(0.6 + p * 1.4); o.d.material.opacity = 0.9 * (1 - p); });
    grass.forEach((g, i) => { g.rotation.z = 0.15 * Math.sin(ph + i); });
    birds.forEach((b, i) => b.update(ph, i));
  };
}
