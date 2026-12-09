// 12/10 「양반전」 장면3: 관아 동헌 마루. 관복 군수가 서안 뒤에 앉아(rot π), 아전이 긴 두루마리 증서를 펼쳐 읽고(rot π+0.4), 비단옷 부자가 마당 섬돌 위에서 턱을 만지며 눈을 크게 뜬다(rot π-0.5 → 왼쪽 앞, 마루 쪽 보도록 고개). 마당 백성 둘, 처마 깃발 흔들림. 카메라 고정
export const secs = 3;
export const opts = { bg: 0xeeece4, fog: [0xeae8e0, 30, 90] };
export default function (K) {
  const { THREE, scene, cam } = K;
  K.backdrop(scene, { kind: 'town', seed: 1315 });
  K.ground(scene, { color: '#e4e0d2', line: '#d8d4c6', tiles: 6, repeat: 6 });
  // 동헌 건물
  K.box(9, 0.6, 3, 0x8a867e, -1, 0.3, -3.2, scene); K.box(9, 3, 0.2, 0xd8d6ce, -1, 2.1, -4.6, scene);
  const roof = K.box(10.4, 0.5, 4.2, 0x45443f, -1, 3.8, -3.3, scene); K.box(10.6, 0.25, 4.4, 0x2e2e2c, -1, 4.1, -3.3, scene);
  [-5, 3.2].forEach(x => K.cyl(0.15, 0.15, 3, 0x55534e, x, 2.1, -1.9, scene, 8));
  K.box(1.6, 0.4, 0.7, 0x45443f, -1.2, 0.8, -3.4, scene);
  // 깃발
  const flag = new THREE.Group(); flag.position.set(3.2, 3.3, -1.9); scene.add(flag); const fp = K.box(0.9, 0.6, 0.03, 0x6e6a62, 0.45, 0, 0, flag);
  // 군수
  const G = K.person(scene, { x: -1.2, z: -4.0, rot: Math.PI, coat: 0x2e2e2c, outfit: 'durumagi', pants: 0x45443f, hair: 'gat', beard: 'beard', eyes: 'narrow', brows: 'flat', mouth: 'line', seed: 12211 });
  // 아전(두루마리)
  const A = K.person(scene, { x: 0.6, z: -2.9, rot: Math.PI + 0.4, coat: 0x8a867e, outfit: 'jeogori', pants: 0x6e6a62, hair: 'topknot', eyes: 'oval', brows: 'flat', mouth: 'open', seed: 12212 });
  const scroll = K.box(1.1, 0.5, 0.02, 0xf6f4ee, 0, 0, 0); A.hold('R', scroll, { at: [-0.4, 0.1, -0.15] });
  // 부자(섬돌 위)
  K.box(2, 0.25, 0.8, 0xb0aea6, 2.4, 0.12, -1.2, scene);
  const B = K.person(scene, { x: 2.4, z: -1.0, rot: Math.PI - 0.5, scale: 1.05, coat: 0x55534e, outfit: 'vest', sleeve: 0xc8c6be, pants: 0x6e6a62, hair: 'topknot', beard: 'mustache', eyes: 'wide', brows: 'worried', mouth: 'small', seed: 12213 });
  // 백성 둘
  const V = [[-4.0, -0.2, 'kerchief', 'apron', 'tiered'], [-4.9, -0.6, 'cap', 'vest', null]].map(([x, z, hair, outfit, sk], i) => K.person(scene, { x, z, rot: Math.PI * 0.85, scale: 0.85, coat: i ? 0x6e6a62 : 0x8a867e, outfit, skirt: sk, skirtC: 0x45443f, sleeve: 0xb0aea6, hair, eyes: 'dot', brows: 'up', mouth: 'open', seed: 12214 + i }));
  cam.position.set(0.0, 3.0, 7.8); cam.lookAt(-0.2, 1.7, -2.0);
  return (t, ph) => {
    G.pose({ bob: -0.35, headPitch: 0.1, armL: { fwd: 0.7, elbow: 0.8 }, armR: { fwd: 0.7, elbow: 0.8 } });
    A.pose({ bob: 0.55, headPitch: 0.2, armR: { fwd: 1.3, elbow: 0.7 }, armL: { fwd: 1.2, out: -0.2, elbow: 0.8 } });
    B.pose({ bob: 0.25, headYaw: 0.3, headTilt: 0.12 * Math.sin(ph), armR: { fwd: 1.25, elbow: 2.0 + 0.15 * Math.sin(ph * 3) }, armL: { fwd: 0.4, elbow: 0.5 } });
    V.forEach((v, i) => v.pose({ headYaw: 0.4 * Math.sin(ph + i * 2), armL: { fwd: 0.3, elbow: 0.4 }, armR: i ? { fwd: 1.6, elbow: 0.4, point: true } : { fwd: 0.3, elbow: 0.5 } }));
    flag.rotation.y = 0.35 * Math.sin(ph * 2);
  };
}
