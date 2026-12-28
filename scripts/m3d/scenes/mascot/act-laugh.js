// 마스코트 연필이 — laugh: 배를 잡고 깔깔(눈 감고 들썩) (12/29 추가)
import { makePencil, stage } from './pencil.js';
export const secs = 3;
export const opts = { bg: 0xfdf3dc, fog: null, color: true };
export default function (K) {
  const { cam } = K;
  stage(K);
  const M = makePencil(K, { x: 0, z: 0 });
  cam.position.set(0, 4.2, 11.5); cam.lookAt(0, 3.4, 0);
  const W = (ph, a, b, s) => K.win(ph, a, b, s);
  const pose = (ph) => { const s = Math.sin(ph * 10); return { bob: 0.05 * Math.abs(s), side: 0.05 * Math.sin(ph * 2), lean: -0.06 + 0.03 * s, blink: 1, smile: 1.9 + 0.4 * s, armL: { fwd: 0.7, out: -0.1, elbow: 1.7 }, armR: { fwd: 0.6, out: 0.2 + 0.15 * s, elbow: 1.2 } }; };
  return (t, ph) => M.pose(pose(ph));
}
