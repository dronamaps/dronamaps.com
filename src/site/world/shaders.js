// GLSL for the 3D world. All lighting is in linear HDR; the final pass tone-maps and grades.
import { HALF, GRID, PATHS, PATH_LEN } from './grid.js';

const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
#define sat(x) clamp(x, 0.0, 1.0)
const float HALF = ${HALF.toFixed(1)};
const float CELL = ${(2 * HALF / GRID).toFixed(6)};
vec3 fin(vec3 c){ return clamp(mix(c, vec3(0.0), isnan(c)), 0.0, 256.0); }
float hash(vec2 p){ vec3 q = fract(vec3(p.xyx)*0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y)*q.z); }
`;

// Two landscapes blended by a wave that spreads from uFocus; uReveal raises the first one from the water.
const LAND = `
uniform sampler2D uLandA, uLandB;
uniform float uMorph, uReveal;
uniform vec2 uFocus;
float wave(vec2 p, float t){ return smoothstep(0.0, 1.0, clamp(t*1.9 - 0.9*sat(length(p - uFocus)/130.0), 0.0, 1.0)); }
vec4 land(vec2 p){
  vec2 uv = p/(2.0*HALF) + 0.5;
  float m = wave(p, uMorph), r = wave(p, uReveal);
  vec4 t = mix(textureLod(uLandA, uv, 0.0), textureLod(uLandB, uv, 0.0), m);
  t.x = mix(-6.0, t.x, r) + m*(1.0 - m)*5.0*sin(p.x*0.21 + p.y*0.17);
  return t;
}
vec3 landNormal(vec2 p){
  float e = CELL;
  return normalize(vec3(land(p - vec2(e, 0.0)).x - land(p + vec2(e, 0.0)).x, 2.0*e, land(p - vec2(0.0, e)).x - land(p + vec2(0.0, e)).x));
}`;

const AIR = `
uniform vec3 uSun, uSunCol, uZenith, uHorizon, uEye;
uniform float uFog, uMist, uLevel;
vec3 air(vec3 d){
  float h = max(d.y, 0.0), s = max(dot(d, uSun), 0.0);
  float az = 0.5 + 0.5*dot(normalize(d.xz + 1e-5), normalize(uSun.xz));
  vec3 c = mix(uHorizon, uZenith, 1.0 - exp(-h*4.6));
  c += uSunCol*(0.24*pow(az, 16.0)*exp(-h*15.0) + 0.045*pow(az, 4.0)*exp(-h*6.0));
  c += uSunCol*(0.085*pow(s, 18.0) + 0.42*pow(s, 190.0));
  return c;
}
// Distance haze plus mist that pools near the water.
float haze(vec3 W){
  vec3 v = W - uEye; float d = length(v), hy = max(W.y - uLevel, 0.0);
  float low = uMist*exp(-hy*0.24)*sat(d*0.0085)*0.40*(1.0 - 0.85*sat(-v.y/d*2.6));
  return sat((1.0 - exp(-pow(d*uFog, 1.65)))*(1.0 - 0.45*sat(-v.y/d*1.6)) + low);
}
vec3 fogged(vec3 c, vec3 W){
  vec3 d = normalize(W - uEye);
  return mix(c, air(normalize(vec3(d.x, 0.03, d.z)))*0.80, haze(W));
}`;

const SCAN = `
uniform sampler2D uPaint;
uniform vec3 uRamp[3];
uniform vec4 uPulse[3];   // x, z, age, strength
uniform vec4 uProbe;      // x, z, strength, -
uniform vec4 uDrone;      // x, y, z, laser strength
uniform vec4 uBeam;       // heading xz, half width, -
uniform float uTime, uBase;
vec3 ramp(float v){ v = sat(v); return v < 0.5 ? mix(uRamp[0], uRamp[1], v*2.0) : mix(uRamp[1], uRamp[2], v*2.0 - 1.0); }
float painted(vec2 p){ return max(textureLod(uPaint, p/(2.0*HALF) + 0.5, 0.0).r, uBase); }
float pulses(vec2 p){
  float g = 0.0;
  for (int i = 0; i < 3; i++){ if (uPulse[i].w <= 0.0) continue; float d = length(p - uPulse[i].xy) - uPulse[i].z*34.0; g += uPulse[i].w*(exp(-d*d*0.35) + 0.35*exp(-max(-d, 0.0)*0.16)*step(d, 0.0)); }
  return g;
}
float beam(vec2 p){
  vec2 r = p - uDrone.xz, f = uBeam.xy; float along = dot(r, f), side = dot(r, vec2(-f.y, f.x));
  float w = smoothstep(uBeam.z, uBeam.z*0.86, abs(side));
  return uDrone.w*w*(exp(-along*along*16.0) + 0.10*exp(-abs(along)*1.1)*step(along, 0.0));
}`;

const VS_FULL = HEAD + `
out vec2 vUv;
void main(){ vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); vUv = p; gl_Position = vec4(p*2.0 - 1.0, 1.0, 1.0); }`;

const NOISE = `uniform sampler2D uNoise;`;

const FS_SKY = HEAD + AIR + NOISE + `
in vec2 vUv; out vec4 o;
uniform vec3 uRight, uUp, uFwd; uniform vec4 uLens; uniform float uMirror, uTime, uStars;
float ridge(float a, float f, float s){ return texture(uNoise, vec2(a*f + s, s*0.37)).r*0.62 + texture(uNoise, vec2(a*f*3.1 + s, s*0.71)).r*0.27 + texture(uNoise, vec2(a*f*9.0, s)).r*0.11; }
void main(){
  vec2 n = vUv*2.0 - 1.0;
  vec3 d = normalize(uFwd + uRight*((n.x - uLens.z)*uLens.x) + uUp*((n.y - uLens.w)*uLens.y));
  d.y *= uMirror;
  vec3 c = air(d);
  float h = max(d.y, 0.0), s = max(dot(d, uSun), 0.0);
  // Stars, faded out near the horizon glow
  vec3 g = d*170.0; vec3 id = floor(g); float r = hash(id.xy + id.z*17.3);
  float q = length(fract(g) - 0.5);
  c += uStars*step(0.9945, r)*exp(-q*q*42.0)*(0.35 + 0.65*hash(id.yz))*(0.75 + 0.25*sin(uTime*(0.6 + 2.0*r) + r*900.0))*smoothstep(0.05, 0.42, h)*vec3(0.85, 0.93, 1.1);
  // High cloud lit from below by the sun
  vec2 cp = d.xz/(h + 0.11); float drift = uTime*0.0016;
  float cl = texture(uNoise, cp*vec2(0.030, 0.105) + vec2(drift, 0.2)).r*0.62 + texture(uNoise, cp*vec2(0.085, 0.27) + vec2(drift*1.8, 0.6)).r*0.38;
  cl = smoothstep(0.50, 0.80, cl)*smoothstep(0.015, 0.10, h)*smoothstep(0.95, 0.25, h);
  float az = 0.5 + 0.5*dot(normalize(d.xz + 1e-5), normalize(uSun.xz));
  c = mix(c, uHorizon*0.55 + uSunCol*(0.03 + 0.34*pow(az, 8.0) + 0.6*pow(s, 30.0))*(0.35 + 0.65*exp(-h*4.0)), cl*0.62);
  // Sun disc
  c += uSunCol*vec3(1.0, 1.25, 1.5)*7.0*smoothstep(0.99976, 0.99992, dot(d, uSun));
  // Far ranges in aerial perspective
  float a = atan(d.x, -d.z);
  for (int i = 0; i < 3; i++){
    float k = float(i), line = 0.012 + (0.115 - 0.034*k)*ridge(a, 0.16 + 0.10*k, 0.13 + 0.29*k);
    vec3 base = air(normalize(vec3(d.x, 0.03, d.z)));
    vec3 hill = mix(base*0.80, uZenith*0.9 + base*0.16, 0.30 + 0.24*k);
    hill = mix(base*0.80, hill, sat(d.y/line*1.1));
    c = mix(c, hill, smoothstep(0.0012, -0.0012, d.y - line));
  }
  o = vec4(fin(c), 1.0);
}`;

const VS_LAND = HEAD + LAND + `
layout(location=0) in vec2 aXZ;
uniform mat4 uVP; uniform vec2 uMir; out vec3 vW;
void main(){
  vec2 p = aXZ*HALF; vec3 W = vec3(p.x, land(p).x, p.y); vW = W;
  W.y = W.y*uMir.x + uMir.y; gl_Position = uVP*vec4(W, 1.0);
}`;

const FS_LAND = HEAD + LAND + AIR + SCAN + NOISE + `
in vec3 vW; out vec4 o;
uniform vec3 uRock[2]; uniform vec2 uMir; uniform float uContour, uFlood, uTint;
float iso(float y, float f){ float v = y*f, w = fwidth(v); return (1.0 - smoothstep(0.0, 1.35, abs(fract(v - 0.5) - 0.5)/max(w, 1e-4)))*sat(1.4 - w*1.7); }
void main(){
  if (uMir.x < 0.0 && vW.y < uLevel - 0.05) discard;
  vec2 p = vW.xz; vec4 t = land(p); vec3 N = landNormal(p);
  vec3 n1 = texture(uNoise, p*0.047).rgb, n2 = texture(uNoise, p*0.21).rgb, n3 = texture(uNoise, vec2(p.x + p.y, vW.y*2.3)*0.07).rgb;
  float steep = smoothstep(0.92, 0.62, N.y);
  N = normalize(N + vec3(n1.g - 0.5, 0.0, n1.b - 0.5)*0.55 + vec3(n2.g - 0.5, 0.0, n2.b - 0.5)*0.50*(0.4 + steep));
  vec3 V = normalize(uEye - vW), L = uSun;
  vec3 alb = mix(uRock[0], uRock[1], sat(steep*0.75 + (n1.r - 0.5)*1.1))*(0.72 + 0.6*n2.r)*(1.0 + steep*(n3.r - 0.5)*0.9);
  float wet = smoothstep(1.1, 0.0, vW.y - uLevel); alb *= 1.0 - 0.6*wet;
  vec3 sky = uZenith*3.2 + uHorizon*0.9;
  vec3 back = uHorizon*0.9 + uSunCol*0.16;
  float nl = max(dot(N, L), 0.0);
  vec3 c = alb*(sky*(0.35 + 0.65*N.y)*t.g + back*(0.5 + 0.5*dot(N, normalize(vec3(L.x, 0.35, L.z))))*t.g*0.8 + uSunCol*nl*t.b*9.0);
  float rim = pow(1.0 - max(dot(N, V), 0.0), 4.0)*max(dot(-V, L), 0.0);
  c += uSunCol*rim*t.b*0.35*(0.3 + 0.7*steep);
  // The survey layer: only where the drone has scanned
  float s = painted(p), pl = pulses(p), b = beam(p);
  vec3 r = ramp(t.a);
  float lines = uContour > 0.0 ? iso(vW.y, 0.72)*0.55 + iso(vW.y, 0.144)*0.9 : 0.0;
  float pr = length(p - uProbe.xy), near = uProbe.z*smoothstep(9.0, 2.0, pr);
  c += r*lines*uContour*(s*0.42 + near*0.6 + pl*0.4);
  c += r*(s*uTint + pl*0.30 + near*0.05)*(0.35 + 0.65*N.y);
  c += vec3(0.10, 0.52, 1.0)*b*2.6 + vec3(0.55, 0.85, 1.0)*b*b*1.4;
  float ring = exp(-pow((pr - 4.4)*7.0/(1.0 + 0.03*length(uEye - vW)), 2.0)) + 0.5*exp(-pow(pr*3.4, 2.0));
  c += vec3(0.50, 0.82, 1.0)*ring*uProbe.z*0.75;
  // The front of the morph glows as it passes
  float m = wave(p, uMorph); c += r*m*(1.0 - m)*1.5;
  o = vec4(fin(fogged(c, vW)), 1.0);
}`;

const FS_WATER = HEAD + LAND + AIR + SCAN + NOISE + `
in vec3 vW; out vec4 o;
uniform sampler2D uRefl; uniform vec2 uPx; uniform vec3 uWater; uniform float uFlood;
vec2 slope(vec2 p, float t){
  vec2 a = texture(uNoise, p*0.031 + vec2(t*0.010, t*0.006)).gb + texture(uNoise, p*0.083 + vec2(-t*0.013, t*0.017)).gb;
  vec2 b = texture(uNoise, p*0.24 + vec2(t*0.031, -t*0.022)).gb;
  return (a - 1.0)*0.8 + (b - 0.5)*0.7;
}
void main(){
  vec2 p = vW.xz; float dist = length(uEye - vW);
  bool inside = max(abs(p.x), abs(p.y)) < HALF;
  float depth = inside ? uLevel - land(p).x : 6.0;
  if (depth < -0.02) discard;
  vec2 g = slope(p, uTime)*0.20/(1.0 + dist*0.007);
  for (int i = 0; i < 3; i++){ if (uPulse[i].w <= 0.0) continue; vec2 r = p - uPulse[i].xy; float d = length(r), q = d - uPulse[i].z*17.0; g += r/(d + 0.1)*sin(q*1.7)*exp(-q*q*0.045)*uPulse[i].w*0.35; }
  vec2 dr = p - uDrone.xz; float dd = length(dr); g += dr/(dd + 0.2)*sin(dd*3.2 - uTime*9.0)*exp(-dd*0.55)*0.10*sat(1.0 - (uDrone.y - uLevel)/16.0);
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y)), V = normalize(uEye - vW);
  float fr = 0.20 + 0.80*pow(1.0 - max(dot(normalize(vec3(-g.x*0.5, 1.0, -g.y*0.5)), V), 0.0), 3.2);
  vec2 uv = gl_FragCoord.xy*uPx + vec2(N.x*0.16, N.z*0.34);
  // Ripples too small to draw stretch reflections vertically
  vec3 refl = vec3(0.0); float sum = 0.0;
  for (int i = -3; i <= 3; i++){
    float k = float(i), w = exp(-k*k*0.16); vec2 q = uv + vec2(N.z*0.004*k, 0.0062*k);
    refl += min(texture(uRefl, clamp(q, 0.002, 0.998)).rgb, vec3(5.0))*w; sum += w;
  }
  refl /= sum;
  vec3 body = mix(uWater*2.4, uWater*0.7, 1.0 - exp(-depth*0.75))*(0.5 + uHorizon*2.0);
  vec3 c = mix(body, refl, fr);
  vec3 Hv = normalize(uSun + V); float nh = max(dot(normalize(vec3(-g.x*1.5, 1.0, -g.y*1.5)), Hv), 0.0);
  c += uSunCol*(pow(nh, 900.0)*9.0 + pow(nh, 110.0)*0.55);
  // Flood chapter: depth classes painted over the water
  if (uFlood > 0.0 && inside){
    float q = sat(depth/8.0), cls = floor(q*5.0)/4.0, edge = 1.0 - smoothstep(0.0, 1.5, abs(fract(q*5.0 - 0.5) - 0.5)/max(fwidth(q*5.0), 1e-4));
    float s = uFlood*(0.35 + 0.65*painted(p))*smoothstep(HALF*0.98, HALF*0.72, max(abs(p.x), abs(p.y)));
    vec3 hc = mix(vec3(0.10, 0.62, 0.95), mix(vec3(0.42, 0.24, 0.95), vec3(0.98, 0.12, 0.42), sat(cls*2.0 - 1.0)), sat(cls*2.0));
    c = mix(c, c*0.5 + hc*0.20, s*0.62*smoothstep(0.0, 0.3, depth)) + hc*edge*s*0.22;
  }
  float shore = exp(-depth*5.5)*(0.6 + 0.8*texture(uNoise, p*0.3 + uTime*0.02).r);
  c += (uHorizon*0.5 + uRamp[1]*0.10)*shore*(inside ? 1.0 : 0.0);
  c += vec3(0.10, 0.52, 1.0)*beam(p)*1.1 + uRamp[1]*pulses(p)*0.14;
  o = vec4(fin(fogged(c, vW)), 1.0);
}`;

const VS_WATER = HEAD + `
layout(location=0) in vec2 aXZ; uniform mat4 uVP; uniform float uLevel; uniform vec3 uEye; out vec3 vW;
void main(){ vW = vec3(aXZ.x*700.0 + uEye.x, uLevel, aXZ.y*700.0 + uEye.z); gl_Position = uVP*vec4(vW, 1.0); }`;

// Solid structures and the drone.
const VS_SOLID = HEAD + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; layout(location=2) in vec4 aC;
uniform mat4 uVP, uModel; uniform vec2 uMir; uniform float uTime, uSpin; uniform vec3 uHub[4];
out vec3 vW, vN; out vec4 vC;
void main(){
  vec3 p = aP, n = aN; vec4 col = aC;
  if (uSpin > 0.0 && aC.a < 0.0){
    int k = int(-aC.a - 0.5); vec3 h = uHub[k]; float a = uTime*uSpin*(k == 0 || k == 3 ? 1.0 : -1.0) + float(k)*1.3, c = cos(a), s = sin(a);
    p.xz = h.xz + mat2(c, s, -s, c)*(p.xz - h.xz); n.xz = mat2(c, s, -s, c)*n.xz; col.a = 0.0;
  }
  vec4 W = uModel*vec4(p, 1.0); vW = W.xyz; vN = mat3(uModel)*n; vC = col;
  W.y = W.y*uMir.x + uMir.y; gl_Position = uVP*W;
}`;
const FS_SOLID = HEAD + AIR + NOISE + `
in vec3 vW, vN; in vec4 vC; out vec4 o;
uniform vec2 uMir; uniform float uGrow, uGloss, uBoost;
void main(){
  if (uMir.x < 0.0 && vW.y < uLevel - 0.05) discard;
  float edge = 0.0;
  if (uGrow < 0.999){
    float n = texture(uNoise, vW.xz*0.06 + vW.y*0.043).r*0.55 + 0.02*vW.y + 0.1; edge = uGrow*1.35 - n;
    if (edge < 0.0) discard; edge = exp(-edge*22.0);
  }
  vec3 V = normalize(uEye - vW), N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
  vec3 R = reflect(-V, N); float nv = max(dot(N, V), 0.0), nl = max(dot(N, uSun), 0.0);
  vec3 sky = uZenith*3.2 + uHorizon*0.9;
  vec3 c = vC.rgb*(sky*(0.55 + 0.45*N.y) + (uHorizon + uSunCol*0.16)*(0.5 + 0.5*dot(N, normalize(vec3(uSun.x, 0.25, uSun.z)))) + uSunCol*nl*4.2);
  float f = 0.045 + 0.955*pow(1.0 - nv, 5.0);
  vec3 env = air(normalize(vec3(R.x, abs(R.y) + 0.02, R.z)))*mix(0.35, 1.0, smoothstep(-0.2, 0.25, R.y));
  c += env*f*uGloss + uSunCol*pow(max(dot(R, uSun), 0.0), 60.0)*uGloss*1.6;
  // Soft key light from the camera side so the drone reads against the dark land
  c += uBoost*vC.rgb*vec3(0.75, 0.9, 1.15)*(0.35 + 0.65*max(dot(N, normalize(V + vec3(0.2, 0.9, 0.1))), 0.0));
  c += uBoost*vec3(0.20, 0.42, 0.80)*pow(1.0 - nv, 3.0)*0.22;
  c += vC.rgb*max(vC.a, 0.0) + vec3(0.15, 0.55, 1.0)*edge*1.6;
  o = vec4(fin(fogged(c, vW)), 1.0);
}`;

