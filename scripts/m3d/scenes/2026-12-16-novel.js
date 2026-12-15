// 이상 「봉별기」: 여관방의 밤. 소반 사이에 금홍(왼쪽, 은수저로 장단)과 사내(오른쪽, 술잔). 등잔·초승달
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0eee7, fog: [0xecebe4, 25, 80] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 1.15);
  K.backdrop(scene, { kind: 'room', seed: 1602 }); K.ground(scene, { color: '#dcd4c0', line: '#d0c8b4', tiles: 4, repeat: 4 }); K.box(16, 9, 0.2, 0xe9e5d9, 0, 4.5, -3, scene);
  K.box(2.6, 2.2, 0.06, 0x6e7072, 0.2, 3.1, -2.88, scene); const moon = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.09, 8, 24, Math.PI * 1.1), K.flat(0xffffff)); moon.position.set(0.6, 3.5, -2.82); moon.rotation.z = -1.2; scene.add(moon); [-1.1, 0.2, 1.5].forEach(x => K.box(0.07, 2.2, 0.08, 0x45443f, x, 3.1, -2.82, scene)); [2.0, 4.2].forEach(y => K.box(2.7, 0.08, 0.1, 0x45443f, 0.2, y, -2.82, scene));
  K.box(2.0, 1.3, 0.8, 0x6e6452, -3.8, 0.65, -2.3, scene); [0.4, 0.9].forEach(y => K.box(0.3, 0.1, 0.06, 0xd8d6ce, -3.8, y, -1.87, scene)); [0, 1, 2].forEach(i => K.box(1.7, 0.28, 0.7, [0xeeece6, 0xa8a59d, 0xd8d6ce][i], -3.8, 1.46 + i * 0.29, -2.3, scene)); // 반닫이·이불
  K.box(1.0, 3.0, 0.1, 0xf6f4ee, 3.9, 1.9, -2.85, scene); K.line([[3.6, 2.9, -2.78], [4.0, 2.1, -2.78], [3.8, 1.3, -2.78]], scene); // 족자
  K.cyl(0.85, 0.85, 0.09, 0x55493a, 0, 0.85, 0.2, scene, 8); [[-.5, -.2], [.5, -.2], [-.5, .6], [.5, .6]].forEach(([x, z]) => K.cyl(0.05, 0.07, 0.8, 0x45443f, x, 0.42, z, scene, 6));
  K.cyl(0.14, 0.2, 0.5, 0xf2f0ea, 0.25, 1.15, 0.0, scene, 12); K.cyl(0.05, 0.08, 0.2, 0xf2f0ea, 0.25, 1.48, 0.0, scene, 10); [[-0.35, 0.0], [-0.1, 0.6]].forEach(([x, z]) => K.cyl(0.2, 0.14, 0.12, 0xeceae4, x, 0.96, z, scene, 14));
  K.cyl(0.06, 0.2, 1.2, 0x2e2e2c, 1.7, 0.6, -1.5, scene, 10); K.cyl(0.2, 0.1, 0.12, 0x45443f, 1.7, 1.25, -1.5, scene, 12); const fl = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 8), K.flat(0xffffff)); fl.position.set(1.7, 1.48, -1.5); scene.add(fl);
  const G = K.person(scene, { x: -1.7, z: 0.2, rot: -Math.PI / 2 - 0.55, coat: 0x8a867e, outfit: 'jeogori', skirt: 'chima', skirtC: 0x2e2e2c, hair: 'bun', eyes: 'closed', brows: 'up', mouth: 'open', seed: 16021 });
  const sp = new THREE.Group(); K.cyl(0.025, 0.025, 0.8, 0xe8e6e0, 0, 0, 0, sp, 6); ball(K, sp, 0.1, 0xe8e6e0, 0, -0.42, 0, 1, 1.2, 0.4); G.hold('R', sp, { at: [0, -0.3, 0], rot: [0.3, 0, 0] });
  const M = K.person(scene, { x: 1.75, z: 0.3, rot: Math.PI / 2 + 0.55, coat: 0x45443f, outfit: 'vest', sleeve: 0xf2f0ea, hair: 'curly', beard: 'mustache', eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 16022 });
  const cup = K.cyl(0.13, 0.09, 0.15, 0xf8f7f2, 0, 0, 0, null, 12); M.hold('L', cup, { at: [0, -0.12, -0.12] });
  cam.position.set(0, 3.1, 6.4); cam.lookAt(0, 1.75, -0.4);
  return (t, ph) => { G.pose({ bob: -1.25, headTilt: 0.14 * Math.sin(ph), headPitch: -0.12, armR: { fwd: 0.75 + 0.16 * Math.abs(Math.sin(ph * 3)), elbow: 0.7 }, armL: { fwd: 0.4, elbow: 0.9 } });
    M.pose({ bob: -1.35, headPitch: 0.16, headTilt: 0.06 * Math.sin(ph), armL: { fwd: 0.75 + 0.08 * Math.sin(ph), elbow: 1.3 }, armR: { fwd: 0.4, out: 0.1, elbow: 0.8 } }); fl.scale.y = 1 + 0.25 * Math.sin(ph * 4); fl.rotation.z = 0.12 * Math.sin(ph * 3); }; }
