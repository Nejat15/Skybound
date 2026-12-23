/* ---------- world: terrain, sea, sky, forest, light ---------- */
const LANDS = {
  valley: { name: 'River valley', say: 'A river runs from the falls to the sea, past open meadows.', words: [['Willow', 'Fern', 'Alder', 'Green', 'Heron'], ['mere', 'holm', 'dale', 'water', 'reach']], ga: [.105, .17, .035], gb: [.215, .275, .06], gd: [.31, .27, .085], ra: [.17, .155, .145], rb: [.37, .335, .3], sa: [.56, .44, .27], sb: [.68, .56, .37], snow: [25, 0], shal: [.04, .27, .28], leaf: [1, 1, 1] },
  delta: { name: 'River delta', say: 'The river cuts straight through the plain. Your streets will bridge it.', words: [['Otter', 'Reed', 'Silver', 'Marsh', 'Swan'], ['ford', 'bridge', 'fen', 'haven', 'brook']], ga: [.09, .17, .04], gb: [.2, .29, .07], gd: [.3, .3, .1], ra: [.17, .16, .15], rb: [.36, .34, .31], sa: [.5, .42, .28], sb: [.64, .55, .38], snow: [27, 0], shal: [.05, .26, .24], leaf: [.95, 1.05, .9] },
  volcano: { name: 'Volcano', say: 'Black sand, deep soil and a mountain that still glows at night.', words: [['Ember', 'Ash', 'Cinder', 'Pyre', 'Smoke'], ['horn', 'fell', 'peak', 'crown', 'hold']], ga: [.07, .14, .03], gb: [.15, .24, .05], gd: [.2, .2, .07], ra: [.06, .053, .055], rb: [.19, .165, .16], sa: [.1, .09, .09], sb: [.2, .18, .17], snow: [99, 0], shal: [.03, .24, .27], leaf: [.82, .98, .8] },
  desert: { name: 'Desert mesas', say: 'Red tablelands above a dry plain. Palms mark the water.', words: [['Sun', 'Copper', 'Dune', 'Amber', 'Salt'], ['mesa', 'spire', 'sands', 'gate', 'well']], ga: [.42, .27, .13], gb: [.58, .41, .22], gd: [.4, .36, .16], ra: [.3, .125, .07], rb: [.56, .28, .16], sa: [.62, .47, .28], sb: [.75, .6, .4], snow: [99, 0], shal: [.05, .33, .32], leaf: [1.05, .95, .75] },
  fjord: { name: 'Winter fjord', say: 'Steep white peaks, dark pines, and snow on every roof.', words: [['Frost', 'Raven', 'Grim', 'Winter', 'Ice'], ['fjord', 'vik', 'heim', 'ness', 'fell']], ga: [.17, .19, .12], gb: [.28, .29, .2], gd: [.4, .4, .33], ra: [.11, .12, .14], rb: [.29, .3, .33], sa: [.33, .32, .31], sb: [.46, .45, .44], snow: [9, .72], shal: [.03, .17, .23], leaf: [.75, .9, .95] },
  lagoon: { name: 'Lagoon', say: 'White beaches curl around still, bright water.', words: [['Coral', 'Pearl', 'Palm', 'Turtle', 'Shell'], ['cay', 'atoll', 'lagoon', 'bay', 'key']], ga: [.11, .2, .04], gb: [.23, .33, .07], gd: [.36, .36, .13], ra: [.2, .18, .16], rb: [.42, .39, .34], sa: [.78, .69, .5], sb: [.9, .83, .66], snow: [99, 0], shal: [.05, .46, .44], leaf: [1, 1.08, .85] },
};
/* seed 0 is the first island ever made, kept exactly so older cities still fit it */
let isle; function shapeIsle(seed, type) { const r = rng(seed * 7919 + 13), R = (a, b) => a + (b - a) * r(); if (!seed) return isle = { seed: 0, type: 'valley', name: 'First Island', flip: 0, base: 121, lobes: [[13, 3, 1.2], [8, 5, 3.4]], cn: 14, co: 5, bays: [[1.05, 20, .03]], nx: 0, nz: 0, mh: 1, rh: 1, side: 1, peaks: [[14, -99, 22, 17, 58], [-31, -97, 15, 13, 36], [52, -90, 15, 13, 30]], river: [-71, 5, 5, 0, 1], isl: [] };
  const w = LANDS[type].words, I = { seed, type, name: w[0][r() * 5 | 0] + w[1][r() * 5 | 0], flip: r() < .5 ? 1 : 0, base: R(118, 126), lobes: [[R(6, 13), 3, R(0, 6.28)], [R(4, 9), 5, R(0, 6.28)], [R(3, 7), 2, R(0, 6.28)]], cn: R(14, 26), co: R(5, 40), bays: [], nx: R(0, 90), nz: R(0, 90), mh: 1, rh: 1, side: r() < .6 ? R(.5, 1.5) : 0, peaks: [], river: null, isl: [] };
  for (let i = 0, n = 2 + (r() * 2 | 0); i < n; i++) I.peaks.push([R(-60, 60), R(-101, -90), R(17, 28), R(14, 19), R(28, 56)]); for (let i = 0, n = 1 + (r() * 2 | 0); i < n; i++) I.bays.push([R(.1, 3), R(12, 26), R(.02, .06)]);
  if (type === 'valley') I.river = [R(-76, -68), R(2, 6), R(2, 6), R(0, 6), R(0, 6)]; else if (type === 'delta') { I.river = [R(-24, 24), R(5, 10), R(6, 12), R(0, 6), R(0, 6)]; I.mh = .8; I.bays = [[1.57 - I.river[0] * .006, 18, .05]]; }
  else if (type === 'volcano') { I.vol = [R(-26, 26), -98]; I.peaks = []; I.rh = .55; I.side = R(0, .6); } else if (type === 'desert') { I.mh = 0; I.rh = .12; I.side = 0; I.mesa = 1; if (r() < .6) I.river = [R(-76, -69), R(2, 5), R(2, 5), R(0, 6), R(0, 6)]; }
  else if (type === 'fjord') { I.mh = 1; I.rh = 1.7; I.side = 2.2; I.west = 1.6; I.peaks.push([R(-50, 50), -96, 24, 17, 34]); I.bays = [[R(.5, .9), 34, .012], [R(2.1, 2.6), 34, .012], [R(1.3, 1.7), 24, .01]]; }
  else { I.mh = .42; I.rh = .5; I.side = 0; I.bays = []; I.lag = [R(-34, 34), R(84, 94), R(36, 46)]; I.isl.push([I.lag[0] + R(-9, 9), I.lag[1] + R(-8, 4), 2.4, .06]); I.base = R(126, 131); }
  if (type === 'lagoon' || r() < .5) for (let i = 0, n = type === 'lagoon' ? 7 : 3; i < n; i++) { const a = R(.1, 3.04), q = R(136, 143); I.isl.push([Math.cos(a) * q, Math.sin(a) * q, R(1.6, type === 'fjord' ? 7 : 3.4), R(.09, .2)]); }
  return I; }
