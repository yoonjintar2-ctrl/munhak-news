// 12/11 「주생전」 장면4: 깃발 나부끼는 명나라 군영. 갑옷 병사들(cap) 사이로 두루마리를 든 선비가 오른쪽(+x)으로 걸어가며 고개를 돌려 뒤(-x 쪽, 카메라 쪽)를 돌아본다. 진행 방향 +x, 선비 rot -π/2+0.5(오른쪽 앞), 걷는 발은 +x 쪽. 군막·깃발·창 거치대·먼 강과 산. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1444 });
  K.ground(scene, { color: '#dcd8ca', line: '#d0ccbe', tiles: 6, repeat: 6 });
  // 군막
  [[-4.5, -4], [-1.2, -5.5], [2.6, -5], [5.6, -3.8]].forEach(([x, z], i) => { const t = K.inked(new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.2, 6), K.lam(i % 2 ? 0xd8d6ce : 0xbcb9b1)), 40); t.position.set(x, 1.1, z); scene.add(t); K.box(0.6, 0.9, 0.05, 0x45443f, x, 0.45, z + 1.35, scene); });
  // 깃발
  const flags = []; [[-3, -2.6], [1.0, -3.4], [4.2, -2.4]].forEach(([x, z]) => { K.cyl(0.05, 0.05, 4.2, 0x2e2e2c, x, 2.1, z, scene, 6); const f = new THREE.Group(); f.position.set(x, 3.8, z); scene.add(f); const cl = K.box(1.2, 0.8, 0.03, 0x55534e, 0.6, 0, 0, f); flags.push(f); });
  // 창 거치대
  K.box(2.2, 0.08, 0.08, 0x45443f, -5.5, 1.2, -1.5, scene); for (let i = 0; i < 5; i++) { const sp = K.cyl(0.02, 0.02, 2.6, 0x2e2e2c, -6.4 + i * 0.45, 1.3, -1.6, scene, 4); sp.rotation.z = 0.15; }
  // 병사들
  const S = [[-2.2, -1.2, 0.3], [3.6, -1.6, -0.4], [0.8, -2.4, 0.1]].map(([x, z, r], i) => K.person(scene, { x, z, rot: Math.PI + r, coat: [0x45443f, 0x55534e, 0x2e2e2c][i], outfit: 'vest', sleeve: 0x6e6a62, pants: 0x2e2e2c, hair: 'cap', eyes: 'dot', brows: 'stern', mouth: 'line', seed: 14441 + i, scale: 0.95 }));
  const spears = S.map(s => { const sp = K.cyl(0.025, 0.025, 2.8, 0x2e2e2c, 0, 0, 0, scene, 4); s.hold('R', sp, { at: [0, -0.1, 0] }); return sp; });
  // 선비(오른쪽으로 걷다 뒤돌아봄)
  const M = K.person(scene, { x: 0, z: 0.6, rot: -Math.PI / 2 + 0.5, coat: 0x8a867e, outfit: 'durumagi', pants: 0x45443f, hair: 'topknot', eyes: 'oval', brows: 'worried', mouth: 'frown', seed: 14445 });
  const scroll = K.cyl(0.06, 0.06, 0.5, 0xf2f0ea, 0, 0, 0, scene, 8); M.hold('L', scroll, { at: [0, -0.12, 0], rot: [0, 0, Math.PI / 2] });
  cam.position.set(-0.4, 2.4, 7.4); cam.lookAt(0.2, 1.6, -1.0);
  return (t, ph) => {
    const st = Math.sin(ph * 2);
    M.pose({ headYaw: 0.9 + 0.15 * Math.sin(ph), torsoYaw: 0.2, bob: 0.03 * Math.abs(st), armL: { fwd: 0.6, elbow: 1.2 }, armR: { fwd: 0.3 * st, elbow: 0.3 } });
    M.root.position.x = 0.15 * Math.sin(ph);
    S.forEach((s, i) => s.pose({ headYaw: 0.2 * Math.sin(ph + i), armR: { fwd: 0.5, elbow: 1.2 }, armL: { fwd: 0.2, elbow: 0.3 } }));
    flags.forEach((f, i) => { f.rotation.y = 0.35 * Math.sin(ph * 2 + i); });
  };
}
