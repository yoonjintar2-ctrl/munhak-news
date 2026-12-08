// 12/9 문학 한술 새끼돼지 통구이(찰스 램 「구운 돼지에 관한 논고」): 나무 탁자 위 큰 타원 접시에 노릇한 새끼돼지 한 마리, 곁에 사과·빵·칼. 뒤로 지붕이 그을린 초가 오두막에서 연기, 대나무 울타리. 고기 김 오름·연기·대나무 잎 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0efe8, fog: [0xecebe4, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1301 });
  K.ground(scene, { color: '#dcd8ca', line: '#d0ccbe', tiles: 6, repeat: 6 });
  // 오두막(그을린 지붕)
  K.box(4, 2.2, 2.6, 0xc8c6be, -2, 1.1, -6, scene); const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.8, 4), K.lam(0x2e2e2c)), 30); roof.rotation.y = Math.PI / 4; roof.position.set(-2, 3.1, -6); scene.add(roof);
  K.box(0.9, 1.5, 0.1, 0x1e1e1e, -1.6, 0.75, -4.65, scene);
  const smoke = []; for (let i = 0; i < 7; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 6), K.lam(0xe6e4de)), 60); scene.add(m); smoke.push({ m, k: i / 7 }); }
  // 대나무 울타리
  const bam = []; for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.position.set(1.5 + i * 0.6, 0, -4.5); scene.add(g); K.cyl(0.06, 0.06, 2.4, 0x6e6a62, 0, 1.2, 0, g, 6); const lf = K.box(0.5, 0.03, 0.12, 0x45443f, 0.25, 2.3, 0, g); lf.rotation.z = -0.4; bam.push(g); }
  // 탁자
  K.box(4, 0.15, 2, 0x6e6a62, 0, 0.9, 0, scene); [[-1.8, -0.8], [1.8, -0.8], [-1.8, 0.8], [1.8, 0.8]].forEach(([x, z]) => K.box(0.12, 0.9, 0.12, 0x45443f, x, 0.45, z, scene));
  const plate = K.cyl(1.2, 1.1, 0.06, 0xf2f0ea, 0, 1.01, 0, scene, 32); plate.scale.z = 0.6;
  // 새끼돼지(머리 +x)
  const pig = new THREE.Group(); pig.position.set(0, 1.3, 0); scene.add(pig);
  const body = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), K.lam(0x8a867e)), 40); body.scale.set(1.8, 0.7, 0.85); pig.add(body);
  const head = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), K.lam(0x8a867e)), 40); head.position.set(0.85, 0.02, 0); pig.add(head);
  K.cyl(0.1, 0.13, 0.15, 0x6e6a62, 1.12, 0, 0, pig, 10).rotation.z = Math.PI / 2;
  [0.06, -0.06].forEach(z => { const e = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.15, 6), K.lam(0x6e6a62)), 30); e.position.set(0.8, 0.27, z * 2); scene.add(e); pig.add(e); });

  const apple = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), K.lam(0x45443f)), 30); apple.position.set(1.25, 0, 0); pig.add(apple);
  // 사과·빵·칼
  [[-1.5, 0.5], [-1.3, 0.75], [-1.7, 0.75]].forEach(([x, z]) => { const a = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.lam(0x55534e)), 30); a.position.set(x, 1.14, z); scene.add(a); });
  const bread = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), K.lam(0xb0aea6)), 30); bread.scale.set(1.3, 0.6, 0.8); bread.position.set(1.5, 1.15, 0.4); scene.add(bread);
  const knife = K.box(0.7, 0.02, 0.08, 0x9a968c, 0.6, 1.0, 0.75, scene); knife.rotation.y = 0.3;
  const steam = []; for (let i = 0; i < 6; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), K.lam(0xf8f7f3)), 60); scene.add(m); steam.push({ m, k: i / 6 }); }
  cam.position.set(0.3, 3.0, 4.6); cam.lookAt(0, 1.2, -0.8);
  return (t, ph) => {
    const u = ph / (Math.PI * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-0.3 + 0.6 * o.k + 0.12 * Math.sin(ph * 2 + o.k * 6), 1.75 + p * 1.0, 0); o.m.scale.setScalar(0.6 + p * 0.9); });
    smoke.forEach(o => { const p = (u + o.k) % 1; o.m.position.set(-2 + p * 1.2, 4.0 + p * 3, -6); o.m.scale.setScalar(0.6 + p * 1.5); });
    bam.forEach((g, i) => { g.rotation.z = 0.05 * Math.sin(ph * 2 + i); });
  };
}
