// 에르노 『남자의 자리』 대표: 1950년대 카페 겸 식료품점. 계산대 뒤 아버지(정면, 병 닦기)와 탁자에서 책 읽는 딸
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf1efe8, fog: [0xedebe4, 25, 80] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.15);
  K.backdrop(scene, { kind: 'room', seed: 1607 }); K.ground(scene, { color: '#dedacd', line: '#c9c5b8', tiles: 8, repeat: 10 }); K.box(16, 9, 0.2, 0xe9e6dc, 0, 4.5, -3, scene);
  [1.9, 2.9, 3.9].forEach((y, r) => { K.box(6.4, 0.1, 0.6, 0x6e6452, -1.9, y, -2.6, scene); for (let i = 0; i < 11; i++) { const x = -4.8 + i * 0.58, c = [0x45443f, 0xd8d6ce, 0x8a867e][(i + r) % 3]; if ((i + r) % 4 === 1) K.box(0.36, 0.5, 0.3, c, x, y + 0.3, -2.55, scene); else { K.cyl(0.13, 0.14, 0.5, c, x, y + 0.3, -2.55, scene, 10); if (r) K.cyl(0.05, 0.06, 0.2, c, x, y + 0.65, -2.55, scene, 8); } } });
  K.box(2.2, 2.6, 0.06, 0xfdfdfa, 3.6, 2.7, -2.88, scene); [2.5, 3.6, 4.7].forEach(x => K.box(0.09, 2.6, 0.09, 0x45443f, x, 2.7, -2.82, scene)); ball(K, scene, 0.6, 0xbcb9b1, 4.2, 2.1, -2.84, 1, 1, 0.05);
  K.box(4.6, 1.75, 0.9, 0x6e6452, -2.1, 0.87, -0.2, scene); K.box(4.9, 0.12, 1.15, 0xd8d6ce, -2.1, 1.8, -0.2, scene); [-3.5, -2.1, -0.7].forEach(x => K.box(1.1, 1.2, 0.05, 0x8a7f68, x, 0.85, 0.27, scene));
  K.cyl(0.35, 0.35, 0.06, 0x8a867e, -3.7, 2.2, -0.2, scene, 18); K.box(0.6, 0.3, 0.5, 0x2e2e2c, -3.7, 2.0, -0.2, scene); [0, 1, 2].forEach(i => K.cyl(0.11, 0.08, 0.25, 0xf2f1ec, -0.9 + i * 0.28, 2.0, 0.0, scene, 10)); // 저울·잔
  const lamps = [-4.2, 0.5].map(x => { const g = grp(K, scene, x, 6, -0.4); K.cyl(0.015, 0.015, 1.4, 0x1e1e1e, 0, -0.7, 0, g, 4); K.cyl(0.12, 0.5, 0.35, 0x45443f, 0, -1.5, 0, g, 18); ball(K, g, 0.14, 0xffffff, 0, -1.7, 0); return g; });
  K.cyl(0.95, 0.95, 0.09, 0xeceae2, 2.6, 1.6, 1.4, scene, 24); K.cyl(0.08, 0.08, 1.6, 0x2e2e2c, 2.6, 0.8, 1.4, scene, 8); K.cyl(0.13, 0.1, 0.2, 0xfafaf6, 3.1, 1.74, 1.1, scene, 12);
  const F = K.person(scene, { x: -2.1, z: -1.2, rot: Math.PI - 0.15, coat: 0x45443f, outfit: 'apron', hair: 'beret', beard: 'mustache', eyes: 'dot', brows: 'stern', mouth: 'line', seed: 16071 });
  const bt = new THREE.Group(); K.cyl(0.13, 0.13, 0.5, 0x2e2e2c, 0, 0, 0, bt, 10); K.cyl(0.05, 0.09, 0.25, 0x2e2e2c, 0, 0.36, 0, bt, 10); F.hold('L', bt, { at: [0, -0.1, -0.15], rot: [-1.6, 0, 0] });
  const rag = K.box(0.3, 0.12, 0.3, 0xffffff, 0, 0, 0); F.hold('R', rag, { at: [0, -0.15, 0] });
  const G = K.person(scene, { x: 2.5, z: 0.1, rot: Math.PI + 0.2, coat: 0x8a867e, outfit: 'sweater', skirt: 'pleat', skirtC: 0x3a3a38, hair: 'braid', eyes: 'oval', brows: 'flat', mouth: 'small', scale: 0.88, seed: 16072 });
  const bk = grp(K, scene, 2.5, 1.95, 1.0); bk.rotation.x = -0.9; const pg = [-1, 1].map(s => { const p = K.box(0.42, 0.04, 0.6, 0xffffff, s * 0.2, 0, 0, bk); p.rotation.z = s * 0.2; return p; }); bk.rotation.x = 0.5;
  cam.position.set(0.6, 3.1, 7.6); cam.lookAt(0.1, 2.15, -0.8);
  return (t, ph) => { F.pose({ headPitch: -0.12, headYaw: -0.25 - 0.15 * Math.sin(ph), armL: { fwd: 0.85, out: -0.42, elbow: 0.75 }, armR: { fwd: 0.9 + 0.07 * Math.sin(ph * 4), out: -0.5, elbow: 0.75 + 0.1 * Math.cos(ph * 4) } });
    G.pose({ bob: -0.55, headPitch: -0.28 + 0.04 * Math.sin(ph), headYaw: 0.08 * Math.sin(ph), armL: { fwd: 0.85, out: -0.1, elbow: 0.8 }, armR: { fwd: 0.85, out: -0.1, elbow: 0.8 } }); pg[1].rotation.z = 0.2 + 0.25 * K.win(ph, 0.4, 0.7); lamps.forEach((g, i) => g.rotation.z = 0.05 * Math.sin(ph + i)); }; }
