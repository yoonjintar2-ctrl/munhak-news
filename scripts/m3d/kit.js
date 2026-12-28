// 광고늬우스 3D 움직이는 삽화 키트 (three.js + 신문 망점·윤곽선 후처리)
// 장면 파일(scenes/*.js)은  export default function(K){ ...; return (t,ph)=>{...} }  형태로 쓴다.
//   t  = 0~SECS 초,  ph = 0~2π (한 바퀴 = 영상 한 번) → 모든 움직임을 ph의 sin/cos로 만들면 끊김 없이 반복된다.
import * as THREE from './vendor/three.module.min.js';
export { THREE };

export function setup({ w = 960, h = 640, bg = 0xe6e4de, fog = [0xe2e0da, 35, 110], fov = 50, color = false, ss = 2 } = {}) {
  // 11/14 발행인 "선이 너무 깨져" → 2배 크기로 그린 뒤 줄여서 내보낸다(ss=2, 매끈한 윤곽선)
  const R = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  const W0 = w, H0 = h; w = w * ss; h = h * ss;
  R.setPixelRatio(1); R.setSize(w, h); document.body.appendChild(R.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg);
  if (fog) scene.fog = new THREE.Fog(fog[0], fog[1], fog[2]);
  const cam = new THREE.PerspectiveCamera(fov, w / h, 0.1, 300);
  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(-6, 14, 10); scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 0.35); rim.position.set(5, 8, -12); scene.add(rim);   // 12/29 뒤쪽 테두리 빛 — 인물이 배경에서 떠 보이게
  // 신문 후처리: 감마 → 먹 농담 단계 + 깊이 라플라시안 윤곽선 (망점 없음: 움직이면 무늬가 어지러움)
  const rt = new THREE.WebGLRenderTarget(w, h, { depthTexture: new THREE.DepthTexture(w, h) });
  const post = new THREE.ShaderMaterial({
    uniforms: { tC: { value: rt.texture }, tD: { value: rt.depthTexture }, res: { value: new THREE.Vector2(w, h) }, near: { value: 0.1 }, far: { value: 300 }, dsz: { value: 3.6 }, ss: { value: ss } },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `uniform sampler2D tC,tD;uniform vec2 res;uniform float near,far,dsz,ss;varying vec2 v;
 float lin(float d){float z=d*2.-1.;return (2.*near*far)/(far+near-z*(far-near));}
 float L(vec2 o){vec3 c=texture2D(tC,v+o/res).rgb;return pow(dot(c,vec3(.299,.587,.114)),1./2.2);}
 float D(vec2 o){return lin(texture2D(tD,v+o/res).r);}
 void main(){float l=L(vec2(0));
  // 망점·해칭은 움직일 때 무늬가 일렁여 어지럽다(발행인 11/13) → 먹 농담 4단(부드러운 경계)으로
  // 11/14 발행인 "배경이 다 회색이니 밝게" → 중간 회색은 밝게 끌어올리고(곡선) 어두운 인물·사물과 윤곽선은 그대로 진하게
  // 11/14 발행인 "얼굴·몸·옷 구분이 안 됨" → 밝기 곡선을 되돌려 인물 명암을 살리고(배경 밝기는 장면 bg·바닥색으로),
  // 색이 다른 면 사이(얼굴↔옷↔배경)에도 윤곽선을 긋는다(밝기 소벨)
  float t=pow(1.-l,1.15); float k=t*3.; float ink=(floor(k)+smoothstep(.35,.65,fract(k)))/3.; ink=pow(ink,1.15)*.82;
  float d0=D(vec2(0)); float o=1.5*ss;
  float lap=abs(D(vec2(o,0))+D(vec2(-o,0))+D(vec2(0,o))+D(vec2(0,-o))-4.*d0)/d0;
  ink=max(ink,smoothstep(.015,.04,lap));
  float gx=L(vec2(o,0))-L(vec2(-o,0)), gy=L(vec2(0,o))-L(vec2(0,-o));
  ink=max(ink,.9*smoothstep(.10,.22,length(vec2(gx,gy))));
  if(l>.8) ink*=.2;
  gl_FragColor=vec4(mix(vec3(.957,.945,.918),vec3(.09),clamp(ink,0.,1.)),1.);}`
  });
  const pscene = new THREE.Scene(); pscene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post)); const pcam = new THREE.Camera();
  // color:true → 흑백 먹 후처리 없이 컬러 그대로(유튜브용 마스코트 등)
  if (color) { R.outputColorSpace = THREE.SRGBColorSpace; scene.add(new THREE.HemisphereLight(0xffffff, 0xf3dfb4, 1.1)); }
  const render = color ? () => { R.setRenderTarget(null); R.render(scene, cam); } : () => { R.setRenderTarget(rt); R.render(scene, cam); R.setRenderTarget(null); R.render(pscene, pcam); };
  return { R, scene, cam, render, post, w: W0, h: H0, ss };
}

// ---------- 재료·도우미 ----------
export const lam = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c }, o));
export const flat = (c) => new THREE.MeshBasicMaterial({ color: c });
const edgesMat = new THREE.LineBasicMaterial({ color: 0x0b0b0b });
export function inked(mesh, th = 25) { mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, th), edgesMat)); return mesh; }
export function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
export function imgTex(url) { const t = new THREE.TextureLoader().load(url, () => { t.__ok = 1; }); t.colorSpace = THREE.SRGBColorSpace; K_waits.push(() => t.__ok); return t; }
export const K_waits = [];
export function box(w, h, d, c, x = 0, y = 0, z = 0, parent) { const m = inked(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'number' ? lam(c) : c)); m.position.set(x, y, z); if (parent) parent.add(m); return m; }
export function cyl(rt, rb, h, c, x = 0, y = 0, z = 0, parent, seg = 18) { const m = inked(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === 'number' ? lam(c) : c), 40); m.position.set(x, y, z); if (parent) parent.add(m); return m; }
export function line(points, parent) { const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.map(p => new THREE.Vector3(...p))), edgesMat); (parent).add(l); return l; }

// 반복 안에서 a~b 구간(0~1 비율)만 부드럽게 1이 되는 창 — 손짓·고개 돌리기 타이밍용
export function win(ph, a, b, soft = 0.08) { const u = ((ph / (Math.PI * 2)) % 1 + 1) % 1; const s = x => Math.min(1, Math.max(0, x)); const e = x => x * x * (3 - 2 * x); return e(s((u - a) / soft)) * e(s((b - u) / soft)); }

// ---------- 배경 ----------
export function ground(scene, { color = '#d2d2cc', line = '#b0b0aa', tiles = 8, repeat = 10 } = {}) {
  const t = canvasTex(1024, 1024, (g, w, h) => { g.fillStyle = color; g.fillRect(0, 0, w, h); g.strokeStyle = line; g.lineWidth = 2; for (let i = 0; i <= tiles; i++) { g.beginPath(); g.moveTo(i * w / tiles, 0); g.lineTo(i * w / tiles, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / tiles); g.lineTo(w, i * h / tiles); g.stroke(); } });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshLambertMaterial({ map: t })); m.rotation.x = -Math.PI / 2; scene.add(m); return m;
}
export function windowsTex(cols, rows, seed = 1, wall = '#8c8c8a') {
  let s = seed; const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  return canvasTex(512, 1024, (g, w, h) => { g.fillStyle = wall; g.fillRect(0, 0, w, h); const cw = w / cols, rh = h / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const on = rnd() > 0.45; const v = on ? 175 + rnd() * 20 | 0 : 128; g.fillStyle = `rgb(${v},${v},${v - 4})`; g.fillRect(c * cw + cw * 0.18, r * rh + rh * 0.2, cw * 0.64, rh * 0.55); }
    g.strokeStyle = '#6a6a68'; g.lineWidth = 2; for (let c = 0; c <= cols; c += 2) { g.beginPath(); g.moveTo(c * cw, 0); g.lineTo(c * cw, h); g.stroke(); } });
}
export function building(scene, x, z, w, d, h, seed = 1, rot = 0) {
  const tex = windowsTex(Math.max(2, Math.round(w * 1.2)), Math.max(3, Math.round(h * 0.9)), seed);
  const side = lam(0x8a8a8a), dark = lam(0x555555);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, dark, dark, new THREE.MeshLambertMaterial({ map: tex, emissive: 0x444444, emissiveMap: tex }), new THREE.MeshLambertMaterial({ map: tex })]);
  m.position.set(x, h / 2, z); m.rotation.y = rot; scene.add(inked(m)); return m;
}
// 그림을 띄운 화면(전광판·TV·모니터). drift=화면 속 영상이 천천히 흐르는 정도
// crop=[u0,v0,u1,v1] (0~1, 아래가 v=0) — 원본 그림의 일부만 화면에 띄울 때
export function screen(scene, { tex, x = 0, y = 0, z = 0, w = 8, h = 5, rot = 0, frame = 0x111111, border = 0.5, crop = [0.02, 0.02, 0.98, 0.98] }) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rot; scene.add(g);
  box(w + border, h + border, 0.5, frame, 0, 0, -0.3, g);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex })); s.position.z = 0.01; g.add(s);
  const [u0, v0, u1, v1] = crop; tex.repeat.set(u1 - u0, v1 - v0);
  return { g, s, update(ph, drift = 0.012) { tex.offset.set(u0 + Math.sin(ph) * drift, v0 + Math.cos(ph) * drift * 0.5); } };
}
// 갓등·등불 줄: 각자 진자처럼 흔들림
export function lanternString(scene, { x0 = -10, x1 = 10, y = 10.5, z = 2, n = 9, sag = 1.4, size = 1 } = {}) {
  const ls = []; const geo = new THREE.CylinderGeometry(0.42 * size, 0.42 * size, 0.95 * size, 16, 1);
  for (let i = 0; i < n; i++) { const u = i / (n - 1); const g = new THREE.Group(); g.position.set(x0 + (x1 - x0) * u, y - Math.sin(u * Math.PI) * sag, z);
    const b = inked(new THREE.Mesh(geo, flat(0xf2efe6)), 10); b.position.y = -0.78 * size; g.add(b);
    [-0.2, 0.2].forEach(dy => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.42 * size, 0.04, 6, 20), flat(0x111111)); r.rotation.x = Math.PI / 2; r.position.y = (-0.78 + dy) * size; g.add(r); });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * size, 0.3 * size, 0.15, 12), lam(0x111111)); cap.position.y = -0.24 * size; g.add(cap);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3), lam(0x111111)); st.position.y = -0.1; g.add(st);
    const tas = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 0.45 * size, 6), lam(0x222222)); tas.position.y = -1.5 * size; g.add(tas);
    scene.add(g); ls.push(g); }
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([x0 - 1.5 + (x1 - x0 + 3) * u, y + 0.2 - Math.sin(u * Math.PI) * (sag + 0.2), z]); } line(pts, scene);
  return { ls, update(ph, amp = 0.22) { ls.forEach((g, i) => { g.rotation.z = Math.sin(ph + i * 0.8) * amp; g.rotation.x = Math.cos(ph * 2 + i * 0.5) * amp * 0.35; g.rotation.y = Math.sin(ph + i) * 0.4; }); } };
}
// 떠다니는 먼지·눈
export function motes(scene, { n = 45, box: B = [40, 22, 18], z0 = -8, size = 0.12 } = {}) {
  const p = new Float32Array(n * 3), sd = []; for (let i = 0; i < n; i++) { p[i * 3] = (Math.random() - 0.5) * B[0]; p[i * 3 + 1] = Math.random() * B[1]; p[i * 3 + 2] = z0 + Math.random() * B[2]; sd.push(Math.random() * 6.28); }
  const base = p.slice(); const pts = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)), new THREE.PointsMaterial({ color: 0xffffff, size, transparent: true, opacity: 0.85 })); scene.add(pts);
  return { update(ph) { for (let i = 0; i < n; i++) { p[i * 3 + 1] = base[i * 3 + 1] + Math.sin(ph + sd[i]) * 0.6; p[i * 3] = base[i * 3] + Math.cos(ph + sd[i]) * 0.3; } pts.geometry.attributes.position.needsUpdate = true; } };
}
// 날아가는 새(타원 궤도를 한 바퀴 돌아 제자리로)
export function bird(scene, { cx = 0, cy = 18, cz = -10, rx = 14, rz = 4, s = 1 } = {}) {
  const g = new THREE.Group(); scene.add(g); const body = inked(new THREE.Mesh(new THREE.SphereGeometry(0.25 * s, 10, 8), lam(0x222222))); body.scale.set(1.6, 0.8, 0.8); g.add(body);
  const wings = [-1, 1].map(sd => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.9 * s, 0.32 * s), new THREE.MeshLambertMaterial({ color: 0x222222, side: THREE.DoubleSide })); w.geometry.translate(0.45 * s, 0, 0); const p = new THREE.Group(); p.add(w); p.rotation.y = sd > 0 ? 0 : Math.PI; g.add(p); return p; });
  return { update(ph, off = 0) { const a = ph + off; g.position.set(cx + Math.cos(a) * rx, cy + Math.sin(a * 2) * 0.6, cz + Math.sin(a) * rz); g.rotation.y = -a + Math.PI / 2; const f = Math.sin(ph * 12) * 0.7; wings[0].rotation.x = f; wings[1].rotation.x = f; } };
}

