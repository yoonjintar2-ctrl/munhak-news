// 「나미야 잡화점의 기적」 대표: 밤, 셔터 내린 낡은 잡화점 앞. 청년 셋(카메라 쪽 rot π±, 두리번거림), 가운데 청년 손전등. 전신주·자전거·고양이 대신 새, 처마등 흔들림
import * as L from './2026-12-28-lib.js';
export const secs = 3;
export const opts = { bg: 0xdedcd6, fog: [0xdad8d2, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d0ccc0', line: '#c2beb2', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'town', seed: 2811, night: true });
  L.shutterShop(K, scene, 0, -4.4, 7); L.utilPole(K, scene, 5.2, -2.4); L.plant(K, scene, -4.2, -2.6, 0.9); L.mailbox(K, scene, 3.6, -2.8, 0); const lt = L.lantern(K); lt.position.set(-2.6, 3.9, -2.8); scene.add(lt);
  const A = K.person(scene, { x: -1.9, z: 0.2, rot: Math.PI + 0.5, coat: 0x4a5058, outfit: 'longcoat', hair: 'curly', hairC: 0x1a1a1a, eyes: 'wide', brows: 'worried', mouth: 'small', seed: 28111 });
  const S = K.person(scene, { x: 0.1, z: 0.6, rot: Math.PI, coat: 0x8a8478, outfit: 'sweater', hair: 'short', hairC: 0x141414, eyes: 'narrow', brows: 'stern', mouth: 'line', seed: 28112 });
  const H = K.person(scene, { x: 2.0, z: 0.1, rot: Math.PI - 0.5, coat: 0x6a7a6a, outfit: 'vest', sleeve: 0xd8d4c8, hair: 'cap', hairC: 0x2a2a2a, eyes: 'oval', brows: 'up', mouth: 'open', seed: 28113, scale: 0.97 });
  const F = L.flashlight(K); S.hold('R', F.g, { at: [0, -0.2, 0.1], rot: [-1.3, 0, 0] });
  cam.position.set(0.4, 3.3, 9.0); cam.lookAt(0.2, 2.3, -1.4);
  return (t, ph) => { const s = Math.sin(ph); lt.rotation.z = 0.08 * s; F.b.material.opacity = 0.3 + 0.08 * Math.sin(ph * 2);
    A.pose({ headYaw: 0.6 * s, armL: { fwd: 0.3, elbow: 1.4 }, armR: { fwd: 0.3, elbow: 1.4 } });
    S.pose({ headYaw: -0.3 * Math.sin(ph + 1), torsoYaw: 0.15 * s, armR: { fwd: 0.9 + 0.2 * s, out: -0.1, elbow: 0.3 }, armL: { fwd: 0.1, elbow: 0.4 } });
    H.pose({ headYaw: -0.5 * Math.sin(ph + 2), headPitch: 0.1, armR: { fwd: 0.5, out: 0.3, elbow: 1.0 }, armL: { fwd: 0.2, elbow: 0.5 } }); }; }
