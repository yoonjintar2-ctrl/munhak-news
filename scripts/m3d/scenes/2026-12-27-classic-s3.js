// 장면3: 보련사 가는 길가. 양생(rot π-0.3, 카메라 쪽) 은그릇을 두 손에 듦, 하인(rot -π/2, 오른쪽→왼쪽 양생 봄) 그릇을 가리킴, 뒤 갓 쓴 양반 멈춰 섬. 장승·마른 풀 흔들림
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0ede4, fog: [0xece9e0, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0d6c0', line: '#d2c8b0', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2704 });
  L.jangseung(K, scene, -4.6, -1.8, 0.9); L.bare(K, scene, 6.5, -5, 1.1); const r1 = L.reeds(K, scene, -3.2, 1.6, 7); L.stone(K, scene, 4.2, 1.4, 0.4); L.pine(K, scene, -8, -7, 1.0);
  const Y = K.person(scene, { x: -1.4, z: 0.4, rot: Math.PI - 0.55, coat: 0xf0eee6, outfit: 'durumagi', hair: 'topknot', hairC: 0x1a1a1a, eyes: 'oval', brows: 'worried', mouth: 'line', seed: 27041 });
  const bw = L.silverBowl(K, scene, 0, 0, 0, 0.24); Y.hold('R', bw, { at: [0.05, -0.15, 0.12] });
  const S = K.person(scene, { x: 1.4, z: 0.0, rot: Math.PI / 2 + 0.4, coat: 0xb8a88a, outfit: 'jeogori', pants: 0x8a7a62, hair: 'kerchief', hairC: 0x2a2a2a, eyes: 'wide', brows: 'up', mouth: 'open', seed: 27042 });
  const N = K.person(scene, { x: 3.4, z: -2.0, rot: Math.PI / 2 + 0.3, coat: 0x5a6a7a, outfit: 'durumagi', hair: 'gat', beard: 'beard', hairC: 0x111111, eyes: 'narrow', brows: 'stern', mouth: 'frown', seed: 27043 });
  cam.position.set(0.6, 3.4, 8.8); cam.lookAt(0.4, 2.0, -0.8);
  return (t, ph) => { const s = Math.sin(ph); const pt = K.win(ph, 0.1, 0.7, 0.12);
    r1.update(ph);
    Y.pose({ headYaw: -0.4, headPitch: -0.05, armR: { fwd: 0.9, out: -0.15, elbow: 1.2 }, armL: { fwd: 0.9, out: -0.25, elbow: 1.2 } });
    S.pose({ lean: 0.08, headYaw: 0.1 * s, armR: { fwd: 0.4 + 0.9 * pt, out: 0.05, elbow: 0.3, point: true }, armL: { fwd: 0.3, elbow: 0.6 } });
    N.pose({ headYaw: 0.2 + 0.1 * s, headPitch: -0.05, armL: { fwd: 0.2, elbow: 0.6 }, armR: { fwd: 0.3 + 0.3 * pt, elbow: 0.9 } }); }; }
