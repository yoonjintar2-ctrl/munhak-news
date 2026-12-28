// 「우리들의 행복한 시간」 대표: 구치소 면회실. 탁자 사이로 유정(긴 외투·연필치마·긴 머리, 왼쪽, rot π+0.95 → 오른쪽 윤수 쪽)과 윤수(밝은 회색 수의·짧은 머리, 오른쪽, rot π-0.95 → 왼쪽)가 마주 섬, 고모 수녀(진한 옷·머릿수건 흰 테, 왼쪽 뒤). 철창 창·벽시계 초침·의자
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d8d6d0', line: '#c8c6c0', tiles: 6, repeat: 6 });
  K.box(30, 12, 0.2, 0xe4e2dc, 0, 6, -4.4, scene); K.box(30, 1.2, 0.22, 0xc8c6c0, 0, 0.6, -4.3, scene); L.barsWin(K, scene, -2.6, 4.0, -4.25, 2.0, 1.4); const C = L.wallClock(K, scene, 2.4, 4.4, -4.25);
  L.table(K, scene, 0.3, 0.2, 2.0, 1.2); L.chair(K, scene, 4.4, -2.6, 0.3); L.chair(K, scene, -4.6, -2.8, -0.4); L.cup(K, scene, 0.6, 1.56, 0.1);
  const Y = K.person(scene, { x: -1.4, z: 0.4, rot: Math.PI + 0.95, coat: 0x7a6a62, outfit: 'longcoat', skirt: 'pencil', skirtC: 0x2e2e32, hair: 'long', hairC: 0x161616, eyes: 'oval', brows: 'flat', mouth: 'line', seed: 29051, scale: 0.95 });
  const J = K.person(scene, { x: 2.0, z: 0.1, rot: Math.PI - 0.95, coat: 0xb4b6b8, pants: 0xa4a6a8, outfit: 'vest', sleeve: 0xb4b6b8, hair: 'short', hairC: 0x111111, eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 29052 });
  const N = K.person(scene, { x: -3.5, z: -0.4, rot: Math.PI + 0.6, coat: 0x2a2a2e, outfit: 'longcoat', skirt: 'long', skirtC: 0x2a2a2e, hair: 'kerchief', hairC: 0x2a2a2e, scarf: 0xf4f2ee, eyes: 'smile', brows: 'flat', mouth: 'small', seed: 29053, scale: 0.9 });
  cam.position.set(0.2, 3.6, 8.6); cam.lookAt(0.2, 2.1, -0.8);
  return (t, ph) => { const s = Math.sin(ph); C.hand.rotation.z = -ph;
    Y.pose({ headPitch: 0.12, headYaw: 0.1 * s, armL: { fwd: 0.5, elbow: 1.2 }, armR: { fwd: 0.5 + 0.2 * K.win(ph, 0.4, 0.8, 0.1), elbow: 1.0 } });
    J.pose({ headPitch: 0.3 - 0.2 * K.win(ph, 0.3, 0.75, 0.12), armL: { fwd: 0.4, elbow: 1.4 }, armR: { fwd: 0.4, elbow: 1.4 } });
    N.pose({ headYaw: 0.3, armL: { fwd: 0.6, elbow: 1.5 }, armR: { fwd: 0.6, elbow: 1.5 } }); }; }
