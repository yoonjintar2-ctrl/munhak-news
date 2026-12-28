// 「우리들의 행복한 시간」 장면1: 밝은 병실. 침대에 누운 유정(스웨터·긴 머리, 머리 -x), 곁에 선 고모 수녀(진한 옷·흰 깃·머릿수건, rot π-0.85 → 왼쪽 침대 쪽) 손 내밂. 커튼 흔들림·링거 방울·꽃병·창
import * as L from './2026-12-29-lib.js';
export const secs = 3;
export const opts = { bg: 0xf2f2ee, fog: [0xeeeeea, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.05); K.ground(scene, { color: '#e2e2dc', line: '#d4d4ce', tiles: 6, repeat: 6 });
  K.box(30, 12, 0.2, 0xeeeeea, 0, 6, -4.2, scene); L.panel(K, scene, 2.6, 3.6, -4.05, 2.4, 1.8); const cu = L.curtain(K, scene, 4.4, 5.0, -3.9, 3.4, 4, -1, 0xf8f6f0);
  L.bed(K, scene, -0.8, -0.4, 5.2, 0x9a9a96); const Y = L.lying(K, scene, -0.6, 1.4, -0.4, Math.PI / 2, { coat: 0x9aa4b0, outfit: 'sweater', hair: 'long', hairC: 0x161616, eyes: 'closed', brows: 'worried', mouth: 'line', seed: 29061 });
  const IV = L.ivPole(K, scene, -3.9, -1.8); const V = L.vase(K, scene, 3.6, 1.5, -2.6); L.table(K, scene, 3.6, -2.6, 1.2, 0.9);
  const N = K.person(scene, { x: 2.0, z: 1.3, rot: Math.PI - 0.85, coat: 0x2a2a2e, outfit: 'longcoat', skirt: 'long', skirtC: 0x2a2a2e, hair: 'kerchief', hairC: 0x2a2a2e, scarf: 0xf4f2ee, eyes: 'oval', brows: 'worried', mouth: 'small', seed: 29062, scale: 0.92 });
  const drop = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), K.flat(0xb8c8d8)); scene.add(drop);
  cam.position.set(0.2, 3.8, 6.8); cam.lookAt(0.0, 1.8, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; const k = K.win(ph, 0.2, 0.75, 0.12); cu && cu.rotation && (cu.rotation.z = 0.04 * Math.sin(ph)); drop.position.set(-3.6, 2.8 - (u * 3 % 1) * 0.5, -1.8);
    N.pose({ lean: 0.12 * k, headPitch: 0.35, armR: { fwd: 0.4 + 0.7 * k, elbow: 0.3 }, armL: { fwd: 0.3, elbow: 1.2 } }); }; }
