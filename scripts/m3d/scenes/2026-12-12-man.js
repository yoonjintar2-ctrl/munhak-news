// 12/12 오늘의 사나이 찰스 브론슨(3D 삽화, 실제 인물 아님·얼굴 세부 없음): 흙먼지 이는 서부 마을 거리. 챙 넓은 모자·긴 외투의 단단한 사내가 정면(rot π)으로 서 있다. 뒤로 나무 가게들·물통·말뚝 울타리·풍차, 굴러가는 회전초·펄럭이는 간판·먼지. 세로 720×860
export const secs = 3;
export const opts = { bg: 0xf0ede4, fog: [0xece9e0, 25, 90], fov: 40, w: 720, h: 860 };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.ground(scene, { color: '#e2dccd', line: '#d8d2c3', tiles: 4, repeat: 4 });
  // 양쪽 나무 가게(가짜 앞벽)
  [[-4.4, -4, 3.6, 0xbcb9b1], [-4.6, -8, 4.4, 0xd2cfc6], [4.4, -4.5, 4.0, 0xc8c5bd], [4.6, -9, 3.4, 0xbcb9b1]].forEach(([x, z, h, c], i) => { K.box(3.2, h, 3, c, x, h / 2, z, scene); K.box(3.4, 0.2, 1.2, 0x6e6a62, x - Math.sign(x) * 0.1, h * 0.62, z + 2, scene); for (let k = 0; k < 2; k++) K.box(0.8, 1.0, 0.05, 0x55534e, x - 0.7 + k * 1.4, h * 0.38, z + 1.52, scene); K.cyl(0.07, 0.07, h * 0.62, 0x45443f, x + (x < 0 ? 1.4 : -1.4), h * 0.31, z + 2.5, scene, 6); });
  const sign = new THREE.Group(); sign.position.set(3.0, 2.6, -1.6); scene.add(sign); K.box(0.02, 0.4, 0.02, 0x2e2e2c, 0, -0.2, 0, sign); K.box(1.0, 0.45, 0.06, 0x8a867e, 0, -0.62, 0, sign);
  K.box(1.4, 0.5, 0.6, 0x55534e, -2.4, 0.25, -0.6, scene); K.box(1.8, 0.08, 0.08, 0x45443f, 2.4, 0.9, 0.4, scene); [1.6, 3.2].forEach(x => K.cyl(0.06, 0.06, 1.0, 0x45443f, x, 0.5, 0.4, scene, 6));
  const mill = new THREE.Group(); mill.position.set(0.8, 5.4, -16); scene.add(mill); K.cyl(0.12, 0.25, 5.4, 0x55534e, 0, -2.7, 0, mill, 4); const blades = new THREE.Group(); blades.position.z = 0.3; mill.add(blades); for (let k = 0; k < 6; k++) { const b = K.box(0.15, 1.2, 0.03, 0x45443f, 0, 0.6, 0, blades); b.rotation.z = 0; const g = new THREE.Group(); g.rotation.z = k * Math.PI / 3; blades.add(g); g.add(b); }
  const weed = K.inked(new THREE.Mesh(new THREE.IcosahedronGeometry(0.4, 0), K.lam(0x8a867e)), 40); scene.add(weed);
  const dust = []; for (let i = 0; i < 10; i++) { const d = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.06, 5, 4), K.lam(0xbcb9b1)), 10); scene.add(d); dust.push([d, i / 10]); }
  const M = K.person(scene, { x: 0, z: 0.6, rot: Math.PI, coat: 0x55534e, outfit: 'longcoat', pants: 0x2e2e2c, hair: 'fedora', beard: 'mustache', eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 12291, scale: 1.12 });
  cam.position.set(0, 2.8, 13.5); cam.lookAt(0, 2.2, 0);
  return (t, ph) => {
    M.pose({ headYaw: 0.08 * Math.sin(ph), armL: { fwd: 0.15, out: 0.25, elbow: 0.5 }, armR: { fwd: 0.15, out: 0.25, elbow: 0.5 }, bob: 0.02 * Math.sin(ph * 2) });
    const f = (t / 3) % 1; weed.position.set(-5 + 10 * f, 0.4 + 0.25 * Math.abs(Math.sin(ph * 4)), 3.2); weed.rotation.z = -ph * 2;
    dust.forEach(([d, o]) => { const g = (f + o) % 1; d.position.set(-4 + 8 * g, 0.2 + 0.6 * g * (1 - g) * 4 * 0.3, 2.4 + o); });
    sign.rotation.x = 0.15 * Math.sin(ph); blades.rotation.z = ph;
  };
}
