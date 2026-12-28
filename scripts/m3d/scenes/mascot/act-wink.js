// 마스코트 연필이 — wink: 찡긋 윙크 + 엄지척 (12/29 추가)
import { makePencil, stage } from './pencil.js';
export const secs = 3;
export const opts = { bg: 0xfdf3dc, fog: null, color: true };
export default function (K) {
  const { cam } = K;
  stage(K);
  const M = makePencil(K, { x: 0, z: 0 });
  cam.position.set(0, 4.2, 11.5); cam.lookAt(0, 3.4, 0);
  const W = (ph, a, b, s) => K.win(ph, a, b, s);
  const pose = (ph) => { const k = W(ph, 0.2, 0.75, 0.12); return { side: -0.06 * k, bob: 0.03 * k, blinkR: W(ph, 0.35, 0.55, 0.03), armR: { fwd: 1.3 * k, out: 0.3, elbow: 1.4 * k }, armL: { fwd: 0.05, out: 0.1 }, smile: 1.2 + 0.5 * k }; };
  return (t, ph) => M.pose(pose(ph));
}