const SPRITE = `
uniform mat4 uVP; uniform vec2 uMir; uniform float uProj, uMaxPx, uGain, uFocusD, uAper;
out vec3 vCol; out float vBk;
void splat(vec3 W, float size, vec3 col, float I){
  vec4 c = uVP*vec4(W.x, W.y*uMir.x + uMir.y, W.z, 1.0);
  float d = max(c.w, 0.01), px = size*uProj/d, coc = min(uAper*uProj*abs(1.0/uFocusD - 1.0/d), 14.0);
  float s = clamp(sqrt(px*px + coc*coc), 1.45, uMaxPx);
  I *= min(px*px, uMaxPx*uMaxPx)/(s*s)*uGain;
  I *= smoothstep(0.6, 3.0, d);
  if (uMir.x < 0.0 && W.y < uMir.y*0.5) I = 0.0;
  vCol = col*I; vBk = smoothstep(1.4, 4.0, coc/max(px, 0.6));
  gl_Position = c; gl_PointSize = s;
  if (I < 0.0006 || c.w < 0.1){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; }
}`;

// Survey returns on the ground. They sample the height map, so they morph with it for free.
const VS_GROUND = HEAD + LAND + AIR + SCAN + SPRITE + `
layout(location=0) in vec4 aG; layout(location=1) in float aR;
void main(){
  vec2 p = aG.xy*HALF; vec4 t = land(p); float m = wave(p, uMorph), rv = wave(p, uReveal), bell = m*(1.0 - m)*4.0, in0 = rv*(1.0 - rv)*4.0;
  vec3 W = vec3(p.x, t.x + 0.05, p.y); vec3 N = landNormal(p);
  if (t.x < uLevel - 0.02 && bell < 0.02 && in0 < 0.02){ gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  float s = painted(p), pl = pulses(p), b = beam(p), near = uProbe.z*smoothstep(8.0, 1.0, length(p - uProbe.xy));
  W.y += (bell*aR*9.0 + in0*aR*16.0)*(0.3 + aG.z) + pl*(0.35 + aR)*1.3;
  W.xz += (bell + in0)*vec2(sin(aR*40.0 + uTime), cos(aG.z*40.0 + uTime))*1.6;
  vec3 r = ramp(t.a);
  float up = 0.55 + 0.45*N.y, lit = max(dot(N, uSun), 0.0)*t.b;
  float I = (0.10 + 1.25*s)*(0.35 + 0.9*aG.w)*mix(0.45, 1.0, t.g)*up + b*3.0 + pl*1.6 + near*0.9 + (bell + in0)*0.7;
  I *= 0.88 + 0.12*sin(uTime*(1.0 + 3.0*aR) + aG.z*60.0);
  vec3 c = r*(1.0 + 0.25*aG.z) + uSunCol*lit*0.7 + vec3(0.25, 0.65, 1.0)*b;
  I *= 1.0 - haze(W)*0.92;
  splat(W, 0.105 + 0.05*aR + near*0.03, c, I);
}`;

