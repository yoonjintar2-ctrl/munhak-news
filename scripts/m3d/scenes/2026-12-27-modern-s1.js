// 장면1: 아침 꽈배기 가게. 허옥란(솥 뒤 rot π, 카메라 쪽) 긴 젓가락으로 꽈배기 건짐, 허삼관(오른쪽에서 걸어옴 rot π/2+0.5, 왼쪽 봄) 손 흔듦. 기름 김·꽈배기 흔들림
import * as L from './2026-12-27-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2efe6, fog: [0xeeebe2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2dac6', line: '#d4ccb6', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2712 });
  L.shop(K, scene, -0.6, -4.2, 6, 0, 0xe0d8c8, 0x7a6a5a); L.wok(K, scene, -0.8, 0, -1.4, 0.85); L.basket(K, scene, 1.0, 1.3, -1.2, 0.5); const tw = []; for (let i = 0; i < 5; i++) tw.push(L.twist(K, scene, 0.8 + (i % 3) * 0.25, 1.75 + Math.floor(i / 3) * 0.12, -1.3 + (i % 2) * 0.2, i * 0.6));
  const sm = L.steam(K, scene, -0.8, 1.7, -1.4, 0.12, 6); L.utilPole(K, scene, 5.8, -3.0); L.stool(K, scene, 2.6, 0.2);
  const Y = K.person(scene, { x: -0.8, z: -2.7, rot: Math.PI, coat: 0xe6e0d2, outfit: 'apron', skirt: 'a', skirtC: 0x4a5a6a, hair: 'ponytail', hairC: 0x161616, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 27121 });
  const H = K.person(scene, { x: 3.4, z: 0.6, rot: Math.PI / 2 + 0.55, coat: 0x6a7480, outfit: 'vest', sleeve: 0xe8e4da, hair: 'short', hairC: 0x1a1a1a, eyes: 'wide', brows: 'up', mouth: 'smile', seed: 27122 });
  const ch = new THREE.Group(); K.cyl(0.025, 0.025, 1.0, 0x8a6a48, 0, 0, 0, ch, 5); Y.hold('R', ch, { at: [0, -0.3, 0.1] });
  const ft = L.twist(K, scene, 0, 0, 0); ch.add(ft); ft.position.set(0, -0.5, 0);
  cam.position.set(1.2, 3.4, 8.6); cam.lookAt(0.6, 2.0, -1.2);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); sm(u);
    Y.pose({ headPitch: -0.2, headYaw: 0.25 * Math.max(0, s), armR: { fwd: 0.8 + 0.35 * s, out: 0.05, elbow: 0.9 }, armL: { fwd: 0.6, elbow: 1.0 } });
    H.pose({ bob: 0.04 * Math.abs(Math.sin(ph * 2)), headYaw: 0.15, armR: { fwd: 2.2, out: 0.2 + 0.25 * Math.sin(ph * 3), elbow: 0.5 }, armL: { fwd: 0.2 * Math.sin(ph * 2), elbow: 0.3 } }); }; }
