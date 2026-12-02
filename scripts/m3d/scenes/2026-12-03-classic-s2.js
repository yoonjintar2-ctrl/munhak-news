// 12/3 「꺼삐딴 리」 장면②(after 3): 소박한 진료실. 가운 차림 의사(rot -π/2+0.4, 오른쪽 장교 쪽)가 둥근 의자에 앉은 군복·군모 장교(rot π/2-0.3, 의사 쪽)의 뺨을 들여다보고, 장교는 왼팔을 들어 엄지를 올린다. 매달린 전등갓 흔들림·난로 주전자 김. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xe8e6e0, fog: [0xe4e2dc, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1945 });
  K.ground(scene, { color: '#cfcbc1', line: '#c5c1b7', tiles: 8, repeat: 4 });
  // 전등갓
  const lamp = new THREE.Group(); lamp.position.set(0.2, 8.2, -2.6); scene.add(lamp); K.cyl(0.02, 0.02, 1.6, 0x1e1e1e, 0, -0.8, 0, lamp, 4); const shade = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.7, 0.5, 16, 1, true), K.lam(0x45443f, { side: THREE.DoubleSide })), 40); shade.position.y = -1.8; lamp.add(shade); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), K.flat(0xffffff)); bulb.position.y = -1.95; lamp.add(bulb);
  // 난로 + 주전자 + 김
  K.cyl(0.6, 0.6, 1.8, 0x2a2a28, 4.6, 0.9, -4.6, scene, 14); K.cyl(0.12, 0.12, 5, 0x2a2a28, 4.6, 4.3, -4.9, scene, 8);
  K.cyl(0.35, 0.45, 0.5, 0x8a8782, 4.6, 2.05, -4.5, scene, 14); const sp = K.cyl(0.05, 0.08, 0.5, 0x8a8782, 5.0, 2.15, -4.5, scene, 6); sp.rotation.z = -1.0;
  const steam = []; for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })); scene.add(p); steam.push({ p, k: i / 5 }); }
  // 약병 선반·대야
  K.box(2.6, 0.12, 0.6, 0x45443f, -4.8, 3.6, -6.4, scene); for (let i = 0; i < 5; i++) K.cyl(0.13, 0.13, 0.45, i % 2 ? 0x6e6c66 : 0xf2f0ea, -5.8 + i * 0.5, 3.9, -6.4, scene, 8);
  K.cyl(0.15, 0.15, 1.6, 0x2a2a28, -3.4, 0.8, -4.4, scene, 8); K.cyl(0.6, 0.4, 0.3, 0xf2f0ea, -3.4, 1.7, -4.4, scene, 16);
  // 둥근 의자
  K.cyl(0.6, 0.6, 0.12, 0x55534e, 1.3, 1.6, -2.4, scene, 16); K.cyl(0.08, 0.08, 1.6, 0x2a2a28, 1.3, 0.8, -2.4, scene, 6);
  const O = K.person(scene, { x: 1.3, z: -2.4, rot: Math.PI / 2 - 0.3, coat: 0x6e6c66, outfit: 'coat', hair: 'cap', beard: 'mustache', eyes: 'wide', brows: 'thick', mouth: 'open', seed: 19451, scale: 1.0 });
  const D = K.person(scene, { x: -1.0, z: -2.3, rot: -Math.PI / 2 + 0.4, coat: 0xb8b4ac, outfit: 'longcoat', hair: 'short', glasses: true, eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 19452 });
  cam.position.set(0.4, 4.0, 4.8); cam.lookAt(0.2, 3.0, -2.4);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), g = K.win(ph, 0.35, 0.85, 0.1);
    O.pose({ bob: -0.75, headYaw: 0.25, headTilt: -0.15, armL: { fwd: 1.4 * g, elbow: 1.4 * g, out: -0.1 }, armR: { fwd: 0.8, elbow: 1.2 } });
    D.pose({ lean: 0.2, headPitch: 0.25, headYaw: -0.1, armR: { fwd: 1.5 - 0.2 * g, elbow: 0.6, out: -0.15 }, armL: { fwd: 0.9, elbow: 1.3 } });
    lamp.rotation.z = 0.06 * Math.sin(ph * 2); lamp.rotation.x = 0.03 * Math.cos(ph * 2);
    steam.forEach(o => { const p = (u + o.k) % 1; o.p.position.set(5.2 + p * 0.5, 2.4 + p * 1.6, -4.5); o.p.scale.setScalar(0.6 + p * 1.4); o.p.material.opacity = 0.8 * (1 - p); });
  };
}
