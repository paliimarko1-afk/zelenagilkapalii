(function () {
  'use strict';

  /* ── Mobile nav ── */
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
      document.body.style.overflow = !expanded ? 'hidden' : '';
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !navToggle.contains(e.target) && nav.classList.contains('is-open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        navToggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ── Reveal on scroll ── */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });
    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ── Count-up numbers ── */
  const counters = document.querySelectorAll('.num[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    const countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const suffix = el.dataset.suffix || '';
          const duration = 1600;
          const startTime = performance.now();

          function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const ease = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(ease * target);
            el.textContent = current.toLocaleString('uk-UA') + suffix;
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              el.textContent = target.toLocaleString('uk-UA') + suffix;
            }
          }

          requestAnimationFrame(update);
          countObserver.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach(function (el) {
      countObserver.observe(el);
    });
  }

  /* ── Current year ── */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ── Page transitions ── */
  document.querySelectorAll('a[href]').forEach(function (link) {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (link.target === '_blank') return;

    link.addEventListener('click', function (e) {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) return;
      e.preventDefault();
      document.body.classList.add('is-transitioning');
      setTimeout(function () {
        window.location.href = href;
      }, 420);
    });
  });
})();


/* ── Works carousel ── */
document.querySelectorAll('[data-carousel]').forEach(function (box) {
  var track = box.querySelector('.works-track');
  box.querySelector('.prev').addEventListener('click', function () { track.scrollBy({ left: -track.clientWidth * 0.8, behavior: 'smooth' }); });
  box.querySelector('.next').addEventListener('click', function () { track.scrollBy({ left: track.clientWidth * 0.8, behavior: 'smooth' }); });
});


