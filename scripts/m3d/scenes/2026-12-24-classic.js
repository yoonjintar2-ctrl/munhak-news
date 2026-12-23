// 「아네모네의 마담」 대표: 1930년대 다방. 카운터 뒤 마담 영숙(rot π, 카메라 쪽), 뒤 벽 액자. 왼쪽 앞 구석 탁자의 학생(rot -π/2+0.3, 오른쪽 안쪽 카운터를 봄). 축음기 레코드 돌고, 화분 잎·모자 흔들림
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0ece4, fog: [0xece8e0, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#ddd2bc', line: '#cfc2a8', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2401 });
  L.counter(K, scene, 2.2, -2.6, 4.2); L.frame(K, scene, 2.2, 4.4, -5.2, 1.3, 1.7); const gr = L.gramophone(K, scene, 3.8, 1.7, -2.6, -0.4); L.cup(K, scene, 1.4, 1.7, -2.4);
  const M = K.person(scene, { x: 2.2, z: -3.8, rot: Math.PI, coat: 0x5a6a7a, outfit: 'vest', sleeve: 0xf2efe8, skirt: 'pencil', skirtC: 0x3a4250, hair: 'bob', hairC: 0x1e1e1e, eyes: 'oval', brows: 'up', mouth: 'small', seed: 24011 });
  L.cafeTable(K, scene, -2.6, 0.6); L.cup(K, scene, -2.4, 1.54, 0.5);
  const S = K.person(scene, { x: -3.6, z: 0.9, rot: -Math.PI / 2 + 0.3, coat: 0x2a2e36, outfit: 'suit', hair: 'cap', hairC: 0x1e1e1e, eyes: 'wide', brows: 'thick', mouth: 'line', seed: 24012 });
  const pl = L.plant(K, scene, -5.4, -3.0, 1.1); const hs = L.hatStand(K, scene, 5.6, -1.0); L.paperWin(K, scene, -2.6, 3.8, -5.4, 2.2, 1.8);
  cam.position.set(-1.0, 3.8, 8.6); cam.lookAt(0.2, 2.3, -1.6);
  return (t, ph) => { const s = Math.sin(ph); gr.rec.rotation.y = ph * 2; pl.lv.forEach((l, i) => l.rotation.z = 0.06 * Math.sin(ph + i)); hs.hat.rotation.y = 0.1 * s;
    M.pose({ headYaw: 0.25 * Math.sin(ph) , headPitch: 0.08, armL: { fwd: 0.7, out: 0.05, elbow: 1.0 }, armR: { fwd: 0.9 + 0.2 * s, out: 0.05, elbow: 1.3 } });
    S.pose({ headYaw: 0.05 * s, headPitch: -0.05, lean: 0.1, armL: { fwd: 0.2, out: 0.1, elbow: 0.4 }, armR: { fwd: 0.7 + 0.12 * Math.sin(ph * 2), out: 0.05, elbow: 0.6 } }); }; }
