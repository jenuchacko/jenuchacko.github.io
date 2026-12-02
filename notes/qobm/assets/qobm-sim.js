/* qOBM course — tiny simulation toolkit shared by lessons.
 * Images are Float32Array of length n*n, row-major (index = y*n + x).
 *
 *   QOBM.rng(seed)                 -> seeded uniform RNG
 *   QOBM.randn(rng)                -> standard normal sample
 *   QOBM.phantom(n, seed)          -> { phase, absorb }  synthetic "tissue": cells with nuclei + an absorbing vessel
 *   QOBM.grad(img, n, 'x'|'y')     -> central-difference gradient
 *   QOBM.draw(canvas, img, n, opts)-> render; opts {min, max, cmap: 'gray'|'div'}
 *
 * Later lessons will add: fft2/ifft2, phase OTF models, Tikhonov inversion.
 */
(function () {
  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function randn(r) {
    let u = 0, v = 0;
    while (u === 0) u = r();
    while (v === 0) v = r();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  // Synthetic tissue: phase (radians) from cells (cytoplasm + brighter nucleus + nucleolus),
  // absorption map (transmission factor 0..1) with a dark diagonal vessel and a few dark blood cells.
  function phantom(n, seed) {
    const r = rng(seed || 7);
    const phase = new Float32Array(n * n);
    const absorb = new Float32Array(n * n).fill(1);
    const cells = [];
    for (let k = 0; k < 14; k++) {
      cells.push({ x: r() * n, y: r() * n, rc: n * (0.06 + 0.04 * r()), rn: n * (0.025 + 0.015 * r()),
        dx: (r() - 0.5) * n * 0.02, dy: (r() - 0.5) * n * 0.02 });
    }
    const g = (d2, s) => Math.exp(-d2 / (2 * s * s));
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let p = 0;
      for (const c of cells) {
        const dx = x - c.x, dy = y - c.y, d2 = dx * dx + dy * dy;
        p += 0.25 * g(d2, c.rc);                                   // cytoplasm
        const nx = x - c.x - c.dx, ny = y - c.y - c.dy;
        p += 0.45 * g(nx * nx + ny * ny, c.rn);                     // nucleus
        p += 0.25 * g(nx * nx + ny * ny, c.rn * 0.3);               // nucleolus
      }
      phase[y * n + x] = p;
      // vessel: band along y = 0.8x + offset
      const dist = Math.abs(y - (0.8 * x + n * 0.05)) / Math.sqrt(1.64);
      let a = 1 - 0.55 * Math.exp(-(dist * dist) / (2 * (n * 0.045) ** 2));
      absorb[y * n + x] = a;
    }
    // a few dark spots (blood cells) inside the vessel
    for (let k = 0; k < 6; k++) {
      const t = 0.15 + 0.12 * k, cx = t * n, cy = 0.8 * cx + n * 0.05;
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const d2 = (x - cx) ** 2 + (y - cy) ** 2;
        absorb[y * n + x] *= 1 - 0.35 * g(d2, n * 0.018);
      }
    }
    return { phase, absorb };
  }

  function grad(img, n, axis) {
    const out = new Float32Array(n * n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let a, b;
      if (axis === 'x') { a = img[y * n + Math.min(n - 1, x + 1)]; b = img[y * n + Math.max(0, x - 1)]; }
      else { a = img[Math.min(n - 1, y + 1) * n + x]; b = img[Math.max(0, y - 1) * n + x]; }
      out[y * n + x] = (a - b) / 2;
    }
    return out;
  }

  function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
  }

  function draw(canvas, img, n, opts) {
    opts = opts || {};
    const min = opts.min ?? Math.min(...img), max = opts.max ?? Math.max(...img);
    canvas.width = n; canvas.height = n;
    const ctx = canvas.getContext('2d');
    const im = ctx.createImageData(n, n);
    for (let i = 0; i < n * n; i++) {
      let t = (img[i] - min) / (max - min || 1);
      t = Math.max(0, Math.min(1, t));
      let R, G, B;
      if (opts.cmap === 'div') {           // blue - white - red, for signed gradients
        if (t < 0.5) { const s = t / 0.5; R = 40 + 215 * s; G = 90 + 165 * s; B = 160 + 95 * s; }
        else { const s = (t - 0.5) / 0.5; R = 255 - 40 * s; G = 255 - 190 * s; B = 255 - 215 * s; }
      } else { R = G = B = 255 * t; }
      im.data[4 * i] = R; im.data[4 * i + 1] = G; im.data[4 * i + 2] = B; im.data[4 * i + 3] = 255;
    }
    ctx.putImageData(im, 0, 0);
  }

  window.QOBM = { rng, randn, phantom, grad, draw, cssVar };
})();
