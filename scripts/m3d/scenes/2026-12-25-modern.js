// 「남아 있는 나날」 대표: 영국 시골길, 연미복 집사(rot π+0.5, 카메라 쪽 비스듬히 먼 들판을 봄)가 차 옆에 섬. 차는 정차(앞 = +x). 양 고개 움직임, 구름 대신 새, 풀 흔들림
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0f2ee, fog: [0xeceeea, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.05); K.ground(scene, { color: '#d8dcc8', line: '#c8ceb4', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2505 });
  K.box(30, 0.02, 3.2, 0xd0c8b4, 0, 0.02, 1.4, scene); L.sedan(K, scene, 1.6, 1.4, 0, 0x3a4048);
  const sh = [L.sheep(K, scene, -5.5, -2.5, 0.4), L.sheep(K, scene, -3.0, -4.0, -0.3), L.sheep(K, scene, 4.8, -3.2, 2.6)]; L.bare(K, scene, 7.5, -4.0, 1.1); const r = L.reeds(K, scene, -6.5, 0, 8, 0x9aa07a);
  const B = K.person(scene, { x: -1.8, z: 2.2, rot: Math.PI + 0.55, coat: 0x1e1e22, outfit: 'suit', hair: 'short', hairC: 0x3a3a3a, eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 25051 });
  const b1 = K.bird(scene, { cx: -1, cy: 7.5, cz: -12, rx: 6, rz: 2, s: 0.8 });
  cam.position.set(-0.6, 3.2, 9.6); cam.lookAt(0.2, 1.9, -0.8);
  return (t, ph) => { const s = Math.sin(ph); b1.update(ph); r.update(ph); sh.forEach((q, i) => q.h.rotation.z = -0.3 + 0.25 * Math.sin(ph + i * 2));
    B.pose({ headYaw: 0.35 * s, headPitch: -0.05, armL: { fwd: 0.05, out: 0.05, elbow: 0.2 }, armR: { fwd: 0.35, out: 0.05, elbow: 1.2 } }); }; }