// ---------- 사람(관절 있는 인형) ----------
// 기본은 -z 쪽(화면 안쪽)을 바라본다. pose({headYaw,headPitch,headTilt,torsoYaw,lean,side,bob, armL:{fwd,out,elbow,point,open,twist}, armR, legL:{fwd,knee}, legR, talk, chat, brow, blink, shrug, ground, life})
//   headYaw>0 = 왼쪽(-x)으로 고개, fwd = 팔을 앞으로 드는 각(라디안), point=true면 검지, open=true면 편 손바닥, lean<0 = 앞으로 숙임
// 12/29 발행인 "캐릭터 퀄리티 개선 — 질감·동작 자연스러움, 모션 훨씬 다양하게"(소곤수첩 zoo 교훈 반영):
//   · 옷·머리에 결(범프) 질감, 발밑 접지 그림자
//   · 다리에 무릎 관절 → 걷기·뛰기·앉기·무릎 꿇기. 다리를 움직이면 낮은 발이 늘 바닥에 닿게 몸 높이를 자동으로 맞춘다(발 뜸 금지)
//   · 저절로 숨쉬기·눈 깜박임·고개 미세 흔들림·무게 옮기기·머리카락/치마 늦게 따라오기(life:0 이면 끔)
//   · 말할 때 입이 벌어졌다 닫힘(chat), 설명하는 손은 편 손바닥(open)
//   · 동작 사전 K.act(이름, ph) / 이어 붙이기 K.seq(ph, [[이름,시작,끝], ...]) — README '동작 사전'
// 회색 밝기(0~1)와 대비 맞추기: 얼굴(밝게)·옷(중간~진하게)·머리(진하게)가 늘 구분되게 (11/14 발행인 "얼굴인지 몸인지 옷인지 구분이 안 됨")
const lumOf = c => { const r = (c >> 16 & 255) / 255, g = (c >> 8 & 255) / 255, b = (c & 255) / 255; return .299 * r + .587 * g + .114 * b; };
const grayOf = v => { const k = Math.round(Math.max(0, Math.min(1, v)) * 255); return (k << 16) | (k << 8) | k; };
// 렌더러가 매 프레임 넣어 주는 시계(render.html) — 저절로 움직이는 숨·깜박임용
export const CLK = { ph: 0, frame: 0 };
const PEOPLE = [];
export function liveAll() { PEOPLE.forEach(p => { if (p.__f !== CLK.frame) p.__live(); }); }
// 질감: 직물 결(가는 실 + 세로 주름), 머리카락 결(세로 가닥), 나무결 — 회색 범프맵(밝기 변화는 작게: 움직일 때 일렁이지 않게)
const TX = {};
export function grainTex(kind) {
  if (TX[kind]) return TX[kind];
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'); const im = g.createImageData(S, S); const R = rnd(kind.length * 131 + 7);
  const ph = [0, 1, 2, 3, 4, 5].map(() => R() * 6.283), col = new Float32Array(S); for (let x = 0; x < S; x++) col[x] = R();
  for (let i = 1; i < S - 1; i++) col[i] = (col[i - 1] + col[i] * 2 + col[i + 1]) / 4;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 128;
    if (kind === 'cloth') { v += ((x >> 1) + (y >> 1)) % 2 ? 9 : -9; v += 26 * Math.sin(x / S * 6.283 * 3 + ph[0] + 0.8 * Math.sin(y / S * 6.283 * 2 + ph[1])) + 14 * Math.sin(x / S * 6.283 * 7 + ph[2]); }
    else if (kind === 'hair') { v += 70 * (col[x] - 0.5) + 18 * Math.sin(x / S * 6.283 * 24 + 1.5 * Math.sin(y / S * 6.283 + ph[3])); }
    else if (kind === 'wood') { v += 40 * Math.sin(x / S * 6.283 * 9 + 2.2 * Math.sin(y / S * 6.283 * 2 + ph[4]) + col[x] * 3); }
    else if (kind === 'skin') { v += 8 * Math.sin(x / S * 6.283 * 5 + ph[5]) * Math.sin(y / S * 6.283 * 4 + ph[0]); }
    const k = (y * S + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = Math.max(0, Math.min(255, v)); im.data[k + 3] = 255; }
  g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(kind === 'hair' ? 2 : 3, kind === 'hair' ? 1 : 3); return (TX[kind] = t);
}
export const cloth = (c, bs = 1.2) => new THREE.MeshLambertMaterial({ color: c, bumpMap: grainTex('cloth'), bumpScale: bs });
const hairM = (c, o = {}) => new THREE.MeshLambertMaterial(Object.assign({ color: c, bumpMap: grainTex('hair'), bumpScale: 1.6 }, o));
const skinM = c => new THREE.MeshLambertMaterial({ color: c, bumpMap: grainTex('skin'), bumpScale: 0.4, emissive: 0x1a120c });
let shadowMat = null;   // 가장자리가 부드럽게 사라지는 둥근 그림자(윤곽선이 생기지 않게)
const getShadowMat = () => { if (shadowMat) return shadowMat;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(30,30,30,0.95)'); r.addColorStop(0.4, 'rgba(30,30,30,0.7)'); r.addColorStop(0.75, 'rgba(30,30,30,0.25)'); r.addColorStop(1, 'rgba(40,40,40,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return (shadowMat = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); };
function contactShadow(root, r = 0.95) { const s = new THREE.Mesh(new THREE.CircleGeometry(r, 32), getShadowMat()); s.rotation.x = -Math.PI / 2; s.position.y = 0.02; s.scale.set(1, 0.75, 1); s.renderOrder = -1; root.add(s); return s; }
const cyc = (u, a) => { const d = Math.abs(((u - a) % 1 + 1.5) % 1 - 0.5); return d; };   // 0~1 고리 위 거리

export function person(scene, { x = 0, z = 0, rot = 0, coat = 0x5e5e5e, pants = 0x2c2c2c, skin = 0xdcd6ce, hair = 'short', hairC = 0x1e1e1e, backpack = false, scale = 1, scarf = null, detail = true,
  outfit = 'coat', skirt = null, skirtC = null, sleeve = null, eyes = null, brows = null, mouth: mouthT = null, beard = null, glasses = false, seed = null, shadow = true } = {}) {
  // 11/24 발행인 "캐릭터 의상·표정·눈이 다 똑같다, 여자 치마가 맨날 똑같다" → 얼굴(눈·눈썹·입)은 seed(없으면 위치)로 매번 다르게,
  // 옷(outfit)·치마(skirt)·머리(hair) 종류를 늘림. 사용법은 README 'K.person 다양성'.
  const sd0 = seed != null ? seed : Math.abs(Math.round(x * 37 + z * 61 + rot * 13 + scale * 101)) + 7;
  const FR = rnd(sd0), pick = a => a[Math.floor(FR() * a.length)];
  eyes = eyes || pick(['dot', 'dot', 'oval', 'wide', 'smile', 'narrow']); brows = brows || pick(['flat', 'up', 'worried', 'stern', 'thick', 'flat']); mouthT = mouthT || pick(['line', 'smile', 'smile', 'open', 'frown', 'small']);
  const LR = rnd(sd0 * 7 + 3), PH = [0, 1, 2, 3, 4].map(() => LR() * 6.283), BLINK = [LR() * 0.45 + 0.05, LR() * 0.4 + 0.55];   // 사람마다 다른 숨·깜박임 박자
  if (lumOf(skin) < .72) skin = 0xdcd6ce;
  if (Math.abs(lumOf(coat) - lumOf(skin)) < .3) coat = grayOf(Math.min(lumOf(coat), lumOf(skin) - .38));
  if (lumOf(hairC) > .35) hairC = 0x262626;
  if (Math.abs(lumOf(pants) - lumOf(coat)) < .12) pants = grayOf(Math.max(.1, lumOf(coat) - .22));
  const trim = grayOf(Math.max(.08, lumOf(coat) - .2));
  const coatM = cloth(coat), skM = skinM(skin), hm = hairM(hairC);
  const root = new THREE.Group(); root.position.set(x, 0, z); root.rotation.y = rot; root.scale.setScalar(scale); scene.add(root);
  const shd = shadow ? contactShadow(root) : null;
  const inner = new THREE.Group(); root.add(inner);            // 숨·무게 옮기기·접지 높이는 inner 에(장면이 root 를 옮겨도 안 덮어씀)
  // 다리: 엉덩이 관절 → 허벅지 → 무릎 → 정강이 → 신발 (허벅지 0.9 + 정강이 0.9 = 1.8)
  const legM = cloth(pants);
  const leg = sd => { const h = new THREE.Group(); h.position.set(sd * 0.22, 1.8, 0); inner.add(h);
    const th = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.6, 4, 10), legM), 40); th.position.y = -0.45; h.add(th);
    const kn = new THREE.Group(); kn.position.y = -0.9; h.add(kn);
    const sh = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.6, 4, 10), legM), 40); sh.position.y = -0.42; kn.add(sh);
    const shoe = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.32, 4, 10), lam(0x1a1a1a)), 40); shoe.rotation.x = Math.PI / 2; shoe.scale.set(1.15, 1, 0.75); shoe.position.set(0, -0.8, -0.1); kn.add(shoe);
    return { h, kn }; };
  const LG = { L: leg(-1), R: leg(1) };
  const torso = new THREE.Group(); torso.position.y = 1.8; inner.add(torso);
  const body = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.6, 1.0, 6, 14), coatM), 40); body.position.y = 0.75; torso.add(body);
  const sh = new THREE.Mesh(new THREE.SphereGeometry(0.64, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), coatM); sh.scale.set(1.25, 0.5, 0.9); sh.position.y = 1.32; torso.add(sh);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.3, 10), skM); neck.position.y = 1.55; torso.add(neck);
  const headG = new THREE.Group(); headG.position.y = 1.68; torso.add(headG);
  const head = inked(new THREE.Mesh(new THREE.SphereGeometry(0.4, 24, 18), skM), 60); head.scale.set(0.96, 1.04, 1); head.position.y = 0.3; headG.add(head);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.18, 8), skM); nose.rotation.x = -Math.PI / 2; nose.position.set(0, 0.27, -0.42); headG.add(nose);
  [-1, 1].forEach(sd => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), skM); e.scale.set(0.5, 1, 0.8); e.position.set(sd * 0.4, 0.28, 0.02); headG.add(e); });
  // 머리카락: 정수리 + 뒤통수만 덮고 얼굴(-z)은 비워 둔다 → 고개를 돌리면 옆얼굴이 보인다
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.43, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.3), hm); cap.position.y = 0.32; headG.add(cap);
  const back = new THREE.Mesh(new THREE.SphereGeometry(0.43, 22, 14, -0.15, Math.PI + 0.3, 0, Math.PI * 0.72), hm); back.position.y = 0.32; headG.add(back);
  // 눈 — 11/15 발행인 "선글라스 낀 것 같다" → 작게, 눈썹과 띄움. 11/24 종류 추가(dot·oval·wide·smile·narrow·closed). 12/29 깜박임(눈을 세로로 접음)
  const arc = (r, t, a0, len, c) => new THREE.Mesh(new THREE.TorusGeometry(r, t, 4, 12, len), flat(c));
  const eyeMs = [], browMs = [];
  [-1, 1].forEach(sd => { const ex = sd * 0.17, ey0 = 0.35, ez = -0.385;
    const eg = new THREE.Group(); eg.position.set(ex, ey0, ez); headG.add(eg);
    if (eyes === 'smile' || eyes === 'closed') { const a = arc(0.045, 0.012, 0, Math.PI, 0x111111); a.position.y = eyes === 'smile' ? -0.02 : 0; if (eyes === 'closed') a.rotation.z = Math.PI; eg.add(a); }
    else { eyeMs.push(eg);
      if (eyes === 'narrow') { const e = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.02, 0.02), flat(0x111111)); eg.add(e); }
      else if (eyes === 'wide') { const w = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), flat(0xf4f3ef)); w.scale.z = 0.4; w.position.z = 0.005; eg.add(w);
        const pu = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), flat(0x111111)); pu.scale.z = 0.5; pu.position.z = -0.02; eg.add(pu); }
      else { const e = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), flat(0x111111)); e.scale.z = 0.5; if (eyes === 'oval') e.scale.y = 1.6; eg.add(e);
        const hl = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 4), flat(0xffffff)); hl.position.set(0.012, 0.014, -0.02); eg.add(hl); } }
    const bw = brows === 'thick' ? 0.032 : 0.018, by = brows === 'up' ? 0.53 : 0.49, bz = { flat: -0.12, up: -0.2, worried: 0.3, stern: -0.38, thick: -0.08 }[brows] ?? -0.12;
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.12, bw, 0.02), flat(0x2a2a2a)); br.position.set(sd * 0.18, by, -0.37); br.rotation.z = sd * bz; br.userData.by = by; br.userData.bz = bz; br.userData.sd = sd; headG.add(br); browMs.push(br); });
  if (glasses) [-1, 1].forEach(sd => { const g = arc(0.062, 0.008, 0, Math.PI * 2, 0x1a1a1a); g.position.set(sd * 0.17, 0.35, -0.4); headG.add(g); if (sd > 0) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.014, 0.014), flat(0x1a1a1a)); b.position.set(0, 0.37, -0.41); headG.add(b); } });
  // 입 — line·smile·open·frown·small. 12/29 말할 때 벌어지는 입 안(mouthIn)
  let mouth;
  if (mouthT === 'smile' || mouthT === 'frown') { mouth = arc(0.075, 0.014, 0, Math.PI, 0x333333); mouth.rotation.z = mouthT === 'smile' ? Math.PI : 0; mouth.position.set(0, mouthT === 'smile' ? 0.17 : 0.1, -0.375); }
  else if (mouthT === 'open') { mouth = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), flat(0x2a2a2a)); mouth.scale.set(1.2, 0.8, 0.4); mouth.position.set(0, 0.13, -0.38); }
  else { mouth = new THREE.Mesh(new THREE.BoxGeometry(mouthT === 'small' ? 0.07 : 0.12, 0.025, 0.03), flat(0x333333)); mouth.position.set(0, 0.13, -0.38); }
  headG.add(mouth);
  const mouthIn = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), flat(0x2a2422)); mouthIn.position.set(0, 0.125, -0.372); mouthIn.visible = false; headG.add(mouthIn);
  const mouthY = mouth.position.y;
  // 수염 — mustache·beard·goatee
  if (beard === 'mustache' || beard === 'beard') { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.045, 0.04), flat(0x222222)); m.position.set(0, 0.19, -0.39); headG.add(m); }
  if (beard === 'beard') { const b = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), hm); b.scale.set(1, 0.9, 0.9); b.position.set(0, 0.22, -0.08); headG.add(b); }
  if (beard === 'goatee') { const b = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.22, 8), hm); b.rotation.x = Math.PI; b.position.set(0, -0.02, -0.33); headG.add(b); }
  const light = grayOf(Math.min(.92, lumOf(coat) + .35));
  if (detail && outfit === 'coat') { // 옷 세부: 깃·단추줄·허리띠·소매끝 — 멀리서도 '옷 입은 사람'으로 읽히게
    const col = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 6, 16), cloth(trim)); col.rotation.x = Math.PI / 2; col.position.y = 1.45; torso.add(col);
    box(0.06, 1.0, 0.05, trim, 0, 0.75, -0.6, torso);
    [1.05, 0.75, 0.45].forEach(y => { const bt = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 4), flat(0x111111)); bt.position.set(0, y, -0.63); torso.add(bt); });
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.12, 18), lam(0x1c1c1c)); belt.position.y = 0.12; torso.add(belt);
    [-1, 1].forEach(sd => { const pk = box(0.3, 0.04, 0.05, trim, sd * 0.3, 0.36, -0.6, torso); pk.rotation.y = sd * 0.2; });   // 주머니 덮개
  }
  if (outfit === 'suit') { // 양복: 흰 셔츠 V + 넥타이 + 옷깃
    const sh2 = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.6, 3), lam(0xefede8)); sh2.rotation.x = Math.PI; sh2.position.set(0, 1.18, -0.56); sh2.scale.z = 0.2; torso.add(sh2);
    box(0.09, 0.5, 0.04, 0x1a1a1a, 0, 1.08, -0.6, torso);
    [-1, 1].forEach(sd => { const l = box(0.14, 0.6, 0.04, trim, sd * 0.2, 1.1, -0.58, torso); l.rotation.z = sd * 0.35; });
    [0.75, 0.5].forEach(y => { const bt = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 4), flat(0x111111)); bt.position.set(0.12, y, -0.62); torso.add(bt); });
  }
  if (outfit === 'sweater') { // 스웨터: 목폴라 + 밑단·가슴 줄무늬
    const tn = cyl(0.24, 0.26, 0.22, trim, 0, 1.47, 0, torso, 14); tn.material = cloth(trim, 2);
    [0.2, 0.32, 0.95, 1.05].forEach(y => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.615, 0.02, 4, 24), flat(trim)); r.rotation.x = Math.PI / 2; r.position.y = y; torso.add(r); });
  }
  if (outfit === 'apron') { // 앞치마: 밝은 천 + 끈
    const ap = box(0.78, 1.25, 0.05, light, 0, 0.55, -0.63, torso); ap.material = cloth(light, 1.6);
    box(0.05, 0.3, 0.05, light, -0.28, 1.3, -0.6, torso); box(0.05, 0.3, 0.05, light, 0.28, 1.3, -0.6, torso);
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.63, 0.06, 18), lam(light)); st.position.y = 0.6; torso.add(st);
    box(0.3, 0.22, 0.03, trim, 0.2, 0.3, -0.66, torso); // 주머니
  }
  if (outfit === 'jeogori') { // 한복 저고리: 짧은 윗옷 + 동정(흰 깃) + 옷고름
    const dj = box(0.08, 0.5, 0.04, 0xf4f3ef, -0.08, 1.2, -0.58, torso); dj.rotation.z = 0.6;
    const g1 = box(0.07, 0.55, 0.03, light, 0.12, 0.85, -0.63, torso); g1.rotation.z = 0.12; const g2 = box(0.07, 0.42, 0.03, light, 0.22, 0.9, -0.62, torso); g2.rotation.z = -0.15;
    const kn = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), lam(light)); kn.position.set(0.15, 1.12, -0.63); torso.add(kn);
  }
  if (outfit === 'durumagi' || outfit === 'longcoat') { // 두루마기·긴 외투: 무릎 아래까지
    const lc = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.85, 1.5, 18, 1, true), new THREE.MeshLambertMaterial({ color: coat, side: THREE.DoubleSide, bumpMap: grainTex('cloth'), bumpScale: 1.2 })), 40); lc.position.y = -0.55; torso.add(lc);
    box(0.05, 2.2, 0.04, trim, 0.08, 0.2, -0.66, torso);
    if (outfit === 'durumagi') { const kn = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), lam(trim)); kn.position.set(0.2, 1.0, -0.64); torso.add(kn); box(0.06, 0.5, 0.03, trim, 0.24, 0.72, -0.66, torso); }
  }
  if (outfit === 'vest') { // 셔츠 + 조끼: 소매는 밝게
    sleeve = sleeve ?? light; const sh3 = box(0.4, 0.5, 0.04, light, 0, 1.15, -0.57, torso); sh3.scale.x = 0.7;
    [1.0, 0.75, 0.5, 0.25].forEach(y => { const bt = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), flat(0x111111)); bt.position.set(0, y, -0.63); torso.add(bt); });
  }
  // 치마 — 11/24 "여자 치마가 맨날 똑같다": a(무릎 A라인)·long(발목)·pleat(주름)·pencil(H라인)·tiered(층층)·chima(한복 치마, 가슴부터 바닥)
  // 12/29 치마는 허리(skG)에 매달려 몸을 늦게 따라 흔들린다
  const skG = new THREE.Group(); skG.position.y = 1.98; inner.add(skG);
  if (skirt) { const sc = skirtC ?? grayOf(Math.max(.15, lumOf(coat) - (FR() > .5 ? .18 : -.12)));
    const sk = (rt, rb, h, top, seg = 24, th = 40) => { const m = inked(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg, 1, true), new THREE.MeshLambertMaterial({ color: sc, side: THREE.DoubleSide, bumpMap: grainTex('cloth'), bumpScale: 1.4 })), th); m.position.y = top - h / 2 - 1.98; skG.add(m); return m; };
    const hem = (r, y) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.025, 4, 28), flat(grayOf(Math.max(.08, lumOf(sc) - .2)))); t.rotation.x = Math.PI / 2; t.position.y = y - 1.98; skG.add(t); };
    if (skirt === 'a') { sk(0.64, 1.02, 1.15, 1.98); hem(1.02, 0.83); }
    else if (skirt === 'long') { sk(0.64, 1.12, 1.8, 1.98); hem(1.12, 0.18); }
    else if (skirt === 'pleat') { sk(0.64, 0.98, 1.05, 1.98, 14, 8); }
    else if (skirt === 'pencil') { sk(0.64, 0.6, 1.05, 1.98); box(0.04, 0.35, 0.02, grayOf(Math.max(.08, lumOf(sc) - .2)), 0, 1.12 - 1.98, 0.6, skG); }
    else if (skirt === 'tiered') { sk(0.64, 0.86, 0.6, 1.98); sk(0.86, 1.12, 0.65, 1.42); hem(0.86, 1.38); hem(1.12, 0.77); }
    else if (skirt === 'chima') { sk(0.66, 1.35, 2.75, 2.95, 28); hem(1.35, 0.2); line([[0.9, 0.25 - 1.98, -0.95], [0.5, 2.6 - 1.98, -0.45]], skG); }
  }
  if (scarf != null) { const sc = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.11, 8, 16), cloth(scarf, 2)); sc.rotation.x = Math.PI / 2; sc.position.y = 1.47; torso.add(sc); }
  const sway = [];   // 늦게 따라오는 머리카락: {m, base, amp, k}
  if (hair === 'long') { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.56, 1.0, 18, 1, true, -Math.PI * 0.68, Math.PI * 1.36), hairM(hairC, { side: THREE.DoubleSide })); l.geometry.translate(0, -0.5, 0); l.position.set(0, 0.45, 0.05); headG.add(l); sway.push({ m: l, base: 0, amp: 0.05 }); }
  if (hair === 'bun') { const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), hm); b.position.set(0, 0.62, 0.25); headG.add(b); }
  if (hair === 'bob') { const bb = new THREE.Mesh(new THREE.SphereGeometry(0.49, 22, 14, -0.45, Math.PI + 0.9, 0, Math.PI * 0.66), hairM(hairC, { side: THREE.DoubleSide })); bb.position.y = 0.3; headG.add(bb); }
  if (hair === 'ponytail') { const pg = new THREE.Group(); pg.position.set(0, 0.52, 0.42); headG.add(pg); const t = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.5, 4, 8), hm); t.position.set(0, -0.28, 0.06); pg.add(t); pg.rotation.x = 0.35; const tie = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), flat(0x111111)); pg.add(tie); sway.push({ m: pg, base: 0.35, amp: 0.12 }); }
  if (hair === 'braid') { const bg = new THREE.Group(); bg.position.set(0, 0.32, 0.44); headG.add(bg); [0, 1, 2, 3, 4].forEach(i => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.11 - i * 0.008, 8, 6), hm); b.position.set(0, -0.12 - i * 0.18, i * 0.02); bg.add(b); }); sway.push({ m: bg, base: 0, amp: 0.08 }); }
  if (hair === 'curly') for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2, b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), hm); b.position.set(Math.cos(a) * 0.36, 0.5 + Math.sin(i * 1.7) * 0.06, Math.sin(a) * 0.36 + 0.06); headG.add(b); }
  if (hair === 'bald') { cap.visible = false; back.scale.y = 0.55; back.position.y = 0.2; }
  if (hair === 'topknot' || hair === 'gat') { const tk = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), hm); tk.position.set(0, 0.78, 0); headG.add(tk); const mg = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.03, 4, 20), flat(0x1a1a1a)); mg.rotation.x = Math.PI / 2; mg.position.y = 0.5; headG.add(mg); }
  if (hair === 'gat') { const br2 = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.03, 28), new THREE.MeshLambertMaterial({ color: 0x1a1a1a, transparent: true, opacity: 0.85 })); br2.position.y = 0.62; headG.add(br2); cyl(0.3, 0.36, 0.5, 0x1a1a1a, 0, 0.88, 0, headG, 16); [-1, 1].forEach(sd => line([[sd * 0.4, 0.62, -0.05], [sd * 0.3, 0.05, -0.2]], headG)); }
  if (hair === 'fedora') { cyl(0.6, 0.6, 0.04, 0x262626, 0, 0.6, 0, headG, 24); cyl(0.36, 0.42, 0.32, 0x333333, 0, 0.77, 0, headG, 18); const bd = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.03, 4, 20), flat(0x111111)); bd.rotation.x = Math.PI / 2; bd.position.y = 0.66; headG.add(bd); }
  if (hair === 'beret') { const be = new THREE.Mesh(new THREE.SphereGeometry(0.46, 16, 8, 0, Math.PI * 2, 0, Math.PI * 0.4), cloth(0x2e2e2e, 2)); be.scale.y = 0.7; be.position.set(0.06, 0.48, 0.02); be.rotation.z = -0.2; headG.add(be); }
  if (hair === 'kerchief') { const km = new THREE.MeshLambertMaterial({ color: 0xa8a59e, side: THREE.DoubleSide, bumpMap: grainTex('cloth'), bumpScale: 1.4 }); const kc = new THREE.Mesh(new THREE.SphereGeometry(0.46, 18, 10, -0.35, Math.PI + 0.7, 0, Math.PI * 0.62), km); const kf = new THREE.Mesh(new THREE.SphereGeometry(0.46, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.2), km); kf.position.y = 0.32; headG.add(kf); kc.position.y = 0.3; headG.add(kc); const kt = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.25, 6), km); kt.position.set(0, 0.2, 0.45); kt.rotation.x = 1.3; headG.add(kt); sway.push({ m: kt, base: 1.3, amp: 0.1 }); }
  if (hair === 'cap') { const c = cyl(0.45, 0.45, 0.22, 0x333333, 0, 0.55, 0, headG); c.material = cloth(0x333333, 1.5); const bill = box(0.6, 0.05, 0.4, 0x333333, 0, 0.47, -0.45, headG); }
  if (backpack) { box(1.0, 1.25, 0.5, 0x4a4a4a, 0, 0.8, 0.6, torso).material = cloth(0x4a4a4a, 1.6); box(1.04, 0.42, 0.56, 0x333333, 0, 1.3, 0.62, torso); }
  // 팔: 어깨 → 위팔 → 팔꿈치 → 아래팔 → 손(손바닥 + 엄지, 편 손이면 네 손가락)
  const arm = sd => { const sp = new THREE.Group(); sp.position.set(sd * 0.8, 1.3, 0); torso.add(sp);
    const up = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.62, 4, 10), coatM), 40); up.position.y = -0.42; sp.add(up); up.userData.sleeve = 1;
    const el = new THREE.Group(); el.position.y = -0.84; sp.add(el);
    const fo = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.55, 4, 10), coatM), 40); fo.position.y = -0.38; el.add(fo); fo.userData.sleeve = 1;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 10), lam(trim)); cuff.position.y = -0.66; el.add(cuff);
    const hg = new THREE.Group(); hg.position.y = -0.78; el.add(hg);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), skM); palm.scale.set(0.95, 1.12, 0.66); palm.position.y = -0.03; hg.add(palm);
    const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.1, 3, 6), skM); thumb.position.set(-sd * 0.08, -0.04, -0.07); thumb.rotation.set(-0.5, 0, -sd * 0.5); hg.add(thumb);
    const fingers = new THREE.Group(); hg.add(fingers); fingers.visible = false;
    [-0.065, -0.022, 0.022, 0.065].forEach((fx, i) => { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.13 - Math.abs(fx) * 0.5, 3, 6), skM); f.position.set(fx * 1.1, -0.2, 0); f.rotation.z = -fx * 2.4; fingers.add(f); });
    const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.24, 3, 6), skM); finger.position.y = -0.22; finger.visible = false; hg.add(finger);
    const grip = new THREE.Group(); grip.position.y = -0.85; el.add(grip); // 손 안쪽 — 소품은 여기 붙인다(K.person().hold)
    return { sp, el, finger, grip, hg, fingers, palm }; };
  const A = { L: arm(-1), R: arm(1) };
  if (sleeve != null) torso.traverse(o => { if (o.userData.sleeve) o.material = cloth(sleeve); });
  function setArm(a, o = {}, sd, sh = 0, lifeSw = 0) { a.sp.rotation.x = (o.fwd || 0) + lifeSw; a.sp.rotation.z = sd * (0.1 + (o.out || 0)); a.sp.rotation.y = sd * (o.twist || 0); a.sp.position.y = 1.3 + 0.16 * sh;
    a.el.rotation.x = Math.abs(o.elbow || 0); /* 팔꿈치는 늘 앞으로만 굽는다(부호 무시) */
    a.finger.visible = !!o.point; a.fingers.visible = !!o.open && !o.point; a.hg.rotation.x = o.open ? -0.35 : 0; a.palm.scale.z = o.open ? 0.45 : 0.66; }
  const setLeg = (l, o = {}) => { l.h.rotation.x = o.fwd || 0; l.h.rotation.z = o.side || 0; l.kn.rotation.x = -Math.abs(o.knee || 0); };
  const ext = (o = {}) => 0.9 * Math.cos(o.fwd || 0) + 0.9 * Math.cos((o.fwd || 0) - Math.abs(o.knee || 0));   // 엉덩이→발 높이
  const P = { root, inner, torso, headG, hands: { L: A.L.grip, R: A.R.grip }, __f: -1, lastO: {},
    // 11/18 발행인 "봉투가 공중에 떠 있다" → 소품은 월드 좌표로 놓지 말고 손에 붙인다.
    // hold('R', mesh, { at:[x,y,z], rot:[rx,ry,rz] }) — at 은 손 기준(아래 -y = 손끝 방향). 팔을 움직이면 소품도 따라온다.
    hold(side, obj, { at = [0, -0.12, 0], rot = [0, 0, 0] } = {}) { const g = A[side].grip; if (obj.parent) obj.parent.remove(obj); g.add(obj); obj.position.set(...at); obj.rotation.set(...rot); return obj; },
    act(name, ph, o) { return P.pose(act(name, ph, o)); },
    pose(o = {}) { P.__f = CLK.frame; P.lastO = o;
      const L = o.life ?? 1, ph = CLK.ph, s = (k, i) => Math.sin(k * ph + PH[i]);
      const u = ((ph / 6.283) % 1 + 1) % 1;
      // 저절로: 숨(가슴 부풂), 고개 미세 흔들림, 무게 옮기기(한쪽 무릎 살짝), 팔 흔들림 — 모두 반복 한 바퀴에 맞물림
      const br = s(2, 0) * L; torso.scale.set(1 + 0.007 * br, 1 + 0.012 * br, 1 + 0.01 * br);
      headG.rotation.y = (o.headYaw || 0) + 0.035 * L * s(1, 1); headG.rotation.x = (o.headPitch || 0) + 0.025 * L * s(2, 2); headG.rotation.z = (o.headTilt || 0) + 0.02 * L * s(1, 3);
      torso.rotation.y = o.torsoYaw || 0; torso.rotation.x = o.lean || 0; torso.rotation.z = (o.side || 0) + 0.012 * L * s(1, 4);
      const legGiven = !!(o.legL || o.legR), wsh = legGiven ? 0 : 0.06 * L * (0.5 + 0.5 * s(1, 4));
      const lL = o.legL || { knee: wsh }, lR = o.legR || { knee: 0.06 * L - wsh };
      setLeg(LG.L, lL); setLeg(LG.R, lR);
      const drop = o.ground === false ? 0 : 1.8 - Math.max(ext(lL), ext(lR));
      inner.position.y = (o.bob || 0) - drop; inner.position.x = 0.025 * L * s(1, 4) * (legGiven ? 0 : 1);
      if (shd) { const hgt = Math.max(0, inner.position.y); shd.scale.set(1 - 0.25 * Math.min(1, hgt), 0.75 * (1 - 0.25 * Math.min(1, hgt)), 1); }
      const sw = 0.03 * L; setArm(A.L, o.armL, -1, o.shrug || 0, (o.armL && o.armL.fwd > 0.6) ? 0 : sw * s(1, 2)); setArm(A.R, o.armR, 1, o.shrug || 0, (o.armR && o.armR.fwd > 0.6) ? 0 : sw * s(1, 3));
      // 깜박임: 반복마다 두 번(사람마다 다른 때), blink 를 주면 그대로
      const bl = o.blink != null ? o.blink : L * Math.max(...BLINK.map(a => { const d = cyc(u, a); return d < 0.022 ? 1 - d / 0.022 : 0; }));
      eyeMs.forEach(e => e.scale.y = Math.max(0.12, 1 - 0.9 * bl));
      browMs.forEach(b => { b.position.y = b.userData.by + 0.045 * (o.brow || 0); b.rotation.z = b.userData.sd * (b.userData.bz + 0.3 * Math.min(0, o.brow || 0)); });
      // 입: talk(고정으로 벌림 0~1) + chat(말하는 입놀림 세기)
      const chat = o.chat ? o.chat * Math.abs(Math.sin(ph * 11 + PH[0])) * (0.55 + 0.45 * Math.sin(ph * 3 + PH[1])) : 0, op = Math.min(1, (o.talk || 0) + chat);
      mouthIn.visible = op > 0.06; mouthIn.scale.set(1.1 - 0.2 * op, 0.25 + 0.85 * op, 0.35); mouth.position.y = mouthY + 0.015 * op;
      // 늦게 따라오는 것: 머리카락·치마 (몸보다 박자가 늦음)
      sway.forEach(w => { w.m.rotation.x = w.base + w.amp * L * Math.sin(2 * ph + PH[2] - 0.9) - 0.4 * (o.lean || 0) - 0.3 * (o.headPitch || 0); });
      skG.rotation.z = -0.3 * (o.side || 0) + 0.015 * L * Math.sin(ph + PH[4] - 0.8); skG.rotation.x = 0.25 * ((lL.fwd || 0) + (lR.fwd || 0)) * 0.5 + 0.01 * L * Math.sin(2 * ph + PH[2] - 0.8);
      return P; },
    __live() { P.pose(P.lastO); } };
  PEOPLE.push(P);
  P.pose({});
  return P;
}

