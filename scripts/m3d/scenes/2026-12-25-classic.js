// 「조신의 꿈」 대표: 신라 절 마당. 빗자루 든 스님 조신(rot π-0.6, 오른쪽 안쪽 아가씨를 돌아봄), 석등 너머 아가씨와 시녀(rot +π/2, 왼쪽으로 걸어감). 소나무·풍경 흔들림, 새
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2efe6, fog: [0xeeebe2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2d8c2', line: '#d4c8ae', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2501 });
  L.temple(K, scene, -1, -9, 0.9); L.stoneLantern(K, scene, 1.4, -2.2, 0.9); const p1 = L.pine(K, scene, -7, -4, 1.3); const p2 = L.pine(K, scene, 7.5, -5, 1.1); L.jar(K, scene, -5.2, -1.2, 0.8);
  const M = K.person(scene, { x: -2.4, z: 1.0, rot: Math.PI + 0.75, coat: 0x8a8c88, outfit: 'durumagi', hair: 'bald', eyes: 'wide', brows: 'up', mouth: 'small', seed: 25011 });
  const br = L.broom(K); br.position.set(-4.0, 1.45, 0.4); br.rotation.z = -0.25; scene.add(br);
  const A = K.person(scene, { x: 3.4, z: -2.6, rot: Math.PI / 2 + 0.4, coat: 0xf0e6d8, outfit: 'jeogori', skirt: 'chima', skirtC: 0xa84a44, hair: 'bun', hairC: 0x1a1a1a, eyes: 'closed', brows: 'flat', mouth: 'smile', seed: 25012 });
  const S = K.person(scene, { x: 5.0, z: -2.2, rot: Math.PI / 2 + 0.3, coat: 0xd8d2c0, outfit: 'jeogori', skirt: 'chima', skirtC: 0x5a6a7a, hair: 'braid', hairC: 0x222222, eyes: 'dot', brows: 'flat', mouth: 'line', scale: 0.9, seed: 25013 });
  const b1 = K.bird(scene, { cx: 1, cy: 8, cz: -12, rx: 6, rz: 2, s: 0.8 });
  cam.position.set(0.2, 3.6, 9.2); cam.lookAt(0.4, 2.2, -1.2);
  return (t, ph) => { const s = Math.sin(ph); b1.update(ph); p1 && 0;
    M.pose({ headYaw: 0.15 * s, headPitch: -0.05, armR: { fwd: 0.15, out: 0.05, elbow: 0.3 }, armL: { fwd: 0.3 + 0.5 * Math.max(0, s), out: 0.05, elbow: 0.4 } });
    A.pose({ headYaw: -0.35 * Math.max(0, s), headPitch: 0.1, bob: 0.03 * Math.abs(Math.sin(ph * 2)), armL: { fwd: 0.3, out: 0.05, elbow: 1.3 }, armR: { fwd: 0.2 * Math.sin(ph * 2), out: 0.05, elbow: 0.4 } });
    S.pose({ headPitch: 0.15, bob: 0.03 * Math.abs(Math.cos(ph * 2)), armL: { fwd: -0.2 * Math.sin(ph * 2), elbow: 0.3 }, armR: { fwd: 0.2 * Math.sin(ph * 2), elbow: 0.3 } }); }; }
