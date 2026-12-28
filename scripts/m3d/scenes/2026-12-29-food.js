// 문학 한술 인동차(정지용 「인동차」): 깊은 산중 작은 방. 화로 불꽃·주전자, 흰 찻잔 인동차 김 오름, 말린 인동 덩굴 묶음(흰·노란 꽃), 구석 무 싹 화분 흔들림, 창호지 창 밖 눈보라
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2ece0, fog: [0xeee8dc, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#dccaa8', line: '#cebc9a', tiles: 5, repeat: 6 });
  K.box(30, 12, 0.2, 0xe8dcc8, 0, 6, -5.0, scene); K.box(4.0, 2.6, 0.25, 0xf6f8f8, 0.4, 3.4, -4.9, scene); [-1, 1].forEach(sd => L.paperWin(K, scene, 0.4 + sd * 3.2, 3.4, -4.8, 2.0, 2.6)); L.pine(K, scene, 0.4, -9, 0.8);
  const sn = []; for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), K.flat(0xffffff)); scene.add(m); sn.push([m, i / 22, -1.4 + (i * 0.37) % 3.8]); }
  L.soban(K, scene, -0.2, 0.4, 1.3); const B = L.brazier(K, scene, 1.9, 0, 0.6); L.kettle(K, scene, 1.9, 0.5, 0.6); const cupG = L.teacup(K, scene, -0.3, 0.98, 0.5); L.teacup(K, scene, 0.45, 0.98, 0.15); L.vines(K, scene, -0.6, 0.98, -0.2, 0.3);
  const SP = L.sproutPot(K, scene, -3.4, 0, -2.6); L.jar(K, scene, 3.8, -3.2, 0.7); L.okgwe(K, scene, -4.6, -3.6, 0.2);
  const st = L.steam(K, scene, -0.3, 1.3, 0.5, 0.08, 6); const st2 = L.steam(K, scene, 2.15, 1.0, 0.6, 0.06, 4);
  cam.position.set(0.2, 2.9, 4.4); cam.lookAt(0.2, 1.4, -0.8);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); st2((u + 0.5) % 1); B.update(ph);
    sn.forEach(([m, k, x]) => { const q = (u + k) % 1; m.position.set(x + 1.4 * q, 5.0 - q * 3.8, -7 - (k * 3) % 2); });
    SP.sp.forEach((l, i) => l.rotation.x = 0.12 * Math.sin(ph * 2 + i)); }; }
