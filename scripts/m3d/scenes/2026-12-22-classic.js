// 「크리스마스 선물」 대표: 셋방 벽 거울 앞, 델라(rot -0.5, 오른쪽 안쪽 거울을 봄)가 무릎까지 닿는 갈색 머리를 풀어 내리고 한 줌 받쳐 든다. 낡은 소파·작은 전나무·동전·성에 낀 창
import * as L from './2026-12-22-lib.js';
export const secs = 3;
export const opts = { bg: 0xeceae4, fog: [0xe8e6e0, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d8cfc0', line: '#c4b8a4', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'room', seed: 2201 });
  L.mirror(K, scene, 3.2, 2.6, -1.0, 1.3, 3.0, -Math.PI / 2 + 0.25); L.sofa(K, scene, -3.6, -3.4, 3.4, 0.25); L.firTree(K, scene, 5.0, 0, -4.8, 1.3); L.table(K, scene, -0.6, -4.6, 1.8, 1.0); L.coins(K, scene, -0.6, 1.56, -4.5, 11); L.oilLamp(K, scene, -1.2, 1.56, -4.7);
  const cur = L.curtain(K, scene, 6, 5, -6.5, 3.6, 3, 1);
  const D = K.person(scene, { x: 0.9, z: -0.6, rot: -Math.PI / 2 - 0.55, coat: 0x8a9aa6, outfit: 'vest', sleeve: 0xf3efe6, skirt: 'long', skirtC: 0x5e5a66, hair: 'long', hairC: 0x6a4630, eyes: 'oval', brows: 'worried', mouth: 'small', seed: 22011 });
  const hair = new THREE.Group(); D.torso.add(hair); const hm = K.lam(0x6a4630); [[-0.25, 0], [0, -0.05], [0.25, 0]].forEach(([a, b]) => { const m = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.4, 0.16), hm), 40); m.position.set(a, -0.4, 0.38 + b); hair.add(m); });
  const lock = K.inked(new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.9, 0.1), hm), 40); D.hold('R', lock, { at: [0, 0.2, 0.05] });
  const mo = K.motes(scene, { n: 10, box: [8, 5, 4], z0: -1, size: 0.05 });
  cam.position.set(-1.6, 3.4, 6.4); cam.lookAt(1.2, 2.4, -1.0);
  return (t, ph) => { const s = Math.sin(ph); if (typeof mo === 'function') mo(t, ph); hair.rotation.x = 0.03 * s;
    D.pose({ headYaw: -0.15 + 0.1 * s, headPitch: 0.05, headTilt: 0.08 * s, armR: { fwd: 1.2 + 0.1 * s, out: 0.25, elbow: 1.2 }, armL: { fwd: 0.2, out: 0.1, elbow: 0.4 } }); }; }
