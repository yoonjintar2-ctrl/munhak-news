// 12/10 「양반전」 장면1: 가난한 초가 마당. 툇마루에 앉은 갓 쓴 선비(rot π+0.6 → 오른쪽 앞, 아내 쪽)가 소매로 눈물을 훔치고, 머릿수건·앞치마 아내(rot π-0.8 → 왼쪽 앞, 선비 쪽)가 빈 쌀자루를 흔들며 나무란다. 장독대·마른 감나무·싸리 울타리. 자루 흔들림·나뭇가지·까치. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'country', seed: 1313 });
  K.ground(scene, { color: '#dcd8ca', line: '#d0ccbe', tiles: 6, repeat: 6 });
  // 초가
  K.box(8, 2.8, 0.3, 0xd8d6ce, -1, 1.4, -3.4, scene); const roof = K.inked(new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), K.lam(0x9a968c)), 30); roof.scale.set(5.0, 0.9, 1.6); roof.position.set(-1, 2.75, -3.2); scene.add(roof);
  K.box(1.0, 1.6, 0.1, 0x45443f, 0.6, 1.1, -3.2, scene);
  K.box(6, 0.2, 1.2, 0x8a867e, -1.4, 0.55, -2.4, scene);
  // 장독대
  [[3.0, -2.8], [3.6, -2.6], [3.3, -2.1]].forEach(([x, z], i) => { K.cyl(0.3, 0.26, 0.7 - i * 0.1, 0x45443f, x, 0.35, z, scene, 12); K.cyl(0.26, 0.26, 0.06, 0x6e6a62, x, 0.72 - i * 0.1, z, scene, 12); });
  // 감나무(마른 가지)
  K.cyl(0.18, 0.25, 3, 0x45443f, 4.6, 1.5, -4.5, scene, 8); const br = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(4.6, 2.6 + i * 0.3, -4.5); scene.add(g); const b = K.box(1.4, 0.06, 0.06, 0x45443f, 0.6 * (i % 2 ? -1 : 1), 0, 0, g); b.rotation.z = (i % 2 ? -1 : 1) * 0.5; br.push(g); }
  // 싸리 울타리
  for (let i = 0; i < 14; i++) K.box(0.05, 1.0, 0.05, 0x6e6a62, -6 + i * 0.5, 0.5, -5.5, scene); K.box(7, 0.05, 0.05, 0x55534e, -2.75, 0.7, -5.5, scene);
  const mag = K.bird(scene, { cx: 2, cy: 6, cz: -8, rx: 4, rz: 2, s: 1.2 });
  // 선비(툇마루에 앉음)
  const S = K.person(scene, { x: -1.8, z: -2.3, rot: Math.PI + 0.6, coat: 0xeeece6, outfit: 'durumagi', pants: 0x9a968c, hair: 'gat', beard: 'beard', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 12206 });
  // 아내
  const W = K.person(scene, { x: 0.9, z: -0.6, rot: Math.PI - 0.8, coat: 0x55534e, outfit: 'apron', skirt: 'long', skirtC: 0x6e6a62, hair: 'kerchief', eyes: 'wide', brows: 'stern', mouth: 'open', seed: 12207 });
  const sack = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.55, 0.12), K.lam(0xc8c6be)), 30); W.hold('R', sack, { at: [0, -0.35, 0] });
  cam.position.set(0.0, 2.6, 8.0); cam.lookAt(-0.2, 1.4, -1.8);
  return (t, ph) => {
    S.pose({ bob: -0.3, headPitch: 0.25, headTilt: 0.1 * Math.sin(ph), armL: { fwd: 1.3, elbow: 2.0 }, armR: { fwd: 0.5, elbow: 0.8 } });
    W.pose({ headTilt: 0.08 * Math.sin(ph * 2), armR: { fwd: 1.0 + 0.3 * Math.sin(ph * 4), out: 0.25, elbow: 0.5 }, armL: { fwd: 0.6, out: -0.2, elbow: 1.6 } });
    br.forEach((g, i) => { g.rotation.z = 0.04 * Math.sin(ph * 2 + i); });
    mag.update(ph);
  };
}