// Structure points: the same particles travel between one landscape's structures and the next.
const VS_POINT = HEAD + LAND + AIR + SCAN + SPRITE + `
layout(location=0) in vec4 aA; layout(location=1) in vec4 aCa; layout(location=2) in vec4 aB; layout(location=3) in vec4 aCb;
void main(){
  float r1 = hash(vec2(float(gl_VertexID), 1.7)), r2 = hash(vec2(float(gl_VertexID), 8.3)), r3 = hash(vec2(float(gl_VertexID), 4.1));
  float t = clamp(uMorph*1.9 - 0.55*sat(length(mix(aA.xz, aB.xz, 0.5) - uFocus)/130.0) - 0.35*r1, 0.0, 1.0), e = t*t*(3.0 - 2.0*t), bell = 4.0*e*(1.0 - e);
  vec3 W = mix(aA.xyz, aB.xyz, e);
  float an = r2*6.283 + uTime*0.7 + W.y*0.1;
  W += bell*vec3(cos(an)*7.0*r1, 5.0 + 17.0*r3, sin(an)*7.0*r1);
  float rv = clamp(uReveal*1.9 - 0.55*sat(length(W.xz - uFocus)/130.0) - 0.35*r1, 0.0, 1.0); rv = rv*rv*(3.0 - 2.0*rv);
  W += (1.0 - rv)*vec3(cos(an)*14.0*r1, 8.0 + 26.0*r3, sin(an)*14.0*r1);
  vec4 col = mix(aCa, aCb, e);
  float s = painted(W.xz), pl = pulses(W.xz), b = beam(W.xz), near = uProbe.z*smoothstep(8.0, 1.0, length(W.xz - uProbe.xy));
  float I = col.a*(0.42 + 0.75*s) + (pl*1.2 + b*2.2 + near*0.5)*min(col.a, 1.0) + bell*0.25;
  I *= (0.86 + 0.14*sin(uTime*(0.8 + 3.0*r1) + r2*50.0))*sat(rv*1.4)*(1.0 - haze(W)*0.88);
  splat(W, mix(aA.w, aB.w, e)*1.35, mix(col.rgb, vec3(0.75, 0.92, 1.0), sat((pl + b)*0.5)), I);
}`;

