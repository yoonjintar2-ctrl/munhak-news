// 장면2: 하녀장의 작은 방, 저녁. 탁자 사이 집사(rot -π/2, 오른쪽 하녀장 봄)와 하녀장(rot +π/2, 왼쪽 집사 봄) 코코아 잔. 램프·김·꽃 흔들림
import * as L from './2026-12-25-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0eadc, fog: [0xece6d8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#d8c8ac', line: '#c8b89c', tiles: 5, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2507 });
  L.table(K, scene, 0, -0.6, 2.4, 1.4); L.chair(K, scene, -2.0, -0.6, -Math.PI / 2); L.chair(K, scene, 2.0, -0.6, Math.PI / 2); const lamp = L.oilLamp(K, scene, 0.3, 1.6, -1.0); L.shelf(K, scene, 4.4, -4.0, 2.2); L.paperWin(K, scene, -3.4, 3.6, -4.6, 2.2, 1.8); const pl = L.plant(K, scene, -4.6, -3.6, 0.9);
  const B = K.person(scene, { x: -2.0, z: -0.6, rot: -Math.PI / 2 + 0.25, coat: 0x1a1a1e, outfit: 'suit', hair: 'short', hairC: 0x3a3a3a, eyes: 'narrow', brows: 'flat', mouth: 'small', seed: 25071 });
  const H = K.person(scene, { x: 2.0, z: -0.6, rot: Math.PI / 2 - 0.25, coat: 0x3a3e4a, outfit: 'coat', skirt: 'pencil', skirtC: 0x2e323c, hair: 'bun', hairC: 0x5a4030, eyes: 'smile', brows: 'up', mouth: 'smile', seed: 25072 });
  const c1 = L.cup(K, scene, 0, 0, 0); B.hold('R', c1, { at: [0, -0.1, 0.1] }); const c2 = L.cup(K, scene, 0, 0, 0); H.hold('L', c2, { at: [0, -0.1, 0.1] }); const st = L.steam(K, scene, 0.6, 1.75, -0.4, 0.06, 5); L.cup(K, scene, -0.6, 1.6, -0.3);
  cam.position.set(0.2, 3.4, 7.6); cam.lookAt(0, 2.0, -1.0);
  return (t, ph) => { const u = (ph / 6.283) % 1; const s = Math.sin(ph); st(u); pl.lv.forEach((l, i) => l.rotation.z = 0.05 * Math.sin(ph + i)); lamp(ph);
    B.pose({ headPitch: 0.05, headYaw: 0.1 * s, armR: { fwd: 1.0 + 0.1 * s, out: -0.1, elbow: 1.4 + 0.2 * s }, armL: { fwd: 0.6, elbow: 1.0 } });
    H.pose({ headTilt: 0.12 * s, headYaw: -0.1 * s, lean: 0.05, armL: { fwd: 1.0, out: -0.1, elbow: 1.3 - 0.2 * s }, armR: { fwd: 0.6 + 0.2 * Math.sin(ph * 2), elbow: 0.8 } }); }; }
