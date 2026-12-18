// 장면1: 망고나무에 기댄 사다리 위의 노의사(나무 쪽 -z 를 보며 오른팔을 위로 뻗음), 가지 끝 앵무새 퍼덕, 아래 마당의 하녀(놀라 두 손 듦, 카메라 쪽 rot π-0.4)
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, candle, curtain, chair, scroll, pole, jige, rafter, stone, tuft, soban, flag, parrot, ladder, violin, corn } from './2026-12-19-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.95); K.ground(scene, { color: '#ece4d0', line: '#d8ccb0', tiles: 6, repeat: 6 });
  K.box(26, 7, 0.4, 0xf1ece0, 0, 3.5, -6, scene); for (let i = 0; i < 4; i++) { const x = -9 + i * 6; K.box(2.4, 4.2, 0.1, 0xd6cdb9, x, 2.6, -5.75, scene); const a = new THREE.Mesh(new THREE.CircleGeometry(1.2, 20, 0, Math.PI), K.lam(0xd6cdb9)); a.position.set(x, 4.7, -5.74); scene.add(a); } K.box(26, 0.5, 0.6, 0xbfb39a, 0, 7.1, -5.8, scene);
  const tr = grp(K, scene, 1.2, 0, -3.4); K.cyl(0.45, 0.65, 6, 0x7d6448, 0, 3, 0, tr, 10); const br = K.cyl(0.1, 0.2, 4.4, 0x7d6448, -2.0, 6.6, 0.8, tr, 7); br.rotation.z = 1.2; const cr = []; [[0.6, 9.6, 0, 3.0], [-1.6, 9.2, 0.3, 2.0], [2.8, 8.8, 0, 2.4], [1.0, 10.6, -0.5, 1.8]].forEach(([x, y, z, r]) => cr.push(ball(K, tr, r, 0x9fae8c, x, y, z, 1.2, 0.75, 1))); [[-1.5, 6.6], [1.8, 6.4], [0.5, 6.9], [-2.6, 7.1]].forEach(([x, y]) => ball(K, tr, 0.22, 0xd9c98e, x, y, 1.2, 0.8, 1.1, 0.8));
  const ld = ladder(K, scene, -0.4, -1.0, 6.4, 0.32); const up = grp(K, scene, -0.4, 4.4, -2.2);
  const D = K.person(up, { x: 0, z: 0, rot: 0.55, coat: 0x55493a, outfit: 'vest', sleeve: 0xf3f1ea, pants: 0x6e6a5e, hair: 'bald', beard: 'beard', eyes: 'wide', brows: 'up', mouth: 'open', seed: 19061 }); D.root.scale.setScalar(0.92);
  const pr = parrot(K, scene, -2.5, 7.4, -1.8, 0.6);
  const M = K.person(scene, { x: 3.2, z: 1.6, rot: Math.PI - 0.5, coat: 0x6e6a5e, outfit: 'apron', skirt: 'pleat', skirtC: 0x55534e, hair: 'kerchief', eyes: 'wide', brows: 'up', mouth: 'open', seed: 19062 }); K.box(0.9, 1.3, 0.04, 0xf2f0ea, 0, 1.6, -0.62, M.root);
  [[-5, 0.6], [5.8, -1.0], [-6.6, -2.8]].forEach(([x, z]) => { K.cyl(0.6, 0.45, 1.0, 0xb59a74, x, 0.5, z, scene, 14); for (let j = 0; j < 7; j++) { const l = K.box(1.3, 0.04, 0.25, 0x7f9463, x, 1.3, z, scene); l.rotation.y = j * 0.9; l.rotation.z = 0.5; } });
  const bc = grp(K, scene, 4.8, 4.4, -5.4); K.cyl(0.6, 0.6, 1.4, 0xffffff, 0, 0, 0, bc, 12).material.wireframe = true;
  cam.position.set(-0.2, 4.9, 9.0); cam.lookAt(-0.2, 4.9, -2);
  return (t, ph) => { const s = Math.sin(ph); pr.flap(0.6 + 0.6 * Math.sin(ph * 6)); pr.g.position.y = 7.4 + 0.1 * Math.sin(ph * 6); cr.forEach((m, i) => m.rotation.z = 0.03 * Math.sin(ph + i)); ld.rotation.z = 0.02 * Math.sin(ph * 2);
    D.pose({ lean: -0.05, headPitch: 0.35, headYaw: 0.35, armR: { fwd: 2.5 + 0.12 * s, out: -0.2, elbow: 0.1 }, armL: { fwd: 1.2, out: 0.1, elbow: 0.6 } });
    M.pose({ headPitch: 0.35, headYaw: -0.3, armL: { fwd: 2.0 + 0.2 * s, out: 0.3, elbow: 0.5 }, armR: { fwd: 2.0 + 0.2 * Math.sin(ph + 1), out: 0.3, elbow: 0.5 } }); }; }
