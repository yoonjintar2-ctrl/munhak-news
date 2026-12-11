// 12/12 「원미동 시인」 장면2: 슈퍼 앞. 앞치마 두른 젊은 주인(rot π+0.6)이 웃으며 여자아이(scale 0.62, rot π-0.8)에게 과자 봉지를 건네고, 머리 긴 청년(rot π-1.3 → 오른쪽 옆, 제자리)이 병 상자를 든다. 차양·매달린 전구 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 26, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1227 });
  K.ground(scene, { color: '#dedbd2', line: '#d4d1c8', tiles: 6, repeat: 6 });
  const shop = new THREE.Group(); shop.position.set(0, 0, -3.2); scene.add(shop);
  K.box(8, 3.4, 2.4, 0xc8c5bd, 0, 1.7, -0.6, shop); K.box(2.6, 2.3, 0.06, 0xf6f4ee, -0.6, 1.15, 0.62, shop);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) K.box(0.3, 0.4, 0.3, [0x6e6a62, 0x8a867e, 0x45443f][(r + c) % 3], -1.6 + c * 0.4, 0.5 + r * 0.6, 0.4, shop);
  const awn = new THREE.Group(); awn.position.set(0, 2.9, 0.7); shop.add(awn); for (let i = 0; i < 8; i++) K.box(1.0, 0.06, 1.2, i % 2 ? 0x6e6a62 : 0xe8e6de, -3.5 + i, 0, 0.5, awn); awn.rotation.x = 0.25;
  const bulb = new THREE.Group(); bulb.position.set(-2.4, 2.8, -1.6); scene.add(bulb); K.box(0.02, 0.5, 0.02, 0x2e2e2c, 0, -0.25, 0, bulb); const bb = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), K.lam(0xf6f4ee)), 30); bb.position.y = -0.6; bulb.add(bb);
  K.box(1.4, 0.8, 0.7, 0x8a867e, 3.2, 0.4, -1.2, scene); for (let i = 0; i < 6; i++) K.cyl(0.07, 0.07, 0.5, 0x2e2e2c, 2.7 + (i % 3) * 0.4, 1.05, -1.4 + Math.floor(i / 3) * 0.35, scene, 6);
  const S = K.person(scene, { x: -1.4, z: -0.4, rot: Math.PI + 0.6, coat: 0xd2cfc6, outfit: 'apron', pants: 0x45443f, hair: 'short', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12271 });
  const snack = K.box(0.35, 0.45, 0.12, 0x55534e, 0, 0, 0, scene); S.hold('R', snack, { at: [0, -0.1, 0.1] });
  const G = K.person(scene, { x: 0.2, z: 0.5, rot: Math.PI - 0.8, coat: 0x6e6a62, outfit: 'coat', skirt: 'tiered', skirtC: 0xbcb9b1, hair: 'bob', eyes: 'oval', brows: 'flat', mouth: 'line', seed: 12272, scale: 0.62 });
  const M = K.person(scene, { x: 2.2, z: -0.2, rot: Math.PI - 1.0, coat: 0x8a867e, outfit: 'sweater', pants: 0x45443f, hair: 'long', eyes: 'dot', brows: 'flat', mouth: 'small', seed: 12273 });
  const crate = K.box(0.8, 0.4, 0.5, 0x45443f, 0, 0, 0, scene); M.hold('R', crate, { at: [0.3, -0.1, 0.2] });
  cam.position.set(0, 2.7, 7.8); cam.lookAt(0, 1.5, -1.0);
  return (t, ph) => {
    const w = K.win(ph, 0.15, 0.8);
    S.pose({ lean: 0.1, armR: { fwd: 0.9 + 0.3 * w, out: -0.1, elbow: 0.5 }, armL: { fwd: 0.3, elbow: 0.6 } });
    G.pose({ headPitch: 0.3, armL: { fwd: 0.3 + 0.6 * w, elbow: 0.4 }, armR: { fwd: 0.2, elbow: 0.3 } });
    M.pose({ headYaw: 0.5 + 0.1 * Math.sin(ph), armR: { fwd: 1.0, elbow: 1.0 }, armL: { fwd: 1.0, elbow: 1.0 } });
    awn.rotation.x = 0.25 + 0.04 * Math.sin(ph * 2); bulb.rotation.z = 0.15 * Math.sin(ph);
  };
}
