// 11/30 『이처럼 사소한 것들』 장면④(after ending): 크리스마스이브 밤 눈 내리는 거리(바닥·벽 밝게). 셔츠 차림 사내가 맨발 소녀(사내의 외투를 두름)의 손을 잡고 오른쪽(+x)으로 걸어가고, 길가 창문에서 사람이 내다본다. 진행 방향 +x — 두 사람 rot -π/2 쪽(카메라 쪽으로 살짝 틂), 걷는 다리·전구·눈송이 움직임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdcdad4, fog: [0xd8d6d0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#e6e3dc', line: '#dad6ce', tiles: 8, repeat: 4 });
  K.backdrop(scene, { kind: 'town', seed: 1224, near: false });
  [[-6, 0x8a8782], [-1.5, 0xa09c94], [3, 0x8a8782], [7.5, 0xb0aca4]].forEach(([x, c], i) => { K.box(4.2, 6, 2, c, x, 3, -6.5, scene); const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), new THREE.MeshBasicMaterial({ color: 0xffffff })); w.position.set(x - 0.6, 2.2, -5.48); scene.add(w); K.box(0.9, 2.4, 0.05, 0x3a3936, x + 1.2, 1.2, -5.47, scene); });
  // 창가에서 내다보는 사람(실루엣 상반신)
  const peep = []; [[-6.6], [2.4]].forEach(([x], i) => { const g = new THREE.Group(); g.position.set(x, 1.9, -5.6); scene.add(g); const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.3, 4, 8), K.lam(0x45443f)); b.position.y = 0.2; g.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), K.lam(0x3a3936)); h.position.y = 0.75; g.add(h); peep.push({ g, k: i }); });
  // 전구 줄·가로등·눈 쌓인 벤치
  const bulbs = []; for (let i = 0; i < 10; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); const y = 6.6 - 0.8 * Math.sin(Math.PI * i / 9); b.position.set(-8 + i * 1.8, y, -3.2); scene.add(b); bulbs.push({ b, y, k: i }); }
  for (let i = 0; i < 9; i++) K.line([[bulbs[i].b.position.x, bulbs[i].y, -3.2], [bulbs[i + 1].b.position.x, bulbs[i + 1].y, -3.2]], scene);
  K.cyl(0.08, 0.12, 5, 0x2a2a28, -3.8, 2.5, -2.6, scene, 8); const lampHead = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); lampHead.position.set(-3.8, 5.2, -2.6); scene.add(lampHead);
  K.box(2.0, 0.12, 0.6, 0x55534e, 5.2, 0.8, -3.6, scene); K.box(2.0, 0.08, 0.6, 0xfbfaf6, 5.2, 0.9, -3.6, scene);
  // 사내(셔츠+조끼, 외투 없음) + 소녀(긴 외투 = 사내 것, 맨발)
  const M = K.person(scene, { x: 0.2, z: -1.0, rot: -Math.PI / 2 - 0.45, coat: 0x45443f, outfit: 'vest', sleeve: 0xeeece6, hair: 'cap', beard: 'mustache', eyes: 'oval', brows: 'flat', mouth: 'line', seed: 11317 });
  const G = K.person(scene, { x: -1.0, z: -0.6, rot: -Math.PI / 2 - 0.45, coat: 0x55534e, outfit: 'longcoat', skirt: 'long', skirtC: 0x8a8782, hair: 'bob', eyes: 'closed', brows: 'flat', mouth: 'small', seed: 11318, scale: 0.82 });
  const snow = []; for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); snow.push({ f, x: -9 + (i * 2.37) % 18, z: -5 + (i * 1.31) % 7, k: (i * 0.173) % 1 }); }
  cam.position.set(0.0, 3.2, 7.4); cam.lookAt(-0.2, 2.4, -2.2);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2);
    M.pose({ bob: 0.04 * Math.abs(s), headYaw: 0.5 + 0.15 * Math.sin(ph), armL: { fwd: 0.5, elbow: 0.3, out: 0.15 }, armR: { fwd: 0.3 * s, elbow: 0.3 } });
    G.pose({ bob: 0.04 * Math.abs(s), headPitch: 0.25, armR: { fwd: 0.5, elbow: 0.3, out: 0.15 }, armL: { fwd: 1.0, elbow: 1.8, out: -0.2 } });
    bulbs.forEach(o => { o.b.position.y = o.y + 0.06 * Math.sin(ph * 2 + o.k * 0.5); o.b.material.color.setHex(((o.k + Math.floor(u * 6)) % 3) ? 0xffffff : 0xb0aca4); });
    peep.forEach(o => o.g.rotation.y = 0.4 * Math.sin(ph + o.k));
    snow.forEach(o => { const p = (u * 2 + o.k) % 1; o.f.position.set(o.x + 0.3 * Math.sin(p * 6 + o.k * 9), 8 - p * 8, o.z); });
  };
}
