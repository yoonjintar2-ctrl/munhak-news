// 문학 한술 꼬막(조정래 「태백산맥」): 소반 위 흰 접시에 삶은 꼬막 수북, 몇 개는 벌어져 붉은 속살. 양념장 종지·김 오르는 냄비, 뒤 창밖으로 갯벌과 뻘배, 갈매기
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.0);
  K.box(30, 12, 0.2, 0xece6d8, 0, 6, -4.2, scene); const win = grp(K, scene, 0.6, 0, -4.05); [-3.5, 0, 3.5].forEach(x => K.box(0.16, 3.4, 0.1, 0x8a7357, x, 4.6, 0.05, win)); K.box(7.2, 0.2, 0.3, 0x8a7357, 0, 2.85, 0.1, win); K.box(7.2, 0.16, 0.1, 0x8a7357, 0, 6.3, 0.05, win);
  const out = grp(K, scene, 0.6, 0, -4.0); const mf = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.0), K.lam(0xb4ac9e)); mf.position.set(0, 3.9, 0); out.add(mf); const sea = new THREE.Mesh(new THREE.PlaneGeometry(7, 0.8), K.lam(0xd0d8dc)); sea.position.set(0, 5.3, 0); out.add(sea); const sky = new THREE.Mesh(new THREE.PlaneGeometry(7, 0.7), K.lam(0xf4f4f0)); sky.position.set(0, 6.0, 0); out.add(sky);
  const pb = grp(K, out, -1.2, 3.4, 0.03); K.box(1.6, 0.18, 0.05, 0x6e5a48, 0, 0, 0, pb); const pp = grp(K, out, -1.4, 3.5, 0.04); ball(K, pp, 0.12, 0x55493a, 0, 0.42, 0); K.box(0.22, 0.34, 0.04, 0x55493a, 0, 0.12, 0, pp);
  const rip = []; for (let i = 0; i < 6; i++) rip.push(K.box(1.0, 0.05, 0.02, 0xe2e0d8, -3 + i * 1.2, 4.3 + (i % 2) * 0.35, 0.02, out));
  const gul = []; for (let i = 0; i < 2; i++) { const b = grp(K, out, 0, 0, 0.05); K.box(0.4, 0.05, 0.02, 0x45443f, -0.17, 0, 0, b).rotation.z = 0.3; K.box(0.4, 0.05, 0.02, 0x45443f, 0.17, 0, 0, b).rotation.z = -0.3; gul.push(b); }
  soban(K, scene, 0, 0.2, 2.2); K.cyl(1.5, 1.5, 0.08, 0xfbfbf8, 0, 1.6, 0.2, scene, 28);
  const R = (a) => (Math.sin(a * 12.9898) * 43758.5453) % 1; let n = 0;
  for (let ring = 0; ring < 4; ring++) { const rr = [0, 0.42, 0.82, 1.15][ring], cnt = [1, 7, 12, 16][ring]; for (let i = 0; i < cnt; i++) { const a = i / cnt * 6.283 + ring; const op = (n % 5 === 0) ? 0.7 : 0; cockle(K, scene, Math.cos(a) * rr, 1.78 + (3 - ring) * 0.12, 0.2 + Math.sin(a) * rr, 0.17, op, a * 1.7); n++; } }
  const jj = grp(K, scene, 1.9, 1.58, 1.1); K.cyl(0.32, 0.24, 0.26, 0xf3f0e8, 0, 0.13, 0, jj, 14); K.cyl(0.28, 0.28, 0.02, 0x55493a, 0, 0.24, 0, jj, 14);
  const pot = bigPot(K, scene, -2.2, 1.58, -0.4, 0.55); const st = steam(K, scene, -2.2, 2.4, -0.4, 0.1, 6); K.box(0.06, 0.03, 0.9, 0x8a7357, 1.6, 1.62, 1.6, scene); K.box(0.06, 0.03, 0.9, 0x8a7357, 1.75, 1.62, 1.6, scene);
  cam.position.set(0.2, 4.4, 5.8); cam.lookAt(0, 2.2, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1, s = Math.sin(ph); st(u); pp.rotation.z = 0.15 * s; pb.position.x = -1.2 + 0.25 * s; pp.position.x = -1.4 + 0.25 * s; rip.forEach((r, i) => r.position.x = -3 + i * 1.2 + 0.2 * Math.sin(ph + i));
    gul.forEach((b, i) => { b.position.set(-3 + 6 * ((u + i * 0.5) % 1), 6.0 + 0.15 * Math.sin(ph * 2 + i), 0.05); b.children.forEach((w, k) => w.rotation.z = (k ? -1 : 1) * (0.3 + 0.25 * Math.sin(ph * 6 + i))); }); }; }
