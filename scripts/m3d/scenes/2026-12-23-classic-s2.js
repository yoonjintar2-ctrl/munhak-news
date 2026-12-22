// 장면2: 바람 부는 저녁 모래밭. 아낙 셋(모두 바다 -z 쪽을 봄, 카메라 비스듬히 뒤)이 먼바다를 가리키며 배를 기다린다. 머릿수건·치맛자락 흔들림, 엎어 둔 배·장대
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xdedfe0, fog: [0xd8dadb, 28, 85] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 0.95); K.ground(scene, { color: '#d8d2c2', line: '#ccc4b0', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'shore', seed: 2321 });
  const sea = L.seaWater(K, scene, -4, 0xa8b4ba, 24); L.boatUp(K, scene, 5.4, 1.2, -0.4, 0.8); L.pole(K, scene, -5.6, -1.2, 4.5); L.rock(K, scene, -6.4, -4.2, 0.9);
  const W = [[-2.2, 0, 0.2, 0xf0ece2, 'jeogori', 'chima', 0x5e6672, 'worried', 'frown'], [0, -0.4, -0.1, 0xb8b0a0, 'apron', 'long', 0x55524c, 'stern', 'line'], [2.0, 0.1, -0.3, 0xe8e2d4, 'jeogori', 'tiered', 0x6e6a7a, 'worried', 'open']].map(([x, z, r, c, o, sk, skc, br, mo], i) => K.person(scene, { x, z, rot: r, coat: c, outfit: o, skirt: sk, skirtC: skc, hair: 'kerchief', hairC: 0xfbfaf6, brows: br, mouth: mo, eyes: 'narrow', seed: 23210 + i }));
  const scarf = W.map(P => { const m = K.box(0.5, 0.06, 0.25, 0xfbfaf6, 0.2, 0, 0.3, new THREE.Group()); P.headG.add(m.parent); m.parent.position.set(0, 0.2, 0.35); return m.parent; });
  cam.position.set(3.2, 3.0, 7.4); cam.lookAt(-0.2, 1.8, -3.0);
  return (t, ph) => { const s = Math.sin(ph * 2); sea.update(ph); scarf.forEach((g, i) => g.rotation.y = 0.4 + 0.3 * Math.sin(ph * 2 + i));
    W[0].pose({ headPitch: -0.1, headYaw: 0.2, armR: { fwd: 1.9, out: 0.1, elbow: 0.1, point: true }, armL: { fwd: 0.6, out: 0.1, elbow: 1.6 } });
    W[1].pose({ headYaw: -0.4 + 0.25 * Math.sin(ph), headPitch: -0.05, armL: { fwd: 1.2, out: 0.1, elbow: 1.8 }, armR: { fwd: 1.2, out: 0.1, elbow: 1.8 } });
    W[2].pose({ headPitch: -0.15, bob: 0.04 * Math.abs(s), armL: { fwd: 0.4 + 0.3 * s, out: 0.3, elbow: 0.6 }, armR: { fwd: 0.4 - 0.3 * s, out: 0.3, elbow: 0.6 } }); }; }
