// 「갯마을」 대표: 갯바위 바닷가, 해순(rot -0.4, 오른쪽 안쪽 바다를 봄)이 망사리를 옆에 들고 바다를 바라보고, 왼쪽 뒤 늙은 아낙(rot π/2-0.3)이 그물을 손질. 엎어 둔 배·초가·갈매기
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xf0f2f2, fog: [0xeceeee, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0); K.ground(scene, { color: '#e2dccc', line: '#d4ccb8', tiles: 4, repeat: 6 }); K.backdrop(scene, { kind: 'shore', seed: 2301 });
  const sea = L.seaWater(K, scene, -3.5); L.rock(K, scene, 4.6, -4.2, 1.3); L.rock(K, scene, -1.5, -5.2, 0.8); L.boatUp(K, scene, -6.4, -2.6, 0.3, 0.8); L.thatch(K, scene, -9, -9, 1.0, 0.3); L.thatch(K, scene, -4, -11, 0.9, -0.2);
  const N = L.net(K, scene, -4.6, 0, -0.8, 2.6, 1.4, 0.3);
  const H = K.person(scene, { x: 1.4, z: 0.4, rot: -Math.PI / 2 - 0.45, coat: 0xf3efe6, outfit: 'jeogori', skirt: 'chima', skirtC: 0x6a7480, hair: 'kerchief', hairC: 0xf8f6f0, eyes: 'oval', brows: 'worried', mouth: 'small', seed: 23011 });
  L.mangsari(K, scene, 2.5, 0, 1.4);
  const A = K.person(scene, { x: -3.6, z: 0.4, rot: Math.PI - 0.3, coat: 0x8a8a7e, outfit: 'apron', skirt: 'long', skirtC: 0x5e5a52, hair: 'kerchief', hairC: 0xe8e4da, eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 23012 });
  const b1 = K.bird(scene, { cx: 2, cy: 7, cz: -10, rx: 5, rz: 2, s: 0.8 });
  cam.position.set(-0.4, 3.6, 11.5); cam.lookAt(-0.6, 1.9, -1.5);
  return (t, ph) => { const s = Math.sin(ph); sea.update(ph); b1.update(ph); N.n.rotation.x = 0.04 * s;
    H.pose({ headYaw: 0.1 * s, headPitch: -0.05, headTilt: 0.06 * s, armL: { fwd: 0.1, out: 0.2, elbow: 0.3 }, armR: { fwd: 0.5 + 0.15 * s, out: 0.1, elbow: 1.2 } });
    A.pose({ headPitch: 0.3, lean: 0.12, armL: { fwd: 1.0 + 0.2 * Math.sin(ph * 2), out: 0.1, elbow: 0.8 }, armR: { fwd: 1.0 - 0.2 * Math.sin(ph * 2), out: 0.1, elbow: 0.8 } }); }; }