const riverX = z => { const q = isle.river || [-71, 5, 5, 0, 1]; return q[0] + Math.sin(z * .045 + q[3]) * q[1] + Math.sin(z * .021 + q[4]) * q[2]; };
function heightRaw(wx, z) { const I = isle, x = I.flip ? -wx : wx, r = Math.hypot(x, z), a = Math.atan2(z, x);
  let coast = I.base + I.cn * (fbm(Math.cos(a) * 2.2 + I.co, Math.sin(a) * 2.2 + I.co, 3) - .5); for (const [m, k, p] of I.lobes) coast += m * Math.sin(a * k + p); for (const [p, m, w] of I.bays) coast -= m * Math.exp(-((a - p) ** 2) / w); coast = Math.min(coast, 141);
  const land = coast - r; let h = land > 0 ? GROUND * smooth(0, 13, land) : -14 * smooth(0, 40, -land); const X = x + I.nx, Z = z + I.nz, n = fbm(X * .03 + 11, Z * .03 + 4, 5), north = smooth(-60, -98, z + 7 * Math.sin(x * .05 + I.nx));
  let ridge = 0, ra = .54, rf = .026, rw = 1; for (let o = 0; o < 5; o++) { let q = 1 - Math.abs(vnoise(X * rf + 3 + o * 17, Z * rf + 8 + o * 9) * 2 - 1); q *= q; ridge += q * ra * rw; rw = clamp(q * 1.6); ra *= .56; rf *= 2.1; }
  const env = smooth(0, 34, land); let peak = 0; for (const [px, pz, sx, sz, k] of I.peaks) peak += k * Math.exp(-(I.seed ? Math.sqrt(((x - px) / sx) ** 2 + ((z - pz) / sz) ** 2 + .5) - .35 : Math.hypot((x - px) / sx, (z - pz) / sz)));
  if (I.seed) peak = 46 * (1 - Math.exp(-peak / 46)); h += env * north * (ridge * 13 * I.rh + n * 4 + peak * I.mh * (.5 + .85 * ridge)); h += env * I.side * smooth(84, 102, x + 6 * Math.sin(z * .06)) * smooth(60, -10, z) * (3 + ridge * 11); if (I.west) h += env * I.west * smooth(-84, -104, x + 6 * Math.sin(z * .05)) * smooth(50, -20, z) * (3 + ridge * 12);
  const out = smooth(86, 100, Math.max(Math.abs(x), Math.abs(z))); h += env * out * (n - .4) * (I.mesa ? 3 : 5);
  if (I.mesa) { const m = fbm(X * .021 + 5, Z * .021 + 2, 3) + north * .13 + (fbm(X * .14, Z * .14, 3) - .5) * .07, ring = Math.max(north, smooth(82, 92, Math.abs(x) + 4 * Math.sin(z * .09)) * smooth(52, 20, z)); h += smooth(6, 20, land) * ring * (smooth(.5, .525, m) * 8 + smooth(.565, .585, m) * 9 + smooth(.63, .65, m) * 8 + ridge * 2); }
  if (I.vol) { const d = Math.hypot(x - I.vol[0], z - I.vol[1]), e = d * (.9 + .2 * fbm(X * .05, Z * .05, 3)); const c = 58 * Math.exp(-Math.max(e, 9) / 21) * (.86 + .24 * ridge); h += env ** .5 * smooth(-44, -66, z) * (d < 9 ? c - (1 - (d / 9) ** 2) * 9 : c); }
  if (I.lag) { const d = Math.hypot(x - I.lag[0], (z - I.lag[1]) * .95) + (fbm(X * .06, Z * .06, 3) - .5) * 26, k = I.lag[2]; h = Math.min(h, lerp(-5.5, h, smooth(k * .62, k, d))); const m = Math.abs(x - I.lag[0]) + (n - .5) * 12; if (z > I.lag[1]) h = Math.min(h, lerp(-5, h, smooth(9, 19, m))); }
  if (I.river && z > -92) { const d = Math.abs(x - riverX(z)), w = lerp(3.2, 7, smooth(-70, 90, z)); h = lerp(-1.6, h, smooth(w * .55, w * 1.5 + north * 2, d)); }
  for (const [ix, iz, t, k] of I.isl) h = Math.max(h, t - ((x - ix) ** 2 + (z - iz) ** 2) * k * (.8 + .5 * n)); return h; }
shapeIsle(0);
const HN = 312, HS = 312, heights = new Float32Array((HN + 1) ** 2);
const fillHeights = () => { for (let j = 0; j <= HN; j++) for (let i = 0; i <= HN; i++) heights[j * (HN + 1) + i] = heightRaw(i - HS / 2, j - HS / 2); }; fillHeights();
const LU = { uGA: { value: new V3() }, uGB: { value: new V3() }, uGD: { value: new V3() }, uRA: { value: new V3() }, uRB: { value: new V3() }, uSA: { value: new V3() }, uSB: { value: new V3() }, uSnow: { value: new THREE.Vector2(25, 0) }, uLava: { value: new THREE.Vector4(0, 0, 9, 0) }, uShal: { value: new V3() }, uLeaf: { value: new V3(1, 1, 1) }, uLift: { value: 0 }, uClear: { value: 0 }, uFarm: { value: 0 }, uMine: { value: 0 }, uRail: { value: 0 }, uAut: { value: 0 }, uSpr: { value: 0 }, uFieldT: { value: null }, uScar: { value: null }, uPick: { value: new THREE.Vector4(0, 0, 0, 0) } };
const land = new THREE.Group();
function heightAt(x, z) { const fx = clamp(x + HS / 2, 0, HN - .001), fz = clamp(z + HS / 2, 0, HN - .001), i = fx | 0, j = fz | 0, a = fx - i, b = fz - j, w = HN + 1;
  return lerp(lerp(heights[j * w + i], heights[j * w + i + 1], a), lerp(heights[(j + 1) * w + i], heights[(j + 1) * w + i + 1], a), b); }

const scene = new THREE.Scene(); scene.add(land);
const heightTex = new THREE.DataTexture(heights, HN + 1, HN + 1, THREE.RedFormat, THREE.FloatType);
const halfH = new Uint16Array(heights.length), fillTex = () => { for (let i = 0; i < halfH.length; i++) halfH[i] = THREE.DataUtils.toHalfFloat(heights[i]); heightTex.needsUpdate = true; };
{ // half floats filter linearly on every device
  fillTex(); heightTex.image.data = halfH; heightTex.type = THREE.HalfFloatType; heightTex.minFilter = heightTex.magFilter = THREE.LinearFilter; heightTex.needsUpdate = true;
}
/* One texel per street strip or plot: R active amount, G is plot used, B glow. */
const cellData = new Uint8Array(CELLS * CELLS * 4);
const cellTex = new THREE.DataTexture(cellData, CELLS, CELLS, THREE.RGBAFormat); cellTex.needsUpdate = true;

