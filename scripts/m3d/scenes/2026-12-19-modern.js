// 「콜레라 시대의 사랑」 대표: 증기선 갑판. 노란 깃발 아래 두 노인이 난간에 나란히(뒤에서 3/4, 강 쪽 -z 를 봄). 강가 숲이 왼쪽으로 흐름 → 배 진행 +x
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, candle, curtain, chair, scroll, pole, jige, rafter, stone, tuft, soban, flag, parrot, ladder, violin, corn } from './2026-12-19-lib.js';
export const secs = 3;
export const opts = { bg: 0xf5f3ec, fog: [0xf1efe7, 30, 95] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.95);
  K.box(80, 0.1, 30, 0xc9d3d3, 0, -0.6, -16, scene); const wv = [...Array(12)].map((_, i) => ({ g: K.box(1.4, 0.03, 0.05, 0xffffff, 0, -0.5, -4 - (i % 4) * 2.2, scene), x: -14 + i * 2.6 }));
  const it = [...wv]; for (let i = 0; i < 9; i++) { const g = grp(K, scene, 0, 0, -16); const k = i % 3; if (k === 0) { K.cyl(0.15, 0.25, 5, 0x8a7357, 0, 2.5, 0, g, 6); for (let j = 0; j < 6; j++) { const l = K.box(2.2, 0.05, 0.4, 0x7f9463, Math.cos(j) * 0.9, 5.1, Math.sin(j) * 0.9, g); l.rotation.y = j; l.rotation.z = -0.4; } } else ball(K, g, 2.2 + k * 0.4, 0x9fae8c, 0, 1.6, 0, 1.3, 1, 0.8); it.push({ g, x: -18 + i * 4.2 }); }
  K.box(80, 0.8, 3, 0xbcc2a8, 0, -0.2, -17, scene); const sc = scroll(K, scene, it, -19, 19, 1);
  // 갑판
  K.box(20, 0.3, 7, 0xd8cdb4, 0, -0.15, 1, scene); for (let i = 0; i < 9; i++) K.line([[-10, 0.02, -2.4 + i * 0.8], [10, 0.02, -2.4 + i * 0.8]], scene);
  K.box(20, 0.12, 0.14, 0x8a7357, 0, 2.2, -2.5, scene); K.box(20, 0.08, 0.1, 0x8a7357, 0, 1.2, -2.5, scene); for (let i = 0; i < 21; i++) K.box(0.08, 2.2, 0.08, 0x8a7357, -10 + i, 1.1, -2.5, scene);
  // 굴뚝·연기, 깃대·노란 깃발, 구명 튜브, 의자
  K.cyl(0.6, 0.7, 6, 0x55534e, 6.2, 3, 2.5, scene, 16); const sm = steam(K, scene, 6.2, 6.3, 2.5, 0.35, 8);
  K.cyl(0.07, 0.07, 6.4, 0x45403a, -2.6, 3.2, -1.9, scene, 6); const fl = flag(K, scene, -2.6, 5.7, -1.9, 2.0, 1.2, 0xe2d18a);
  const rb = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.16, 8, 20), K.lam(0xffffff)); rb.position.set(4.2, 1.4, -2.35); scene.add(rb); K.inked(rb, 30); chair(K, scene, -6.2, 0.4, 0.4, 0x8a7357);
  const F = K.person(scene, { x: -0.8, z: -1.6, rot: 0.25, coat: 0xf3f1ea, outfit: 'suit', pants: 0xeeece4, hair: 'fedora', beard: 'mustache', eyes: 'smile', brows: 'flat', mouth: 'smile', glasses: true, seed: 19051 }); whiten(K, F, 0xf6f4ee);
  const W = K.person(scene, { x: 0.9, z: -1.5, rot: -0.3, coat: 0x8a867e, outfit: 'longcoat', skirt: 'tiered', skirtC: 0xb5b0a4, hair: 'bun', hairC: 0x5a5a58, eyes: 'smile', brows: 'up', mouth: 'smile', scarf: 0xf2f0ea, seed: 19052 });
  const birds = [0, 1].map(i => K.bird(scene, { cx: 2 + i * 4, cy: 8 + i, cz: -12, rx: 6, rz: 2, s: 0.8 }));
  cam.position.set(0.6, 3.4, 5.4); cam.lookAt(0.0, 3.2, -2.5);
  return (t, ph) => { const s = Math.sin(ph); sc(ph); sm((ph / 6.283) % 1); fl(ph); birds.forEach(b => b && b.update && b.update(ph));
    F.pose({ lean: 0.08, headYaw: -0.55 + 0.12 * s, headPitch: 0.05, torsoYaw: -0.15, armL: { fwd: 0.9, out: 0.1, elbow: 0.3 }, armR: { fwd: 0.6, out: 0.0, elbow: 1.0 } });
    W.pose({ lean: 0.05, headYaw: 0.55 + 0.1 * Math.sin(ph + 1), headPitch: 0.08, torsoYaw: 0.1, armL: { fwd: 0.5, out: 0.0, elbow: 1.2 }, armR: { fwd: 0.9, out: 0.1, elbow: 0.3 } }); }; }