const FS_SPRITE = HEAD + `
in vec3 vCol; in float vBk; out vec4 o;
void main(){
  vec2 q = gl_PointCoord*2.0 - 1.0; float r2 = dot(q, q); if (r2 > 1.0) discard;
  float r = sqrt(r2), g = exp(-r2*3.6)*1.25, disc = (1.0 - smoothstep(0.82, 1.0, r))*(0.65 + 0.5*smoothstep(0.4, 0.92, r))*0.45;
  o = vec4(fin(vCol*mix(g, disc, vBk)), 0.0);
}`;

// Traffic, haul trucks, pipeline flow: heads with short trails running along baked paths.
const VS_FLOW = HEAD + LAND + AIR + SPRITE + `
layout(location=0) in vec4 aF; layout(location=1) in float aT;
uniform sampler2D uPaths; uniform vec3 uFlow[2]; uniform float uFlowT, uFlowA, uFlowI;
void main(){
  float row = floor(aF.x*${PATHS}.0), v = (row + 0.5)/${PATHS}.0;
  float len = textureLod(uPaths, vec2(0.5, v), 0.0).a, sp = 5.5 + 5.0*aF.z;
  float u = fract(aF.y + uFlowT*sp/len - aT*0.14*(0.5 + sp*0.1)/len);
  float x = u*${PATH_LEN - 1}.0, i = floor(x); int r = int(row);
  vec3 a = texelFetch(uPaths, ivec2(int(i), r), 0).xyz, b = texelFetch(uPaths, ivec2(min(int(i) + 1, ${PATH_LEN - 1}), r), 0).xyz;
  vec3 W = mix(a, b, x - i); W.xz += (aF.w - 0.5)*0.16;
  float I = uFlowI*uFlowA*exp(-aT*0.30)*(aT < 0.5 ? 2.6 : 0.8)*smoothstep(0.0, 0.03, u)*smoothstep(1.0, 0.97, u)*(1.0 - haze(W)*0.7);
  if (W.y < uLevel) I = 0.0;
  splat(W, aT < 0.5 ? 0.26 : 0.17, uFlow[int(mod(row, 2.0))], I);
}`;