/* ══ Polish v2 ══ */
(function () {
  var d = document, body = d.body, header = d.querySelector('.site-header');
  // skip link
  var sk = d.createElement('a'); sk.className = 'skip-link'; sk.href = '#main'; sk.textContent = 'Перейти до змісту';
  sk.addEventListener('click', function (e) { e.preventDefault(); var m = d.querySelector('main:not([hidden])'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); m.scrollIntoView(); } });
  body.insertBefore(sk, body.firstChild);
  // progress bar + header state + back-to-top
  var bar = d.createElement('div'); bar.className = 'scroll-progress'; body.appendChild(bar);
  var fab = d.createElement('div'); fab.className = 'fab';
  fab.innerHTML = '<a class="fab-call" href="tel:+380676723989" aria-label="Подзвонити">&#9742;</a><button class="fab-top" type="button" aria-label="Нагору">&#8593;</button>';
  body.appendChild(fab); var top = fab.querySelector('.fab-top');
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
  var tick = false;
  function onScroll() {
    var y = window.scrollY, h = d.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(y / h, 1) : 0) + ')';
    if (header) header.classList.toggle('is-scrolled', y > 24);
    top.classList.toggle('show', y > 600); tick = false;
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true }); onScroll();
  // burger menu
  var nav = d.querySelector('.site-header .nav');
  if (header && nav) {
    nav.id = nav.id || 'site-nav';
    var bt = d.createElement('button'); bt.className = 'nav-toggle'; bt.type = 'button'; bt.setAttribute('aria-label', 'Меню'); bt.setAttribute('aria-expanded', 'false'); bt.setAttribute('aria-controls', nav.id); bt.innerHTML = '<span></span>';
    header.appendChild(bt);
    function close() { nav.classList.remove('is-open'); bt.setAttribute('aria-expanded', 'false'); }
    bt.addEventListener('click', function (e) { e.stopPropagation(); var o = nav.classList.toggle('is-open'); bt.setAttribute('aria-expanded', o); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) close(); });
    d.addEventListener('click', function (e) { if (!header.contains(e.target)) close(); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 980) close(); });
    window.addEventListener('hashchange', close);
  }
  // works carousel: drag + lightbox
  var imgs = [].slice.call(d.querySelectorAll('.works-item img, .bento img, .gallery-grid img, .gallery img, .proj-grid img, .design-photo img, .trio img')), lb, idx = 0;
  d.querySelectorAll('.works-track').forEach(function (t) {
    var down = false, sx = 0, sl = 0, moved = false;
    t.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; t.classList.add('is-drag'); } t.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', function () { down = false; t.classList.remove('is-drag'); });
    t.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') t.scrollBy({ left: 300, behavior: 'smooth' }); if (e.key === 'ArrowLeft') t.scrollBy({ left: -300, behavior: 'smooth' }); });
  });
  if (imgs.length) {
    lb = d.createElement('div'); lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-label', 'Перегляд фото');
    lb.innerHTML = '<button class="lb-close" aria-label="Закрити">&times;</button><button class="lb-prev" aria-label="Попереднє">&#8249;</button><img alt=""><button class="lb-next" aria-label="Наступне">&#8250;</button><p class="lb-cap"></p>';
    body.appendChild(lb);
    var li = lb.querySelector('img');
    function openAt(i) { idx = (i + imgs.length) % imgs.length; li.src = imgs[idx].src; li.alt = imgs[idx].alt; var lc = lb.querySelector('.lb-cap'); lc.innerHTML = (imgs[idx].dataset.tag ? '<b>' + imgs[idx].dataset.tag + '</b>' : '') + imgs[idx].alt; lb.classList.add('open'); }
    imgs.slice().forEach(function (im) { im.addEventListener('click', function () { var g = im.closest('.works-track, .bento, .gallery-grid, .gallery, .proj-grid, .trio'); imgs = g ? [].slice.call(g.querySelectorAll('img')) : [im]; openAt(imgs.indexOf(im)); }); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-close')) lb.classList.remove('open'); });
    lb.querySelector('.lb-prev').addEventListener('click', function () { openAt(idx - 1); });
    lb.querySelector('.lb-next').addEventListener('click', function () { openAt(idx + 1); });
    d.addEventListener('keydown', function (e) { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') lb.classList.remove('open'); if (e.key === 'ArrowLeft') openAt(idx - 1); if (e.key === 'ArrowRight') openAt(idx + 1); });
  }
  // price search
  var q = d.getElementById('price-search');
  if (q) q.addEventListener('input', function () {
    var v = q.value.trim().toLowerCase(), wrap = d.querySelector('.price-wrap'), any = false;
    d.querySelectorAll('.price-group').forEach(function (g) {
      var vis = 0;
      g.querySelectorAll('tbody tr').forEach(function (r) { var m = !v || (!r.classList.contains('sub') && r.textContent.toLowerCase().indexOf(v) > -1); r.style.display = m ? '' : 'none'; if (m && !r.classList.contains('sub')) vis++; });
      g.style.display = vis ? '' : 'none'; if (vis) any = true;
    });
    wrap.classList.toggle('no-results', !any);
  });
})();


/* ══ Creative v3 ══ */
(function () {
  var d = document, body = d.body, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, fine = window.matchMedia('(hover: hover)').matches;
  // intro curtain (once per session)
  try { if (!calm && !sessionStorage.getItem('zg-intro')) { sessionStorage.setItem('zg-intro', '1'); var lg = d.querySelector('.brand-logo'); var it = d.createElement('div'); it.className = 'zg-intro'; it.setAttribute('aria-hidden', 'true'); it.innerHTML = '<img alt="" src="' + (lg ? lg.src : '') + '">'; body.appendChild(it); setTimeout(function () { it.remove(); }, 1400); } } catch (e) {}
  // hero fx: leaves + spotlight + grain
  function addFx(hero) {
    if (hero.querySelector(':scope > .fx')) return;
    hero.classList.add('has-fx'); var fx = d.createElement('div'); fx.className = 'fx'; fx.setAttribute('aria-hidden', 'true');
    var h = hero.offsetHeight || 500; fx.style.setProperty('--h', h + 'px');
    if (!calm) for (var i = 0; i < 12; i++) { var l = d.createElement('i'); l.className = 'leaf'; var s = 12 + Math.random() * 26;
      l.style.cssText = '--l:' + (Math.random() * 100).toFixed(1) + '%;--s:' + s.toFixed(0) + 'px;--d:' + (16 + Math.random() * 16).toFixed(1) + 's;--dl:-' + (Math.random() * 28).toFixed(1) + 's;--x:' + ((Math.random() - .5) * 160).toFixed(0) + 'px;--b:' + (s < 18 ? 1.5 : 0) + 'px'; fx.appendChild(l); }
    hero.insertBefore(fx, hero.firstChild);
    if (fine) { var raf = 0; hero.addEventListener('pointermove', function (e) { if (raf) return; raf = requestAnimationFrame(function () { var r = hero.getBoundingClientRect(); fx.style.setProperty('--mx', (e.clientX - r.left) + 'px'); fx.style.setProperty('--my', (e.clientY - r.top) + 'px'); raf = 0; }); }); }
  }
  d.querySelectorAll('main > section:first-child').forEach(addFx);
  // marquee ribbon after the home hero
  d.querySelectorAll('main').forEach(function (m) {
    if (!m.querySelector('h1 span') || m.querySelector('.marquee')) return;
    var words = ['Газони', 'Автоматичний полив', 'Ландшафтний дизайн', 'Озеленення', 'Проєктування', 'Догляд за ділянкою'], one = words.map(function (w) { return '<span>' + w + '</span>'; }).join('');
    var mq = d.createElement('div'); mq.className = 'marquee'; mq.setAttribute('aria-hidden', 'true'); mq.innerHTML = '<div class="marquee-track">' + one + one + one + one + '</div>';
    var first = m.querySelector(':scope > section:first-child'); if (first) first.after(mq);
  });
  // tilt on cards
  if (fine && !calm) d.querySelectorAll('.reveal [class*="grid"] > *, .reveal [class*="cards"] > *').forEach(function (c) {
    if (c.offsetWidth > 560) return; c.classList.add('tilt');
    c.addEventListener('pointermove', function (e) { var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; c.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg'); c.classList.add('is-tilting'); });
    c.addEventListener('pointerleave', function () { c.classList.remove('is-tilting'); });
  });
  // buttons: ripple + magnetic
  d.addEventListener('pointerdown', function (e) { var b = e.target.closest('.button'); if (!b || calm) return; var r = b.getBoundingClientRect(), s = d.createElement('span'); s.className = 'ripple'; s.style.left = (e.clientX - r.left) + 'px'; s.style.top = (e.clientY - r.top) + 'px'; b.appendChild(s); setTimeout(function () { s.remove(); }, 700); });
  if (fine && !calm) d.querySelectorAll('.button.solid').forEach(function (b) {
    b.addEventListener('pointermove', function (e) { var r = b.getBoundingClientRect(); b.style.setProperty('--tx', ((e.clientX - r.left - r.width / 2) * .18).toFixed(1) + 'px'); b.style.setProperty('--ty', ((e.clientY - r.top - r.height / 2) * .25).toFixed(1) + 'px'); });
    b.addEventListener('pointerleave', function () { b.style.removeProperty('--tx'); b.style.removeProperty('--ty'); });
  });
  // carousel dots
  d.querySelectorAll('.works-carousel').forEach(function (box) {
    var t = box.querySelector('.works-track'), items = t.children, dots = d.createElement('div'); dots.className = 'works-dots';
    for (var i = 0; i < items.length; i++) (function (i) { var b = d.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Фото ' + (i + 1)); b.addEventListener('click', function () { t.scrollTo({ left: items[i].offsetLeft - t.offsetLeft, behavior: 'smooth' }); }); dots.appendChild(b); })(i);
    box.after(dots);
    function upd() { var k = 0, best = 1e9; for (var i = 0; i < items.length; i++) { var dd = Math.abs(items[i].offsetLeft - t.offsetLeft - t.scrollLeft); if (dd < best) { best = dd; k = i; } } if (t.scrollLeft + t.clientWidth >= t.scrollWidth - 4) k = items.length - 1; [].forEach.call(dots.children, function (b, j) { b.classList.toggle('on', j === k); }); }
    t.addEventListener('scroll', function () { requestAnimationFrame(upd); }, { passive: true }); upd();
  });
  // footer watermark
  d.querySelectorAll('.footer').forEach(function (f) { var m = d.createElement('div'); m.className = 'footer-mark'; m.setAttribute('aria-hidden', 'true'); m.textContent = 'Зелена гілка'; f.appendChild(m); });
  // contact modal (header call button)
  var cm = d.createElement('div'); cm.className = 'cmodal'; cm.setAttribute('role', 'dialog'); cm.setAttribute('aria-label', 'Зв’яжіться з нами');
  cm.innerHTML = '<div class="cmodal-box"><button class="cmodal-x" type="button" aria-label="Закрити">&times;</button><h3>Зв’яжіться з нами</h3><p>Зателефонуйте або напишіть — обговоримо вашу ділянку</p><a class="cmodal-phone" href="tel:+380676723989">+38 (067) 672 39 89</a><div class="cmodal-actions"><a class="button solid" href="tel:+380676723989">Подзвонити</a><a class="button solid" href="mailto:paliioksana502@gmail.com?subject=%D0%97%D0%B0%D1%8F%D0%B2%D0%BA%D0%B0%20%D0%B7%20%D1%81%D0%B0%D0%B9%D1%82%D1%83">Написати на пошту</a><button class="ghost-btn" type="button">Скопіювати номер</button></div></div>';
  body.appendChild(cm);
  function shut() { cm.classList.remove('open'); }
  d.querySelectorAll('.site-header > .button').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); cm.classList.add('open'); }); });
  cm.addEventListener('click', function (e) { if (e.target === cm || e.target.classList.contains('cmodal-x')) shut(); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  var cp = cm.querySelector('.ghost-btn'); cp.addEventListener('click', function () { try { navigator.clipboard.writeText('+380676723989'); cp.textContent = 'Скопійовано ✓'; } catch (e) { cp.textContent = '+380676723989'; } setTimeout(function () { cp.textContent = 'Скопіювати номер'; }, 2200); });
})();


/* ══ Works gallery modal ══ */
(function () {
  var d = document, last = null;
  function open(id, from) { var m = d.getElementById(id); if (!m) return; last = from; m.hidden = false; m.classList.add('open'); d.documentElement.style.overflow = 'hidden'; var c = m.querySelector('.gallery-close'); if (c) c.focus(); }
  function shut() { d.querySelectorAll('.gallery-modal.open').forEach(function (m) { m.classList.remove('open'); m.hidden = true; }); d.documentElement.style.overflow = ''; if (last) last.focus(); }
  d.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open-gallery]');
    if (b) { e.preventDefault(); open(b.getAttribute('data-open-gallery'), b); return; }
    if (e.target.closest('.gallery-close') || e.target.classList.contains('gallery-modal')) shut();
  });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') shut(); });
  window.addEventListener('hashchange', function () { if (d.querySelector('.gallery-modal.open')) shut(); });
})();


