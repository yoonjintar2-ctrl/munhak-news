// 장면1: 종로 운종가. 가운데 처녀(rot π/2+0.3, 왼쪽 앞으로 걷는 중)의 자줏빛 보자기가 바람에 들리고, 오른쪽 심생(rot π/2+0.9)이 걸음을 멈추고 돌아본다. 곁에 여종. 뒤로 기와 가게·깃발
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0); K.ground(scene, { color: '#e4ded0', line: '#d2cab8', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2111 });
  giwa(K, scene, -5.5, -7.5, 0.9); giwa(K, scene, 3.5, -8.0, 0.9); const f1 = flag(K, scene, -2.2, 3.6, -5.8, 1.6, 1.0, 0x9a8f6a); const f2 = flag(K, scene, 6.8, 3.4, -5.6, 1.4, 0.9, 0x8a8f9a);
  [[-6.4, -4.6], [-5.6, -4.9]].forEach(([x, z]) => jar(K, scene, x, z, 0.8)); K.box(2.2, 0.9, 1.0, 0x9a8a6e, 5.2, 0.45, -4.6, scene); [[4.6, -4.5], [5.2, -4.4], [5.8, -4.6]].forEach(([x, z]) => ball(K, scene, 0.22, 0xd08a4a, x, 1.05, z));
  const G = K.person(scene, { x: -1.0, z: -0.8, rot: Math.PI / 2 + 0.9, coat: 0xf3efe6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x9a8aa0, hair: 'bun', eyes: 'wide', brows: 'up', mouth: 'small', seed: 21111 });
  const veil = grp(K, scene, -1.0, 3.55, -0.8); const vm = K.box(1.3, 0.08, 1.2, 0x6e4a6e, 0, 0, 0, veil); const vt = K.box(1.3, 1.1, 0.06, 0x6e4a6e, -0.6, -0.55, 0, veil).rotation.y = Math.PI / 2;
  const M = K.person(scene, { x: -3.2, z: -1.6, rot: Math.PI / 2 + 0.2, coat: 0xb0a898, outfit: 'apron', skirt: 'long', skirtC: 0x7a776e, hair: 'kerchief', eyes: 'dot', brows: 'flat', mouth: 'line', scale: 0.95, seed: 21112 });
  const S = K.person(scene, { x: 2.6, z: 0.0, rot: Math.PI / 2 + 1.2, coat: 0xeceae2, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'open', seed: 21113 });
  const lv = leaves(K, scene, 10, [-6, 6, -4, 2]);
  cam.position.set(0.6, 3.8, 8.6); cam.lookAt(0, 2.4, -1.2);
  return (t, ph) => { const s = Math.sin(ph), u = ph / 6.283; if (typeof lv === 'function') lv(u, ph); veil.rotation.z = 0.35 + 0.25 * Math.sin(ph * 2); veil.rotation.x = -0.2 + 0.15 * Math.sin(ph * 2 + 1); veil.position.y = 3.55 + 0.12 * (1 + Math.sin(ph * 2));
    [f1, f2].forEach((f, i) => { if (typeof f === 'function') f(ph); });
    G.pose({ headYaw: -0.3, headPitch: -0.1, armL: { fwd: 0.9 + 0.2 * Math.sin(ph * 2), out: 0.35, elbow: 1.0 }, armR: { fwd: 0.3, out: 0.1, elbow: 0.6 } });
    M.pose({ headYaw: 0.3, bob: 0.02 * s, armR: { fwd: 0.4, out: 0.1, elbow: 0.8 }, armL: { fwd: 0.2, out: 0.1, elbow: 0.4 } });
    S.pose({ headYaw: 0.5 + 0.1 * s, torsoYaw: 0.2, headPitch: -0.05, armR: { fwd: 0.7, out: 0.15, elbow: 0.9 }, armL: { fwd: 0.3, out: 0.1, elbow: 0.5 } }); }; }
