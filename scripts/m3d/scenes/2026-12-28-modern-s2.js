// 장면2: 1970년대 생선 가게 앞. 아버지(앞치마, rot π-0.6 카메라 쪽, 오른쪽 아들 봄) 팔짱, 아들(기타 케이스 멤, rot π+0.5, 고개 숙임). 생선 상자·얼음, 처마등 흔들림, 새
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0ede6, fog: [0xece9e2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e0dacb', line: '#d2ccbd', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2812 });
  L.shop(K, scene, -0.4, -4.0, 7, 0, 0xe0d8c8, 0x5a6a7a); const f1 = L.fishCrate(K, scene, -2.6, 0.6, -2.4); const f2 = L.fishCrate(K, scene, -1.0, 0.6, -2.5, 0.1); K.box(4.2, 0.6, 1.2, 0x9a8a70, -1.8, 0.3, -2.4, scene); const bg = new THREE.Group(); scene.add(bg); L.bike(K, bg); bg.position.set(4.6, 0, -2.6);
  const lt = L.lantern(K); lt.position.set(1.6, 3.4, -2.6); scene.add(lt); const b1 = K.bird(scene, { cx: 2, cy: 7, cz: -10, rx: 4, rz: 1.5, s: 0.6 });
  const P = K.person(scene, { x: -1.4, z: 0.4, rot: Math.PI - 0.55, coat: 0xd8d4cc, outfit: 'apron', hair: 'bald', beard: 'mustache', eyes: 'narrow', brows: 'thick', mouth: 'frown', seed: 28131 });
  const S = K.person(scene, { x: 1.2, z: 0.6, rot: Math.PI + 0.55, coat: 0x3e4650, outfit: 'longcoat', hair: 'long', hairC: 0x141414, eyes: 'closed', brows: 'worried', mouth: 'line', seed: 28132 });
  const gc = L.guitarCase(K); S.torso.add(gc); gc.position.set(0.1, 0.1, 0.45); gc.rotation.z = 0.3;
  cam.position.set(0.2, 3.3, 8.6); cam.lookAt(0.0, 2.1, -1.0);
  return (t, ph) => { const s = Math.sin(ph); lt.rotation.z = 0.08 * s; b1.update(ph); [...f1, ...f2].forEach((m, i) => m.rotation.y = 0.05 * Math.sin(ph * 2 + i));
    P.pose({ headYaw: -0.5, headPitch: -0.05 * s, armL: { fwd: 0.5, out: -0.2, elbow: 1.5 }, armR: { fwd: 0.5, out: -0.2, elbow: 1.5 } });
    S.pose({ headPitch: -0.4 - 0.08 * s, headYaw: 0.3, armL: { fwd: 0.6, out: 0.1, elbow: 1.8 }, armR: { fwd: 0.1, elbow: 0.3 } }); }; }
