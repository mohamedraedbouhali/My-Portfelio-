/* =========================================================================
   Home page
   ========================================================================= */
(function () {
    'use strict';
    const App = window.App;
    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

    /* ---------------- Preloader ---------------- */
    /* Progress follows real loading (window load + web fonts), but never
       finishes before MIN_MS (so the intro can play) or later than MAX_MS. */
    function runPreloader(done) {
        const pre = $('#preloader');
        if (!pre) return done();
        const seen = App.session.get('mrb-loaded') === '1';
        if (seen || App.reduceMotion || App.cameFromTransition) {
            pre.remove();
            return done();
        }
        App.session.set('mrb-loaded', '1');
        const bar = $('#preBar'), count = $('#preCount'), status = $('#preStatus');
        const MIN_MS = 1200, MAX_MS = 4500;
        const t0 = performance.now();

        let ready = false;
        const pageLoaded = new Promise(r => {
            if (document.readyState === 'complete') r();
            else window.addEventListener('load', r, { once: true });
        });
        const fontsLoaded = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
        Promise.all([pageLoaded, fontsLoaded]).then(() => { ready = true; }, () => { ready = true; });

        // keep the page underneath still while the curtain is down
        const block = e => e.preventDefault();
        pre.addEventListener('wheel', block, { passive: false });
        pre.addEventListener('touchmove', block, { passive: false });

        let shown = 0, last = t0, step = -1;
        const setStatus = () => {
            const steps = App.t('pre.steps');
            if (!Array.isArray(steps) || steps.length < 2) return;
            const k = shown >= 1 ? steps.length - 1 : Math.min(steps.length - 2, Math.floor(shown * (steps.length - 1)));
            if (k === step) return;
            step = k;
            status.textContent = steps[k];
            if (status.animate) status.animate([{ opacity: 0, transform: 'translateY(70%)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.22, 1, .36, 1)' });
        };
        const finish = () => {
            pre.classList.add('is-complete');
            setTimeout(() => {
                pre.classList.add('is-leaving');
                setTimeout(done, 550);
                setTimeout(() => pre.remove(), 1500);
            }, 380);
        };
        const tick = now => {
            const t = now - t0, dt = Math.min(64, now - last);
            last = now;
            let target;
            if ((ready && t >= MIN_MS) || t >= MAX_MS) target = 1;
            else if (t < MIN_MS) target = .9 * (1 - Math.pow(1 - t / MIN_MS, 3));
            else target = .9 + .07 * (1 - Math.exp(-(t - MIN_MS) / 1200));
            shown += (target - shown) * (1 - Math.exp(-dt / 110));
            if (target === 1 && shown > .996) shown = 1;
            bar.style.transform = 'scaleX(' + shown.toFixed(4) + ')';
            count.textContent = String(Math.round(shown * 100)).padStart(3, '0');
            setStatus();
            if (shown < 1) requestAnimationFrame(tick);
            else finish();
        };
        requestAnimationFrame(tick);
    }

    /* ---------------- Hero: rotating role with scramble ---------------- */
    function initRoles() {
        const el = $('#roleWord');
        if (!el) return;
        const glyphs = '!<>-_\\/[]{}=+*^?#01';
        let i = 0, timer = 0;
        const roles = () => {
            const r = App.t('hero.roles');
            return Array.isArray(r) ? r : [el.textContent];
        };
        const scramble = (text) => {
            if (App.reduceMotion || App.lang === 'ar') { el.textContent = text; return; }
            const from = el.textContent;
            const len = Math.max(from.length, text.length);
            const q = [];
            for (let k = 0; k < len; k++) {
                const s = Math.floor(Math.random() * 18);
                q.push({ from: from[k] || '', to: text[k] || '', start: s, end: s + 8 + Math.floor(Math.random() * 18), ch: '' });
            }
            let frame = 0;
            cancelAnimationFrame(el._raf);
            const update = () => {
                let out = '', complete = 0;
                for (const c of q) {
                    if (frame >= c.end) { complete++; out += App.esc(c.to); }
                    else if (frame >= c.start) {
                        if (!c.ch || Math.random() < 0.28) c.ch = glyphs[Math.floor(Math.random() * glyphs.length)];
                        out += `<span class="scramble-ch">${App.esc(c.ch)}</span>`;
                    } else out += App.esc(c.from);
                }
                el.innerHTML = out;
                if (complete < q.length) { frame++; el._raf = requestAnimationFrame(update); }
            };
            update();
        };
        const next = () => {
            const list = roles();
            i = (i + 1) % list.length;
            scramble(list[i]);
        };
        const start = () => { clearInterval(timer); timer = setInterval(next, 2800); };
        el.textContent = roles()[0];
        start();
        document.addEventListener('langchange', () => { i = 0; cancelAnimationFrame(el._raf); el.textContent = roles()[0]; start(); });
    }

    /* ---------------- Marquee ---------------- */
    function initMarquee() {
        const row1 = [['fab fa-python', 'Python'], ['fas fa-brain', 'Machine Learning'], ['fas fa-magnifying-glass', 'RAG'], ['fas fa-robot', 'LLMs'], ['fas fa-eye', 'Computer Vision'], ['fas fa-fire', 'PyTorch'], ['fas fa-bolt', 'FastAPI'], ['fab fa-react', 'React'], ['fas fa-cubes', 'ChromaDB'], ['fas fa-network-wired', 'Multi-Agent Systems']];
        const row2 = [['fab fa-docker', 'Docker'], ['fas fa-dharmachakra', 'Kubernetes'], ['fab fa-redhat', 'Red Hat Linux'], ['fab fa-aws', 'AWS'], ['fab fa-microsoft', 'Azure'], ['fas fa-infinity', 'CI/CD'], ['fas fa-database', 'PostgreSQL'], ['fas fa-leaf', 'MongoDB'], ['fas fa-chart-line', 'MLflow'], ['fab fa-git-alt', 'Git']];
        const fill = (el, items) => {
            if (!el) return;
            const html = items.map(([ic, t]) => `<span class="marquee-item"><i class="${ic}"></i>${t}</span>`).join('');
            el.innerHTML = html + html;
        };
        fill($('#marquee1'), row1);
        fill($('#marquee2'), row2);
    }

    /* ---------------- Navigation ---------------- */
    function initNav() {
        const links = $$('#navLinks a');
        const indicator = $('.nav-indicator');
        const ul = $('#navLinks');
        let active = null;
        const move = () => {
            if (!indicator) return;
            if (!active || !active.offsetParent) { indicator.style.opacity = '0'; return; }
            indicator.style.opacity = '1';
            indicator.style.width = active.offsetWidth + 'px';
            indicator.style.transform = `translateX(${active.offsetLeft}px)`;
        };
        const setActive = id => {
            active = links.find(a => a.getAttribute('href') === '#' + id) || null;
            links.forEach(a => a.classList.toggle('is-active', a === active));
            move();
        };
        const sections = $$('main section[id]');
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(entries => {
                entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
            }, { rootMargin: '-45% 0px -50% 0px' });
            sections.forEach(s => io.observe(s));
        }
        window.addEventListener('resize', move, { passive: true });
        document.addEventListener('langchange', () => requestAnimationFrame(move));
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(move);
        if (ul) ul.addEventListener('mouseleave', move);

        // mobile menu
        const burger = $('#burger'), menu = $('#mobileMenu');
        const setOpen = open => {
            document.documentElement.classList.toggle('menu-open', open);
            burger.setAttribute('aria-expanded', String(open));
            menu.setAttribute('aria-hidden', String(!open));
        };
        if (burger && menu) {
            burger.addEventListener('click', () => setOpen(!document.documentElement.classList.contains('menu-open')));
            menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
            document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
        }
    }

    /* ---------------- Section → 3D shape ---------------- */
    function initShapes() {
        const scene = App.scene;
        if (!scene || !scene.ok) return;
        const sections = $$('[data-shape]');
        const apply = sec => {
            const mobile = window.innerWidth < 1025;
            const anchorSel = sec.dataset.shapeAnchor;
            let anchor = anchorSel ? $(anchorSel) : null;
            let alpha = parseFloat(sec.dataset.shapeAlpha || '1');
            let size = parseFloat(sec.dataset.shapeSize || '0.4');
            if (sec.id === 'home' && mobile) {
                // beside the name (#heroOrb), not behind the paragraph
                const orb = $('#heroOrb');
                if (orb && orb.offsetWidth) { anchor = orb; size = 0.4; alpha = 0.7; }
                else { anchor = sec; size = 0.36; alpha = 0.55; }
            }
            else if (mobile) alpha *= 0.75;
            scene.morph(sec.dataset.shape, { anchor, size, alpha });
        };
        let current = sections[0];
        apply(current);
        if (!('IntersectionObserver' in window)) return;
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting && en.target !== current) { current = en.target; apply(current); }
            });
        }, { rootMargin: '-48% 0px -48% 0px' });
        sections.forEach(s => io.observe(s));
        let rt = 0;
        window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => apply(current), 150); }, { passive: true });
    }

    /* ---------------- Projects ---------------- */
    const splitTitle = p => {
        const full = App.pick(p.title) || '';
        const parts = full.split(' — ');
        return { main: parts[0], sub: parts.slice(1).join(' — ') };
    };
    const catLabel = c => App.t('cat.' + c, c);
    const NUM_RE = /^([^\d]*?)(\d[\d,]*\.?\d*)(.*)$/;
    const numHTML = num => {
        const m = String(num).match(NUM_RE);
        if (!m || m[2].includes(',') || /[A-Za-z]{2,}/.test(m[1])) return App.esc(num);
        return `${App.esc(m[1])}<span data-to="${m[2]}">0</span>${App.esc(m[3])}`;
    };

    const browserUrl = p => {
        if (p.demo) return p.demo.replace(/^https?:\/\//, '');
        if (p.github) return p.github.replace(/^https?:\/\//, '');
        return 'localhost:5173';
    };

    function renderSpots() {
        const host = $('#spots');
        if (!host || !window.PROJECTS) return;
        const ids = window.PROJECT_FEATURED || [];
        host.innerHTML = ids.map((id, i) => {
            const p = window.PROJECTS[id];
            if (!p) return '';
            const t = splitTitle(p);
            const url = `project.html?id=${id}`;
            const metrics = (p.highlights || []).slice(0, 3).map(h => `<div class="spot-metric"><b>${numHTML(h.num)}</b><span>${App.esc(App.pick(h.label))}</span></div>`).join('');
            const badges = [
                p.org ? `<span class="badge ${p.org === 'EY' ? 'badge-org' : ''}">${App.esc(p.org)}</span>` : '',
                p.status === 'wip' ? `<span class="badge badge-wip">${App.esc(App.t('badge.wip', 'In progress'))}</span>` : ''
            ].join('');
            const stack = p.stack.slice(0, 6).map(s => `<span class="chip">${App.esc(s)}</span>`).join('');
            const gh = p.github ? `<a class="btn btn-ghost magnetic" href="${p.github}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> ${App.esc(App.t('btn.code', 'Code'))}</a>` : '';
            return `
            <article class="spot" style="--accent:${p.accent || '#34d399'}">
                <a class="spot-media" href="${url}" data-cursor="view" aria-label="${App.esc(t.main)}">
                    <span class="spot-index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
                    <div class="browser" data-tilt="6">
                        <div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">${App.esc(browserUrl(p))}</span></div>
                        <div class="browser-shot"><img src="${p.image}" alt="${App.esc(t.main)} — screenshot" loading="lazy" decoding="async"></div>
                        <div class="glare"></div>
                    </div>
                </a>
                <div class="spot-body">
                    <div class="spot-meta"><span>${App.esc(catLabel(p.category))}</span>${p.year ? `<span class="dot"></span><span>${p.year}</span>` : ''}${badges}</div>
                    <h3 class="spot-title"><a href="${url}">${App.esc(t.main)}</a></h3>
                    ${t.sub ? `<p class="spot-kicker">${App.esc(t.sub)}</p>` : ''}
                    <p class="spot-desc">${App.esc(App.pick(p.tagline))}</p>
                    ${metrics ? `<div class="spot-metrics">${metrics}</div>` : ''}
                    <div class="chips">${stack}</div>
                    <div class="spot-actions">
                        <a class="btn btn-primary magnetic" href="${url}">${App.esc(App.t('btn.case', 'Read the case study'))} <i class="fas fa-arrow-right"></i></a>
                        ${gh}
                    </div>
                </div>
            </article>`;
        }).join('');
    }

    let currentFilter = 'all';
    function renderGrid() {
        const host = $('#pgrid');
        if (!host || !window.PROJECTS) return;
        const featured = window.PROJECT_FEATURED || [];
        const ids = (window.PROJECT_ORDER || Object.keys(window.PROJECTS)).filter(id => !featured.includes(id));
        host.innerHTML = ids.map((id, i) => {
            const p = window.PROJECTS[id];
            const t = splitTitle(p);
            const badges = [
                p.org ? `<span class="badge ${p.org === 'EY' ? 'badge-org' : ''}">${App.esc(p.org)}</span>` : '',
                p.status === 'wip' ? `<span class="badge badge-wip">${App.esc(App.t('badge.wip', 'In progress'))}</span>` : '',
                p.demo ? `<span class="badge"><i class="fas fa-circle-play"></i> ${App.esc(App.t('badge.live', 'Live'))}</span>` : ''
            ].join('');
            return `
            <article class="pcard" data-cat="${p.category}" data-tilt="7" style="--accent:${p.accent || '#34d399'}; --d:${(i % 3) * 0.08}s">
                <div class="pcard-media">
                    <img src="${p.image}" alt="${App.esc(t.main)}" loading="lazy" decoding="async">
                    <div class="pcard-badges">${badges}</div>
                    <span class="pcard-num">${String(i + featured.length + 1).padStart(2, '0')}</span>
                </div>
                <div class="pcard-body">
                    <span class="pcard-cat">${App.esc(catLabel(p.category))}</span>
                    <h4>${App.esc(t.main)}</h4>
                    <p>${App.esc(App.pick(p.tagline))}</p>
                    <div class="pcard-foot">
                        <div class="pcard-stack">${p.stack.slice(0, 3).map(s => `<span>${App.esc(s)}</span>`).join('')}</div>
                        <span class="pcard-go"><i class="fas fa-arrow-right"></i></span>
                    </div>
                </div>
                <div class="glare"></div>
                <a class="pcard-link" href="project.html?id=${id}" data-cursor="view" aria-label="${App.esc(t.main)}"></a>
            </article>`;
        }).join('');
        // counts
        const cards = $$('.pcard', host);
        $$('[data-count]').forEach(el => {
            const c = el.dataset.count;
            el.textContent = c === 'all' ? cards.length : cards.filter(k => k.dataset.cat === c).length;
        });
        applyFilter(currentFilter, true);
    }

    function applyFilter(filter, instant) {
        currentFilter = filter;
        const cards = $$('#pgrid .pcard');
        cards.forEach(card => {
            const show = filter === 'all' || card.dataset.cat === filter;
            if (show) {
                card.classList.remove('is-gone');
                if (instant) card.classList.remove('is-filtered-out');
                else requestAnimationFrame(() => requestAnimationFrame(() => card.classList.remove('is-filtered-out')));
            } else {
                card.classList.add('is-filtered-out');
                if (instant) card.classList.add('is-gone');
                else setTimeout(() => { if (card.classList.contains('is-filtered-out')) card.classList.add('is-gone'); }, 380);
            }
        });
        $$('#filters .filter').forEach(b => {
            const on = b.dataset.filter === filter;
            b.classList.toggle('is-active', on);
            b.setAttribute('aria-selected', String(on));
        });
        moveFilterPill();
    }
    function moveFilterPill() {
        const pill = $('.filter-pill'), act = $('#filters .filter.is-active');
        if (!pill || !act) return;
        pill.style.width = act.offsetWidth + 'px';
        pill.style.transform = `translateX(${act.offsetLeft}px)`;
    }

    function initProjects() {
        renderSpots();
        renderGrid();
        const f = $('#filters');
        if (f) f.addEventListener('click', e => {
            const b = e.target.closest('.filter');
            if (b) applyFilter(b.dataset.filter);
        });
        window.addEventListener('resize', moveFilterPill, { passive: true });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveFilterPill);
        document.addEventListener('langchange', () => {
            renderSpots();
            renderGrid();
            const root = $('#projects');
            $$('.reveal', root).forEach(el => el.classList.add('is-in'));
            App.bindTilt(root); App.bindMagnetic(root); App.observeCounters(root);
            requestAnimationFrame(moveFilterPill);
        });
    }

    /* ---------------- Timeline progress ----------------
       Positions are measured on layout changes only; scrolling just compares
       numbers and writes one transform. */
    function initTimeline() {
        const tl = $('#timeline');
        if (!tl) return;
        const fill = $('.tl-line span', tl);
        const items = $$('.tl-item', tl);
        let top = 0, height = 1, nodeTops = [], lastP = -1, ticking = false;
        const lit = [];
        const update = () => {
            ticking = false;
            const mid = App.scrollY + window.innerHeight * 0.6;
            const p = Math.min(1, Math.max(0, (mid - top) / height));
            if (fill && Math.abs(p - lastP) > 0.0005) { lastP = p; fill.style.transform = `scaleY(${p.toFixed(4)})`; }
            items.forEach((it, i) => {
                const on = nodeTops[i] < mid;
                if (on !== lit[i]) { lit[i] = on; it.classList.toggle('is-lit', on); }
            });
        };
        App.onLayout(() => {
            const r = tl.getBoundingClientRect();
            top = r.top + window.scrollY;
            height = Math.max(1, r.height);
            // offsetTop ignores the reveal translate, so measurements are stable
            nodeTops = items.map(it => top + it.offsetTop + it.querySelector('.tl-node').offsetTop);
            update();
        });
        window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    }

    /* ---------------- 3D tag sphere ----------------
       Drawn on a single 2D canvas (one draw call per tag) instead of moving
       40 DOM elements every frame. Only animates while on screen. */
    function initTagSphere() {
        const canvas = $('#tagSphere');
        if (!canvas || !canvas.getContext) return;
        const ctx = canvas.getContext('2d');
        const tags = ['Python', 'PyTorch', 'TensorFlow', 'Scikit-Learn', 'XGBoost', 'Hugging Face', 'LLMs', 'RAG', 'ChromaDB', 'FastAPI', 'Django', 'React', 'Node.js', 'Docker', 'Kubernetes', 'Podman', 'RHEL', 'AWS', 'Azure', 'MLflow', 'CI/CD', 'PostgreSQL', 'MongoDB', 'Neo4j', 'MySQL', 'Pandas', 'NumPy', 'Plotly', 'Transformers', 'Embeddings', 'AI Agents', 'Deep Learning', 'OpenCV', 'Ollama', 'Groq', 'Qwen3-VL', 'LLaMA 3.3', 'BGE-M3', 'NLP', 'Computer Vision', 'GANs', 'Power BI', 'Java', 'SQL', 'R', 'Git', 'Playwright'];
        const palette = ['#eef1f7', '#34d399', '#22d3ee', '#a78bfa'];
        const N = tags.length;
        const pts = tags.map((t, i) => {
            const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
            return { t, c: palette[i % 4], x: Math.cos(th) * r, y, z: Math.sin(th) * r, px: 0, py: 0, s: 0 };
        });
        let ax = 0.3, ay = 0, vx = 0.0016, vy = 0.004, dragging = false, lx = 0, ly = 0;
        let visible = false, running = false, W = 0, dpr = 1, R = 0, base = 15, rect = null;

        const draw = () => {
            if (!W) return;
            const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
            for (const p of pts) {
                const x1 = p.x * cy + p.z * sy, z1 = -p.x * sy + p.z * cy;
                p.px = x1; p.py = p.y * cx - z1 * sx; p.s = (p.y * sx + z1 * cx + 2.2) / 3.2;
            }
            pts.sort((a, b) => a.s - b.s); // back to front
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, W, W);
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            for (const p of pts) {
                ctx.globalAlpha = 0.14 + p.s * 0.86;
                ctx.fillStyle = p.c;
                ctx.font = `600 ${(base * (0.62 + p.s * 0.55)).toFixed(1)}px "Space Grotesk", system-ui, sans-serif`;
                ctx.fillText(p.t, W / 2 + p.px * R, W / 2 + p.py * R);
            }
            ctx.globalAlpha = 1;
        };
        const resize = () => {
            W = canvas.clientWidth;
            if (!W) return;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.round(W * dpr);
            canvas.height = Math.round(W * dpr);
            R = W * 0.42;
            base = Math.max(10, Math.min(15, W / 36));
            draw();
        };
        const loop = () => {
            if (!visible || App.reduceMotion || document.hidden) { running = false; return; }
            ax += vx; ay += vy;
            if (!dragging) { vx += (0.0016 - vx) * 0.02; vy += (0.004 - vy) * 0.02; }
            draw();
            requestAnimationFrame(loop);
        };
        const wake = () => { if (!running && visible && !App.reduceMotion) { running = true; requestAnimationFrame(loop); } };

        canvas.addEventListener('pointerdown', e => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); });
        canvas.addEventListener('pointerenter', () => { rect = canvas.getBoundingClientRect(); });
        canvas.addEventListener('pointermove', e => {
            if (dragging) {
                vy = (e.clientX - lx) * 0.0009; vx = -(e.clientY - ly) * 0.0009;
                lx = e.clientX; ly = e.clientY;
            } else if (App.finePointer) {
                if (!rect) rect = canvas.getBoundingClientRect();
                vy = ((e.clientX - rect.left) / rect.width - 0.5) * 0.012;
                vx = -((e.clientY - rect.top) / rect.height - 0.5) * 0.012;
            }
        });
        const release = () => { dragging = false; };
        canvas.addEventListener('pointerup', release);
        canvas.addEventListener('pointercancel', release);
        window.addEventListener('scroll', () => { rect = null; }, { passive: true });
        document.addEventListener('visibilitychange', wake);

        if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
        else window.addEventListener('resize', resize, { passive: true });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
        resize();
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(en => { visible = en[0].isIntersecting; wake(); }).observe(canvas);
        } else { visible = true; wake(); }
    }

    /* ---------------- GitHub (live) ---------------- */
    const LANG_COLORS = { Python: '#3572A5', JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#563d7c', Java: '#b07219', Twig: '#c1d026', PHP: '#4F5D95', 'Jupyter Notebook': '#DA5B0B', Shell: '#89e051' };
    const FALLBACK_REPOS = [
        { name: 'EY-Agentic-RAG', description: 'Full-stack RAG system (FastAPI, React, ChromaDB, BGE-M3, Llama 3.3 via Groq) for querying tender documents in natural language, with OCR, structure-aware chunking and page-cited answers.', language: 'Python', stargazers_count: 1, pushed_at: '2026-10-29T00:00:00Z', html_url: 'https://github.com/mohamedraedbouhali/EY-Agentic-RAG', homepage: '' },
        { name: 'OCR-EY-PLATFORM', description: 'Advanced preprocessing, a vision-language model and VLM post-correction for robust text extraction across French, English and Arabic — including right-to-left content.', language: 'Python', stargazers_count: 1, pushed_at: '2026-10-29T00:00:00Z', html_url: 'https://github.com/mohamedraedbouhali/OCR-EY-PLATFORM', homepage: '' },
        { name: 'Tujiya-version-final-or', description: 'Decision support for drug and supplement makers: pill identification by computer vision, DDInter interactions, Tox21 toxicity and a cited RAG assistant, with a full MLOps lifecycle.', language: 'Python', stargazers_count: 0, pushed_at: '2026-12-18T00:00:00Z', html_url: 'https://github.com/mohamedraedbouhali/Tujiya-version-final-or', homepage: '' },
        { name: 'VigorTerra', description: 'End-to-end ML system for Tunisian precision agriculture: yield forecasting, disease risk and productivity classification.', language: 'Python', stargazers_count: 2, pushed_at: '2026-05-09T00:00:00Z', html_url: 'https://github.com/mohamedraedbouhali/VigorTerra', homepage: 'https://vigor-terra-mu.vercel.app' },
        { name: 'CSIS-VERSION-FINALE', description: 'AI-powered risk assessment and legal intelligence platform for Tunisian law enforcement and legal researchers.', language: 'CSS', stargazers_count: 2, pushed_at: '2026-07-08T00:00:00Z', html_url: 'https://github.com/mohamedraedbouhali/CSIS-VERSION-FINALE', homepage: '' },
        { name: 'Lourine-Logistics', description: 'Digital platform for Laourine Logistique, a Tunisian transport and logistics agency.', language: 'HTML', stargazers_count: 2, pushed_at: '2026-07-14T00:00:00Z', html_url: 'https://github.com/mohamedraedbouhali/Lourine-Logistics', homepage: 'https://lourine-logistics.vercel.app' }
    ];
    const HIDDEN_REPOS = ['mohamedraedbouhali', 'My-Portfelio-', 'video'];

    function timeAgo(iso) {
        const d = (Date.now() - new Date(iso).getTime()) / 1000;
        let rtf;
        try { rtf = new Intl.RelativeTimeFormat(App.lang, { numeric: 'auto' }); } catch (e) { rtf = null; }
        const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
        for (const [u, s] of units) {
            if (d >= s || u === 'minute') {
                const v = -Math.max(1, Math.floor(d / s));
                return rtf ? rtf.format(v, u) : `${-v} ${u}s ago`;
            }
        }
        return '';
    }

    let repoCache = null;
    function renderRepos(repos) {
        const host = $('#ghGrid');
        if (!host) return;
        host.innerHTML = repos.map((r, i) => `
            <article class="repo glass" style="--d:${(i % 3) * 0.07}s">
                <div class="repo-head">
                    <i class="fas fa-book-bookmark"></i>
                    <span class="repo-name">${App.esc(r.name)}</span>
                    ${r.homepage ? `<a class="repo-home" href="${App.esc(r.homepage)}" target="_blank" rel="noopener noreferrer" aria-label="Live demo"><i class="fas fa-arrow-up-right-from-square"></i></a>` : ''}
                </div>
                <p>${App.esc(r.description || App.t('gh.nodesc', 'No description yet.'))}</p>
                <div class="repo-meta">
                    ${r.language ? `<span><i class="lang-dot" style="--c:${LANG_COLORS[r.language] || '#8b949e'}"></i>${App.esc(r.language)}</span>` : ''}
                    <span><i class="far fa-star"></i>${r.stargazers_count}</span>
                    <span><i class="fas fa-code-commit"></i>${App.esc(timeAgo(r.pushed_at))}</span>
                </div>
                <a class="repo-link" href="${App.esc(r.html_url)}" target="_blank" rel="noopener noreferrer" aria-label="${App.esc(r.name)} on GitHub"></a>
            </article>`).join('');
        App.observeReveal(host);
    }

    function initGitHub() {
        const host = $('#ghGrid');
        if (!host) return;
        host.innerHTML = Array.from({ length: 6 }, () => '<div class="repo glass is-skeleton"><div class="sk" style="width:55%"></div><div class="sk"></div><div class="sk" style="width:80%"></div><div class="sk" style="width:40%;margin-top:22px"></div></div>').join('');
        const user = 'mohamedraedbouhali';
        const KEY = 'mrb-gh-v1';
        const cached = (() => { try { const c = JSON.parse(App.session.get(KEY)); return c && Date.now() - c.t < 3600e3 ? c : null; } catch (e) { return null; } })();
        const done = (repos, profile) => {
            repoCache = repos;
            renderRepos(repos);
            if (profile) {
                if ($('#ghRepos')) $('#ghRepos').textContent = profile.public_repos;
                if ($('#ghFollowers')) $('#ghFollowers').textContent = profile.followers;
            }
        };
        if (cached) return done(cached.repos, cached.profile);
        const get = url => fetch(url, { headers: { Accept: 'application/vnd.github+json' } }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
        Promise.all([
            get(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`),
            get(`https://api.github.com/users/${user}`).catch(() => null)
        ]).then(([repos, profile]) => {
            const list = repos
                .filter(r => !r.fork && !HIDDEN_REPOS.includes(r.name))
                .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
                .slice(0, 6)
                .map(r => ({ name: r.name, description: r.description || (FALLBACK_REPOS.find(f => f.name === r.name) || {}).description || null, language: r.language, stargazers_count: r.stargazers_count, pushed_at: r.pushed_at, html_url: r.html_url, homepage: r.homepage }));
            const prof = profile ? { public_repos: profile.public_repos, followers: profile.followers } : null;
            App.session.set(KEY, JSON.stringify({ t: Date.now(), repos: list, profile: prof }));
            done(list.length ? list : FALLBACK_REPOS, prof);
        }).catch(() => done(FALLBACK_REPOS, null));
        document.addEventListener('langchange', () => { if (repoCache) { renderRepos(repoCache); $$('#ghGrid .reveal').forEach(e => e.classList.add('is-in')); } });
    }

    /* ---------------- Contact copy ---------------- */
    function initCopy() {
        document.addEventListener('click', e => {
            const b = e.target.closest('[data-copy]');
            if (!b) return;
            App.copy(b.dataset.copy);
            b.classList.add('is-copied');
            setTimeout(() => b.classList.remove('is-copied'), 1800);
        });
        $$('.ccard').forEach(c => c.addEventListener('pointermove', e => {
            const r = c.getBoundingClientRect();
            c.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
            c.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
        }));
    }

    /* ---------------- Boot ---------------- */
    function start() {
        App.boot();
        initMarquee();
        initProjects();
        App.splitChars(document.querySelector('.hero'));
        App.observeReveal();
        App.observeCounters();
        App.bindTilt();
        App.bindMagnetic();
        initNav();
        initRoles();
        initTimeline();
        initTagSphere();
        initGitHub();
        initCopy();
        initShapes();
        runPreloader(() => document.body.classList.add('is-ready'));
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
