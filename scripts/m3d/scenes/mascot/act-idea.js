// 마스코트 연필이 — idea: 번뜩! 손가락 하늘로(아하!) (12/29 추가)
import { makePencil, stage } from './pencil.js';
export const secs = 3;
export const opts = { bg: 0xfdf3dc, fog: null, color: true };
export default function (K) {
  const { cam } = K;
  stage(K);
  const M = makePencil(K, { x: 0, z: 0 });
  cam.position.set(0, 4.2, 11.5); cam.lookAt(0, 3.4, 0);
  const W = (ph, a, b, s) => K.win(ph, a, b, s);
  const pose = (ph) => { const k = W(ph, 0.2, 0.65, 0.05); return { bob: 0.18 * k, eyeBig: 1 + 0.22 * k, smile: 1 + 0.8 * k, armR: { fwd: 0.1, out: 0.2 + 2.2 * k, elbow: 0.1 }, armL: { fwd: 0.2 * k, out: 0.2, elbow: 0.8 * k }, lean: -0.05 * k }; };
  return (t, ph) => M.pose(pose(ph));
}
