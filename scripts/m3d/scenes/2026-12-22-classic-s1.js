// 장면1: 크리스마스이브 저녁 셋방. 델라(rot 0, 탁자 쪽 -z 를 봄, 카메라는 비스듬히)가 탁자에 앉아 동전을 손가락으로 센다. 뒤로 소파·창·작은 등잔
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xe8e6e0, fog: [0xe4e2dc, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d4cbbb', line: '#c0b49f', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2211 });
  L.table(K, scene, 0, 0.2, 2.6, 1.4); const cs = L.coins(K, scene, 0.2, 1.56, 0.3, 14); L.oilLamp(K, scene, -0.9, 1.56, 0.0); L.chair(K, scene, 0, -1.6, 0);
  L.sofa(K, scene, -5.0, -4.6, 3.4, 0.3); L.firTree(K, scene, 4.6, 0, -5.0, 1.2); L.curtain(K, scene, 6, 5, -6.5, 3.6, 3, 1); L.mirror(K, scene, -1.5, 3.8, -6.7, 1.0, 1.6);
  const D = K.person(scene, { x: 0, z: -1.2, rot: Math.PI, coat: 0x9aa48a, outfit: 'sweater', skirt: 'pleat', skirtC: 0x6a6a74, hair: 'bun', hairC: 0x6a4630, eyes: 'narrow', brows: 'worried', mouth: 'frown', seed: 22111 });
  D.root.position.y = -0.55;
  cam.position.set(2.6, 3.8, 5.6); cam.lookAt(0, 2.0, -0.8);
  return (t, ph) => { const s = Math.sin(ph); cs.children.forEach((c, i) => c.position.y = 0.015 + ((i % 3) * 0.026) + (i === Math.floor((ph / 6.283) * 14) % 14 ? 0.05 : 0));
    D.pose({ headYaw: 0.05 * s, headPitch: 0.4, lean: 0.12, armR: { fwd: 0.45, out: 0.05, elbow: 0.9 + 0.15 * Math.sin(ph * 3), point: true }, armL: { fwd: 0.4, out: 0.15, elbow: 1.2 } }); }; }
