// 이태준 「돌다리」 대표: 개울(화면 쪽으로 흐름)을 가로지르는 돌다리. 아버지(왼쪽)가 허리 굽혀 돌을 고치고 아들(오른쪽 둑)이 가방 들고 바라봄(rot +π/2 = 왼쪽)
import { grp, ball, thatch, bare, stream, snowfall, steam, bike, bright, whiten } from './2026-12-16-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f0ea, fog: [0xeeece6, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.8);
  K.backdrop(scene, { kind: 'country', seed: 1603 }); K.ground(scene, { color: '#e4dfd0', line: '#dad5c6', tiles: 5, repeat: 5 });
  const st = stream(K, scene, 0.4, 3.0); thatch(K, scene, -5.2, -6.5, 1, 0.3); thatch(K, scene, 5.6, -8.5, 0.9, -0.3); const tr = bare(K, scene, 5.4, -3.2, 1.2);
  // 돌다리: 앞뒤(z)로 개울을 건넘
  const br = grp(K, scene, 0, 0, 0.4, Math.PI / 2 - 0.5); [-1.3, 0, 1.3].forEach(x => K.box(0.55, 0.55, 1.5, 0x8a867e, x, 0.27, 0, br)); [-1.75, -0.55].forEach((x, i) => K.box(1.15, 0.24, 1.6, i ? 0xb5b2a9 : 0xcac7be, x, 0.67, 0, br)); const slab = K.box(1.2, 0.24, 1.6, 0xd6d3ca, 0.7, 0.67, 0, br); K.box(1.1, 0.24, 1.6, 0xb5b2a9, 1.9, 0.67, 0, br);
  for (let i = 0; i < 12; i++) { const a = i * 2.4; ball(K, scene, 0.22 + (i % 3) * 0.09, 0xa8a59d, -5.5 + i * 1.0, 0.1, i % 2 ? 2.15 : -1.3, 1.2, 0.7, 1); }
  for (let i = 0; i < 5; i++) ball(K, scene, 0.3, 0xc6c3ba, -4.0 + (i % 3) * 0.55, 0.2 + (i > 2 ? 0.4 : 0), -1.9 - (i % 2) * 0.3, 1.2, 0.8, 1);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const s = K.inked(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.8, 7), K.lam(0xc9bf9f)), 40); s.position.set(0.8 + i * 0.95, 0.4, -4.4 - r * 1.2); scene.add(s); } // 볏단
  const F = K.person(scene, { x: -1.5, z: 1.0, rot: -Math.PI / 2 - 0.5, coat: 0xf2f0ea, outfit: 'jeogori', pants: 0xbcb9b1, hair: 'topknot', hairC: 0x55534e, beard: 'beard', eyes: 'oval', brows: 'thick', mouth: 'line', seed: 16031 });
  whiten(K, F); const bar = K.cyl(0.05, 0.05, 2.6, 0x2e2e2c, 0, 0, 0, null, 6); F.hold('R', bar, { at: [0, -0.3, -0.1], rot: [-0.5, 0, 0.1] });
  const S = K.person(scene, { x: 3.1, z: 0.0, rot: Math.PI / 2 + 0.75, coat: 0x2e2e2c, outfit: 'longcoat', hair: 'fedora', eyes: 'wide', brows: 'stern', mouth: 'small', scarf: 0xc6c3ba, seed: 16032 });
  const bag = K.box(0.35, 0.5, 0.8, 0x55493a, 0, 0, 0); S.hold('R', bag, { at: [0, -0.35, 0] });
  const bird = K.bird(scene, { cx: 1, cy: 7, cz: -12, rx: 5, rz: 2, s: 0.8 });
  cam.position.set(0.4, 3.0, 8.6); cam.lookAt(0.6, 1.6, -0.6);
  return (t, ph) => { st(t / 3); const w = 0.5 + 0.5 * Math.sin(ph); F.pose({ lean: -0.55 - 0.1 * w, headPitch: 0.1, armR: { fwd: 1.2 + 0.15 * w, elbow: 0.3 }, armL: { fwd: 1.3 + 0.15 * w, out: -0.1, elbow: 0.3 } }); slab.rotation.z = 0.06 * w;
    S.pose({ headPitch: -0.05 + 0.06 * Math.sin(ph), headYaw: 0.1, armL: { fwd: 0.2, elbow: 0.4 }, armR: { fwd: 0.05, elbow: 0.1 } }); tr.rotation.z = 0.02 * Math.sin(ph); bird.update(ph); }; }