// ---------- 동작 사전 (12/29 발행인 "모션을 훨씬 더 다양하게", 소곤수첩 act.py 방식) ----------
// K.act(이름, ph, {mirror, off}) → pose 값. P.pose(K.act('wave', ph)) 또는 P.act('wave', ph)
// K.seq(ph, [['walk',0,.4],['wave',.45,.75],['bow',.8,1]]) → 한 반복 안에서 동작을 부드럽게 이어 붙임(구간 끝에서 서로 섞임)
// K.blend(a, b, w) → 두 pose 섞기. 값은 모두 ph 의 정수배 sin 이라 3초 반복이 끊기지 않는다.
const ACTS = {
  idle: () => ({}),
  talk: (ph, S) => ({ chat: 0.9, headYaw: 0.12 * S(1), headPitch: 0.05 * S(2), headTilt: 0.06 * S(1, 1), torsoYaw: 0.06 * S(1), armR: { fwd: 0.55 + 0.18 * S(2), out: 0.22, elbow: 1.2 + 0.2 * S(3), open: true, twist: 0.3 }, armL: { fwd: 0.15, out: 0.06, elbow: 0.3 } }),
  explain: (ph, S) => ({ chat: 0.9, brow: 0.3 * Math.max(0, S(2)), headTilt: 0.08 * S(1), torsoYaw: 0.08 * S(1), armR: { fwd: 0.75 + 0.15 * S(2), out: 0.32 + 0.1 * S(2, 1), elbow: 1.0, open: true, twist: 0.4 }, armL: { fwd: 0.7 - 0.15 * S(2), out: 0.32 - 0.1 * S(2, 1), elbow: 1.05, open: true, twist: 0.4 } }),
  listen: (ph, S) => ({ headTilt: 0.14, headPitch: -0.06 + 0.07 * Math.max(0, S(4)), armL: { fwd: 0.6, out: -0.25, elbow: 1.7 }, armR: { fwd: 0.55, out: -0.25, elbow: 1.7 } }),
  nod: (ph, S) => ({ headPitch: -0.28 * Math.max(0, S(6)), torsoYaw: 0.03 * S(1), chat: 0.2 }),
  shake: (ph, S) => ({ headYaw: 0.4 * S(6), headPitch: -0.05, brow: -0.3, armR: { fwd: 0.4, out: 0.2, elbow: 0.8, open: true } }),
  point: (ph, S) => ({ headYaw: -0.45, torsoYaw: -0.22, chat: 0.5, armR: { fwd: 1.45 + 0.08 * Math.max(0, S(4)), out: 0.2, elbow: 0.12, point: true }, armL: { fwd: 0.1, out: 0.05 } }),
  pointUp: (ph, S) => ({ headPitch: 0.35, brow: 0.6, armR: { fwd: 2.7 + 0.08 * S(4), out: 0.1, elbow: 0.1, point: true }, armL: { fwd: 0.2, elbow: 0.4 } }),
  wave: (ph, S) => ({ headTilt: 0.12, chat: 0.3, side: -0.04, armR: { fwd: 0.35, out: 2.45 + 0.32 * S(6), elbow: 0.55, open: true }, armL: { fwd: 0.05, out: 0.04 } }),
  beckon: (ph, S) => ({ headTilt: -0.1, lean: -0.05, armR: { fwd: 1.3, out: 0.15, elbow: 1.0 + 0.7 * Math.max(0, S(4)), open: true, twist: -0.6 } }),
  shrug: (ph, S, W) => { const k = W(0.15, 0.7, 0.15); return { shrug: k, headTilt: 0.22 * k, brow: 0.6 * k, chat: 0.3 * k, armL: { fwd: 0.35 * k, out: 0.45 * k, elbow: 1.5 * k, open: true, twist: 0.6 * k }, armR: { fwd: 0.35 * k, out: 0.45 * k, elbow: 1.5 * k, open: true, twist: 0.6 * k } }; },
  think: (ph, S) => ({ headTilt: 0.16, headPitch: 0.12 + 0.05 * S(1), headYaw: 0.2 + 0.06 * S(1), brow: -0.2, armR: { fwd: 1.05, out: -0.18, elbow: 2.25 + 0.06 * S(4) }, armL: { fwd: 0.65, out: -0.3, elbow: 1.7 } }),
  scratch: (ph, S) => ({ headTilt: -0.18, headPitch: -0.05, brow: 0.3, armR: { fwd: 2.0, out: 0.55, elbow: 2.1 + 0.15 * S(12) } }),
  facepalm: (ph, S) => ({ headPitch: -0.35, headYaw: 0.06 * S(4), lean: -0.06, armR: { fwd: 1.25, out: -0.22, elbow: 2.05, open: true }, armL: { fwd: 0.1 } }),
  surprise: (ph, S, W) => { const k = W(0.08, 0.6, 0.06); return { brow: k, talk: 0.75 * k, lean: 0.1 * k, bob: 0.08 * k * Math.max(0, S(2)), armL: { fwd: 0.7 * k, out: 0.55 * k, elbow: 0.9 * k, open: true }, armR: { fwd: 0.7 * k, out: 0.55 * k, elbow: 0.9 * k, open: true } }; },
  laugh: (ph, S) => ({ talk: 0.35, chat: 0.6, lean: 0.06 + 0.05 * S(10), headPitch: 0.2 + 0.05 * S(10), armR: { fwd: 0.5, out: -0.2, elbow: 1.4 }, armL: { fwd: 0.2, out: 0.1, elbow: 0.6 + 0.2 * S(10) } }),
  cry: (ph, S) => ({ headPitch: -0.35, lean: -0.08, side: 0.02 * S(14), brow: -0.5, armL: { fwd: 1.2, out: -0.18, elbow: 2.1 }, armR: { fwd: 1.2, out: -0.18, elbow: 2.1 } }),
  angry: (ph, S) => ({ brow: -1, lean: -0.1, headPitch: -0.08, chat: 0.6, armL: { fwd: 0.25, out: 0.3, elbow: 1.0 }, armR: { fwd: 0.25 + 0.25 * Math.max(0, S(4)), out: 0.3, elbow: 1.0 }, legR: { fwd: 0.25 * Math.max(0, S(4)), knee: 0.3 * Math.max(0, S(4)) }, legL: {} }),
  bow: (ph, S, W) => { const k = W(0.2, 0.7, 0.15); return { lean: -0.55 * k, headPitch: -0.2 * k, armL: { fwd: 0.25 * k, out: -0.1 * k }, armR: { fwd: 0.25 * k, out: -0.1 * k } }; },
  walk: (ph, S) => { const w = S(2); return { lean: -0.05, torsoYaw: 0.06 * w, headYaw: -0.03 * w, legL: { fwd: 0.42 * w, knee: 0.55 * Math.max(0, -S(2, 0.6)) }, legR: { fwd: -0.42 * w, knee: 0.55 * Math.max(0, S(2, 0.6)) }, armL: { fwd: -0.4 * w, out: 0.05, elbow: 0.35 }, armR: { fwd: 0.4 * w, out: 0.05, elbow: 0.35 } }; },
  run: (ph, S) => { const w = S(4); return { lean: -0.22, bob: 0.12 * Math.abs(S(4, 0.9)), torsoYaw: 0.1 * w, legL: { fwd: 0.75 * w, knee: 0.4 + 0.9 * Math.max(0, -S(4, 0.5)) }, legR: { fwd: -0.75 * w, knee: 0.4 + 0.9 * Math.max(0, S(4, 0.5)) }, armL: { fwd: -0.8 * w, out: 0.08, elbow: 1.6 }, armR: { fwd: 0.8 * w, out: 0.08, elbow: 1.6 } }; },
  sneak: (ph, S) => { const w = S(2); return { lean: -0.25, headYaw: 0.3 * S(1), legL: { fwd: 0.3 * w + 0.2, knee: 0.6 + 0.2 * Math.max(0, -w) }, legR: { fwd: -0.3 * w + 0.2, knee: 0.6 + 0.2 * Math.max(0, w) }, armL: { fwd: 0.6, out: 0.2, elbow: 1.0, open: true }, armR: { fwd: 0.6, out: 0.2, elbow: 1.0, open: true } }; },
  jump: (ph, S, W) => { const up = Math.max(0, S(2)), cr = Math.max(0, -S(2)); return { bob: 0.55 * up * up, lean: -0.15 * cr, legL: { fwd: 0.5 * cr + 0.3 * up, knee: 1.0 * cr + 0.6 * up }, legR: { fwd: 0.5 * cr + 0.1 * up, knee: 1.0 * cr + 0.4 * up }, armL: { fwd: 0.3 * up - 0.4 * cr, out: 2.4 * up, elbow: 0.3 }, armR: { fwd: 0.3 * up - 0.4 * cr, out: 2.4 * up, elbow: 0.3 }, talk: 0.5 * up }; },
  cheer: (ph, S) => ({ bob: 0.06 * Math.abs(S(4)), talk: 0.5, headPitch: 0.15, armL: { fwd: 0.3, out: 2.5 + 0.2 * S(4), elbow: 0.3 }, armR: { fwd: 0.3, out: 2.5 - 0.2 * S(4), elbow: 0.3 } }),
  clap: (ph, S) => { const c = Math.abs(S(6)); return { chat: 0.3, headTilt: 0.06 * S(2), armL: { fwd: 1.15, out: -0.32 + 0.25 * c, elbow: 1.0, open: true, twist: -0.5 }, armR: { fwd: 1.15, out: -0.32 + 0.25 * c, elbow: 1.0, open: true, twist: -0.5 } }; },
  read: (ph, S, W) => ({ headPitch: -0.38, headYaw: 0.06 * S(1), armL: { fwd: 0.95, out: -0.12, elbow: 1.35, open: true }, armR: { fwd: 0.95, out: -0.12 + 0.3 * W(0.6, 0.75, 0.05), elbow: 1.35, open: true } }),
  write: (ph, S) => ({ lean: -0.28, headPitch: -0.42, armR: { fwd: 0.95 + 0.04 * S(12), out: 0.05, elbow: 1.5 + 0.08 * S(12, 1) }, armL: { fwd: 0.75, out: -0.1, elbow: 1.6, open: true } }),
  lookAround: (ph, S) => ({ headYaw: 0.7 * S(1), headPitch: 0.06 * S(2), torsoYaw: 0.2 * S(1, -0.5), brow: 0.3, armR: { fwd: 1.9, out: 0.35, elbow: 2.1, open: true } }),
  reach: (ph, S) => ({ lean: -0.12, headPitch: 0.05, armL: { fwd: 1.4 + 0.1 * S(2), out: 0.08, elbow: 0.2, open: true }, armR: { fwd: 1.45 + 0.1 * S(2, 1), out: 0.08, elbow: 0.2, open: true }, legR: { fwd: -0.25, knee: 0.1 }, legL: { fwd: 0.15, knee: 0.15 } }),
  hug: (ph, S) => ({ headTilt: 0.2, lean: -0.05, side: 0.03 * S(2), armL: { fwd: 1.35, out: -0.45, elbow: 1.25 }, armR: { fwd: 1.35, out: -0.45, elbow: 1.25 } }),
  pray: (ph, S) => ({ headPitch: -0.28 + 0.03 * S(2), armL: { fwd: 0.95, out: -0.48, elbow: 1.9, open: true }, armR: { fwd: 0.95, out: -0.48, elbow: 1.9, open: true } }),
  salute: (ph, S) => ({ headPitch: 0.05, armR: { fwd: 1.5, out: 0.95, elbow: 2.35, open: true }, armL: { fwd: 0, out: 0 } }),
  dance: (ph, S) => ({ side: 0.12 * S(2), bob: 0.05 * Math.abs(S(4)), headTilt: -0.12 * S(2), talk: 0.25, legL: { fwd: 0.15 * S(2), knee: 0.35 * Math.max(0, S(2)) }, legR: { fwd: -0.15 * S(2), knee: 0.35 * Math.max(0, -S(2)) }, armL: { fwd: 0.8 + 0.4 * S(2), out: 1.0, elbow: 1.2 }, armR: { fwd: 0.8 - 0.4 * S(2), out: 1.0, elbow: 1.2 } }),
  stretch: (ph, S, W) => { const k = W(0.1, 0.65, 0.18); return { lean: 0.14 * k, headPitch: 0.25 * k, talk: 0.4 * k, bob: 0.05 * k, armL: { fwd: 2.8 * k, out: 0.2 * k, elbow: 0.15, open: true }, armR: { fwd: 2.8 * k, out: 0.2 * k, elbow: 0.15, open: true } }; },
  yawn: (ph, S, W) => { const k = W(0.15, 0.6, 0.15); return { talk: 0.95 * k, headPitch: 0.3 * k, brow: -0.3 * k, blink: 0.85 * k, armR: { fwd: 1.25 * k, out: -0.15 * k, elbow: 2.1 * k, open: true }, armL: { fwd: 0.6 * k, out: 0.6 * k, elbow: 0.5 * k } }; },
  shiver: (ph, S) => ({ side: 0.025 * S(24), headPitch: -0.12, brow: -0.4, shrug: 0.6, armL: { fwd: 0.9, out: -0.5, elbow: 2.0 }, armR: { fwd: 0.9, out: -0.5, elbow: 2.0 } }),
  watch: (ph, S, W) => ({ headPitch: -0.3, headYaw: 0.25, brow: 0.4 * W(0.4, 0.9, 0.1), armL: { fwd: 1.15, out: -0.05, elbow: 1.9, twist: 0.6 }, armR: { fwd: 0.95, out: -0.25, elbow: 1.6 } }),
  hips: (ph, S) => ({ headTilt: 0.1 * S(1), chat: 0.3, lean: 0.04, armL: { fwd: -0.35, out: 0.55, elbow: 1.35 }, armR: { fwd: -0.35, out: 0.55, elbow: 1.35 } }),
  armsCross: (ph, S) => ({ headTilt: -0.08, brow: -0.4, armL: { fwd: 0.85, out: -0.58, elbow: 1.95 }, armR: { fwd: 0.8, out: -0.6, elbow: 1.9 } }),
  sit: (ph, S) => ({ ground: false, bob: -0.9, lean: 0.05, legL: { fwd: 1.55, knee: 1.55 }, legR: { fwd: 1.5, knee: 1.5 }, armL: { fwd: 0.7, out: 0.1, elbow: 0.9 }, armR: { fwd: 0.7, out: 0.1, elbow: 0.9 } }),
  kneel: (ph, S) => ({ legL: { fwd: 1.57, knee: 1.57 }, legR: { fwd: 0, knee: 1.57 }, lean: -0.08, headPitch: -0.15, armL: { fwd: 0.95, out: -0.48, elbow: 1.9, open: true }, armR: { fwd: 0.95, out: -0.48, elbow: 1.9, open: true } }),
  squat: (ph, S) => ({ legL: { fwd: 1.2, knee: 2.2, side: -0.15 }, legR: { fwd: 1.2, knee: 2.2, side: 0.15 }, lean: -0.3, headPitch: -0.3, armL: { fwd: 1.0, elbow: 0.6, open: true }, armR: { fwd: 1.3 + 0.1 * S(4), elbow: 0.4, open: true } }),
  tremble: (ph, S) => ({ lean: 0.12, side: 0.02 * S(26), brow: -0.6, talk: 0.3, armL: { fwd: 0.95, out: -0.32, elbow: 1.85, open: true }, armR: { fwd: 0.95, out: -0.32, elbow: 1.85, open: true } }),
  sigh: (ph, S, W) => { const up = W(0.1, 0.35, 0.1), dn = W(0.4, 0.9, 0.12); return { shrug: 0.7 * up - 0.2 * dn, headPitch: 0.15 * up - 0.3 * dn, talk: 0.35 * dn, lean: -0.08 * dn, armL: { fwd: 0.05, out: 0.05 }, armR: { fwd: 0.05, out: 0.05 } }; },
  greet: (ph, S, W) => { const k = W(0.1, 0.5, 0.12), b = W(0.55, 0.9, 0.12); return { chat: 0.5 * k, lean: -0.32 * b, headPitch: -0.15 * b, armR: { fwd: 0.35 * k + 0.25 * b, out: 2.4 * k + 0.3 * S(8) * k, elbow: 0.5 * k, open: true }, armL: { fwd: 0.25 * b, out: -0.1 * b } }; },
  give: (ph, S, W) => { const k = W(0.15, 0.75, 0.15); return { lean: -0.15 * k, headPitch: -0.1 * k, chat: 0.3 * k, armR: { fwd: 0.5 + 0.9 * k, out: 0.05, elbow: 1.3 - 1.0 * k, open: true }, armL: { fwd: 0.5 + 0.8 * k, out: 0.02, elbow: 1.3 - 0.9 * k, open: true } }; },
  carry: (ph, S) => { const w = S(2); return { lean: 0.06, legL: { fwd: 0.3 * w, knee: 0.4 * Math.max(0, -S(2, 0.6)) }, legR: { fwd: -0.3 * w, knee: 0.4 * Math.max(0, S(2, 0.6)) }, armL: { fwd: 1.0, out: -0.2, elbow: 1.2 }, armR: { fwd: 1.0, out: -0.2, elbow: 1.2 }, side: 0.03 * w }; },
  phone: (ph, S) => ({ chat: 0.8, headTilt: 0.15, headYaw: 0.1 * S(1), armR: { fwd: 1.0, out: 0.25, elbow: 2.35 }, armL: { fwd: 0.4, out: 0.25, elbow: 1.2 + 0.3 * S(2), open: true } }),
  wipeTears: (ph, S) => ({ headPitch: -0.25, headTilt: 0.12, brow: -0.6, armR: { fwd: 1.2 + 0.06 * S(6), out: 0.0, elbow: 2.25 }, armL: { fwd: 0.2 } }),
  fistPump: (ph, S, W) => { const k = W(0.2, 0.55, 0.06); return { talk: 0.6 * k, brow: 0.4 * k, bob: 0.05 * k, armR: { fwd: 0.4 + 1.2 * k, out: 0.3, elbow: 2.0 - 1.1 * k }, armL: { fwd: 0.4, out: 0.2, elbow: 1.2 }, legL: { knee: 0.25 }, legR: { knee: 0.1 } }; },
};
export const ACT_NAMES = Object.keys(ACTS);
const mirrorPose = p => { const q = Object.assign({}, p); [['armL', 'armR'], ['legL', 'legR']].forEach(([a, b]) => { q[a] = p[b]; q[b] = p[a]; }); ['headYaw', 'torsoYaw', 'headTilt', 'side'].forEach(k => { if (q[k] != null) q[k] = -q[k]; }); return q; };
export function act(name, ph, { mirror = false, off = 0, amp = 1 } = {}) {
  const f = ACTS[name]; if (!f) throw new Error('K.act: 모르는 동작 ' + name + ' (있는 것: ' + ACT_NAMES.join(', ') + ')');
  const p2 = ph + off, S = (k, o = 0) => Math.sin(k * p2 + o), W = (a, b, s) => win(p2, a, b, s);
  let p = f(p2, S, W); if (amp !== 1) p = blend({}, p, amp); return mirror ? mirrorPose(p) : p;
}
export function blend(a = {}, b = {}, w = 0.5) {
  const out = {}; const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  keys.forEach(k => { const x = a?.[k], y = b?.[k];
    if ((x && typeof x === 'object') || (y && typeof y === 'object')) out[k] = blend(x || {}, y || {}, w);
    else if (typeof x === 'boolean' || typeof y === 'boolean') out[k] = w < 0.5 ? !!x : !!y;
    else out[k] = (x || 0) * (1 - w) + (y || 0) * w; });
  if ('ground' in out) out.ground = (w < 0.5 ? a : b).ground !== false;
  return out;
}
// steps: [[이름, 시작(0~1), 끝(0~1), {mirror,off}], ...] — 구간 밖 soft 만큼 서로 섞인다(고리처럼 이어져 반복이 끊기지 않음)
export function seq(ph, steps, soft = 0.08) {
  const u = ((ph / 6.283185307) % 1 + 1) % 1; let acc = null, tot = 0;
  steps.forEach(([n, a, b, o]) => { const c = (a + b) / 2, half = (b - a) / 2, d = cyc(u, c); let w = d <= half ? 1 : Math.max(0, 1 - (d - half) / soft); w = w * w * (3 - 2 * w);
    if (w <= 0) return; const p = act(n, ph, o); acc = acc ? blend(acc, p, w / (tot + w)) : p; tot += w; });
  return acc || {};
}

