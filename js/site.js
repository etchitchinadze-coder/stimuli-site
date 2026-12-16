// სტიმული · საიტის სკრიპტი
(function () {
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var veil = document.querySelector('.veil');

  // შესვლის ანიმაცია: ლოგო იხატება და ფარდა ზემოთ იწევა
  function openVeil() {
    if (!veil || reduce) { if (veil) veil.classList.add('gone'); return; }
    veil.classList.remove('cover', 'out', 'gone');
    veil.classList.add('play');
    setTimeout(function () { veil.classList.add('out'); }, 1050);
    setTimeout(function () { veil.classList.add('gone'); veil.classList.remove('play', 'out'); }, 1800);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', openVeil); else openVeil();
  window.addEventListener('pageshow', function (e) { if (e.persisted && veil) { veil.classList.remove('cover', 'play', 'out'); veil.classList.add('gone'); } });

  // გადასვლისას: ფარდა ლოგოთი იხურება, მერე იხსნება ახალი გვერდი
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a || reduce || !veil) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) === '#' || a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (/^(mailto:|tel:|https?:)/i.test(href)) return;
    var url = new URL(a.href, location.href);
    if (url.pathname === location.pathname && url.hash) return;
    e.preventDefault();
    veil.classList.remove('gone', 'play', 'out');
    void veil.offsetWidth;
    veil.classList.add('cover');
    setTimeout(function () { location.href = a.href; }, 520);
  });

  // ჰედერი
  var hdr = document.querySelector('.hdr');
  function onScroll() { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 10); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // მობილური მენიუ
  var burger = document.querySelector('.burger');
  var mnav = document.querySelector('.mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
  }

  // სექციების გამოჩენა
  var els = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // წელი ფუტერში
  var y = document.querySelector('[data-year]'); if (y) y.textContent = new Date().getFullYear();
})();

// ===== ცოცხალი დეტალები =====
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NS = 'http://www.w3.org/2000/svg';

  // ცისარტყელას გრადიენტი ფუნჯის ხაზებისთვის
  var defs = document.createElementNS(NS, 'svg');
  defs.setAttribute('width', '0'); defs.setAttribute('height', '0'); defs.style.position = 'absolute';
  defs.innerHTML = '<defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#E6463B"/><stop offset=".25" stop-color="#F2952B"/><stop offset=".45" stop-color="#F2CF35"/><stop offset=".6" stop-color="#79BD45"/><stop offset=".75" stop-color="#23A3B0"/><stop offset=".88" stop-color="#3A6ED6"/><stop offset="1" stop-color="#8B45AE"/></linearGradient></defs>';
  document.body.appendChild(defs);

  // სათაურები სიტყვებად
  document.querySelectorAll('.words').forEach(function (h) {
    var html = h.innerHTML.split(/(<br\s*\/?>)/i).map(function (part) {
      if (/^<br/i.test(part)) return part;
      return part.trim().split(/\s+/).map(function (w, i) { return '<span class="w"><span style="transition-delay:' + (0.08 * i + 0.1) + 's">' + w + '</span></span>'; }).join(' ');
    }).join('');
    h.innerHTML = html;
  });
  function startHero() {
    document.querySelectorAll('.words, .reveal-ph').forEach(function (el) { el.classList.add('go'); });
  }
  setTimeout(startHero, reduce ? 0 : 950);

  // ფუნჯის ხაზი სექციების სათაურებთან
  document.querySelectorAll('.head h2, .body2 h2').forEach(function (h) {
    var s = document.createElementNS(NS, 'svg');
    s.setAttribute('class', 'stroke'); s.setAttribute('viewBox', '0 0 170 16'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<path d="M3 11 C 40 3, 75 14, 110 7 S 160 6, 167 9"/>';
    h.appendChild(s);
    if ('IntersectionObserver' in window) {
      var o = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { s.classList.add('go'); o.disconnect(); } }); }, { threshold: 0.6 });
      o.observe(h);
    } else { s.classList.add('go'); }
  });

  // ციფრების დათვლა
  document.querySelectorAll('.facts b').forEach(function (b) {
    var target = parseInt(b.textContent, 10); if (isNaN(target) || reduce) return;
    var started = false;
    var o = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting || started) return; started = true;
      var t0 = performance.now();
      (function tick(t) { var k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); })(t0);
    });
    o.observe(b);
  });

  // სერვისის ფოტო კურსორთან
  var links = document.querySelectorAll('.slist a[data-img]');
  if (links.length && window.matchMedia('(hover:hover)').matches) {
    var fig = document.createElement('div'); fig.className = 'float-img'; fig.innerHTML = '<img alt="">';
    document.body.appendChild(fig);
    var img = fig.firstChild, x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    function loop() { cx += (x - cx) * 0.16; cy += (y - cy) * 0.16; fig.style.left = cx + 'px'; fig.style.top = cy + 'px'; raf = requestAnimationFrame(loop); }
    links.forEach(function (a) {
      a.addEventListener('mouseenter', function (e) { img.src = a.dataset.img; x = cx = e.clientX + 170; y = cy = e.clientY; fig.classList.add('on'); if (!raf) loop(); });
      a.addEventListener('mousemove', function (e) { x = e.clientX + 170; y = e.clientY; });
      a.addEventListener('mouseleave', function () { fig.classList.remove('on'); });
    });
  }

  // გვერდის პროგრესი
  if (!reduce) {
    var bar = document.createElement('div'); bar.className = 'progress'; document.body.appendChild(bar);
    var upd = function () { var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')'; };
    addEventListener('scroll', upd, { passive: true }); upd();
  }
})();