const VS_MOTE = HEAD + AIR + SPRITE + `
layout(location=0) in vec4 aM; uniform float uTime; uniform vec3 uRamp[3];
void main(){
  vec3 box = vec3(64.0, 26.0, 64.0), W = aM.xyz*box + vec3(sin(uTime*0.21 + aM.w*40.0), sin(uTime*0.17 + aM.x*60.0)*0.8, uTime*0.45);
  W = mod(W - uEye + box*0.5, box) - box*0.5 + uEye; W.y = max(W.y, uLevel + 0.3);
  float I = 0.34*(0.3 + aM.w)*smoothstep(32.0, 12.0, length(W - uEye));
  splat(W, 0.075, mix(uRamp[2], uSunCol, 0.35 + 0.4*aM.w), I);
}`;

const VS_RAIN = HEAD + AIR + `
layout(location=0) in vec4 aM; uniform mat4 uVP; uniform float uTime, uRain; out float vA;
void main(){
  vec3 box = vec3(70.0, 44.0, 70.0), W = aM.xyz*box; W.y -= uTime*(30.0 + 8.0*aM.x); W.x += uTime*4.0;
  W = mod(W - uEye + box*0.5, box) - box*0.5 + uEye;
  float tip = float(gl_VertexID & 1); W += vec3(-0.13, 1.0, 0.0)*tip*1.25;
  vA = uRain*0.10*(1.0 - tip*0.8)*smoothstep(35.0, 10.0, length(W - uEye)); if (W.y < uLevel) vA = 0.0;
  gl_Position = uVP*vec4(W, 1.0);
}`;
const FS_RAIN = HEAD + `in float vA; out vec4 o; void main(){ o = vec4(vec3(0.62, 0.78, 0.92)*vA, 0.0); }`;