/* ══ Design upgrades v4 ══ */
(function () {
  var d = document, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.querySelectorAll('.hero').forEach(function (h) {
    var cue = d.createElement('button'); cue.className = 'scroll-cue'; cue.type = 'button'; cue.setAttribute('aria-label', 'Прокрутити вниз');
    cue.addEventListener('click', function () { var n = h.nextElementSibling; if (n) n.scrollIntoView({ behavior: 'smooth' }); });
    h.appendChild(cue);
    window.addEventListener('scroll', function () { cue.classList.toggle('hide', window.scrollY > 80); }, { passive: true });
    var cp = h.querySelector('.hero-copy');
    if (cp && !calm) window.addEventListener('scroll', function () { var y = window.scrollY; if (y < 900) cp.style.setProperty('--py', (y * .1).toFixed(1) + 'px'); }, { passive: true });
  });
})();


/* ══ Reliable photos + flying creatures ══ */
(function () {
  var d = document, body = d.body, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, fine = window.matchMedia('(hover: hover)').matches, W = window.innerWidth, H = window.innerHeight;
  // photos: preload hidden-gallery images, retry failed ones
  window.addEventListener('load', function () { setTimeout(function () { d.querySelectorAll('.gallery-modal img').forEach(function (i) { i.loading = 'eager'; }); }, 900); });
  d.querySelectorAll('img').forEach(function (i) { i.addEventListener('error', function () { if (i.dataset.r || i.src.indexOf('data:') === 0) return; i.dataset.r = 1; var s = i.src.split('?')[0]; i.src = ''; i.src = s + '?r=' + Date.now(); }); });
  if (calm) return;
  // fireflies inside dark heroes
  d.querySelectorAll('.fx').forEach(function (fx) {
    for (var i = 0; i < 22; i++) { var f = d.createElement('b'); f.className = 'ff';
      f.style.cssText = '--x:' + (Math.random() * 100).toFixed(1) + '%;--y:' + (Math.random() * 100).toFixed(1) + '%;--s:' + (2 + Math.random() * 3).toFixed(1) + 'px;--d:' + (5 + Math.random() * 7).toFixed(1) + 's;--b:' + (2.5 + Math.random() * 3).toFixed(1) + 's;--dx:' + ((Math.random() - .5) * 120).toFixed(0) + 'px;--dy:' + ((Math.random() - .5) * 120).toFixed(0) + 'px'; fx.appendChild(f); }
  });
  // falling-leaf trail + leaf burst on buttons
  function spawn(x, y, dx, dy, r, t, s) { var e = d.createElement('i'); e.className = 'trail'; e.style.cssText = 'left:' + x + 'px;top:' + y + 'px;--dx:' + dx + 'px;--dy:' + dy + 'px;--r:' + r + 'deg;--t:' + t + 's;--s:' + s + 'px'; body.appendChild(e); e.addEventListener('animationend', function () { e.remove(); }); }
  if (fine) { var last = 0; window.addEventListener('pointermove', function (e) { var n = Date.now(); if (n - last < 110) return; last = n; spawn(e.clientX, e.clientY, (Math.random() - .5) * 50, 50 + Math.random() * 50, (Math.random() - .5) * 400, 1 + Math.random() * .6, 7 + Math.random() * 6); }, { passive: true }); }
  d.addEventListener('click', function (e) { if (!e.target.closest('.button')) return; for (var i = 0; i < 12; i++) { var a = Math.random() * 6.28, r = 60 + Math.random() * 90; spawn(e.clientX, e.clientY, Math.cos(a) * r, Math.sin(a) * r - 20, Math.random() * 540 - 270, .8 + Math.random() * .5, 9 + Math.random() * 8); } });
})();


