// 「심생전」 대표: 달밤 기와집 뒤뜰. 심생(rot -0.5, 오른쪽 안쪽 창을 봄)이 창 아래 서서 올려다보고, 창호지에 바느질하는 처녀 그림자가 비친다. 장독·매화나무·담
import { grp, ball, steam, bright, whiten, oilLamp, bundle, thatch, bare, pine, leaves, snowfall, flower, soban, blossom, wall, desk, folding, paper, brush, gama, jangseung, lantern, persimmon, fchair, fireplace, candle, curtain, chair, flag, stone, giwa, jar, paperWin, stoneLantern, temple, knife, board, bigPot, stove, counter, bowl, table, stool, fridge, letter, cockle, ppeolbae, mudflat } from './2026-12-21-lib.js';
export const secs = 3;
export const opts = { bg: 0xdcdfe4, fog: [0xd8dbe0, 30, 90] };
export default function (K) { const { THREE, scene, cam } = K; bright(K, 0.9); K.ground(scene, { color: '#d8d4c8', line: '#c8c2b2', tiles: 6, repeat: 6 }); K.backdrop(scene, { kind: 'country', seed: 2101, night: true });
  giwa(K, scene, 1.8, -4.2, 1.0); const W = paperWin(K, scene, 1.4, 1.9, -2.55, 2.4, 1.6);
  const sh = grp(K, scene, 1.4, 1.6, -2.5); const sm = K.lam(0x5a5550, { transparent: true, opacity: 0.55 }); const hd = new THREE.Mesh(new THREE.CircleGeometry(0.2, 16), sm); hd.position.set(0, 0.55, 0); sh.add(hd); const bd = new THREE.Mesh(new THREE.CircleGeometry(0.38, 16), sm); bd.scale.y = 1.1; bd.position.set(0, 0.05, 0); sh.add(bd); const arm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.08), sm); arm.position.set(0.3, 0.2, 0.001); sh.add(arm);
  wall(K, scene, -7.5, -3.0, -3.2, 1.4); [[-2.6, -1.4], [-2.0, -2.0], [-3.2, -2.1]].forEach(([x, z], i) => jar(K, scene, x, z, 0.9 - i * 0.12)); const pl = blossom(K, scene, 4.6, -3.2, 0.8, 0xfbf8f8); stone(K, scene, 3.8, 0.8);
  const moon = ball(K, scene, 1.4, 0xfffbe8, -7, 11, -40);
  const S = K.person(scene, { x: -1.8, z: -0.4, rot: -0.95, coat: 0xe8e4d8, outfit: 'durumagi', hair: 'gat', eyes: 'oval', brows: 'worried', mouth: 'small', seed: 21011 });
  const mo = K.motes(scene, { n: 12, box: [10, 5, 4], z0: -1, size: 0.06 });
  cam.position.set(3.2, 3.4, 7.4); cam.lookAt(-0.2, 2.2, -1.6);
  return (t, ph) => { const s = Math.sin(ph); if (typeof mo === 'function') mo(t, ph); arm.rotation.z = 0.5 + 0.5 * Math.sin(ph * 2); arm.position.x = 0.3 + 0.1 * Math.sin(ph * 2); hd.position.y = 0.55 + 0.02 * Math.sin(ph * 2); W.children[0].material.color.setScalar(0.95 + 0.05 * Math.sin(ph * 3));
    pl.br.forEach((m, i) => m.rotation.z = 0.04 * Math.sin(ph + i));
    S.pose({ headYaw: -0.1 + 0.08 * s, headPitch: 0.25, headTilt: 0.06 * s, lean: 0.02, armL: { fwd: 0.25, out: 0.05, elbow: 0.4 }, armR: { fwd: 0.9 + 0.1 * s, out: 0.05, elbow: 1.7 } }); }; }
