// 「눈길」 대표: 새벽 눈 덮인 산길. 어머니(앞치마·긴치마·머릿수건, rot π-0.25)와 학생 아들(진한 외투·모자, rot π+0.2)이 카메라 쪽으로 나란히 걸어 내려옴(제자리 걸음). 뒤로 발자국, 눈 쌓인 소나무·초가·내리는 눈
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f2ee, fog: [0xeeeeea, 28, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#f4f4f0', line: '#e2e4e2', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2901 });
  L.pine(K, scene, -4.6, -3.0, 1.1); L.pine(K, scene, 4.8, -4.2, 1.2); L.pine(K, scene, -6.4, -6.0, 0.9); L.bare(K, scene, 3.6, -1.4, 0.8); L.thatch(K, scene, -1.5, -12, 0.7, 0.2); L.stone(K, scene, 2.6, 1.0, 0.4); L.stone(K, scene, -2.8, 0.4, 0.35);
  L.footprints(K, scene, -0.2, -0.6, -0.4, -7.5, 12); L.footprints(K, scene, 1.2, 1.6, -0.4, -7.5, 12);
  const M = K.person(scene, { x: -0.7, z: 0.6, rot: Math.PI - 0.15, coat: 0x9a8a78, outfit: "apron", skirt: "long", skirtC: 0x3a3634, hair: 'kerchief', hairC: 0xf2f0ea, eyes: 'narrow', brows: 'worried', mouth: 'line', seed: 29011, scale: 0.94 });
  const S = K.person(scene, { x: 0.9, z: 0.5, rot: Math.PI + 0.15, coat: 0x2e3238, outfit: 'longcoat', hair: 'cap', hairC: 0x1a1a1a, scarf: 0xd8d4c8, eyes: 'oval', brows: 'flat', mouth: 'small', seed: 29012 });
  const sn = L.snowfall(K, scene, 120, [-7, 7, -6, 5]); const b1 = K.bird(scene, { cx: 0, cy: 9, cz: -14, rx: 6, rz: 2, s: 0.7 });
  cam.position.set(0.3, 3.3, 8.6); cam.lookAt(0.2, 2.1, -0.8);
  return (t, ph) => { const u = (ph / 6.283) % 1; sn(u, 0.8); b1.update(ph); const w = Math.sin(ph * 2);
    M.pose({ bob: 0.04 * Math.abs(w), headPitch: 0.2, headYaw: 0.25 + 0.1 * Math.sin(ph), armL: { fwd: 0.3 * w, elbow: 0.4 }, armR: { fwd: 0.6, out: 0.1, elbow: 1.2 } });
    S.pose({ bob: 0.04 * Math.abs(w), headPitch: 0.1, headYaw: -0.1, armL: { fwd: -0.3 * w, elbow: 0.3 }, armR: { fwd: 0.3 * w, elbow: 0.3 } }); }; }
