// 장면1: 저수지 둑길. 양복 최 사장(왼쪽, rot -π/2-0.35, 오른쪽·카메라 쪽)이 완장을 내밀고, 종술(오른쪽, rot π/2+0.35, 왼쪽·카메라 쪽)이 두 손으로 받으며 눈을 반짝임. 뒤 버드나무·검은 승용차(정지)·물결
import * as L from './2026-12-24-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0f2ee, fog: [0xeceeea, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#dcd8c4', line: '#cec8b0', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'shore', seed: 2451 });
  const sea = L.seaWater(K, scene, -4.0, 0xb8c6c8, 12); L.sedan(K, scene, -4.6, -2.6, 0.2); const wl = L.bare(K, scene, 4.8, -3.2, 1.2); const rd = L.reeds(K, scene, 6.4, -1.4, 8);
  const C = K.person(scene, { x: -1.7, z: 0.4, rot: -Math.PI / 2 - 0.35, coat: 0x2e3238, outfit: 'suit', hair: 'bald', hairC: 0x3a3a3a, eyes: 'narrow', brows: 'flat', mouth: 'smile', beard: 'mustache', scale: 1.05, seed: 24511 });
  const J = K.person(scene, { x: 1.5, z: 0.4, rot: Math.PI / 2 + 0.35, coat: 0x4a5040, outfit: 'longcoat', hair: 'short', hairC: 0x1e1e1e, eyes: 'wide', brows: 'up', mouth: 'open', seed: 24512 });
  const band = L.grp(K, scene, 0, 0, 0); K.box(0.5, 0.14, 0.05, 0xf2eee2, 0, 0, 0, band); K.box(0.5, 0.04, 0.055, 0xa83a30, 0, 0, 0, band); C.hold('R', band, { at: [0, -0.12, 0.05], rot: [0, 0, 0] });
  const b1 = K.bird(scene, { cx: 1, cy: 7, cz: -12, rx: 5, rz: 2, s: 0.8 });
  cam.position.set(0.2, 3.4, 8.0); cam.lookAt(0, 2.1, -0.6);
  return (t, ph) => { const s = Math.sin(ph); sea.update(ph); rd.update(ph); b1.update(ph);
    C.pose({ headPitch: 0.05, lean: -0.05, armR: { fwd: 1.25 + 0.08 * s, out: -0.1, elbow: 0.3 }, armL: { fwd: 0.1, out: 0.2, elbow: 0.5 } });
    J.pose({ lean: 0.15, headPitch: 0.12, bob: 0.03 * Math.abs(s), armL: { fwd: 1.0 + 0.15 * s, out: -0.15, elbow: 0.7 }, armR: { fwd: 1.0 + 0.15 * s, out: -0.15, elbow: 0.7 } }); }; }