let terrain;
{
  const g = new THREE.PlaneGeometry(HS, HS, HN * .75 | 0, HN * .75 | 0); g.rotateX(-PI / 2);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  const m = new THREE.MeshStandardMaterial({ roughness: .95 });
  m.onBeforeCompile = s => {
    wire(s); Object.assign(s.uniforms, LU); s.uniforms.uCells = { value: cellTex };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying vec3 vNw;attribute float aPatch;varying float vPat;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=position;vNw=normal;vPat=aPatch;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vW;varying vec3 vNw;uniform sampler2D uCells;uniform vec3 uGA,uGB,uGD,uRA,uRB,uSA,uSB;uniform vec2 uSnow;uniform vec4 uLava;uniform sampler2D uFieldT,uScar;uniform highp sampler2D uWay;uniform vec4 uPick;varying float vPat;uniform float uFarm,uMine,uAut,uSpr;
${GLSL_COMMON}
vec3 gEmit;float gRough;float gH;
float aLine(float d,float w){float f=fwidth(d)+1e-4;return 1.-smoothstep(w-f,w+f,abs(d));}
vec4 cellAt(vec2 g){vec2 b=floor(g/${PITCH}.);vec2 r=g-b*${PITCH}.;vec2 i=b*3.+vec2(r.x<3.?0.:r.x<11.?1.:2.,r.y<3.?0.:r.y<11.?1.:2.);
  if(i.x<0.||i.y<0.||i.x>${CELLS - 1}.||i.y>${CELLS - 1}.)return vec4(0);return texelFetch(uCells,ivec2(i),0);}
// colour, light and roughness of a street in a given age. a = across (-1.5..1.5), l = along
vec3 street(float e,float a,float l,vec2 w,float cross,out vec3 em,out float ro){
  em=vec3(0);ro=.95;float n=fbm3(w*1.3);vec3 c;
  if(e<.5)c=mix(vec3(.17,.105,.055),vec3(.27,.18,.1),n);
  else if(e<1.5){c=mix(vec3(.24,.155,.08),vec3(.36,.25,.14),n);c*=1.-.35*aLine(abs(a)-.55,.13)*(.5+n);}
  else if(e<2.5){vec2 q=w*vec2(.9);q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);float j=smoothstep(.44,.49,max(f.x,f.y));c=mix(vec3(.55,.5,.41),vec3(.68,.63,.53),h21(floor(q)))*(1.-.45*j);ro=.75;}
  else if(e<3.5){vec2 q=w*2.6;q.x+=.5*mod(floor(q.y),2.);vec2 f=fract(q)-.5;float d=length(f);c=mix(vec3(.2,.19,.18),vec3(.36,.34,.31),h21(floor(q)))*(1.1-1.1*d*d*2.);ro=.8;}
  else if(e<4.5){vec2 q=w*3.2;q.x+=.5*mod(floor(q.y),2.);vec2 f=abs(fract(q)-.5);c=mix(vec3(.12,.11,.11),vec3(.2,.185,.175),h21(floor(q)))*(1.-.4*smoothstep(.36,.5,max(f.x,f.y)));
    float rail=aLine(abs(a)-.42,.05)*(1.-cross);c=mix(c,vec3(.5,.45,.4),rail);ro=mix(.6,.25,rail);}
  else if(e<5.5){c=vec3(.052,.055,.062)*(.8+.4*n);float side=smoothstep(1.02,1.06,abs(a))*(1.-cross);c=mix(c,vec3(.3,.3,.31),side);
    float dash=aLine(a,.035)*step(.45,fract(l*.55))*(1.-cross);c=mix(c,vec3(.75,.72,.6),dash);
    float zebra=step(.5,fract(a*2.2))*aLine(abs(l)-9.2,.0);c=mix(c,vec3(.7),zebra);ro=.55;}
  else if(e<6.5){c=vec3(.42,.46,.5)*(.92+.1*n);float s=aLine(abs(a)-1.1,.05)*(1.-cross);float p=smoothstep(.75,1.,fract(l*.09-uTime*.35))*aLine(a,.06)*(1.-cross);em=vec3(.1,.8,1.)*(s*.9+p*3.);ro=.3;}
  else{c=vec3(.03,.025,.06);float s=aLine(abs(a)-1.25,.05)*(1.-cross);float p=pow(fract(l*.07+uTime*.3*sign(a)),6.)*aLine(abs(a)-.5,.05)*(1.-cross);em=mix(vec3(.5,.25,1.),vec3(.2,.9,1.),.5+.5*sin(l*.15+uTime))*(s*1.6+p*6.);ro=.15;}
  return c;
}
vec3 pave(float e,vec2 w,out float ro){ro=.95;float n=fbm3(w*.9);
  if(e<1.5)return mix(vec3(.2,.13,.07),vec3(.31,.215,.12),n);
  if(e<2.5){vec2 f=abs(fract(w*.7)-.5);ro=.8;return mix(vec3(.5,.44,.34),vec3(.6,.54,.44),h21(floor(w*.7)))*(1.-.25*smoothstep(.45,.49,max(f.x,f.y)));}
  if(e<3.5)return mix(vec3(.23,.2,.15),vec3(.2,.24,.1),smoothstep(.4,.6,n));
  if(e<4.5)return mix(vec3(.16,.14,.125),vec3(.23,.2,.18),n);
  if(e<5.5){vec2 f=abs(fract(w*.5)-.5);ro=.7;return vec3(.27,.275,.28)*(1.-.22*smoothstep(.47,.49,max(f.x,f.y)))*(.9+.2*n);}
  if(e<6.5){ro=.4;return vec3(.45,.49,.52);}
  ro=.2;return vec3(.045,.04,.085);}
`).replace('#include <map_fragment>', `
  float R=length(vW.xz); if(R>${RIM}.0+2.*sin(atan(vW.z,vW.x)*17.)) discard;
  vec4 sc=texture2D(uScar,(vW.xz+156.)/312.);if(vPat<.5&&sc.r>.52)discard;
  vec3 Nw=normalize(vNw);float slope=1.-Nw.y;vec2 w=vW.xz;float y=vW.y;gEmit=vec3(0);gRough=.95;
  float n1=fbm5(w*.05),n2=fbm3(w*.42),n3=vn(w*3.1);
  vec3 grass=mix(uGA,uGB,n1*1.15);grass=mix(grass,uGD,smoothstep(.52,.85,n2)*.55);grass=mix(grass,grass*vec3(1.55,.98,.6),uAut*(.35+.5*n2));grass=mix(grass,grass*vec3(.9,1.06,.8),uSpr*.7);{float lg=dot(grass,vec3(.35,.55,.1));grass=mix(grass,lg*vec3(1.28,1.,.62)*.92,clamp(uBlight*1.75*(.35+.9*n1),0.,.92));}grass*=.78+.42*n3;
  vec3 rock=mix(uRA,uRB,fbm5(vec2(w.x*.12+w.y*.1,y*.55)));rock*=.7+.5*vn(vec2(w.x+w.y,y*3.)*.9);rock=mix(rock,rock*.55,smoothstep(.05,.0,abs(fbm3(w*.35+y*.2)-.5)));
  vec3 sand=mix(uSA,uSB,n2);
  float ro=smoothstep(.13,.3,slope+(n2-.5)*.12);
  vec3 c=mix(grass,rock,ro);
  c=mix(c,sand,smoothstep(1.02,.55,y+(n2-.5)*.5)*(1.-ro*.6));
  // quarries cut benches into the mountains
  {float mk=uMine*smoothstep(.52,.6,fbm3(w*.034+9.)+.03*n2)*smoothstep(2.6,4.5,y)*smoothstep(24.,17.,y);float bn=fract(y*.3+n2*.12);vec3 cut=mix(uRB*1.45,uRA*1.1,smoothstep(.74,.86,bn))*(.82+.3*n3);c=mix(c,cut,mk*.9);ro=max(ro,mk);}
  // farmland
  float ed0=mix(uEraPrev,uEra,step(length(w),uWave));
  {vec2 fc=(w+156.)/12.;vec4 ft=texelFetch(uFieldT,ivec2(clamp(floor(fc),0.,25.)),0);vec2 ff=fract(fc)-.5;float fk=ft.r>.98?0.:smoothstep(ft.r,ft.r+.05,uFarm);if(fk>0.){bool pv=ed0>4.5&&ft.b>.45;float dd=pv?length(ff)*1.02:max(abs(ff.x),abs(ff.y));float wild=ed0<2.5?(vn(w*.5)-.5)*.09:0.;float in1=smoothstep(.475,.455,dd+wild);
    vec2 dv=ft.b>.5?ff:ff.yx;float row=pv?sin(length(ff)*150.):sin(dv.x*(ed0<3.5?52.:88.));vec3 gr=mix(vec3(.16,.27,.05),vec3(.26,.36,.08),n2),go=mix(vec3(.55,.4,.12),vec3(.68,.52,.18),n2),br=mix(vec3(.2,.125,.07),vec3(.29,.19,.11),n2);float g=ft.g;vec3 a=g<.3?gr:g<.62?mix(gr,go,.75):g<.8?br:mix(gr,vec3(.66,.56,.1),.6);
    a=mix(a,go,uAut*step(g,.62)*.85);a=mix(a,mix(br,gr,.45),uSpr*step(g,.62)*.7);a*=.86+.2*smoothstep(-.5,.7,row);vec3 hedge=mix(vec3(.09,.14,.035),vec3(.16,.2,.06),n3);float hd=pv?0.:smoothstep(.44,.46,dd+wild)*step(1.5,ed0);a=mix(a,hedge,hd);c=mix(c,a,fk*in1*(1.-ro));}}
  c=mix(c,vec3(.12,.12,.09),smoothstep(-.1,-2.5,y));
  float snow=smoothstep(uSnow.x,uSnow.x+8.,y+(n1-.5)*14.)*smoothstep(.72,.42,slope);snow=max(snow,uSnow.y*smoothstep(.34,.62,n1*.75+n2*.35)*smoothstep(.8,1.15,y)*smoothstep(.62,.35,slope));c=mix(c,vec3(.8,.85,.93)*(.9+.12*n3),snow);
  if(uLava.w>.5){vec2 lv=w-uLava.xy;float ld=length(lv);if(ld<60.){float la=atan(lv.y,lv.x);float gl=smoothstep(uLava.z,uLava.z-2.5,ld);float st=smoothstep(.035,.004,abs(fbm5(vec2(la*2.6+3.,ld*.045))-.5+(vn(w*.5)-.5)*.03))*smoothstep(34.,9.,ld)*step(uLava.z-1.,ld);float cr=smoothstep(.3,.7,fbm5(w*.55+uTime*.05));c=mix(c,mix(uRA,uRB,n2)*.8,smoothstep(33.,20.,ld+(n1-.5)*16.));c=mix(c,vec3(.03),max(gl,st));gEmit+=mix(vec3(1.6,.22,.02),vec3(3.2,1.5,.3),cr)*(gl*(.35+cr)+st*(.5+.6*cr))*(.55+.6*uNight);}}
  // the scars of quarrying
  {float dg=sc.g,pt=smoothstep(.35,.7,sc.r),hl=sc.b;vec3 dirt=mix(vec3(.2,.14,.09),vec3(.4,.3,.19),n2);dirt*=.72+.5*n3;dirt=mix(dirt,vec3(.1,.085,.075),smoothstep(.55,.75,fbm3(w*.31+4.))*.7);float rut=smoothstep(.1,.0,abs(fract(vn(w*.16)*5.)-.5)-.04);dirt*=1.-.25*rut;
   if(uEra>3.5&&uEra<5.5)dirt=mix(dirt,vec3(.09,.085,.085),.45*smoothstep(.35,.7,n1));c=mix(c,dirt,smoothstep(.12,.55,dg+(n3-.5)*.3)*.96);
   float bd=vn(vec2(y*1.9+n2*.5,3.));vec3 st=mix(uRA*1.5+.03,uRB*1.45+vec3(.05,.02,0.),bd);st=mix(st,vec3(.46,.24,.1),smoothstep(.62,.8,vn(vec2(y*.8+9.,1.)))*.6);st*=.62+.5*n3+.25*smoothstep(.5,.95,Nw.y);st*=mix(1.,.6,smoothstep(.55,.25,Nw.y)*vn(vec2(w.x*2.3+w.y*2.1,y*.4)));
   vec3 lush=mix(vec3(.1,.22,.05),vec3(.22,.34,.08),n1)*(.8+.4*n3);lush=mix(lush,vec3(.75,.5,.6),step(.93,vn(w*2.6))*.7);st=mix(st,lush,smoothstep(.35,.85,hl+(n2-.5)*.4));c=mix(c,st,pt);c=mix(c,lush,smoothstep(.4,.9,hl)*(1.-pt)*smoothstep(.0,.3,hl)*.6);}
  if(uPick.z>0.){float pd=length(w-uPick.xy);vec3 pc=uPick.w>.5?vec3(1.,.72,.3):vec3(1.,.2,.12);float ln=smoothstep(.3,.08,abs(pd-uPick.z))+.0;c=mix(c,pc,step(pd,uPick.z)*.32);gEmit+=pc*ln*.9;}
  // city ground
  float ed=mix(uEraPrev,uEra,step(length(w),uWave));float wild=ed<.5?1.:ed<1.5?.7:ed<2.5?.25:ed<3.5?.3:.0;
  vec2 g=w-vec2(${GRID0});float gk=0.,ga=99.;
  // free streets: nearest line, across and along
  float wa=99.,wl=0.;if(max(abs(w.x),abs(w.y))<155.){ivec2 wi=ivec2(floor((w+156.)/312.*512.));vec4 wy=texelFetch(uWay,wi,0);if(wy.x<50.){vec2 dw=w-((vec2(wi)+.5)*(312./512.)-156.);wa=wy.x+dot(dw,wy.zw);wl=wy.y+dot(dw,vec2(wy.w,-wy.z));}}
  vec2 gw=g+(vec2(vn(w*.22),vn(w*.22+31.))-.5)*2.6*wild+(vec2(vn(w*1.1),vn(w*1.1+9.))-.5)*.8*wild;
  float flat_=smoothstep(.45,.95,y)*smoothstep(2.6,1.9,y);
  if(flat_>0.&&gw.x>0.&&gw.y>0.&&gw.x<${NB * PITCH + ROAD}.&&gw.y<${NB * PITCH + ROAD}.){
    vec2 r=mod(gw,${PITCH}.);vec4 cc=cellAt(gw);bool rx=r.x<3.,ry=r.y<3.;
    float soft=.12+wild*.7;
    if(rx||ry){
      float ax=r.x-1.5,ay=r.y-1.5;float cross=(rx&&ry)?1.:0.;float a=rx?ax:ay,l=rx?gw.y:gw.x;
      float wd=ed<.5?.62:ed<1.5?.95:1.46;float edge=cross>.5?max(smoothstep(wd,wd-soft,abs(ax)),smoothstep(wd,wd-soft,abs(ay))):smoothstep(wd,wd-soft,abs(a));
      vec3 em;float rr;vec3 sc=street(ed,a,l,w,cross,em,rr);float k=cc.r*edge*flat_;gk=k;ga=cross>.5?min(abs(ax),abs(ay)):abs(a);
      c=mix(c,sc,k);gEmit+=em*k*(.35+.65*uNight);gRough=mix(gRough,rr,k);
      // lamp pools at night
      if(ed>1.5&&ed<5.5){float sp=ed<3.5?9.5:4.75;float q=abs(fract(l/sp+.25)-.5)*sp;float d=length(vec2(q,abs(a)-1.35));vec3 lc=ed<4.5?vec3(1.,.5,.16):vec3(1.,.8,.52);gEmit+=lc*exp(-d*1.5)*cc.r*uNight*(ed<3.5?.55:.8)*(c*3.+.12);}
    }else{
      vec2 q=mod(r-3.,8.)-4.;float d=max(abs(q.x),abs(q.y));if(ed<3.5)d=mix(d,length(q),.8);
      float rr;vec3 pc=pave(ed,w,rr);float k=cc.r*smoothstep(4.05,4.05-soft*1.6-.02,d)*flat_;
      c=mix(c,pc,k);gRough=mix(gRough,rr,k);
      vec3 gl=ed<3.5?vec3(1.,.42,.12):ed<5.5?vec3(1.,.66,.34):ed<6.5?vec3(.25,.75,1.):vec3(.6,.3,1.);
      gEmit+=gl*cc.b*cc.r*uNight*(.16+.5*exp(-d*.5))*(c*2.+.05);
    }
  }
  if(wa<90.){float ww=wa+((vn(w*.5)-.5)*1.5+(vn(w*1.7+5.)-.5)*.5)*wild;float wd=ed<.5?.62:ed<1.5?.95:1.46,so=.12+wild*.7;float k=smoothstep(wd,wd-so,abs(ww))*smoothstep(.3,.9,y)*mix(1.,step(abs(wa),ga),gk);
    vec3 em;float rr;vec3 sc2=street(ed,ww,wl+20.,w,0.,em,rr);c=mix(c,sc2,k);gEmit+=em*k*(.35+.65*uNight);gRough=mix(gRough,rr,k);
    if(ed>1.5&&ed<5.5){float sp=ed<3.5?9.5:4.75;float q=abs(fract(wl/sp+.25)-.5)*sp;float d=length(vec2(q,abs(wa)-1.35));vec3 lc=ed<4.5?vec3(1.,.5,.16):vec3(1.,.8,.52);gEmit+=lc*exp(-d*1.5)*uNight*(ed<3.5?.55:.8)*(c*3.+.12)*smoothstep(2.6,1.9,abs(wa));}}
  c*=1.-.3*uWet;gRough=mix(gRough,.42,uWet*.55);
  float ring=exp(-abs(R-uWave)*.35);if(uWave<400.)gEmit+=uWaveCol*ring*2.2;
  c*=mix(1.,cloudShade(w),uSunVis);
  diffuseColor.rgb=c;gH=n3*.12+n2*.35;
`).replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gRough;')
      .replace('#include <normal_fragment_maps>', `{vec3 dpx=dFdx(-vViewPosition),dpy=dFdy(-vViewPosition);float hx=dFdx(gH),hy=dFdy(gH);vec3 r1=cross(dpy,normal),r2=cross(normal,dpx);float det=dot(dpx,r1);float fd=1./(1.+length(vViewPosition)*.012);
        normal=normalize(abs(det)*normal-.55*fd*sign(det)*(hx*r1+hy*r2));}`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance+=gEmit;')
      .replace('#include <dithering_fragment>', FOG_FRAG);
  };
  terrain = new THREE.Mesh(g, m); terrain.receiveShadow = true; terrain.castShadow = true; land.add(terrain);
}

/* Underside of the island: only visible once the city leaves its planet. */
let underside;
{
  const A = 96, L = 14, pos = [], idx = [];
  for (let j = 0; j <= L; j++) for (let i = 0; i <= A; i++) { const a = i / A * TAU, t = j / L, nx = Math.cos(a), nz = Math.sin(a);
    const n = fbm(nx * 3 + 8 + t * 2, nz * 3 + 8 - t, 4), spike = fbm(nx * 7 + 20, nz * 7 + 20, 2);
    const r = (RIM + 1) * Math.pow(1 - t, .62) * (1 - .16 * (n - .5) * 2 * Math.min(1, t * 5)); pos.push(nx * r, -13.5 - 92 * Math.pow(t, 1.25) * (.72 + .6 * spike) - (j ? n * 9 : 0), nz * r); }
  for (let j = 0; j < L; j++) for (let i = 0; i < A; i++) { const a = j * (A + 1) + i, b = a + A + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals();
  const m = new THREE.ShaderMaterial({ uniforms: U, vertexShader: 'varying vec3 vP,vN;void main(){vP=position;vN=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vP,vN;${GLSL_COMMON}void main(){vec3 N=normalize(vN);float n=fbm5(vP.xz*.1+vP.y*vec2(.31,.23));vec3 c=mix(vec3(.035,.03,.045),vec3(.26,.22,.23),n*n*1.5);c*=.6+.6*vn(vec2(vP.x+vP.z,vP.y*3.)*.35);
    float l=max(dot(N,uSun),0.)*1.1+.16;float vein=smoothstep(.016,.0,abs(fbm5(vP.xz*.075+vP.y*vec2(.09,.13))-.47));vec3 e=mix(vec3(.45,.2,1.),vec3(.15,.8,1.),vn(vP.xz*.03))*vein*(1.6+.8*sin(uTime*.8+vP.y*.1));
    gl_FragColor=vec4(c*l+e,1.);}`, side: THREE.DoubleSide });
  underside = new THREE.Mesh(g, m); underside.visible = false; scene.add(underside);
}

