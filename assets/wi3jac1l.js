import{En as e,J as t,On as n,bt as r,in as i,q as a,zt as o}from"./lz85tjji.js";import{t as s}from"./fpabln2x.js";var c={x:.26,y:-.34},l=[[.72,.9,.28],[.97,.86,.24],[.96,.6,.23],[.97,.62,.78],[.84,.25,.66],[.55,.33,.85],[.14,.2,.52],[.35,.88,.7],[.98,.72,.56],[.95,.97,1]],u={Dot:0,Dash:1,Comet:2,Sparkle:3,Star:4,Ring:5,Ray:6},d=e=>Math.min(1,Math.max(0,e)),f=e=>{let t=d(e);return t*t*(3-2*t)},p=e=>{let t=d(e);return t*t*t},m=e=>{let t=d(e);return t<.5?4*t*t*t:1-(-2*t+2)**3/2},h=(e,t,n)=>e+(t-e)*n;function g(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var _=`
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  uniform float uOctaves;
  float fbm(vec2 p) {
    float a = 0.5;
    float s = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uOctaves) break;
      s += a * vnoise(p);
      p = p * 2.03 + 17.17;
      a *= 0.5;
    }
    return s;
  }
`,v=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,y=`
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uRes;
  uniform float uDpr;
  uniform float uTime;
  uniform vec2 uVanish;
  uniform float uRoll;
  uniform float uWarp;
  uniform float uHyper;
  uniform float uTravel;
  uniform float uTwist;
  uniform float uFlash;
  uniform float uHole;
  uniform vec2 uSway;
  uniform vec4 uShoot;     // start (aspect space), direction
  uniform float uShootT;   // 0..1 while a shooting star crosses, else < 0
  uniform float uQuality;  // 0 low, 2 high (1 was the retired middle tier)
  ${_}

  const vec3 SKY_DEEP = vec3(0.10, 0.26, 0.62);
  const vec3 SKY_MID = vec3(0.24, 0.52, 0.85);
  const vec3 SKY_LIGHT = vec3(0.52, 0.78, 0.96);
  const vec3 CYAN = vec3(0.30, 0.86, 0.98);
  const vec3 LILAC = vec3(0.62, 0.58, 1.0);
  const vec3 TEAL = vec3(0.24, 0.78, 0.86);
  const vec3 CORE = vec3(0.90, 0.98, 1.0);
  const vec3 RAY = vec3(0.93, 0.95, 1.0);
  const vec3 ULTRA = vec3(0.07, 0.13, 0.42);
  const vec3 FLASH = vec3(0.93, 0.98, 1.0);

  vec3 speckColor(float h) {
    if (h < 0.18) return vec3(0.72, 0.9, 0.28);
    if (h < 0.32) return vec3(0.97, 0.86, 0.24);
    if (h < 0.44) return vec3(0.97, 0.62, 0.78);
    if (h < 0.56) return vec3(0.84, 0.25, 0.66);
    if (h < 0.74) return vec3(0.14, 0.2, 0.52);
    if (h < 0.86) return vec3(0.96, 0.6, 0.23);
    return vec3(0.95, 0.97, 1.0);
  }

  void main() {
    vec2 px = gl_FragCoord.xy / uDpr;
    float aspect = uRes.x / uRes.y;
    vec2 ndc = vUv * 2.0 - 1.0;
    vec2 d = ndc - uVanish;
    d.x *= aspect;
    float cr = cos(uRoll);
    float sr = sin(uRoll);
    d = mat2(cr, -sr, sr, cr) * d;
    float r = length(d);
    float ang = atan(d.y, d.x);
    float lr = log(max(r, 0.002));
    float a2 = ang + uTwist * 38.0 * lr;
    vec2 ring = vec2(cos(a2), sin(a2));
    float breathe = 0.5 + 0.5 * sin(uTime * 0.8);
    // How much light the core throws on anything at this radius.
    float lit = 0.35 + 1.25 * exp(-r * 1.4);

    // Deep ground: a real value range, luminous at the burst, ultramarine
    // in the corners, so the eye reads distance before any detail.
    vec3 col = mix(SKY_LIGHT, SKY_MID, smoothstep(0.0, 0.8, r));
    col = mix(col, SKY_DEEP, smoothstep(0.55, 1.9, r));

    // Far layer: a faint lilac nebula that barely moves with the camera.
    vec2 farP = d * 1.05 - uSway * 0.02 + vec2(uTime * 0.006, -uTime * 0.004);
    if (uQuality > 0.5) {
      float far = fbm(farP + 31.7);
      col = mix(col, col * 0.82 + LILAC * 0.2, smoothstep(0.45, 0.8, far) * 0.55 * (1.0 - uHyper));
    }

    // Far stars: pinpoints behind everything, twinkling at their own pace.
    vec2 sp = px - uSway * 7.0;
    vec2 scell = floor(sp / 13.0);
    float sh = hash12(scell + 91.3);
    vec2 sOff = vec2(hash12(scell + 4.1), hash12(scell + 8.7)) - 0.5;
    float sd = length(fract(sp / 13.0) - 0.5 - sOff * 0.6) * 13.0;
    float twinkle = pow(0.5 + 0.5 * sin(uTime * (0.8 + sh * 2.6) + sh * 60.0), 3.0);
    float star = step(0.93, sh) * (1.0 - smoothstep(0.35, 1.1 + sh, sd)) * (0.35 + 0.65 * twinkle);
    col += vec3(0.85, 0.95, 1.0) * star * 0.75 * (1.0 - uHyper * 0.6);

    // Mid layer: the airbrushed cyan clouds, lit from the core.
    vec2 midP = mix(d, ring * (1.5 - lr * 0.6), uHyper * 0.7) * 1.35
      - uSway * 0.06 + vec2(uTime * 0.016, -uTime * 0.011);
    float neb = fbm(midP);
    float blobs = 0.0;
    if (uQuality > 0.5) blobs = smoothstep(0.58, 0.86, fbm(d * 2.4 + 5.3 - uSway * 0.08 + uTime * 0.01));
    col += CYAN * (smoothstep(0.48, 0.82, neb) * 0.22 + blobs * 0.14) * lit;

    // Near layer: wisps swept around the burst, moving most with the camera.
    if (uQuality > 1.5) {
      vec2 wispP = vec2(ang * 2.2 + uTime * 0.012, lr * 1.6 - uTime * 0.03) - uSway * 0.18;
      float wisp = fbm(wispP * vec2(1.0, 2.2) + 7.1);
      col += mix(TEAL, vec3(1.0), 0.35) * smoothstep(0.6, 0.9, wisp) * 0.16 * lit * (1.0 - uHyper * 0.5);
    }

    // Painted light rays: slowly turning, breathing, light flowing outward.
    float rayAng = a2 + uTime * 0.012;
    vec2 rring = vec2(cos(rayAng), sin(rayAng));
    float rayA = vnoise(rring * 13.0 + 3.7);
    float rayB = vnoise(rring * 29.0 + 11.2);
    float rays = pow(max(rayA, 0.0), 6.0) * 1.4 + pow(max(rayB, 0.0), 10.0) * 0.9;
    float rayLen = vnoise(vec2(rayAng * 5.0, lr * 1.3 - uTravel * 0.05));
    float flow = 0.8;
    if (uQuality > 0.5) flow = 0.62 + 0.38 * vnoise(vec2(rayAng * 18.0, lr * 3.0 - uTime * 0.45));
    rays *= smoothstep(0.02, 0.1, r) * (1.0 - smoothstep(0.9 + rayLen, 1.9 + rayLen, r)) * flow;
    rays *= 0.85 + 0.3 * breathe;
    col = mix(col, RAY, clamp(rays, 0.0, 1.0) * (0.36 + uWarp * 0.25));

    // Warp speed lines, radial, rushing outward.
    if (uWarp + uHyper > 0.01) {
      float lines = pow(vnoise(ring * 70.0 + 2.1), 7.0);
      float dash = smoothstep(0.35, 0.95, vnoise(vec2(a2 * 60.0, lr * 7.0 - uTravel * 0.45)));
      col += vec3(0.85, 0.95, 1.0) * lines * dash * smoothstep(0.08, 0.45, r)
        * (uWarp * 0.8 + uHyper * 1.8);
    }

    // Hyperspace: ultramarine edges and luminous swirl bands.
    float band = 0.5 + 0.5 * sin(a2 * 5.0 + lr * 9.0 - uTravel * 0.9);
    vec3 bandCol = mix(vec3(0.55, 0.45, 1.0), CYAN, 0.5 + 0.5 * sin(a2 * 2.0 + uTime));
    col = mix(col, ULTRA, smoothstep(0.35, 1.6, r) * uHyper * 0.72);
    col += bandCol * pow(band, 5.0) * uHyper * 0.55 * smoothstep(0.05, 0.6, r);

    // Core glow: the mural's bright cyan knot, breathing, flaring as we charge.
    // The wide bloom shrinks back as hyperspace takes over, leaving a hot,
    // tight core at the end of the tunnel.
    float coreFall = mix(5.5, 3.4, uWarp) + uHyper * 3.5;
    float coreAmp = (0.5 + 0.55 * uWarp) * (1.0 - uHyper * 0.35) * (0.92 + 0.12 * breathe);
    col += CORE * exp(-r * coreFall) * coreAmp;
    col += CORE * exp(-r * 11.0) * uHyper * 1.4;
    col += CYAN * exp(-r * 2.2) * 0.14 * (1.0 + uWarp) * (1.0 - uHyper * 0.6);

    // An occasional shooting star, flying out from the burst.
    if (uShootT >= 0.0) {
      vec2 q = ndc * vec2(aspect, 1.0);
      float len = 0.9;
      vec2 head = uShoot.xy + uShoot.zw * uShootT * len * 1.6;
      vec2 tail = head - uShoot.zw * 0.42;
      vec2 pa = q - tail;
      vec2 ba = head - tail;
      float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
      float dist = length(pa - ba * h);
      float life = sin(3.14159 * clamp(uShootT, 0.0, 1.0));
      float trail = exp(-dist * mix(420.0, 140.0, h)) * h * h;
      float glow = exp(-length(q - head) * 60.0);
      col += vec3(0.92, 0.98, 1.0) * (trail * 0.95 + glow * 0.8) * life;
    }

    // The wall itself: stucco grain in relief and tiny paint specks. Lighter
    // than a real wall, so it reads as paint texture rather than a surface.
    float g0 = fbm(px * 0.42);
    float g1 = g0 - 0.02;
    if (uQuality > 0.5) g1 = fbm((px + vec2(1.4, 1.4)) * 0.42);
    float wall = (1.0 - uHyper * 0.7) * 0.62;
    col *= 0.94 + 0.12 * g0 * wall + 0.05 * (1.0 - wall);
    col += (g0 - g1) * 0.2 * wall;
    vec2 cell = floor(px / 6.0);
    float hc = hash12(cell);
    vec2 inCell = fract(px / 6.0) - 0.5;
    float speck = step(0.96, hc) * (1.0 - smoothstep(0.12, 0.3, length(inCell)));
    col = mix(col, speckColor(hash12(cell + 7.3)), speck * 0.75 * wall);
    float pit = step(0.975, hash12(floor(px / 2.0) + 3.1));
    col *= 1.0 - pit * 0.18 * wall;

    // Vignette: the corners fall away into deep space.
    col *= 1.0 - 0.3 * smoothstep(0.7, 2.0, length(ndc * vec2(aspect, 1.0)));

    // The flash is the opaque cover; the stucco still shows through it.
    vec3 flash = mix(vec3(0.74, 0.9, 1.0), FLASH, exp(-r * 1.3));
    flash = mix(flash, vec3(1.0), exp(-r * 3.5) * 0.7);
    flash = mix(flash, vec3(0.62, 0.84, 0.99), clamp(rays, 0.0, 1.0) * 0.22);
    flash = flash * (0.965 + 0.05 * g0) + (g0 - g1) * 0.07;
    col = mix(col, flash, uFlash);

    // Portal: a hole opens from the core, rimmed in cyan light.
    float alpha = 1.0;
    if (uHole > 0.0) {
      float edge = r - uHole;
      alpha = smoothstep(-0.02, 0.05, edge);
      col += CYAN * exp(-max(edge, 0.0) * 18.0) * 0.9 * step(0.0, edge);
      col = mix(vec3(1.0), col, smoothstep(0.0, 0.12, edge));
    }
    gl_FragColor = vec4(col * alpha, alpha);
  }
`,b=`
  attribute vec4 aBase;   // angle, radius, z (0..1), size
  attribute vec4 aLook;   // shape, stretch, intrinsic tail, head extent
  attribute vec3 aColor;
  attribute float aSeed;
  uniform float uTravel;
  uniform float uSpeed;
  uniform float uTwist;
  uniform float uDepth;
  uniform float uAspect;
  uniform float uMaxSize;
  uniform float uTailT;
  uniform float uFade;
  uniform float uTime;
  varying vec2 vP;
  varying float vL;
  varying float vShape;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;
  varying float vRot;
  varying float vDepth;
  varying float vBlur;
  varying float vTwinkle;

  void main() {
    float z = -uDepth + mod(aBase.z * uDepth + uTravel, uDepth);
    float wob = sin(uTime * 0.35 + aSeed * 40.0) * 0.015;
    float ang = aBase.x + uTwist * z + wob;
    vec3 head = vec3(cos(ang) * aBase.y, sin(ang) * aBase.y, z);
    float tailLen = (aLook.z + uSpeed * uTailT) * aLook.y;
    float zt = z - tailLen;
    float angT = aBase.x + uTwist * zt + wob;
    vec3 tail = vec3(cos(angT) * aBase.y, sin(angT) * aBase.y, zt);

    vec4 hc = projectionMatrix * modelViewMatrix * vec4(head, 1.0);
    vec4 tc = projectionMatrix * modelViewMatrix * vec4(tail, 1.0);
    float hw = max(hc.w, 0.05);
    vec2 hs = hc.xy / hw;
    vec2 ts = tc.xy / max(tc.w, 0.05);
    hs.x *= uAspect;
    ts.x *= uAspect;
    vec2 dir = hs - ts;
    float len = length(dir);
    vec2 along = len > 1e-5 ? dir / len : vec2(0.0, 1.0);
    vec2 perp = vec2(-along.y, along.x);

    // Stars and sparkles twinkle: size and brightness breathe together.
    float tw = step(2.5, aLook.x) * step(aLook.x, 4.5);
    vTwinkle = 1.0 + tw * 0.4 * sin(uTime * (1.6 + aSeed * 3.0) + aSeed * 50.0);
    // Out-of-focus marks close to the lens grow a little as they soften.
    vBlur = smoothstep(-9.0, -2.4, z);
    float sizeN = min(aBase.w * (1.0 + vBlur * 0.6) * mix(1.0, vTwinkle, 0.6)
      * projectionMatrix[1][1] / hw, uMaxSize);
    float L = len / sizeN;
    float hx = aLook.w;
    float x0 = -(L + 1.0);
    float lx = mix(x0, hx, position.x * 0.5 + 0.5);
    float ly = position.y * max(hx, 1.2);
    vec2 p = hs + along * lx * sizeN + perp * ly * sizeN;
    p.x /= uAspect;
    gl_Position = vec4(p, 0.0, 1.0);

    vP = vec2(lx, ly);
    vL = L;
    vShape = aLook.x;
    vColor = aColor;
    vSeed = aSeed;
    vRot = aSeed * 6.2831 + uTime * (aSeed - 0.5) * 0.6;
    float far = smoothstep(-uDepth, -uDepth * 0.78, z);
    float nearF = 1.0 - smoothstep(-3.2, -1.1, z);
    vDepth = clamp(-z / uDepth, 0.0, 1.0);
    vAlpha = far * nearF * uFade;
  }
`,x=`
  precision highp float;
  varying vec2 vP;
  varying float vL;
  varying float vShape;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSeed;
  varying float vRot;
  varying float vDepth;
  varying float vBlur;
  varying float vTwinkle;
  uniform float uWarp;
  uniform float uQuality;
  ${_}

  float sdCapsule(vec2 p, vec2 a, vec2 b, float r) {
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - r;
  }
  float sdStar5(vec2 p, float r, float rf) {
    const vec2 k1 = vec2(0.809016994375, -0.587785252292);
    const vec2 k2 = vec2(-k1.x, k1.y);
    p.x = abs(p.x);
    p -= 2.0 * max(dot(k1, p), 0.0) * k1;
    p -= 2.0 * max(dot(k2, p), 0.0) * k2;
    p.x = abs(p.x);
    p.y -= r;
    vec2 ba = rf * vec2(-k1.y, k1.x) - vec2(0.0, 1.0);
    float h = clamp(dot(p, ba) / dot(ba, ba), 0.0, r);
    return length(p - ba * h) * sign(p.y * ba.x - p.x * ba.y);
  }
  vec2 rot(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }

  void main() {
    vec2 p = vP;
    float shape = vShape;
    float isRay = step(5.5, shape);

    // Motion streak behind the head.
    float t = clamp(-p.x / max(vL, 1e-3), 0.0, 1.0);
    float tailR = mix(0.55, 0.07, t) * mix(1.0, 0.55, isRay);
    float tailD = p.x > 0.0 ? 1e3 : abs(p.y) - tailR;
    if (p.x < -vL) tailD = length(p - vec2(-vL, 0.0)) - 0.07;
    float tailA = (1.0 - smoothstep(-0.06, 0.1, tailD)) * (1.0 - t * t) * step(0.04, vL);

    float d;
    if (shape < 0.5) {
      d = length(p) - 0.85;
    } else if (shape < 1.5) {
      d = sdCapsule(p, vec2(-1.5, 0.0), vec2(1.3, 0.0), 0.42);
    } else if (shape < 2.5) {
      float h = clamp((p.x + 2.3) / 2.3, 0.0, 1.0);
      d = sdCapsule(p, vec2(-2.3, 0.0), vec2(0.0, 0.0), mix(0.1, 0.72, h * h));
    } else if (shape < 3.5) {
      vec2 q = abs(rot(p, vRot * 0.2));
      d = pow(q.x, 0.55) + pow(q.y, 0.55) - 1.05;
    } else if (shape < 4.5) {
      d = sdStar5(rot(p, vRot), 1.15, 0.42);
    } else if (shape < 5.5) {
      d = abs(length(p) - 0.8) - 0.17;
    } else {
      d = length(p) - 0.3;
    }
    // Hand-painted edge.
    if (uQuality > 0.5) d += (vnoise(p * 2.3 + vSeed * 91.0) - 0.5) * 0.2;
    // Depth of field: near marks go soft, far ones stay crisp.
    float blur = vBlur * (1.0 - uWarp);
    float aa = fwidth(d) + 0.02 + blur * 0.55;
    float headA = (1.0 - smoothstep(-aa, aa, d)) * (1.0 - blur * 0.35);

    vec3 lightCol = mix(vColor, vec3(0.93, 0.97, 1.0), 0.6 + uWarp * 0.3);
    vec3 col = mix(lightCol, vColor, headA);
    if (uQuality > 0.5) col *= 0.93 + 0.12 * vnoise(p * 4.0 + vSeed * 17.0);
    col *= mix(1.0, vTwinkle, 0.5);
    // Aerial perspective: distance washes paint toward the sky's haze.
    float haze = smoothstep(0.3, 1.0, vDepth) * (1.0 - uWarp * 0.7);
    col = mix(col, vec3(0.74, 0.88, 1.0), haze * 0.55);
    float a = max(headA * (1.0 - isRay * 0.35), tailA * mix(0.85, 0.62, isRay));
    a *= vAlpha * mix(1.0, 0.72, haze);
    if (a < 0.004) discard;
    gl_FragColor = vec4(col, a);
  }
`,S=`
  attribute vec4 aPos;    // x, y, z near the lens, world size
  attribute vec4 aTint;   // rgb, alpha
  attribute vec2 aSoft;   // softness (0 dust mote .. 1 bokeh disc), seed
  uniform float uTime;
  uniform float uWarp;
  varying vec2 vUv;
  varying vec4 vCol;
  varying float vSoft;

  void main() {
    float s = aSoft.y;
    vec3 p = aPos.xyz + vec3(
      sin(uTime * (0.11 + s * 0.2) + s * 40.0) * 0.16,
      cos(uTime * (0.09 + s * 0.17) + s * 23.0) * 0.12 + uTime * 0.012 * (1.0 - aSoft.x),
      0.0);
    p.y = mod(p.y + 6.0, 12.0) - 6.0;
    // The charge blows the foreground outward, clearing the lens for the warp.
    p.xy *= 1.0 + uWarp * uWarp * 2.6;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    mv.xy += position.xy * aPos.w;
    gl_Position = projectionMatrix * mv;
    vUv = position.xy;
    vSoft = aSoft.x;
    float tw = mix(0.45 + 0.55 * sin(uTime * (1.2 + s * 2.2) + s * 70.0), 1.0, aSoft.x);
    vCol = vec4(aTint.rgb, aTint.a * tw * (1.0 - smoothstep(0.35, 0.85, uWarp)));
  }
`,C=`
  precision highp float;
  varying vec2 vUv;
  varying vec4 vCol;
  varying float vSoft;
  void main() {
    float r = length(vUv);
    float disc = 1.0 - smoothstep(mix(0.2, 0.7, vSoft), 1.0, r);
    float rim = smoothstep(0.62, 0.9, r) * (1.0 - smoothstep(0.9, 1.0, r)) * vSoft * 0.7;
    float glow = (1.0 - vSoft) * exp(-r * r * 5.0);
    float a = (disc * mix(1.0, 0.5, vSoft) + rim + glow * 0.6) * vCol.a;
    if (a < 0.003) discard;
    gl_FragColor = vec4(vCol.rgb * a, a);
  }
`;function w(e){let t=document.createElement(`canvas`);t.width=e,t.height=e;let n=t.getContext(`2d`);return n.lineCap=`round`,n.lineJoin=`round`,[t,n]}function T(e,t,n,r=.2){e.save(),e.fillStyle=`rgba(236,248,255,${r})`,e.fill(t),e.shadowColor=`rgba(210,240,255,0.9)`,e.shadowBlur=n*.035,e.strokeStyle=`rgba(255,255,255,0.96)`,e.lineWidth=n*.018,e.stroke(t),e.restore()}function E(e){let[t,n]=w(e),r=e,i=(e,t)=>[e*r,t*r],a=new Path2D;a.moveTo(...i(.3,.27)),a.lineTo(...i(.27,.1)),a.quadraticCurveTo(...i(.36,.14),...i(.4,.2)),a.quadraticCurveTo(...i(.46,.18),...i(.52,.2)),a.lineTo(...i(.6,.07)),a.quadraticCurveTo(...i(.64,.2),...i(.63,.3)),a.bezierCurveTo(...i(.7,.42),...i(.7,.5),...i(.66,.6)),a.bezierCurveTo(...i(.7,.68),...i(.72,.76),...i(.68,.82)),a.bezierCurveTo(...i(.8,.84),...i(.9,.78),...i(.9,.68)),a.bezierCurveTo(...i(.9,.62),...i(.84,.6),...i(.82,.65)),a.bezierCurveTo(...i(.86,.66),...i(.86,.74),...i(.8,.76)),a.bezierCurveTo(...i(.74,.78),...i(.7,.86),...i(.6,.88)),a.quadraticCurveTo(...i(.56,.95),...i(.5,.92)),a.quadraticCurveTo(...i(.47,.86),...i(.52,.82)),a.bezierCurveTo(...i(.44,.8),...i(.4,.76),...i(.36,.72)),a.quadraticCurveTo(...i(.26,.78),...i(.2,.74)),a.quadraticCurveTo(...i(.2,.68),...i(.3,.64)),a.bezierCurveTo(...i(.27,.56),...i(.25,.46),...i(.26,.4)),a.bezierCurveTo(...i(.22,.36),...i(.24,.3),...i(.3,.27)),a.closePath();let o=n.createRadialGradient(.45*r,.4*r,0,.45*r,.4*r,.4*r);return o.addColorStop(0,`rgba(255,255,255,0.28)`),o.addColorStop(1,`rgba(255,255,255,0.06)`),n.fillStyle=o,n.fill(a),T(n,a,r,.08),n.save(),n.strokeStyle=`rgba(255,255,255,0.72)`,n.lineWidth=r*.01,n.beginPath(),n.moveTo(...i(.34,.5)),n.quadraticCurveTo(...i(.37,.62),...i(.46,.68)),n.moveTo(...i(.56,.44)),n.quadraticCurveTo(...i(.6,.52),...i(.58,.6)),n.stroke(),n.strokeStyle=`rgba(120,170,230,0.9)`,n.lineWidth=r*.012,n.beginPath(),n.arc(.38*r,.3*r,r*.022,.15*Math.PI,.85*Math.PI),n.moveTo(.54*r+r*.022*Math.cos(.15*Math.PI),.3*r+r*.022*Math.sin(.15*Math.PI)),n.arc(.54*r,.3*r,r*.022,.15*Math.PI,.85*Math.PI),n.stroke(),n.fillStyle=`rgba(247,160,190,0.85)`,n.beginPath(),n.ellipse(.46*r,.345*r,r*.012,r*.008,0,0,Math.PI*2),n.fill(),n.restore(),t}function D(e){let[t,n]=w(e),r=e;n.save(),n.strokeStyle=`rgba(255,255,255,0.85)`,n.shadowColor=`rgba(210,240,255,0.9)`,n.shadowBlur=r*.02,n.lineWidth=r*.013,[.34,.44,.55,.65].forEach((e,t)=>{n.beginPath(),n.moveTo(e*r,.62*r);let i=(t%2?1:-1)*.05;n.bezierCurveTo((e+i)*r,.72*r,(e-i)*r,.8*r,(e+i*.6)*r,(.9-t*.02)*r),n.stroke()}),n.restore();let i=new Path2D;i.moveTo(.16*r,.6*r),i.bezierCurveTo(.1*r,.3*r,.3*r,.1*r,.52*r,.12*r),i.bezierCurveTo(.76*r,.13*r,.9*r,.34*r,.84*r,.6*r),i.bezierCurveTo(.74*r,.68*r,.62*r,.6*r,.5*r,.66*r),i.bezierCurveTo(.38*r,.7*r,.26*r,.62*r,.16*r,.6*r),i.closePath(),T(n,i,r,.22),n.save(),n.clip(i);let a=n.createRadialGradient(.33*r,.3*r,r*.01,.33*r,.3*r,r*.12);return a.addColorStop(0,`rgba(250,140,50,0.95)`),a.addColorStop(.55,`rgba(250,205,60,0.95)`),a.addColorStop(1,`rgba(250,215,80,0)`),n.fillStyle=a,n.beginPath(),n.ellipse(.33*r,.31*r,r*.12,r*.09,-.3,0,Math.PI*2),n.fill(),n.strokeStyle=`rgba(255,255,255,0.8)`,n.lineWidth=r*.011,n.beginPath(),n.arc(.6*r,.34*r,r*.13,-.9*Math.PI,-.35*Math.PI),n.stroke(),n.beginPath(),n.moveTo(.3*r,.52*r),n.quadraticCurveTo(.5*r,.46*r,.7*r,.52*r),n.stroke(),n.restore(),t}function O(e){let[t,n]=w(e),r=e,i=new Path2D;return i.arc(.5*r,.5*r,.32*r,0,Math.PI*2),T(n,i,r*1.6,.16),n.fillStyle=`rgba(24,40,110,0.9)`,n.beginPath(),n.ellipse(.43*r,.56*r,.07*r,.09*r,.2,0,Math.PI*2),n.fill(),n.fillStyle=`rgba(255,255,255,0.95)`,n.beginPath(),n.arc(.62*r,.36*r,.05*r,0,Math.PI*2),n.fill(),t}var k=[{kind:`star`,fill:`#f59a3a`},{kind:`sparkle`,fill:`#fffaf0`},{kind:`planet`,fill:`#8a55d8`,ring:`#b8e34a`},{kind:`bubble`},{kind:`star`,fill:`#f6dc3c`},{kind:`moon`,fill:`#f8e27a`},{kind:`comet`,fill:`#d13fa8`},{kind:`sparkle`,fill:`#f79ac4`},{kind:`planet`,fill:`#49c9ee`,ring:`#f7b38a`},{kind:`blossom`,fill:`#f79ac4`,heart:`#f6dc3c`},{kind:`star`,fill:`#b8e34a`},{kind:`heart`,fill:`#f2689e`},{kind:`comet`,fill:`#58e0b0`},{kind:`sparkle`,fill:`#f6dc3c`},{kind:`blossom`,fill:`#b9a2ff`,heart:`#fffaf0`},{kind:`planet`,fill:`#f59a3a`,ring:`#fffaf0`}];function A(e,t,n,r,i,a){let o=new Path2D;for(let s=0;s<i*2;s+=1){let c=s%2?n*r:n,l=a+s*Math.PI/i-Math.PI/2,u=e+Math.cos(l)*c,d=t+Math.sin(l)*c;s===0?o.moveTo(u,d):o.lineTo(u,d)}return o.closePath(),o}function j(e,t,n,r,i,a=!0){a===`under`&&M(e,t,r,2),e.save(),e.fillStyle=n,e.fill(t),e.clip(t),e.globalCompositeOperation=`source-atop`;for(let t=0;t<320;t+=1)e.fillStyle=i()<.55?`rgba(255,255,255,0.07)`:`rgba(20,30,90,0.035)`,e.beginPath(),e.arc(i()*r,i()*r,r*(.003+i()*.009),0,Math.PI*2),e.fill();e.restore(),a===!0&&M(e,t,r,1)}function M(e,t,n,r){e.save(),e.shadowColor=`rgba(210,240,255,0.95)`,e.shadowBlur=n*.05,e.strokeStyle=`rgba(255,255,255,0.92)`,e.lineWidth=n*.022*r,e.lineJoin=`round`,e.stroke(t),e.restore()}function N(e,t,n,r){let i=n/2,a=n*.4;switch(e.lineCap=`round`,e.lineJoin=`round`,t.kind){case`star`:j(e,A(i,i*1.04,a,.46,t.points??5,(r()-.5)*.4),t.fill,n,r);break;case`sparkle`:{let o=new Path2D,s=a*.16;o.moveTo(i,i-a),o.quadraticCurveTo(i+s,i-s,i+a*.82,i),o.quadraticCurveTo(i+s,i+s,i,i+a),o.quadraticCurveTo(i-s,i+s,i-a*.82,i),o.quadraticCurveTo(i-s,i-s,i,i-a),o.closePath(),j(e,o,t.fill,n,r);break}case`planet`:{let o=-.38,s=new Path2D;s.ellipse(i,i,a*.98,a*.3,o,Math.PI,Math.PI*2),e.save(),e.strokeStyle=t.ring,e.lineWidth=n*.05,e.stroke(s),e.restore();let c=new Path2D;c.arc(i,i,a*.6,0,Math.PI*2),j(e,c,t.fill,n,r);let l=e.createRadialGradient(i-a*.22,i-a*.25,0,i-a*.22,i-a*.25,a*.3);l.addColorStop(0,`rgba(255,255,255,0.6)`),l.addColorStop(1,`rgba(255,255,255,0)`),e.save(),e.clip(c),e.fillStyle=l,e.fillRect(0,0,n,n),e.restore();let u=new Path2D;u.ellipse(i,i,a*.98,a*.3,o,0,Math.PI),e.save(),e.shadowColor=`rgba(210,240,255,0.9)`,e.shadowBlur=n*.03,e.strokeStyle=t.ring,e.lineWidth=n*.05,e.stroke(u),e.restore();break}case`moon`:{let o=new Path2D;o.arc(i,i,a*.78,.35*Math.PI,1.65*Math.PI,!1),o.arc(i+a*.34,i-a*.1,a*.62,1.55*Math.PI,.45*Math.PI,!0),o.closePath(),j(e,o,t.fill,n,r);break}case`bubble`:{let t=new Path2D;t.arc(i,i,a*.72,0,Math.PI*2),j(e,t,`rgba(236,248,255,0.2)`,n,r),e.save(),e.strokeStyle=`rgba(255,255,255,0.85)`,e.lineWidth=n*.02,e.beginPath(),e.arc(i,i,a*.52,-.95*Math.PI,-.6*Math.PI),e.stroke(),e.fillStyle=`rgba(255,255,255,0.95)`,e.beginPath(),e.arc(i+a*.3,i-a*.34,n*.03,0,Math.PI*2),e.fill(),e.restore();break}case`comet`:{let o=new Path2D;o.moveTo(i-a,i-a*.9),o.quadraticCurveTo(i+a*.05,i-a*.15,i+a*.62,i+a*.1),o.arc(i+a*.38,i+a*.38,a*.38,-.25*Math.PI,.75*Math.PI),o.quadraticCurveTo(i-a*.15,i+a*.05,i-a,i-a*.9),o.closePath();let s=e.createLinearGradient(i-a,i-a,i+a*.6,i+a*.6);s.addColorStop(0,`rgba(255,255,255,0)`),s.addColorStop(.55,t.fill),s.addColorStop(1,t.fill),j(e,o,s,n,r,!1);break}case`blossom`:{let o=new Path2D;for(let e=0;e<5;e+=1){let t=e*Math.PI*2/5-Math.PI/2;o.moveTo(i+Math.cos(t)*a*.5+a*.34,i+Math.sin(t)*a*.5),o.arc(i+Math.cos(t)*a*.5,i+Math.sin(t)*a*.5,a*.34,0,Math.PI*2)}j(e,o,t.fill,n,r,`under`);let s=new Path2D;s.arc(i,i,a*.22,0,Math.PI*2),j(e,s,t.heart,n,r,!1);break}case`heart`:{let o=new Path2D;o.moveTo(i,i+a*.72),o.bezierCurveTo(i-a*1.05,i+a*.05,i-a*.62,i-a*.82,i,i-a*.36),o.bezierCurveTo(i+a*.62,i-a*.82,i+a*1.05,i+a*.05,i,i+a*.72),o.closePath(),j(e,o,t.fill,n,r);break}}}function P(t,a){let s={uRes:{value:new e(1,1)},uDpr:{value:a},uTime:{value:0},uVanish:{value:new e(c.x,c.y)},uRoll:{value:0},uWarp:{value:0},uHyper:{value:0},uTravel:{value:0},uTwist:{value:0},uFlash:{value:0},uHole:{value:0},uSway:{value:new e(0,0)},uShoot:{value:new n(0,0,0,1)},uShootT:{value:-1},uQuality:{value:2},uOctaves:{value:4}},l=t(new o(2,2)),u=t(new i({vertexShader:v,fragmentShader:y,uniforms:s,depthTest:!1,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:205})),d=new r(l,u);return d.frustumCulled=!1,d.renderOrder=0,{mesh:d,uniforms:s}}function F(e,n,o,s){let c=e(new t);c.index=n.index,c.setAttribute(`position`,n.getAttribute(`position`));let d=new Float32Array(s*4),f=new Float32Array(s*4),p=new Float32Array(s*3),m=new Float32Array(s),g=[[u.Dot,.36,.45,[0,0],1,[.045,.12]],[u.Dash,.16,.7,[.25,.6],1.6,[.04,.075]],[u.Comet,.12,.85,[.3,.8],1,[.05,.1]],[u.Sparkle,.07,.2,[0,0],1.3,[.08,.16]],[u.Star,.03,.15,[0,0],1.3,[.11,.2]],[u.Ring,.08,.1,[0,0],1.1,[.06,.12]],[u.Ray,.18,1,[2.5,11],.4,[.035,.07]]],_=g.reduce((e,t)=>e+t[1],0);for(let e=0;e<s;e+=1){let t=o()*_,n=g[0];for(let e of g)if(t-=e[1],t<=0){n=e;break}let[r,,i,a,s,c]=n,v=.25+7.4*Math.sqrt(o());d.set([o()*Math.PI*2,v,o(),h(c[0],c[1],o())],e*4),f.set([r,i,h(a[0],a[1],o()),s],e*4);let y=l[Math.floor(o()*l.length)];r===u.Ray||r===u.Ring?y=[.95,.96,1]:r===u.Sparkle&&o()<.5&&(y=[1,.97,.9]),p.set(y,e*3),m[e]=o()}c.setAttribute(`aBase`,new a(d,4)),c.setAttribute(`aLook`,new a(f,4)),c.setAttribute(`aColor`,new a(p,3)),c.setAttribute(`aSeed`,new a(m,1)),c.instanceCount=s;let v={uTravel:{value:0},uSpeed:{value:0},uTwist:{value:0},uDepth:{value:64},uAspect:{value:1},uMaxSize:{value:.08},uTailT:{value:.085},uFade:{value:1},uTime:{value:0},uWarp:{value:0},uQuality:{value:2}},y=e(new i({vertexShader:b,fragmentShader:x,uniforms:v,transparent:!0,depthTest:!1,depthWrite:!1})),S=new r(c,y);return S.frustumCulled=!1,S.renderOrder=1,{mesh:S,geometry:c,capacity:s,uniforms:v}}function I(e,n,o,s,c=26){let l=c+s,u=e(new t);u.index=n.index,u.setAttribute(`position`,n.getAttribute(`position`));let d=new Float32Array(l*4),f=new Float32Array(l*4),p=new Float32Array(l*2),m=[[.78,.95,1],[.78,.95,1],[.9,.97,1],[.55,.9,1],[1,.72,.86],[.82,1,.55],[1,.92,.55],[.78,.72,1]],h=Math.max(.45,window.innerWidth/Math.max(1,window.innerHeight));for(let e=0;e<l;e+=1){let t=e<c,n=t?-(2.4+o()*4):-(1.6+o()*8),r=Math.abs(n)*.53,i=r*h,a=t?m[Math.floor(o()*m.length)]:o()<.3?[1,.95,.8]:[.9,.98,1];d.set([(o()*2-1)*i*1.15,(o()*2-1)*r*1.1,n,t?.22+o()*.5:.01+o()*.018],e*4),f.set([...a,t?.14+o()*.2:.55+o()*.45],e*4),p.set([+!!t,o()],e*2)}u.setAttribute(`aPos`,new a(d,4)),u.setAttribute(`aTint`,new a(f,4)),u.setAttribute(`aSoft`,new a(p,2)),u.instanceCount=l;let g={uTime:{value:0},uWarp:{value:0}},_=e(new i({vertexShader:S,fragmentShader:C,uniforms:g,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:203,blendSrcAlpha:200,blendDstAlpha:201})),v=new r(u,_);return v.frustumCulled=!1,v.renderOrder=5,{mesh:v,geometry:u,discs:c,motes:s,uniforms:g}}function L(e,t=4){let n=document.createElement(`canvas`);n.width=t*e,n.height=t*e;let r=n.getContext(`2d`),i=document.createElement(`canvas`);i.width=e,i.height=e;let a=i.getContext(`2d`);return k.forEach((n,o)=>{a.clearRect(0,0,e,e),N(a,n,e,g(12648430+o*97)),r.drawImage(i,o%t*e,(t-1-Math.floor(o/t))*e)}),n}var R=[`low`,`high`];function z(e,t){switch(e){case`high`:return{dpr:t?2:1.75,confetti:1,motes:1,octaves:4,quality:2};default:return{dpr:1,confetti:.5,motes:.35,octaves:2,quality:0}}}function B(){return Math.min(window.innerWidth,window.innerHeight)<700||/iPhone|iPad|Android/i.test(navigator.userAgent)}var V=`stardrift-tier`;function H(e){try{sessionStorage.setItem(V,e)}catch{}}function U(e){if(!e||!/Android/i.test(navigator.userAgent))return!1;let t=``;try{let n=e.getExtension(`WEBGL_debug_renderer_info`);t=String(e.getParameter(n?n.UNMASKED_RENDERER_WEBGL:e.RENDERER)??``)}catch{return!0}return!/Adreno \(TM\) (7[3-9]\d|8\d\d)|Adreno (7[3-9]\d|8\d\d)|Immortalis|Mali-G7[1-9]\d|Mali-G6[2-9]\d|Xclipse/i.test(t)}function W(e){return!U(e)&&!(/iPhone|iPod/i.test(navigator.userAgent)&&(window.devicePixelRatio||1)<=2)}function G(e){return e===`high`?`high`:e===`low`||e===`medium`?`low`:null}function K(e,t=null){let n=G(new URLSearchParams(window.location.search).get(`quality`));if(n)return n;try{let e=G(sessionStorage.getItem(V));if(e)return e}catch{}return U(t)||e&&!W(t)?`low`:`high`}var q=class{constructor(e,t,n=!0){s(this,`onChange`,void 0),s(this,`tier`,void 0),s(this,`changes`,[]),s(this,`locked`,void 0),s(this,`window`,[]),s(this,`settle`,10),s(this,`upgraded`,!1),s(this,`allCalm`,!0),s(this,`ceiling`,`high`),this.onChange=t,this.tier=e,this.locked=new URLSearchParams(window.location.search).has(`quality`),this.upgraded=!n}sample(e,t,n){if(this.locked)return;if(this.settle>0){--this.settle;return}this.window.push(e),n||(this.allCalm=!1);let r=R.indexOf(this.tier);if(r>0&&this.window.length>=24){let e=this.window.slice(-24).sort((e,t)=>e-t)[12];if(e>20.5){let n=r-1;this.ceiling=R[n],this.move(R[n],t,e);return}}if(this.window.length<60)return;let i=this.window.slice().sort((e,t)=>e-t),a=i[30],o=i[54],s=this.allCalm;this.window=[],this.allCalm=!0,s&&!this.upgraded&&a<17.6&&o<19&&r<R.indexOf(this.ceiling)&&(this.upgraded=!0,this.move(R[r+1],t,a))}move(e,t,n){this.changes.push({at:Math.round(t),from:this.tier,to:e,medianMs:Math.round(n*10)/10}),this.tier=e,this.settle=10,this.window=[],this.allCalm=!0,H(e),this.onChange(e)}},J=class{constructor(){s(this,`stages`,new Map)}add(e,t){let n=this.stages.get(e);n||(n=[],this.stages.set(e,n)),n.length<4e3&&n.push(t)}summary(){let e={};for(let[t,n]of this.stages){if(n.length<2)continue;let r=n.slice().sort((e,t)=>e-t),i=n.reduce((e,t)=>e+t,0);e[t]={frames:n.length,fps:Math.round(n.length/i*1e4)/10,p50:Math.round(r[Math.floor(r.length/2)]*10)/10,p95:Math.round(r[Math.floor(r.length*.95)]*10)/10,long:n.filter(e=>e>34).length}}return e}};export{z as S,h as _,W as a,H as b,F as c,E as d,D as f,B as g,K as h,J as i,P as l,m,q as n,L as o,p,c as r,I as s,k as t,O as u,g as v,f as x,N as y};