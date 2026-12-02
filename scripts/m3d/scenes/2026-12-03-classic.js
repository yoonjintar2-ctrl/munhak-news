// 12/3 1분 고전 「꺼삐딴 리」 대표: 1950년대 서울 개인 병원 진료실. 가운 차림 중년 의사(안경·콧수염, rot -0.5 창 쪽으로 반쯤)가 오른손에 회중시계를 들어 들여다보며 흐뭇해한다. 벽시계 추 흔들림·창밖 전깃줄 참새 까딱임·수도꼭지 물방울. 약장·진찰대·세면대. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'room', seed: 1203 });
  K.ground(scene, { color: '#d4d0c6', line: '#cac6bc', tiles: 8, repeat: 4 });
  // 창밖 전깃줄 + 참새(창 x≈6)
  K.line([[3.6, 5.8, -6.6], [8.4, 5.4, -6.6]], scene);
  const birds = []; [4.6, 5.6, 7.2].forEach((x, i) => { const g = new THREE.Group(); g.position.set(x, 5.8 - (x - 3.6) * 0.08 + 0.18, -6.6); scene.add(g); const b = K.inked(new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), K.lam(0x45443f)), 40); b.scale.set(1.3, 1, 1); g.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), K.lam(0x45443f)); h.position.set(0.17, 0.12, 0); g.add(h); birds.push(g); });
  // 약장(유리문 + 병)
  K.box(2.4, 3.6, 0.8, 0x8a8782, -6.5, 1.8, -6.2, scene); K.box(2.1, 0.08, 0.6, 0x45443f, -6.5, 2.4, -6.0, scene); K.box(2.1, 0.08, 0.6, 0x45443f, -6.5, 3.2, -6.0, scene);
  for (let i = 0; i < 5; i++) { K.cyl(0.12, 0.12, 0.4, 0xf2f0ea, -7.3 + i * 0.4, 2.65, -6.0, scene, 8); K.cyl(0.1, 0.1, 0.35, 0x6e6c66, -7.3 + i * 0.4, 3.42, -6.0, scene, 8); }
  // 진찰대
  K.box(3.6, 0.3, 1.4, 0xf2f0ea, -3.2, 1.6, -4.6, scene); [[-4.8, -5.1], [-1.6, -5.1], [-4.8, -4.1], [-1.6, -4.1]].forEach(([x, z]) => K.cyl(0.06, 0.06, 1.5, 0x2a2a28, x, 0.75, z, scene, 6)); K.box(0.8, 0.25, 1.2, 0xfbfaf6, -4.6, 1.85, -4.6, scene);
  // 벽시계 + 추
  K.box(1.0, 2.6, 0.4, 0x45443f, 1.6, 4.6, -6.6, scene); K.cyl(0.38, 0.38, 0.05, 0xfbfaf6, 1.6, 5.4, -6.38, scene, 20).rotation.x = Math.PI / 2;
  const pend = new THREE.Group(); pend.position.set(1.6, 4.9, -6.35); scene.add(pend); K.cyl(0.02, 0.02, 1.0, 0x1e1e1e, 0, -0.5, 0, pend, 4); K.cyl(0.16, 0.16, 0.05, 0xd8d6d0, 0, -1.05, 0, pend, 14).rotation.x = Math.PI / 2;
  // 세면대 + 물방울
  K.box(1.4, 0.5, 0.8, 0xf2f0ea, 3.6, 2.6, -6.2, scene); K.cyl(0.05, 0.05, 0.5, 0x2a2a28, 3.6, 3.1, -6.4, scene, 6); const drop = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 5), K.flat(0x45443f)); scene.add(drop);
  // 책상·청진기
  K.box(2.6, 0.15, 1.3, 0x55534e, 4.6, 2.2, -3.6, scene); K.box(2.4, 2.1, 1.1, 0x6e6c66, 4.6, 1.05, -3.6, scene); K.box(0.9, 0.06, 0.6, 0xfbfaf6, 4.2, 2.31, -3.5, scene);
  const D = K.person(scene, { x: 1.0, z: -2.4, rot: Math.PI - 0.55, coat: 0xbab6ae, outfit: 'longcoat', hair: 'short', hairC: 0x2a2a28, glasses: true, beard: 'mustache', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 12033 });
  const watch = new THREE.Group(); const wc = K.cyl(0.17, 0.17, 0.06, 0xd8d6d0, 0, 0, 0, watch, 18); wc.rotation.x = Math.PI / 2; const lid = K.cyl(0.17, 0.17, 0.03, 0xbab6ae, 0, 0.17, 0.05, watch, 18); lid.rotation.x = Math.PI / 2 - 1.2;
  D.hold('R', watch, { at: [0, -0.2, -0.05], rot: [0.4, 0, 0] });
  cam.position.set(-0.6, 4.1, 4.4); cam.lookAt(0.9, 3.4, -2.6);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), s = Math.sin(ph * 2), g = K.win(ph, 0.15, 0.85, 0.12);
    D.pose({ headPitch: 0.3 + 0.05 * s, headYaw: 0.1, headTilt: 0.06 * s, armR: { fwd: 1.2 + 0.25 * g, elbow: 1.5, out: -0.15 }, armL: { fwd: 0.1, elbow: 0.3, out: 0.05 } });
    pend.rotation.z = 0.35 * Math.sin(ph * 2);
    birds.forEach((b, i) => { b.rotation.z = 0.25 * K.win(ph, 0.1 + i * 0.25, 0.25 + i * 0.25, 0.05); });
    const p = (u * 3) % 1; drop.position.set(3.6, 2.82 - p * 0.3, -6.3); drop.visible = p < 0.9;
  };
}
