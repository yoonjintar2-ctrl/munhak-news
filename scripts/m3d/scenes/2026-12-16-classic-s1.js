// 「돌다리」 장면1: 1940년대 서울 병원. 흰 가운 의사(정면)가 도면을 들고 봄. 벽시계 추·커튼 흔들림
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f1ec, fog: [0xeeece6, 25, 80] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.15);
  K.backdrop(scene, { kind: 'room', seed: 1604 }); K.ground(scene, { color: '#dedbd2', line: '#cfccc2', tiles: 6, repeat: 8 }); K.box(16, 9, 0.2, 0xeceae2, 0, 4.5, -3, scene);
  K.box(2.4, 3.6, 0.7, 0x8a867e, -3.7, 1.8, -2.4, scene); K.box(2.1, 3.2, 0.05, 0xf4f3ee, -3.7, 1.85, -2.03, scene); [0.9, 1.7, 2.5].forEach((y, r) => { K.box(2.1, 0.06, 0.1, 0x45443f, -3.7, y, -1.98, scene); for (let i = 0; i < 5; i++) K.cyl(0.12, 0.13, 0.38, [0x45443f, 0xa8a59d, 0x6e6a62][(i + r) % 3], -4.5 + i * 0.4, y + 0.23, -1.95, scene, 10); });
  K.box(2.6, 2.2, 0.05, 0xfbfbf8, 0.6, 3.0, -2.88, scene); [[-0.2, 0.7], [0.6, 1.1], [1.4, 0.6]].forEach(([x, h]) => K.box(0.75, h, 0.03, 0xb5b2a9, x, 1.95 + h / 2, -2.84, scene)); [-0.7, 0.6, 1.9].forEach(x => K.box(0.08, 2.2, 0.08, 0x55534e, x, 3.0, -2.8, scene)); const cur = grp(K, scene, 2.3, 4.2, -2.6); K.box(0.8, 2.5, 0.08, 0xd8d6ce, 0, -1.25, 0, cur);
  K.box(0.8, 1.6, 0.25, 0x55493a, 4.2, 3.2, -2.8, scene); K.cyl(0.3, 0.3, 0.06, 0xfbfbf8, 4.2, 3.6, -2.64, scene, 20).rotation.x = Math.PI / 2; const pen = grp(K, scene, 4.2, 3.2, -2.6); K.box(0.03, 0.5, 0.03, 0xe8e6e0, 0, -0.25, 0, pen); ball(K, pen, 0.09, 0xe8e6e0, 0, -0.5, 0);
  K.box(3.0, 0.9, 1.1, 0xf2f1ec, 4.0, 0.6, -1.2, scene); K.box(0.7, 0.2, 0.9, 0xffffff, 5.0, 1.15, -1.2, scene); // 진찰대
  K.box(4.2, 0.14, 1.5, 0x6e6452, 0, 1.6, 1.5, scene); [-1.9, 1.9].forEach(x => K.box(0.5, 1.6, 1.2, 0x8a7f68, x, 0.8, 1.5, scene)); [0, 1, 2].forEach(i => K.box(0.9, 0.12, 0.6, i % 2 ? 0xd8d6ce : 0x45443f, 1.4, 1.74 + i * 0.12, 1.4, scene)); K.cyl(0.1, 0.12, 0.2, 0x2e2e2c, -1.3, 1.77, 1.5, scene, 10);
  const P = K.person(scene, { x: 0, z: 0.1, rot: Math.PI, coat: 0xfaf9f5, outfit: 'longcoat', pants: 0x45443f, hair: 'short', glasses: true, eyes: 'dot', brows: 'flat', mouth: 'smile', seed: 16041 }); 
  whiten(K, P); K.box(0.1, 0.55, 0.05, 0x1e1e1e, 0, 1.1, -0.64, P.torso); [-1, 1].forEach(s => { const l = K.box(0.12, 0.7, 0.04, 0xbcb9b1, s * 0.2, 1.1, -0.63, P.torso); l.rotation.z = s * 0.3; });
  const plan = K.box(1.5, 1.0, 0.03, 0xffffff, 0, 0.62, -1.15, P.torso); plan.rotation.x = -0.75; [[-0.4, 0.15, 0.5, 0.4], [0.25, 0.1, 0.6, 0.55], [-0.35, -0.28, 0.55, 0.25]].forEach(([x, y, w, h]) => K.line([[x - w / 2, y - h / 2, 0.02], [x + w / 2, y - h / 2, 0.02], [x + w / 2, y + h / 2, 0.02], [x - w / 2, y + h / 2, 0.02], [x - w / 2, y - h / 2, 0.02]], plan));
  cam.position.set(0.5, 3.4, 7.2); cam.lookAt(0.3, 2.35, -0.6);
  return (t, ph) => { P.pose({ headPitch: -0.25 + 0.08 * Math.sin(ph), headYaw: 0.14 * Math.sin(ph), armL: { fwd: 0.95, out: -0.25, elbow: 0.75 }, armR: { fwd: 0.95, out: -0.25, elbow: 0.75 } }); plan.rotation.z = 0.03 * Math.sin(ph); pen.rotation.z = 0.3 * Math.sin(ph * 3); cur.rotation.z = 0.05 * Math.sin(ph); }; }
