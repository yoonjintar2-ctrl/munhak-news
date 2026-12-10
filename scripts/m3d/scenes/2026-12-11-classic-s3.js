// 12/11 「주생전」 장면3: 어두운 방, 병상에 누운 여인(누움, 머리 -x)이 곁에 무릎 꿇은 선비(rot +π/2+0.3 → 왼쪽, 여인 쪽)의 손을 잡는다. 촛불 흔들림·커튼(휘장) 흔들림·창밖 버들가지. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xdcdad2, fog: [0xd8d6ce, 20, 70] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1443 });
  K.ground(scene, { color: '#d4d0c4', line: '#c8c4b8', tiles: 6, repeat: 6 });
  K.box(10, 4.5, 0.3, 0xcfccc4, 0, 2.25, -3, scene);
  K.box(1.6, 1.4, 0.06, 0xeeece6, 2.8, 2.4, -2.84, scene); for (let i = 0; i < 3; i++) K.box(0.03, 1.4, 0.08, 0x6e6a62, 2.3 + i * 0.5, 2.4, -2.8, scene);
  const wb = []; for (let k = 0; k < 5; k++) { const s = new THREE.Group(); s.position.set(2.2 + k * 0.3, 3.1, -2.95); scene.add(s); K.box(0.03, 1.0, 0.03, 0x45443f, 0, -0.5, 0, s); wb.push(s); }
  // 침상·휘장(여인은 이불을 덮고 앉아 기댐 — 이불 위로 상반신만)
  K.box(3.4, 0.6, 1.8, 0x55534e, -0.8, 0.3, -1.4, scene); K.box(3.2, 0.12, 1.6, 0xeeece6, -0.8, 0.66, -1.4, scene); K.box(3.4, 1.6, 0.15, 0x45443f, -0.8, 1.1, -2.3, scene);
  [[-2.5, -2.3], [0.9, -2.3]].forEach(([x, z]) => K.box(0.1, 3, 0.1, 0x45443f, x, 1.5, z, scene)); K.box(3.5, 0.12, 0.12, 0x45443f, -0.8, 3.0, -2.3, scene);
  const cur = []; for (let i = 0; i < 4; i++) { const c = K.box(0.4, 2.2, 0.03, 0xc8c6be, -2.3 + i * 0.12, 1.9, -2.2 + i * 0.05, scene); cur.push(c); }
  const W = K.person(scene, { x: -0.9, z: -1.6, rot: Math.PI, coat: 0xd8d6ce, outfit: 'jeogori', skirt: 'long', skirtC: 0xbcb9b1, hair: 'long', eyes: 'closed', brows: 'worried', mouth: 'small', seed: 14431, scale: 0.9 });
  const quilt = K.box(2.6, 0.5, 1.2, 0x8a867e, -0.8, 0.95, -1.05, scene); K.box(2.6, 0.06, 1.22, 0x6e6a62, -0.8, 1.2, -1.05, scene);
  const M = K.person(scene, { x: 1.5, z: -0.6, rot: Math.PI / 2 + 0.45, coat: 0x45443f, outfit: 'durumagi', pants: 0x2e2e2c, hair: 'topknot', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 14432 });
  // 촛대
  K.cyl(0.25, 0.25, 0.6, 0x6e6a62, -3.0, 0.3, -0.6, scene, 10); K.cyl(0.05, 0.07, 0.3, 0xeeece6, -3.0, 0.75, -0.6, scene, 8); const flame = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.16, 8), K.flat(0xfbfaf6)), 60); flame.position.set(-3.0, 0.98, -0.6); scene.add(flame);
  cam.position.set(0.2, 2.5, 5.8); cam.lookAt(-0.1, 1.4, -1.2);
  return (t, ph) => {
    M.pose({ bob: -0.5, lean: 0.2, headPitch: 0.2, armR: { fwd: 1.2 + 0.08 * Math.sin(ph), out: 0.1, elbow: 0.3 }, armL: { fwd: 1.0, out: 0.2, elbow: 0.6 } });
    W.pose({ bob: -0.35, headTilt: -0.25, headYaw: -0.3 + 0.06 * Math.sin(ph), armR: { fwd: 1.0 + 0.12 * Math.sin(ph), out: -0.3, elbow: 0.3 }, armL: { fwd: 0.4, elbow: 1.2 } });
    flame.scale.set(1 + 0.15 * Math.sin(ph * 6), 1 + 0.25 * Math.sin(ph * 4), 1);
    cur.forEach((c, i) => { c.rotation.y = 0.08 * Math.sin(ph + i); }); wb.forEach((s, i) => { s.rotation.z = 0.12 * Math.sin(ph + i * 0.6); });
  };
}
