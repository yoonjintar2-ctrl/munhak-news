// 장면3: 촛불 켠 행궁 방. 최명길(오른쪽, rot π/2+0.4)이 허리 숙여 바닥의 찢긴 종이를 주워 모으고, 김상헌(왼쪽, rot 0.6)은 등을 돌린 채 서 있다. 서안·벼루·병풍
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xe4e0d6, fog: [0xe0dcd2, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.92); K.ground(scene, { color: '#dcd2bc', line: '#ccc0a6', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2371 });
  L.folding(K, scene, -2.4, 0, -5.6, 6, 0.9, 3.0); L.desk(K, scene, 2.6, -3.2, 2.2); L.candle(K, scene, 3.2, 0.8, -3.2); L.candle(K, scene, -4.6, 0, -2.2); L.paperWin(K, scene, 5.6, 3.6, -6.6, 1.8, 1.6);
  const bt = L.bits(K, scene, 0.3, 0.01, 0.1, 8);
  const C = K.person(scene, { x: 1.8, z: 0.3, rot: Math.PI / 2 + 0.25, coat: 0x4a5a6a, outfit: 'durumagi', hair: 'gat', hairC: 0x1e1e1e, eyes: 'closed', brows: 'worried', mouth: 'line', beard: 'goatee', seed: 23711 });
  const G = K.person(scene, { x: -2.0, z: -1.4, rot: 0.6, coat: 0x6a3a3a, outfit: 'durumagi', hair: 'gat', hairC: 0x1e1e1e, eyes: 'closed', brows: 'stern', mouth: 'frown', beard: 'beard', seed: 23712 });
  const pc = L.paper(K, 0.4, 0.3); C.hold('L', pc, { at: [0, -0.1, 0.1] });
  cam.position.set(0.6, 3.6, 7.4); cam.lookAt(0.2, 1.4, -1.0);
  return (t, ph) => { const s = Math.sin(ph); bt.forEach((b, i) => b.rotation.y = i * 0.9 + 0.05 * Math.sin(ph + i));
    C.pose({ lean: -0.4 - 0.05 * s, headPitch: 0.4, armR: { fwd: 1.3 + 0.25 * s, out: 0.1, elbow: 0.2 }, armL: { fwd: 1.0, out: 0.0, elbow: 1.0 } });
    G.pose({ headPitch: -0.1, headYaw: 0.15 * Math.sin(ph * 0.5 + 1), armL: { fwd: -0.3, out: 0.1, elbow: 0.6 }, armR: { fwd: -0.3, out: 0.1, elbow: 0.6 } }); }; }
