import{a as e,i as t,n,r,t as i}from"./mount-CbmYV5Pz.js";var a=e(),o=`.:;,'".:.;,':.-_-=~^/\\|_-/\\|=~:.<>()[]{}<>()[]/\\*+#@$%&!*+#^&|=~`.split(``),s=[`.`,`:`,`*`,`+`,`-`,`=`,`/`,`\\`,`|`,`~`,`^`,`<`,`>`,`(`,`)`,`[`,`]`,`{`,`}`];function c(e,t,n){e.clearRect(0,0,32,32),e.font=n,e.fillStyle=`#ffffff`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,16,16);let r=e.getImageData(0,0,32,32).data,i=0;for(let e=3;e<r.length;e+=4)r[e]>20&&(i+=1);return i>3}function l(e=`"IBM Plex Mono", ui-monospace, monospace`){if(typeof document>`u`)return o.slice(0,64);let t=document.createElement(`canvas`);t.width=32,t.height=32;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=`500 20px ${e}`;return o.slice(0,64).map((e,t)=>n&&c(n,e,r)?e:s[t%s.length])}function u(e=`"IBM Plex Mono", ui-monospace, monospace`){let t=1024,n=document.createElement(`canvas`);n.width=t,n.height=t;let r=n.getContext(`2d`);if(!r)return{canvas:n,glyphs:o.slice(0,64)};let i=l(e);r.clearRect(0,0,t,t),r.fillStyle=`#ffffff`,r.textAlign=`center`,r.textBaseline=`middle`;for(let t=0;t<64;t+=1){let n=t%8,a=Math.floor(t/8),o=n*128+64,s=a*128+66.56,c=i[t];r.font=`${t>=48?500:400} ${c===`.`||c===`,`||c===`'`?88:74}px ${e}`,r.save(),r.shadowColor=`rgba(255, 255, 255, 0.35)`,r.shadowBlur=4,r.fillText(c,o,s),r.restore(),r.fillText(c,o,s)}return{canvas:n,glyphs:i}}function d(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function f(e){let t=Math.max(1e-6,e()),n=e();return Math.sqrt(-2*Math.log(t))*Math.cos(2*Math.PI*n)}function p(e=10200,t=20261130){let n=d(t),r=new Float32Array(e*4),i=new Float32Array(e*4),a=Math.floor(e*.22),o=e-a,s=Math.floor(o*.28),c=Math.floor(o*.52),l=o-s-c,u=0,p=(e,t,n,a,o,s,c,l)=>{let d=u*4;r[d]=e,r[d+1]=t,r[d+2]=n,r[d+3]=a,i[d]=o,i[d+1]=s,i[d+2]=c,i[d+3]=l,u+=1};for(let e=0;e<s;e+=1){let t=2.62+n()**1.25*1.1,r=e/s*Math.PI*2+(n()-.5)*.06,i=.44/(t/2.85)**1.4*(.95+n()*.1),a=f(n)*.022,o=n();p(t,r,i,a,o<.42?48+Math.floor(n()*16):o<.8?16+Math.floor(n()*16):Math.floor(n()*16),.095+n()*.044,.78+n()*.22,0)}for(let e=0;e<c;e+=1){let t=3.86,r=0;for(let i=0;i<5;i+=1){t=3.86+n()**1.08*2.02,r=e/c*Math.PI*2+(n()-.5)*.24;let i=.76+.24*Math.cos((t-3.86)*9),a=.72+.28*Math.cos(2*r+5.2*Math.log(t));if(n()<i*a)break}let i=.36/(t/3.2)**1.35*(.94+n()*.12),a=.024+(t-3.86)*.011,o=f(n)*a,s=n(),l;l=s<.22?Math.floor(n()*16):s<.56?16+Math.floor(n()*16):s<.82?32+Math.floor(n()*16):48+Math.floor(n()*16);let u=1-Math.abs((t-4.75)/1.3)*.2,d=(.098+n()*.052)*u,m=(.62+n()*.38)*u;p(t,r,i,o,l,d,m,1)}for(let e=0;e<l;e+=1){let t=n()**1.05,r=6+t*1.55,i=e/l*Math.PI*2+(n()-.5)*.1,a=.28/(r/3.3)**1.3*(.94+n()*.12),o=f(n)*(.032+t*.024),s=n()<.36?Math.floor(n()*16):n()<.74?16+Math.floor(n()*16):32+Math.floor(n()*16),c=1-t**1.45*.65;p(r,i,a,o,s,.086+n()*.044,(.48+n()*.36)*c,2)}for(let e=0;e<a;e+=1){let t=n()**1.55,r=2.43+t*1.38,i=e/Math.max(1,a)*Math.PI*2+(n()-.5)*.1,o=.42/(r/2.65)**1.38*(.94+n()*.12),s=(e%100<55?1:-1)*(.05+n()*.95),c=n();p(r,i,o,s,c<.38?48+Math.floor(n()*16):c<.76?16+Math.floor(n()*16):Math.floor(n()*16),.072+n()*.042,(.56+n()*.42)*(1-t*.45),3)}return{orbitalA:r,orbitalB:i,count:u}}var m=`#version 300 es
precision highp float;

const vec2 POSITIONS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2( 3.0, -1.0),
  vec2(-1.0,  3.0)
);

out vec2 vUv;

void main() {
  vec2 pos = POSITIONS[gl_VertexID];
  vUv = pos * 0.5 + 0.5;
  gl_Position = vec4(pos, 0.0, 1.0);
}
`,h=`#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform vec2 uResolution;
uniform float uTime;
uniform float uIntro;   // 0.0 -> 1.0 3-act cinematic page-load emergence
uniform float uCamDist;
uniform float uFovTan;
uniform float uTiltX;
uniform float uRollZ;
uniform vec2 uCenterOffset;
uniform float uQuality;

const float SHADOW_R = 2.39023;

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise2D(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// Lightweight 2-octave organic wisp noise (4x faster than 4-octave FBM, visually silky)
float fastWisps(vec2 p) {
  float v = 0.65 * noise2D(p);
  v += 0.35 * noise2D(mat2(0.8, -0.6, 0.6, 0.8) * p * 2.05 + vec2(9.2, 4.7));
  return v;
}

// Analytical volumetric glow along the inclined 3D orbital plane (y = 0)
float sampleOrbitGlow(vec3 hitPos, vec3 rayDir, float t) {
  float r = length(hitPos.xz);
  if (r < 2.25 || r > 8.85) return 0.0;

  float innerEdge = smoothstep(2.25, 2.75, r);
  float outerEdge = 1.0 - smoothstep(3.85, 8.65, r);
  float radial = innerEdge * pow(outerEdge, 1.35);
  if (radial < 0.002) return 0.0;

  float theta = atan(hitPos.z, hitPos.x);
  float omega = 0.34 / pow(max(r / 1.9, 1.1), 1.35);
  // Match unified clockwise rotation (front sweeps right-to-left)
  float sheared = theta - t * omega;

  vec2 polarUv = vec2(log(r) * 2.2, sheared * 1.15 + log(r) * 2.7);
  float wisps = mix(0.55, 1.12, fastWisps(polarUv + vec2(t * 0.03, -t * 0.05)));

  // Subtle monochromatic Doppler brightening matching clockwise orbital tangent
  vec3 velDir = normalize(vec3(-hitPos.z, 0.0, hitPos.x));
  float dopplerDot = clamp(dot(velDir, -rayDir), -1.0, 1.0);
  float doppler = mix(0.74, 1.30, dopplerDot * 0.5 + 0.5);

  // Soft luminous band hugging the inner ASCII stream + smooth outward sheen along the main orbit
  float innerRing = 1.0 + 1.15 * exp(-pow((r - 2.92) / 0.78, 2.0));
  float mainBand = 0.42 * exp(-pow((r - 5.1) / 1.85, 2.0));

  return radial * wisps * doppler * (innerRing + mainBand);
}

void main() {
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec2 ndc = vUv * 2.0 - 1.0 - uCenterOffset;

  // Act 1 -> Act 3 Singularity Ignition scale emergence
  float intro = clamp(uIntro, 0.0, 1.0);
  float collapseEase = 1.0 - pow(1.0 - smoothstep(0.0, 0.62, intro), 4.0);
  float introScale = mix(0.18, 1.0, collapseEase);
  vec2 ndcAnim = ndc / max(introScale, 0.08);

  // Exact impact parameter b = |ro x rd| in view space (O(1), zero loop!)
  vec3 roView = vec3(0.0, 0.0, uCamDist);
  vec3 rdView = normalize(vec3(ndcAnim.x * aspect * uFovTan, ndcAnim.y * uFovTan, -1.0));
  float b = length(cross(roView, rdView));

  // Immediate early exit for pure-black pixels outside the gravitational & orbital field
  if (b > 10.6) {
    fragColor = vec4(0.0);
    return;
  }

  // Exact analytical ray intersection with the tilted 3D orbital plane (y_disk = 0)
  float tiltEase = 1.0 - pow(1.0 - smoothstep(0.12, 0.92, intro), 3.5);
  float animTiltX = mix(-0.04, uTiltX, tiltEase);
  float animRollZ = mix(uRollZ - 0.10, uRollZ, tiltEase);

  vec3 ro = roView;
  vec3 rd = rdView;
  ro.xy = rot2(-animRollZ) * ro.xy;
  rd.xy = rot2(-animRollZ) * rd.xy;
  ro.yz = rot2(-animTiltX) * ro.yz;
  rd.yz = rot2(-animTiltX) * rd.yz;

  float orbitGlowRaw = 0.0;
  float frontBlend = 0.5;
  if (abs(rd.y) > 0.002) {
    float tPlane = -ro.y / rd.y;
    if (tPlane > 0.0 && tPlane < 36.0) {
      vec3 hitPos = ro + rd * tPlane;
      orbitGlowRaw = sampleOrbitGlow(hitPos, rd, uTime);
      // Smooth continuous back-to-front transition (eliminates any horizontal seam at z == 0)
      frontBlend = smoothstep(-2.6, 2.6, hitPos.z);
    }
  }

  bool captured = b <= SHADOW_R;

  vec2 ringDir = normalize(ndcAnim + vec2(1e-5));
  float azimuthDoppler = mix(0.74, 1.24, clamp(ringDir.x * 0.60 + ringDir.y * 0.25, -1.0, 1.0) * 0.5 + 0.5);
  float subtleBreath = 0.95 + 0.05 * sin(uTime * 0.72 + atan(ringDir.y, ringDir.x) * 2.0);

  float introFade = smoothstep(0.0, 0.26, intro);
  float ringIgnite = smoothstep(0.04, 0.58, intro);
  float hazeIgnite = smoothstep(0.22, 0.92, intro);

  // Brief relativistic shockwave pulse expanding outward on page load
  float shockPhase = smoothstep(0.04, 0.76, intro);
  float shockRadius = mix(SHADOW_R * 0.85, 9.2, 1.0 - pow(1.0 - shockPhase, 2.5));
  float shockEnvelope = sin(shockPhase * 3.14159265) * (1.0 - shockPhase);
  float shockWave = exp(-pow((b - shockRadius) / 0.26, 2.0)) * shockEnvelope * 0.42;

  // Slightly bigger, richer monochrome photon ring + atmospheric black hole corona
  float dShadow = b - SHADOW_R;
  float photonHairline = exp(-pow(dShadow / 0.050, 2.0)) * 0.94 * ringIgnite;
  float photonMidHalo = exp(-pow((b - (SHADOW_R + 0.18)) / 0.50, 2.0)) * 0.34 * ringIgnite;
  float photonBroadHalo = exp(-pow((b - (SHADOW_R + 0.42)) / 1.22, 2.0)) * 0.145 * ringIgnite;
  float photonLight = (photonHairline + photonMidHalo + photonBroadHalo) * azimuthDoppler * subtleBreath;

  if (captured) {
    // =========================================================================
    // LIQUID GLASS EVENT HORIZON (100% pure pitch-black core + curved rim caustics)
    // =========================================================================
    vec2 sp = vec2(ndcAnim.x * aspect, ndcAnim.y) * (uCamDist * uFovTan) / SHADOW_R;
    float r = sqrt(clamp(dot(sp, sp), 0.0, 0.9999));
    float theta = atan(sp.y, sp.x);

    float liquidWave = 0.014 * sin(theta * 3.0 - uTime * 0.55)
                     + 0.008 * sin(theta * 5.0 + uTime * 0.38);
    float rLiq = r + liquidWave * smoothstep(0.65, 0.98, r);

    // 1. Razor-sharp wet outer glass rim
    float outerGlassEdge = exp(-pow((r - 0.992) / 0.015, 2.0));
    float edgeArcWeight = 0.32
      + 0.68 * pow(max(0.0, cos(theta - 0.55)), 2.2)
      + 0.52 * pow(max(0.0, cos(theta - 1.75)), 3.0)
      + 0.56 * pow(max(0.0, cos(theta + 1.45)), 2.6);
    float rimHighlight = outerGlassEdge * edgeArcWeight * 0.95;

    // 2. Sculpted inner liquid-glass caustic ribbons separated by crisp dark refractive channel
    float arcRight = exp(-pow((theta - 0.36) / 0.42, 2.0));
    float ribbonRight = (exp(-pow((rLiq - 0.935) / 0.024, 2.0)) * 0.98
                       + exp(-pow((rLiq - 0.892) / 0.036, 2.0)) * 0.42) * arcRight;

    float arcTop = exp(-pow((theta - 1.38) / 0.58, 2.0));
    float ribbonTop = (exp(-pow((rLiq - 0.946) / 0.019, 2.0)) * 0.72
                     + exp(-pow((rLiq - 0.905) / 0.034, 2.0)) * 0.24) * arcTop;

    float dBottom = atan(sin(theta + 1.25), cos(theta + 1.25));
    float arcBottom = exp(-pow(dBottom / 0.72, 2.0));
    float ribbonBottom = (exp(-pow((rLiq - 0.942) / 0.021, 2.0)) * 0.64
                        + exp(-pow((rLiq - 0.896) / 0.038, 2.0)) * 0.20) * arcBottom;

    float dLeft = atan(sin(theta - 2.45), cos(theta - 2.45));
    float arcLeft = exp(-pow(dLeft / 0.65, 2.0));
    float ribbonLeft = exp(-pow((rLiq - 0.955) / 0.017, 2.0)) * arcLeft * 0.38;

    float grazingFresnel = pow(smoothstep(0.76, 0.995, rLiq), 3.6) * 0.26 * (0.55 + 0.45 * edgeArcWeight);
    float dispersionFringe = exp(-pow((rLiq - 0.962) / 0.008, 2.0)) * (arcRight * 0.55 + arcTop * 0.32 + arcBottom * 0.28);

    float liquidGlass = (
      rimHighlight + ribbonRight + ribbonTop + ribbonBottom + ribbonLeft + grazingFresnel + dispersionFringe
    ) * ringIgnite;

    // Gentle luminous sheen where the bright foreground ASCII orbit crosses the lower front rim
    float frontOnly = smoothstep(0.35, 0.85, frontBlend);
    float bottomOrbGlaze = min(orbitGlowRaw * frontOnly * 0.24, 0.22) * smoothstep(0.42, 0.98, r) * hazeIgnite;

    float coreLuma = clamp(liquidGlass + bottomOrbGlaze + photonHairline * 0.45, 0.0, 1.0);
    fragColor = vec4(vec3(coreLuma), introFade);
  } else {
    float dOut = max(dShadow, 0.0);
    float outerGlow = (exp(-dOut * 1.15) * 0.22 + exp(-dOut * 0.42) * 0.075) * hazeIgnite;

    // 100% seamless continuous volumetric glow along the 3D sweeping orbital ring
    float orbitAura = orbitGlowRaw * mix(0.24, 0.33, frontBlend) * hazeIgnite;

    float totalLuma = orbitAura + photonLight * 0.94 + outerGlow * 0.90 + shockWave;
    totalLuma = totalLuma / (1.0 + totalLuma * 0.48);

    float outerFade = 1.0 - smoothstep(7.2, 10.5, b);
    vec3 col = vec3(clamp(totalLuma * outerFade, 0.0, 0.94));
    fragColor = vec4(col, 0.0);
  }
}
`,g=`#version 300 es
precision highp float;

layout(location = 0) in vec2 aQuadPos;
layout(location = 1) in vec4 aOrbitalA; // x: radius, y: initialAngle, z: angularSpeed, w: heightOffset
layout(location = 2) in vec4 aOrbitalB; // x: glyphIndex, y: baseSize, z: brightnessSeed, w: layerType

uniform vec2 uResolution;
uniform float uTime;
uniform float uIntro;
uniform float uCamDist;
uniform float uFovTan;
uniform float uTiltX;
uniform float uRollZ;
uniform vec2 uCenterOffset;
uniform float uPass;       // 0.0 = back half (behind BH), 1.0 = front half (in front of BH)
uniform float uScaleBoost;

out vec2 vAtlasUv;
out float vLuma;
out float vAlpha;
out float vGlow;

const float ATLAS_COLS = 8.0;
const float SHADOW_R = 2.39023;

mat2 rot2(float a) {
  float s = sin(a);
  float c = cos(a);
  return mat2(c, -s, s, c);
}

void main() {
  float radius = aOrbitalA.x;
  float initAngle = aOrbitalA.y;
  float angSpeed = aOrbitalA.z;
  float heightOffset = aOrbitalA.w;

  float baseGlyphIdx = aOrbitalB.x;
  float baseSize = aOrbitalB.y;
  float brightSeed = aOrbitalB.z;
  float layerType = aOrbitalB.w;

  // 3-Act Singularity Ignition -> Accretion Spiral Assembly -> 3D Orbital Tilt-Open
  float introClamped = clamp(uIntro, 0.0, 1.0);
  float radialNorm = clamp((radius - 2.4) / 6.2, 0.0, 1.0);

  float localIntro = smoothstep(0.10 + radialNorm * 0.28, 0.62 + radialNorm * 0.38, introClamped);
  float radiusEase = 1.0 - pow(1.0 - localIntro, 4.0);
  float glyphReveal = smoothstep(0.0, 0.45, localIntro);

  // Unified CLOCKWISE rotation ("like a clock"):
  // Front/bottom equatorial orbit sweeps RIGHT-TO-LEFT (+X -> -X), back/top sweeps LEFT-TO-RIGHT (-X -> +X)
  float animRadius = radius * mix(0.42, 1.0, radiusEase);
  float swirlDecay = pow(1.0 - localIntro, 3.0);
  float introSwirl = swirlDecay * (3.1 - radialNorm * 1.15);
  float angle = initAngle + uTime * angSpeed - introSwirl;
  float cosA = cos(angle);
  float sinA = sin(angle);

  float tiltEase = 1.0 - pow(1.0 - smoothstep(0.12, 0.92, introClamped), 3.5);
  float animTiltX = mix(-0.04, uTiltX, tiltEase);
  float animRollZ = mix(uRollZ - 0.10, uRollZ, tiltEase);

  vec3 localPos;
  vec3 localVel;
  float layerAlpha = glyphReveal;

  if (layerType > 2.5) {
    // Seamless Gargantua Relativistic Lensed Upper & Lower Flare Streams:
    // Unified CLOCKWISE flow matching a clock face and the main equatorial disk:
    //   - Upper arch (+1, 9 -> 12 -> 3 o'clock): sweeps smoothly LEFT-TO-RIGHT over the top
    //   - Lower arch (-1, 3 -> 6 -> 9 o'clock): sweeps smoothly RIGHT-TO-LEFT across the bottom
    float archSign = heightOffset >= 0.0 ? 1.0 : -1.0;
    float jitter = abs(heightOffset);

    float uPhase = fract(initAngle * 0.15915494 + uTime * angSpeed * 0.16 - introSwirl * 0.15915494);
    // Upper arch (+1): PI -> 0 (left -> right); Lower arch (-1): 0 -> PI (right -> left)
    float thetaArch = archSign > 0.0 ? (1.0 - uPhase) * 3.14159265 : uPhase * 3.14159265;
    float cosArch = cos(thetaArch);
    float archPhase = sin(thetaArch);

    float shadowScale = mix(0.22, 1.0, 1.0 - pow(1.0 - smoothstep(0.0, 0.62, introClamped), 4.0));
    float radialExcess = max(0.0, animRadius - SHADOW_R);

    float zArch = -0.35 - 0.95 * archPhase - radialExcess * 0.14;
    float perspComp = (uCamDist - zArch) / max(uCamDist, 1.0);
    float baseShadow = SHADOW_R * shadowScale * perspComp;

    float flareWidth = 0.28 + 0.72 * pow(1.0 - archPhase, 1.25);
    float rArch = baseShadow + 0.04 + radialExcess * flareWidth * perspComp + jitter * 0.06;

    float xArch = rArch * cosArch;
    float yArch = archSign * rArch * pow(archPhase, 0.88);

    vec3 archPos = vec3(xArch, yArch, zArch);
    archPos.xy = rot2(animRollZ) * archPos.xy;
    localPos = archPos;

    // Clockwise tangent velocity along upper/lower arches
    float dirX = archSign > 0.0 ? archPhase : -archPhase;
    localVel = normalize(vec3(dirX, -cosArch * 0.45, -cosArch * 0.35));
    float archFade = mix(1.0, 0.60, pow(archPhase, 1.35));
    layerAlpha = glyphReveal * archFade * smoothstep(0.0, 0.08, uPhase) * smoothstep(1.0, 0.92, uPhase);
  } else {
    float verticalWave = 0.032 * sin(angle * 2.0 + brightSeed * 6.28318);
    vec3 diskPos = vec3(animRadius * cosA, (heightOffset + verticalWave) * mix(0.25, 1.0, tiltEase), animRadius * sinA);
    // Tangent d/d(angle) for increasing angle: (-sinA, 0, cosA) -> front (sinA > 0) moves right-to-left!
    vec3 diskVel = vec3(-sinA, 0.0, cosA);

    diskPos.yz = rot2(animTiltX) * diskPos.yz;
    diskPos.xy = rot2(animRollZ) * diskPos.xy;

    diskVel.yz = rot2(animTiltX) * diskVel.yz;
    diskVel.xy = rot2(animRollZ) * diskVel.xy;

    localPos = diskPos;
    localVel = normalize(diskVel);
  }

  vec3 viewPos = localPos - vec3(0.0, 0.0, uCamDist);
  float depth = -viewPos.z;

  if (depth < 1.2) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  bool isFront = (layerType < 2.5) && (localPos.z >= 0.0);
  if ((uPass < 0.5 && isFront) || (uPass >= 0.5 && !isFront)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  if (!isFront && layerType < 2.5) {
    float xyDist = length(localPos.xy);
    if (xyDist > 0.001 && xyDist < 4.4) {
      float push = 0.30 * exp(-pow((xyDist - SHADOW_R) / 0.90, 2.0));
      localPos.xy += normalize(localPos.xy) * push * smoothstep(0.0, -3.2, localPos.z);
      viewPos = localPos - vec3(0.0, 0.0, uCamDist);
      depth = -viewPos.z;
    }
  }

  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float projScale = 1.0 / (depth * uFovTan);

  float depthNorm = clamp((uCamDist + 7.5 - depth) / 15.0, 0.0, 1.0);
  float worldGlyphSize = baseSize * uScaleBoost * mix(0.90, 1.20, depthNorm);

  vec2 centerNdc = vec2(
    (viewPos.x * projScale) / aspect,
    viewPos.y * projScale
  ) + uCenterOffset;

  // Off-screen frustum culling in vertex shader so off-screen glyphs skip fragment stage completely
  if (abs(centerNdc.x) > 1.15 || abs(centerNdc.y) > 1.15) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    vAlpha = 0.0;
    return;
  }

  vec2 quadOffsetNdc = vec2(
    (aQuadPos.x * worldGlyphSize * projScale) / aspect,
    aQuadPos.y * worldGlyphSize * projScale
  );

  gl_Position = vec4(centerNdc + quadOffsetNdc, 0.0, 1.0);

  float glyphIndex = baseGlyphIdx;
  if (layerType < 0.5 && brightSeed > 0.80) {
    float cycleStep = floor(uTime * 0.45 + brightSeed * 37.0);
    glyphIndex = mod(baseGlyphIdx + cycleStep, 16.0) + 48.0;
  }

  float col = mod(floor(glyphIndex + 0.5), ATLAS_COLS);
  float row = floor(floor(glyphIndex + 0.5) / ATLAS_COLS);
  vec2 cellUv = vec2(aQuadPos.x + 0.5, 0.5 - aQuadPos.y);
  cellUv = cellUv * 0.92 + 0.04;
  vAtlasUv = (vec2(col, row) + cellUv) / ATLAS_COLS;

  vec3 toCam = normalize(-viewPos);
  float dopplerDot = clamp(dot(localVel, toCam), -1.0, 1.0);
  float dopplerBoost = mix(0.76, 1.28, dopplerDot * 0.5 + 0.5);

  float shimmer = 0.92 + 0.08 * sin(uTime * 1.05 + brightSeed * 25.1327 + angle * 1.5);

  float depthLuma = mix(0.62, 1.0, pow(depthNorm, 0.72));
  float depthAlpha = mix(0.64, 1.0, pow(depthNorm, 0.70));
  float innerHot = layerType < 0.5 ? 1.24 : 1.06;

  vLuma = clamp((0.34 + 0.66 * brightSeed) * dopplerBoost * depthLuma * innerHot * shimmer, 0.28, 1.0);
  vAlpha = clamp((0.44 + 0.56 * brightSeed) * depthAlpha * layerAlpha * shimmer, 0.0, 1.0);
  vGlow = layerType < 0.5 ? clamp(dopplerBoost * 0.36, 0.0, 0.46) : 0.08;
}
`,_=`#version 300 es
precision highp float;

in vec2 vAtlasUv;
in float vLuma;
in float vAlpha;
in float vGlow;

uniform sampler2D uAtlas;

out vec4 fragColor;

void main() {
  if (vAlpha < 0.01) discard;
  float mask = texture(uAtlas, vAtlasUv).a;
  if (mask < 0.02) discard;

  float crispMask = smoothstep(0.05, 0.76, mask);
  float luma = clamp(vLuma + vGlow * crispMask * 0.28, 0.0, 1.0);
  float alpha = clamp(crispMask * vAlpha, 0.0, 1.0);

  fragColor = vec4(vec3(luma), alpha);
}
`,v=-.46,y=-.13,b=.34;function x(e,t,n){let r=e.createShader(t);if(!r)return null;if(e.shaderSource(r,n),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){let t=e.getShaderInfoLog(r);return e.deleteShader(r),console.error(`BlackHole shader compile error:`,t),null}return r}function S(e,t,n){let r=x(e,e.VERTEX_SHADER,t),i=x(e,e.FRAGMENT_SHADER,n);if(!r||!i)return r&&e.deleteShader(r),i&&e.deleteShader(i),null;let a=e.createProgram();if(!a)return null;if(e.attachShader(a,r),e.attachShader(a,i),e.linkProgram(a),e.deleteShader(r),e.deleteShader(i),!e.getProgramParameter(a,e.LINK_STATUS)){let t=e.getProgramInfoLog(a);return e.deleteProgram(a),console.error(`BlackHole program link error:`,t),null}return a}var C=1e3/60;function w(e,t){if(t)return e<640?3e3:6800;let n=typeof navigator<`u`&&navigator.hardwareConcurrency||4;return e<520?3400:e<900||n<=2?6400:10200}var T=class{constructor(e,t){this.canvas=e,this.container=t,this.mode=`none`,this.destroyed=!1,this.rafId=0,this.inView=!0,this.tabVisible=typeof document<`u`?!document.hidden:!0,this.reducedMotion=typeof window<`u`&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,this.finePointer=typeof window<`u`&&window.matchMedia(`(hover: hover) and (pointer: fine)`).matches,this.simTime=14,this.introStartTs=0,this.introDuration=2.6,this.introProgress=+!!this.reducedMotion,this.lastTs=0,this.cssWidth=900,this.cssHeight=460,this.dpr=1,this.targetPointer={x:0,y:0},this.pointer={x:0,y:0},this.gl=null,this.bhProgram=null,this.glyphProgram=null,this.bhUniforms=null,this.glyphUniforms=null,this.fullscreenVao=null,this.glyphVao=null,this.quadBuf=null,this.orbitalABuf=null,this.orbitalBBuf=null,this.atlasTex=null,this.instanceCount=0,this.ctx2d=null,this.fallbackParticles=null,this.fallbackGlyphs=null,this.init()}init(){this.measure();let e=this.canvas.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`default`,preserveDrawingBuffer:!1});e&&this.initWebGL2(e)?this.mode=`webgl2`:(this.initCanvas2DFallback(),this.mode=`canvas2d`),this.bindEvents(),this.renderFrame(0),this.syncLoop(),typeof document<`u`&&document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{this.destroyed||(this.mode===`webgl2`&&this.gl&&this.atlasTex?(this.uploadGlyphAtlas(),this.reducedMotion&&this.renderFrame(performance.now())):this.mode===`canvas2d`&&this.reducedMotion&&this.renderFrame(performance.now()))}).catch(()=>{})}initWebGL2(e){if(this.gl=e,this.bhProgram=S(e,m,h),this.glyphProgram=S(e,g,_),!this.bhProgram||!this.glyphProgram)return this.disposeWebGL(),!1;this.bhUniforms={uResolution:e.getUniformLocation(this.bhProgram,`uResolution`),uTime:e.getUniformLocation(this.bhProgram,`uTime`),uIntro:e.getUniformLocation(this.bhProgram,`uIntro`),uCamDist:e.getUniformLocation(this.bhProgram,`uCamDist`),uFovTan:e.getUniformLocation(this.bhProgram,`uFovTan`),uTiltX:e.getUniformLocation(this.bhProgram,`uTiltX`),uRollZ:e.getUniformLocation(this.bhProgram,`uRollZ`),uCenterOffset:e.getUniformLocation(this.bhProgram,`uCenterOffset`),uQuality:e.getUniformLocation(this.bhProgram,`uQuality`)},this.glyphUniforms={uResolution:e.getUniformLocation(this.glyphProgram,`uResolution`),uTime:e.getUniformLocation(this.glyphProgram,`uTime`),uIntro:e.getUniformLocation(this.glyphProgram,`uIntro`),uCamDist:e.getUniformLocation(this.glyphProgram,`uCamDist`),uFovTan:e.getUniformLocation(this.glyphProgram,`uFovTan`),uTiltX:e.getUniformLocation(this.glyphProgram,`uTiltX`),uRollZ:e.getUniformLocation(this.glyphProgram,`uRollZ`),uCenterOffset:e.getUniformLocation(this.glyphProgram,`uCenterOffset`),uPass:e.getUniformLocation(this.glyphProgram,`uPass`),uScaleBoost:e.getUniformLocation(this.glyphProgram,`uScaleBoost`),uAtlas:e.getUniformLocation(this.glyphProgram,`uAtlas`)},this.fullscreenVao=e.createVertexArray(),this.glyphVao=e.createVertexArray(),e.bindVertexArray(this.glyphVao);let t=new Float32Array([-.5,-.5,.5,-.5,-.5,.5,.5,.5]);return this.quadBuf=e.createBuffer(),e.bindBuffer(e.ARRAY_BUFFER,this.quadBuf),e.bufferData(e.ARRAY_BUFFER,t,e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.vertexAttribDivisor(0,0),this.orbitalABuf=e.createBuffer(),this.orbitalBBuf=e.createBuffer(),this.uploadOrbitalInstances(),e.bindBuffer(e.ARRAY_BUFFER,this.orbitalABuf),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,0,0),e.vertexAttribDivisor(1,1),e.bindBuffer(e.ARRAY_BUFFER,this.orbitalBBuf),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,0,0),e.vertexAttribDivisor(2,1),e.bindVertexArray(null),this.atlasTex=e.createTexture(),this.uploadGlyphAtlas(),e.disable(e.DEPTH_TEST),e.enable(e.BLEND),e.clearColor(0,0,0,1),!0}uploadOrbitalInstances(){let e=this.gl;if(!e||!this.orbitalABuf||!this.orbitalBBuf)return;let t=w(this.cssWidth,this.reducedMotion);if(t===this.instanceCount)return;let{orbitalA:n,orbitalB:r,count:i}=p(t);this.instanceCount=i,e.bindBuffer(e.ARRAY_BUFFER,this.orbitalABuf),e.bufferData(e.ARRAY_BUFFER,n,e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,this.orbitalBBuf),e.bufferData(e.ARRAY_BUFFER,r,e.STATIC_DRAW)}uploadGlyphAtlas(){let e=this.gl;if(!e||!this.atlasTex)return;let{canvas:t}=u();e.bindTexture(e.TEXTURE_2D,this.atlasTex),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(e.TEXTURE_2D),e.bindTexture(e.TEXTURE_2D,null)}initCanvas2DFallback(){let e=this.canvas.getContext(`2d`);if(!e)return;this.ctx2d=e;let t=this.cssWidth<640?950:1700,{orbitalA:n,orbitalB:r}=p(t),{glyphs:i}=u();this.fallbackGlyphs=i,this.fallbackParticles=[];for(let e=0;e<t;e+=1){let t=e*4;this.fallbackParticles.push({r:n[t],angle:n[t+1],speed:n[t+2],y:n[t+3],glyphIdx:Math.floor(r[t])%i.length,size:r[t+1],bright:r[t+2],layer:r[t+3]})}}measure(){let e=this.container.getBoundingClientRect(),t=Math.max(240,Math.round(e.width)),n=Math.max(220,Math.round(e.height)),r=window.devicePixelRatio||1,i=Math.sqrt(26e5/Math.max(1,t*n)),a=Math.max(1,Math.min(r,i,1.5));(t!==this.cssWidth||n!==this.cssHeight||Math.abs(a-this.dpr)>.01)&&(this.cssWidth=t,this.cssHeight=n,this.dpr=a,this.canvas.width=Math.round(t*a),this.canvas.height=Math.round(n*a),this.mode===`webgl2`&&this.uploadOrbitalInstances())}getCameraParams(){let e=this.cssWidth/Math.max(this.cssHeight,1),t=this.cssWidth>=900,n,r,i,a,o,s;if(t)n=Math.max(11.2,18.8/Math.max(e,1.1)),r=-.76,i=-.05,a=-.23,o=-.065,s=this.cssWidth<1160?.9:.84;else{let t=10.2/(b*Math.max(e,.55));n=Math.max(t,4.6/b,14.5),r=0,i=.02,a=v,o=y,s=this.cssWidth<520?1.42:1.22}let c=this.cssWidth<640?.72:1,l=a+this.pointer.y*.055,u=o+this.pointer.x*.038;return{camDist:n,scaleBoost:s,quality:c,tiltX:l,rollZ:u,centerOffsetX:r,centerOffsetY:i}}renderWebGL2(){let e=this.gl;if(!e||e.isContextLost())return;let t=this.canvas.width,n=this.canvas.height;e.viewport(0,0,t,n),e.clear(e.COLOR_BUFFER_BIT);let{camDist:r,scaleBoost:i,quality:a,tiltX:o,rollZ:s,centerOffsetX:c,centerOffsetY:l}=this.getCameraParams(),u=this.reducedMotion?1:this.introProgress;e.useProgram(this.glyphProgram),e.bindVertexArray(this.glyphVao),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,this.atlasTex),e.uniform1i(this.glyphUniforms.uAtlas,0),e.uniform2f(this.glyphUniforms.uResolution,t,n),e.uniform1f(this.glyphUniforms.uTime,this.simTime),e.uniform1f(this.glyphUniforms.uIntro,u),e.uniform1f(this.glyphUniforms.uCamDist,r),e.uniform1f(this.glyphUniforms.uFovTan,b),e.uniform1f(this.glyphUniforms.uTiltX,o),e.uniform1f(this.glyphUniforms.uRollZ,s),e.uniform2f(this.glyphUniforms.uCenterOffset,c,l),e.uniform1f(this.glyphUniforms.uScaleBoost,i),e.uniform1f(this.glyphUniforms.uPass,0),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,this.instanceCount),e.useProgram(this.bhProgram),e.bindVertexArray(this.fullscreenVao),e.uniform2f(this.bhUniforms.uResolution,t,n),e.uniform1f(this.bhUniforms.uTime,this.simTime),e.uniform1f(this.bhUniforms.uIntro,u),e.uniform1f(this.bhUniforms.uCamDist,r),e.uniform1f(this.bhUniforms.uFovTan,b),e.uniform1f(this.bhUniforms.uTiltX,o),e.uniform1f(this.bhUniforms.uRollZ,s),e.uniform2f(this.bhUniforms.uCenterOffset,c,l),e.uniform1f(this.bhUniforms.uQuality,a),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA),e.drawArrays(e.TRIANGLES,0,3),e.useProgram(this.glyphProgram),e.bindVertexArray(this.glyphVao),e.uniform1f(this.glyphUniforms.uPass,1),e.blendFunc(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,this.instanceCount),e.bindVertexArray(null)}renderCanvas2DFallback(){let e=this.ctx2d;if(!e||!this.fallbackParticles)return;let t=this.canvas.width,n=this.canvas.height;e.fillStyle=`#000000`,e.fillRect(0,0,t,n);let{camDist:r,scaleBoost:i,tiltX:a,rollZ:o,centerOffsetX:s,centerOffsetY:c}=this.getCameraParams(),l=t*(.5+s*.5),u=n*(.5-c*.5),d=Math.cos(a),f=Math.sin(a),p=Math.cos(o),m=Math.sin(o),h=n*.5/b,g=[],_=[];for(let e=0;e<this.fallbackParticles.length;e+=1){let t=this.fallbackParticles[e];if(t.layer>2.5)continue;let n=t.angle+this.simTime*t.speed,a=t.r*Math.cos(n),o=t.y,s=t.r*Math.sin(n),c=d*o+f*s,v=-f*o+d*s,y=p*a+m*c,b=-m*a+p*c,x=v,S=r-x;if(S<=1)continue;let C=h/S,w=l+y*C,T=u-b*C,E=Math.max(6,t.size*i*C*.85),D=Math.max(0,Math.min(1,(r+4.5-S)/9)),O={sx:w,sy:T,fontPx:E,alpha:Math.min(1,(.28+.72*t.bright)*(.45+.55*D)),luma:Math.round(255*Math.min(1,t.bright*(.55+.55*D))),char:this.fallbackGlyphs[t.glyphIdx]};x>=0?_.push(O):g.push(O)}let v=t=>{e.textAlign=`center`,e.textBaseline=`middle`;for(let n=0;n<t.length;n+=1){let r=t[n];e.font=`${r.fontPx.toFixed(1)}px "IBM Plex Mono", monospace`,e.fillStyle=`rgba(${r.luma}, ${r.luma}, ${r.luma}, ${r.alpha.toFixed(3)})`,e.fillText(r.char,r.sx,r.sy)}};v(g);let y=2.39023*h/r,x=e.createRadialGradient(l,u,y*.92,l,u,y*1.55);x.addColorStop(0,`rgba(255, 255, 255, 0.42)`),x.addColorStop(.14,`rgba(210, 210, 210, 0.16)`),x.addColorStop(.45,`rgba(120, 120, 120, 0.05)`),x.addColorStop(1,`rgba(0, 0, 0, 0)`),e.fillStyle=x,e.beginPath(),e.arc(l,u,y*1.55,0,Math.PI*2),e.fill(),e.fillStyle=`#000000`,e.beginPath(),e.arc(l,u,y,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(255, 255, 255, 0.55)`,e.lineWidth=Math.max(1.2,this.dpr*1.1),e.beginPath(),e.arc(l,u,y,0,Math.PI*2),e.stroke(),v(_)}renderFrame=e=>{if(this.rafId=0,!this.destroyed){if(e>0){if(this.lastTs>0&&e-this.lastTs<C*.92){this.shouldAnimate()&&(this.rafId=requestAnimationFrame(this.renderFrame));return}this.lastTs===0&&(this.lastTs=e),this.introStartTs===0&&(this.introStartTs=e);let t=Math.min(.05,Math.max(0,(e-this.lastTs)/1e3));if(this.lastTs=e,this.reducedMotion)this.introProgress=1;else{this.simTime+=t;let n=Math.max(0,(e-this.introStartTs)/1e3);this.introProgress=Math.min(1,n/this.introDuration)}let n=1-Math.exp(-t*4.5);this.pointer.x+=(this.targetPointer.x-this.pointer.x)*n,this.pointer.y+=(this.targetPointer.y-this.pointer.y)*n}this.mode===`webgl2`?this.renderWebGL2():this.mode===`canvas2d`&&this.renderCanvas2DFallback(),this.shouldAnimate()&&(this.rafId=requestAnimationFrame(this.renderFrame))}};shouldAnimate(){return!this.destroyed&&!this.reducedMotion&&this.inView&&this.tabVisible}syncLoop(){this.shouldAnimate()?this.rafId||=(this.lastTs=performance.now(),requestAnimationFrame(this.renderFrame)):this.rafId&&=(cancelAnimationFrame(this.rafId),0)}bindEvents(){this.resizeObserver=new ResizeObserver(()=>{this.destroyed||(this.measure(),this.rafId||this.renderFrame(performance.now()))}),this.resizeObserver.observe(this.container),`IntersectionObserver`in window&&(this.intersectionObserver=new IntersectionObserver(e=>{let t=e[0];this.inView=!t||t.isIntersecting,this.syncLoop()},{rootMargin:`120px 0px`}),this.intersectionObserver.observe(this.container)),this.onVisibility=()=>{this.tabVisible=!document.hidden,this.syncLoop()},document.addEventListener(`visibilitychange`,this.onVisibility),this.reducedQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`),this.onReducedChange=e=>{this.reducedMotion=e.matches,this.reducedMotion&&(this.targetPointer.x=0,this.targetPointer.y=0,this.pointer.x=0,this.pointer.y=0),this.mode===`webgl2`&&this.uploadOrbitalInstances(),this.syncLoop(),this.reducedMotion&&this.renderFrame(performance.now())},this.reducedQuery.addEventListener(`change`,this.onReducedChange),this.onPointerMove=e=>{if(!this.finePointer||this.reducedMotion||e.pointerType===`touch`)return;let t=this.container.getBoundingClientRect();if(t.width<=0||t.height<=0)return;let n=(e.clientX-t.left)/t.width*2-1,r=(e.clientY-t.top)/t.height*2-1;this.targetPointer.x=Math.max(-1,Math.min(1,n)),this.targetPointer.y=Math.max(-1,Math.min(1,r))},this.onPointerReset=()=>{this.targetPointer.x=0,this.targetPointer.y=0},window.addEventListener(`pointermove`,this.onPointerMove,{passive:!0}),document.documentElement.addEventListener(`pointerleave`,this.onPointerReset),window.addEventListener(`blur`,this.onPointerReset),this.onContextLost=e=>{e.preventDefault(),this.rafId&&=(cancelAnimationFrame(this.rafId),0)},this.onContextRestored=()=>{!this.destroyed&&this.gl&&this.initWebGL2(this.gl)&&(this.renderFrame(performance.now()),this.syncLoop())},this.canvas.addEventListener(`webglcontextlost`,this.onContextLost),this.canvas.addEventListener(`webglcontextrestored`,this.onContextRestored)}disposeWebGL(){let e=this.gl;e&&(this.atlasTex&&e.deleteTexture(this.atlasTex),this.quadBuf&&e.deleteBuffer(this.quadBuf),this.orbitalABuf&&e.deleteBuffer(this.orbitalABuf),this.orbitalBBuf&&e.deleteBuffer(this.orbitalBBuf),this.glyphVao&&e.deleteVertexArray(this.glyphVao),this.fullscreenVao&&e.deleteVertexArray(this.fullscreenVao),this.bhProgram&&e.deleteProgram(this.bhProgram),this.glyphProgram&&e.deleteProgram(this.glyphProgram),this.atlasTex=null,this.quadBuf=null,this.orbitalABuf=null,this.orbitalBBuf=null,this.glyphVao=null,this.fullscreenVao=null,this.bhProgram=null,this.glyphProgram=null)}destroy(){this.destroyed=!0,this.rafId&&=(cancelAnimationFrame(this.rafId),0),this.resizeObserver?.disconnect(),this.intersectionObserver?.disconnect(),document.removeEventListener(`visibilitychange`,this.onVisibility),this.reducedQuery?.removeEventListener(`change`,this.onReducedChange),window.removeEventListener(`pointermove`,this.onPointerMove),document.documentElement.removeEventListener(`pointerleave`,this.onPointerReset),window.removeEventListener(`blur`,this.onPointerReset),this.canvas.removeEventListener(`webglcontextlost`,this.onContextLost),this.canvas.removeEventListener(`webglcontextrestored`,this.onContextRestored),this.disposeWebGL(),this.gl=null,this.ctx2d=null}},E=t();function D(){let e=(0,a.useRef)(null),t=(0,a.useRef)(null);return(0,a.useEffect)(()=>{let n=t.current,r=e.current;if(!n||!r)return;let i=new T(n,r);return()=>i.destroy()},[]),(0,E.jsxs)(`div`,{className:`blackhole-stage`,ref:e,role:`img`,"aria-label":`Three-dimensional monochromatic black hole surrounded by a rotating orbital ring composed of animated ASCII and geometric characters`,children:[(0,E.jsx)(`canvas`,{className:`blackhole-canvas`,ref:t}),(0,E.jsx)(`div`,{className:`blackhole-vignette`,"aria-hidden":`true`})]})}var O=[{title:`The Art of XS-Leak Attacks`,href:`xsleaks-part1.html`,cover:`blog-assets/covers/xsleaks-part1.png`},{title:`CSPT + Open Redirect = Account Takeover?`,href:`cspt-to-ato.html`,cover:`blog-assets/covers/cspt-to-ato.png`},{title:`Arbitrary file read by unintended behaviour?! (write-up)`,href:`arbitrary-file-read.html`,cover:`blog-assets/covers/arbitrary-file-read.png`},{title:`Arbitrary file read by WrapWrap technique with moltf (write-up)`,href:`arbitrary-file-read-moltf.html`,cover:`blog-assets/covers/arbitrary-file-read-moltf.png`}];function k(){return(0,E.jsx)(n,{home:!0,children:(0,E.jsxs)(`main`,{id:`main`,children:[(0,E.jsxs)(`section`,{className:`hero-section`,"aria-labelledby":`profile-name`,children:[(0,E.jsx)(D,{}),(0,E.jsx)(`div`,{className:`hero-content-wrap`,children:(0,E.jsxs)(`div`,{className:`hero-identity`,children:[(0,E.jsx)(`h1`,{id:`profile-name`,className:`hero-name`,children:`Anas Almizani`}),(0,E.jsx)(`p`,{className:`hero-description`,children:`Web security researcher who enjoys finding weird bugs.`}),(0,E.jsxs)(`div`,{className:`hero-links`,children:[(0,E.jsxs)(`a`,{href:`https://x.com/x6vrn`,target:`_blank`,rel:`noopener noreferrer`,children:[`X `,(0,E.jsx)(`span`,{children:`@x6vrn`}),` `,(0,E.jsx)(r,{})]}),(0,E.jsx)(`span`,{className:`hero-links-dot`,"aria-hidden":`true`,children:`·`}),(0,E.jsxs)(`a`,{href:`https://www.linkedin.com/in/anas-almizani-5a6258271/`,target:`_blank`,rel:`noopener noreferrer`,children:[`LinkedIn `,(0,E.jsx)(r,{})]})]})]})})]}),(0,E.jsxs)(`section`,{className:`portfolio-section blogs-section`,id:`writing`,"aria-labelledby":`writing-title`,children:[(0,E.jsxs)(`div`,{className:`section-heading`,children:[(0,E.jsxs)(`h2`,{id:`writing-title`,children:[(0,E.jsx)(`span`,{className:`heading-hash`,"aria-hidden":`true`,children:`#`}),` Articles`]}),(0,E.jsx)(`span`,{children:`04 ARTICLES`})]}),(0,E.jsx)(`p`,{className:`section-intro`,children:`write-ups, some techniques and sharing my thoughts`}),(0,E.jsx)(`div`,{className:`blogs-grid`,children:O.map(e=>(0,E.jsxs)(`article`,{className:`blog-card`,children:[(0,E.jsx)(`a`,{className:`blog-card-link`,href:e.href,"aria-label":`Read ${e.title}`,children:(0,E.jsx)(`figure`,{className:`blog-card-media`,children:(0,E.jsx)(`img`,{src:e.cover,width:`1440`,height:`810`})})}),(0,E.jsxs)(`div`,{className:`blog-card-overlay`,children:[(0,E.jsx)(`h3`,{className:`blog-card-title`,children:(0,E.jsx)(`a`,{className:`blog-card-pill`,href:e.href,children:e.title})}),(0,E.jsx)(`a`,{className:`blog-card-action`,href:e.href,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Open ${e.title} in a new tab`,title:`Open in new tab`,children:(0,E.jsx)(r,{})})]})]},e.href))})]}),(0,E.jsx)(`section`,{className:`portfolio-section motto-section`,"aria-label":`Motto`,children:(0,E.jsx)(`p`,{className:`motto-text`,children:`All you need is TryHard!`})})]})})}i(k);