/* ══ Category galleries (edit window.ZG to add photos) ══ */
window.ZG={"cats": [{"id": "topiary", "name": "Топіарна стрижка"}, {"id": "lawn", "name": "Газон"}, {"id": "irrigation", "name": "Полив"}, {"id": "design", "name": "Ландшафтний дизайн"}, {"id": "project", "name": "Проєктування"}], "items": {"lawn": [{"f": "lawn-fence-bricks", "t": "Рулонний газон уздовж паркану"}, {"f": "object2-soil", "t": "Підготовка ділянки під газон біля доріжки"}, {"f": "lawn-house-path", "t": "Газон біля будинку з доріжкою"}, {"f": "lawn-fence-sky", "t": "Газон уздовж забору з туями"}, {"f": "lawn-modern-house", "t": "Газон біля сучасного будинку"}, {"f": "lawn-mowing-stripes", "t": "Свіжоскошений газон"}, {"f": "sod-pallet", "t": "Рулони газону на палеті"}, {"f": "sod-laying-2", "t": "Укладання рулонів уздовж паркану"}, {"f": "excavator-prep", "t": "Підготовка ділянки під газон"}, {"f": "lawn-prep-soil", "t": "Підготовка ділянки під газон"}, {"f": "sod-laying-1", "t": "Укладання рулонного газону"}], "irrigation": [{"f": "sprinklers-lawn", "t": "Автоматичний полив газону"}, {"f": "sprinklers-lawn-2", "t": "Полив газону розбризкувачами"}, {"f": "sprinkler-closeup", "t": "Розбризкувач на газоні"}, {"f": "irrigation-valves", "t": "Блок електроклапанів"}, {"f": "irrigation-trenches", "t": "Траншеї під систему поливу"}, {"f": "irrigation-installation", "t": "Прокладання труб поливу"}], "design": [{"f": "object1-evening", "t": "Газон із ліхтарем у сутінках"}, {"f": "object1-path", "t": "Підготовка ділянки й бетонна доріжка"}, {"f": "object1-rolls-bed", "t": "Укладання рулонного газону біля клумби"}, {"f": "object1-rolls-house", "t": "Укладання рулонного газону біля будинку"}, {"f": "object1-sprinkler", "t": "Полив газону розбризкувачем"}, {"f": "object2-pebbles-lawn", "t": "Клумба з білою галькою біля газону"}, {"f": "object2-yard-steps", "t": "Двір із клумбою біля сходів"}, {"f": "object2-spiral-thuja", "t": "Спіральна туя й кулі в клумбі з галькою"}, {"f": "fountain-garden-lawn", "t": "Сад із фонтаном, плитами та газоном"}, {"f": "bed-bark-thuja-1", "t": "Клумба з туями в корі біля цегляного паркану"}, {"f": "bed-bark-thuja-2", "t": "Ялівці, хвойні й кущі в корі біля тераси"}, {"f": "stone-flowerbed", "t": "Клумба з каменями й кам’яним бордюром"}, {"f": "planting-drip-1", "t": "Розкладка рослин і крапельний полив перед посадкою"}, {"f": "planting-stage-1", "t": "Розкладка й висадка рослин у клумбі"}, {"f": "planting-stage-2", "t": "Озеленення клумби біля газону"}, {"f": "classic-garden-topiary", "t": "Спіральна туя, кулі та туї вздовж паркану"}], "topiary": [{"f": "topiary-1", "t": "Формування крон туй"}, {"f": "topiary-2", "t": "Топіарні форми біля будинку"}, {"f": "topiary-3", "t": "Кулясті крони на штамбах"}, {"f": "topiary-4", "t": "Спіральна й кулясті форми"}, {"f": "topiary-5", "t": "Спіральна топіарна форма"}, {"f": "topiary-classic-estate", "t": "Класичний маєток: конічні туї, куля та альтанка"}, {"f": "classic-garden-topiary", "t": "Спіральна туя, кулі та туї вздовж паркану"}], "project": [{"f": "project-plan-3d", "t": "3D-план ландшафтного проєкту ділянки"}, {"f": "project-render-1", "t": "Візуалізація проєкту: двір із топіарними формами, газоном і плиткою"}, {"f": "project-render-2", "t": "Візуалізація проєкту: клумба з лавандою та кулястими деревами біля паркану"}, {"f": "project-render-3", "t": "Візуалізація проєкту: будинок із басейном і топіарними формами"}]}, "ba": {"lawn": [{"b": "lawn-prep-soil", "m": "sod-laying-1", "a": "lawn-fence-bricks", "t": "Двір із цегляним парканом"}]}};

