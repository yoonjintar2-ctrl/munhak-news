// 「돌다리」 장면2: 시골집 안방 밥상. 아들(왼쪽, 양복)이 손을 펴 설명, 아버지(오른쪽, 흰 수염)가 말없이 들음
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f0e9, fog: [0xeeece4, 25, 80] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.15);
  K.backdrop(scene, { kind: 'room', seed: 1605 }); K.ground(scene, { color: '#ddd3b8', line: '#cfc5aa', tiles: 4, repeat: 4 }); K.box(16, 9, 0.2, 0xeee9db, 0, 4.5, -3, scene);
  [-1.1, 1.1].forEach(x => { K.box(2.1, 3.4, 0.06, 0xfdfcf7, x, 1.9, -2.86, scene); for (let i = -2; i <= 2; i++) K.box(0.05, 3.4, 0.06, 0x8a7f68, x + i * 0.45, 1.9, -2.8, scene); [0.6, 1.4, 2.4, 3.2].forEach(y => K.box(2.1, 0.05, 0.06, 0x8a7f68, x, y, -2.8, scene)); K.box(0.1, 3.5, 0.1, 0x45443f, x - 1.08, 1.9, -2.8, scene); });
  K.box(2.2, 1.3, 0.8, 0x6e6452, 4.0, 0.65, -2.3, scene); K.box(0.4, 0.4, 0.06, 0xd8d6ce, 4.0, 0.8, -1.87, scene); [0xd8d6ce, 0x8a867e, 0xf2f0ea].forEach((c, i) => K.box(1.8, 0.3, 0.7, c, 4.0, 1.46 + i * 0.31, -2.3, scene));
  const mj = grp(K, scene, -4.0, 4.2, -2.6); [0, 1, 2].forEach(i => { K.line([[-0.6 + i * 0.6, 0.6, 0], [-0.6 + i * 0.6, 0, 0]], mj); K.box(0.4, 0.55, 0.3, 0xa8946c, -0.6 + i * 0.6, -0.2, 0, mj); }); // 메주
  K.cyl(0.45, 0.35, 0.5, 0x55534e, -3.8, 0.3, -1.8, scene, 14); const emb = steam(K, scene, -3.8, 0.6, -1.8, 0.07); // 화로
  K.box(1.9, 0.1, 1.2, 0x55493a, 0, 0.85, 0.4, scene); [[-.8, -.05], [.8, -.05], [-.8, .85], [.8, .85]].forEach(([x, z]) => K.box(0.1, 0.8, 0.1, 0x45443f, x, 0.42, z, scene));
  [[-0.55, 0.65, .2], [0.55, 0.65, .2], [0, 0.2, .24], [-0.5, 0.1, .15], [0.5, 0.1, .15]].forEach(([x, z, r]) => { K.cyl(r, r * 0.7, 0.18, 0xf8f7f2, x, 0.99, z, scene, 14); ball(K, scene, r * 0.8, 0xffffff, x, 1.07, z, 1, 0.45, 1); }); const s1 = steam(K, scene, 0, 1.15, 0.2, 0.06);
  const S = K.person(scene, { x: -1.9, z: 0.3, rot: -Math.PI / 2 - 0.6, coat: 0x3a3a38, outfit: 'suit', hair: 'short', glasses: true, eyes: 'wide', brows: 'up', mouth: 'open', seed: 16051 });
  const F = K.person(scene, { x: 1.9, z: 0.3, rot: Math.PI / 2 + 0.6, coat: 0xf2f0ea, outfit: 'jeogori', hair: 'topknot', hairC: 0x55534e, beard: 'beard', eyes: 'narrow', brows: 'thick', mouth: 'line', seed: 16052 });
  whiten(K, F); cam.position.set(0, 3.2, 6.6); cam.lookAt(0, 1.75, -0.4);
  return (t, ph) => { S.pose({ bob: -1.3, lean: -0.05, headTilt: 0.08 * Math.sin(ph * 2), armR: { fwd: 1.0 + 0.2 * Math.sin(ph * 2), out: 0.35, elbow: 0.6 }, armL: { fwd: 0.4, elbow: 0.8 } });
    F.pose({ bob: -1.35, headPitch: -0.12 + 0.05 * Math.sin(ph), armR: { fwd: 0.45, out: 0.1, elbow: 0.7 }, armL: { fwd: 0.45, out: 0.1, elbow: 0.7 } }); s1(t / 3); emb(t / 3); mj.rotation.z = 0.03 * Math.sin(ph); }; }
