// 「눈길」 장면2: 해 질 녘 옛집 방. 어머니(저고리·치마, 오른쪽, rot π/2+0.55 → 왼쪽 아들 쪽) 저녁 소반 앞에서 손 내밀어 맞음, 학생 아들(진한 교복 외투·모자·책가방, 왼쪽, rot -π/2-0.45 → 오른쪽 어머니 쪽) 들어섬. 옷궤·창호지 문·밥그릇 김
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0e8da, fog: [0xece4d6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0ceaa', line: '#d0be9a', tiles: 5, repeat: 6 });
  K.box(30, 12, 0.2, 0xece2d0, 0, 6, -4.6, scene); L.paperWin(K, scene, -3.6, 2.4, -4.45, 2.2, 3.4); L.paperWin(K, scene, 0.2, 3.2, -4.45, 1.6, 1.2);
  const ok = L.okgwe(K, scene, 4.6, -3.2, -0.3); L.bowl(K, scene, 4.4, 1.15, -3.6, 0.2, 0xe8e0d0); L.jar(K, scene, 5.4, -3.4, 0.6);
  L.soban(K, scene, 0.6, 0.6, 1.0); L.bowl(K, scene, 0.3, 0.92, 0.5, 0.26, 0xfbfaf4); L.bowl(K, scene, 0.95, 0.92, 0.75, 0.26, 0xf6f0e2); L.spoon(K, scene, 0.6, 0.94, 1.15, 0.2); const st = L.steam(K, scene, 0.3, 1.25, 0.5, 0.07, 5);
  const M = K.person(scene, { x: 1.9, z: 0.6, rot: Math.PI / 2 + 0.55, coat: 0xd8cdb8, outfit: 'jeogori', skirt: 'chima', skirtC: 0x5a5250, hair: 'bun', hairC: 0x2a2a2a, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 29031, scale: 0.93 });
  const S = K.person(scene, { x: -2.2, z: 0.4, rot: -Math.PI / 2 - 0.45, coat: 0x23262c, outfit: 'coat', hair: 'cap', hairC: 0x141414, backpack: true, eyes: 'wide', brows: 'worried', mouth: 'small', seed: 29032, scale: 0.97 });
  cam.position.set(0.2, 3.5, 8.6); cam.lookAt(0.2, 2.0, -0.8);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); const k = K.win(ph, 0.15, 0.7, 0.12);
    M.pose({ headPitch: 0.1, armR: { fwd: 0.4 + 0.6 * k, out: 0.1, elbow: 0.4 }, armL: { fwd: 0.4 * k, elbow: 0.6 }, bob: 0.02 * Math.sin(ph * 2) });
    S.pose({ headPitch: 0.2 - 0.15 * k, headYaw: -0.1, armL: { fwd: 0.1, elbow: 0.3 }, armR: { fwd: 0.2 * k, elbow: 0.5 } }); }; }
