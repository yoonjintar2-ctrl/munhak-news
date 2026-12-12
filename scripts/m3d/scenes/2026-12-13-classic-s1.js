// 12/13 「사씨남정기」 장면1: 기와집 마당. 사씨(가운데, rot π-0.4)가 곁의 젊은 교씨(왼쪽, 땋은 머리·밝은 저고리, rot π+0.2)를 가리키며 남편에게 소개하고, 관복 차림의 유연수(오른쪽, rot π+0.9 → 사씨 쪽)가 머뭇거리며 손을 든다. 담장 너머 나뭇가지·새·장독. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xf0eee8, fog: [0xecebe4, 25, 85] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1362 });
  K.ground(scene, { color: '#e2ded2', line: '#d8d4c8', tiles: 5, repeat: 5 });
  K.box(14, 1.6, 0.4, 0xbcb9b1, 0, 0.8, -4.5, scene); K.box(14.4, 0.25, 0.8, 0x45443f, 0, 1.7, -4.5, scene);
  const jars = [[-4.8, -3.4, 0.5], [-4.0, -3.6, 0.4], [-4.4, -2.8, 0.35]]; jars.forEach(([x, z, r]) => { K.cyl(r * 0.7, r, r * 1.8, 0x55534e, x, r * 0.9, z, scene, 12); K.cyl(r * 0.5, r * 0.6, 0.12, 0x45443f, x, r * 1.85, z, scene, 12); });
  const tree = new THREE.Group(); tree.position.set(4.6, 0, -5.4); scene.add(tree); K.cyl(0.2, 0.3, 3.5, 0x45443f, 0, 1.75, 0, tree, 7); const crown = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1.5, 10, 8), K.lam(0x8a867e)), 40); crown.position.y = 4.0; crown.scale.y = 0.75; tree.add(crown);
  K.box(1.2, 0.12, 0.6, 0x6e6a62, 3.6, 0.5, -2.6, scene); [3.1, 4.1].forEach(x => K.box(0.1, 0.5, 0.5, 0x45443f, x, 0.25, -2.6, scene));
  const bird = K.bird(scene, { cx: 2, cy: 5.8, cz: -8, rx: 3, rz: 1, s: 0.7 });
  const S = K.person(scene, { x: 0.2, z: -0.6, rot: Math.PI - 0.35, coat: 0xdcd9d0, outfit: 'jeogori', skirt: 'chima', skirtC: 0x45443f, hair: 'bun', eyes: 'oval', brows: 'flat', mouth: 'smile', seed: 13621, scale: 0.95 });
  const G = K.person(scene, { x: -2.0, z: -0.9, rot: Math.PI + 0.25, coat: 0xf2f0ea, outfit: 'jeogori', skirt: 'chima', skirtC: 0x8a867e, hair: 'braid', eyes: 'smile', brows: 'up', mouth: 'small', seed: 13622, scale: 0.9 });
  const M = K.person(scene, { x: 2.5, z: 0.4, rot: Math.PI + 0.55, coat: 0x55534e, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'gat', eyes: 'dot', brows: 'worried', mouth: 'line', seed: 13623 });
  cam.position.set(0.2, 3.1, 9.2); cam.lookAt(0, 2.2, -1.0);
  return (t, ph) => {
    S.pose({ headYaw: -0.35 + 0.35 * K.win(ph, 0.45, 0.95), armR: { fwd: 0.3, elbow: 0.5 }, armL: { fwd: 1.3, out: 0.5, elbow: 0.3, point: true } });
    G.pose({ headPitch: 0.2 + 0.05 * Math.sin(ph), headYaw: -0.3, armL: { fwd: 0.7, out: 0.05, elbow: 1.5 }, armR: { fwd: 0.7, out: 0.05, elbow: 1.5 } });
    M.pose({ headYaw: 0.2, armR: { fwd: 0.9 + 0.3 * Math.sin(ph), out: 0.2, elbow: 0.9 }, armL: { fwd: 0.2, elbow: 0.4 } });
    tree.rotation.z = 0.02 * Math.sin(ph); bird.update(ph);
  };
}
