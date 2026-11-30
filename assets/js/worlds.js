/* Atlas · signature interactions for case-study worlds.
   Each world gets one: Nightmare = flashlight in the dark, Park 100 = harbor water that ripples.
   Respects reduced motion; falls back to the plain film if anything is unsupported. */
(function () {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function hint(world, text) {
    const h = document.createElement("span");
    h.className = "world-hint label"; h.textContent = text;
    world.append(h);
    const hide = () => h.classList.add("gone");
    world.addEventListener("pointermove", hide, { once: true });
    world.addEventListener("touchstart", hide, { once: true, passive: true });
    setTimeout(hide, 6000);
  }
  const touchy = matchMedia("(hover: none)").matches;

  // ---------- Flashlight: the scene is dark; your cursor (or finger) is the light ----------
  function flashlight(world) {
    const media = world.querySelector(".hero-media");
    const dark = document.createElement("div");
    dark.className = "world-dark"; dark.setAttribute("aria-hidden", "true");
    media.append(dark);
    let tx = 0.5, ty = 0.45, x = 0.5, y = 0.45, last = 0, t0 = performance.now();
    const set = (cx, cy) => {
      const r = media.getBoundingClientRect();
      tx = (cx - r.left) / r.width; ty = (cy - r.top) / r.height; last = performance.now();
    };
    world.addEventListener("pointermove", (e) => set(e.clientX, e.clientY));
    world.addEventListener("touchmove", (e) => { const t = e.touches[0]; if (t) set(t.clientX, t.clientY); }, { passive: true });
    function frame(now) {
      if (now - last > 2600) { // idle: the light wanders, like someone searching the dark
        const s = (now - t0) / 1000;
        tx = 0.5 + 0.32 * Math.sin(s * 0.45); ty = 0.48 + 0.18 * Math.sin(s * 0.8 + 1);
      }
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      const flick = Math.random() < 0.025 ? 0.7 + Math.random() * 0.2 : 1; // the bulb stutters now and then
      const rect = media.getBoundingClientRect();
      const r = Math.max(rect.width, rect.height) * (touchy ? 0.26 : 0.2) * flick;
      dark.style.setProperty("--x", (x * 100).toFixed(2) + "%");
      dark.style.setProperty("--y", (y * 100).toFixed(2) + "%");
      dark.style.setProperty("--r", r.toFixed(0) + "px");
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    hint(world, touchy ? "Drag to look around" : "Move to look around");
  }

  // ---------- Water: the harbor ripples wherever you move ----------
  function water(world) {
    const media = world.querySelector(".hero-media");
    const video = media.querySelector("video");
    const canvas = document.createElement("canvas");
    canvas.className = "world-gl"; canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: false });
    if (!gl || !video) return;
    media.append(canvas);

    const GW = 192, GH = 108; // ripple grid
    let a = new Float32Array(GW * GH), b = new Float32Array(GW * GH);
    const bytes = new Uint8Array(GW * GH * 4);

    const vs = `attribute vec2 p; varying vec2 v; void main(){ v = p*0.5+0.5; v.y = 1.0-v.y; gl_Position = vec4(p,0.,1.); }`;
    const fs = `precision mediump float; varying vec2 v;
      uniform sampler2D vid; uniform sampler2D h; uniform vec2 scale; uniform vec2 px;
      float H(vec2 q){ return texture2D(h,q).r*2.0-1.0; }
      void main(){
        float l=H(v-vec2(px.x,0.)), r=H(v+vec2(px.x,0.)), u=H(v-vec2(0.,px.y)), d=H(v+vec2(0.,px.y));
        vec2 g = vec2(r-l, d-u);
        vec2 uv = (v-0.5)*scale+0.5 + g*0.022;
        vec3 c = texture2D(vid, clamp(uv,0.001,0.999)).rgb;
        float spec = pow(max(0., dot(normalize(vec3(-g*6.0,1.)), normalize(vec3(-0.4,-0.5,1.)))), 40.);
        c += spec*0.35*smoothstep(0.0,0.15,length(g));
        gl_FragColor = vec4(c,1.);
      }`;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = (unit) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    const tVid = tex(0), tH = tex(1);
    gl.uniform1i(gl.getUniformLocation(prog, "vid"), 0);
    gl.uniform1i(gl.getUniformLocation(prog, "h"), 1);
    const uScale = gl.getUniformLocation(prog, "scale");
    gl.uniform2f(gl.getUniformLocation(prog, "px"), 1 / GW, 1 / GH);

    function size() {
      const r = media.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      const va = (video.videoWidth || 16) / (video.videoHeight || 9), ca = r.width / r.height; // cover fit, like the film
      gl.uniform2f(uScale, ca > va ? 1 : ca / va, ca > va ? va / ca : 1);
    }
    addEventListener("resize", size);

    function drop(gx, gy, rad, str) {
      for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) {
        const X = gx + i, Y = gy + j; if (X < 1 || Y < 1 || X >= GW - 1 || Y >= GH - 1) continue;
        const d = Math.sqrt(i * i + j * j); if (d > rad) continue;
        a[Y * GW + X] += str * (Math.cos(d / rad * Math.PI) * 0.5 + 0.5);
      }
    }
    let lx = -1, ly = -1;
    const stir = (cx, cy) => {
      const r = media.getBoundingClientRect();
      const gx = Math.round((cx - r.left) / r.width * GW), gy = Math.round((cy - r.top) / r.height * GH);
      if (gx === lx && gy === ly) return; lx = gx; ly = gy;
      drop(gx, gy, 3, 0.45);
    };
    world.addEventListener("pointermove", (e) => stir(e.clientX, e.clientY));
    world.addEventListener("pointerdown", (e) => { const r = media.getBoundingClientRect(); drop(Math.round((e.clientX - r.left) / r.width * GW), Math.round((e.clientY - r.top) / r.height * GH), 6, 1.6); });
    world.addEventListener("touchmove", (e) => { const t = e.touches[0]; if (t) stir(t.clientX, t.clientY); }, { passive: true });

    let started = false, visible = true;
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(world);
    function step() {
      for (let y = 1; y < GH - 1; y++) for (let x = 1; x < GW - 1; x++) {
        const i = y * GW + x;
        b[i] = ((a[i - 1] + a[i + 1] + a[i - GW] + a[i + GW]) * 0.5 - b[i]) * 0.975;
      }
      const t = a; a = b; b = t;
      if (Math.random() < 0.03) drop(2 + (Math.random() * (GW - 4)) | 0, 2 + (Math.random() * (GH - 4)) | 0, 2, 0.35); // a light breeze
    }
    function frame() {
      requestAnimationFrame(frame);
      if (!visible || video.readyState < 2) return;
      if (!started) { started = true; size(); media.classList.add("gl-on"); }
      step();
      for (let i = 0; i < GW * GH; i++) { const v = Math.max(-1, Math.min(1, a[i])); bytes[i * 4] = (v * 0.5 + 0.5) * 255; }
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tH);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, GW, GH, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tVid);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video); } catch (_) { return; }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    requestAnimationFrame(frame);
    hint(world, touchy ? "Touch the water" : "Move across the water");
  }


  // ---------- Shared: a canvas laid over the hero, sized to it ----------
  function overlay(world) {
    const media = world.querySelector(".hero-media");
    const c = document.createElement("canvas"); c.className = "world-fx"; c.setAttribute("aria-hidden", "true");
    media.append(c);
    const ctx = c.getContext("2d"); let W = 0, H = 0, dpr = 1;
    const fit = () => { const r = media.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit(); addEventListener("resize", fit);
    const m = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0 };
    const move = (cx, cy) => { const r = media.getBoundingClientRect(); const x = cx - r.left, y = cy - r.top; m.vx = x - (m.x < -999 ? x : m.x); m.vy = y - (m.y < -999 ? y : m.y); m.x = x; m.y = y; m.t = performance.now(); };
    world.addEventListener("pointermove", (e) => move(e.clientX, e.clientY));
    world.addEventListener("touchmove", (e) => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });
    let visible = true; new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(world);
    return { c, ctx, m, size: () => ({ W, H }), loop(fn) { const f = (now) => { requestAnimationFrame(f); if (visible) fn(now); }; requestAnimationFrame(f); } };
  }

  // ---------- Particles that drift and get pushed around by your cursor (tea leaves, snow) ----------
  function drift(world, kind) {
    const o = overlay(world), { ctx, m } = o;
    const leaves = kind === "leaves";
    const count = Math.round((touchy ? 0.55 : 1) * (leaves ? 55 : 140));
    const pal = leaves ? ["#4f5c2f", "#5f6b36", "#3d4824", "#6b7340", "#7a6a3a"] : ["#ffffff", "#f3e3c2", "#e9c46a", "#ffffff", "#c9302c"];
    const P = []; const rnd = (a, b) => a + Math.random() * (b - a);
    const spawn = (p, top) => { const { W, H } = o.size(); p.x = rnd(0, W); p.y = top ? rnd(-H * 0.2, -10) : rnd(0, H); p.vx = 0; p.vy = 0;
      p.s = leaves ? rnd(9, 17) : rnd(1.2, 3.6); p.r = rnd(0, 6.28); p.vr = rnd(-0.02, 0.02); p.fall = leaves ? rnd(0.25, 0.6) : rnd(0.35, 1.0);
      p.sway = rnd(0.4, 1.4); p.ph = rnd(0, 6.28); p.col = pal[(Math.random() * pal.length) | 0]; return p; };
    for (let i = 0; i < count; i++) P.push(spawn({}, false));
    o.loop((now) => {
      const { W, H } = o.size(); ctx.clearRect(0, 0, W, H);
      const active = now - m.t < 120, R = leaves ? 150 : 170;
      for (const p of P) {
        const dx = p.x - m.x, dy = p.y - m.y, d2 = dx * dx + dy * dy;
        if (active && d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) * (leaves ? 2.2 : 1.6);
          p.vx += dx / d * f + m.vx * 0.04; p.vy += dy / d * f + m.vy * 0.04; p.vr += (Math.random() - 0.5) * 0.06; }
        p.vx *= 0.93; p.vy *= 0.93;
        p.x += p.vx + Math.sin(now / 1000 * p.sway + p.ph) * (leaves ? 0.45 : 0.3);
        p.y += p.vy + p.fall; p.r += p.vr; p.vr *= 0.98;
        if (p.y > H + 20 || p.x < -40 || p.x > W + 40) spawn(p, true);
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        if (leaves) { ctx.fillStyle = p.col; ctx.globalAlpha = 0.95; ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 2; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.38, 0, 0, 6.283); ctx.fill();
          ctx.strokeStyle = "rgba(30,34,16,.55)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(-p.s, 0); ctx.lineTo(p.s, 0); ctx.stroke(); }
        else { ctx.globalAlpha = 0.85; ctx.fillStyle = p.col; ctx.shadowColor = p.col; ctx.shadowBlur = 6; ctx.beginPath(); ctx.arc(0, 0, p.s, 0, 6.283); ctx.fill(); }
        ctx.restore();
      }
    });
    hint(world, leaves ? (touchy ? "Drag through the leaves" : "Move through the leaves") : (touchy ? "Drag through the snow" : "Move through the snow"));
  }

  // ---------- Pour: amber bourbon rises as you scroll; its surface follows your cursor ----------
  function pour(world) {
    const o = overlay(world), { ctx, m } = o; o.c.classList.add("fx-pour");
    let level = 0.06, lx = 0.5;
    o.loop((now) => {
      const { W, H } = o.size(); ctx.clearRect(0, 0, W, H);
      const r = world.getBoundingClientRect(), p = Math.min(1, Math.max(0, -r.top / (r.height * 0.8)));
      level += ((0.06 + p * 0.6) - level) * 0.08;
      if (m.x > -999) lx += (m.x / W - lx) * 0.06;
      const y0 = H * (1 - level), t = now / 1000, near = now - m.t < 400 ? 1 : 0.35;
      const g = ctx.createLinearGradient(0, y0 - 30, 0, H);
      g.addColorStop(0, "rgba(226,140,40,.75)"); g.addColorStop(0.3, "rgba(190,96,18,.82)"); g.addColorStop(1, "rgba(110,46,6,.9)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 8) { const k = Math.exp(-Math.pow((x / W - lx) * 4, 2));
        const y = y0 + Math.sin(x / 90 + t * 1.6) * 5 + Math.sin(x / 37 - t * 2.3) * 2.5 - k * 26 * near * (0.6 + 0.4 * Math.sin(t * 3)); ctx.lineTo(x, y); }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,214,150,.55)"; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let x = 0; x <= W; x += 8) { const k = Math.exp(-Math.pow((x / W - lx) * 4, 2));
        const y = y0 + Math.sin(x / 90 + t * 1.6) * 5 + Math.sin(x / 37 - t * 2.3) * 2.5 - k * 26 * near * (0.6 + 0.4 * Math.sin(t * 3)); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.stroke();
      for (let i = 0; i < 14; i++) { const bx = ((i * 137.5) % 100) / 100 * W, by = H - ((t * 40 + i * 53) % (H * level)); ctx.fillStyle = "rgba(255,220,160,.35)"; ctx.beginPath(); ctx.arc(bx, by, 1.6 + (i % 3), 0, 6.283); ctx.fill(); }
    });
    hint(world, "Scroll to pour");
  }

  // ---------- Trail: your cursor draws (chalk on campus, or a stitch of thread) and it fades ----------
  function trail(world, kind) {
    const o = overlay(world), { ctx, m } = o; const pts = []; let lx = null, ly = null;
    const stitch = kind === "stitch";
    o.loop((now) => {
      const { W, H } = o.size();
      if (m.x > -999 && (lx === null || Math.hypot(m.x - lx, m.y - ly) > (stitch ? 9 : 4))) { pts.push({ x: m.x, y: m.y, t: now }); lx = m.x; ly = m.y; }
      while (pts.length && now - pts[0].t > (stitch ? 2600 : 2200)) pts.shift();
      ctx.clearRect(0, 0, W, H);
      for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if (b.t - a.t > 160) continue;
        const life = 1 - (now - b.t) / (stitch ? 2600 : 2200);
        if (stitch) { ctx.strokeStyle = `rgba(214,170,74,${(life * 0.95).toFixed(3)})`; ctx.lineWidth = 3; ctx.lineCap = "round";
          if (i % 2) { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
          ctx.fillStyle = `rgba(20,14,10,${(life * 0.5).toFixed(3)})`; ctx.beginPath(); ctx.arc(b.x, b.y, 1.4, 0, 6.283); ctx.fill(); }
        else { ctx.strokeStyle = `rgba(245,242,232,${(life * 0.8).toFixed(3)})`; ctx.lineWidth = 5; ctx.lineCap = "round";
          ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(a.x + (Math.random() - .5), a.y + (Math.random() - .5)); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]); }
      }
    });
    hint(world, stitch ? (touchy ? "Drag to stitch" : "Move to stitch") : (touchy ? "Drag to write in chalk" : "Move to write in chalk"));
  }


  // ---------- Curtain: red velvet drapes with a gold R close over the House; you part them ----------
  function curtain(world) {
    const o = overlay(world), { ctx, m } = o;
    let open = 0, target = 0, nudged = 0;
    const touchOpen = () => { target = 1; };
    world.addEventListener("pointerdown", touchOpen); world.addEventListener("touchstart", touchOpen, { passive: true });
    function panel(x0, w, W, H, side, t, lean) {
      const folds = 9, fw = w / folds;
      for (let i = 0; i < folds; i++) {
        const fx = x0 + i * fw, sway = Math.sin(t * 0.9 + i * 0.7) * 2 + lean * (side < 0 ? (i / folds) : (1 - i / folds));
        const g = ctx.createLinearGradient(fx, 0, fx + fw, 0);
        g.addColorStop(0, "#3e0508"); g.addColorStop(0.35, "#8e0f17"); g.addColorStop(0.55, "#b5161f"); g.addColorStop(0.8, "#6a0a10"); g.addColorStop(1, "#2a0306");
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(fx, 0); ctx.lineTo(fx + fw + 1, 0);
        ctx.quadraticCurveTo(fx + fw + sway, H * 0.6, fx + fw + sway * 1.6 + 1, H); ctx.lineTo(fx + sway * 1.6, H);
        ctx.quadraticCurveTo(fx + sway, H * 0.6, fx, 0); ctx.fill();
      }
      const sh = ctx.createLinearGradient(0, 0, 0, H); sh.addColorStop(0, "rgba(0,0,0,.35)"); sh.addColorStop(0.15, "rgba(0,0,0,0)"); sh.addColorStop(0.85, "rgba(0,0,0,0)"); sh.addColorStop(1, "rgba(0,0,0,.45)");
      ctx.fillStyle = sh; ctx.fillRect(x0, 0, w, H);
      ctx.fillStyle = "rgba(201,160,80,.9)"; ctx.fillRect(x0, H * 0.985, w, H * 0.015); // gold hem
    }
    o.loop((now) => {
      const { W, H } = o.size(), t = now / 1000;
      const r = world.getBoundingClientRect(), sp = Math.min(1, Math.max(0, -r.top / (r.height * 0.35)));
      if (now - m.t < 150 && m.x > -999) { nudged = Math.min(1, nudged + 0.03); }
      target = Math.max(target, nudged * 0.9, sp);
      if (now > 7000 + (world._t0 || (world._t0 = now)) && target < 1) target = Math.min(1, target + 0.004); // opens on its own after a while
      open += (target - open) * 0.05;
      ctx.clearRect(0, 0, W, H);
      if (open > 0.995) return;
      const ease = 1 - Math.pow(1 - open, 2), half = W / 2, w = half * (1 - ease * 0.86) + 2;
      const lean = m.x > -999 && now - m.t < 400 ? (m.x / W - 0.5) * 30 : 0;
      panel(0, w, W, H, -1, t, lean); panel(W - w, w, W, H, 1, t, lean);
      if (open < 0.25) { // the gold R where the drapes meet
        ctx.globalAlpha = 1 - open * 4; ctx.fillStyle = "#d9b469"; ctx.font = `italic ${Math.round(Math.min(W, H) * 0.16)}px Gloock, Georgia, serif`;
        ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 18; ctx.fillText("R", half, H * 0.42);
        ctx.shadowBlur = 0; ctx.globalAlpha = 1;
      }
    });
    hint(world, touchy ? "Tap to open the House" : "Move to part the curtains");
  }

  // ---------- Bourbon: your cursor pours. A stream falls into a glass that fills as you go ----------
  function bourbon(world) {
    const o = overlay(world), { ctx, m } = o; o.c.classList.add("fx-pour");
    let level = 0.04, holding = false, poured = 0, shown = false; const drops = [];
    const line = document.createElement("p"); line.className = "pour-line"; line.textContent = "A bourbon, in the hands of Atlanta's creatives.";
    world.querySelector(".hero-media").append(line);
    world.addEventListener("pointerdown", () => holding = true); addEventListener("pointerup", () => holding = false);
    world.addEventListener("touchstart", () => holding = true, { passive: true }); addEventListener("touchend", () => holding = false);
    const surf = (x, W, y0, t) => y0 + Math.sin(x / 90 + t * 1.6) * 4 + Math.sin(x / 37 - t * 2.3) * 2;
    o.loop((now) => {
      const { W, H } = o.size(), t = now / 1000;
      const pouring = m.x > -999 && (now - m.t < 250 || holding);
      const r = world.getBoundingClientRect(), sp = Math.min(1, Math.max(0, -r.top / (r.height * 0.8)));
      if (pouring) level = Math.min(0.62, level + (holding ? 0.0016 : 0.0007));
      level = Math.max(level, 0.04 + sp * 0.5);
      const y0 = H * (1 - level);
      if (pouring) poured += 1 / 60;
      if (!shown && (poured > 0.8 || sp > 0.08)) { shown = true; line.classList.add("on"); }
      if (shown) {
        const media = world.querySelector(".hero-media").getBoundingClientRect(), row = world.querySelector(".hero-row");
        const titleTop = row ? row.getBoundingClientRect().top - media.top : H * 0.8;
        const top = Math.max(H * 0.2, titleTop - line.offsetHeight - 28);
        line.style.top = top + "px";
        line.classList.toggle("in-pour", y0 < top + line.offsetHeight * 0.5);
      }
      ctx.clearRect(0, 0, W, H);
      // pool
      const g = ctx.createLinearGradient(0, y0 - 20, 0, H);
      g.addColorStop(0, "rgba(226,140,40,.78)"); g.addColorStop(0.3, "rgba(186,92,16,.85)"); g.addColorStop(1, "rgba(100,40,5,.92)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 8) { const d = pouring ? Math.exp(-Math.pow((x - m.x) / 40, 2)) : 0; ctx.lineTo(x, surf(x, W, y0, t) + d * (6 + Math.sin(t * 20) * 3)); }
      ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      // the stream
      if (pouring && m.y < y0) {
        const sw = holding ? 9 : 6, sg = ctx.createLinearGradient(m.x - sw, 0, m.x + sw, 0);
        sg.addColorStop(0, "rgba(140,60,10,.85)"); sg.addColorStop(0.45, "rgba(240,170,70,.95)"); sg.addColorStop(1, "rgba(140,60,10,.85)");
        ctx.fillStyle = sg; ctx.beginPath(); ctx.moveTo(m.x - sw * 0.6, m.y);
        for (let y = m.y; y <= y0; y += 12) ctx.lineTo(m.x - sw * (0.6 + (y - m.y) / H * 0.5) + Math.sin(y / 18 + t * 12) * 1.2, y);
        for (let y = y0; y >= m.y; y -= 12) ctx.lineTo(m.x + sw * (0.6 + (y - m.y) / H * 0.5) + Math.sin(y / 18 + t * 12) * 1.2, y);
        ctx.fill();
        for (let k = 0; k < (holding ? 3 : 2); k++) drops.push({ x: m.x, y: y0, vx: (Math.random() - 0.5) * 4, vy: -Math.random() * 4 - 1, life: 1 });
      }
      for (let i = drops.length - 1; i >= 0; i--) { const d = drops[i]; d.vy += 0.25; d.x += d.vx; d.y += d.vy; d.life -= 0.035;
        if (d.life <= 0 || d.y > y0 + 8) { drops.splice(i, 1); continue; }
        ctx.fillStyle = `rgba(240,170,70,${d.life.toFixed(2)})`; ctx.beginPath(); ctx.arc(d.x, d.y, 2.4, 0, 6.283); ctx.fill(); }
      ctx.strokeStyle = "rgba(255,214,150,.6)"; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let x = 0; x <= W; x += 8) { const y = surf(x, W, y0, t); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    });
    hint(world, touchy ? "Touch and hold to pour" : "Move to pour. Hold to pour faster");
  }

  // ---------- Stickers: click to slap campus patches on the page, like a laptop lid ----------
  function stickers(world) {
    const o = overlay(world), { ctx } = o; const placed = [];
    const designs = [
      { t: "THIRD\nSEMESTER", bg: "#111", fg: "#f2efe6", shape: "round" },
      { t: "1867", bg: "#7a1424", fg: "#f4e9d8", shape: "round" },
      { t: "MECCA", bg: "#1b2a55", fg: "#e8352d", shape: "pill" },
      { t: "HOUSE", bg: "#f2efe6", fg: "#7a1424", shape: "pill" },
      { t: "FAMU\n1887", bg: "#e46d1c", fg: "#0f4d2c", shape: "shield" },
      { t: "HU", bg: "#e8352d", fg: "#fff", shape: "shield" },
      { t: "★", bg: "#7a1424", fg: "#f2efe6", shape: "round" },
      { t: "C/O\n'19", bg: "#f2efe6", fg: "#1b2a55", shape: "round" },
      { t: "DOES WHAT\nONCE DID\nNOT EXIST", bg: "#111", fg: "#e9c46a", shape: "pill" }
    ];
    let next = 0;
    const stick = (x, y) => { placed.push({ x, y, d: designs[next++ % designs.length], rot: (Math.random() - 0.5) * 0.6, s: 0, born: performance.now() }); if (placed.length > 26) placed.shift(); };
    const at = (e) => { const r = world.querySelector(".hero-media").getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    world.addEventListener("click", (e) => { if (e.target.closest("a,button")) return; stick(...at(e)); });
    setTimeout(() => { const { W, H } = o.size(); stick(W * 0.22, H * 0.3); setTimeout(() => stick(W * 0.78, H * 0.38), 350); setTimeout(() => stick(W * 0.66, H * 0.2), 700); }, 900);
    function shape(d, R) {
      ctx.beginPath();
      if (d.shape === "round") ctx.arc(0, 0, R, 0, 6.283);
      else if (d.shape === "pill") { const w = R * 1.7, h = R * 0.85; ctx.roundRect ? ctx.roundRect(-w, -h, w * 2, h * 2, h) : ctx.rect(-w, -h, w * 2, h * 2); }
      else { ctx.moveTo(-R, -R * 0.9); ctx.lineTo(R, -R * 0.9); ctx.lineTo(R, R * 0.2); ctx.quadraticCurveTo(R * 0.6, R * 0.9, 0, R * 1.1); ctx.quadraticCurveTo(-R * 0.6, R * 0.9, -R, R * 0.2); ctx.closePath(); }
    }
    o.loop((now) => {
      const { W, H } = o.size(); ctx.clearRect(0, 0, W, H);
      const R = Math.max(34, Math.min(W, H) * 0.075);
      for (const p of placed) {
        const age = (now - p.born) / 1000; p.s = age < 0.35 ? 1.25 - Math.cos(age / 0.35 * Math.PI) * 0.25 - 0.25 * (age / 0.35) : 1;
        const sc = Math.min(1.2, age / 0.12) * p.s;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(sc, sc);
        ctx.shadowColor = "rgba(0,0,0,.4)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
        ctx.fillStyle = "#fff"; shape(p.d, R + 5); ctx.fill(); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
        ctx.fillStyle = p.d.bg; shape(p.d, R); ctx.fill();
        const lines = p.d.t.split("\n"), fs = R * (lines.length > 2 ? 0.3 : lines.length > 1 ? 0.42 : p.d.t.length > 4 ? 0.48 : 0.62);
        let f2 = fs; ctx.font = `700 ${f2}px Jost, Futura, sans-serif`;
        const maxW = (p.d.shape === "pill" ? R * 3.1 : R * 1.55), widest = Math.max(...lines.map((l) => ctx.measureText(l).width));
        if (widest > maxW) { f2 = fs * maxW / widest; ctx.font = `700 ${f2}px Jost, Futura, sans-serif`; }
        ctx.fillStyle = p.d.fg; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        lines.forEach((l, i) => ctx.fillText(l, 0, (i - (lines.length - 1) / 2) * f2 * 1.08));
        ctx.restore();
      }
    });
    hint(world, touchy ? "Tap to stick a patch" : "Click to stick a patch");
  }


  // ---------- Ornament: a red glass bauble you carry over the film; it shows the world through curved glass ----------
  function ornament(world) {
    const media = world.querySelector(".hero-media"), video = media.querySelector("video");
    const canvas = document.createElement("canvas"); canvas.className = "world-gl"; canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl", { premultipliedAlpha: false, antialias: true });
    if (!gl || !video) return; media.append(canvas);
    const mark = document.createElement("span"); mark.className = "orn-r"; mark.textContent = "R"; mark.setAttribute("aria-hidden", "true"); media.append(mark);
    const vs = `attribute vec2 p; varying vec2 v; void main(){ v = p*0.5+0.5; v.y = 1.0-v.y; gl_Position = vec4(p,0.,1.); }`;
    const fs = `precision mediump float; varying vec2 v;
      uniform sampler2D vid; uniform vec2 scale; uniform vec2 c; uniform float r; uniform float aspect; uniform float t; uniform float tilt;
      vec3 film(vec2 q){ return texture2D(vid, clamp((q-0.5)*scale+0.5, 0.001, 0.999)).rgb; }
      vec2 rot(vec2 p, float a){ float s=sin(a), co=cos(a); return vec2(co*p.x - s*p.y, s*p.x + co*p.y); }
      void main(){
        vec2 d = (v - c) * vec2(aspect, 1.0);
        vec2 dl = rot(d, -tilt);                    // ornament-local coords (y down)
        float dist = length(d);
        vec3 col = film(v);
        // soft contact shadow, offset away from the light (top-left)
        float shd = smoothstep(r*1.45, r*0.75, length(d - vec2(0.022, 0.03)));
        col *= 1.0 - shd*0.42;
        // thread from the loop up out of frame
        vec2 top = rot(vec2(0.0, -r*1.32), tilt);
        float along = clamp(-(d.y - top.y), 0.0, 10.0);
        vec2 dir = normalize(rot(vec2(0.0,-1.0), tilt));
        vec2 rel = d - top; float across = abs(rel.x*dir.y - rel.y*dir.x);
        float thread = step(0.0, -rel.y) * smoothstep(0.0022, 0.0006, across);
        col = mix(col, vec3(0.78,0.62,0.32), thread*0.85);
        // cap (ridged metal) and wire loop
        vec2 cp = dl - vec2(0.0, -r*1.02);
        float capW = r*0.2, capH = r*0.13;
        if (abs(cp.x) < capW && cp.y > -capH && cp.y < capH*0.9) {
          float u = cp.x / capW;
          vec3 metal = mix(vec3(0.42,0.3,0.1), vec3(1.0,0.9,0.62), pow(1.0-abs(u+0.25),2.0));
          metal *= 0.75 + 0.25*sin(cp.x/r*95.0);   // ridges
          metal *= 0.8 + 0.2*smoothstep(capH*0.9, -capH, cp.y);
          col = metal;
        }
        vec2 lp = dl - vec2(0.0, -r*1.24); float ring = abs(length(lp*vec2(1.0,0.8)) - r*0.075);
        col = mix(col, vec3(0.85,0.7,0.38), smoothstep(r*0.018, r*0.006, ring) * step(lp.y, r*0.03));
        if (dist < r) {
          float k = dist / r; float z = sqrt(max(0.0, 1.0 - k*k));
          vec3 N = vec3(dl / r, z);
          // mirrored glass: reflects the whole scene, curved and compressed
          vec2 env = vec2(0.5) + rot(N.xy, tilt) * (1.05 / (1.0 + 1.6*z)) * vec2(1.0/aspect*1.5, 1.0);
          vec3 refl = film(env);
          vec3 L = normalize(vec3(-0.45, -0.6, 0.65));
          float diff = clamp(dot(N, L), 0.0, 1.0);
          vec3 base = vec3(0.55, 0.02, 0.04) * (0.25 + 0.95*diff);
          float fres = 0.28 + 0.72*pow(1.0 - z, 3.0);
          vec3 g = base + refl * vec3(0.95, 0.26, 0.22) * (0.35 + 0.65*fres);
          g = mix(g, refl * vec3(1.05,0.75,0.7), pow(1.0 - z, 4.0) * 0.6);   // grazing edge goes mirror-like
          vec3 Hh = normalize(L + vec3(0.0,0.0,1.0));
          g += vec3(1.0, 0.96, 0.9) * pow(max(dot(N, Hh), 0.0), 140.0) * 1.6;  // sharp key light
          g += vec3(1.0, 0.85, 0.7) * pow(max(dot(N, Hh), 0.0), 18.0) * 0.12;  // soft bloom
          g += vec3(1.0, 0.8, 0.6) * pow(max(dot(N, normalize(vec3(0.55, 0.45, 0.7))), 0.0), 60.0) * 0.18; // small fill glint
          g *= 0.92 + 0.08*fract(sin(dot(floor(v*900.0), vec2(12.9898,78.233)))*43758.5453); // a little texture
          float edge = smoothstep(r, r*0.988, dist);
          col = mix(col, g, edge);
        }
        gl_FragColor = vec4(col, 1.0);
      }`;
    const sh = (ty, src) => { const o = gl.createShader(ty); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); mark.remove(); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
    [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
    const U = (n) => gl.getUniformLocation(prog, n);
    let W = 1, H = 1;
    function size() { const r = media.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5); W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height);
      const va = (video.videoWidth || 16) / (video.videoHeight || 9), ca = W / H;
      gl.uniform2f(U("scale"), ca > va ? 1 : ca / va, ca > va ? va / ca : 1); gl.uniform1f(U("aspect"), ca); }
    addEventListener("resize", size);
    let tx = 0.68, ty = 0.42, x = 0.68, y = 0.42, last = 0, t0 = performance.now(); const ang = { a: 0, v: 0 };
    const set = (cx, cy) => { const r = media.getBoundingClientRect(); tx = (cx - r.left) / r.width; ty = (cy - r.top) / r.height; last = performance.now(); };
    world.addEventListener("pointermove", (e) => set(e.clientX, e.clientY));
    world.addEventListener("touchmove", (e) => { const q = e.touches[0]; if (q) set(q.clientX, q.clientY); }, { passive: true });
    let started = false, visible = true; new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(world);
    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible || video.readyState < 2) return;
      if (!started) { started = true; size(); media.classList.add("gl-on"); }
      const s = (now - t0) / 1000;
      if (now - last > 2500) { tx = 0.66 + 0.08 * Math.sin(s * 0.4); ty = 0.42 + 0.05 * Math.sin(s * 0.7); } // idle: it hangs and sways
      const px0 = x; x += (tx - x) * 0.1; y += (ty - y) * 0.1;
      const vx = (x - px0) * W;                                  // horizontal speed in px/frame
      ang.v += (-ang.a * 0.014 - vx * 0.0008) - ang.v * 0.11;    // a hanging weight: swings against motion, then settles
      ang.a = Math.max(-0.6, Math.min(0.6, ang.a + ang.v)) + (now - last > 2500 ? 0 : 0);
      gl.uniform1f(U("tilt"), ang.a);
      const rad = Math.min(0.16, 0.1 * Math.max(1, (W / H) * 0.9)) * (touchy ? 1.15 : 1); // radius in height units
      gl.uniform2f(U("c"), x, y); gl.uniform1f(U("r"), rad); gl.uniform1f(U("t"), s);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, video); } catch (_) { return; }
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      const px = x * W, py = y * H, rp = rad * H;
      mark.style.transform = `translate(${(px + rp * 0.02).toFixed(1)}px, ${(py + rp * 0.12).toFixed(1)}px) translate(-50%,-50%) rotate(${ang.a.toFixed(3)}rad) scaleX(.92)`;
      mark.style.fontSize = (rp * 0.62).toFixed(1) + "px";
    }
    requestAnimationFrame(frame);
    hint(world, touchy ? "Drag the ornament" : "Move the ornament");
  }

  window.atlasWorldInteraction = function (world, kind) {
    if (reduce || !world) return;
    try { if (kind === "flashlight") flashlight(world); else if (kind === "water") water(world);
      else if (kind === "leaves" || kind === "snow") drift(world, kind);
      else if (kind === "pour") pour(world);
      else if (kind === "curtain") curtain(world);
      else if (kind === "ornament") ornament(world);
      else if (kind === "bourbon") bourbon(world);
      else if (kind === "stickers") stickers(world);
      else if (kind === "chalk" || kind === "stitch") trail(world, kind); } catch (e) { /* the film still plays */ }
  };
})();

