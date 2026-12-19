// 장면1: 달밤 주막 뒷마당. 채봉(장옷, 보따리)이 사립문 쪽(+x)으로 걸어 나가고 취향이 등불 들고 뒤따름. 진행 방향 +x, 두 사람 rot -π/2
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, pudding, candle, curtain, chair } from './2026-12-20-lib.js';
export const secs = 3;
export const opts = { bg: 0xdedcd2, fog: [0xdcdad0, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.75); K.ground(scene, { color: '#d4cfbf', line: '#c4bda8', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2002, night: true });
  thatch(K, scene, -4.5, -4.5, 1.1); const moon = ball(K, scene, 1.0, 0xffffff, 5, 8.5, -14); 
  const gate = grp(K, scene, 4.6, 0, -0.8); [-1, 1].forEach(s => K.cyl(0.1, 0.12, 2.4, 0x6e5f4b, s * 1.1, 1.2, 0, gate, 6)); const door = grp(K, gate, -1.0, 0, 0); for (let i = 0; i < 7; i++) K.box(0.08, 1.9, 0.08, 0x8a7357, 0.15 + i * 0.14, 1.0, 0, door); K.box(1.0, 0.08, 0.1, 0x8a7357, 0.55, 1.5, 0, door); K.box(1.0, 0.08, 0.1, 0x8a7357, 0.55, 0.5, 0, door);
  [[-6.4, -1.4], [-5.6, -1.0], [-6.0, -0.2]].forEach(([x, z], i) => K.cyl(0.45 - i * 0.06, 0.35, 0.9 - i * 0.1, 0x6e5f4b, x, 0.45, z, scene, 12)); const cart = grp(K, scene, 1.0, 0, -3.2); K.box(2.4, 0.15, 1.3, 0x8a7357, 0, 1.0, 0, cart); [-0.75, 0.75].forEach(z => { const w = K.cyl(0.6, 0.6, 0.12, 0x55493a, 0, 0.6, z, cart, 14); w.rotation.x = Math.PI / 2; }); K.box(2.2, 0.08, 0.08, 0x55493a, 2.0, 0.9, 0, cart);
  const C = K.person(scene, { x: 1.6, z: 0.2, rot: -Math.PI / 2, coat: 0x6f7a84, outfit: 'longcoat', skirt: 'chima', skirtC: 0x8a867e, hair: 'kerchief', eyes: 'oval', brows: 'worried', mouth: 'line', seed: 20021 });
  const bd = bundle(K, C, 0xd8d2c2);
  const T = K.person(scene, { x: -1.9, z: 0.6, rot: -Math.PI / 2 + 0.25, coat: 0xd8d2c2, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6e6a5e, hair: 'bun', eyes: 'wide', brows: 'worried', mouth: 'small', scale: 0.93, seed: 20022 }); whiten(K, T, 0xeeeae0);
  const ln = lantern(K); T.hold('R', ln, { at: [0, -0.1, 0] });
  cam.position.set(3.2, 3.8, 8.0); cam.lookAt(0.6, 2.2, -1.0);
  return (t, ph) => { const s = Math.sin(ph); door.rotation.y = -0.5 - 0.15 * s; ln.rotation.z = 0.15 * Math.sin(ph * 2); 
    C.pose({ bob: 0.03 * Math.abs(Math.sin(ph * 2)), headYaw: -0.25 + 0.15 * Math.sin(ph), lean: 0.08, armL: { fwd: 0.5 + 0.3 * Math.sin(ph * 2), out: 0.05, elbow: 0.5 }, armR: { fwd: 0.9, out: 0.1, elbow: 1.6 } });
    T.pose({ bob: 0.03 * Math.abs(Math.sin(ph * 2 + 1)), headYaw: -0.3 + 0.3 * s, armR: { fwd: 1.3, out: 0.15, elbow: 0.6 }, armL: { fwd: 0.3 - 0.3 * Math.sin(ph * 2), out: 0.05, elbow: 0.4 } }); }; }
