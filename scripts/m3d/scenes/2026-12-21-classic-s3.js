// 장면3: 눈 덮인 산속 절 마당. 왼쪽 여종(rot -π/2-0.6, 오른쪽 앞을 봄)이 두 손으로 편지를 내밀고, 오른쪽 심생(rot π/2+0.6)이 책을 든 채 다가선다. 법당·소나무·석등, 눈 내림
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xf3f3f0, fog: [0xefefec, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0); K.ground(scene, { color: '#f2f1ec', line: '#e0ddd4', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2131 });
  temple(K, scene, 0, -8.5, 0.9); stoneLantern(K, scene, -4.6, -3.2, 1.0); pine(K, scene, -7.2, -5.5, 1.2); pine(K, scene, 6.8, -5.0, 1.1); pine(K, scene, 7.6, -7.5, 0.9); [[4.2, -2.6], [4.8, -3.1]].forEach(([x, z]) => stone(K, scene, x, z, 0.5));
  const M = K.person(scene, { x: -1.4, z: -0.6, rot: -Math.PI / 2 - 0.6, coat: 0x9a948a, outfit: 'apron', skirt: 'tiered', skirtC: 0x6e6b64, hair: 'kerchief', eyes: 'narrow', brows: 'worried', mouth: 'frown', scale: 0.95, seed: 21311 });
  const lt = letter(K); M.hold('R', lt, { at: [0.05, -0.2, 0.1], rot: [1.2, 0, 0] });
  const S = K.person(scene, { x: 1.4, z: -0.3, rot: Math.PI / 2 + 0.6, coat: 0xf2efe6, outfit: 'durumagi', hair: 'topknot', eyes: 'wide', brows: 'worried', mouth: 'open', seed: 21312 }); whiten(K, S, 0xf4f1e8);
  const bk = K.box(0.45, 0.6, 0.12, 0x55493a, 0, 0, 0, scene); S.hold('L', bk, { at: [0, -0.2, 0.08] });
  const sn = snowfall(K, scene, 40, [-8, 8, -6, 3]);
  cam.position.set(0.0, 3.7, 7.6); cam.lookAt(0, 2.4, -1.2);
  return (t, ph) => { const s = Math.sin(ph), u = ph / 6.283; sn(u, 0.6);
    M.pose({ headYaw: 0.1, headPitch: 0.1, lean: 0.06, armR: { fwd: 1.25 + 0.08 * s, out: 0.05, elbow: 0.5 }, armL: { fwd: 1.15 + 0.08 * s, out: 0.05, elbow: 0.6 } });
    S.pose({ headYaw: -0.05, headPitch: 0.15, lean: 0.06 + 0.04 * s, armL: { fwd: 0.6, out: 0.1, elbow: 1.2 }, armR: { fwd: 0.6 + 0.4 * (1 + s) / 2, out: 0.05, elbow: 0.5 } }); }; }
