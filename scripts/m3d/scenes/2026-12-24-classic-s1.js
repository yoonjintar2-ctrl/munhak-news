// 장면1: 구석 탁자의 학생(rot π-0.5, 카메라 쪽 비스듬히)이 커피잔 앞에서 한곳을 바라봄. 오른쪽 탁자 위 축음기 레코드가 돌고 음표 대신 먼지가 떠다님. 창가 화분, 모자걸이
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2eee6, fog: [0xeeeae2, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#ddd4c0', line: '#cfc4aa', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2411 });
  L.paperWin(K, scene, -1.0, 3.8, -4.8, 2.6, 2.0); const pl = L.plant(K, scene, -3.4, -3.8, 1.0); const hs = L.hatStand(K, scene, -4.6, -1.6);
  L.cafeTable(K, scene, -0.4, 0.4, 0.8); const c1 = L.cup(K, scene, -0.2, 1.54, 0.7);
  const S = K.person(scene, { x: -0.6, z: -0.8, rot: Math.PI - 0.5, coat: 0x2a2e36, outfit: 'suit', hair: 'cap', hairC: 0x1e1e1e, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 24111 }); S.root.position.y = -0.55;
  L.chair(K, scene, -0.6, -1.4, Math.PI - 0.5);
  L.cafeTable(K, scene, 3.0, -0.6, 0.7); const gr = L.gramophone(K, scene, 3.0, 1.54, -0.6, -0.6);

  cam.position.set(0.8, 3.4, 7.6); cam.lookAt(0.6, 2.0, -0.8);
  return (t, ph) => { const s = Math.sin(ph); gr.rec.rotation.y = ph * 2; pl.lv.forEach((l, i) => l.rotation.z = 0.06 * Math.sin(ph + i)); hs.hat.rotation.y = 0.12 * s;
    S.pose({ headYaw: -0.35 + 0.05 * s, headPitch: -0.04, armL: { fwd: 0.6, out: 0.05, elbow: 0.9 }, armR: { fwd: 0.7 + 0.2 * Math.max(0, Math.sin(ph)), out: 0.05, elbow: 1.1 } }); }; }
