// 마스코트 연필이 — lookaround: 두리번두리번(눈동자가 먼저, 몸이 뒤따라) (12/29 추가)
import { makePencil, stage } from './pencil.js';
export const secs = 3;
export const opts = { bg: 0xfdf3dc, fog: null, color: true };
export default function (K) {
  const { cam } = K;
  stage(K);
  const M = makePencil(K, { x: 0, z: 0 });
  cam.position.set(0, 4.2, 11.5); cam.lookAt(0, 3.4, 0);
  const W = (ph, a, b, s) => K.win(ph, a, b, s);
  const pose = (ph) => { const a = Math.sin(ph), b = Math.sin(ph - 0.5); return { turn: 0.45 * b, side: 0.03 * b, look: [0.08 * a, 0.02 * Math.sin(ph * 2)], armR: { fwd: 0.4, out: 1.9, elbow: 1.6 }, armL: { fwd: 0.05, out: 0.1 }, smile: 0.8 }; };
  return (t, ph) => M.pose(pose(ph));
}
