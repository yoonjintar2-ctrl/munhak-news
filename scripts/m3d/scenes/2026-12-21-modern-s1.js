// 장면1: 저녁 국숫집. 오른쪽 문간 아버지(rot -π/2-0.5... 오른쪽 문으로 나가며 고개만 돌림, 윗도리를 어깨에)가 손을 흔들고, 왼쪽 계산대 뒤 어머니(rot π-0.6, 오른쪽을 봄)가 국자를 든 채 돌아본다. 탁자·의자·솥
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0); K.ground(scene, { color: '#e4ded0', line: '#d2cab8', tiles: 8, repeat: 8 });
  K.box(26, 9, 0.2, 0xefebe2, 0, 4.5, -4.5, scene); const dr = grp(K, scene, 4.6, 0, -4.3); K.box(1.8, 3.4, 0.08, 0xdde4e8, 0, 1.7, 0, dr); K.box(0.1, 3.4, 0.12, 0x6e5f4b, -0.9, 1.7, 0, dr); K.box(0.1, 3.4, 0.12, 0x6e5f4b, 0.9, 1.7, 0, dr); K.box(1.9, 0.12, 0.12, 0x6e5f4b, 0, 3.4, 0, dr);
  [-2, -1, 0].forEach(i => K.box(0.7, 0.9, 0.04, 0xffffff, i * 0.9 + 1.2, 4.6, -4.35, scene));
  counter(K, scene, -3.2, -2.4, 3.6); bigPot(K, scene, -4.2, 1.7, -2.4, 0.6); const st = steam(K, scene, -4.2, 3.0, -2.4, 0.1, 6);
  table(K, scene, 1.0, 0.8, 2.2, 1.2); [[0, 1.6], [2.0, 1.6], [0.2, -0.2]].forEach(([x, z]) => stool(K, scene, x, z)); bowl(K, scene, 0.6, 1.56, 0.8, 0.3); bowl(K, scene, 1.4, 1.56, 0.7, 0.3);
  const Mo = K.person(scene, { x: -2.6, z: -3.2, rot: Math.PI - 0.7, coat: 0x8a867e, outfit: 'apron', sleeve: 0x6e6b64, skirt: 'pencil', skirtC: 0x45443f, hair: 'ponytail', eyes: 'narrow', brows: 'worried', mouth: 'frown', seed: 21411 });
  const ld = grp(K, scene, 0, 0, 0); K.cyl(0.03, 0.03, 0.9, 0x8a8e90, 0, 0, 0, ld, 6); K.cyl(0.14, 0.08, 0.12, 0x8a8e90, 0, -0.5, 0, ld, 10); Mo.hold('R', ld, { at: [0, -0.1, 0] });
  const Fa = K.person(scene, { x: 3.6, z: -2.6, rot: Math.PI - 0.4, coat: 0xf3f2ee, outfit: 'vest', sleeve: 0xf6f5f0, pants: 0x45443f, hair: 'short', eyes: 'smile', brows: 'up', mouth: 'smile', beard: 'mustache', seed: 21412 });
  const jk = K.box(0.7, 1.0, 0.25, 0x55534e, 0, 0, 0, scene); Fa.hold('L', jk, { at: [0, 0.1, -0.1] });
  cam.position.set(-0.2, 4.0, 8.2); cam.lookAt(0, 2.4, -1.6);
  return (t, ph) => { const s = Math.sin(ph), u = (ph / 6.283) % 1; st(u);
    Mo.pose({ headYaw: -0.4, headPitch: -0.05, armR: { fwd: 0.8, out: 0.05, elbow: 1.0 }, armL: { fwd: 0.4, out: 0.05, elbow: 0.8 } });
    Fa.pose({ headYaw: 0.5, armR: { fwd: 2.3, out: 0.35 + 0.25 * Math.sin(ph * 3), elbow: 0.6 }, armL: { fwd: 2.6, out: 0.1, elbow: 2.2 } }); }; }
