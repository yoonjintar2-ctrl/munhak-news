// 장면2: 농장 앞 시골길. 소녀(가운데, 진행 방향 +x, rot -π/2-0.3)가 오른쪽 끝 빨간 우체통 쪽으로 힘껏 달리고(팔 흔들기·몸 들썩임), 왼쪽 존(rot π-0.5)이 손목시계를 보며 웃는다. 산울타리·들꽃·전봇대. 배경은 흐르지 않음(제자리 달리기 컷)
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f4f0, fog: [0xeef0ec, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#dcdcca', line: '#c8c8b4', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2222 });
  const road = new THREE.Mesh(new THREE.PlaneGeometry(40, 2.4), K.lam(0xe8e2d2)); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.03, -1.2); scene.add(road);
  L.hedge(K, scene, -10, 10, -3.4, 1.4); L.hedge(K, scene, -10, -5, 1.4, 1.0, 0x8aa47e); L.mailbox(K, scene, 5.6, -1.8, -0.3); L.pole(K, scene, -6.5, -3.0, 5); [[2.2, -2.8], [3.4, -2.7], [-2.6, -2.9], [7.2, -2.6]].forEach(([x, z], i) => L.flower(K, scene, x, z, 0.6 + 0.08 * i));
  const G = K.person(scene, { x: 0.8, z: -1.2, rot: -Math.PI / 2 - 0.3, coat: 0xa8b0c0, outfit: 'vest', sleeve: 0xeceae4, pants: 0x5a6070, hair: 'short', hairC: 0x8a6a4a, eyes: 'wide', brows: 'up', mouth: 'open', scale: 0.66, seed: 22231 });
  const J = K.person(scene, { x: -3.4, z: -0.6, rot: Math.PI - 0.5, coat: 0x6a6458, outfit: 'vest', sleeve: 0xe8e4da, hair: 'cap', hairC: 0x3a3632, eyes: 'smile', brows: 'flat', mouth: 'smile', seed: 22232 });
  const lv = L.leaves(K, scene, 8, [-6, 6, -3, 1], 0x9aa880);
  cam.position.set(0.3, 3.2, 8.2); cam.lookAt(0.3, 1.6, -1.2);
  return (t, ph) => { const s = Math.sin(ph * 4), u = ph / 6.283; if (typeof lv === 'function') lv(u, ph);
    G.pose({ lean: 0.3, bob: 0.08 * Math.abs(s), headPitch: -0.1, armL: { fwd: 0.9 * s, out: 0.1, elbow: 1.3 }, armR: { fwd: -0.9 * s, out: 0.1, elbow: 1.3 } });
    J.pose({ headPitch: 0.35, headYaw: -0.1, armL: { fwd: 0.7, out: -0.1, elbow: 1.5 }, armR: { fwd: 0.6, out: 0.1, elbow: 1.7 } }); }; }
