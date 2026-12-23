/* ---------- kit: the modelling toolbox and the one material every building shares ---------- */
/* Surface patterns, drawn by the shader in metres: */
const P = { plain: 0, straw: 1, rock: 2, ashlar: 3, brick: 4, plank: 5, tile: 6, glass: 7, metal: 8, energy: 9, crystal: 10, leaf: 11, punched: 12, stripe: 13, marble: 14, solar: 15, lattice: 16, concrete: 17, stained: 18, soil: 19 };
const mt = (hex, p = 0, gloss = 0, em = 0) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b, p, gloss, em]; };
/* em > 0 always glows, em < 0 glows at night only */
const M = {
  rock: mt('#8d8171', P.rock), rockD: mt('#6b6057', P.rock), rockW: mt('#a08a6c', P.rock), dark: mt('#0c0806'), ember: mt('#ff7a22', 0, 0, 3.2), glow: mt('#ffb35a', 0, 0, -3), hide: mt('#9b7248', P.plain), hideD: mt('#6d4a2d'), bone: mt('#e2d6bb'), ochre: mt('#b0452a'), log: mt('#6a4a2f', P.plank), logL: mt('#9a7448', P.plank),
  straw: mt('#c4a566', P.straw), strawD: mt('#96793f', P.straw), wattle: mt('#b28c5e', P.straw), mud: mt('#b98a5c', P.plain), soil: mt('#5a3d25', P.soil), wheat: mt('#cfa84a', P.straw), clay: mt('#c06a3a'), leaf: mt('#5c7f2f', P.leaf), leafD: mt('#3f6128', P.leaf), leafL: mt('#86a83c', P.leaf), water: mt('#3f8f92', P.plain, .45),
  marble: mt('#efe7d6', P.marble, .15), marbleD: mt('#cdbf9f', P.ashlar), plaster: mt('#ecdcbc', P.plain), ochrePl: mt('#dba765', P.plain), redPl: mt('#b5553a', P.plain), terra: mt('#c4643a', P.tile), terraD: mt('#a14f2f', P.tile), gold: mt('#ffc24d', P.plain, .75), bronze: mt('#a8713a', P.plain, .55), blue: mt('#2f5e9e'), 
  stone: mt('#a89f90', P.ashlar), stoneD: mt('#7d766b', P.ashlar), timber: mt('#4a3120', P.plank), daub: mt('#e6d8b8'), daubP: mt('#d9b79a'), daubB: mt('#c7cdbd'), slate: mt('#4b525e', P.tile), roofR: mt('#8e3b2a', P.tile), roofB: mt('#6a4a34', P.tile), red: mt('#b3282d'), cream: mt('#f1e3c2'), stained: mt('#5b7bd8', P.stained, .3, -2.6), lit: mt('#ffbf6b', 0, .3, -2.6),
  brick: mt('#9a4a35', P.brick), brickD: mt('#6e3529', P.brick), brickY: mt('#b58d5a', P.brick), brickW: mt('#9a4a35', P.punched, .15), brickWD: mt('#74402f', P.punched, .15), stoneW: mt('#b8a688', P.punched, .15), iron: mt('#3a3d42', P.metal, .45), ironR: mt('#6d4238', P.metal, .3), copper: mt('#5fa08a', P.metal, .25), brass: mt('#d1973e', 0, .7), zinc: mt('#7b8794', P.metal, .4), soot: mt('#2b2624', P.brick), lattice: mt('#4c4640', P.lattice, .3), glassH: mt('#9fd0c4', P.glass, .8),
  glass: mt('#3b6d8f', P.glass, 1), glassG: mt('#3f8a80', P.glass, 1), glassB: mt('#25364e', P.glass, 1), glassW: mt('#7fa2b8', P.glass, 1), glassZ: mt('#8a6a44', P.glass, 1), steel: mt('#aab3bc', P.metal, .55), steelD: mt('#4a525c', P.metal, .5), conc: mt('#b4b2ac', P.concrete), concD: mt('#84847f', P.concrete), white: mt('#eef0f0'), crane: mt('#f2b01e', P.lattice, .2), craneS: mt('#f2b01e'), orange: mt('#e8641e'), led: mt('#3fc3ff', P.energy, .4, 1.6), ledR: mt('#ff3f7a', P.energy, .4, 1.6), beacon: mt('#ff2a1a', 0, 0, 4), solar: mt('#16284e', P.solar, .9), apt: mt('#d8d2c6', P.punched, .2), aptD: mt('#9aa5ad', P.punched, .2), black: mt('#15171b', 0, .5),
  shell: mt('#f3f6f8', P.metal, .5), shellD: mt('#b9c6d2', P.metal, .55), bio: mt('#8fe0d8', P.glass, 1, 0), cy: mt('#3fe3ff', 0, .3, 2.4), cyF: mt('#3fe3ff', P.energy, .3, 2.2), mint: mt('#5dffb0', 0, .2, 2), sunny: mt('#ffc46a', 0, 0, 3.4), glassS: mt('#5fc4e6', P.glass, 1),
  void: mt('#1a1636', P.metal, .8), voidL: mt('#4a3f86', P.metal, .8), crys: mt('#6a3cff', P.crystal, .8, .8), crysC: mt('#18b8f0', P.crystal, .8, .7), crysP: mt('#f04ab8', P.crystal, .8, .7), vio: mt('#a45cff', 0, .3, 2.6), vioF: mt('#8a5cff', P.energy, .3, 2.6), star: mt('#ffdca0', 0, 0, 3.6), hole: mt('#000000'), disk: mt('#ff8a3a', P.energy, 0, 2.6), pearl: mt('#e9e2ff', P.metal, .8),
};