/* Sea */
const uRim = { value: 2400 };
let sea, falls;
{
  const g = new THREE.CircleGeometry(2400, 96); g.rotateX(-PI / 2);
  const m = new THREE.ShaderMaterial({ transparent: true, uniforms: { ...U, uH: { value: heightTex }, uRim, uLift: LU.uLift, uShal: LU.uShal, uScar: LU.uScar }, vertexShader: 'varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vW;uniform sampler2D uH;uniform float uRim,uLift;uniform vec3 uShal;uniform sampler2D uScar;${GLSL_COMMON}
    float wv(vec2 p){float t=uTime;return vn(p*.16+vec2(t*.22,t*.1))*.6+vn(p*.41-vec2(t*.25,-t*.3))*.3+vn(p*1.15+vec2(-t*.6,t*.4))*.13;}
    void main(){float R=length(vW.xz);if(R>uRim)discard;if(R<152.&&texture2D(uScar,(vW.xz+156.)/312.).r>.3)discard;vec3 V=cameraPosition-vW;float L=length(V);V/=L;
      vec2 huv=vW.xz/${HS}.+.5;float in_=step(max(abs(huv.x-.5),abs(huv.y-.5)),.499);float dep=in_>.5?-texture2D(uH,huv).r-uLift:14.;
      float fd=1./(1.+L*.008);vec2 e=vec2(.35,0.);float h=wv(vW.xz);vec3 N=normalize(vec3((h-wv(vW.xz+e.xy))*(1.5+2.4*uStorm)*fd,1.,(h-wv(vW.xz+e.yx))*(1.5+2.4*uStorm)*fd));
      vec3 rf=reflect(-V,N);rf.y=abs(rf.y);vec3 sky=skyBase(rf);if(uSpace>.0)sky=mix(sky,vec3(.12,.08,.26)+vec3(.1,.25,.4)*pow(clamp(1.-rf.y,0.,1.),3.),uSpace*.8);
      float fr=.03+.97*pow(clamp(1.-dot(N,V),0.,1.),5.);
      float day=(1.-uNight*.86);float pol=max(smoothstep(3.6,4.,uEra)*smoothstep(5.4,4.8,uEra)*.6,min(1.,uBlight*1.5));
      vec3 deep=mix(vec3(.008,.07,.12),vec3(.03,.06,.06),pol*.7),shal=mix(uShal,vec3(.13,.2,.13),pol*.7);
      vec3 c=mix(shal,deep,smoothstep(0.,7.,dep))*(day*.95+.05)*mix(1.,cloudShade(vW.xz),.6);
      c+=vec3(.05,.22,.18)*h*h*.35*day;c=mix(c,sky,fr*.92);
      vec3 H=normalize(uSun+V);float sp=pow(max(dot(N,H),0.),420.)*9.*uSunVis;c+=uSunCol*sp;
      float foam=smoothstep(.62,.0,dep+sin(uTime*.9+fbm3(vW.xz*.1)*9.)*.22-.05)*smoothstep(.38,.62,vn(vW.xz*1.6+vec2(uTime*.35,0.))+.25*vn(vW.xz*4.));
      float line=smoothstep(.09,.0,abs(fract(dep*.32-uTime*.09)-.5)-.03)*smoothstep(3.1,.6,dep)*smoothstep(.45,.62,vn(vW.xz*.5+3.));
      c=mix(c,vec3(.9,.95,.97)*(day*.9+.1),clamp(foam*.8+line*.16,0.,1.)*in_);
      c=mix(c,vec3(.85,.9,.93)*(day*.85+.12),uStorm*.42*smoothstep(.7,.86,h+.18*vn(vW.xz*.9+uTime*.5))*smoothstep(.4,.7,vn(vW.xz*1.7-uTime*.4)));
      float rim=uSpace*smoothstep(uRim-9.,uRim,R);c+=vec3(.5,.8,1.)*rim*.5;
      float al=mix(.55,1.,smoothstep(-.05,2.2,dep));c=applyFog(c,vW,cameraPosition);gl_FragColor=vec4(c,max(al,fr));}` });
  sea = new THREE.Mesh(g, m); sea.renderOrder = 1; scene.add(sea);
  // water pouring off the rim in the last age
  const fg = new THREE.CylinderGeometry(RIM - .5, RIM + 9, 62, 160, 1, true); fg.translate(0, -31, 0);
  falls = new THREE.Mesh(fg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: U, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 vU;${GLSL_COMMON}void main(){float y=1.-vU.y;float a=vU.x*955.;float s=vn(vec2(a*.55,y*5.-uTime*1.1))*.6+vn(vec2(a*2.1,y*9.-uTime*2.))*.4;float g=smoothstep(.28,.7,vn(vec2(a*.045,3.)));
    float al=smoothstep(1.,.05,y)*smoothstep(.25,.85,s+.32*(1.-y))*g;gl_FragColor=vec4(mix(vec3(.2,.5,.8),vec3(.85,.95,1.),s)*(.4+.4*uSunVis),al*.72*uSpace);}` }));
  falls.visible = false; falls.renderOrder = 2; scene.add(falls);
}
/* River falls on the mountain side */
let stream; function pourRiver() { const old = stream; if (old) { land.remove(old); old.geometry.dispose(); }
  const pts = [], uv = [], idx = [], N = 26; let len = 0, last;
  for (let i = 0; i <= N; i++) { const z = lerp(-104, -66, i / N), x = (isle.flip ? -1 : 1) * riverX(Math.max(z, -91)); const okPrev = !!last; let y = Math.max(heightAt(x, z), heightAt(x - 1, z), heightAt(x + 1, z)) + .35; y = Math.max(y, .02); if (isle.seed && (y < 1.75 || heightAt(x, z - 3) < .6)) { last = null; continue; } const p = new V3(x, y, z); if (last) len += p.distanceTo(last); last = p; for (const s of [-1, 1]) { pts.push(x + s * 1.9, y, z); uv.push(s * .5 + .5, len); } if (pts.length > 6 && last && okPrev) { const a = pts.length / 3 - 2; idx.push(a - 2, a, a - 1, a - 1, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const w = stream = new THREE.Mesh(g, old ? old.material : new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: U, vertexShader: 'varying vec2 vU;varying vec3 vW;void main(){vU=uv;vW=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 vU;varying vec3 vW;${GLSL_COMMON}void main(){float s=vn(vec2(vU.x*9.,vU.y*.5-uTime*2.6))*.6+vn(vec2(vU.x*22.,vU.y*1.1-uTime*4.))*.4;float a=smoothstep(.0,.25,vU.x)*smoothstep(1.,.75,vU.x);vec3 c=mix(vec3(.3,.55,.62),vec3(.95),s)*(.18+.82*(1.-uNight))*.9;gl_FragColor=vec4(applyFog(c,vW,cameraPosition),a*(.45+.55*s));}` }));
  w.renderOrder = 2; w.visible = !!isle.river; land.add(w);
}
pourRiver();

/* Sky dome, with stars, clouds, moon, orbital ring and the deep-space backdrop */
let sky;
{
  sky = new THREE.Mesh(new THREE.SphereGeometry(3000, 48, 32), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { ...U, uMoon: { value: new V3(-.4, .5, -.6).normalize() } },
    vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `varying vec3 vD;uniform vec3 uMoon;${GLSL_COMMON}
    float stars(vec3 d,float s){vec3 a=abs(d);vec2 p=a.y>max(a.x,a.z)?d.xz/a.y:a.x>a.z?d.yz/a.x+7.:d.xy/a.z+13.;p*=s;vec2 i=floor(p),f=fract(p)-.5;vec2 o=(h22(i)-.5)*.7;float b=h21(i+5.);float r=length(f-o);return smoothstep(.09*b,.0,r)*pow(b,7.)*(.75+.25*sin(uTime*2.+b*90.));}
    void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);
      float st=max(uNight,uSpace);
      if(st>.01){c+=vec3(.8,.88,1.)*(stars(d,38.)*3.+stars(d,90.)*2.)*st*smoothstep(-.02,.2,d.y+uSpace*2.);
        float mw=exp(-pow(dot(d,normalize(vec3(.55,.5,-.62)))*3.2,2.));c+=mix(vec3(.13,.1,.22),vec3(.16,.22,.36),vn(d.xz*4.))*mw*fbm5(d.xy*5.+d.z*3.)*st*.55*smoothstep(-.02,.3,d.y+uSpace*2.);}
      // clouds
      if(d.y>.01&&uSpace<.98){vec2 p=d.xz/(d.y+.16)*1.15+vec2(uTime*.006,0.);float f=fbm5(p+.6*fbm3(p*1.7));float cv=smoothstep(.62-.2*uCloud,.95-.2*uCloud,f)*smoothstep(.01,.18,d.y);
        float lit=fbm5(p+uSun.xz*.22);vec3 cc=mix(uHor*.75+uZen*.3,uHor*.55+uSunCol*.55+uGlow*.25,clamp(.5+(f-lit)*2.6,0.,1.));cc=mix(cc,uHor*1.4,uNight*.8);c=mix(c,cc,cv*.82*(1.-uSpace));}
      float sd=dot(d,uSun);c+=uSunCol*(smoothstep(.99955,.9997,sd)*30.+pow(max(sd,0.),900.)*2.)*smoothstep(-.06,.02,d.y+uSpace);
      float md=dot(d,uMoon);float mo=smoothstep(.9990,.99915,md);if(mo>0.){vec3 r=normalize(cross(uMoon,vec3(0,1,0)));vec2 q=vec2(dot(d,r),dot(d,cross(r,uMoon)))/.0447;float cr=fbm3(q*3.+4.);c=mix(c,vec3(.9,.9,.85)*(.55+.6*cr)*(uNight*.9+.12)+c*(1.-uNight),mo*(1.-uSpace));}
      c+=vec3(.25,.32,.5)*pow(max(md,0.),160.)*.35*uNight;
      // orbital ring over the late city
      if(uRing>.01){vec3 rn=normalize(vec3(.18,.42,.9));float a=dot(d,rn);float band=smoothstep(.012,.009,abs(a));float seg=.55+.45*step(.12,fract(atan(d.x,d.y)*26.));float th=smoothstep(.0045,.003,abs(a));c=mix(c,mix(vec3(.75,.84,.95),uHor,.35)*(.5+.6*(1.-uNight)),band*.55*uRing*seg*smoothstep(-.02,.25,d.y));c+=vec3(.4,.8,1.)*th*uRing*.5*(uNight+.25)*smoothstep(-.02,.25,d.y);}
      // galaxy and nebula
      if(uSpace>.01){float n=fbm5(d.xy*2.3+d.z*1.7+2.),m=fbm5(d.zy*3.1-d.x*2.+n*1.6);vec3 neb=mix(vec3(.2,.03,.36),vec3(.01,.17,.36),smoothstep(.35,.65,m))*pow(n,3.4)*1.7;neb+=vec3(.8,.2,.3)*pow(smoothstep(.5,.95,m*n*2.1),2.)*.22;
        vec3 gc=normalize(vec3(-.4,.17,-.9));float gd=dot(d,gc);vec3 r=normalize(cross(gc,vec3(.35,1,0))),u=cross(r,gc);vec2 q=vec2(dot(d,r),dot(d,u)*2.4)/.5;float rr=length(q);
        if(gd>0.&&rr<1.7){float an=atan(q.y,q.x);float arm=pow(.5+.5*sin(an*2.+log(rr+.03)*5.2-uTime*.02),1.6);float dn=fbm5(q*7.+arm);float ds=exp(-rr*3.);vec3 g=mix(vec3(.45,.6,1.),vec3(1.,.75,.5),exp(-rr*3.4))*(ds*(.22+arm*1.15)*(.45+dn)+exp(-rr*rr*60.)*1.5);g+=vec3(1.,.35,.5)*pow(vn(q*24.),9.)*arm*ds*3.;neb+=g*smoothstep(1.7,.8,rr);}
        c+=neb*uSpace;}
      gl_FragColor=vec4(c,1.);}` }));
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
}
/* The planet the city leaves behind */
const planet = new THREE.Mesh(new THREE.SphereGeometry(1500, 64, 48), new THREE.ShaderMaterial({ uniforms: U, transparent: true, vertexShader: 'varying vec3 vN,vW;void main(){vN=normal;vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}',
  fragmentShader: `varying vec3 vN,vW;${GLSL_COMMON}void main(){vec3 N=normalize(vN),V=normalize(cameraPosition-vW);vec2 p=N.xz*3.;float l=fbm5(p*1.6+4.);vec3 c=mix(vec3(.01,.06,.16),mix(vec3(.08,.16,.05),vec3(.3,.25,.14),fbm5(p*5.)),smoothstep(.5,.54,l));float cl=smoothstep(.48,.75,fbm5(p*3.+fbm5(p*2.+uTime*.004)*1.5));c=mix(c,vec3(.8,.86,.92),cl*.85);float d=dot(N,uSun);float li=smoothstep(-.12,.5,d);vec3 city=vec3(1.,.6,.25)*step(.5,l)*pow(vn(p*60.),5.)*2.2*smoothstep(.05,-.2,d);float fr=pow(clamp(1.-dot(N,V),0.,1.),3.);gl_FragColor=vec4(c*li*1.1+city*(1.-cl)+vec3(.2,.5,1.)*fr*(li*1.3+.12),uSpace);}` }));
planet.position.set(260, -1760, -900); planet.visible = false; scene.add(planet);

/* Light: one shadow-casting key that is the sun by day and the moon by night */
const key = new THREE.DirectionalLight('#fff', 3), hemi = new THREE.HemisphereLight('#bcd', '#543', 1);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .35; key.shadow.camera.near = 10; key.shadow.camera.far = 700;
scene.add(key, key.target, hemi);

const C = h => new THREE.Color(h);
const SKY = { // zenith, horizon, glow, light, light power, sky fill, ground fill, fill power
  day: ['#2468c8', '#b9dcf2', '#fff0d8', '#fff6e8', 3.5, '#bcd6f2', '#7a6e54', 1.1],
  gold: ['#4d7cc0', '#ecd0b4', '#ffa765', '#ffd3a2', 3.3, '#b4c2e0', '#75614a', 1],
  dusk: ['#2b4478', '#93a0bb', '#ff8d52', '#ffc09a', 1.1, '#94a2c2', '#45434a', .95],
  night: ['#050a18', '#18253f', '#2b3f62', '#b4c8f5', .95, '#4a5f8c', '#1c1e28', .72],
};
for (const k in SKY) SKY[k] = SKY[k].map(v => typeof v === 'string' ? C(v) : v);
const tmpA = new THREE.Color(), tmpB = new THREE.Color();
let dayTime = .3; // 0 midnight, .25 sunrise, .5 noon, .75 sunset
function applyLight(focus, dist) {
  const A = ERAS[Math.min(7, Math.round(U.uEra.value))].air, sp = U.uSpace.value;
  const ang = (dayTime - .25) * TAU, s = Math.sin(ang);
  const sun = U.uSun.value.set(Math.cos(ang) * .9, s * .85 + .02, .42 + .18 * Math.cos(ang * 2)).normalize();
  if (sp > 0) { sun.y = lerp(sun.y, Math.max(sun.y, .35), sp); sun.normalize(); }
  const e = sun.y; let a, b, t;
  if (e > .34) { a = b = SKY.day; t = 0; } else if (e > .08) { a = SKY.gold; b = SKY.day; t = (e - .08) / .26; } else if (e > -.09) { a = SKY.dusk; b = SKY.gold; t = (e + .09) / .17; } else { a = SKY.night; b = SKY.dusk; t = clamp((e + .3) / .21); }
  t = t * t * (3 - 2 * t);
  const mixc = i => tmpA.copy(a[i]).lerp(b[i], t), mixn = i => lerp(a[i], b[i], t);
  const tint = tmpB.set(A.tint);
  U.uZen.value.copy(mixc(0)).lerp(new THREE.Color(A.zen).multiplyScalar(.15 + .85 * clamp(e * 3 + .2)), A.k).lerp(C('#02020a'), sp);
  U.uHor.value.copy(mixc(1)).multiply(tint).lerp(C('#0a0718'), sp);
  U.uGlow.value.copy(mixc(2)).multiplyScalar(lerp(1, .25, sp));
  U.uNight.value = Math.max(smooth(.1, -.12, e), sp * .8);
  U.uSunVis.value = smooth(-.02, .12, e); U.uSunCol.value.copy(mixc(3));
  U.uHaze.value = lerp(U.uHaze.value, A.haze * (mode === 'pick' ? .3 : 1 + U.uBlight.value * 1.3), mode === 'pick' ? .2 : .02);
  const up = e > -.02; const L = up ? sun : new V3(-.4, .62, .38).normalize(); const fade = up ? smooth(-.02, .06, e) : smooth(-.02, -.12, e);
  key.color.copy(mixc(3)).multiply(tint); key.intensity = mixn(4) * lerp(.0, 1, fade) * lerp(1, .55, sp);
  hemi.color.copy(mixc(5)); hemi.groundColor.copy(mixc(6)); hemi.intensity = mixn(7);
  if (sp > 0) { hemi.color.lerp(C('#6a5cc8'), sp); hemi.groundColor.lerp(C('#1c3a66'), sp); hemi.intensity = lerp(hemi.intensity, .8, sp); }
  // fit the shadow map to what the camera looks at, snapped to texels to stop shimmer
  const R = clamp(dist * .85, 34, 175), cam = key.shadow.camera; if (Math.abs(cam.right - R) > 3) { cam.left = cam.bottom = -R; cam.right = cam.top = R; cam.updateProjectionMatrix(); }
  const tx = 2 * R / key.shadow.mapSize.x * 8; const fx = Math.round(focus.x / tx) * tx, fz = Math.round(focus.z / tx) * tx;
  key.target.position.set(fx, 0, fz); key.position.set(fx, 0, fz).addScaledVector(L, 320);
}

/* Forest */
const flora = [];
function sway(mat, amp, dec) { mat.onBeforeCompile = s => { wire(s); s.uniforms.uSnow = LU.uSnow; for (const k of ['uLeaf', 'uClear', 'uFarm', 'uRail', 'uAut', 'uSpr']) s.uniforms[k] = LU[k];
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;varying float vUp;varying float vH;attribute vec3 aT;uniform float uTime,uStorm,uClear,uFarm,uRail;').replace('#include <begin_vertex>', `#include <begin_vertex>
  {vec3 ip=instanceMatrix[3].xyz;float gone=smoothstep(aT.x,aT.x-.035,uClear)*smoothstep(aT.y+.04,aT.y,uFarm)*(1.-aT.z*uRail);transformed*=gone;vH=fract(ip.x*.731+ip.z*.417);float q=position.y*position.y*${amp}*(1.+2.6*uStorm);transformed.x+=sin(uTime*1.3+ip.x*.13+ip.z*.09)*q;transformed.z+=cos(uTime*1.1+ip.x*.1)*q*.6;}
  vW=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;vUp=normalize(normal).y;`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;varying float vUp;varying float vH;uniform vec2 uSnow;uniform vec3 uLeaf;uniform float uAut,uSpr;${GLSL_COMMON}`).replace('#include <color_fragment>', `#include <color_fragment>
  {float bl=smoothstep(vH*.65,vH*.65+.25,uBlight)*.92;float bm=dot(diffuseColor.rgb,vec3(.4,.5,.1));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.5,1.12,.62)*bm,bl);}${dec ? 'float lf=step(diffuseColor.r,diffuseColor.g);float lm=dot(diffuseColor.rgb,vec3(.4,.5,.1));diffuseColor.rgb=mix(diffuseColor.rgb,mix(mix(vec3(3.1,1.5,.18),vec3(3.2,.62,.12),smoothstep(.45,.55,vH)),vec3(2.7,2.1,.25),step(.78,vH))*lm,lf*uAut*smoothstep(vH*.5,vH*.5+.35,uAut)*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(4.2,2.6,3.1)*lm,lf*uSpr*step(.8,vH)*.85);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.35,1.,.7)*lm,lf*smoothstep(.45,.72,uSnow.y)*.75);' : ''}diffuseColor.rgb*=uLeaf;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85,.89,.95),uSnow.y*.9*smoothstep(.5,.95,vUp)*(1.-uSpace));diffuseColor.rgb*=(.72+.5*vn(vW.xz*2.3+vW.y*3.))*mix(1.,cloudShade(vW.xz),uSunVis);`).replace('#include <emissivemap_fragment>', `float gl=(.12+smoothstep(.45,.9,vn(vW.xz*.7+vW.y*.5)))*uSpace;totalEmissiveRadiance+=mix(vec3(.05,.5,.8),vec3(.6,.12,.9),vn(vW.xz*.06))*gl*.34;`)
    .replace('#include <dithering_fragment>', FOG_FRAG); }; return mat; }
