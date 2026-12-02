// Hero: "text lives in the light". The name is drawn behind the subject, masked by
// the photograph's own luminance, and the cursor is a handheld tungsten light.
import { Renderer, Program, Mesh, Triangle, Texture } from 'ogl';
import { gsap, ScrollTrigger, ready, track, reduced, finePointer } from './core';

const vertex = /* glsl */ `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
precision highp float;
uniform sampler2D uPhoto;
uniform sampler2D uText;
uniform vec2 uRes;
uniform vec2 uPhotoSize;
uniform vec2 uMouse;
uniform float uLight;
uniform float uTime;
uniform float uDevelop;
uniform float uFlash;
uniform float uScroll;
varying vec2 vUv;

vec2 cover(vec2 uv, vec2 res, vec2 size) {
  float rs = res.x / res.y;
  float ri = size.x / size.y;
  vec2 s = rs > ri ? vec2(1.0, ri / rs) : vec2(rs / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = cover(vUv, uRes, uPhotoSize);
  uv = (uv - 0.5) * (1.0 - 0.07 * uScroll) + 0.5;
  float L = luma(texture2D(uPhoto, uv).rgb);

  // darkroom duotone: ink shadows, paper highlights
  vec3 ink = vec3(0.043, 0.039, 0.035);
  vec3 paper = vec3(0.937, 0.910, 0.863);
  float tone = smoothstep(0.02, 0.98, L);
  vec3 col = mix(ink, paper, tone);

  // the name exists only where the photograph is bright
  vec2 tuv = vUv + vec2(0.0, -0.06 * uScroll);
  float letters = texture2D(uText, tuv).r;
  float sky = smoothstep(0.22, 0.38, L);
  vec3 safelight = vec3(0.851, 0.149, 0.180);
  col = mix(col, safelight * (0.62 + 0.38 * tone), letters * sky * 0.94);

  // handheld tungsten light
  vec2 p = vUv; p.x *= uRes.x / uRes.y;
  vec2 m = uMouse; m.x *= uRes.x / uRes.y;
  float d = distance(p, m);
  float pool = exp(-d * d * 5.5) * uLight;
  vec3 tungsten = vec3(1.0, 0.76, 0.48);
  col += col * pool * tungsten * 0.85;
  col = mix(col, col * vec3(0.86, 0.92, 0.95), (1.0 - pool) * 0.25 * uLight); // cool falloff

  // vignette and exposure drop on scroll
  float vig = smoothstep(1.05, 0.25, length((vUv - 0.5) * vec2(1.1, 1.3)));
  col *= mix(0.55, 1.0, vig);
  col *= 1.0 - 0.45 * uScroll;

  // develop: orange-based negative -> positive, contrast climbs
  vec3 neg = (1.0 - col) * vec3(1.0, 0.82, 0.62);
  vec3 dev = mix(neg, col, smoothstep(0.0, 0.6, uDevelop));
  float g = luma(dev);
  dev = mix(vec3(g) * 0.55 + 0.22, dev, smoothstep(0.25, 1.0, uDevelop));
  dev += uFlash * (1.0 - dev) * 0.85;

  // grain
  float n = hash(vUv * uRes + fract(uTime * 7.0) * 113.0) - 0.5;
  dev += n * 0.055;
  gl_FragColor = vec4(dev, 1.0);
}
`;

function supportsGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch { return false; }
}

const host = document.querySelector<HTMLElement>('.hero__gl');
const section = document.querySelector<HTMLElement>('.hero');

if (host && section && supportsGL()) init(host, section);

