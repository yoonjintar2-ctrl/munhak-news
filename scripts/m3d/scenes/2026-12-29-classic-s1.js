// 「눈길」 장면1: 밤, 호롱불 켠 좁은 시골 방. 어머니(앞치마·주름치마·머릿수건, 오른쪽, rot π-0.55 → 왼쪽) 말을 꺼냄, 아들(스웨터, 가운데, rot π-0.3, 고개를 어머니 반대편으로 돌림), 아내(조끼·A치마·단발, 왼쪽, rot π+0.5 → 오른쪽, 어머니 쪽으로 기울임). 이불 더미·호롱불 흔들림·낡은 벽
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xe2ddd2, fog: [0xdeD9ce, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d8c8a8', line: '#c8b898', tiles: 5, repeat: 6 });
  K.box(30, 12, 0.2, 0xe4dccc, 0, 6, -4.4, scene); K.box(0.2, 12, 20, 0xddd4c2, -6.0, 6, 0, scene); L.paperWin(K, scene, 2.6, 3.0, -4.25, 2.0, 1.6); [-2.4, -0.2].forEach(x => K.box(0.08, 4.8, 0.1, 0x7a6a55, x, 2.4, -4.25, scene));
  L.quilts(K, scene, -4.2, -3.2, 0.2); L.okgwe(K, scene, 4.4, -3.4, -0.3); L.oilLamp(K, scene, 0.6, 0, -2.6);
  const M = K.person(scene, { x: 2.2, z: 0.2, rot: Math.PI - 0.55, coat: 0x9a8a78, outfit: 'apron', skirt: 'pleat', skirtC: 0x4a4440, hair: 'kerchief', hairC: 0xf2f0ea, eyes: 'narrow', brows: 'worried', mouth: 'open', seed: 29021, scale: 0.94 });
  const S = K.person(scene, { x: 0.0, z: 0.8, rot: Math.PI - 0.3, coat: 0x3e4a5a, outfit: 'sweater', hair: 'short', hairC: 0x141414, eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 29022 });
  const W = K.person(scene, { x: -2.1, z: 0.3, rot: Math.PI + 0.5, coat: 0xb89a8a, outfit: 'vest', sleeve: 0xf0ece2, skirt: 'a', skirtC: 0x5a5a6a, hair: 'bob', hairC: 0x1a1a1a, eyes: 'oval', brows: 'up', mouth: 'smile', seed: 29023, scale: 0.95 });
  cam.position.set(0.0, 3.6, 8.4); cam.lookAt(0.0, 2.1, -1.0);
  return (t, ph) => { const s = Math.sin(ph);
    M.pose({ headPitch: 0.15, headYaw: -0.15 + 0.1 * s, armL: { fwd: 0.5 + 0.3 * K.win(ph, 0.2, 0.6, 0.1), elbow: 1.1 }, armR: { fwd: 0.2, elbow: 0.8 } });
    S.pose({ headYaw: 0.6 + 0.1 * K.win(ph, 0.3, 0.7, 0.1), headPitch: 0.15, armL: { fwd: 0.3, elbow: 1.3 }, armR: { fwd: 0.3, elbow: 1.3 } });
    W.pose({ lean: 0.1, headYaw: -0.35, headTilt: 0.1 * s, armR: { fwd: 0.6, elbow: 0.9 }, armL: { fwd: 0.2, elbow: 0.5 } }); }; }