class Build {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.col = []; this.mat = []; this.idx = []; this.m = new THREE.Matrix4(); this.stack = []; this.emit = []; this.parts = []; this.h = 0; }
  at(x, y, z, ry, s, fn) { this.stack.push(this.m.clone()); this.m.multiply(new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), ry || 0), new V3(s || 1, s || 1, s || 1))); fn(this); this.m = this.stack.pop(); return this; }
  add(g, m, su = 1, sv = 1, uo = 0, vo = 0) {
    const base = this.pos.length / 3, p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, v = new V3(), nm = new THREE.Matrix3().getNormalMatrix(this.m);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(this.m); this.pos.push(v.x, v.y, v.z); if (v.y > this.h) this.h = v.y;
      const ao = this.noAo ? 1 : .62 + .38 * smooth(-.1, 1.7, v.y); v.fromBufferAttribute(n, i).applyMatrix3(nm); if (v.lengthSq() < 1e-8) v.set(0, 1, 0); v.normalize(); this.nor.push(v.x, v.y, v.z);
      const e = m[5] > 0 ? 1 : ao; this.col.push(m[0] * e, m[1] * e, m[2] * e); this.mat.push(m[3], m[4], m[5]);
      this.uv.push(u ? (Array.isArray(su) ? su[i] : u.getX(i) * su) + uo : 0, u ? (Array.isArray(sv) ? sv[i] : u.getY(i) * sv) + vo : 0); }
    if (g.index) for (const i of g.index.array) this.idx.push(base + i); else for (let i = 0; i < p.count; i++) this.idx.push(base + i);
    return this;
  }
  _t(g, x, y, z, ry, rx, rz) { if (rx || rz || ry) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0, 'YXZ'))); g.translate(x || 0, y || 0, z || 0); return g; }
  box(m, w, h, d, x = 0, y = 0, z = 0, ry, rx, rz) { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); const su = [], sv = [], U_ = [d, d, w, w, w, w], V_ = [h, h, d, d, h, h]; for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { su.push(g.attributes.uv.getX(f * 4 + k) * U_[f]); sv.push(g.attributes.uv.getY(f * 4 + k) * V_[f]); } return this.add(this._t(g, x, y, z, ry, rx, rz), m, su, sv); }
  cyl(m, rt, rb, h, x = 0, y = 0, z = 0, seg = 14, o = {}) { const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, !!o.open, o.t0 || 0, o.arc || TAU); g.translate(0, h / 2, 0); const c = Math.max(1, Math.round((rt + rb) * PI)); if (o.flat) return this.add(this._t(flat(g), x, y, z, o.ry, o.rx, o.rz), m, c, h); return this.add(this._t(g, x, y, z, o.ry, o.rx, o.rz), m, c, h); }
  cone(m, r, h, x, y, z, seg = 14, o) { return this.cyl(m, .001, r, h, x, y, z, seg, o); }
  sph(m, r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, seg = 16) { const g = new THREE.SphereGeometry(r, seg, seg * .7 | 0); g.scale(sx, sy, sz); g.computeVertexNormals(); g.translate(x, y, z); return this.add(g, m, r * 6, r * 3); }
  dome(m, r, x, y, z, sy = 1, seg = 20) { const g = new THREE.SphereGeometry(r, seg, 8, 0, TAU, 0, PI / 2); g.scale(1, sy, 1); g.computeVertexNormals(); g.translate(x, y, z); return this.add(g, m, r * 6, r * 1.6); }
  tor(m, R, r, x = 0, y = 0, z = 0, rx = PI / 2, ry = 0, rz = 0, arc = TAU, seg = 36, ts = 8) { const g = new THREE.TorusGeometry(R, r, ts, seg, arc); return this.add(this._t(g, x, y, z, ry, rx, rz), m, R * arc, r * 6); }
  lathe(m, pts, x = 0, y = 0, z = 0, seg = 24) { const g = new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg); g.translate(x, y, z); const R = Math.max(...pts.map(p => p[0])), H = pts[pts.length - 1][1] - pts[0][1]; return this.add(g, m, Math.round(R * TAU), Math.abs(H) || 1); }
  poly(tris, m, uvs) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(), 3)); g.computeVertexNormals(); const u = []; uvs.forEach(a => u.push(a[0], a[1])); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); return this.add(g, m); }
  /* pitched roof with its ridge along x; walls close the gable ends */
  gable(m, w, h, d, x = 0, y = 0, z = 0, ry = 0, o = {}) { const ov = o.over ?? .25, th = o.th ?? .12, sl = Math.hypot(d / 2, h), an = Math.atan2(h, d / 2), L = sl + ov, W = w + ov * 1.4;
    return this.at(x, y, z, ry, 1, b => { if (o.wall) b.poly([[w / 2, 0, d / 2], [w / 2, 0, -d / 2], [w / 2, h, 0], [-w / 2, 0, -d / 2], [-w / 2, 0, d / 2], [-w / 2, h, 0]], o.wall, [[0, 0], [d, 0], [d / 2, h], [0, 0], [d, 0], [d / 2, h]]);
      for (const s of [1, -1]) { const g = new THREE.BoxGeometry(W, th, L), su = [], sv = []; const U_ = [L, L, W, W, W, W], V_ = [th, th, L, L, th, th]; for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { su.push(g.attributes.uv.getX(f * 4 + k) * U_[f]); sv.push(g.attributes.uv.getY(f * 4 + k) * V_[f]); }
        g.translate(0, th / 2, L / 2); g.rotateX(an); if (s < 0) g.rotateY(PI); g.translate(0, h, 0); b.add(g, m, su, sv); } }); }
  hip(m, w, h, d, x = 0, y = 0, z = 0, ry = 0, ov = .25) { const a = w / 2 + ov, c = d / 2 + ov, k = Math.max(0, a - c), k2 = Math.max(0, c - a), A = [-a, 0, c], B = [a, 0, c], Cc = [a, 0, -c], D = [-a, 0, -c], E = [-k, h, k2], F = [k, h, -k2], sl = Math.hypot(h, Math.min(a, c));
    return this.at(x, y, z, ry, 1, b => { if (k2) b.poly([A, B, E, B, Cc, F, B, F, E, Cc, D, F, D, A, E, D, E, F], m, [[0, 0], [2 * a, 0], [a, sl], [0, 0], [2 * c, 0], [c + k2, sl], [0, 0], [c + k2, sl], [c - k2, sl], [0, 0], [2 * a, 0], [a, sl], [0, 0], [2 * c, 0], [c + k2, sl], [0, 0], [c + k2, sl], [c - k2, sl]]);
      else b.poly([A, B, F, A, F, E, B, Cc, F, Cc, D, E, Cc, E, F, D, A, E], m, [[0, 0], [2 * a, 0], [a + k, sl], [0, 0], [a + k, sl], [a - k, sl], [0, 0], [2 * c, 0], [c, sl], [0, 0], [2 * a, 0], [a + k, sl], [0, 0], [a + k, sl], [a - k, sl], [0, 0], [2 * c, 0], [c, sl]]); b.poly([A, D, Cc, A, Cc, B], m, [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]); }); }
  beam(m, r, a, c, seg = 5) { const p = new V3(...a), q = new V3(...c), l = p.distanceTo(q), g = new THREE.CylinderGeometry(r, r, l, seg, 1); g.translate(0, l / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), q.sub(p).normalize())); g.translate(...a); return this.add(g, m, r * 6, l); }
  rockk(m, r, x, y, z, sx = 1, sy = 1, sz = 1, seed = 1, det = 2) { const crag = m[3] === P.rock; const g0 = new THREE.IcosahedronGeometry(1, det), p = g0.attributes.position, v = new V3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = fbm(v.x * 1.3 + seed * 7.3 + v.z * .6, v.y * 1.3 + seed * 3.1 - v.z * .9, 3), rg = 1 - Math.abs(vnoise(v.x * 2.1 + seed * 5.7 + v.z, v.y * 1.6 + seed * 2.3 - v.z * .7) * 2 - 1), k = r * (.62 + .5 * n + (crag ? .24 * rg : .1)); p.setXYZ(i, v.x * k * sx + x, v.y * k * sy + y, v.z * k * sz + z); }
    g0.computeVertexNormals(); const su = [], sv = []; for (let i = 0; i < p.count; i++) { su.push((p.getX(i) + p.getZ(i) * .8)); sv.push(p.getY(i)); } return this.add(g0, m, su, sv); }
  /* window that lights up at night */
  win(x, y, z, w = .3, h = .45, ry = 0, m = M.lit) { return this.box(m, w, h, .06, x, y, z, ry); }
  smoke(x, y, z, k = 1) { this._e(0, x, y, z, k); return this; }
  fire(x, y, z, k = 1) { this._e(1, x, y, z, k); return this; }
  steam(x, y, z, k = 1) { this._e(2, x, y, z, k); return this; }
  spark(x, y, z, k = 1) { this._e(3, x, y, z, k); return this; }
  _e(t, x, y, z, k) { const v = new V3(x, y, z).applyMatrix4(this.m); this.emit.push([t, v.x, v.y, v.z, k]); }
  /* moving piece: mode 'spin' | 'swing' | 'bob' | 'launch' around its own pivot */
  part(x, y, z, mode, speed, axis, fn, ry = 0) { const b = new Build(); b.noAo = 1; fn(b); const v = new V3(x, y, z).applyMatrix4(this.m), e = new THREE.Euler().setFromRotationMatrix(this.m); this.parts.push({ g: b.geo(), beam: b.beamLight, r: b.portalR, x: v.x, y: v.y, z: v.z, ry: e.y + ry, mode, speed, axis }); this.h = Math.max(this.h, v.y + b.h * .6); return this; }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3)); g.setAttribute('aMat', new THREE.Float32BufferAttribute(this.mat, 3)); g.setIndex(this.idx); g.computeBoundingSphere(); return g; }
}
function flat(g) { const q = g.toNonIndexed(); q.computeVertexNormals(); return q; }

