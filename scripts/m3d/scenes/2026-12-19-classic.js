// 「고향」 대표: 1920년대 삼등 열차 칸. 왼쪽 사내(rot -π/2, 오른쪽을 봄)가 손짓하며 이야기, 오른쪽 '나'(rot +π/2, 왼쪽을 봄)가 몸을 기울여 듣는다. 차창 밖 풍경은 왼쪽으로 흐름 → 진행 방향 +x
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, candle, curtain, scroll, pole, jige, rafter, stone, tuft, soban, flag, parrot, ladder, violin, corn } from './2026-12-19-lib.js';
export const secs = 3;
export const opts = { bg: 0xf3f1ea, fog: [0xf0eee6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#e2dccb', line: '#d2c9b3', tiles: 6, repeat: 6 });
  // 창밖(벽 뒤 z=-6): 논·전봇대·초가·먼 산
  K.box(60, 0.1, 6, 0xdcd8c4, 0, 0.6, -7, scene); [[-8, 2.6], [0, 3.2], [9, 2.4]].forEach(([x, s]) => ball(K, scene, 3, 0xd0d3c6, x, 1.4, -14, s, 0.9, 0.4));
  const it = []; for (let i = 0; i < 6; i++) it.push({ g: pole(K, scene, 0, -5.2, 4.2), x: -9 + i * 3.6 }); for (let i = 0; i < 3; i++) { const g = grp(K, scene, 0, 0, -9); thatch(K, g, 0, 0, 0.45); it.push({ g, x: -8 + i * 7.2 }); } for (let i = 0; i < 8; i++) { const g = grp(K, scene, 0, 0.62, -6.4); for (let k = 0; k < 5; k++) K.box(0.08, 0.5, 0.08, 0xa8a37a, k * 0.3, 0.25, (k % 2) * 0.3, g); it.push({ g, x: -10 + i * 2.7 }); }
  const sc = scroll(K, scene, it, -11, 11, 1);
  // 객차 벽(창 둘)
  const wc = 0xe8dfca; K.box(24, 1.9, 0.25, wc, 0, 0.95, -3, scene); K.box(24, 3.0, 0.25, wc, 0, 6.6, -3, scene); [-6.6, -0.1, 6.4].forEach(x => K.box(2.4, 3.4, 0.25, wc, x, 3.6, -3, scene)); [[-3.35], [3.15]].forEach(([x]) => { K.box(4.2, 0.18, 0.5, 0x7d6448, x, 1.95, -2.8, scene); K.box(4.2, 0.12, 0.3, 0x7d6448, x, 5.2, -2.85, scene); K.box(4.2, 0.1, 0.15, 0x8a7357, x, 3.6, -2.85, scene); });
  K.box(24, 0.3, 0.3, 0x7d6448, 0, 8.0, -2.6, scene); // 선반 받침
  K.box(24, 0.1, 1.4, 0x8a7357, 0, 6.6, -2.2, scene); const bag = [ball(K, scene, 0.55, 0xd8d2c2, -4.0, 7.1, -2.2, 1.4, 0.8, 0.9), K.box(1.4, 0.8, 0.9, 0x8a7357, 1.0, 7.05, -2.2, scene), ball(K, scene, 0.5, 0xbab3a0, 4.6, 7.05, -2.2, 1.3, 0.8, 0.9)];
  // 좌석(등받이 높은 나무 의자 둘, 마주 봄) + 창 밑 작은 탁자
  const seat = (x, f) => { K.box(1.6, 1.0, 2.6, 0x8a7357, x, 0.5, -1.4, scene); K.box(0.25, 3.4, 2.6, 0x6e5f4b, x - f * 0.9, 1.7, -1.4, scene); K.box(0.3, 0.15, 2.7, 0x55493a, x - f * 0.9, 3.45, -1.4, scene); }; seat(-2.6, 1); seat(2.6, -1);
  K.box(1.4, 0.12, 1.0, 0xa38c6e, 0, 2.1, -2.4, scene); K.box(0.1, 0.9, 0.1, 0x6e5f4b, 0, 1.6, -2.2, scene); const btl = K.cyl(0.13, 0.15, 0.6, 0x8f9a94, -0.3, 2.46, -2.4, scene, 10); K.cyl(0.11, 0.09, 0.18, 0xffffff, 0.25, 2.25, -2.3, scene, 10); K.cyl(0.11, 0.09, 0.18, 0xffffff, 0.45, 2.25, -2.55, scene, 10);
  // 사내(왼쪽): 긴 겉옷 + 낡은 모자, 수염
  const M = K.person(scene, { x: -2.25, z: -1.35, rot: -Math.PI / 2, coat: 0x6e6a5e, outfit: 'durumagi', pants: 0xd8d2c2, hair: 'fedora', beard: 'mustache', eyes: 'narrow', brows: 'worried', mouth: 'open', seed: 19011 });
  const N = K.person(scene, { x: 2.25, z: -1.35, rot: Math.PI / 2, coat: 0x3a3a3c, outfit: 'suit', hair: 'short', eyes: 'oval', brows: 'flat', mouth: 'small', glasses: true, seed: 19012 });
  // 손잡이 줄(흔들림)
  const st = [-5.5, -4.2, 4.0, 5.3].map(x => { const g = grp(K, scene, x, 8.0, -0.3); K.cyl(0.03, 0.03, 1.3, 0x45443f, 0, -0.65, 0, g, 5); const r = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 6, 14), K.lam(0x45443f)); r.position.y = -1.45; g.add(r); return g; });
  cam.position.set(0, 4.0, 6.6); cam.lookAt(0, 3.1, -1.6);
  return (t, ph) => { const s = Math.sin(ph); sc(ph); st.forEach((g, i) => g.rotation.z = 0.12 * Math.sin(ph * 2 + i)); bag.forEach((m, i) => m.position.y += 0.004 * Math.sin(ph * 4 + i)); btl.rotation.z = 0.04 * Math.sin(ph * 4);
    M.pose({ bob: -0.85, lean: 0.06, headYaw: 0.05 * s, headPitch: -0.05 + 0.06 * Math.sin(ph * 2), armL: { fwd: 0.3, out: 0.1, elbow: 0.9 }, armR: { fwd: 0.9 + 0.35 * Math.sin(ph * 2), out: 0.15, elbow: 1.0 - 0.3 * s, point: false } });
    N.pose({ bob: -0.85, lean: 0.12, headYaw: 0, headPitch: -0.05 + 0.08 * Math.sin(ph + 0.5), armL: { fwd: 0.5, out: 0.05, elbow: 1.4 }, armR: { fwd: 0.4, out: 0.05, elbow: 1.2 } }); }; }