// Laser curtain and rotor discs: additive triangles with a per-vertex coordinate.
const VS_GLOW = HEAD + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aQ; uniform mat4 uVP; uniform vec2 uMir; out vec3 vQ, vW;
void main(){ vQ = aQ; vW = aP; gl_Position = uVP*vec4(aP.x, aP.y*uMir.x + uMir.y, aP.z, 1.0); }`;
const FS_GLOW = HEAD + NOISE + `
in vec3 vQ, vW; out vec4 o; uniform float uTime, uAmt; uniform vec3 uSunCol, uHorizon;
void main(){
  if (vQ.z > 0.5){ // rotor disc: q.xy is the position on the disc
    float r = length(vQ.xy), a = atan(vQ.y, vQ.x); if (r > 1.0) discard;
    float s = 0.55 + 0.45*pow(abs(sin(a + uTime*(vQ.z > 1.5 ? 11.0 : -11.0))), 5.0);
    o = vec4((uHorizon*0.7 + uSunCol*0.10)*s*(0.25 + 0.75*r)*smoothstep(1.0, 0.95, r)*0.42 + vec3(0.35, 0.6, 1.0)*exp(-pow((r - 0.965)*46.0, 2.0))*0.13, 0.0); return;
  }
  float ray = 0.35 + 0.65*pow(0.5 + 0.5*sin(vQ.x*150.0 + sin(uTime*6.0)*2.0), 4.0), d = vQ.y;
  float dust = 0.35 + 1.3*texture(uNoise, vec2(vQ.x*0.5 + uTime*0.02, d*0.7 - uTime*0.11)).r;
  float I = ray*dust*(0.05/(d*1.3 + 0.10) + 0.13*pow(d, 7.0))*smoothstep(1.0, 0.8, abs(vQ.x*2.0 - 1.0));
  o = vec4(fin(vec3(0.10, 0.46, 1.0)*I*uAmt), 0.0);
}`;

// The scanned mask lives in world space: a stroke per frame, kept with MAX blending and faded slowly.
const FS_STROKE = HEAD + `
in vec2 vUv; out vec4 o; uniform vec4 uSeg, uBeam, uRing; uniform float uAmt;
void main(){
  vec2 p = (vUv*2.0 - 1.0)*HALF, ab = uSeg.zw - uSeg.xy, side = vec2(-uBeam.y, uBeam.x);
  float t = sat(dot(p - uSeg.xy, ab)/max(dot(ab, ab), 1e-4)); vec2 r = p - (uSeg.xy + ab*t);
  float a = smoothstep(uBeam.z + 0.6, uBeam.z - 1.6, abs(dot(r, side)))*smoothstep(1.0, 0.2, abs(dot(r, uBeam.xy)));
  float d = length(p - uRing.xy); a = max(a*uAmt, uRing.w*smoothstep(uRing.z, uRing.z - 3.0, d));
  o = vec4(a);
}`;
const FS_SOLIDCOL = HEAD + `out vec4 o; void main(){ o = vec4(1.0); }`;

const FS_DOWN = HEAD + `
in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uPx; uniform float uKnee;
vec3 S(float x, float y){ return texture(uTex, vUv + uPx*vec2(x, y)).rgb; }
void main(){
  vec3 c = S(0.,0.)*0.125 + (S(-2.,2.) + S(2.,2.) + S(-2.,-2.) + S(2.,-2.))*0.03125 + (S(0.,2.) + S(-2.,0.) + S(2.,0.) + S(0.,-2.))*0.0625 + (S(-1.,1.) + S(1.,1.) + S(-1.,-1.) + S(1.,-1.))*0.125;
  c = fin(c);
  if (uKnee > 0.0){ float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c *= mix(0.04, 1.0, smoothstep(uKnee*0.4, uKnee*1.8, l)); c = min(c, vec3(14.0)); }
  o = vec4(c, 1.0);
}`;
const FS_UP = HEAD + `
in vec2 vUv; out vec4 o; uniform sampler2D uTex; uniform vec2 uPx; uniform float uAmt;
vec3 S(float x, float y){ return texture(uTex, vUv + uPx*vec2(x, y)).rgb; }
void main(){ o = vec4((S(0.,0.)*4.0 + (S(1.,0.) + S(-1.,0.) + S(0.,1.) + S(0.,-1.))*2.0 + S(1.,1.) + S(-1.,1.) + S(1.,-1.) + S(-1.,-1.))*uAmt/16.0, 1.0); }`;
const FS_FINAL = HEAD + `
in vec2 vUv; out vec4 o; uniform sampler2D uTex, uBloom; uniform float uTime, uExpo, uFade;
vec3 aces(vec3 x){ return clamp((x*(2.51*x + 0.03))/(x*(2.43*x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec2 c = vUv - 0.5; float r2 = dot(c, c)*2.0; vec2 ca = c*r2*0.0032;
  vec3 col = vec3(texture(uTex, vUv + ca).r, texture(uTex, vUv).g, texture(uTex, vUv - ca).b) + texture(uBloom, vUv).rgb*0.50;
  col *= uExpo*(1.0 - 0.42*r2*r2 - 0.12*r2);
  col = aces(col*1.12); float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = mix(vec3(l), col, 1.08); col += vec3(-0.004, 0.0, 0.009)*(1.0 - l)*(1.0 - l);
  col = pow(max(col, 0.0), vec3(1.0/2.2));
  col += (hash(gl_FragCoord.xy + fract(uTime)*517.0) - 0.5)*(0.020*(1.0 - 0.6*l) + 0.006);
  o = vec4(col*uFade, 1.0);
}`;

export const PROGRAMS = {
  sky: [VS_FULL, FS_SKY], land: [VS_LAND, FS_LAND], water: [VS_WATER, FS_WATER], solid: [VS_SOLID, FS_SOLID],
  ground: [VS_GROUND, FS_SPRITE], point: [VS_POINT, FS_SPRITE], flow: [VS_FLOW, FS_SPRITE], mote: [VS_MOTE, FS_SPRITE],
  rain: [VS_RAIN, FS_RAIN], glow: [VS_GLOW, FS_GLOW], stroke: [VS_FULL, FS_STROKE], fade: [VS_FULL, FS_SOLIDCOL],
  down: [VS_FULL, FS_DOWN], up: [VS_FULL, FS_UP], final: [VS_FULL, FS_FINAL],
};