/* One physically lit material: patterns, bump, sky reflections, night windows and the construction cut */
function makeUber() {
  const uCut = { value: 1e5 }, uCutCol = { value: new THREE.Color('#ffb060') }, uBase = { value: 0 }, uTop = { value: 0 }, uTint = { value: new THREE.Color(1, 1, 1) }, uGhost = { value: 0 };
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 1 });
  Object.assign(m.userData, { uCut, uCutCol, uBase, uTop, uTint, uGhost });
  m.customProgramCacheKey = () => 'uber1';
  m.onBeforeCompile = s => { wire(s); s.uniforms.uSnow = LU.uSnow; Object.assign(s.uniforms, { uCut, uCutCol, uBase, uTop, uTint, uGhost });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aMat;varying vec3 vMat;varying vec2 vM;varying vec3 vW;varying float vSeed;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvMat=aMat;vM=uv;
#ifdef USE_INSTANCING
vec4 wp4=modelMatrix*instanceMatrix*vec4(transformed,1.);vec3 org=instanceMatrix[3].xyz;
#else
vec4 wp4=modelMatrix*vec4(transformed,1.);vec3 org=modelMatrix[3].xyz;
#endif
vW=wp4.xyz;vSeed=fract(org.x*.1371+org.z*.2713);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vMat;varying vec2 vM;varying vec3 vW;varying float vSeed;uniform vec2 uSnow;uniform float uCut,uBase,uTop,uGhost;uniform vec3 uCutCol,uTint;
${GLSL_COMMON}
float gH,gGloss;vec3 gE;float gIri;
float edge(float x,float w){float f=fwidth(x);return smoothstep(.5-w-f,.5-w+f,abs(fract(x)-.5));}
float bk(vec2 p,float w,out vec2 id){p.x+=.5*mod(floor(p.y),2.);id=floor(p);return max(edge(p.x,w*.5),edge(p.y,w));}
`).replace('#include <color_fragment>', `#include <color_fragment>
  float yy=vW.y-uBase;
  if(uCut<9e4){float jag=(vn(vW.xz*2.+vM*1.5)-.5)*.7;if(uTop>.5?yy>uCut+jag:yy>uCut+jag)discard;}
  vec3 c=diffuseColor.rgb*uTint;int p=int(vMat.x+.5);
#ifndef USE_INSTANCING
  c*=mix(vec3(1.),mix(vec3(.84,.88,.95),vec3(1.14,1.05,.93),vSeed),vMat.z==0.?1.:0.);
#endif
vec2 u=vM;gH=0.;gGloss=vMat.y;gE=vec3(0);gIri=0.;
  float em=vMat.z;float fw=max(fwidth(u.x),fwidth(u.y));vec2 id;float far=smoothstep(.12,.5,fw);
  float grime=fbm3(vW.xz*.7+vW.y*vec2(.5,.9));
  if(p==0){c*=.86+.28*grime;gH=vn(u*7.)*.04;}
  else if(p==1){float a=vn(vec2(u.x*16.,u.y*1.7)),b=vn(vec2(u.x*37.,u.y*3.));float l=fract(u.y*1.55+vn(vec2(u.x*5.,floor(u.y*1.55)))*.35);c*=mix(.52+.66*a*.7+.42*b,1.,far*.7)*mix(.62,1.12,smoothstep(0.,.35,l));gH=(a*.12+b*.07)+l*.06;}
  else if(p==2){float a=fbm5(u*.9+vSeed*9.),k=abs(fbm3(u*1.4+5.)-.5);float st=vn(vec2(u.x*.35,vW.y*3.4));c*=.55+.6*a+.35*st;c*=mix(.68,1.,smoothstep(0.,.03,k));vec3 N=normalize(cross(dFdx(vW),dFdy(vW)));c=mix(c,vec3(.11,.16,.045)*(.7+a),smoothstep(.55,.9,abs(N.y))*smoothstep(.4,.62,vn(vW.xz*1.1))*.8*(1.-uSpace));gH=a*.55+smoothstep(0.,.05,k)*.06;}
  else if(p==3){float j=bk(u*vec2(1.15,2.2),.05,id);c*=.8+.36*h21(id+7.);c*=.86+.25*grime;c*=1.-.5*j;gH=-.05*j+.03*vn(u*9.);}
  else if(p==4){float j=bk(u*vec2(3.2,8.),.09,id);float k=mix(1.,.72+.52*h21(id),1.-far);c*=k*(.84+.3*grime);c=mix(c,vec3(.42,.37,.32),j*.55*(1.-far));gH=-.025*j;}
  else if(p==5){float i=floor(u.x*4.);float g=vn(vec2(u.x*26.,u.y*2.1+i*7.));float j=edge(u.x*4.,.06);c*=(.72+.32*h21(vec2(i,3.))+.3*(g-.4))*(1.-.5*j);gH=g*.03-j*.04;}
  else if(p==6){vec2 q=u*vec2(3.4,3.1);q.x+=.5*mod(floor(q.y),2.);id=floor(q);vec2 f=fract(q);float r=length(vec2(f.x-.5,(f.y)*.8));c*=(.72+.46*h21(id))*(.86+.26*grime);c*=mix(1.-.55*smoothstep(.36,.62,r)-.25*smoothstep(.75,1.,f.y),.86,far);gH=(1.-smoothstep(.3,.6,r))*.06;}
  else if(p==7){vec2 q=u*vec2(1.9,1.35);id=floor(q);vec2 f=fract(q);float mu=max(edge(q.x,.045),edge(q.y,.07));float sp=smoothstep(.8,.82,f.y);float r=h21(id+vSeed*91.);
    vec3 fr=mix(c*.35+.18,vec3(.55,.58,.6),.3);c=mix(c*(.28+.25*r),fr,max(mu,sp*.6));gGloss=vMat.y*(1.-.7*mu);
    float flr=h21(vec2(id.y,vSeed*31.));float on=step(.46-.18*step(.75,flr),r)*step(.05,uNight+.0);float bl=.55+.45*vn(id*3.);vec3 wc=mix(vec3(1.,.62,.28),vec3(.75,.88,1.),step(.72,h21(id+3.)));
    gE=wc*on*bl*(1.-mu)*(1.-sp)*uNight*1.15*(.35+.65*smoothstep(0.,.7,f.y));gH=-.02*mu;}
  else if(p==8){float j=bk(u*vec2(.8,1.1),.018,id);c*=(.88+.2*h21(id))*(.9+.18*grime);c*=1.-.45*j*(1.-far);gH=-.012*j;gGloss*=.8+.3*h21(id);}
  else if(p==9){float f=fract(u.y*.35+u.x*.12-uTime*.35);float b=vn(vec2(u.x*1.5+uTime*.4,u.y*2.-uTime));gE=diffuseColor.rgb*em*(.35+.9*pow(f,3.)+.6*b);em=0.;c*=.2;}
  else if(p==10){float k=vn(u*1.2+vSeed*7.);gIri=1.;c*=.35+.5*k;gE=diffuseColor.rgb*em*(.3+.3*sin(uTime*.7+vW.y*.35+vSeed*20.)*.5+.6*pow(vn(u*vec2(.7,2.4)-uTime*.15),3.)*3.);em=0.;}
  else if(p==11){float a=vn(u*4.+vW.xz*2.),b=vn(u*11.+vW.y*6.);c*=.5+.62*a+.35*b;gH=b*.12;}
  else if(p==12){float md=step(.18,vMat.y);vec2 q=u*mix(vec2(.82,.74),vec2(.72,.85),md);id=floor(q);vec2 f=fract(q);float a=fwidth(q.x)+.01;float wl=mix(.24,.13,md);float w=smoothstep(wl,wl+a,f.x)*smoothstep(1.-wl,1.-wl-a,f.x)*smoothstep(.26,.26+a,f.y)*smoothstep(.8,.8-a,f.y);float fm=smoothstep(.17,.17+a,f.x)*smoothstep(.83,.83-a,f.x)*smoothstep(.16,.16+a,f.y)*smoothstep(.87,.87-a,f.y);
    vec2 i2;float j=bk(u*vec2(3.2,8.),.09,i2)*(1.-md);vec3 wall=c*(.8+.3*mix(h21(i2),.5,md)*(1.-far)+.2*grime)*(1.-.3*j*(1.-far));wall=mix(wall,wall*1.35+.05,fm*(1.-w));float ba=max(edge(f.x*2.,mix(.05,.025,md)),edge(f.y*2.,.04)*(1.-md));vec3 pane=mix(vec3(.03,.045,.06),vec3(.5,.46,.4),ba);
    c=mix(wall,pane,w);gGloss=mix(.02,.85,w*(1.-ba));float r=h21(id+vSeed*57.);gE=vec3(1.,.56,.2)*w*(1.-ba)*step(.42,r)*uNight*(.7+.9*h21(id+9.));gH=-.08*w-.01*j;}
  else if(p==13){c=mix(c,vec3(.93,.88,.77),step(.5,fract(u.x*1.3)));c*=.88+.2*grime;}
  else if(p==14){float v=abs(fbm5(u*.8+vSeed*3.)-.5);c*=mix(.8,1.04,smoothstep(0.,.09,v))*(.9+.16*grime);gH=.0;}
  else if(p==15){float j=max(edge(u.x*1.6,.03),edge(u.y*1.6,.03));float k=max(edge(u.x*8.,.05),edge(u.y*8.,.05))*(1.-far);c=mix(c*(1.+.5*k),vec3(.5,.55,.6),j);gGloss=.95-j*.6;}
  else if(p==16){vec2 q=u*vec2(1.,1.);vec2 f=fract(q);float a=.055+fw*.5;float d=min(abs(f.x-f.y),abs(1.-f.x-f.y))*.707;d=min(d,min(min(f.x,1.-f.x),min(f.y,1.-f.y)));if(d>a)discard;c*=.85+.25*vn(u*3.);}
  else if(p==17){float j=edge(u.y*.95,.05);float s=vn(vec2(u.x*3.,u.y*.35));c*=(.78+.26*s)*(1.-.3*j)*(.88+.2*grime);gH=-.03*j;}
  else if(p==18){vec2 q=u*3.1;id=floor(q);float j=max(edge(q.x,.09),edge(q.y,.09));float r=h21(id);vec3 k=.5+.5*cos(6.28*(r+vec3(0.,.33,.67)));c=mix(k*.35,vec3(.02),j);gE=k*k*vec3(1.15,.62,.9)*(1.-j)*(uNight*1.5+.1);em=0.;}
  else if(p==19){float r=sin(u.x*7.5);c*=.7+.3*smoothstep(-.4,.6,r)+.25*(vn(u*6.)-.5);gH=r*.06;}
  c*=1.-.16*uWet;
  if(uSnow.y>0.&&em<=0.){float up=normalize(cross(dFdx(vW),dFdy(vW))).y;float sn=uSnow.y*smoothstep(.45,.8,up)*smoothstep(.12,.5,vn(vW.xz*1.3)+.35)*(1.-uSpace);c=mix(c,vec3(.84,.88,.95),sn);gGloss*=1.-sn;}
  if(em>0.)gE+=c*em*(.9+.1*sin(uTime*7.+vSeed*50.));else if(em<0.){c*=mix(.2,1.,uNight);gE+=diffuseColor.rgb*-em*uNight*(.8+.2*vn(vec2(uTime*2.,vSeed*40.)));}
  // warm street light washes up the walls at night
  vec3 wash=uEra<4.5?vec3(1.,.45,.15):uEra<5.5?vec3(1.,.7,.42):uEra<6.5?vec3(.3,.75,1.):vec3(.6,.35,1.);
  gE+=c*wash*uNight*(1.-uSpace*.4)*.85*exp(-max(yy,0.)*.55);
  if(uCut<9e4){float d=uCut-yy;gE+=uCutCol*exp(-max(d,0.)*3.6)*mix(1.1,2.4,uNight);}
  diffuseColor.rgb=mix(c,c*vec3(.4,.8,1.),uGhost);diffuseColor.a=1.;
`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(.94,.16,gGloss);')
      .replace('#include <normal_fragment_maps>', `if(gH!=0.){vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);float hx=dFdx(gH),hy=dFdy(gH);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float det=dot(dpx,r1);float fd=1./(1.+length(vViewPosition)*.02);
        vec3 nn=abs(det)*normal-1.3*fd*sign(det)*(hx*r1+hy*r2);normal=normalize(nn+normal*1e-6);}`)
      .replace('#include <emissivemap_fragment>', `{vec3 Nw=normalize((vec4(normal,0.)*viewMatrix).xyz),Vw=normalize(cameraPosition-vW);float nv=max(dot(Nw,Vw),0.);float fr=pow(clamp(1.-nv,0.,1.),5.);
        vec3 r=reflect(-Vw,Nw);vec3 sk=skyBase(r);if(uSpace>0.)sk=mix(sk,mix(vec3(.16,.08,.34),vec3(.08,.4,.6),.5+.5*sin(r.x*4.+r.y*3.))*(.5+.8*max(r.y,0.)),uSpace);
        if(r.y<.0)sk=mix(sk,vec3(.09,.1,.09)*(1.-uNight*.8),smoothstep(0.,-.3,r.y));
        sk+=uSunCol*pow(max(dot(r,uSun),0.),180.)*4.*uSunVis;
        gE+=sk*gGloss*(.13+.87*fr)*mix(1.,1.7,gGloss*.35);
        if(gIri>.5){vec3 ir=.5+.5*cos(6.28*(nv*1.3+vSeed+vec3(0.,.33,.67)));gE+=ir*(.03+.6*pow(clamp(1.-nv,0.,1.),2.5))*.5;}
        totalEmissiveRadiance+=gE;}`)
      .replace('#include <dithering_fragment>', FOG_FRAG + 'if(!(dot(gl_FragColor.rgb,vec3(1.))<300.))gl_FragColor.rgb=vec3(.02);gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.,40.);');
  };
  return m;
}
const uber = makeUber(); uber.userData.uBase.value = GROUND;

/* ---------- forest and meadow, built with the same kit ---------- */
const trees = {}; const treeSpots = []; let plantForest, treeRule = () => [2, 2, 0];
{
  const geoOnly = b => { const g = b.geo(); g.deleteAttribute('aMat'); g.deleteAttribute('uv'); return g; };
  const blob = (b, m, r, x, y, z, s) => b.rockk(m, r, x, y, z, 1, .85, 1, s, 1);
  const pine = new Build(); pine.cyl(M.log, .09, .16, 1.1, 0, 0, 0, 6); for (let i = 0; i < 4; i++) pine.cone(i % 2 ? mt('#2f5a2c') : mt('#386733'), 1.05 - i * .23, 1.25, 0, .65 + i * .66, 0, 8, { flat: 1, ry: i });
  const oak = new Build(); oak.cyl(M.log, .1, .19, 1.4, 0, 0, 0, 6); const o1 = mt('#5b7d2a'), o2 = mt('#6f9133'); blob(oak, o1, .95, 0, 1.95, 0, 1); blob(oak, o2, .72, .6, 1.65, .2, 2); blob(oak, o1, .68, -.5, 1.6, -.35, 3); blob(oak, o2, .6, -.1, 2.5, .25, 4);
  const autumn = new Build(); autumn.cyl(M.log, .08, .14, 1.4, 0, 0, 0, 6); const a1 = mt('#b9862b'), a2 = mt('#a8622a'); blob(autumn, a1, .8, 0, 1.95, 0, 5); blob(autumn, a2, .55, .45, 1.6, .1, 6); blob(autumn, a1, .55, -.35, 1.6, -.25, 7);
  const tuft = new Build(); for (let i = 0; i < 5; i++) { const a = i * 1.26, s = .25; tuft.poly([[Math.cos(a) * .1 - .035, 0, Math.sin(a) * .1], [Math.cos(a) * .1 + .035, 0, Math.sin(a) * .1], [Math.cos(a) * s, .42 + .1 * (i % 2), Math.sin(a) * s]], mt(i % 2 ? '#8f9a3a' : '#6f8a30'), [[0, 0], [1, 0], [0, 1]]); }
  const stone = new Build(); stone.rockk(M.rock, 1, 0, .1, 0, 1.2, .8, 1, 3, 1);
  const palm = new Build(); { let x = 0, y = 0; for (let i = 0; i < 6; i++) { const nx = x + .05 + i * .035, ny = y + .5; palm.beam(M.logL, .12 - i * .008, [x, y, 0], [nx, ny, 0], 6); x = nx; y = ny; } for (let i = 0; i < 9; i++) { const a = i * TAU / 9, c = Math.cos(a), s = Math.sin(a), k = i % 2 ? 1 : .82, m = mt(i % 2 ? '#5f9a35' : '#79ad42'), P = (l, dy, w) => [x + c * l * k - s * w, y + dy, s * l * k + c * w]; palm.poly([P(0, 0, 0), P(.75, .3, .2), P(.75, .3, -.2), P(.75, .3, .2), P(1.55, -.12, 0), P(.75, .3, -.2), P(.75, .36, 0), P(.75, .3, .2), P(0, .04, 0), P(.75, .36, 0), P(0, .04, 0), P(.75, .3, -.2)], m, Array(12).fill([0, 0])); } for (let i = 0; i < 3; i++) palm.sph(M.log, .1, x + Math.cos(i * 2) * .13, y - .08, Math.sin(i * 2) * .13, 1, 1, 1, 6); }
  const cactus = new Build(), cg = mt('#5f8a4a'); cactus.cyl(cg, .15, .18, 1.6, 0, 0, 0, 8).sph(cg, .15, 0, 1.6, 0, 1, 1, 1, 8); for (const [s, h] of [[1, .7], [-1, .95]]) cactus.beam(cg, .09, [0, h, 0], [s * .42, h + .1, 0], 7).cyl(cg, .09, .1, .5, s * .42, h + .05, 0, 7).sph(cg, .09, s * .42, h + .55, 0, 1, 1, 1, 6);
  const M4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new V3(0, 1, 0);
  plantForest = () => { treeSpots.length = 0; const T = isle.type, dry = T === 'desert', trop = T === 'lagoon' || T === 'volcano';
  const R = rng(7 + isle.seed), put = { palm: [], cactus: [], pine: [], oak: [], autumn: [], tuft: [], stone: [] };
  const inCity = (x, z) => Math.max(Math.abs(x), Math.abs(z)) < 78;
  for (let i = 0; i < 15000; i++) { const x = (R() - .5) * 290, z = (R() - .5) * 290, y = heightAt(x, z); if (y < 1.02) continue; const sl = Math.hypot(heightAt(x + 1, z) - y, heightAt(x, z + 1) - y); if (sl > .85) continue;
    const d = fbm(x * .035 + 40 + isle.nx, z * .035 + 12 + isle.nz, 3), c = inCity(x, z); if (y > 26) continue; const want = (c ? smooth(.42, .68, d) * .62 + .03 : smooth(.36, .62, d) * .74) * (y > 16 ? .5 : 1) * (dry ? .2 : 1); if (R() > want) continue; if (T === 'volcano' && y > 17) continue;
    const wet = isle.river ? Math.abs((isle.flip ? -x : x) - riverX(z)) : 99, kind = dry ? (wet < 15 || y < 1.19 ? 'palm' : R() < .75 ? 'cactus' : 'stone') : T === 'fjord' ? (R() < .93 ? 'pine' : 'oak') : trop ? (y < 1.19 || R() < (T === 'lagoon' ? .7 : .3) ? 'palm' : 'oak') : y > 5.5 || z < -78 ? (R() < .9 ? 'pine' : 'oak') : R() < .13 ? 'autumn' : R() < .22 ? 'pine' : 'oak'; put[kind].push([x, y - .06, z, (.75 + R() * .75) * (kind === 'pine' ? 1.15 : 1), R() * TAU]); }
  for (let i = 0; i < 16000; i++) { const x = (R() - .5) * 270, z = (R() - .5) * 270, y = heightAt(x, z); if (y < 1.0 || y > 12 || (dry && R() < .8) || (T === 'fjord' && R() < .5) || fbm(x * .09, z * .09, 2) < .42) continue; put.tuft.push([x, y - .03, z, .7 + R() * .9, R() * TAU]); }
  for (let i = 0; i < 2600; i++) { const x = (R() - .5) * 290, z = (R() - .5) * 290, y = heightAt(x, z), c = inCity(x, z); if (y < -.6 || (c && R() < .93)) continue; const near = y < 1.05 || y > 5; if (!near && R() < .75) continue; put.stone.push([x, y - .1, z, (.12 + R() * R() * .8) * (y > 6 ? 1.5 : 1), R() * TAU]); }
  for (const k in trees) { const im = trees[k], l = put[k], n = Math.min(l.length, im.instanceMatrix.count); im.userData.n = n; im.count = n; for (let i = 0; i < n; i++) { const t = l[i]; im.setMatrixAt(i, M4.compose(new V3(t[0], t[1], t[2]), q.setFromAxisAngle(up, t[4]), new V3(t[3], t[3], t[3]))); treeSpots.push([k, i, t[0], t[2], t]); const u = treeRule(t[0], t[2], hash2(t[0] * 97, t[2] * 89)); im.geometry.attributes.aT.setXYZ(i, k === 'stone' || k === 'tuft' ? 2 : u[0], u[1], u[2]); } im.instanceMatrix.needsUpdate = im.geometry.attributes.aT.needsUpdate = true; } };
  const defs = { palm: [palm, .03, 3200], cactus: [cactus, 0, 500], pine: [pine, .009, 4200], oak: [oak, .012, 3600], autumn: [autumn, .013, 900], tuft: [tuft, .35, 9000], stone: [stone, 0, 2600] };
  for (const k in defs) { const mat = sway(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, side: k === 'tuft' ? THREE.DoubleSide : THREE.FrontSide }), defs[k][1].toFixed(3), k === 'oak'); mat.customProgramCacheKey = () => 'sway' + k;
    const im = new THREE.InstancedMesh(geoOnly(defs[k][0]), mat, defs[k][2]);
    im.geometry.setAttribute('aT', new THREE.InstancedBufferAttribute(new Float32Array(defs[k][2] * 3).fill(2), 3)); im.castShadow = k !== 'tuft'; { const dm = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dm.customProgramCacheKey = () => 'treeDepth'; dm.onBeforeCompile = s => { for (const u of ['uClear', 'uFarm', 'uRail']) s.uniforms[u] = LU[u]; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aT;uniform float uClear,uFarm,uRail;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed*=smoothstep(aT.x,aT.x-.035,uClear)*smoothstep(aT.y+.04,aT.y,uFarm)*(1.-aT.z*uRail);'); }; im.customDepthMaterial = dm; } im.receiveShadow = true; im.frustumCulled = false; land.add(im); trees[k] = im; }
  plantForest();
}
function clearFlora(x, z, half, restore) { const M4 = new THREE.Matrix4(); for (const [k, i, tx, tz, t] of treeSpots) if (Math.abs(tx - x) < half && Math.abs(tz - z) < half) { const s = restore ? t[3] : 0; M4.compose(new V3(t[0], t[1], t[2]), new THREE.Quaternion().setFromAxisAngle(new V3(0, 1, 0), t[4]), new V3(s, s, s)); trees[k].setMatrixAt(i, M4); trees[k].instanceMatrix.needsUpdate = true; } }