function init(host: HTMLElement, section: HTMLElement) {
  const tall = innerWidth / innerHeight < 0.85;
  const src = tall ? host.dataset.tall! : host.dataset.wide!;
  const renderer = new Renderer({ dpr: Math.min(devicePixelRatio, 1.5), antialias: false, alpha: false, powerPreference: 'high-performance' });
  const gl = renderer.gl;
  gl.clearColor(0.043, 0.039, 0.035, 1);
  host.append(gl.canvas);

  const photo = new Texture(gl, { generateMipmaps: false });
  const textCanvas = document.createElement('canvas');
  const text = new Texture(gl, { generateMipmaps: false });

  const uniforms = {
    uPhoto: { value: photo },
    uText: { value: text },
    uRes: { value: [1, 1] },
    uPhotoSize: { value: [1, 1] },
    uMouse: { value: [0.62, 0.38] },
    uLight: { value: 0 },
    uTime: { value: 0 },
    uDevelop: { value: reduced ? 1 : 0 },
    uFlash: { value: 0 },
    uScroll: { value: 0 },
  };
  const program = new Program(gl, { vertex, fragment, uniforms });
  const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

  const loaded = track(new Promise<void>((res) => {
    const im = new Image();
    im.decoding = 'async';
    im.onload = () => {
      photo.image = im;
      uniforms.uPhotoSize.value = [im.naturalWidth, im.naturalHeight];
      res();
    };
    im.onerror = () => res();
    im.src = src;
  }));
  const fontsReady = track(document.fonts.load('800 100px "Archivo Variable"').then(() => undefined));

  function drawName() {
    const w = gl.canvas.width, h = gl.canvas.height;
    textCanvas.width = w; textCanvas.height = h;
    const ctx = textCanvas.getContext('2d')!;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'center';
    try { (ctx as CanvasRenderingContext2D & { fontStretch: string }).fontStretch = 'expanded'; } catch { /* older engines */ }
    const lines = tall ? ['TANISHQ', 'SOOD'] : ['TANISHQ SOOD'];
    const maxW = w * (tall ? 0.9 : 0.94);
    let size = h;
    ctx.font = `800 ${size}px "Archivo Variable", Archivo, sans-serif`;
    const widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
    size = Math.min(size * (maxW / widest), h * (tall ? 0.16 : 0.3));
    ctx.font = `800 ${size}px "Archivo Variable", Archivo, sans-serif`;
    const lead = size * 0.86;
    const top = tall ? h * 0.2 : h * 0.2;
    lines.forEach((l, i) => ctx.fillText(l, w / 2, top + lead * (i + 1) - size * 0.08));
    text.image = textCanvas;
    text.needsUpdate = true;
  }

  function resize() {
    const r = host.getBoundingClientRect();
    renderer.setSize(r.width, r.height);
    uniforms.uRes.value = [gl.canvas.width, gl.canvas.height];
    fontsReady.then(drawName);
  }
  resize();
  new ResizeObserver(resize).observe(host);

  // pointer = handheld light; touch gets a slow drifting light instead
  const mouse = { x: 0.62, y: 0.38, tx: 0.62, ty: 0.38, light: 0, tlight: 0 };
  let lastMove = 0;
  if (finePointer) {
    section.addEventListener('pointermove', (e) => {
      const r = host.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
      mouse.tlight = 1;
      lastMove = performance.now();
    });
    section.addEventListener('pointerleave', () => { mouse.tlight = 0.25; });
  }

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(section);

  const t0 = performance.now();
  gsap.ticker.add(() => {
    if (!visible || document.hidden) return;
    const t = (performance.now() - t0) / 1000;
    if (!finePointer) {
      mouse.tx = 0.5 + Math.sin(t * 0.35) * 0.28;
      mouse.ty = 0.55 + Math.cos(t * 0.27) * 0.18;
      mouse.tlight = 0.75;
    } else if (performance.now() - lastMove > 2600) {
      mouse.tlight = Math.max(mouse.tlight - 0.004, 0.35);
    }
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;
    mouse.light += (mouse.tlight - mouse.light) * 0.05;
    uniforms.uMouse.value = [mouse.x, mouse.y];
    uniforms.uLight.value = mouse.light;
    uniforms.uTime.value = t;
    renderer.render({ scene: mesh });
  });

  ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: 'bottom top',
    scrub: true,
    onUpdate: (self) => { uniforms.uScroll.value = self.progress; },
  });

  section.classList.add('has-gl');
  Promise.all([loaded, ready]).then(() => {
    if (reduced) return;
    gsap.timeline()
      .set(uniforms.uFlash, { value: 1 })
      .to(uniforms.uFlash, { value: 0, duration: 1.1, ease: 'flash' }, 0)
      .to(uniforms.uDevelop, { value: 1, duration: 2.6, ease: 'power2.out' }, 0.05)
      .add(() => { mouse.tlight = finePointer ? 0.55 : 0.75; }, 0.6);
  });
}
