// Sample the supplied artwork on the projected room surfaces (both on roomMat and during the push-in/out film).
export function createWallArt(THREE, meta) {
  const slots = [
    ['poster_destress', 'interstellar'], ['poster_ball', 'the-truman-show'],
    ['poster_reset', 'vinland-saga'], ['drawing0', 'life-with-love'],
    ['drawing1', 'it-will-work-out'], ['drawing2', 'live-in-the-moment'],
    ['drawing3', 'touch-some-grass'], ['drawing4', 'learned-everything-for-free'],
  ];
  const PINS = {
    drawing0: [-0.1065, 1.9233],
    drawing1: [0.0256, 1.6633],
    drawing2: [0.4156, 1.4479],
    drawing3: [-0.7325, 1.3332],
    drawing4: [0.1467, 1.4224],
  };

  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const ready = { value: 0 };
  const loaded = Promise.all(slots.map(([, name], i) => new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      ctx.drawImage(image, (i % 4) * 512, Math.floor(i / 4) * 512, 512, 512);
      resolve(true);
    };
    image.onerror = () => resolve(false);
    image.src = '/room/art/' + name + '.jpg';
  }))).then((ok) => {
    if (ok.every(Boolean)) {
      texture.needsUpdate = true;
      ready.value = 1;
    }
  });

  const f = (n) => n.toFixed(6);
  // Leave the Cycles-rendered corner masking tape and push-pins untouched so they sit in front of the artwork.
  const fastenerGLSL = (slot, lo, hi, coord) => {
    if (slot.startsWith('poster_')) {
      return [
        `vec2 tl = ${coord} - vec2(${f(lo[0])}, ${f(hi[2])});`,
        `vec2 tr = ${coord} - vec2(${f(hi[0])}, ${f(hi[2])});`,
        `float uL = tl.x * 0.825336 + tl.y * 0.564642, vL = -tl.x * 0.564642 + tl.y * 0.825336;`,
        `float uR = tr.x * 0.825336 - tr.y * 0.564642, vR = tr.x * 0.564642 + tr.y * 0.825336;`,
        `float tapeL = smoothstep(0.0275, 0.0235, abs(uL)) * smoothstep(0.0115, 0.0080, abs(vL));`,
        `float tapeR = smoothstep(0.0275, 0.0235, abs(uR)) * smoothstep(0.0115, 0.0080, abs(vR));`,
        `float keep = max(tapeL, tapeR);`,
      ].join('\n');
    }
    const pin = PINS[slot];
    if (pin) return `float keep = smoothstep(0.0105, 0.0065, length(${coord} - vec2(${f(pin[0])}, ${f(pin[1])})));`;
    return 'float keep = 0.0;';
  };

  const shader = slots.map(([slot], i) => {
    const bounds = meta.hot[slot];
    if (!bounds) return '';
    const [lo, hi] = bounds;
    const y0 = lo[2], y1 = hi[2];
    const coord = 'vec2(vW.x, vW.y)';
    const surface = 'abs(vW.z + 0.796) < 0.025 && abs(n.z) > 0.65';
    return [
      '{',
      `vec2 q = (${coord} - vec2(${f(lo[0])},${f(y0)})) / vec2(${f(hi[0] - lo[0])},${f(y1 - y0)});`,
      `if (${surface} && q.x > -0.007 && q.x < 1.007 && q.y > -0.007 && q.y < 1.007) {`,
      `float edge = smoothstep(-0.007, 0.004, min(min(q.x,q.y), min(1.0-q.x,1.0-q.y)));`,
      fastenerGLSL(slot, lo, hi, coord),
      `vec2 cell = vec2(${(i % 4).toFixed(1)},${(2 - Math.floor(i / 4)).toFixed(1)});`,
      `vec2 uv = (cell + clamp(q, 0.004, 0.996)) / vec2(4.0, 3.0);`,
      `vec3 ink = texture2D(tArt, uv).rgb;`,
      `float light = 0.78 + 0.14 * clamp(vW.x + 0.8, 0.0, 1.4);`,
      `ink = ink * vec3(0.30, 0.215, 0.145) * light + vec3(0.006, 0.0035, 0.002);`,
      `col = mix(col, ink, edge * (1.0 - keep) * uArtReady);`,
      '}', '}',
    ].join('\n');
  }).join('\n');

  // 3D poster overlay planes used while the push-in/out film plays (occluded by depthOnly room meshes).
  const group = new THREE.Group();
  group.visible = false;
  slots.forEach(([slot], i) => {
    const bounds = meta.hot[slot];
    if (!bounds) return;
    const [lo, hi] = bounds;
    const w = hi[0] - lo[0], h = hi[2] - lo[2];
    const cx = (lo[0] + hi[0]) / 2, cy = (lo[2] + hi[2]) / 2;
    const geo = new THREE.PlaneGeometry(w * 1.014, h * 1.014);
    const mat = new THREE.ShaderMaterial({
      uniforms: { tArt: { value: texture }, uArtReady: ready },
      vertexShader: 'varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `
        uniform sampler2D tArt; uniform float uArtReady;
        varying vec2 vUv; varying vec3 vW;
        void main(){
          vec2 q = (vec2(vW.x, vW.y) - vec2(${f(lo[0])},${f(lo[2])})) / vec2(${f(w)},${f(h)});
          float edge = smoothstep(-0.007, 0.004, min(min(q.x, q.y), min(1.0 - q.x, 1.0 - q.y)));
          ${fastenerGLSL(slot, lo, hi, 'vec2(vW.x, vW.y)')}
          vec2 cell = vec2(${(i % 4).toFixed(1)}, ${(2 - Math.floor(i / 4)).toFixed(1)});
          vec2 uv = (cell + clamp(q, 0.004, 0.996)) / vec2(4.0, 3.0);
          vec3 ink = texture2D(tArt, uv).rgb;
          float light = 0.78 + 0.14 * clamp(vW.x + 0.8, 0.0, 1.4);
          ink = ink * vec3(0.30, 0.215, 0.145) * light + vec3(0.006, 0.0035, 0.002);
          float a = edge * (1.0 - keep) * uArtReady;
          if (a < 0.01) discard;
          gl_FragColor = vec4(ink, a);
        }`,
      transparent: true, depthTest: true, depthWrite: false, toneMapped: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cx, cy, -0.7935);
    mesh.renderOrder = 2;
    group.add(mesh);
  });

  return { texture, ready, shader, loaded, group };
}
