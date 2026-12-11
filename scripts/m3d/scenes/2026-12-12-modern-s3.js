// 12/12 「원미동 시인」 장면3: 여름밤 골목(밤, 그래도 밝은 회색). 불 꺼진 슈퍼의 닫힌 셔터 앞에서 머리 긴 청년(rot 0.4, 셔터 쪽 뒷모습 비스듬)이 두 손으로 문을 두드리며 고개를 돌리고, 전봇대 뒤 여자아이(scale 0.6, rot π+0.6)가 놀라 입을 가린다. 가로등 깜박임·나방. 폭력 장면 없음. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xd8d6cf, fog: [0xd4d2cb, 20, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1228, night: true });
  K.ground(scene, { color: '#cfccc2', line: '#c5c2b8', tiles: 6, repeat: 6 });
  const shop = new THREE.Group(); shop.position.set(-0.6, 0, -3.4); scene.add(shop);
  K.box(7, 3.4, 2.4, 0xbcb9b1, 0, 1.7, -0.6, shop); K.box(3.4, 2.4, 0.06, 0x8a867e, 0, 1.2, 0.62, shop); for (let i = 0; i < 10; i++) K.box(3.4, 0.025, 0.08, 0x55534e, 0, 0.2 + i * 0.23, 0.65, shop);
  K.box(7.2, 0.5, 0.1, 0x45443f, 0, 3.1, 0.66, shop);
  const pole = K.cyl(0.16, 0.18, 6, 0x45443f, 2.8, 3, 0.2, scene, 8);
  const lamp = new THREE.Group(); lamp.position.set(2.8, 5.6, 0.2); scene.add(lamp); K.box(1.0, 0.08, 0.08, 0x2e2e2c, -0.5, 0, 0, lamp); const shade = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.25, 10), K.lam(0xf6f4ee)), 30); shade.position.set(-1.0, -0.15, 0); lamp.add(shade);
  const moths = []; for (let i = 0; i < 4; i++) { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), K.lam(0x2e2e2c)), 20); scene.add(m); moths.push(m); }
  [[-4.4, -0.6], [-3.9, -0.4]].forEach(([x, z]) => K.cyl(0.3, 0.26, 0.8, 0x6e6a62, x, 0.4, z, scene, 10)); K.box(0.9, 0.5, 0.6, 0x55534e, 4.2, 0.25, -1.4, scene);
  const M = K.person(scene, { x: -0.8, z: -1.6, rot: 0.5, coat: 0xe2dfd6, outfit: 'sweater', pants: 0x45443f, hair: 'long', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 12281 });
  const G = K.person(scene, { x: 2.3, z: 0.9, rot: Math.PI + 0.7, coat: 0x6e6a62, outfit: 'coat', skirt: 'a', skirtC: 0xd2cfc6, hair: 'bob', eyes: 'wide', brows: 'up', mouth: 'small', seed: 12282, scale: 0.6 });
  cam.position.set(0.6, 2.6, 7.6); cam.lookAt(0, 1.6, -1.2);
  return (t, ph) => {
    const k = Math.abs(Math.sin(ph * 3));
    M.pose({ headYaw: 1.1 + 0.2 * Math.sin(ph), torsoYaw: 0.3, lean: 0.1, armR: { fwd: 1.5 + 0.25 * k, out: 0.1, elbow: 0.6 }, armL: { fwd: 1.5 + 0.25 * (1 - k), out: 0.1, elbow: 0.6 } });
    G.pose({ lean: -0.08, armR: { fwd: 1.4, elbow: 2.1 }, armL: { fwd: 1.0, elbow: 1.6 }, headTilt: 0.06 * Math.sin(ph) });
    shade.scale.setScalar(K.win(ph, 0.62, 0.68) > 0.5 ? 0.85 : 1);
    moths.forEach((m, i) => { const a = ph * 2 + i * 1.6; m.position.set(1.8 + 0.4 * Math.cos(a), 5.1 + 0.25 * Math.sin(a * 1.5), 0.2 + 0.3 * Math.sin(a)); });
  };
}
