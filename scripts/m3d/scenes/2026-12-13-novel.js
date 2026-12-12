// 12/13 오늘의 소설 구절 황순원 「학」: 가을 들판. 모자 쓴 성삼(오른쪽, rot π-0.6 → 왼쪽 앞)이 팔을 내저으며 외치고, 조금 앞선 덕재(왼쪽, rot π+0.9 → 뒤돌아봄)가 놀라 돌아본다. 하늘로 학 세 마리가 날아오르고 억새가 흔들린다. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece6, 25, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1353 });
  K.ground(scene, { color: '#e0dccf', line: '#d6d2c5', tiles: 5, repeat: 5 });
  const grass = []; for (let i = 0; i < 26; i++) { const g = new THREE.Group(); g.position.set(-6 + (i * 2.37) % 12, 0, -3.5 + (i * 1.13) % 6.5); scene.add(g); K.cyl(0.02, 0.03, 1.1, 0x8a867e, 0, 0.55, 0, g, 4); K.box(0.12, 0.3, 0.04, 0x6e6a62, 0, 1.15, 0, g); grass.push(g); }
  [[-5.2, -5.5], [5.4, -5.0]].forEach(([x, z]) => { K.box(0.9, 0.5, 0.9, 0x8a867e, x, 0.25, z, scene); K.cyl(0.5, 0.6, 1.0, 0xbcb9b1, x, 0.95, z, scene, 10); });
  K.box(4, 0.08, 0.08, 0x55534e, -1.5, 0.6, -6.2, scene); [-3.4, -1.5, 0.4].forEach(x => K.cyl(0.05, 0.05, 1.2, 0x45443f, x, 0.6, -6.2, scene, 6));
  const cranes = [0, 1, 2].map(i => K.bird(scene, { cx: -2 + i * 2.2, cy: 5.4 + i * 0.4, cz: -5 - i, rx: 1.6, rz: 0.8, s: 1.8 }));
  const D = K.person(scene, { x: -1.6, z: -0.6, rot: Math.PI + 1.0, coat: 0x55534e, outfit: 'jeogori', pants: 0xbcb9b1, hair: 'short', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 13531 });
  const S = K.person(scene, { x: 1.9, z: 0.6, rot: Math.PI - 0.7, coat: 0x6e6a62, outfit: 'vest', sleeve: 0xd8d6ce, pants: 0x45443f, hair: 'cap', eyes: 'narrow', brows: 'thick', mouth: 'open', seed: 13532 });
  cam.position.set(0.2, 3.2, 9.6); cam.lookAt(0, 2.4, -1.2);
  return (t, ph) => {
    S.pose({ lean: 0.05, armR: { fwd: 2.0 + 0.35 * Math.sin(ph * 2), out: 0.5, elbow: 0.3 }, armL: { fwd: 0.3, elbow: 0.6 }, headYaw: 0.2 });
    D.pose({ headYaw: -0.5, torsoYaw: -0.25, armL: { fwd: 0.4, elbow: 0.8 }, armR: { fwd: 0.2, elbow: 0.4 } });
    const u = ph / (Math.PI * 2);
    cranes.forEach((c, i) => c.update(ph, i * 2.1));
    grass.forEach((g, i) => { g.rotation.z = 0.12 * Math.sin(ph + i * 0.5); });
  };
}
