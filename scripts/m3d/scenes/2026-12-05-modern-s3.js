// 12/5 『박사가 사랑한 수식』 장면3: 별채 앞 작은 정원. 지팡이 짚은 나이 든 형수(긴 외투·긴 치마·쪽머리, 굳은 얼굴)와 앞치마 여인이 맞서 있고, 그 사이 쪽지 양복의 노박사가 쪽지 한 장을 내민다. 소년이 뒤에서 지켜봄. 나뭇잎·쪽지·석등 위 새 움직임. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 95] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1215 });
  K.ground(scene, { color: '#dad6ca', line: '#cec9bd', tiles: 6, repeat: 6 });
  // 별채(작은 집) + 툇마루
  K.box(5, 3, 3, 0xd2cec4, -3.5, 1.5, -7, scene); const rf = K.box(5.8, 0.4, 3.8, 0x45443f, -3.5, 3.2, -7, scene); rf.rotation.x = 0.1; K.box(5, 0.4, 1, 0x8a867e, -3.5, 0.4, -5.1, scene);
  // 담장 + 석등 + 디딤돌
  K.box(8, 1.6, 0.4, 0xb8b4aa, 4, 0.8, -6.5, scene);
  K.cyl(0.2, 0.28, 1.0, 0x8a867e, 4.4, 0.5, -3.6, scene, 6); K.box(0.7, 0.5, 0.7, 0xa8a49a, 4.4, 1.25, -3.6, scene); K.cyl(0.05, 0.5, 0.35, 0x6e6a62, 4.4, 1.7, -3.6, scene, 4);
  [[-1.2, 0.6], [0.2, 1.2], [1.4, 0.8]].forEach(([x, z]) => { const d = K.cyl(0.5, 0.55, 0.12, 0xa8a49a, x, 0.06, z, scene, 10); d.scale.z = 0.7; });
  // 단풍나무
  K.cyl(0.2, 0.28, 3.2, 0x45443f, 3.2, 1.6, -4.6, scene, 8); const crown = new THREE.Group(); crown.position.set(3.2, 3.6, -4.6); scene.add(crown); [[0, 0, 1.2], [-0.8, -0.3, 0.8], [0.8, -0.2, 0.9]].forEach(([x, y, r]) => { const m = K.inked(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), K.lam(0x6e6a62)), 40); m.position.set(x, y, 0); crown.add(m); });
  const W = K.person(scene, { x: -2.2, z: -2.2, rot: -Math.PI / 2 - 0.5, coat: 0x2e2d2a, outfit: 'longcoat', skirt: 'long', skirtC: 0x45443f, hair: 'bun', eyes: 'narrow', brows: 'stern', mouth: 'frown', seed: 12151 });
  const cane = K.cyl(0.04, 0.04, 1.7, 0x2a2a28, 0, 0, 0, scene, 6); W.hold('L', cane, { at: [0, -0.75, 0] });
  const H = K.person(scene, { x: 2.0, z: -2.0, rot: Math.PI / 2 + 0.5, coat: 0x8a867e, outfit: 'apron', skirt: 'pencil', skirtC: 0x3a3a38, hair: 'ponytail', eyes: 'oval', brows: 'worried', mouth: 'line', seed: 12152 });
  const P = K.person(scene, { x: 0, z: -2.6, rot: Math.PI - 0.2, coat: 0x55534e, pants: 0x45443f, outfit: 'suit', hair: 'bald', glasses: true, eyes: 'closed', brows: 'flat', mouth: 'line', seed: 12153 });
  const notes = []; [[-0.15, 0.85], [0.2, 0.6], [-0.2, 0.3], [0.2, 1.05]].forEach(([x, y], i) => { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.14), K.flat(0xffffff)); n.position.set(x, y, -0.34); n.rotation.y = Math.PI; P.torso.add(n); K.inked(n, 10); notes.push(n); });
  const card = K.box(0.4, 0.02, 0.3, 0xffffff, 0, 0, 0, scene); P.hold('R', card, { at: [0, -0.12, -0.05] });
  const R = K.person(scene, { x: 1.0, z: -4.4, rot: Math.PI, scale: 0.66, coat: 0x3a3a38, pants: 0x55534e, outfit: 'sweater', hair: 'short', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 12154 });
  const B = K.bird(scene, { cx: 0, cy: 7, cz: -9, rx: 6, rz: 2, s: 0.9 });
  cam.position.set(0.3, 3.4, 7.2); cam.lookAt(0, 1.9, -2.4);
  return (t, ph) => {
    const s = Math.sin(ph), w = K.win(ph, 0.2, 0.8, 0.12);
    P.pose({ headPitch: -0.05, armR: { fwd: 0.6 + 0.8 * w, elbow: 0.3 }, armL: { fwd: 0.2 } });
    W.pose({ headPitch: -0.1 + 0.15 * w, armL: { fwd: 0.4, elbow: 0.3 }, armR: { fwd: 0.4, elbow: 1.0 } });
    H.pose({ headTilt: 0.06 * s, armL: { fwd: 0.6, elbow: 1.3 }, armR: { fwd: 0.6, elbow: 1.3 } });
    R.pose({ headYaw: 0.25 * s, armL: { fwd: 0.2 }, armR: { fwd: 0.2 } });
    notes.forEach((n, i) => { n.rotation.x = 0.35 * Math.sin(ph * 3 + i); });
    crown.rotation.z = 0.05 * Math.sin(ph); B.update(ph);
  };
}
