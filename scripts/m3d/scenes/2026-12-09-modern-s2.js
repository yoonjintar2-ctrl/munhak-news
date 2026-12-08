// 12/9 「황만근은 이렇게 말했다」 장면2: 해 질 녘 시골집 툇마루. 작업모 황만근(왼쪽, 앉음, rot π+0.9 → 오른쪽 앞, 민 씨 쪽)과 안경·스웨터 민 씨(오른쪽, 앉음, rot π-0.9 → 왼쪽 앞)가 막걸리 사발을 든다. 마당 경운기, 처마 메주 흔들림, 사발 기울임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1298 });
  K.ground(scene, { color: '#dcd8ca', line: '#d0ccbe', tiles: 6, repeat: 6 });
  // 집 벽·처마·마루
  K.box(10, 3.4, 0.4, 0xd8d6ce, 0, 1.7, -3.2, scene); const eave = K.box(11, 0.4, 2.4, 0x6e6a62, 0, 4.2, -2.6, scene); eave.rotation.x = 0.2;
  [-1.2, 1.2].forEach(x => K.box(1.6, 2.2, 0.1, 0xf2f0ea, x, 1.9, -2.95, scene));
  K.box(8, 0.25, 1.6, 0x8a867e, 0, 0.7, -2.0, scene); for (let i = 0; i < 8; i++) K.box(0.04, 0.26, 1.6, 0x55534e, -3.5 + i, 0.71, -2.0, scene);
  [-3.8, 3.8].forEach(x => K.cyl(0.15, 0.15, 3.4, 0x45443f, x, 1.7, -1.4, scene, 8));
  // 메주(처마 밑)
  const meju = []; [-2.8, -2.2, -1.6].forEach(x => { const g = new THREE.Group(); g.position.set(x, 3.3, -1.6); scene.add(g); K.line([[0, 0, 0], [0, -0.5, 0]], g); K.box(0.35, 0.3, 0.25, 0x8a867e, 0, -0.65, 0, g); meju.push(g); });
  // 경운기(마당 오른쪽)
  const T = new THREE.Group(); T.position.set(3.8, 0, 1.2); T.rotation.y = -0.4; scene.add(T);
  K.box(0.9, 0.7, 0.8, 0x55534e, 0.8, 1.0, 0, T); [0.75, -0.75].forEach(z => { const w = K.cyl(0.5, 0.5, 0.25, 0x1e1e1e, 0.8, 0.5, z, T, 16); w.rotation.x = Math.PI / 2; });
  [0.35, -0.35].forEach(z => { const h = K.box(1.4, 0.06, 0.06, 0x2e2e2c, -0.2, 1.3, z, T); h.rotation.z = 0.3; });
  // 상·주전자
  K.box(1.0, 0.3, 0.6, 0x45443f, 0, 0.97, -1.7, scene); K.cyl(0.18, 0.22, 0.3, 0xb0aea6, 0.2, 1.27, -1.7, scene, 10);
  // 두 사람
  const H = K.person(scene, { x: -1.0, z: -1.5, rot: Math.PI + 0.9, coat: 0x55534e, outfit: 'vest', sleeve: 0xc8c6be, pants: 0x45443f, hair: 'cap', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12109 });
  const M = K.person(scene, { x: 1.0, z: -1.5, rot: Math.PI - 0.9, coat: 0x2e2e2c, outfit: 'sweater', pants: 0x6e6a62, hair: 'short', glasses: true, eyes: 'oval', brows: 'up', mouth: 'open', seed: 12110 });
  const bowl = () => K.inked(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.13, 0.14, 14), K.lam(0xeeece6)), 30);
  const b1 = bowl(), b2 = bowl(); H.hold('R', b1, { at: [0, -0.1, -0.05] }); M.hold('L', b2, { at: [0, -0.1, -0.05] });
  cam.position.set(0, 2.2, 6.4); cam.lookAt(0, 1.6, -1.6);
  return (t, ph) => {
    const k = K.win(ph, 0.3, 0.6);
    H.pose({ bob: 0.25 - 0.95, headYaw: -0.2, headPitch: 0.05 - 0.2 * k, armR: { fwd: 1.0 + 0.4 * k, elbow: 1.2 + 0.5 * k }, armL: { fwd: 0.5, elbow: 0.8 } });
    M.pose({ bob: 0.25 - 0.95, headYaw: 0.2, headTilt: 0.1 * Math.sin(ph), armL: { fwd: 1.0, elbow: 1.2 }, armR: { fwd: 0.6 + 0.3 * Math.sin(ph), out: 0.2, elbow: 0.6 } });
    meju.forEach((g, i) => { g.rotation.z = 0.1 * Math.sin(ph + i); });
  };
}
