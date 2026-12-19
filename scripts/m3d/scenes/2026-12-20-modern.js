// 「그 여자네 집」 대표: 1940년대 행촌리 개울가. 곱단이(왼쪽)와 만득이(오른쪽)가 나란히 걸으며(진행 방향 -x 쪽, 둘 다 rot π/2+0.5 로 왼쪽 앞을 봄) 서로 마주 보고, 돌담 너머 아낙 둘이 흐뭇하게 바라본다
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.95); K.ground(scene, { color: '#e4dfcd', line: '#d4cbb2', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2011 });
  thatch(K, scene, 4.6, -6.5, 1.1); thatch(K, scene, -6.5, -8, 0.9); persimmon(K, scene, -4.8, -3.6, 1.0); wall(K, scene, 1.5, 8.5, -3.2, 1.3);
  const st = []; for (let i = 0; i < 8; i++) st.push(K.box(1.2, 0.04, 0.5, 0xdfe8ea, -7 + i * 2, 0.03, 1.8, scene)); [[-2.5, 1.5], [0.5, 2.2], [3.5, 1.4]].forEach(([x, z]) => ball(K, scene, 0.3, 0xa39f96, x, 0.15, z, 1.3, 0.6, 1));
  const G = K.person(scene, { x: -0.9, z: -0.2, rot: Math.PI / 2 + 0.75, coat: 0xf0ebdf, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6f6a7e, hair: 'braid', eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 20111 }); whiten(K, G, 0xf6f2e8);
  const M = K.person(scene, { x: 0.9, z: -0.5, rot: Math.PI / 2 + 0.45, coat: 0xf5f3ee, outfit: 'vest', sleeve: 0xf5f3ee, pants: 0x45443f, hair: 'short', eyes: 'oval', brows: 'up', mouth: 'smile', seed: 20112 });
  const A = K.person(scene, { x: 3.6, z: -4.0, rot: Math.PI - 0.3, coat: 0xbab3a0, outfit: 'apron', skirt: 'long', skirtC: 0x8a867e, hair: 'kerchief', eyes: 'smile', brows: 'flat', mouth: 'open', scale: 0.95, seed: 20113 });
  const B = K.person(scene, { x: 5.4, z: -4.2, rot: Math.PI + 0.2, coat: 0x8a867e, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a5e, hair: 'bun', eyes: 'smile', brows: 'up', mouth: 'smile', scale: 0.95, seed: 20114 });
  const bd = K.bird(scene, { cx: 0, cy: 8, cz: -8, rx: 6, rz: 2, s: 0.8 });
  cam.position.set(0.3, 3.8, 8.6); cam.lookAt(0.3, 2.6, -1.4);
  return (t, ph) => { const s = Math.sin(ph); if (typeof bd === 'function') bd(t, ph); st.forEach((m, i) => m.position.x = -7 + i * 2 + 0.3 * Math.sin(ph + i));
    G.pose({ bob: 0.03 * Math.abs(Math.sin(ph * 2)), headYaw: -0.55, headTilt: 0.1, armL: { fwd: 0.3 + 0.2 * Math.sin(ph * 2), out: 0.05, elbow: 0.4 }, armR: { fwd: 1.1, out: 0.05, elbow: 1.9 } });
    M.pose({ bob: 0.03 * Math.abs(Math.sin(ph * 2 + 1)), headYaw: 0.5 + 0.08 * s, armL: { fwd: 0.4 - 0.2 * Math.sin(ph * 2), out: 0.05, elbow: 0.4 }, armR: { fwd: 0.6, out: 0.1, elbow: 1.2 } });
    A.pose({ bob: -0.3, headTilt: 0.15 * s, armR: { fwd: 1.1, out: 0.1, elbow: 2.0 }, armL: { fwd: 0.6, out: 0.2, elbow: 0.8 } }); B.pose({ bob: -0.3, headYaw: 0.3, headTilt: -0.1, armL: { fwd: 0.8, out: 0.05, elbow: 1.4 + 0.2 * s }, armR: { fwd: 0.6, out: 0.05, elbow: 1.2 } }); }; }