// ---------- 배경 채우기 (11/14 발행인 "배경에도 아무것도 없다, 삽화에 리소스가 안 들어간다") ----------
// K.backdrop(scene, { kind: 'country'|'town'|'city'|'room'|'shore', seed, night, cx }) — 장면 뒤를 겹겹이(먼 산·중경·근경) 채운다.
// 인물·주요 사물은 z -6 ~ 4 안쪽에 두면 가리지 않는다. room 은 벽이 z=-7 에 선다.
function rnd(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
function tree(parent, x, z, s = 1, kind = 0, c = 0x8e8e88) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
  cyl(0.18, 0.25, 1.6, 0x5a5a56, 0, 0.8, 0, g, 8);
  if (kind === 0) { const m = inked(new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 9), lam(c)), 70); m.scale.set(1, 1.15, 1); m.position.y = 2.6; g.add(m); }
  else { [0, 1, 2].forEach(i => { const m = inked(new THREE.Mesh(new THREE.ConeGeometry(1.25 - i * 0.3, 1.5, 9), lam(c)), 60); m.position.y = 2.0 + i * 0.85; g.add(m); }); }
  return g;
}
function house(parent, x, z, s = 1, rot = 0, wall = 0xd4d2cc, roof = 0x55534e, R = Math.random) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(s); parent.add(g);
  box(3, 2.2, 2.4, wall, 0, 1.1, 0, g);
  const rf = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.01, 2.0, 1.3, 4, 1), lam(roof)), 30); rf.rotation.y = Math.PI / 4; rf.scale.set(1.15, 1, 0.92); rf.position.y = 2.85; g.add(rf);
  box(0.6, 1.1, 0.06, 0x3a3a38, -0.6, 0.55, 1.22, g);
  box(0.7, 0.55, 0.06, 0x4a4a48, 0.7, 1.35, 1.22, g); box(0.05, 0.55, 0.08, 0xeeeeea, 0.7, 1.35, 1.24, g);
  if (R() > 0.5) box(0.35, 0.8, 0.35, 0x6a6a66, 0.9, 3.0, -0.4, g);
  return g;
}
export function backdrop(scene, { kind = 'country', seed = 1, night = false, cx = 0, near = true } = {}) {
  const R = rnd(seed), G = new THREE.Group(); scene.add(G);
  const tone = v => night ? Math.max(0.12, v - 0.42) : v;
  const gl = v => { const k = Math.round(tone(v) * 255); return (k << 16) | (k << 8) | k; };
  // 구름(낮) — 하늘이 비어 보이지 않게
  if (!night && kind !== 'room') for (let i = 0; i < 5; i++) { const c = new THREE.Group(); c.position.set(cx - 40 + i * 20 + R() * 8, 13 + R() * 6, -70 - R() * 15); G.add(c);
    for (let j = 0; j < 4; j++) { const p = inked(new THREE.Mesh(new THREE.SphereGeometry(2 + R() * 1.5, 12, 8), lam(0xf6f5f1)), 80); p.scale.y = 0.55; p.position.set(j * 2.4 - 3.6, R() * 0.8, 0); c.add(p); } }
  if (kind === 'country' || kind === 'town' || kind === 'shore') {
    // 먼 산 세 겹(멀수록 밝게)
    [[-85, 0.84, 34], [-65, 0.78, 26], [-48, 0.72, 20]].forEach(([z, v, r], li) => { for (let i = -2; i <= 2; i++) {
      const m = inked(new THREE.Mesh(new THREE.SphereGeometry(r, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), lam(gl(v))), 80);
      m.scale.set(1.3, 0.28 + R() * 0.2, 0.6); m.position.set(cx + i * r * 1.9 + (li - 1) * 9, -0.2, z); G.add(m); } });
  }
  if (kind === 'country') {
    for (let i = 0; i < 16; i++) tree(G, cx - 34 + i * 4.4 + R() * 2, -24 - R() * 12, 0.8 + R() * 0.6, R() > 0.6 ? 1 : 0, gl(0.6 + R() * 0.12));
    for (let i = 0; i < 3; i++) house(G, cx - 22 + i * 19 + R() * 5, -36 - R() * 6, 0.9, R() * 0.6 - 0.3, gl(0.85), gl(0.38), R);
    if (near) for (let i = 0; i < 14; i++) { const x = cx - 21 + i * 3; cyl(0.08, 0.08, 1.2, 0x55554f, x, 0.6, -12, G, 6); if (i) box(3, 0.08, 0.08, 0x55554f, x - 1.5, 0.95, -12, G); }
    if (near) for (let i = 0; i < 30; i++) { const t = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 4), lam(gl(0.55))); t.position.set(cx - 16 + R() * 32, 0.14, -10.5 + R() * 6); G.add(t); }
  }
  if (kind === 'town') {
    for (let i = 0; i < 9; i++) house(G, cx - 30 + i * 7.5 + R() * 2, -18 - R() * 8, 1 + R() * 0.3, R() * 0.4 - 0.2, gl(0.8 + R() * 0.1), gl(0.35 + R() * 0.15), R);
    for (let i = 0; i < 6; i++) { const x = cx - 25 + i * 10; cyl(0.12, 0.15, 7, 0x4a4a46, x, 3.5, -10, G, 6); box(1.4, 0.1, 0.1, 0x4a4a46, x, 6.6, -10, G);
      if (i) line([[x - 10, 6.5, -10], [x - 5, 5.9, -10], [x, 6.5, -10]], G); }
    for (let i = 0; i < 6; i++) tree(G, cx - 28 + i * 11 + R() * 3, -26 - R() * 4, 0.9, 0, gl(0.62));
  }
  if (kind === 'city') { for (let i = 0; i < 8; i++) building(G, cx - 35 + i * 10, -30 - R() * 10, 7, 7, 10 + R() * 18, seed + i); }
  if (kind === 'shore') {
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(260, 60), lam(gl(0.7))); sea.rotation.x = -Math.PI / 2; sea.position.set(cx, 0.02, -40); G.add(sea);
    for (let i = 0; i < 18; i++) { const x = cx - 40 + R() * 80, z = -14 - R() * 40; line([[x, 0.05, z], [x + 1.6, 0.05, z]], G); }
    for (let i = 0; i < 2; i++) { const b = new THREE.Group(); b.position.set(cx - 15 + i * 26, 0, -30 - i * 8); G.add(b); box(3, 0.6, 1, 0x55534e, 0, 0.3, 0, b); cyl(0.05, 0.05, 2.5, 0x333333, 0, 1.8, 0, b, 5); }
  }
  if (kind === 'room') {
    box(40, 14, 0.4, gl(0.86), cx, 7, -7, G);
    // 창(밖이 밝게) + 창틀
    box(5, 3.6, 0.1, 0xf6f5f1, cx + 6, 5, -6.75, G); box(5.4, 0.25, 0.3, 0x55534e, cx + 6, 3.1, -6.7, G); box(5.4, 0.25, 0.3, 0x55534e, cx + 6, 6.9, -6.7, G);
    box(0.25, 4, 0.3, 0x55534e, cx + 3.4, 5, -6.7, G); box(0.25, 4, 0.3, 0x55534e, cx + 8.6, 5, -6.7, G); box(0.15, 3.6, 0.2, 0x55534e, cx + 6, 5, -6.7, G);
    // 액자·선반·책
    box(2.2, 1.6, 0.12, 0x3c3c3a, cx - 5, 5.6, -6.75, G); box(1.8, 1.2, 0.14, gl(0.7), cx - 5, 5.6, -6.72, G);
    box(4, 0.15, 0.8, 0x4a4a46, cx - 9, 3.6, -6.5, G);
    for (let i = 0; i < 9; i++) box(0.3, 0.7 + R() * 0.4, 0.6, gl(0.3 + R() * 0.4), cx - 10.6 + i * 0.4, 4.05, -6.5, G);
    // 걸레받이·바닥 러그
    box(40, 0.4, 0.2, 0x4a4a46, cx, 0.2, -6.75, G);
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(9, 5), lam(gl(0.62))); rug.rotation.x = -Math.PI / 2; rug.position.set(cx, 0.02, -1); G.add(rug);
    line([[cx - 4.3, 0.03, -3.3], [cx + 4.3, 0.03, -3.3], [cx + 4.3, 0.03, 1.3], [cx - 4.3, 0.03, 1.3], [cx - 4.3, 0.03, -3.3]], G);
  }
  return G;
}

