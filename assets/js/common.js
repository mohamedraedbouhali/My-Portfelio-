/* =========================================================================
   App — shared behaviour for every page
   i18n · cursor · magnetic · tilt · reveal · transitions · lightbox · toast
   ========================================================================= */
(function () {
    'use strict';

    const LANGS = ['en', 'fr', 'es', 'de', 'ar'];
    const store = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
    };
    const session = {
        get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } },
        del(k) { try { sessionStorage.removeItem(k); } catch (e) { /* ignore */ } }
    };

    const mq = q => window.matchMedia && window.matchMedia(q).matches;

    const App = window.App = {
        lang: 'en',
        reduceMotion: mq('(prefers-reduced-motion: reduce)'),
        finePointer: mq('(pointer: fine)') && mq('(hover: hover)'),
        store, session,

        t(key, fallback) {
            const d = window.I18N || {};
            const v = (d[App.lang] || {})[key];
            if (v != null) return v;
            const e = (d.en || {})[key];
            return e != null ? e : (fallback != null ? fallback : key);
        },
        pick(v) {
            if (v && typeof v === 'object' && !Array.isArray(v)) return v[App.lang] != null ? v[App.lang] : v.en;
            return v;
        },
        esc(s) {
            return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
        },
        initialLang() {
            const saved = store.get('portfolioLang');
            return LANGS.includes(saved) ? saved : 'en';
        }
    };

    /* ---------------- i18n ---------------- */
    const originals = new WeakMap();
    const attrOriginals = new WeakMap();

    App.applyI18n = function (root) {
        root = root || document;
        const dict = (window.I18N || {})[App.lang] || {};
        const useDict = App.lang !== 'en';
        root.querySelectorAll('[data-i18n]').forEach(el => {
            if (!originals.has(el)) originals.set(el, el.innerHTML);
            const v = useDict ? dict[el.dataset.i18n] : null;
            const next = v != null ? v : originals.get(el);
            if (el.innerHTML !== next) el.innerHTML = next;
        });
        root.querySelectorAll('[data-i18n-attr]').forEach(el => {
            let o = attrOriginals.get(el);
            if (!o) { o = {}; attrOriginals.set(el, o); }
            el.dataset.i18nAttr.split(';').forEach(pair => {
                const parts = pair.split(':');
                const attr = (parts[0] || '').trim(), key = (parts[1] || '').trim();
                if (!attr || !key) return;
                if (!(attr in o)) o[attr] = el.getAttribute(attr) || '';
                const v = useDict ? dict[key] : null;
                el.setAttribute(attr, v != null ? v : o[attr]);
            });
        });
    };

    App.setLang = function (lang, persist) {
        if (!LANGS.includes(lang)) lang = 'en';
        App.lang = lang;
        if (persist !== false) store.set('portfolioLang', lang);
        const html = document.documentElement;
        html.lang = lang;
        html.dir = lang === 'ar' ? 'rtl' : 'ltr';
        App.applyI18n();
        document.querySelectorAll('[data-lang-current]').forEach(el => { el.textContent = lang.toUpperCase(); });
        document.querySelectorAll('[data-set-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setLang === lang)));
        document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
    };

    function initLangMenu() {
        document.querySelectorAll('.lang').forEach(wrap => {
            const toggle = wrap.querySelector('.lang-toggle');
            if (!toggle) return;
            const close = () => { wrap.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); };
            toggle.addEventListener('click', e => {
                e.stopPropagation();
                const open = !wrap.classList.contains('is-open');
                wrap.classList.toggle('is-open', open);
                toggle.setAttribute('aria-expanded', String(open));
            });
            document.addEventListener('click', e => { if (!wrap.contains(e.target)) close(); });
            document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
            wrap.addEventListener('click', e => { if (e.target.closest('[data-set-lang]')) close(); });
        });
        document.addEventListener('click', e => {
            const b = e.target.closest('[data-set-lang]');
            if (b) App.setLang(b.dataset.setLang);
        });
    }

    /* ---------------- Custom cursor ---------------- */
    function initCursor() {
        const el = document.querySelector('.cursor');
        if (!el || !App.finePointer || App.reduceMotion) return;
        document.documentElement.classList.add('has-cursor');
        const dot = el.querySelector('.cursor-dot');
        const ring = el.querySelector('.cursor-ring');
        const label = el.querySelector('.cursor-label');
        let x = -100, y = -100, rx = -100, ry = -100;
        // the trailing ring only animates while it is catching up, then the loop sleeps
        let running = false;
        const loop = () => {
            rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
            if (Math.abs(x - rx) < 0.15 && Math.abs(y - ry) < 0.15) { rx = x; ry = y; running = false; }
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
            if (running) requestAnimationFrame(loop);
        };
        window.addEventListener('pointermove', e => {
            x = e.clientX; y = e.clientY;
            dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            if (el.classList.contains('is-hidden')) el.classList.remove('is-hidden');
            if (!running) { running = true; requestAnimationFrame(loop); }
        }, { passive: true });
        document.addEventListener('pointerover', e => {
            const view = e.target.closest('[data-cursor="view"]');
            const hov = e.target.closest('a, button, [role="button"], [data-cursor], .chip, label');
            el.classList.toggle('is-view', !!view);
            el.classList.toggle('is-hover', !!hov && !view);
            if (view) label.textContent = view.dataset.cursorLabel || App.t('cursor.view', 'View');
        });
        document.addEventListener('pointerdown', () => el.classList.add('is-down'));
        document.addEventListener('pointerup', () => el.classList.remove('is-down'));
        document.documentElement.addEventListener('pointerleave', () => el.classList.add('is-hidden'));
    }

    /* ---------------- Magnetic buttons ---------------- */
    App.bindMagnetic = function (root) {
        if (!App.finePointer || App.reduceMotion) return;
        (root || document).querySelectorAll('.magnetic').forEach(el => {
            if (el._mag) return;
            el._mag = true;
            const s = parseFloat(el.dataset.magnetic || '0.28');
            let r = null, ver = -1;
            el.addEventListener('pointerenter', () => { r = el.getBoundingClientRect(); ver = scrollVersion; });
            el.addEventListener('pointermove', e => {
                if (!r || ver !== scrollVersion) { el.style.transform = ''; r = el.getBoundingClientRect(); ver = scrollVersion; }
                const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
                el.style.transform = `translate(${dx * s}px, ${dy * s}px)`;
            });
            el.addEventListener('pointerleave', () => { el.style.transform = ''; r = null; });
        });
    };

    // bumped on every scroll so hover handlers know their cached rects are stale
    let scrollVersion = 0;
    window.addEventListener('scroll', () => { scrollVersion++; }, { passive: true });

    /* ---------------- 3D tilt ----------------
       The 3D transform (and its GPU layer) only exists while the pointer is
       over the card: .tilt-on is added on enter and removed after the card
       has eased back to flat. */
    App.bindTilt = function (root) {
        if (!App.finePointer || App.reduceMotion) return;
        (root || document).querySelectorAll('[data-tilt]').forEach(el => {
            if (el._tilt) return;
            el._tilt = true;
            const max = parseFloat(el.dataset.tilt) || 8;
            let raf = 0, off = 0, r = null, ver = -1;
            el.addEventListener('pointerenter', () => {
                clearTimeout(off);
                r = el.getBoundingClientRect(); ver = scrollVersion;
                el.classList.add('tilt-on');
            });
            el.addEventListener('pointermove', e => {
                if (!r || ver !== scrollVersion) { r = el.getBoundingClientRect(); ver = scrollVersion; }
                const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
                cancelAnimationFrame(raf);
                raf = requestAnimationFrame(() => {
                    el.style.setProperty('--rx', ((0.5 - py) * max).toFixed(2) + 'deg');
                    el.style.setProperty('--ry', ((px - 0.5) * max).toFixed(2) + 'deg');
                    el.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
                    el.style.setProperty('--my', (py * 100).toFixed(1) + '%');
                    if (!el.classList.contains('is-tilting')) el.classList.add('is-tilting', 'tilt-on');
                });
            });
            el.addEventListener('pointerleave', () => {
                cancelAnimationFrame(raf);
                r = null;
                el.style.setProperty('--rx', '0deg');
                el.style.setProperty('--ry', '0deg');
                el.classList.remove('is-tilting');
                clearTimeout(off);
                off = setTimeout(() => el.classList.remove('tilt-on'), 800);
            });
        });
    };

    /* ---------------- Layout cache ----------------
       Anything that needs element positions measures them here (on resize,
       font/image load, language change, body size change) instead of
       reading layout on every scroll frame. */
    const layoutFns = [];
    let layoutRaf = 0;
    App.onLayout = function (fn) { layoutFns.push(fn); };
    App.relayout = function () {
        if (layoutRaf) return;
        layoutRaf = requestAnimationFrame(() => { layoutRaf = 0; layoutFns.forEach(fn => fn()); });
    };
    function initLayoutWatch() {
        window.addEventListener('resize', App.relayout, { passive: true });
        window.addEventListener('load', App.relayout);
        document.addEventListener('langchange', App.relayout);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(App.relayout);
        if ('ResizeObserver' in window) new ResizeObserver(App.relayout).observe(document.body);
    }
    App.scrollY = window.scrollY;
    window.addEventListener('scroll', () => { App.scrollY = window.scrollY; }, { passive: true });

    // While the page is scrolling, cards passing under a still cursor would
    // fire hover effects and 3D tilts every frame. Hover is switched off until
    // scrolling settles (standard scroll-performance technique).
    function initScrollHoverGuard() {
        if (!App.finePointer) return;
        const root = document.documentElement;
        let t = 0;
        window.addEventListener('scroll', () => {
            if (!root.classList.contains('is-scrolling')) root.classList.add('is-scrolling');
            clearTimeout(t);
            t = setTimeout(() => root.classList.remove('is-scrolling'), 180);
        }, { passive: true });
    }

    /* ---------------- Reveal on scroll ---------------- */
    let revealIO = null;
    App.observeReveal = function (root) {
        root = root || document;
        root.querySelectorAll('[data-stagger]').forEach(group => {
            const step = parseFloat(group.dataset.stagger) || 0.08;
            Array.from(group.children).forEach((c, i) => { if (!c.style.getPropertyValue('--d')) c.style.setProperty('--d', (i * step).toFixed(2) + 's'); });
        });
        const els = root.querySelectorAll('.reveal:not(.is-in), .reveal-scale:not(.is-in)');
        if (App.reduceMotion || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
        if (!revealIO) {
            revealIO = new IntersectionObserver(entries => {
                entries.forEach(en => {
                    if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target); }
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        }
        els.forEach(el => revealIO.observe(el));
    };

    /* ---------------- Split text into animated characters ---------------- */
    App.splitChars = function (root) {
        let i = 0;
        (root || document).querySelectorAll('.split').forEach(el => {
            if (el.dataset.splitDone) return;
            const text = el.textContent;
            el.dataset.splitDone = '1';
            el.setAttribute('aria-hidden', 'true');
            // Arabic letters must stay joined, so Arabic words animate as one unit
            const isArabic = Array.from(text).some(c => c.charCodeAt(0) >= 0x0600 && c.charCodeAt(0) <= 0x06FF);
            el.setAttribute('dir', isArabic ? 'rtl' : 'ltr');
            el.innerHTML = text.trim().split(/\s+/).map(word => {
                const pieces = isArabic ? [word] : Array.from(word);
                return '<span class="word">' + pieces.map(ch => `<span class="char" style="--i:${i++}">${App.esc(ch)}</span>`).join('') + '</span>';
            }).join(' ');
        });
    };

    /* ---------------- Counters ---------------- */
    App.animateCounter = function (el) {
        const raw = el.dataset.to;
        const to = parseFloat(raw);
        if (isNaN(to)) return;
        const dec = (raw.split('.')[1] || '').length;
        const dur = parseInt(el.dataset.duration || '1800', 10);
        const prefix = el.dataset.prefix || '', suffix = el.dataset.suffix || '';
        const fmt = v => {
            const s = dec ? v.toFixed(dec) : String(Math.round(v));
            return prefix + s + suffix;
        };
        if (App.reduceMotion) { el.textContent = fmt(to); return; }
        const start = performance.now();
        const tick = now => {
            const p = Math.min(1, (now - start) / dur);
            const e = 1 - Math.pow(1 - p, 4);
            el.textContent = fmt(to * e);
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    };
    App.observeCounters = function (root) {
        const els = (root || document).querySelectorAll('[data-to]:not([data-counted])');
        if (!('IntersectionObserver' in window)) { els.forEach(App.animateCounter); return; }
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                en.target.dataset.counted = '1';
                App.animateCounter(en.target);
                io.unobserve(en.target);
            });
        }, { threshold: 0.5 });
        els.forEach(el => io.observe(el));
    };

    /* ---------------- Toast ---------------- */
    let toastTimer = 0;
    App.toast = function (msg) {
        let t = document.querySelector('.toast');
        if (!t) {
            t = document.createElement('div');
            t.className = 'toast';
            t.setAttribute('role', 'status');
            t.setAttribute('aria-live', 'polite');
            document.body.appendChild(t);
        }
        t.innerHTML = '<i class="fas fa-circle-check"></i><span></span>';
        t.querySelector('span').textContent = msg;
        requestAnimationFrame(() => t.classList.add('is-visible'));
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2200);
    };

    App.copy = function (text) {
        const done = () => App.toast(App.t('toast.copied', 'Copied to clipboard'));
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text).then(done, () => fallback());
        }
        return Promise.resolve(fallback());
        function fallback() {
            const ta = document.createElement('textarea');
            ta.value = text; ta.setAttribute('readonly', '');
            ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
            ta.remove();
        }
    };

    /* ---------------- Lightbox ---------------- */
    function initLightbox() {
        const lb = document.querySelector('.lightbox');
        if (!lb) return;
        const img = lb.querySelector('img');
        const cap = lb.querySelector('.lb-caption');
        let group = [], idx = 0, lastFocus = null;
        const show = () => {
            const it = group[idx];
            img.src = it.src; img.alt = it.alt || '';
            cap.textContent = it.alt || '';
            lb.querySelectorAll('.lb-prev, .lb-next').forEach(b => { b.hidden = group.length < 2; });
        };
        const open = (trigger) => {
            const name = trigger.dataset.lightboxGroup;
            const all = name ? Array.from(document.querySelectorAll(`[data-lightbox][data-lightbox-group="${name}"]`)) : [trigger];
            group = all.map(t => ({ src: t.dataset.lightbox, alt: t.dataset.lightboxAlt || t.getAttribute('aria-label') || '' }));
            idx = Math.max(0, all.indexOf(trigger));
            lastFocus = document.activeElement;
            show();
            lb.classList.add('is-open');
            lb.setAttribute('aria-hidden', 'false');
            lb.querySelector('.lb-close').focus();
        };
        const close = () => {
            lb.classList.remove('is-open');
            lb.setAttribute('aria-hidden', 'true');
            if (lastFocus) lastFocus.focus();
        };
        const go = d => { idx = (idx + d + group.length) % group.length; show(); };
        document.addEventListener('click', e => {
            const t = e.target.closest('[data-lightbox]');
            if (t) { e.preventDefault(); open(t); }
        });
        lb.addEventListener('click', e => {
            if (e.target.closest('.lb-close') || e.target === lb) close();
            else if (e.target.closest('.lb-prev')) go(-1);
            else if (e.target.closest('.lb-next')) go(1);
        });
        document.addEventListener('keydown', e => {
            if (!lb.classList.contains('is-open')) return;
            if (e.key === 'Escape') close();
            if (e.key === 'ArrowRight') go(document.documentElement.dir === 'rtl' ? -1 : 1);
            if (e.key === 'ArrowLeft') go(document.documentElement.dir === 'rtl' ? 1 : -1);
        });
    }

    /* ---------------- Page transitions ---------------- */
    function initTransitions() {
        const pt = document.querySelector('.page-transition');
        if (!pt) return;
        const reveal = () => {
            pt.classList.add('no-anim', 'is-active');
            void pt.offsetWidth;
            pt.classList.remove('no-anim', 'is-active');
            pt.classList.add('is-leaving');
            setTimeout(() => { pt.classList.add('no-anim'); pt.classList.remove('is-leaving'); void pt.offsetWidth; pt.classList.remove('no-anim'); }, 700);
        };
        App.cameFromTransition = session.get('mrb-pt') === '1';
        if (App.cameFromTransition) {
            session.del('mrb-pt');
            if (!App.reduceMotion) reveal();
        }
        document.addEventListener('click', e => {
            const a = e.target.closest('a[href]');
            if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            if (a.target === '_blank' || a.hasAttribute('download') || a.dataset.noTransition != null) return;
            let url;
            try { url = new URL(a.href, location.href); } catch (err) { return; }
            if (url.protocol !== location.protocol || url.host !== location.host) return;
            if (url.pathname === location.pathname && url.search === location.search) return; // same page / anchor
            const file = url.pathname.split('/').pop();
            if (file.includes('.') && !/\.html?$/i.test(file)) return; // PDFs, images…
            if (App.reduceMotion) return;
            e.preventDefault();
            session.set('mrb-pt', '1');
            pt.classList.add('is-active');
            setTimeout(() => { location.href = url.href; }, 560);
        });
        window.addEventListener('pageshow', e => {
            if (e.persisted) pt.classList.remove('is-active', 'is-leaving');
        });
    }

    /* ---------------- Scroll progress + back to top ---------------- */
    function initScrollUI() {
        const bar = document.querySelector('.scroll-progress');
        const top = document.querySelector('.to-top');
        const ring = top && top.querySelector('.fill');
        const nav = document.querySelector('.nav');
        const C = 163.4;
        let ticking = false, max = 1, vh = window.innerHeight, lastP = -1, lastTop = null, lastNav = null;
        const update = () => {
            ticking = false;
            const y = App.scrollY;
            const p = Math.min(1, Math.max(0, y / max));
            if (Math.abs(p - lastP) > 0.0005) {
                lastP = p;
                if (bar) bar.style.transform = `scaleX(${p.toFixed(4)})`;
                if (ring) ring.style.strokeDashoffset = (C * (1 - p)).toFixed(2);
            }
            const showTop = y > vh * 0.8, scrolled = y > 30;
            if (top && showTop !== lastTop) { lastTop = showTop; top.classList.toggle('is-visible', showTop); }
            if (nav && scrolled !== lastNav) { lastNav = scrolled; nav.classList.toggle('is-scrolled', scrolled); }
        };
        window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
        App.onLayout(() => {
            vh = window.innerHeight;
            max = Math.max(1, document.documentElement.scrollHeight - vh);
            update();
        });
        if (top) top.addEventListener('click', () => window.scrollTo({ top: 0, behavior: App.reduceMotion ? 'auto' : 'smooth' }));
    }

    /* ---------------- Boot ---------------- */
    App.boot = function () {
        document.documentElement.classList.remove('no-js');
        document.documentElement.classList.add('js');
        App.setLang(App.initialLang(), false);
        initLayoutWatch();
        initScrollHoverGuard();
        initLangMenu();
        initCursor();
        initLightbox();
        initTransitions();
        initScrollUI();
        App.bindMagnetic();
        App.bindTilt();
        if (window.Scene) {
            App.scene = window.Scene.init({ canvas: '.bg-scene', reduceMotion: App.reduceMotion });
            if (App.scene.ok) App.onLayout(() => App.scene.measure());
        }
        document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
        App.relayout();
    };
})();
