// 마스코트 연필이 — shrug: 어깨 으쓱(글쎄요?) (12/29 추가)
import { makePencil, stage } from './pencil.js';
export const secs = 3;
export const opts = { bg: 0xfdf3dc, fog: null, color: true };
export default function (K) {
  const { cam } = K;
  stage(K);
  const M = makePencil(K, { x: 0, z: 0 });
  cam.position.set(0, 4.2, 11.5); cam.lookAt(0, 3.4, 0);
  const W = (ph, a, b, s) => K.win(ph, a, b, s);
  const pose = (ph) => { const k = W(ph, 0.15, 0.7, 0.15); return { side: 0.09 * k, bob: 0.06 * k, armL: { fwd: 0.3 * k, out: 0.35 + 0.7 * k, elbow: 1.7 * k }, armR: { fwd: 0.3 * k, out: 0.35 + 0.7 * k, elbow: 1.7 * k }, smile: 0.7, look: [0.06 * k, 0.05 * k] }; };
  return (t, ph) => M.pose(pose(ph));
}
