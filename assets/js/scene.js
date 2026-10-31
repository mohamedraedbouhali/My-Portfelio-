/* =========================================================================
   Scene — WebGL background (single canvas, no dependencies)
   - Aurora: domain-warped noise rendered into a tiny offscreen texture,
     refreshed every few frames and stretched to full screen.
   - Particles: thousands of points that morph between 3D shapes on the GPU
     (from/to buffers + one progress uniform), rotate with time + pointer,
     and are pushed away by the cursor.
   Performance rules: no layout reads inside the frame loop, adaptive
   quality on slow GPUs, paused when the tab is hidden.
   ========================================================================= */
(function () {
    'use strict';

    const TAU = Math.PI * 2;
    const rnd = Math.random;
    const gauss = () => (rnd() + rnd() + rnd() - 1.5) / 1.5;

    /* ---------------- Shape generators (unit-ish size, centred) ---------------- */
    const SHAPES = {
        sphere(N, out) {
            for (let i = 0; i < N; i++) {
                const y = 1 - (i / (N - 1)) * 2;
                const r = Math.sqrt(1 - y * y);
                const th = i * 2.399963229728653;
                const j = 1 + (rnd() - 0.5) * 0.05 + (i % 7 === 0 ? 0.12 * rnd() : 0);
                out[i * 3] = Math.cos(th) * r * j;
                out[i * 3 + 1] = y * j;
                out[i * 3 + 2] = Math.sin(th) * r * j;
            }
        },
        helix(N, out) {
            const turns = 2.6, h = 1.55, R = 0.5;
            for (let i = 0; i < N; i++) {
                const t = rnd();
                if (i % 6 === 0) {
                    // base-pair rungs between the two strands
                    const step = Math.round(t * turns * 10) / (turns * 10);
                    const a2 = step * TAU * turns;
                    const k = rnd() * 2 - 1;
                    out[i * 3] = Math.cos(a2) * R * k;
                    out[i * 3 + 1] = (step * 2 - 1) * h;
                    out[i * 3 + 2] = Math.sin(a2) * R * k;
                    continue;
                }
                const a = t * TAU * turns + ((i % 2) ? Math.PI : 0);
                const tube = 0.06;
                out[i * 3] = Math.cos(a) * R + gauss() * tube;
                out[i * 3 + 1] = (t * 2 - 1) * h + gauss() * tube * 0.5;
                out[i * 3 + 2] = Math.sin(a) * R + gauss() * tube;
            }
        },
        network(N, out) {
            const layers = [4, 7, 9, 7, 3];
            const nodes = [];
            layers.forEach((count, li) => {
                const x = (li / (layers.length - 1)) * 2.6 - 1.3;
                for (let k = 0; k < count; k++) {
                    const y = count === 1 ? 0 : (k / (count - 1)) * 2 - 1;
                    nodes.push({ li, p: [x, y * (0.45 + count * 0.08), (rnd() - 0.5) * 0.7] });
                }
            });
            const edges = [];
            for (const a of nodes) for (const b of nodes) if (b.li === a.li + 1) edges.push([a.p, b.p]);
            const nodeShare = Math.floor(N * 0.38);
            for (let i = 0; i < N; i++) {
                if (i < nodeShare) {
                    const n = nodes[i % nodes.length].p;
                    const r = 0.07 * Math.cbrt(rnd());
                    const th = rnd() * TAU, ph = Math.acos(2 * rnd() - 1);
                    out[i * 3] = n[0] + r * Math.sin(ph) * Math.cos(th);
                    out[i * 3 + 1] = n[1] + r * Math.cos(ph);
                    out[i * 3 + 2] = n[2] + r * Math.sin(ph) * Math.sin(th);
                } else {
                    const e = edges[(rnd() * edges.length) | 0];
                    const t = rnd();
                    out[i * 3] = e[0][0] + (e[1][0] - e[0][0]) * t;
                    out[i * 3 + 1] = e[0][1] + (e[1][1] - e[0][1]) * t;
                    out[i * 3 + 2] = e[0][2] + (e[1][2] - e[0][2]) * t;
                }
            }
        },
        knot(N, out) {
            const p = 2, q = 3;
            for (let i = 0; i < N; i++) {
                const t = (i / N) * TAU;
                const r = 0.62 + 0.28 * Math.cos(q * t);
                const cx = r * Math.cos(p * t), cy = r * Math.sin(p * t), cz = 0.32 * Math.sin(q * t);
                const tube = 0.09 * Math.sqrt(rnd());
                const a = rnd() * TAU;
                out[i * 3] = (cx + Math.cos(a) * tube) * 1.15;
                out[i * 3 + 1] = (cy + Math.sin(a) * tube) * 1.15;
                out[i * 3 + 2] = (cz + Math.cos(a + 1.3) * tube) * 1.15;
            }
        },
        galaxy(N, out) {
            const arms = 3;
            for (let i = 0; i < N; i++) {
                const core = i % 5 === 0;
                const r = core ? Math.pow(rnd(), 2) * 0.35 : Math.pow(rnd(), 0.65) * 1.35;
                const a = (i % arms) / arms * TAU + r * 2.7 + gauss() * (core ? 1.5 : 0.28);
                out[i * 3] = Math.cos(a) * r;
                out[i * 3 + 1] = gauss() * 0.07 * (1.5 - r);
                out[i * 3 + 2] = Math.sin(a) * r;
            }
        },
        cube(N, out) {
            const s = 0.82;
            for (let i = 0; i < N; i++) {
                if (i % 3 === 0) {
                    // points along the 12 edges
                    const e = (rnd() * 12) | 0;
                    const t = rnd() * 2 - 1;
                    const a = (e & 1) ? 1 : -1, b = (e & 2) ? 1 : -1;
                    const axis = (e / 4) | 0;
                    const v = axis === 0 ? [t, a, b] : axis === 1 ? [a, t, b] : [a, b, t];
                    out[i * 3] = v[0] * s; out[i * 3 + 1] = v[1] * s; out[i * 3 + 2] = v[2] * s;
                } else {
                    // inner lattice
                    const g = 5, j = 0.025;
                    out[i * 3] = (((rnd() * g) | 0) / (g - 1) * 2 - 1) * s * 0.62 + gauss() * j;
                    out[i * 3 + 1] = (((rnd() * g) | 0) / (g - 1) * 2 - 1) * s * 0.62 + gauss() * j;
                    out[i * 3 + 2] = (((rnd() * g) | 0) / (g - 1) * 2 - 1) * s * 0.62 + gauss() * j;
                }
            }
        },
        wave(N, out) {
            const side = Math.ceil(Math.sqrt(N));
            for (let i = 0; i < N; i++) {
                const gx = (i % side) / (side - 1) * 2 - 1;
                const gz = Math.floor(i / side) / (side - 1) * 2 - 1;
                const d = Math.sqrt(gx * gx + gz * gz);
                out[i * 3] = gx * 1.6;
                out[i * 3 + 1] = Math.sin(d * 7) * 0.13 * (1.2 - d) + Math.sin(gx * 3) * 0.08;
                out[i * 3 + 2] = gz * 1.6;
            }
        },
        ring(N, out) {
            for (let i = 0; i < N; i++) {
                const a = rnd() * TAU;
                if (i % 4 === 0) {
                    const R = 1.25 + gauss() * 0.12;
                    out[i * 3] = Math.cos(a) * R; out[i * 3 + 1] = gauss() * 0.03; out[i * 3 + 2] = Math.sin(a) * R;
                } else {
                    const R = 0.85, r = 0.2 * Math.sqrt(rnd()), b = rnd() * TAU;
                    out[i * 3] = (R + r * Math.cos(b)) * Math.cos(a);
                    out[i * 3 + 1] = r * Math.sin(b);
                    out[i * 3 + 2] = (R + r * Math.cos(b)) * Math.sin(a);
                }
            }
        }
    };

    // Shuffle points so that any prefix of the buffer is a uniform sample of the
    // shape — lets low-quality mode simply draw fewer points.
    function shuffle(a, N) {
        for (let i = N - 1; i > 0; i--) {
            const j = (rnd() * (i + 1)) | 0;
            for (let k = 0; k < 3; k++) { const t = a[i * 3 + k]; a[i * 3 + k] = a[j * 3 + k]; a[j * 3 + k] = t; }
        }
    }

    /* ---------------- GL helpers ---------------- */
    function compile(gl, type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
        return s;
    }
    function program(gl, vs, fs, attribs) {
        const p = gl.createProgram();
        gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
        gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
        attribs.forEach((name, i) => gl.bindAttribLocation(p, i, name));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
        const u = {};
        const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
        return { p, u };
    }

    const QUAD_VS = 'attribute vec2 aP;varying vec2 vUv;void main(){vUv=aP*.5+.5;gl_Position=vec4(aP,0.,1.);}';

    const AURORA_FS = `
precision mediump float;
varying vec2 vUv;
uniform float uAspect; uniform float uTime; uniform vec2 uMouse; uniform float uScroll;
uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){v+=a*noise(p);p=m*p;a*=.5;}return v;}
void main(){
 vec2 p=vUv*vec2(uAspect,1.);
 float t=uTime*.035;
 p.y+=uScroll;
 vec2 q=vec2(fbm(p*1.1+vec2(0.,t)),fbm(p*1.1+vec2(5.2,-t)));
 vec2 r=vec2(fbm(p*1.4+q*1.9+vec2(1.7,9.2)+t*1.3),fbm(p*1.4+q*1.9+vec2(8.3,2.8)-t));
 float f=fbm(p*1.2+r*1.7);
 vec3 col=mix(uC1,uC2,clamp(q.x*1.5-.15,0.,1.));
 col=mix(col,uC3,clamp(r.y*1.6-.55,0.,1.));
 float glow=smoothstep(.38,1.,f);
 float ml=exp(-length(p-vec2(uMouse.x*uAspect,uMouse.y))*2.4);
 vec3 c=vec3(.010,.013,.026)+col*(glow*.46+ml*.16);
 float vig=smoothstep(1.3,.2,length(vUv-vec2(.5,.55))*1.35);
 gl_FragColor=vec4(c*mix(.45,1.,vig),1.);
}`;

    const BLIT_FS = 'precision mediump float;varying vec2 vUv;uniform sampler2D uTex;void main(){gl_FragColor=texture2D(uTex,vUv);}';

    const PTS_VS = `
attribute vec3 aFrom; attribute vec3 aTo; attribute float aRand;
uniform mat3 uRot; uniform float uTime; uniform float uAspect; uniform float uScale; uniform float uPx;
uniform float uScatter; uniform float uAlpha; uniform vec2 uOffset; uniform vec2 uMouse; uniform float uPush;
uniform float uProgress; uniform float uBulge;
uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3;
varying vec4 vColor;
void main(){
 float t=clamp((uProgress-aRand*.35)/.65,0.,1.);
 t=t*t*(3.-2.*t);
 vec3 p=mix(aFrom,aTo,t);
 p+=normalize(p+vec3(1e-4))*sin(3.14159265*t)*uBulge*(.4+aRand);
 float tm=uTime;
 p+=.022*vec3(sin(tm*.9+aRand*61.),cos(tm*.7+aRand*47.),sin(tm*.8+aRand*29.));
 p*=1.+uScatter*(aRand*1.6-.35);
 p=uRot*p;
 float z=3.4-p.z;
 float persp=2.9/z;
 vec2 sp=p.xy*persp*uScale;
 vec2 ndc=vec2(sp.x/uAspect,sp.y)+uOffset;
 vec2 d=ndc-uMouse; d.x*=uAspect;
 float dist=length(d);
 float push=uPush*exp(-dist*dist*20.);
 ndc+=(d/(dist+1e-4))*push*vec2(1./uAspect,1.);
 gl_Position=vec4(ndc,0.,1.);
 float depth=clamp((p.z+1.3)/2.6,0.,1.);
 gl_PointSize=uPx*(.8+aRand*1.7)*persp*(.65+depth*.7);
 vec3 col=mix(uC1,uC2,smoothstep(-1.1,1.1,p.y+aRand*.7-.35));
 col=mix(col,uC3,smoothstep(.62,1.,aRand)*.85);
 float tw=.7+.3*sin(tm*2.2+aRand*120.);
 vColor=vec4(col,uAlpha*(.18+.82*depth)*tw+push*2.5*uAlpha);
}`;
    const PTS_FS = `
precision mediump float;
varying vec4 vColor;
void main(){
 vec2 c=gl_PointCoord-.5;
 float a=smoothstep(.5,0.,length(c));
 a=a*a*vColor.a;
 gl_FragColor=vec4(vColor.rgb*a,a);
}`;

    const hex = h => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];
    const BULGE = 0.32;
    const MORPH_SECONDS = 1.7;

    // Quality ladder — the scene steps down automatically on slow GPUs.
    const LEVELS = [
        { dpr: 0.75, frac: 0.45, aurora: 6 },
        { dpr: 1, frac: 0.65, aurora: 4 },
        { dpr: 1, frac: 1, aurora: 3 },
        { dpr: 1.5, frac: 1, aurora: 2 }
    ];

    const Scene = {
        ok: false,

        init(opts) {
            const canvas = document.querySelector(opts.canvas);
            if (!canvas) return this;
            this.canvas = canvas;
            this.reduce = !!opts.reduceMotion;
            const attrs = { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
            const gl = canvas.getContext('webgl', attrs) || canvas.getContext('experimental-webgl', attrs);
            if (!gl) { document.documentElement.classList.add('no-webgl'); return this; }
            this.gl = gl;

            // Software-rendered WebGL (no GPU acceleration, some embedded previews) still
            // gets the 3D scene, just at the lightest quality level.
            let renderer = '';
            try {
                const dbg = gl.getExtension('WEBGL_debug_renderer_info');
                renderer = String(gl.getParameter(dbg ? dbg.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '');
            } catch (e) { /* ignore */ }
            this.software = /swiftshader|llvmpipe|software|basic render/i.test(renderer);

            const small = Math.min(window.innerWidth, window.innerHeight) < 600;
            const weak = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
            this.N = small ? 2200 : 5200;
            this.level = this.software ? 0 : (small || weak ? 2 : 3);
            this.floor = this.software ? 0 : 2;

            try {
                this._setup();
            } catch (e) {
                console.warn('Scene disabled:', e);
                document.documentElement.classList.add('no-webgl');
                return this;
            }
            this.ok = true;
            document.documentElement.classList.add('has-webgl');

            this.mouse = { x: 0, y: 0, tx: 0, ty: 0, ndcX: -9, ndcY: -9 };
            this.view = { offX: 0.4, offY: 0, scale: 1, alpha: 0, tOffX: 0.4, tOffY: 0, tScale: 1, tAlpha: 1 };
            this.target = { shape: 'sphere', anchor: null, size: 0.4, box: null };
            this.scrollY = window.scrollY; this.lastScrollY = this.scrollY;
            this.scrollV = 0; this.scatter = 0; this.burst = 0;
            this.rotY = 0; this.time = 0; this.frame = 0; this.progress = 0;
            this.ema = 16.7; this.emaStart = performance.now() + 3000; this.nextCheck = this.emaStart;

            this._resize();
            let rt = 0;
            window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { this._resize(); this.measure(); }, 120); }, { passive: true });
            window.addEventListener('scroll', () => {
                this.scrollY = window.scrollY;
                this.lastScrollTime = performance.now();
                if (this.reduce) this._requestStatic();
            }, { passive: true });
            window.addEventListener('pointermove', e => {
                this.mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
                this.mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
                this.mouse.ndcX = this.mouse.tx; this.mouse.ndcY = this.mouse.ty;
            }, { passive: true });
            document.addEventListener('pointerleave', () => { this.mouse.ndcX = -9; this.mouse.ndcY = -9; });
            canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.ok = false; document.documentElement.classList.add('no-webgl'); });

            this._loop = this._loop.bind(this);
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && !this.reduce && !this.running) { this.running = true; this.last = performance.now(); requestAnimationFrame(this._loop); }
            });
            if (this.reduce) { this.progress = 1; this._renderStatic(); }
            else { this.running = true; this.last = performance.now(); requestAnimationFrame(this._loop); }
            return this;
        },

        _setup() {
            const gl = this.gl, N = this.N;
            // shapes
            this.shapes = {};
            for (const k in SHAPES) { const a = new Float32Array(N * 3); SHAPES[k](N, a); shuffle(a, N); this.shapes[k] = a; }
            this.rand = new Float32Array(N);
            for (let i = 0; i < N; i++) this.rand[i] = rnd();
            // start exploded so the first morph "assembles" the sphere
            this.from = new Float32Array(N * 3);
            const s = this.shapes.sphere;
            for (let i = 0; i < N * 3; i++) this.from[i] = s[i] * (3 + rnd() * 4);
            this.to = s;

            // programs
            this.A = program(gl, QUAD_VS, AURORA_FS, ['aP']);
            this.B = program(gl, QUAD_VS, BLIT_FS, ['aP']);
            this.P = program(gl, PTS_VS, PTS_FS, ['aFrom', 'aTo', 'aRand']);

            // buffers
            this.quad = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            this.fromBuf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, this.fromBuf);
            gl.bufferData(gl.ARRAY_BUFFER, this.from, gl.DYNAMIC_DRAW);
            this.toBuf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, this.toBuf);
            gl.bufferData(gl.ARRAY_BUFFER, this.to, gl.DYNAMIC_DRAW);
            this.randBuf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, this.randBuf);
            gl.bufferData(gl.ARRAY_BUFFER, this.rand, gl.STATIC_DRAW);
            gl.bindBuffer(gl.ARRAY_BUFFER, this.toBuf);
            gl.enableVertexAttribArray(1);
            gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
            gl.bindBuffer(gl.ARRAY_BUFFER, this.randBuf);
            gl.enableVertexAttribArray(2);
            gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 0, 0);
            gl.enableVertexAttribArray(0);

            // aurora render target (tiny, linear-filtered when stretched)
            this.tex = gl.createTexture();
            gl.bindTexture(gl.TEXTURE_2D, this.tex);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 4, 4, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
            this.fbo = gl.createFramebuffer();
            gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
            gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.tex, 0);
            gl.bindFramebuffer(gl.FRAMEBUFFER, null);

            // constant uniforms
            gl.useProgram(this.A.p);
            gl.uniform3fv(this.A.u.uC1, [0.05, 0.58, 0.44]);
            gl.uniform3fv(this.A.u.uC2, [0.03, 0.34, 0.66]);
            gl.uniform3fv(this.A.u.uC3, [0.46, 0.26, 0.84]);
            gl.useProgram(this.B.p);
            gl.uniform1i(this.B.u.uTex, 0);
            gl.useProgram(this.P.p);
            gl.uniform3fv(this.P.u.uC1, hex('#34d399'));
            gl.uniform3fv(this.P.u.uC2, hex('#22d3ee'));
            gl.uniform3fv(this.P.u.uC3, hex('#a78bfa'));
            gl.disable(gl.DEPTH_TEST);
            gl.blendFunc(gl.ONE, gl.ONE);
        },

        _resize() {
            if (!this.gl) return;
            const L = LEVELS[this.level];
            const w = window.innerWidth, h = window.innerHeight;
            this.W = w; this.H = h;
            this.dpr = Math.min(window.devicePixelRatio || 1, L.dpr);
            this.canvas.width = Math.max(1, Math.round(w * this.dpr));
            this.canvas.height = Math.max(1, Math.round(h * this.dpr));
            this.aw = Math.max(2, Math.ceil(w / 6)); this.ah = Math.max(2, Math.ceil(h / 6));
            const gl = this.gl;
            gl.bindTexture(gl.TEXTURE_2D, this.tex);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, this.aw, this.ah, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
            this.auroraDirty = true;
            if (this.reduce && this.ok) this._renderStatic();
        },

        /** Cache the anchor box in document coordinates (called on morph / layout changes only). */
        measure() {
            const t = this.target;
            if (!t || !t.anchor) { if (t) t.box = null; return; }
            const r = t.anchor.getBoundingClientRect();
            t.box = r.width > 0 ? { top: r.top + window.scrollY, left: r.left, w: r.width, h: r.height } : null;
            this.scrollY = window.scrollY;
        },

        /** Morph to a shape. opts: { anchor: Element|null, size: 0..1, alpha: 0..1 } */
        morph(shape, opts) {
            if (!this.ok || !this.shapes[shape]) return;
            opts = opts || {};
            if (shape !== this.target.shape) this._startMorph(this.shapes[shape]);
            this.target.shape = shape;
            this.target.anchor = opts.anchor || null;
            this.target.size = opts.size || 0.38;
            this.view.tAlpha = opts.alpha == null ? 1 : opts.alpha;
            this.measure();
            if (this.reduce) { this.progress = 1; this._renderStatic(); }
        },

        _startMorph(next) {
            const N = this.N, from = this.from, to = this.to, R = this.rand, P = this.progress;
            // snapshot the current on-screen positions (same maths as the vertex shader)
            const cur = new Float32Array(N * 3);
            for (let i = 0; i < N; i++) {
                let t = Math.min(1, Math.max(0, (P - R[i] * 0.35) / 0.65));
                t = t * t * (3 - 2 * t);
                const j = i * 3;
                let x = from[j] + (to[j] - from[j]) * t;
                let y = from[j + 1] + (to[j + 1] - from[j + 1]) * t;
                let z = from[j + 2] + (to[j + 2] - from[j + 2]) * t;
                const b = Math.sin(Math.PI * t) * BULGE * (0.4 + R[i]);
                const len = Math.sqrt(x * x + y * y + z * z) + 1e-4;
                cur[j] = x + x / len * b; cur[j + 1] = y + y / len * b; cur[j + 2] = z + z / len * b;
            }
            this.from = cur; this.to = next; this.progress = this.reduce ? 1 : 0;
            const gl = this.gl;
            gl.bindBuffer(gl.ARRAY_BUFFER, this.fromBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, cur);
            gl.bindBuffer(gl.ARRAY_BUFFER, this.toBuf);
            gl.bufferSubData(gl.ARRAY_BUFFER, 0, next);
            this.burst = this.reduce ? 0 : 0.25;
        },

        _computeView() {
            const t = this.target, W = this.W, H = this.H;
            let cx = W / 2, cy = H / 2, radius = Math.min(W, H) * t.size;
            if (t.box) {
                cx = t.box.left + t.box.w / 2;
                cy = t.box.top - this.scrollY + t.box.h / 2;
                radius = Math.min(t.box.w, t.box.h) * t.size;
            }
            this.view.tOffX = (cx / W) * 2 - 1;
            this.view.tOffY = -((cy / H) * 2 - 1);
            this.view.tScale = (radius * 2) / (0.853 * H);
        },

        _rotation(rx, ry) {
            const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
            return new Float32Array([cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
        },

        _loop(now) {
            if (!this.ok || this.reduce || document.hidden) { this.running = false; return; }
            requestAnimationFrame(this._loop);
            const raw = now - this.last;
            this.last = now;
            this._adapt(now, raw);
            this.frame++;
            const dt = Math.min(0.05, raw / 1000);
            this._step(dt);
            this._draw(this.frame % LEVELS[this.level].aurora === 0 || this.auroraDirty);
        },

        /* Steps the resolution down when *idle* frames are slow. Frames during
           scrolling are ignored (page scrolling cost is not the scene's fault).
           On a real GPU the sphere always keeps every particle (floor = level 2);
           only a very slow machine (idle frames > 40 ms) goes lighter. */
        _adapt(now, raw) {
            if (raw > 250) { this.ema = 16.7; return; }       // tab switch / hiccup — ignore
            if (now - (this.lastScrollTime || 0) < 700) return;
            this.ema += (raw - this.ema) * 0.05;
            if (now < this.nextCheck) return;
            this.nextCheck = now + 2000;
            const floor = this.ema > 40 ? Math.min(this.floor, 1) : this.floor;
            if (this.ema > 24 && this.level > floor) {
                this.level--;
                this._resize();
                this.ema = 16.7;
            }
        },

        _step(dt) {
            const f = dt * 60;
            if (this.progress < 1) this.progress = Math.min(1, this.progress + dt / MORPH_SECONDS);
            const m = this.mouse;
            m.x += (m.tx - m.x) * Math.min(1, 0.05 * f);
            m.y += (m.ty - m.y) * Math.min(1, 0.05 * f);
            const v = Math.abs(this.scrollY - this.lastScrollY) / Math.max(dt, 0.001);
            this.lastScrollY = this.scrollY;
            this.scrollV += (Math.min(v / 7000, 0.3) - this.scrollV) * Math.min(1, 0.08 * f);
            this.burst *= Math.pow(0.94, f);
            this.scatter = this.scrollV + this.burst;
            this._computeView();
            const vw = this.view, e = Math.min(1, 0.08 * f);
            vw.offX += (vw.tOffX - vw.offX) * e;
            vw.offY += (vw.tOffY - vw.offY) * e;
            vw.scale += (vw.tScale - vw.scale) * e;
            vw.alpha += (vw.tAlpha - vw.alpha) * Math.min(1, 0.04 * f);
            this.rotY += dt * 0.12;
            this.time += dt;
        },

        _draw(updateAurora) {
            const gl = this.gl, m = this.mouse, vw = this.view;
            // 1) aurora into the tiny texture (only every few frames)
            gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
            gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
            if (updateAurora) {
                this.auroraDirty = false;
                gl.bindFramebuffer(gl.FRAMEBUFFER, this.fbo);
                gl.viewport(0, 0, this.aw, this.ah);
                gl.useProgram(this.A.p);
                const u = this.A.u;
                gl.uniform1f(u.uAspect, this.W / this.H);
                gl.uniform1f(u.uTime, this.time);
                gl.uniform2f(u.uMouse, m.x * 0.5 + 0.5, m.y * 0.5 + 0.5);
                gl.uniform1f(u.uScroll, this.scrollY / Math.max(1, this.H) * 0.05);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
                gl.bindFramebuffer(gl.FRAMEBUFFER, null);
            }
            // 2) stretch the aurora over the whole canvas
            gl.viewport(0, 0, this.canvas.width, this.canvas.height);
            gl.useProgram(this.B.p);
            gl.activeTexture(gl.TEXTURE0);
            gl.bindTexture(gl.TEXTURE_2D, this.tex);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
            // 3) particles, additive
            gl.bindBuffer(gl.ARRAY_BUFFER, this.fromBuf);
            gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
            gl.useProgram(this.P.p);
            const u = this.P.u;
            gl.uniformMatrix3fv(u.uRot, false, this._rotation(0.32 - m.y * 0.25, this.rotY + m.x * 0.5));
            gl.uniform1f(u.uTime, this.time);
            gl.uniform1f(u.uAspect, this.W / this.H);
            gl.uniform1f(u.uScale, vw.scale);
            gl.uniform1f(u.uPx, 2.3 * this.dpr);
            gl.uniform1f(u.uScatter, this.scatter);
            gl.uniform1f(u.uAlpha, vw.alpha);
            gl.uniform2f(u.uOffset, vw.offX, vw.offY);
            gl.uniform2f(u.uMouse, m.ndcX, m.ndcY);
            gl.uniform1f(u.uPush, this.reduce ? 0 : 0.09);
            gl.uniform1f(u.uProgress, this.progress);
            gl.uniform1f(u.uBulge, BULGE);
            gl.enable(gl.BLEND);
            gl.drawArrays(gl.POINTS, 0, Math.round(this.N * LEVELS[this.level].frac));
            gl.disable(gl.BLEND);
        },

        _requestStatic() {
            if (this._raf) return;
            this._raf = requestAnimationFrame(() => { this._raf = 0; this._renderStatic(); });
        },

        _renderStatic() {
            if (!this.ok) return;
            this._computeView();
            const vw = this.view;
            vw.offX = vw.tOffX; vw.offY = vw.tOffY; vw.scale = vw.tScale; vw.alpha = vw.tAlpha;
            this._draw(true);
        }
    };

    window.Scene = Scene;
})();
