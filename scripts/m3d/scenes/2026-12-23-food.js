// 문학 한술 과일 케이크(커포티 「크리스마스의 추억」): 1930년대 앨라배마 시골 부엌 나무 식탁에 과일 케이크 여럿, 한 덩이 썰림. 피칸 바구니·밀가루 그릇, 장작 난로 김, 창밖 겨울 들판, 창가 연 흔들림
import * as L from './2026-12-23-lib.js';
export const secs = 3;
export const opts = { bg: 0xf4f2ec, fog: [0xf0eee8, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; L.bright(K, 1.0);
  K.box(30, 12, 0.2, 0xece4d6, 0, 6, -4.2, scene); const win = L.grp(K, scene, 1.2, 0, -4.05); K.box(4.2, 2.8, 0.05, 0xe8ecee, 0, 4.6, 0.02, win); [-2.1, 0, 2.1].forEach(x => K.box(0.14, 3.0, 0.1, 0x8a7357, x, 4.6, 0.06, win)); [3.1, 6.1].forEach(y => K.box(4.4, 0.14, 0.1, 0x8a7357, 0, y, 0.06, win));
  const fld = L.grp(K, win, 0, 3.4, 0.04); K.box(4.1, 0.5, 0.01, 0xd8d4c4, 0, 0, 0, fld); [-1.2, 0.3, 1.4].forEach(x => K.box(0.06, 0.9, 0.01, 0x6e6458, x, 0.5, 0.01, fld));
  const kite = L.grp(K, win, -0.8, 5.0, 0.08); const kd = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.5), K.lam(0xb85a4a)); kd.rotation.z = Math.PI / 4; kite.add(kd);
  const tb = L.table(K, scene, 0, 0.4, 5.2, 2.6);
  L.fruitcake(K, scene, -1.0, 1.56, 0.2, 0.1); L.fruitcake(K, scene, -1.0, 2.12, 0.25, -0.15); L.fruitcake(K, scene, 0.6, 1.56, -0.3, 0.3); L.fruitcake(K, scene, 0.8, 1.56, 0.9, -0.2, true);
  L.pecans(K, scene, 2.0, 1.56, -0.2); K.cyl(0.5, 0.35, 0.35, 0xfbfaf6, -2.2, 1.73, 0.7, scene, 14); K.cyl(0.44, 0.44, 0.03, 0xffffff, -2.2, 1.91, 0.7, scene, 14);
  const stove = L.grp(K, scene, -4.6, 0, -2.6); K.box(1.6, 1.8, 1.2, 0x4a4642, 0, 0.9, 0, stove); K.cyl(0.18, 0.18, 4, 0x4a4642, 0, 3.8, -0.3, stove, 8); const st = L.steam(K, scene, -4.4, 2.0, -2.4, 0.1, 6);
  cam.position.set(0.4, 4.2, 6.2); cam.lookAt(0, 1.9, -0.6);
  return (t, ph) => { const u = (ph / 6.283) % 1; st(u); kite.position.y = 5.0 + 0.15 * Math.sin(ph); kite.rotation.z = 0.15 * Math.sin(ph * 2); }; }
