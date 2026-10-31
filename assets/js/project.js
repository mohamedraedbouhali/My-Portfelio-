/* =========================================================================
   Project case-study page — rendered from window.PROJECTS
   ========================================================================= */
(function () {
    'use strict';
    const App = window.App;
    const $ = (s, r) => (r || document).querySelector(s);
    const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

    const P = () => window.PROJECTS || {};
    const ORDER = () => window.PROJECT_ORDER || Object.keys(P());
    const getId = () => new URLSearchParams(location.search).get('id');
    const t = (k, f) => App.t('pp.' + k, f);
    const esc = App.esc;

    const splitTitle = p => {
        const full = App.pick(p.title) || '';
        const parts = full.split(' — ');
        return { main: parts[0], sub: parts.slice(1).join(' — ') };
    };
    const NUM_RE = /^([^\d]*?)(\d[\d,]*\.?\d*)(.*)$/;
    const numHTML = num => {
        const m = String(num).match(NUM_RE);
        if (!m || m[2].includes(',') || /[A-Za-z]{2,}/.test(m[1])) return esc(num);
        return `${esc(m[1])}<span data-to="${m[2]}">0</span>${esc(m[3])}`;
    };
    const host = url => url.replace(/^https?:\/\//, '').replace(/\/$/, '');

    function sentences(text) {
        // split the overview into two readable paragraphs: lead sentence + the rest
        const parts = String(text).match(/[^.!?。؟]+[.!?。؟]+["')\]]*\s*|[^.!?。؟]+$/g) || [text];
        if (parts.length < 3) return [text];
        return [parts[0].trim(), parts.slice(1).join('').trim()];
    }

    function linkButtons(p, cls) {
        const out = [];
        if (p.demo) out.push(`<a class="btn btn-primary magnetic ${cls || ''}" href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer"><i class="fas fa-circle-play"></i> ${esc(t('demo', 'Live demo'))}</a>`);
        if (p.video) out.push(`<a class="btn btn-primary magnetic ${cls || ''}" href="${esc(p.video)}" target="_blank" rel="noopener noreferrer"><i class="fas fa-play"></i> ${esc(t('video', 'Watch the demo'))}</a>`);
        if (p.github) out.push(`<a class="btn btn-ghost magnetic ${cls || ''}" href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> ${esc(t('github', 'View the code'))}</a>`);
        return out.join('');
    }

    function render() {
        const app = $('#app');
        const id = getId();
        const p = P()[id];

        if (!p) {
            document.title = t('notFound', 'Project not found') + ' — Mohamed Raed Bouhali';
            app.innerHTML = `
            <section class="notfound"><div class="container">
                <b class="grad-text">404</b>
                <h1 class="pp-h2">${esc(t('notFound', 'Project not found'))}</h1>
                <p class="pp-h2-sub" style="margin-inline:auto">${esc(t('notFoundText', 'The project you are looking for does not exist.'))}</p>
                <a class="btn btn-primary magnetic" href="index.html#projects"><i class="fas fa-arrow-left"></i> ${esc(t('back', 'All projects'))}</a>
            </div></section>`;
            return null;
        }

        const tt = splitTitle(p);
        document.title = `${tt.main} — Mohamed Raed Bouhali`;
        const meta = document.querySelector('meta[name="description"]');
        if (meta) meta.setAttribute('content', App.pick(p.tagline));
        document.documentElement.style.setProperty('--accent', p.accent || '#34d399');

        const cat = App.t('cat.' + p.category, p.category);
        const status = p.status === 'wip' ? t('statusWip', 'In progress') : t('statusDone', 'Completed');
        const badges = [
            p.featured ? `<span class="badge badge-feat"><i class="fas fa-star"></i> ${esc(t('featured', 'Featured'))}</span>` : '',
            p.org ? `<span class="badge ${p.org === 'EY' ? 'badge-org' : ''}"><i class="fas fa-building"></i> ${esc(p.org)}</span>` : '',
            p.status === 'wip' ? `<span class="badge badge-wip">${esc(t('statusWip', 'In progress'))}</span>` : '',
            p.demo ? `<span class="badge"><i class="fas fa-circle-play"></i> ${esc(App.t('badge.live', 'Live'))}</span>` : ''
        ].join('');

        const overview = sentences(App.pick(p.overview) || '');
        const features = App.pick(p.features) || [];
        const icons = p.featureIcons || [];
        const highlights = p.highlights || [];
        const pipeline = p.pipeline || [];
        const gallery = (p.gallery && p.gallery.length > 1) ? p.gallery : null;

        const order = ORDER();
        const pos = order.indexOf(id);
        const prevId = order[(pos - 1 + order.length) % order.length];
        const nextId = order[(pos + 1) % order.length];
        const prev = P()[prevId], next = P()[nextId];

        const glanceLinks = [
            p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener noreferrer"><span><i class="fas fa-circle-play"></i> ${esc(t('demo', 'Live demo'))}</span><i class="fas fa-arrow-up-right-from-square"></i></a>` : '',
            p.video ? `<a href="${esc(p.video)}" target="_blank" rel="noopener noreferrer"><span><i class="fas fa-play"></i> ${esc(t('video', 'Watch the demo'))}</span><i class="fas fa-arrow-up-right-from-square"></i></a>` : '',
            p.github ? `<a href="${esc(p.github)}" target="_blank" rel="noopener noreferrer"><span><i class="fab fa-github"></i> ${esc(t('github', 'View the code'))}</span><i class="fas fa-arrow-up-right-from-square"></i></a>` : ''
        ].join('');

        app.innerHTML = `
        <section class="pp-hero" style="--accent:${p.accent}">
            <div class="container">
                <nav class="crumbs hero-anim" style="--d:.05s" aria-label="Breadcrumb">
                    <a href="index.html">${esc(App.t('pp.home', 'Home'))}</a><i class="fas fa-chevron-right"></i>
                    <a href="index.html#projects">${esc(App.t('nav.projects', 'Projects'))}</a><i class="fas fa-chevron-right"></i>
                    <span>${esc(cat)}</span>
                </nav>
                <div class="pp-badges hero-anim" style="--d:.1s">${badges}</div>
                <h1 class="pp-title"><span class="hero-line"><span class="split">${esc(tt.main)}</span></span></h1>
                ${tt.sub ? `<p class="pp-kicker hero-anim" style="--d:.45s">${esc(tt.sub)}</p>` : ''}
                <p class="pp-tagline hero-anim" style="--d:.55s">${esc(App.pick(p.tagline))}</p>
                <dl class="pp-meta hero-anim" style="--d:.65s">
                    <div><dt>${esc(t('category', 'Category'))}</dt><dd>${esc(cat)}</dd></div>
                    <div><dt>${esc(p.year ? t('year', 'Year') : t('context', 'Context'))}</dt><dd>${esc(p.year || (p.org || t('personal', 'Personal / academic')))}</dd></div>
                    <div><dt>${esc(t('status', 'Status'))}</dt><dd>${p.status === 'wip' ? '<span class="pulse-dot" style="display:inline-block;margin-inline-end:8px;background:#fbbf24"></span>' : ''}${esc(status)}</dd></div>
                    <div><dt>${esc(t('stackSize', 'Technologies'))}</dt><dd>${p.stack.length}</dd></div>
                </dl>
                <div class="pp-actions hero-anim" style="--d:.75s">${linkButtons(p)}<a class="btn btn-ghost magnetic" href="#overview"><i class="fas fa-arrow-down"></i> ${esc(t('read', 'Read the case study'))}</a></div>
            </div>
        </section>

        <section class="pp-cover" style="--accent:${p.accent}">
            <div class="container">
                <div class="browser hero-anim" style="--d:.85s" id="cover">
                    <div class="browser-bar"><i></i><i></i><i></i><span class="browser-url">${esc(p.demo ? host(p.demo) : p.github ? host(p.github) : 'localhost:5173')}</span></div>
                    <button class="browser-shot" type="button" style="display:block;width:100%" data-lightbox="${esc(p.image)}" data-lightbox-group="pp" data-lightbox-alt="${esc(tt.main)}" data-cursor="view" data-cursor-label="${esc(App.t('cursor.zoom', 'Zoom'))}">
                        <img src="${esc(p.image)}" alt="${esc(tt.main)} — ${esc(t('cover', 'screenshot'))}">
                    </button>
                </div>
            </div>
        </section>

        ${highlights.length ? `
        <section class="pp-section" style="--accent:${p.accent}">
            <div class="container">
                <span class="eyebrow reveal">${esc(t('metrics', 'By the numbers'))}</span>
                <div class="metrics" data-stagger="0.08">
                    ${highlights.map(h => `<div class="metric glass"><b>${numHTML(h.num)}</b><span>${esc(App.pick(h.label))}</span></div>`).join('')}
                </div>
            </div>
        </section>` : ''}

        <section class="pp-section" id="overview" style="--accent:${p.accent}">
            <div class="container overview-grid">
                <div>
                    <span class="eyebrow reveal">${esc(t('overview', 'Overview'))}</span>
                    <h2 class="pp-h2 reveal">${esc(t('overviewTitle', 'The problem & the solution'))}</h2>
                    <div class="overview-text">${overview.map(s => `<p>${esc(s)}</p>`).join('')}</div>
                </div>
                <aside class="glance glass">
                    <div class="glance-block">
                        <h3>${esc(t('stack', 'Tech stack'))}</h3>
                        <div class="chips">${p.stack.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div>
                    </div>
                    ${p.team ? `<div class="glance-block"><h3>${esc(t('team', 'Team'))}</h3><p class="glance-team">${esc(p.team)}</p></div>` : ''}
                    ${glanceLinks ? `<div class="glance-block"><h3>${esc(t('links', 'Links'))}</h3><div class="glance-links">${glanceLinks}</div></div>` : ''}
                </aside>
            </div>
        </section>

        ${pipeline.length ? `
        <section class="pp-section" style="--accent:${p.accent}">
            <div class="container">
                <span class="eyebrow reveal">${esc(t('pipeline', 'How it works'))}</span>
                <h2 class="pp-h2 reveal">${esc(t('pipelineTitle', 'The pipeline, step by step'))}</h2>
                <p class="pp-h2-sub reveal">${esc(t('pipelineSub', 'Each stage hands clean, validated output to the next — this is what happens between input and answer.'))}</p>
                <div class="pipeline" style="--n:${pipeline.length}" data-stagger="0.1">
                    ${pipeline.map(s => `<div class="step"><div class="step-icon"><i class="fas ${esc(s.icon)}"></i></div><div><h4>${esc(App.pick(s.t))}</h4><p>${esc(App.pick(s.d))}</p></div></div>`).join('')}
                    <div class="pipe-line" aria-hidden="true"><span></span></div>
                </div>
            </div>
        </section>` : ''}

        ${features.length ? `
        <section class="pp-section" style="--accent:${p.accent}">
            <div class="container">
                <span class="eyebrow reveal">${esc(t('features', 'Key features'))}</span>
                <h2 class="pp-h2 reveal">${esc(t('featuresTitle', 'What it does'))}</h2>
                <div class="features" data-stagger="0.07" style="margin-top:36px">
                    ${features.map((f, i) => `<div class="feature glass"><i class="fas ${esc(icons[i] || 'fa-check')}"></i><p>${esc(f)}</p></div>`).join('')}
                </div>
            </div>
        </section>` : ''}

        ${gallery ? `
        <section class="pp-section" style="--accent:${p.accent}">
            <div class="container">
                <span class="eyebrow reveal">${esc(t('gallery', 'Gallery'))}</span>
                <h2 class="pp-h2 reveal">${esc(t('galleryTitle', 'Inside the product'))}</h2>
                <p class="pp-h2-sub reveal">${esc(t('galleryHint', 'Click an image to enlarge'))}</p>
                <div class="gallery" data-stagger="0.1">
                    ${gallery.map((g, i) => `<button class="shot" type="button" data-lightbox="${esc(g)}" data-lightbox-group="pp-gallery" data-lightbox-alt="${esc(tt.main)} — ${i + 1}" data-cursor="view" data-cursor-label="${esc(App.t('cursor.zoom', 'Zoom'))}"><img src="${esc(g)}" alt="${esc(tt.main)} — ${i + 1}" loading="lazy" decoding="async"></button>`).join('')}
                </div>
            </div>
        </section>` : ''}

        <section class="pp-section">
            <div class="container">
                <div class="pp-nav" data-stagger="0.1">
                    <a class="pp-next" href="project.html?id=${prevId}" data-cursor="view">
                        <img src="${esc(prev.image)}" alt="" loading="lazy" decoding="async">
                        <small><i class="fas fa-arrow-left"></i> ${esc(t('prev', 'Previous project'))}</small>
                        <b>${esc(splitTitle(prev).main)}</b>
                    </a>
                    <a class="pp-next is-next" href="project.html?id=${nextId}" data-cursor="view">
                        <img src="${esc(next.image)}" alt="" loading="lazy" decoding="async">
                        <small>${esc(t('next', 'Next project'))} <i class="fas fa-arrow-right"></i></small>
                        <b>${esc(splitTitle(next).main)}</b>
                    </a>
                </div>
            </div>
        </section>

        <section class="pp-section" style="padding-top:0">
            <div class="container">
                <div class="pp-cta">
                    <h2>${esc(t('ctaTitle', 'Like what you see?'))}</h2>
                    <p>${esc(t('ctaText', "Let's talk about how I can help build your next AI product."))}</p>
                    <div class="pp-cta-actions">
                        <a class="btn btn-primary magnetic" href="mailto:raedbouhali@gmail.com"><i class="fas fa-paper-plane"></i> ${esc(t('ctaBtn', 'Get in touch'))}</a>
                        <a class="btn btn-ghost magnetic" href="index.html#projects"><i class="fas fa-grip"></i> ${esc(t('back', 'All projects'))}</a>
                    </div>
                </div>
            </div>
        </section>`;
        return p;
    }

    /* Cover image flattens from a 3D tilt as you scroll */
    /* Cover image flattens from a 3D tilt as you scroll.
       Listeners are registered once; the cover's position is measured on
       layout changes only (its untransformed parent is measured). */
    let coverTop = 0, coverTicking = false, coverLastP = -1;
    function updateCover() {
        coverTicking = false;
        const cover = $('#cover');
        if (!cover) return;
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh - (coverTop - App.scrollY)) / (vh * 0.9)));
        if (Math.abs(p - coverLastP) < 0.001) return;
        coverLastP = p;
        cover.style.setProperty('--crx', ((1 - p) * 24).toFixed(2) + 'deg');
        cover.style.setProperty('--cs', (0.9 + p * 0.1).toFixed(4));
    }
    function initCoverScroll() {
        if (App.reduceMotion) return;
        App.onLayout(() => {
            const cover = $('#cover');
            if (!cover) return;
            coverTop = cover.parentElement.getBoundingClientRect().top + window.scrollY;
            coverLastP = -1;
            updateCover();
        });
        window.addEventListener('scroll', () => { if (!coverTicking) { coverTicking = true; requestAnimationFrame(updateCover); } }, { passive: true });
    }

    function wire(p) {
        App.splitChars($('#app'));
        App.observeReveal($('#app'));
        App.observeCounters($('#app'));
        App.bindMagnetic($('#app'));
        App.bindTilt($('#app'));
        App.relayout();
        if (App.scene && App.scene.ok) {
            const shape = !p ? 'sphere' : p.category === 'ai' ? 'network' : p.category === 'game' ? 'cube' : 'knot';
            App.scene.morph(shape, { size: 0.42, alpha: 0.4 });
        }
    }

    function start() {
        App.boot();
        initCoverScroll();
        const p = render();
        wire(p);
        requestAnimationFrame(() => document.body.classList.add('is-ready'));
        document.addEventListener('langchange', () => {
            const y = window.scrollY;
            const p2 = render();
            wire(p2);
            $$('#app .reveal, #app .reveal-scale').forEach(el => el.classList.add('is-in'));
            window.scrollTo(0, y);
        });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