/* Scroll film: scrolling drives the camera. Frames are drawn to a canvas from an image sequence
   (smoother than scrubbing a video, especially on iPhone). Lines of copy fade in at set points. */
(function () {
  const root = document.querySelector("[data-scrollfilm]"); if (!root) return;
  const N = +root.dataset.frames, path = root.dataset.path, ext = root.dataset.ext || ".webp";
  const canvas = root.querySelector("canvas"), ctx = canvas.getContext("2d");
  const lines = [...root.querySelectorAll(".sf-line")], bar = root.querySelector(".scrollfilm-progress span");
  const imgs = new Array(N); let want = 0, shown = -1;
  const src = (i) => `${path}${String(i + 1).padStart(3, "0")}${ext}`;
  const load = (i) => new Promise((res) => { if (imgs[i]) return res(); const im = new Image(); im.decoding = "async"; im.onload = () => { imgs[i] = im; res(); }; im.onerror = res; im.src = src(i); });
  // Load coarse first (every 8th frame) so scrolling works right away, then fill in.
  (async () => { for (const step of [8, 4, 2, 1]) { const jobs = []; for (let i = 0; i < N; i += step) jobs.push(load(i)); await Promise.all(jobs); draw(true); } })();
  function size() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; draw(true);
  }
  function nearest(i) { for (let d = 0; d < N; d++) { if (imgs[i - d]) return imgs[i - d]; if (imgs[i + d]) return imgs[i + d]; } return null; }
  function draw(force) {
    if (!force && want === shown) return;
    const im = nearest(want); if (!im) return;
    shown = want;
    const cw = canvas.width, ch = canvas.height, s = Math.max(cw / im.width, ch / im.height); // cover the screen
    const w = im.width * s, h = im.height * s;
    ctx.drawImage(im, (cw - w) / 2, (ch - h) / 2, w, h);
  }
  function onScroll() {
    const r = root.getBoundingClientRect(), total = r.height - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    want = Math.min(N - 1, Math.round(p * (N - 1)));
    lines.forEach((l) => l.classList.toggle("on", p >= +l.dataset.at && p < +l.dataset.to));
    if (bar) bar.style.transform = `scaleX(${p})`;
    requestAnimationFrame(() => draw(false));
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", size);
  size(); onScroll();
})();