(function () {
  var d = document, Z = window.ZG, cur = 'lawn', flat = [], vi = 0;
  var BYNAME = {}; Z.cats.forEach(function (c) { BYNAME[c.name] = c.id; });
  function src(f) { var p = 'images/works/' + f + '.jpg'; return (window.__IMG && window.__IMG[p]) || p; }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  var m = d.createElement('div'); m.className = 'gallery-modal'; m.id = 'zg-gallery'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-label', 'Приклади робіт');
  m.innerHTML = '<div class="gallery-box"><div class="gallery-head"><h3>Приклади робіт</h3><button class="gallery-close" type="button" aria-label="Закрити">&times;</button></div><div class="zg-tabs"></div><div class="zg-body"></div></div>';
  d.body.appendChild(m);
  var v = d.createElement('div'); v.className = 'zg-viewer'; v.innerHTML = '<button class="v-x" aria-label="Закрити">&times;</button><button class="v-p" aria-label="Назад">&#8249;</button><img alt=""><button class="v-n" aria-label="Далі">&#8250;</button><p></p>'; d.body.appendChild(v);
  var tabs = m.querySelector('.zg-tabs'), body = m.querySelector('.zg-body');
  function show(i) { vi = (i + flat.length) % flat.length; var it = flat[vi]; v.querySelector('img').src = src(it.f); v.querySelector('img').alt = it.t; v.querySelector('p').textContent = it.label ? it.label + ' · ' + it.t : it.t; v.classList.add('open'); }
  function render(cat) {
    cur = cat; flat = [];
    tabs.innerHTML = Z.cats.map(function (c) { return '<button type="button" class="zg-tab' + (c.id === cat ? ' on' : '') + '" data-cat="' + c.id + '">' + c.name + '<small>' + Z.items[c.id].length + '</small></button>'; }).join('');
    var html = '', used = {}, ba = Z.ba[cat] || [];
    ba.forEach(function (r) {
      html += '<div class="ba-row"><h4>До і після · ' + esc(r.t) + '</h4><div class="ba-trio">';
      [['b', 'До'], ['m', 'Процес'], ['a', 'Після']].forEach(function (p) { var f = r[p[0]]; used[f] = 1; flat.push({ f: f, t: r.t, label: p[1] }); html += '<figure data-i="' + (flat.length - 1) + '"><img src="' + src(f) + '" alt="' + esc(r.t + ' — ' + p[1]) + '"><span class="ba-tag">' + p[1] + '</span></figure>'; });
      html += '</div></div>';
    });
    var rest = Z.items[cat].filter(function (x) { return !used[x.f]; });
    if (rest.length) html += '<div class="gallery-grid">' + rest.map(function (x) { flat.push({ f: x.f, t: x.t }); return '<figure class="zg-item" data-i="' + (flat.length - 1) + '"><img src="' + src(x.f) + '" alt="' + esc(x.t) + '" loading="lazy"><span class="cap"><b>' + Z.cats.filter(function (c) { return c.id === cat; })[0].name + '</b>' + esc(x.t) + '</span></figure>'; }).join('') + '</div>';
    body.innerHTML = html || '<p class="zg-empty">Скоро тут з’являться роботи.</p>'; body.style.animation = 'none'; void body.offsetWidth; body.style.animation = ''; m.scrollTop = 0;
  }
  function openG(cat) { render(cat); m.hidden = false; m.classList.add('open'); d.documentElement.style.overflow = 'hidden'; }
  d.addEventListener('click', function (e) {
    var t = e.target, b = t.closest('[data-gallery]');
    if (b) { e.preventDefault(); openG(b.getAttribute('data-gallery')); return; }
    var chip = t.closest('.cap b'); if (chip && BYNAME[chip.textContent]) { e.preventDefault(); e.stopPropagation(); openG(BYNAME[chip.textContent]); return; }
    var tab = t.closest('.zg-tab'); if (tab) { render(tab.getAttribute('data-cat')); return; }
    var fg = t.closest('#zg-gallery [data-i]'); if (fg) { show(+fg.getAttribute('data-i')); return; }
    if (t.closest('.zg-viewer .v-x') || t === v) v.classList.remove('open');
    if (t.closest('.zg-viewer .v-p')) show(vi - 1); if (t.closest('.zg-viewer .v-n')) show(vi + 1);
  }, true);
  d.addEventListener('keydown', function (e) { if (!v.classList.contains('open')) return; if (e.key === 'Escape') v.classList.remove('open'); if (e.key === 'ArrowLeft') show(vi - 1); if (e.key === 'ArrowRight') show(vi + 1); });
})();

