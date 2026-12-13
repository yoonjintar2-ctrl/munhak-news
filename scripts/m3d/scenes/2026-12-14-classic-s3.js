// 12/14 「이춘풍전」 장면3: 평양 관가 마당. 전립·군복 차림의 젊은 비장(남장한 김씨, 대청 위 가운데, rot π)이 손을 뻗어 가리키며 호령하고, 마당의 추월(왼쪽, rot -0.4 → 대청 쪽을 보며 고개 숙임)이 놀라 고개를 숙인다. 낡은 옷의 춘풍(오른쪽, rot 1.0 → 대청 쪽 옆모습)이 멍하니 바라본다. 깃발 펄럭임, 새. 폭력 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece5, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1404 });
  K.ground(scene, { color: '#e4e0d5', line: '#dad6cb', tiles: 5, repeat: 5 });
  // 대청: 높은 기단·돌계단·기둥·처마
  K.box(8.0, 1.0, 3.0, 0xbcb9b1, 0, 0.5, -4.2, scene); K.box(2.0, 0.35, 0.6, 0xa8a59d, 0, 0.18, -2.5, scene); K.box(2.0, 0.35, 0.5, 0xa8a59d, 0, 0.53, -2.85, scene);
  [-3.7, -1.3, 1.3, 3.7].forEach(x => K.cyl(0.17, 0.17, 4.2, 0x55534e, x, 3.1, -3.0, scene, 10));
  const eave = K.box(9.0, 0.2, 2.4, 0x2e2e2c, 0, 5.2, -3.4, scene); eave.rotation.x = 0.18; K.box(8.6, 0.35, 3.4, 0x45443f, 0, 5.4, -4.4, scene);
  K.box(7.6, 3.6, 0.1, 0xe8e6de, 0, 2.9, -5.5, scene);
  // 깃발 두 개
  const flags = [-5.2, 5.2].map(x => { K.cyl(0.05, 0.05, 4.2, 0x45443f, x, 2.1, -2.0, scene, 6); const g = new THREE.Group(); g.position.set(x, 3.8, -2.0); scene.add(g); const fl = K.box(1.1, 0.7, 0.02, 0xf2f0ea, 0.55, 0, 0, g); return g; });
  // 소품: 북과 장대, 탁자
  K.cyl(0.45, 0.45, 0.6, 0x6e6a62, -2.8, 1.4, -3.6, scene, 14); K.box(1.4, 0.7, 0.7, 0x55534e, 2.6, 1.35, -4.0, scene); K.box(0.5, 0.06, 0.35, 0xf6f4ee, 2.6, 1.73, -4.0, scene);
  const bird = K.bird(scene, { cx: 0, cy: 7.0, cz: -10, rx: 3, rz: 1, s: 0.7 });
  // 비장
  const O = K.person(scene, { x: 0, z: -3.4, rot: Math.PI, coat: 0x2e2e2c, outfit: 'longcoat', pants: 0x1a1a1a, hair: 'short', eyes: 'narrow', brows: 'stern', mouth: 'open', seed: 14041, scale: 1.0 });
  O.root.position.y = 1.0;
  const brim = K.cyl(0.85, 0.85, 0.04, 0x1a1a1a, 0, 0.62, 0, O.headG, 24); K.cyl(0.33, 0.4, 0.35, 0x1a1a1a, 0, 0.8, 0, O.headG, 16); const plume = K.cyl(0.04, 0.08, 0.3, 0x6e6a62, 0, 1.1, 0, O.headG, 6);
  // 추월
  const G = K.person(scene, { x: -2.3, z: -0.6, rot: -0.35 + Math.PI * 0, coat: 0xd8d6ce, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'long', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 14042, scale: 0.92 });
  // 춘풍
  const M = K.person(scene, { x: 2.7, z: -0.4, rot: 1.0, coat: 0xd8d6ce, outfit: 'vest', sleeve: 0xe8e6de, pants: 0x8a867e, hair: 'topknot', eyes: 'wide', brows: 'up', mouth: 'open', seed: 14043 });
  cam.position.set(0, 3.3, 7.4); cam.lookAt(0, 2.9, -2.4);
  return (t, ph) => {
    O.pose({ headPitch: 0.15, headYaw: -0.35, armR: { fwd: 1.4 + 0.15 * Math.sin(ph * 2), out: 0.6, elbow: 0.1, point: true }, armL: { fwd: 0.6, out: 0.2, elbow: 1.6 } });
    G.pose({ lean: 0.2 + 0.05 * Math.sin(ph), headPitch: 0.5, armL: { fwd: 0.25, out: 0.05, elbow: 0.6 }, armR: { fwd: 0.25, out: 0.05, elbow: 0.6 } });
    M.pose({ headYaw: 0.2, headPitch: -0.1, armR: { fwd: 0.4, elbow: 0.5 }, armL: { fwd: 0.4 + 0.1 * Math.sin(ph), elbow: 0.5 } });
    flags.forEach((g, i) => { g.rotation.y = 0.35 * Math.sin(ph * 2 + i); }); plume.rotation.z = 0.2 * Math.sin(ph * 2);
    bird.update(ph);
  };
}
