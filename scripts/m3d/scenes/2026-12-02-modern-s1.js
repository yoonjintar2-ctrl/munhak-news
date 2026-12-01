// 12/2 「곰이 산을 넘어오다」 장면①(after 0): 눈 덮인 시골길. 털모자·긴 외투의 노부인(피오나)이 장난스레 돌아보며 손짓하고, 파카 차림 노신사(그랜트)가 웃으며 따라 걷는다. 진행 방향 +x(오른쪽), 그랜트 rot -π/2+0.25·피오나 rot π+0.4(돌아봄). 자작나무·나무 울타리, 눈발. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede8, fog: [0xeae9e4, 40, 120] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1999 });
  K.ground(scene, { color: '#f2f1ec', line: '#e6e5e0', tiles: 4, repeat: 6 });
  K.box(40, 0.02, 2.6, 0xd8d6d0, 0, 0.02, -0.4, scene); // 눈길
  // 자작나무
  [[-7, -4], [-5.2, -5.5], [5.5, -4.6], [7.8, -6], [-9, 2.5]].forEach(([x, z], i) => { const tr = K.cyl(0.18, 0.22, 7, 0xf2f0ea, x, 3.5, z, scene, 10); for (let j = 0; j < 5; j++) K.box(0.4, 0.06, 0.4, 0x2a2a28, x, 0.8 + j * 1.3 + (i % 2) * 0.4, z, scene); K.line([[x, 5.5, z], [x + 1.2, 6.8, z]], scene); K.line([[x, 4.8, z], [x - 1.0, 6.0, z]], scene); });
  // 나무 울타리
  for (let i = 0; i < 10; i++) K.box(0.15, 1.2, 0.15, 0x55534e, -9 + i * 2, 0.6, -2.4, scene); K.box(20, 0.12, 0.1, 0x55534e, 0, 0.9, -2.4, scene); K.box(20, 0.12, 0.1, 0x55534e, 0, 0.45, -2.4, scene);
  // 우편함·눈 쌓인 바위
  K.cyl(0.08, 0.08, 1.2, 0x45443f, 6.2, 0.6, 1.2, scene, 6); K.box(0.6, 0.45, 0.4, 0x6e6c66, 6.2, 1.35, 1.2, scene);
  const rock = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.8, 10, 8), K.lam(0xd8d6d0)), 50); rock.scale.y = 0.5; rock.position.set(-4.5, 0.3, 1.5); scene.add(rock);
  const flakes = []; for (let i = 0; i < 40; i++) { const f = new THREE.Mesh(new THREE.SphereGeometry(0.06, 5, 4), new THREE.MeshBasicMaterial({ color: 0xffffff })); scene.add(f); flakes.push({ f, x: -9 + (i * 0.47) % 18, z: -3 + (i * 0.31) % 6, k: (i * 0.173) % 1 }); }
  const F = K.person(scene, { x: 1.3, z: -0.4, rot: Math.PI + 0.55, coat: 0x55534e, outfit: 'longcoat', hair: 'beret', scarf: 0xf2f0ea, eyes: 'smile', brows: 'up', mouth: 'open', seed: 19991, scale: 0.92 });
  const G = K.person(scene, { x: -1.2, z: -0.2, rot: -Math.PI / 2 - 0.35, coat: 0x2a2a28, outfit: 'coat', hair: 'cap', glasses: true, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 19992 });
  cam.position.set(0, 3.2, 9.2); cam.lookAt(0, 2.4, -1);
  return (t, ph) => {
    const s = Math.sin(ph * 2), u = ph / (Math.PI * 2);
    F.pose({ bob: 0.05 * Math.abs(Math.sin(ph * 4)), headYaw: 0.3, headTilt: 0.12 * s, armR: { fwd: 1.3 + 0.3 * s, elbow: 0.5, out: 0.3 }, armL: { fwd: 0.4, elbow: 0.6 } });
    G.pose({ bob: 0.05 * Math.abs(Math.sin(ph * 4 + 1)), headYaw: -0.2, armL: { fwd: 0.4 * s, elbow: 0.4 }, armR: { fwd: -0.3 * s, elbow: 0.4 } });
    F.root.position.x = 1.3 + 0.15 * s; G.root.position.x = -1.2 + 0.15 * s;
    flakes.forEach(o => { const p = (u + o.k) % 1; o.f.position.set(o.x + 0.3 * Math.sin(p * 6 + o.k * 9), 8 - p * 8, o.z); });
  };
}
