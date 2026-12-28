// 「우리들의 행복한 시간」 장면2(블루노트 회상): 눈 오는 겨울 골목. 형(낡은 점퍼·모자) 이 어린 동생(작게, 스웨터·베레모 = 털모자) 손을 잡고 카메라 쪽으로 걸어옴(rot π, 제자리 걸음). 전신주·낮은 담·문 닫은 가게
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xeeeeea, fog: [0xeaeae6, 26, 85] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#f0f0ec', line: '#dedfdc', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2909 });
  L.wall(K, scene, -7, -2.6, -2.4, 1.6); L.wall(K, scene, 2.6, 7, -2.6, 1.6); L.shop(K, scene, 4.8, -5.6, 4, 0, 0xd8d0c0, 0x6a6a72); L.utilPole(K, scene, -3.4, -1.2); L.utilPole(K, scene, 3.6, -7); L.footprints(K, scene, 0.0, 0.3, -0.6, -7, 10);
  const B = K.person(scene, { x: -0.5, z: 0.6, rot: Math.PI + 0.1, coat: 0x5a5a52, outfit: 'coat', hair: 'cap', hairC: 0x1a1a1a, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 29071, scale: 0.78 });
  const E2 = K.person(scene, { x: 0.55, z: 0.7, rot: Math.PI - 0.1, coat: 0x9a8a7a, outfit: 'sweater', hair: 'beret', hairC: 0x3a3a3a, eyes: 'closed', brows: 'flat', mouth: 'small', scarf: 0xe8e4da, seed: 29072, scale: 0.58 });
  const sn = L.snowfall(K, scene, 110, [-7, 7, -6, 5]);
  cam.position.set(0.2, 2.6, 6.6); cam.lookAt(0.0, 1.5, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; sn(u, 1.0); const w = Math.sin(ph * 2);
    B.pose({ bob: 0.03 * Math.abs(w), headPitch: 0.15, headYaw: -0.3, armL: { fwd: 0.35, out: 0.25, elbow: 0.2 }, armR: { fwd: 0.25 * w, elbow: 0.4 } });
    E2.pose({ bob: 0.03 * Math.abs(w), headPitch: -0.1, headYaw: 0.2, armR: { fwd: 0.5, out: 0.3, elbow: 0.1 }, armL: { fwd: -0.2 * w, elbow: 0.3 } }); }; }
