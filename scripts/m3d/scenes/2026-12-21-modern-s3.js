// 장면3: 장례 중 밤, 불 꺼진 국숫집 부엌. 검은 상복의 '나'(rot π-0.15, 계산대 뒤에서 앞의 도마를 내려다봄)가 도마 위 어머니의 칼을 내려다본다. 창으로 가로등 빛, 솥·소쿠리, 날벌레 대신 먼지
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xd6d8dc, fog: [0xd2d4d8, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#d4d0c6', line: '#c4beb0', tiles: 8, repeat: 8 });
  K.box(26, 9, 0.2, 0xdcd8d0, 0, 4.5, -4.5, scene); const win = grp(K, scene, 3.6, 0, -4.35); K.box(2.6, 2.0, 0.05, 0xfaf6e6, 0, 4.4, 0, win); K.box(0.1, 2.0, 0.1, 0x6e5f4b, 0, 4.4, 0.03, win); K.box(2.6, 0.1, 0.1, 0x6e5f4b, 0, 4.4, 0.03, win);
  const beam = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 6), K.lam(0xfffbe8, { transparent: true, opacity: 0.18, side: THREE.DoubleSide })); beam.position.set(2.4, 2.4, -2.0); beam.rotation.set(-0.6, 0.4, 0); scene.add(beam);
  stove(K, scene, -2.6, -3.4, 3.4); bigPot(K, scene, -3.4, 1.45, -3.4, 0.8); bigPot(K, scene, -1.7, 1.45, -3.4, 0.6); [-1.2, 0.2].forEach(x => K.cyl(0.5, 0.35, 0.3, 0xb8a07a, x, 4.7, -4.3, scene, 12)); K.box(8, 0.15, 0.5, 0x8a7357, -1, 5.2, -4.2, scene);
  counter(K, scene, 0.4, -0.6, 5.0); board(K, scene, 0.2, 1.7, -0.5, 2.0, 1.0); const kn = knife(K); scene.add(kn); kn.position.set(0.2, 1.88, -0.45); kn.rotation.set(Math.PI / 2, 0, 0.5); for (let i = 0; i < 3; i++) bowl(K, scene, 2.4, 1.7 + i * 0.22, -0.6, 0.38);
  const N = K.person(scene, { x: 0.2, z: -1.7, rot: Math.PI - 0.15, coat: 0x2e2e2c, outfit: 'longcoat', skirt: 'long', skirtC: 0x2e2e2c, hair: 'long', eyes: 'closed', brows: 'worried', mouth: 'frown', seed: 21431 });
  const mo = K.motes(scene, { n: 14, box: [4, 4, 3], z0: -2, size: 0.05 });
  cam.position.set(-1.4, 4.2, 6.4); cam.lookAt(0.3, 2.3, -1.0);
  return (t, ph) => { const s = Math.sin(ph); if (typeof mo === 'function') mo(t, ph); beam.material.opacity = 0.16 + 0.04 * s;
    N.pose({ headPitch: -0.45 - 0.05 * s, headYaw: 0.05, lean: 0.05, armL: { fwd: 0.5, out: -0.1, elbow: 1.3 }, armR: { fwd: 0.6 + 0.15 * (1 + s) / 2, out: -0.05, elbow: 0.8 } }); }; }