/* ══ Hero toys ══ */
(function () {
  var d = document, calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches; if (calm) return;
  d.querySelectorAll('.has-fx').forEach(function (hero) {
    var fx = hero.querySelector(':scope > .fx'), h1 = hero.querySelector('h1'), txt = h1 ? h1.textContent.toLowerCase() : '';
    if (!fx) return;
    if (txt.indexOf('полив') > -1) {                       // sprinklers shooting water
      var cv = d.createElement('canvas'), cx = cv.getContext('2d'), ps = [], on = true; fx.appendChild(cv);
      function size() { cv.width = hero.offsetWidth; cv.height = hero.offsetHeight; } size(); window.addEventListener('resize', size);
      if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { on = es[0].isIntersecting; }).observe(hero);
      (function loop() {
        if (on) { cx.clearRect(0, 0, cv.width, cv.height);
          [.1, .9].forEach(function (px, k) { for (var i = 0; i < 3; i++) { var a = -Math.PI / 2 + (k ? -1 : 1) * (.25 + Math.random() * .5), sp = 7 + Math.random() * 4; ps.push({ x: cv.width * px, y: cv.height - 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 1 }); } });
          ps = ps.filter(function (p) { p.vy += .22; p.x += p.vx; p.y += p.vy; p.l -= .012; if (p.y > cv.height || p.l <= 0) return false; cx.fillStyle = 'rgba(170,225,255,' + (p.l * .75).toFixed(2) + ')'; cx.beginPath(); cx.arc(p.x, p.y, 2.2, 0, 6.3); cx.fill(); return true; }); }
        requestAnimationFrame(loop);
      })();
    }
    if (txt.indexOf('газон') > -1) {                        // swaying grass along the bottom
      var g = d.createElement('div'); g.className = 'grass'; for (var i = 0; i < 90; i++) { var b = d.createElement('i'); b.style.cssText = '--l:' + (i * 1.12 + Math.random()).toFixed(1) + '%;--h:' + (30 + Math.random() * 55).toFixed(0) + 'px;--d:' + (1.8 + Math.random() * 2.4).toFixed(1) + 's;animation-delay:-' + (Math.random() * 3).toFixed(1) + 's'; g.appendChild(b); } fx.appendChild(g);
    }
    hero.addEventListener('click', function (e) {          // click = plant a sapling
      if (e.target.closest('a, button, input')) return; var r = hero.getBoundingClientRect(), s = d.createElement('div'); s.className = 'sapling'; s.style.left = (e.clientX - r.left) + 'px'; s.style.top = (e.clientY - r.top) + 'px';
      s.innerHTML = '<svg viewBox="0 0 44 70"><path d="M22 70V28" stroke="#6fb23a" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M22 44C10 44 4 34 6 24c12 0 18 8 16 20Z" fill="#8fd14f"/><path d="M22 34c12 0 18-8 16-18-12 0-18 7-16 18Z" fill="#b6e36f"/><path d="M22 28C16 22 17 12 22 4c5 8 6 18 0 24Z" fill="#a6da5a"/></svg>'; fx.appendChild(s); setTimeout(function () { s.remove(); }, 4300);
    });
  });
})();