// ---------- 오늘의 사나이 전용 인물 (11/17 발행인 "쫄라맨도 아니고 … 그림 퀄리티를 많이 올려야") ----------
// K.athlete(scene, {x,z,rot,scale, kind:'boxer'|'soldier'|'fighter'|'runner'|'judoka', skin, top, bottom, gear})
// 어깨·가슴·허벅지·종아리가 있는 몸, 무릎·팔꿈치 관절, 종목별 장비(글러브·트렁크·헬멧·방탄조끼·배낭·도복·러닝화).
// pose({armL:{fwd,out,elbow}, armR, legL:{fwd,knee}, legR, lean, torsoYaw, headYaw, headPitch, bob})
export function athlete(scene, { x = 0, z = 0, rot = 0, scale = 1, kind = 'boxer', skin = 0xd9d2c8, top = null, bottom = null, gear = 0x1e1e1e, hairC = 0x1c1c1c } = {}) {
  const bare = kind === 'boxer' || kind === 'fighter';
  top = top ?? ({ soldier: 0x6f6b62, judoka: 0xf2f0ea, runner: 0x3a3a3a }[kind] ?? skin);
  bottom = bottom ?? ({ boxer: 0x262626, fighter: 0x2a2a2a, soldier: 0x5a574f, judoka: 0xeeece6, runner: 0x2a2a2a }[kind]);
  const L = (c) => lam(c);
  const root = new THREE.Group(); root.position.set(x, 0, z); root.rotation.y = rot; root.scale.setScalar(scale); scene.add(root); contactShadow(root, 1.05);
  const hip = new THREE.Group(); hip.position.y = 2.35; root.add(hip);
  // 다리: 허벅지 → 무릎 → 종아리 → 신발
  const leg = sd => { const h = new THREE.Group(); h.position.set(sd * 0.28, 0, 0); hip.add(h);
    const th = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 0.78, 5, 12), L(bare ? skin : bottom)), 40); th.position.y = -0.56; h.add(th);
    const kn = new THREE.Group(); kn.position.y = -1.14; h.add(kn);
    const ca = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.74, 5, 12), L(bare ? skin : bottom)), 40); ca.position.y = -0.52; kn.add(ca);
    const shoe = inked(new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.24, 0.62), L(kind === 'judoka' ? skin : 0x1a1a1a)), 30); shoe.position.set(0, -1.06, -0.1); kn.add(shoe);
    if (kind === 'boxer') { const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 12), L(0x1a1a1a)); sock.position.y = -0.86; kn.add(sock); }
    if (kind === 'soldier') { const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 12), L(0x1a1a1a)); boot.position.y = -0.88; kn.add(boot); }
    return { h, kn }; };
  const LG = { L: leg(-1), R: leg(1) };
  // 골반·트렁크/바지
  const pel = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.5, 0.55, 18), L(bottom)), 40); pel.position.y = -0.05; hip.add(pel);
  if (kind === 'boxer') { const band = new THREE.Mesh(new THREE.CylinderGeometry(0.585, 0.585, 0.16, 18), L(0xf0eee8)); band.position.y = 0.2; hip.add(band);
    [-1, 1].forEach(sd => { const t = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.33, 0.42, 12), L(bottom)), 40); t.position.set(sd * 0.28, -0.32, 0); hip.add(t); }); }
  // 몸통: 허리 → 가슴(넓게) → 어깨 근육
  const torso = new THREE.Group(); torso.position.y = 0.2; hip.add(torso);
  const waist = inked(new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.47, 0.62, 18), L(top)), 40); waist.position.y = 0.34; torso.add(waist);
  const chest = inked(new THREE.Mesh(new THREE.SphereGeometry(0.72, 22, 16), L(top)), 40); chest.scale.set(1.12, 0.78, 0.66); chest.position.y = 1.02; torso.add(chest);
  if (bare) { [-1, 1].forEach(sd => { const pc = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), L(top)); pc.scale.set(1, 0.62, 0.42); pc.position.set(sd * 0.3, 1.0, -0.38); torso.add(pc); });
    line([[0, 0.55, -0.47], [0, 1.1, -0.46]], torso); [0.45, 0.62].forEach(y => line([[-0.18, y, -0.49], [0.18, y, -0.49]], torso)); }
  if (kind === 'soldier') { // 방탄조끼 + 탄입대 + 무전기 안테나 대신 배낭
    const v = inked(new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.05, 0.9), L(0x3e3c37)), 30); v.position.y = 0.88; torso.add(v);
    [-0.38, 0, 0.38].forEach(px => box(0.3, 0.32, 0.16, 0x2e2c28, px, 0.62, -0.5, torso));
    box(1.15, 1.45, 0.62, 0x4a4842, 0, 1.0, 0.72, torso); box(1.2, 0.38, 0.66, 0x34322e, 0, 1.78, 0.74, torso); cyl(0.2, 0.2, 1.2, 0x2a2926, 0, 1.6, 0.95, torso, 10).rotation.z = Math.PI / 2;
  }
  if (kind === 'judoka') { line([[-0.35, 1.45, -0.42], [0.2, 0.25, -0.52]], torso); line([[0.35, 1.45, -0.42], [-0.05, 0.6, -0.5]], torso);
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.57, 0.57, 0.14, 18), L(0x1a1a1a)); belt.position.y = 0.05; torso.add(belt); }
  // 목·머리
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 0.3, 12), L(skin)); neck.position.y = 1.55; torso.add(neck);
  const headG = new THREE.Group(); headG.position.y = 1.72; torso.add(headG);
  const head = inked(new THREE.Mesh(new THREE.SphereGeometry(0.4, 22, 16), L(skin)), 60); head.scale.set(0.95, 1.08, 1); head.position.y = 0.32; headG.add(head);
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 10), L(skin)); jaw.scale.set(1.0, 0.7, 0.9); jaw.position.set(0, 0.16, -0.1); headG.add(jaw);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.17, 8), L(skin)); nose.rotation.x = -Math.PI / 2; nose.position.set(0, 0.3, -0.43); headG.add(nose);
  [-1, 1].forEach(sd => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), L(skin)); e.scale.set(0.5, 1, 0.8); e.position.set(sd * 0.39, 0.3, 0.02); headG.add(e);
    const ey = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), flat(0x111111)); ey.scale.z = 0.5; ey.position.set(sd * 0.16, 0.38, -0.39); headG.add(ey);
    const br = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.03, 0.02), flat(0x222222)); br.position.set(sd * 0.17, 0.5, -0.38); br.rotation.z = sd * -0.18; headG.add(br); });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.03), flat(0x333333)); mouth.position.set(0, 0.15, -0.39); headG.add(mouth);
  const hm = L(hairC);
  if (kind === 'soldier') { const hel = inked(new THREE.Mesh(new THREE.SphereGeometry(0.47, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), L(0x4a4842)), 40); hel.position.y = 0.36; headG.add(hel);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.04, 6, 24), L(0x3a3934)); rim.rotation.x = Math.PI / 2; rim.position.y = 0.4; headG.add(rim); }
  else { const cap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.32), hm); cap.position.y = 0.36; headG.add(cap);
    const back = new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 14, -0.1, Math.PI + 0.2, 0, Math.PI * 0.62), hm); back.position.y = 0.36; headG.add(back); }
  // 팔: 어깨 근육 → 위팔 → 팔꿈치 → 아래팔 → 손/글러브
  const arm = sd => { const sp = new THREE.Group(); sp.position.set(sd * 0.88, 1.28, 0); torso.add(sp);
    const del = inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), L(bare ? skin : top)), 40); del.scale.set(1, 0.9, 1); sp.add(del);
    const up = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.55, 5, 12), L(bare ? skin : top)), 40); up.position.y = -0.42; sp.add(up);
    const el = new THREE.Group(); el.position.y = -0.82; sp.add(el);
    const fo = inked(new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.5, 5, 12), L(bare || kind === 'runner' ? skin : top)), 40); fo.position.y = -0.36; el.add(fo);
    let hand;
    if (kind === 'boxer') { hand = inked(new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), L(gear)), 40); hand.scale.set(0.95, 1.15, 1.05); hand.position.y = -0.82;
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.26, 12), L(0xf0eee8)); cuff.position.y = -0.58; el.add(cuff); }
    else if (kind === 'fighter') { hand = inked(new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), L(gear)), 40); hand.position.y = -0.74; }
    else { hand = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), L(kind === 'soldier' ? 0x2a2926 : skin)); hand.position.y = -0.72; }
    el.add(hand); return { sp, el }; };
  const A = { L: arm(-1), R: arm(1) };
  const setArm = (a, o = {}, sd) => { a.sp.rotation.x = o.fwd || 0; a.sp.rotation.z = sd * (0.12 + (o.out || 0)); a.el.rotation.x = Math.abs(o.elbow || 0); };
  const setLeg = (l, o = {}) => { l.h.rotation.x = o.fwd || 0; l.h.rotation.z = o.side || 0; l.kn.rotation.x = -Math.abs(o.knee || 0); };
  return { root, torso, headG, hip,
    pose(o = {}) { headG.rotation.y = o.headYaw || 0; headG.rotation.x = o.headPitch || 0; torso.rotation.y = o.torsoYaw || 0; torso.rotation.x = o.lean || 0;
      hip.position.y = 2.35 + (o.bob || 0); setArm(A.L, o.armL, -1); setArm(A.R, o.armR, 1); setLeg(LG.L, o.legL); setLeg(LG.R, o.legR); } };
}
