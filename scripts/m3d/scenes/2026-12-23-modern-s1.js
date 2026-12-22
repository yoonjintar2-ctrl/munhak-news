// 장면1: 눈 내리는 밤 성벽 위. 솜옷 병사 둘(서로 마주 보는 옆모습)이 화톳불 곁에서 언 손을 비빈다. 성가퀴 너머 먼 적진의 불빛, 입김
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0x8a8e96, fog: [0x8a8e96, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.9); K.ground(scene, { color: '#c8c8c8', line: '#b8b8b8', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2351, night: true, near: false });
  L.fortWall(K, scene, -12, 12, -3.0, 1.0, 0xb8b2a4); const fires = []; for (let i = 0; i < 9; i++) fires.push(L.ball(K, scene, 0.14, 0xffe0a0, -10 + i * 2.6, 0.3, -16 - (i % 3) * 3));
  const B = L.brazier(K, scene, 0, 0, -0.4);
  const A = K.person(scene, { x: -1.3, z: -0.4, rot: -Math.PI / 2, coat: 0xd8d2c4, outfit: 'jeogori', pants: 0xc8c2b4, hair: 'fedora', hairC: 0x6a5a48, eyes: 'closed', brows: 'worried', mouth: 'small', seed: 23511 });
  const C = K.person(scene, { x: 1.3, z: -0.4, rot: Math.PI / 2, coat: 0xc8c0b0, outfit: 'apron', pants: 0xb8b0a0, hair: 'kerchief', hairC: 0xe8e4da, eyes: 'narrow', brows: 'up', mouth: 'open', beard: 'mustache', seed: 23512 });
  const sn = L.snowfall(K, scene, 36, [-8, 8, -4, 3]); const br = L.steam(K, scene, 0, 2.6, -0.4, 0.07, 5);
  cam.position.set(0.3, 3.2, 7.2); cam.lookAt(0, 1.6, -1.0);
  return (t, ph) => { const s = Math.sin(ph * 3), u = ph / 6.283; B.update(ph); br(u); sn(u, 0); fires.forEach((f, i) => f.scale.setScalar(1 + 0.25 * Math.sin(ph * 2 + i)));
    A.pose({ headPitch: 0.2, lean: 0.1, armL: { fwd: 1.2, out: -0.25 + 0.08 * s, elbow: 1.5 }, armR: { fwd: 1.2, out: -0.25 - 0.08 * s, elbow: 1.5 } });
    C.pose({ headPitch: 0.15, bob: 0.03 * Math.abs(s), armL: { fwd: 1.0, out: 0, elbow: 0.6 }, armR: { fwd: 1.0, out: 0, elbow: 0.6 } }); }; }