/* ══ Object windows (add photos: window.ZG.objects['design-1'] = [{f:'file-name', t:'Підпис'}] and put files in images/works/) ══ */
window.ZG = window.ZG || {}; window.ZG.objects = window.ZG.objects || {};
(function () {
  var d = document, m = d.createElement('div'); m.className = 'gallery-modal'; m.id = 'zg-object'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
  m.innerHTML = '<div class="gallery-box"><div class="gallery-head"><h3></h3><button class="gallery-close" type="button" aria-label="Закрити">&times;</button></div><div class="gallery-grid"></div></div>'; d.body.appendChild(m);
  var h = m.querySelector('h3'), g = m.querySelector('.gallery-grid');
  function src(f) { var p = 'images/works/' + f + '.jpg'; return (window.__IMG && window.__IMG[p]) || p; }
  function open(el) {
    var items = window.ZG.objects[el.getAttribute('data-object')] || [], html = '';
    h.textContent = el.getAttribute('data-title') || el.getAttribute('aria-label');
    if (items.length) items.forEach(function (x) { html += '<div class="photo-slot gal-tile" data-ov="' + src(x.f) + '"><img src="' + src(x.f) + '" alt="' + (x.t || '') + '" loading="eager"></div>'; });
    else for (var i = 0; i < 6; i++) html += '<div class="photo-slot gal-tile">Місце під фото</div>';
    g.innerHTML = html; m.hidden = false; m.classList.add('open'); d.documentElement.style.overflow = 'hidden'; m.scrollTop = 0;
  }
  d.addEventListener('click', function (e) { var o = e.target.closest('[data-object]'); if (o && !e.target.closest('.works-track.is-drag')) open(o); });
  d.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-object]')) { e.preventDefault(); open(e.target); } });
})();

