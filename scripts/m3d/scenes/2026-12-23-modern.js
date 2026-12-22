// 「남한산성」 대표: 눈 덮인 산성 성벽 앞, 관복 차림 두 신하(왼쪽 최명길 rot -π/2+0.4, 오른쪽 김상헌 rot π/2-0.4)가 서로 마주 보고 맞선다. 뒤 털모자 병사가 창을 들고 섰다. 성가퀴·깃발·흩날리는 눈
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f2f0, fog: [0xeeeeec, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#f4f4f2', line: '#e4e4e0', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2341, near: false });
  L.fortWall(K, scene, -12, 12, -3.4, 2.6); const fl = L.flag(K, scene, 4.6, 3.6, -3.8, 1.6, 1.0, 0x8a5a4a); K.cyl(0.05, 0.05, 3.2, 0x55493a, 3.8, 3.4, -3.8, scene, 6); L.pine(K, scene, -7.5, -6, 1.0, 0x9a9e90);
  const C = K.person(scene, { x: -1.6, z: 0, rot: -Math.PI / 2 + 0.45, coat: 0x4a5a6a, outfit: 'durumagi', hair: 'gat', hairC: 0x1e1e1e, eyes: 'narrow', brows: 'worried', mouth: 'line', beard: 'goatee', seed: 23411 });
  const G = K.person(scene, { x: 1.6, z: 0, rot: Math.PI / 2 - 0.45, coat: 0x6a3a3a, outfit: 'durumagi', hair: 'gat', hairC: 0x1e1e1e, eyes: 'narrow', brows: 'stern', mouth: 'frown', beard: 'beard', seed: 23412 });
  const S = K.person(scene, { x: 3.0, z: -1.9, rot: -0.3, coat: 0x8a8070, outfit: 'coat', hair: 'fedora', hairC: 0x5a4a3a, eyes: 'dot', brows: 'flat', mouth: 'line', scale: 0.95, seed: 23413 });
  const sp = K.cyl(0.04, 0.04, 3.4, 0x55493a, 0, 0, 0, new THREE.Group()); S.hold('R', sp.parent, { at: [0, 0, 0] });
  const sn = L.snowfall(K, scene, 40, [-9, 9, -4, 3]);
  cam.position.set(0.2, 3.0, 8.6); cam.lookAt(0.2, 2.0, -1.0);
  return (t, ph) => { const s = Math.sin(ph), u = ph / 6.283; sn(u, 0); if (fl && fl.rotation) fl.rotation.y = 0.1 * s;
    C.pose({ headPitch: 0.05, lean: 0.05, armL: { fwd: 0.9 + 0.3 * K.win(ph, 0.5, 2.5, 0.3), out: 0.2, elbow: 0.8 }, armR: { fwd: 0.2, out: 0.1, elbow: 0.4 } });
    G.pose({ headPitch: -0.08, headYaw: 0.08 * s, armR: { fwd: 1.3 * K.win(ph, 3.4, 5.6, 0.3) + 0.2, out: 0.1, elbow: 0.4, point: true }, armL: { fwd: 0.1, out: 0.1, elbow: 0.3 } });
    S.pose({ headYaw: 0.3 + 0.2 * s, armR: { fwd: 0.5, out: 0.15, elbow: 1.4 }, armL: { fwd: 0.1, out: 0.1, elbow: 0.2 } }); }; }
