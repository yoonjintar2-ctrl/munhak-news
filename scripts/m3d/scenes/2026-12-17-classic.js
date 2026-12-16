// 김유정 「만무방」 대표: 가을 논둑. 형 응칠(왼쪽, 봇짐)이 오른쪽 논을 가리키고 아우 응오(오른쪽, 낫)는 고개 숙임
import { grp, ball, thatch, bare, stream, snowfall, steam, bright, whiten, rice, pine, leaves, oilLamp, bundle, flower, sock, bulb } from './2026-12-17-lib.js';
export const secs = 3;
export const opts = { bg: 0xf4f1e8, fog: [0xf0ede3, 30, 95] };
export default function (K) { const { scene, cam } = K; bright(K, 0.8);
  K.backdrop(scene, { kind: 'country', seed: 1703 }); K.ground(scene, { color: '#e9e2cf', line: '#dfd8c4', tiles: 5, repeat: 5 }); thatch(K, scene, -6.2, -7.5, 1, 0.3); thatch(K, scene, 6.5, -10, 0.9, -0.3);
  K.box(22, 0.35, 1.3, 0xd2c8ae, 0, 0.1, -1.2, scene); const r1 = rice(K, scene, -8, 8, -6.6, -2.1, 95), r2 = rice(K, scene, 3.9, 6.5, 0.4, 2.4, 12);
  const tr = bare(K, scene, -5.2, -0.4, 1.3); for (let i = 0; i < 6; i++) ball(K, tr, 0.13, 0x8a5a3c, -0.8 + i * 0.35, 3.2 + (i % 3) * 0.4, 0.2); const jar = [[4.7, -0.6], [5.5, -0.9]].map(([x, z]) => ball(K, scene, 0.5, 0x6e5f4b, x, 0.75, z, 1, 1.1, 1));
  const A = K.person(scene, { x: -1.7, z: 0.9, rot: -Math.PI / 2 - 0.75, coat: 0x6a6250, outfit: 'jeogori', pants: 0x45443f, hair: 'curly', beard: 'beard', eyes: 'wide', brows: 'thick', mouth: 'open', seed: 17031 }); bundle(K, A);
  const B = K.person(scene, { x: 1.7, z: 0.7, rot: Math.PI / 2 + 0.8, coat: 0xe8e4d8, outfit: 'jeogori', pants: 0xbcb9b1, hair: 'kerchief', eyes: 'oval', brows: 'worried', mouth: 'frown', seed: 17032 }); whiten(K, B);
  const sk = grp(K, B.root, 0, 0, 0); K.cyl(0.05, 0.05, 0.6, 0x55493a, 0, -0.1, 0, sk, 6); const bl = K.inked(new K.THREE.Mesh(new K.THREE.TorusGeometry(0.35, 0.04, 4, 14, 2.4), K.lam(0x8a8a86))); bl.position.set(0, -0.4, -0.35); bl.rotation.y = Math.PI / 2; sk.add(bl); B.hold('L', sk, { at: [0, -0.1, 0] });
  const df = [0, 1, 2].map(i => { const g = grp(K, scene, 0, 0, 0); K.box(0.4, 0.04, 0.04, 0x45443f, 0, 0, 0, g); return [g, [1, -1].map(s => K.box(0.08, 0.01, 0.34, 0xffffff, 0.05, 0.03, s * 0.18, g)), i]; });
  cam.position.set(0, 2.9, 8.7); cam.lookAt(0, 2.2, -0.8);
  return (t, ph) => { r1(ph); r2(ph); const w = 0.5 + 0.5 * Math.sin(ph); A.pose({ headYaw: -0.15 + 0.1 * Math.sin(ph), lean: -0.05, armL: { fwd: 1.45 + 0.12 * w, out: 0.35, elbow: 0.1, point: true }, armR: { fwd: 0.4, out: 0.35, elbow: 1.5 } });
    B.pose({ headPitch: -0.38 - 0.05 * w, headTilt: 0.06, lean: -0.06, armL: { fwd: 0.2, out: 0.12, elbow: 0.25 }, armR: { fwd: 0.15, elbow: 0.2 } }); tr.rotation.z = 0.015 * Math.sin(ph); df.forEach(([g, ws, i]) => { g.position.set(-0.4 + i * 1.5 + 0.5 * Math.sin(ph + i), 4.6 + 0.3 * Math.sin(ph * 2 + i), 0); ws.forEach((m, j) => m.rotation.x = (j ? -1 : 1) * 0.6 * Math.sin(ph * 8)); }); }; }
