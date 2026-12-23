// 장면3: 학생(왼쪽, rot -π/2-0.3 → 오른쪽 안쪽으로 걸어감)이 벌떡 일어나 카운터로 다가서고, 카운터 뒤 마담(rot π+0.4, 카메라·학생 쪽)은 두 손을 모아 쥐고 놀람. 마담 뒤 벽 액자. 넘어지려는 의자 흔들림, 축음기
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xeee8de, fog: [0xeae4da, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#dcd0b8', line: '#cec0a4', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2431 });
  L.counter(K, scene, 2.4, -2.4, 3.6); L.frame(K, scene, 2.4, 4.5, -5.0, 1.4, 1.8); const gr = L.gramophone(K, scene, 3.8, 1.7, -2.4, -0.5); L.plant(K, scene, 5.4, -3.6, 1.0);
  const M = K.person(scene, { x: 2.3, z: -3.5, rot: Math.PI + 0.45, coat: 0x5a6a7a, outfit: 'vest', sleeve: 0xf2efe8, skirt: 'pencil', skirtC: 0x3a4250, hair: 'bob', hairC: 0x1e1e1e, eyes: 'wide', brows: 'up', mouth: 'open', seed: 24311 });
  L.cafeTable(K, scene, -3.4, 0.4); const ch = L.chair(K, scene, -2.6, 1.6, 0.4);
  const S = K.person(scene, { x: -1.0, z: 0.4, rot: -Math.PI / 2 - 0.35, coat: 0x2a2e36, outfit: 'suit', hair: 'cap', hairC: 0x1e1e1e, eyes: 'wide', brows: 'stern', mouth: 'open', seed: 24312 });
  cam.position.set(-0.6, 4.0, 9.6); cam.lookAt(0.6, 2.3, -1.4);
  return (t, ph) => { const s = Math.sin(ph); gr.rec.rotation.y = ph * 2; ch.rotation.z = 0.05 * Math.sin(ph * 2);
    S.root.position.x = -1.0 + 0.35 * (0.5 + 0.5 * s); S.pose({ lean: 0.15, headPitch: -0.25, bob: 0.04 * Math.abs(Math.sin(ph * 2)), armR: { fwd: 1.6 + 0.3 * s, out: 0.1, elbow: 0.2 }, armL: { fwd: -0.3 * s, out: 0.1, elbow: 0.4 } });
    M.pose({ lean: -0.08, headPitch: 0.05, armL: { fwd: 1.3, out: -0.25, elbow: 1.6 }, armR: { fwd: 1.3, out: -0.25, elbow: 1.6 + 0.1 * s } }); }; }