/* Об’єкт 1 (Ландшафтний дизайн) */
window.ZG.objects['design-1'] = [{"f": "object1-path", "t": "Об’єкт 1: підготовка ділянки й бетонна доріжка"}, {"f": "object1-rolls-bed", "t": "Об’єкт 1: укладання рулонного газону біля клумби"}, {"f": "object1-rolls-house", "t": "Об’єкт 1: укладання рулонного газону біля будинку"}, {"f": "object1-evening", "t": "Об’єкт 1: газон із ліхтарем у сутінках"}, {"f": "object1-sprinkler", "t": "Об’єкт 1: полив газону розбризкувачем"}];

/* Об’єкт 2 (Ландшафтний дизайн) */
window.ZG.objects['design-2'] = [{"f": "object2-soil", "t": "Об’єкт 2: підготовлена ділянка під газон біля доріжки"}, {"f": "object2-pebbles-lawn", "t": "Об’єкт 2: клумба з білою галькою та газон"}, {"f": "object2-yard-steps", "t": "Об’єкт 2: двір із клумбою та газоном біля сходів"}, {"f": "object2-spiral-thuja", "t": "Об’єкт 2: спіральна туя та кулі в клумбі з галькою"}];

/* Об’єкт 3 (Ландшафтний дизайн) */
window.ZG.objects['design-3'] = [{"f": "stone-flowerbed", "t": "Об’єкт 3: клумба з каменями та кам’яним бордюром"}, {"f": "planting-stage-1", "t": "Об’єкт 3: розкладка й висадка рослин у клумбі"}, {"f": "planting-stage-2", "t": "Об’єкт 3: озеленення клумби біля газону"}, {"f": "planting-drip-1", "t": "Об’єкт 3: розкладка рослин і крапельний полив перед посадкою"}];

/* Об’єкт 4 (Ландшафтний дизайн) */
window.ZG.objects['design-4'] = [{"f": "bed-bark-thuja-2", "t": "Об’єкт 4: ялівці, хвойні й кущі в корі біля тераси"}, {"f": "classic-garden-topiary", "t": "Об’єкт 4: спіральна туя, кулі та туї вздовж паркану"}];

(function () {  // full-screen viewer for photos inside object windows
  var d = document, ov = d.createElement('div'); ov.className = 'ov-viewer'; ov.innerHTML = '<button class="o-x" aria-label="Закрити">&times;</button><img alt=""><p></p>'; d.body.appendChild(ov);
  d.addEventListener('click', function (e) { var t = e.target.closest('#zg-object .gal-tile'); if (t) { var i = t.querySelector('img'); ov.querySelector('img').src = i.src; ov.querySelector('p').textContent = i.alt; ov.classList.add('open'); return; } if (e.target.closest('.ov-viewer')) ov.classList.remove('open'); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape') ov.classList.remove('open'); });
})();
