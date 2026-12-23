/* ---------- core: helpers, noise, shared shader code ---------- */
import * as THREE from 'three';
import { MapControls } from 'three/addons/controls/MapControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const V3 = THREE.Vector3, PI = Math.PI, TAU = PI * 2;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hash2 = (x, y) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
function vnoise(x, y) { const xi = Math.floor(x), yi = Math.floor(y); let fx = x - xi, fy = y - yi; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
  return lerp(lerp(hash2(xi, yi), hash2(xi + 1, yi), fx), lerp(hash2(xi, yi + 1), hash2(xi + 1, yi + 1), fx), fy); }
function fbm(x, y, o = 4) { let s = 0, a = .5, n = 0; for (let i = 0; i < o; i++) { s += a * vnoise(x, y); n += a; x = x * 2.03 + 17.1; y = y * 2.03 + 9.7; a *= .5; } return s / n; }
const fmt = n => { n = Math.floor(n); if (n < 1e4) return n.toLocaleString('en-US'); const u = ['', 'K', 'M', 'B', 'T']; let i = 0; while (n >= 1000 && i < 4) { n /= 1000; i++; } return (n >= 100 ? n.toFixed(0) : n.toFixed(1).replace('.0', '')) + u[i]; };

/* City grid: 8 x 8 blocks. Each block is a 3-unit street followed by two 8-unit plots. */
const NB = 8, ROAD = 3, PLOT = 8, PITCH = ROAD + 2 * PLOT, GRID0 = -(NB * PITCH + ROAD) / 2, CELLS = NB * 3 + 1;
const GROUND = 1.2, RIM = 152;
const plotX = i => GRID0 + (i >> 1) * PITCH + ROAD + PLOT / 2 + (i & 1) * PLOT;
const NP = NB * 2;

/* Uniforms every material shares by reference, so one write updates the whole scene. */
const U = {
  uTime: { value: 0 }, uSun: { value: new V3(0, 1, 0) }, uSunCol: { value: new THREE.Color() },
  uZen: { value: new THREE.Color() }, uHor: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() },
  uNight: { value: 0 }, uSpace: { value: 0 }, uHaze: { value: .0022 }, uSunVis: { value: 1 },
  uEra: { value: 0 }, uEraPrev: { value: 0 }, uWave: { value: 9999 }, uWaveCol: { value: new THREE.Color('#ffb45c') }, uCloud: { value: .5 }, uRing: { value: 0 }, uWet: { value: 0 }, uStorm: { value: 0 }, uBlight: { value: 0 },
};

const GLSL_COMMON = /* glsl */`
uniform float uTime,uNight,uSpace,uHaze,uEra,uEraPrev,uWave,uCloud,uSunVis,uRing,uWet,uStorm,uBlight;
uniform vec3 uSun,uSunCol,uZen,uHor,uGlow,uWaveCol;
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm3(vec2 p){return vn(p)*.55+vn(p*2.03+7.)*.3+vn(p*4.1+3.)*.15;}
float fbm5(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
vec3 skyBase(vec3 d){
  float h=max(d.y,0.);
  vec3 c=mix(uHor,uZen,pow(smoothstep(0.,.62,h),.55));
  float s=max(dot(d,uSun),0.);
  c+=uGlow*(pow(s,5.)*.35+pow(s,42.)*.7)*(1.-.5*h);
  float below=smoothstep(0.,-.25,d.y);
  return mix(c,uHor*.72,below*(1.-uSpace));
}
vec3 applyFog(vec3 c,vec3 wp,vec3 cam){
  vec3 d=wp-cam;float l=length(d);d/=l;
  float hf=exp(-max(wp.y,0.)*.012);
  float f=1.-exp(-pow(l*uHaze,1.6)*hf);
  return mix(c,skyBase(normalize(vec3(d.x,max(d.y,.015),d.z))),f*(1.-uSpace));
}
float cloudShade(vec2 p){return 1.-.16*min(uCloud,1.)*smoothstep(.5,.72,fbm3(p*.011+vec2(uTime*.007,uTime*.003)));}
`;

/* Adds shared uniforms + sky-coloured fog to a standard material. */
function wire(shader) { for (const k in U) shader.uniforms[k] = U[k]; }
const FOG_FRAG = `gl_FragColor.rgb=applyFog(gl_FragColor.rgb,vW,cameraPosition);`;
