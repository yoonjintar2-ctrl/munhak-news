// 12/14 오늘의 시 트라클 「어느 겨울 저녁」: 눈 내리는 저녁, 불 켜진 집의 열린 문 앞. 외투 차림 나그네(오른쪽 문 앞, rot π-0.9 → 문 쪽·관객 쪽 반쯤)가 모자를 벗어 오른손에 들고 들어서려 한다. 안쪽 식탁 위 빵 한 덩이·포도주 잔, 창가에 눈송이, 등잔 불빛 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdedcd5, fog: [0xdcdad3, 25, 80] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1414 });
  K.ground(scene, { color: '#eeede8', line: '#e2e1dc', tiles: 5, repeat: 5 });
  // 집 정면 벽(문·창) — 왼쪽은 실내가 보이게 벽을 낮게 자름
  K.box(3.2, 4.2, 0.3, 0xc8c5bd, 2.6, 2.1, -2.2, scene);  // 문 오른쪽 벽
  K.box(1.0, 1.2, 0.3, 0xc8c5bd, 0.6, 3.6, -2.2, scene);   // 문 위 상인방
  K.box(2.6, 1.2, 0.3, 0xc8c5bd, -1.8, 0.6, -2.2, scene);  // 창 아래 벽
  K.box(2.6, 0.8, 0.3, 0xc8c5bd, -1.8, 3.8, -2.2, scene);  // 창 위 벽
  [-3.1, -0.5].forEach(x => K.box(0.25, 4.2, 0.35, 0x8a867e, x, 2.1, -2.2, scene));
  K.box(0.12, 3.0, 0.32, 0x6e6a62, 0.05, 1.5, -2.2, scene); K.box(0.12, 3.0, 0.32, 0x6e6a62, 1.15, 1.5, -2.2, scene); // 문틀
  const door = new THREE.Group(); door.position.set(1.15, 0, -2.1); scene.add(door); K.box(1.0, 2.9, 0.1, 0x55534e, -0.5, 1.45, 0, door); door.rotation.y = -1.3;
  K.box(5.0, 0.25, 1.2, 0x8a867e, 0.6, 4.3, -2.0, scene); // 처마
  // 창살
  K.box(2.4, 0.06, 0.06, 0x45443f, -1.8, 2.3, -2.05, scene); K.box(0.06, 2.0, 0.06, 0x45443f, -1.8, 2.2, -2.05, scene);
  // 실내: 뒤벽·식탁·빵·잔·등잔
  K.box(7, 4.2, 0.2, 0xe8e5dc, -0.8, 2.1, -5.4, scene);
  K.box(2.6, 0.12, 1.4, 0x6e6a62, -1.2, 1.3, -3.9, scene); [[-2.3, -3.4], [-0.1, -3.4], [-2.3, -4.4], [-0.1, -4.4]].forEach(([x, z]) => K.box(0.1, 1.3, 0.1, 0x45443f, x, 0.65, z, scene));
  K.box(2.2, 0.02, 1.0, 0xf6f4ee, -1.2, 1.37, -3.9, scene);
  const bread = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 10), K.lam(0xb5ad9e)), 30); bread.scale.set(1.3, 0.6, 0.9); bread.position.set(-2.0, 1.55, -3.8); scene.add(bread);
  K.cyl(0.03, 0.03, 0.22, 0x45443f, -1.05, 1.49, -3.6, scene, 8); const cup = K.cyl(0.16, 0.06, 0.26, 0x2e2e2c, -1.05, 1.73, -3.6, scene, 12); K.cyl(0.12, 0.12, 0.03, 0x45443f, -1.05, 1.39, -3.6, scene, 12);
  const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 8), K.flat(0xfbfaf6)), 20); flame.position.set(-2.1, 1.75, -4.1); scene.add(flame); K.cyl(0.08, 0.1, 0.25, 0x45443f, -2.1, 1.5, -4.1, scene, 10);
  // 바깥 소품: 나무 울타리·눈 쌓인 덤불·멀리 종탑
  [4.6, 5.4, 6.2].forEach(x => K.box(0.12, 1.0, 0.12, 0x6e6a62, x, 0.5, -1.4, scene)); K.box(2.0, 0.1, 0.1, 0x6e6a62, 5.4, 0.8, -1.4, scene);
  const tower = new THREE.Group(); tower.position.set(-5.8, 0, -12); scene.add(tower); K.box(1.0, 5.0, 1.0, 0xa8a59d, 0, 2.5, 0, tower); const roof = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.4, 4), K.lam(0x6e6a62))); roof.position.y = 5.7; roof.rotation.y = Math.PI / 4; tower.add(roof); const bell = K.cyl(0.18, 0.3, 0.35, 0x2e2e2c, 0, 4.4, 0.52, tower, 10);
  // 나그네
  const P = K.person(scene, { x: 1.75, z: -1.0, rot: Math.PI / 2 + 0.2, scale: 0.82, coat: 0x45443f, outfit: 'longcoat', pants: 0x2e2e2c, hair: 'short', scarf: 0xe8e6e0, beard: 'beard', eyes: 'narrow', brows: 'worried', mouth: 'small', seed: 14141 });
  const hat = new THREE.Group(); K.cyl(0.3, 0.3, 0.04, 0x2a2a28, 0, 0, 0, hat, 16); K.cyl(0.2, 0.22, 0.3, 0x2a2a28, 0, 0.16, 0, hat, 14); P.hold('R', hat, { at: [0, -0.2, 0.1], rot: [1.4, 0, 0] });
  // 눈
  const snow = []; for (let i = 0; i < 40; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.05, 5, 4), K.flat(0x8a867e)); scene.add(s); snow.push([s, (i * 0.618) % 1, -6 + (i * 1.37) % 13, -1 + (i * 0.71) % 3.5]); }
  cam.position.set(-0.2, 2.5, 6.6); cam.lookAt(-0.2, 2.1, -2.4);
  return (t, ph) => {
    P.pose({ headYaw: -0.1 + 0.25 * K.win(ph, 0.3, 0.8), headPitch: 0.12, lean: 0.06, armR: { fwd: 0.6, out: 0.15, elbow: 1.0 }, armL: { fwd: 0.25 + 0.2 * Math.sin(ph), elbow: 0.4 } });
    flame.scale.y = 1 + 0.2 * Math.sin(ph * 4); flame.rotation.z = 0.12 * Math.sin(ph * 3);
    bell.rotation.x = 0.3 * Math.sin(ph);
    snow.forEach(([s, k, x, z]) => { const p = ((t / 3) + k) % 1; s.position.set(x + 0.3 * Math.sin(ph + k * 6), 5.5 - p * 5.5, z); });
  };
}
