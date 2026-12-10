// 12/11 「키친」 장면1: 낡은 아파트 문 앞 복도. 스웨터 차림 키 큰 청년(rot -π/2-0.45 → 오른쪽 앞, 아가씨 쪽)이 작은 꽃다발을 들고 고개 숙여 인사, 단발머리 아가씨(rot π/2+0.45 → 왼쪽 앞)가 열린 문간에 서서 바라본다. 복도 창 저녁빛·화분 잎 흔들림·꽃다발 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 20, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1452 });
  K.ground(scene, { color: '#dcd8ce', line: '#d0ccc2', tiles: 8, repeat: 8 });
  K.box(12, 4, 0.3, 0xd8d6ce, 0, 2, -2.5, scene);
  K.box(1.3, 2.5, 0.1, 0x45443f, 1.6, 1.25, -2.3, scene); const door = new THREE.Group(); door.position.set(0.95, 0, -2.25); scene.add(door); K.box(1.2, 2.4, 0.08, 0x6e6a62, 0.6, 1.2, 0, door); door.rotation.y = -1.1;
  K.box(0.5, 0.15, 0.04, 0xeeece6, 2.6, 1.9, -2.32, scene);
  K.box(1.6, 1.2, 0.06, 0xf6f4ee, -3.6, 2.2, -2.32, scene); for (let i = 0; i < 2; i++) K.box(0.04, 1.2, 0.08, 0x6e6a62, -4.0 + i * 0.8, 2.2, -2.3, scene);
  K.cyl(0.3, 0.24, 0.5, 0x55534e, -2.4, 0.25, -1.9, scene, 12); const pl = new THREE.Group(); pl.position.set(-2.4, 0.5, -1.9); scene.add(pl); for (let k = 0; k < 6; k++) { const lf = K.box(0.12, 0.8, 0.04, 0x6e6a62, 0, 0.4, 0, pl); lf.rotation.set(0.3 * Math.cos(k), k, 0.4 * Math.sin(k)); }
  K.box(0.6, 0.25, 0.5, 0x8a867e, 3.4, 0.12, -1.9, scene); // 신발장
  const Y = K.person(scene, { x: -1.3, z: -0.6, rot: -Math.PI / 2 - 0.45, coat: 0x55534e, outfit: 'sweater', pants: 0x2e2e2c, hair: 'curly', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 14521, scale: 1.08 });
  const G = K.person(scene, { x: 1.2, z: -1.4, rot: Math.PI / 2 + 0.45, coat: 0x9a968c, outfit: 'coat', skirt: 'pleat', skirtC: 0x45443f, hair: 'bob', eyes: 'wide', brows: 'up', mouth: 'small', seed: 14522 });
  const bq = new THREE.Group(); for (let k = 0; k < 6; k++) { const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), K.lam(k % 2 ? 0xf6f4ee : 0x8a867e)), 25); b.position.set(Math.cos(k) * 0.1, -0.3 - (k % 2) * 0.05, Math.sin(k) * 0.1); bq.add(b); } K.cyl(0.04, 0.03, 0.3, 0x45443f, 0, -0.1, 0, bq, 6);
  Y.hold('L', bq, { at: [0, 0, 0], rot: [Math.PI, 0, 0] });
  cam.position.set(0.0, 2.3, 5.4); cam.lookAt(0.1, 1.6, -1.2);
  return (t, ph) => {
    const bow = K.win(ph, 0.1, 0.5, 0.12);
    Y.pose({ lean: 0.35 * bow, headPitch: 0.25 * bow, armL: { fwd: 0.9 + 0.1 * Math.sin(ph * 2), elbow: 0.8 }, armR: { fwd: 0.2, elbow: 0.3 } });
    G.pose({ headTilt: 0.1 * Math.sin(ph), armR: { fwd: 0.7, out: -0.1, elbow: 1.6 }, armL: { fwd: 0.4, elbow: 0.3 } });
    pl.rotation.y = 0.15 * Math.sin(ph); door.rotation.y = -1.1 + 0.04 * Math.sin(ph);
  };
}
