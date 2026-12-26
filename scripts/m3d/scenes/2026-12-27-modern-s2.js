// 장면2: 흉년의 작은 방, 밤. 침상에 누운 세 아이(머리 -x), 아버지 허삼관(오른쪽 rot π/2+0.4, 왼쪽 아이들 봄) 두 손으로 고기 써는 시늉. 등잔·빈 그릇
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xeee8dc, fog: [0xeae4d8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d8ccb2', line: '#cabea4', tiles: 5, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2713 });
  L.bed(K, scene, -1.6, -1.4, 5.0); const lamp = L.oilLamp(K, scene, 3.6, 0, -2.8); L.bowl(K, scene, 2.6, 1.0, -2.2, 0.25); L.table(K, scene, 3.2, -2.4, 1.6, 1.0); L.jar(K, scene, -5.0, -3.4, 0.8);
  const kids = [0, 1, 2].map(i => L.lying(K, scene, -1.0 + i * 0.0, 1.45, -2.2 + i * 0.85, 1.25 - i * 0.05, { coat: [0x8a8070, 0x6a7480, 0x9a8a7a][i], outfit: 'sweater', hair: 'short', hairC: 0x1a1a1a, eyes: 'wide', brows: 'up', mouth: 'small', scale: 0.62 - i * 0.05, seed: 27131 + i }));
  const H = K.person(scene, { x: 2.0, z: 0.4, rot: Math.PI / 2 + 0.45, coat: 0x5a6068, outfit: 'vest', sleeve: 0xe0dcd2, hair: 'short', hairC: 0x1a1a1a, eyes: 'smile', brows: 'up', mouth: 'open', seed: 27134 });
  cam.position.set(0.8, 3.6, 7.6); cam.lookAt(-0.2, 1.7, -1.2);
  return (t, ph) => { const s = Math.sin(ph); lamp(ph); const c = Math.sin(ph * 4);
    H.pose({ lean: 0.1, headYaw: 0.15 * s, armL: { fwd: 1.0, out: -0.2, elbow: 1.3 }, armR: { fwd: 1.1 + 0.25 * c, out: -0.1, elbow: 1.0 + 0.4 * c } });
    kids.forEach((k, i) => { if (k && k.pose) k.pose({ headPitch: 0.25 + 0.12 * Math.sin(ph + i), headYaw: -0.3 }); }); }; }
