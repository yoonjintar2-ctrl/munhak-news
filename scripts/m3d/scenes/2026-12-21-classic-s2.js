// 장면2: 서른 날째 밤. 툇마루 앞 처녀(rot -π/2-0.6, 오른쪽 앞을 봄)가 열린 창 곁에서 등잔을 들고 내다보고, 오른쪽 심생(rot π/2+0.6, 왼쪽 앞을 봄)이 올려다본다. 장독·바느질 바구니
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xdcdfe4, fog: [0xd8dbe0, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#d8d4c8', line: '#c8c2b2', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2121, night: true });
  giwa(K, scene, -1.0, -4.2, 1.0); const W = paperWin(K, scene, -2.4, 1.9, -2.55, 1.8, 1.4); const op = paperWin(K, scene, 0, 0, 0, 0.9, 1.4); op.position.set(-1.0, 1.9, -2.2); op.rotation.y = -1.1;
  K.box(0.8, 0.3, 0.6, 0xb89a72, -3.6, 0.55, -1.7, scene); [[3.6, -2.4], [4.3, -2.0], [4.0, -3.0]].forEach(([x, z], i) => jar(K, scene, x, z, 0.85 - i * 0.1)); const pl = blossom(K, scene, 6.2, -4.0, 0.8, 0xfbf8f8); stone(K, scene, 2.0, 2.0);
  const G = K.person(scene, { x: -1.6, z: -1.5, rot: -Math.PI / 2 - 0.6, coat: 0xfaf7ef, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e7a8a, hair: 'braid', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 21211 }); whiten(K, G, 0xfaf6ec);
  const lp = grp(K, scene, 0, 0, 0); K.cyl(0.18, 0.22, 0.12, 0xe8e4da, 0, 0, 0, lp, 12); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.3, 8), K.flat(0xffffff)); fl.position.y = 0.2; lp.add(fl); G.hold('R', lp, { at: [0, -0.15, 0.05] });
  const S = K.person(scene, { x: 1.6, z: 0.6, rot: Math.PI / 2 + 0.6, coat: 0xe4e0d4, outfit: 'durumagi', hair: 'gat', eyes: 'wide', brows: 'up', mouth: 'small', seed: 21212 });
  const mo = K.motes(scene, { n: 10, box: [10, 5, 4], z0: -1, size: 0.06 });
  cam.position.set(0.2, 3.6, 8.2); cam.lookAt(0, 2.3, -1.2);
  return (t, ph) => { const s = Math.sin(ph); if (typeof mo === 'function') mo(t, ph); fl.scale.y = 1 + 0.25 * Math.sin(ph * 5); fl.rotation.z = 0.15 * Math.sin(ph * 3); op.rotation.y = -1.1 + 0.08 * s; pl.br.forEach((m, i) => m.rotation.z = 0.04 * Math.sin(ph + i));
    G.pose({ headYaw: -0.15, headPitch: 0.1, headTilt: 0.08 * s, armR: { fwd: 1.2 + 0.08 * s, out: 0.1, elbow: 1.0 }, armL: { fwd: 0.6, out: 0.05, elbow: 1.6 } });
    S.pose({ headYaw: 0.1, headPitch: 0.2, lean: 0.03 * s, armR: { fwd: 0.5 + 0.35 * (1 + s) / 2, out: 0.1, elbow: 0.5 }, armL: { fwd: 0.25, out: 0.05, elbow: 0.4 } }); }; }
