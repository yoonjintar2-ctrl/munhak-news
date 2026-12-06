// 12/7 「배비장전」 장면1: 제주 포구. 돛단배 앞에서 갓 쓴 정비장(오른쪽, rot +π/2 → -x 애랑 쪽)이 한 손으로 입을 가리고 다른 손을 내밀며, 저고리·층층치마 기생 애랑(가운데, rot -π/2-0.5)이 받는다. 왼쪽 앞에 배비장(rot π-0.5)이 허리 젖혀 웃는다. 깃발 펄럭·갈매기·물결. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeede6, fog: [0xeae9e2, 30, 100] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'shore', seed: 1274 });
  K.ground(scene, { color: '#dcd8cc', line: '#d0ccc0', tiles: 6, repeat: 6 });
  // 배 + 돛대 + 깃발
  const boat = new THREE.Group(); boat.position.set(1, 0, -7); scene.add(boat);
  K.box(8, 1.4, 2.4, 0x55534e, 0, 0.5, 0, boat); K.cyl(0.12, 0.15, 7, 0x2e2e2c, 0, 4.5, 0, boat, 8);
  const sail = K.box(3.4, 4, 0.05, 0xe6e4de, 1.8, 4.8, 0, boat);
  const flag = K.box(1.0, 0.5, 0.03, 0x2e2e2c, 0.5, 7.9, 0, boat);
  // 짐 궤짝·보따리·밧줄 말뚝
  K.box(1, 0.7, 0.7, 0x8a867e, -4, 0.35, -2.5, scene); K.box(0.8, 0.6, 0.6, 0x6e6a62, -3.1, 0.3, -2.9, scene); K.cyl(0.2, 0.25, 1, 0x45443f, 4.6, 0.5, -3, scene, 8);
  const seas = []; for (let i = 0; i < 14; i++) { const w = K.box(1.6, 0.02, 0.06, 0x9a968c, 0, 0.02, -10 - (i % 5) * 1.6, scene); seas.push({ w, k: i / 14 }); }
  // 정비장
  const J = K.person(scene, { x: 2.0, z: 0.0, rot: Math.PI / 2 + 0.4, coat: 0x3a3a38, outfit: 'durumagi', hair: 'gat', eyes: 'closed', brows: 'worried', mouth: 'line', beard: 'goatee', seed: 12077 });
  // 애랑
  const A = K.person(scene, { x: 0.3, z: 0.2, rot: -Math.PI / 2 - 0.5, coat: 0xd8d6ce, outfit: 'jeogori', skirt: 'tiered', skirtC: 0x55534e, hair: 'bun', eyes: 'smile', brows: 'up', mouth: 'smile', seed: 12078 });
  // 배비장(웃음)
  const B = K.person(scene, { x: -2.4, z: 1.0, rot: Math.PI - 0.5, coat: 0xeeece4, outfit: 'durumagi', hair: 'gat', eyes: 'closed', brows: 'up', mouth: 'open', beard: 'mustache', seed: 12079 });
  const gull = K.bird(scene, { cx: 0, cy: 7, cz: -12, rx: 9, rz: 3, s: 0.9 });
  cam.position.set(0.2, 3, 8.2); cam.lookAt(0.2, 1.8, -1);
  return (t, ph) => {
    const u = ph / (Math.PI * 2), give = K.win(ph, 0.2, 0.75, 0.12);
    J.pose({ headPitch: 0.2, armR: { fwd: 1.3, elbow: 2.0 }, armL: { fwd: 0.6 + 0.6 * give, elbow: 0.3 } });
    A.pose({ headYaw: 0.2, headTilt: 0.1, armL: { fwd: 0.4 + 0.6 * give, elbow: 0.5 }, armR: { fwd: 0.3, elbow: 1.0 } });
    B.pose({ lean: -0.15 - 0.08 * Math.sin(ph * 4), headPitch: -0.25, armL: { fwd: 0.6, elbow: 1.8 }, armR: { fwd: 0.5, elbow: 1.8 } });
    flag.rotation.y = 0.4 * Math.sin(ph * 3); sail.rotation.y = 0.05 * Math.sin(ph);
    seas.forEach(o => { const p = (u + o.k) % 1; o.w.position.x = -14 + p * 28; });
    gull.update(ph);
  };
}
