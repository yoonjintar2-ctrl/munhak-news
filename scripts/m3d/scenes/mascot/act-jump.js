// 마스코트 연필이 — jump: 제자리 폴짝 점프(웅크렸다 튀어 오름) (12/29 추가)
import { makePencil, stage } from './pencil.js';
export const secs = 3;
export const opts = { bg: 0xfdf3dc, fog: null, color: true };
export default function (K) {
  const { cam } = K;
  stage(K);
  const M = makePencil(K, { x: 0, z: 0 });
  cam.position.set(0, 4.2, 11.5); cam.lookAt(0, 3.4, 0);
  const W = (ph, a, b, s) => K.win(ph, a, b, s);
  const pose = (ph) => { const up = Math.max(0, Math.sin(ph * 2)), cr = Math.max(0, -Math.sin(ph * 2)); return { fly: 1.1 * up * up, bob: -0.12 * cr, lean: 0.08 * cr, legL: -0.25 * up, legR: 0.25 * up, armL: { fwd: 0.2, out: 0.3 + 2.2 * up, elbow: 0.3 }, armR: { fwd: 0.2, out: 0.3 + 2.2 * up, elbow: 0.3 }, smile: 1.1 + 0.8 * up, eyeBig: 1 + 0.12 * up }; };
  return (t, ph) => M.pose(pose(ph));
}
