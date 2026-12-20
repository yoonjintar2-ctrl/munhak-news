// 「칼자국」 대표: 국숫집 부엌. 어머니(rot π-0.35, 카메라 쪽 살짝 왼쪽을 봄)가 도마 위에서 칼로 파를 썰고, 뒤 화덕 위 큰 솥에서 김이 오른다. 벽 국자·소쿠리, 그릇 더미
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0); K.ground(scene, { color: '#e4ded0', line: '#d2cab8', tiles: 8, repeat: 8 });
  K.box(26, 9, 0.2, 0xefebe2, 0, 4.5, -4.5, scene); K.box(8, 0.15, 0.5, 0x8a7357, -1, 5.2, -4.2, scene); [-3.5, -2.6, -1.7].forEach((x, i) => { const l = K.cyl(0.03, 0.03, 1.0, 0x55534e, x, 4.6, -4.3, scene, 5); K.cyl(0.18, 0.12, 0.12, 0x8a8e90, x, 4.05, -4.25, scene, 10); });
  [0.4, 1.4].forEach(x => K.cyl(0.5, 0.35, 0.3, 0xc8b08a, x, 4.7, -4.3, scene, 12)); const win = grp(K, scene, 4.4, 0, -4.35); K.box(2.6, 2.0, 0.05, 0xdde4e8, 0, 4.4, 0, win); K.box(0.1, 2.0, 0.1, 0x8a7357, 0, 4.4, 0.03, win); K.box(2.6, 0.1, 0.1, 0x8a7357, 0, 4.4, 0.03, win);
  stove(K, scene, -2.2, -3.4, 3.4); const p1 = bigPot(K, scene, -3.0, 1.45, -3.4, 0.8), p2 = bigPot(K, scene, -1.3, 1.45, -3.4, 0.6); const st1 = steam(K, scene, -3.0, 3.0, -3.4, 0.12, 7), st2 = steam(K, scene, -1.3, 2.6, -3.4, 0.1, 5);
  counter(K, scene, 0.6, -0.2, 5.0); board(K, scene, 0.6, 1.7, -0.1, 2.0, 1.0); const sc = []; for (let i = 0; i < 9; i++) sc.push(K.cyl(0.06, 0.06, 0.05, 0x8a9a7a, 0.1 + i * 0.09, 1.86, -0.05, scene, 8)); const on = K.cyl(0.05, 0.05, 1.0, 0x8a9a7a, 1.3, 1.86, -0.05, scene, 8); on.rotation.z = Math.PI / 2;
  for (let i = 0; i < 4; i++) bowl(K, scene, 2.8, 1.7 + i * 0.22, -0.2, 0.4); bowl(K, scene, -1.4, 1.7, 0.0, 0.35);
  const Mo = K.person(scene, { x: 0.6, z: -1.0, rot: Math.PI - 0.3, coat: 0x8a867e, outfit: 'apron', sleeve: 0x6e6b64, skirt: 'pencil', skirtC: 0x45443f, hair: 'ponytail', eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 21401 });
  const kn = knife(K); Mo.hold('R', kn, { at: [0, -0.1, 0.05], rot: [0, 0, 0] });
  cam.position.set(0.4, 3.9, 6.6); cam.lookAt(0.2, 2.5, -1.2);
  return (t, ph) => { const u = (ph / 6.283) % 1, c = Math.sin(ph * 4); st1(u); st2((u + 0.4) % 1);
    Mo.pose({ headYaw: 0.15, headPitch: -0.35, lean: 0.08, armR: { fwd: 0.55 + 0.15 * c, out: -0.1, elbow: 1.1 - 0.15 * c }, armL: { fwd: 0.55, out: -0.2, elbow: 1.2 } }); }; }
