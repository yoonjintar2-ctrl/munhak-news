// 「맡겨진 소녀」 대표: 여름 농가 마당. 에드나(왼쪽, rot -π/2-0.5 오른쪽 소녀 쪽+카메라)가 허리를 숙여 손을 내밀고, 소녀(오른쪽, rot π/2+0.5)가 쭈뼛 서 있다. 뒤에 모자 쓴 존(rot π). 흰 농가·돌담·우유 통·산울타리
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f4f0, fog: [0xeef0ec, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d8dccb', line: '#c4c8b4', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2201 });
  L.farmhouse(K, scene, 0.5, -9, 1.0); L.wall(K, scene, -9, -3.2, -5.2, 1.2); L.hedge(K, scene, 3.5, 9, -5.4); L.churn(K, scene, -3.6, -3.6); L.churn(K, scene, -2.9, -3.9); L.flower(K, scene, 4.2, -2.6, 0.9); L.flower(K, scene, 5.0, -3.2, 0.7);
  const E = K.person(scene, { x: -1.1, z: -0.6, rot: -Math.PI / 2 - 0.5, coat: 0x7a8a9a, outfit: 'apron', skirt: 'a', skirtC: 0x5a6470, hair: 'bob', hairC: 0x4a3a30, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 22211 });
  const G = K.person(scene, { x: 1.3, z: -0.2, rot: Math.PI / 2 + 0.55, coat: 0xb8a4a8, outfit: 'sweater', skirt: 'a', skirtC: 0x8a7a80, hair: 'braid', hairC: 0x8a6a4a, eyes: 'wide', brows: 'worried', mouth: 'small', scale: 0.66, seed: 22212 });
  const J = K.person(scene, { x: 0.4, z: -3.6, rot: Math.PI - 0.1, coat: 0x6a6458, outfit: 'vest', sleeve: 0xe8e4da, hair: 'cap', hairC: 0x3a3632, eyes: 'dot', brows: 'thick', mouth: 'line', seed: 22213 });
  const lv = L.leaves(K, scene, 8, [-6, 6, -4, 2], 0x9aa880);
  cam.position.set(0.4, 3.2, 7.4); cam.lookAt(0.1, 1.9, -1.2);
  return (t, ph) => { const s = Math.sin(ph), u = ph / 6.283; if (typeof lv === 'function') lv(u, ph);
    E.pose({ lean: 0.3, headPitch: 0.2, headYaw: 0.05 * s, armL: { fwd: 0.2, out: 0.1, elbow: 0.3 }, armR: { fwd: 1.1 + 0.08 * s, out: 0.1, elbow: 0.3 } });
    G.pose({ headPitch: -0.15, headYaw: 0.15 + 0.05 * s, armL: { fwd: 0.35, out: -0.05, elbow: 1.2 }, armR: { fwd: 0.35, out: -0.05, elbow: 1.2 } });
    J.pose({ headYaw: -0.2, armL: { fwd: 0.1, out: 0.05, elbow: 0.3 }, armR: { fwd: 0.1, out: 0.05, elbow: 0.3 } }); }; }
