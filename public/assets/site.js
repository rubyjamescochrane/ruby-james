/* Ruby J. Cochrane — static site behaviors (recreated from the Base44 build) */
(function () {
  var HEADER = {"top": "<header class=\"fixed inset-x-0 top-0 z-50 transition-colors duration-300 border-b border-transparent\"><div class=\"mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:h-20\"><a href=\"#top\" class=\"font-display text-[13px] uppercase tracking-[0.24em] transition-colors text-cream hover:text-gold\">Ruby J. Cochrane</a><nav aria-label=\"Main\" class=\"hidden items-center gap-9 md:flex\"><a href=\"#about\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-cream/80 hover:text-cream\">About</a><a href=\"#competition\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-cream/80 hover:text-cream\">My Story</a><a href=\"#work\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-cream/80 hover:text-cream\">Creator Work</a><a href=\"#contact\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-cream/80 hover:text-cream\">Contact</a><a href=\"#contact\" class=\"border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors border-cream/60 text-cream hover:bg-cream hover:text-cardinal\">Work With Me</a></nav><button type=\"button\" aria-expanded=\"false\" aria-controls=\"mobile-nav\" aria-label=\"Open menu\" class=\"-mr-2 p-2 md:hidden text-cream\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu\"><line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"></line><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"></line><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"></line></svg></button></div></header>", "scrolled": "<header class=\"fixed inset-x-0 top-0 z-50 transition-colors duration-300 border-b border-ink/10 bg-cream/95 backdrop-blur\"><div class=\"mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:h-20\"><a href=\"#top\" class=\"font-display text-[13px] uppercase tracking-[0.24em] transition-colors text-ink hover:text-cardinal\">Ruby J. Cochrane</a><nav aria-label=\"Main\" class=\"hidden items-center gap-9 md:flex\"><a href=\"#about\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">About</a><a href=\"#competition\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">My Story</a><a href=\"#work\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">Creator Work</a><a href=\"#contact\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">Contact</a><a href=\"#contact\" class=\"border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors border-cardinal text-cardinal hover:bg-cardinal hover:text-cream\">Work With Me</a></nav><button type=\"button\" aria-expanded=\"false\" aria-controls=\"mobile-nav\" aria-label=\"Open menu\" class=\"-mr-2 p-2 md:hidden text-ink\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu\"><line x1=\"4\" x2=\"20\" y1=\"12\" y2=\"12\"></line><line x1=\"4\" x2=\"20\" y1=\"6\" y2=\"6\"></line><line x1=\"4\" x2=\"20\" y1=\"18\" y2=\"18\"></line></svg></button></div></header>", "mobile_open": "<header class=\"fixed inset-x-0 top-0 z-50 transition-colors duration-300 border-b border-ink/10 bg-cream/95 backdrop-blur\"><div class=\"mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:h-20\"><a href=\"#top\" class=\"font-display text-[13px] uppercase tracking-[0.24em] transition-colors text-ink hover:text-cardinal\">Ruby J. Cochrane</a><nav aria-label=\"Main\" class=\"hidden items-center gap-9 md:flex\"><a href=\"#about\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">About</a><a href=\"#competition\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">My Story</a><a href=\"#work\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">Creator Work</a><a href=\"#contact\" class=\"text-[12px] font-medium uppercase tracking-[0.18em] transition-colors text-ink/70 hover:text-cardinal\">Contact</a><a href=\"#contact\" class=\"border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors border-cardinal text-cardinal hover:bg-cardinal hover:text-cream\">Work With Me</a></nav><button type=\"button\" aria-expanded=\"true\" aria-controls=\"mobile-nav\" aria-label=\"Close menu\" class=\"-mr-2 p-2 md:hidden text-ink\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg></button></div><nav id=\"mobile-nav\" aria-label=\"Mobile\" class=\"border-t border-ink/10 bg-cream md:hidden\"><ul class=\"px-6 py-2\"><li class=\"border-b border-ink/10 last:border-0\"><a href=\"#about\" class=\"block py-4 font-display text-lg uppercase tracking-[0.08em] text-ink\">About</a></li><li class=\"border-b border-ink/10 last:border-0\"><a href=\"#competition\" class=\"block py-4 font-display text-lg uppercase tracking-[0.08em] text-ink\">My Story</a></li><li class=\"border-b border-ink/10 last:border-0\"><a href=\"#work\" class=\"block py-4 font-display text-lg uppercase tracking-[0.08em] text-ink\">Creator Work</a></li><li class=\"border-b border-ink/10 last:border-0\"><a href=\"#contact\" class=\"block py-4 font-display text-lg uppercase tracking-[0.08em] text-ink\">Contact</a></li></ul></nav></header>"};
  var EMAIL = 'ruby.james@live.com';
  var mqDesk = window.matchMedia('(min-width: 768px)');
  var mqMobile = window.matchMedia('(max-width: 767px)');
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Header: transparent at top, cream once scrolled, mobile menu ---------- */
  var menuOpen = false, scrolled = false, current = null;
  function headerState() { return menuOpen ? 'mobile_open' : (scrolled ? 'scrolled' : 'top'); }
  function renderHeader() {
    var s = headerState();
    if (s === current) return;
    current = s;
    var old = document.querySelector('header');
    if (!old) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = HEADER[s];
    var fresh = tmp.firstElementChild;
    old.replaceWith(fresh);
    var btn = fresh.querySelector('button[aria-controls="mobile-nav"]');
    if (btn) btn.addEventListener('click', function () { menuOpen = !menuOpen; renderHeader(); });
    fresh.querySelectorAll('#mobile-nav a').forEach(function (a) {
      a.addEventListener('click', function () { menuOpen = false; renderHeader(); });
    });
  }
  function onScrollHeader() {
    var s = window.scrollY > 60;
    if (s !== scrolled) { scrolled = s; renderHeader(); }
  }

  /* ---------- My Story: vertical scroll drives the horizontal timeline (desktop) ---------- */
  var story = document.getElementById('competition');
  var track = story ? story.querySelector('.md\\:will-change-transform') : null;
  var rafStory = 0;
  function updateStory() {
    rafStory = 0;
    if (!story || !track) return;
    if (!mqDesk.matches || mqReduce.matches) { track.style.transform = 'translate3d(0px, 0px, 0px)'; return; }
    var max = Math.max(0, track.scrollWidth - window.innerWidth);
    var range = Math.max(1, story.offsetHeight - window.innerHeight);
    var top = story.getBoundingClientRect().top;
    var p = Math.min(1, Math.max(0, -top / range));
    track.style.transform = 'translate3d(' + (-p * max) + 'px, 0px, 0px)';
  }
  function reqStory() { if (!rafStory) rafStory = requestAnimationFrame(updateStory); }

  /* ---------- Parallax on full-bleed photo sections (e.g. COMPETE) ---------- */
  var parallax = [];
  document.querySelectorAll('[style*="--py"]').forEach(function (inner) {
    if (inner.parentElement) parallax.push({ el: inner.parentElement, f: 0.06 });
  });
  var rafPar = 0;
  function updateParallax() {
    rafPar = 0;
    var off = mqReduce.matches || mqMobile.matches;
    parallax.forEach(function (p) {
      if (off) { p.el.style.setProperty('--py', '0px'); return; }
      var r = p.el.getBoundingClientRect(), vh = window.innerHeight;
      var half = (r.height + vh) / 2;
      var o = (vh / 2 - (r.top + r.height / 2)) / half;
      var s = Math.max(-1, Math.min(1, o));
      p.el.style.setProperty('--py', (s * p.f * r.height).toFixed(2) + 'px');
    });
  }
  function reqPar() { if (!rafPar) rafPar = requestAnimationFrame(updateParallax); }

  /* ---------- Muted looping videos ---------- */
  document.querySelectorAll('video').forEach(function (v) {
    v.muted = true; v.loop = true; v.playsInline = true;
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  });

  /* ---------- Partnership form ---------- */
  var form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      var btn = form.querySelector('button[type="submit"]');
      var err = form.querySelector('[role="alert"]');
      if (err) err.remove();
      if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
      var data = {
        name: fd.get('name') || '', company: fd.get('company') || '',
        email: fd.get('email') || '', note: fd.get('note') || '',
        mediaKit: fd.get('mediaKit') === 'on'
      };
      fetch('/api/inquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r; })
        .then(function () {
          var done = document.createElement('div');
          done.innerHTML =
            '<p class="text-[10px] font-semibold uppercase tracking-[0.28em] text-cardinal">Inquiry received</p>' +
            '<p class="mt-4 font-display text-[1.7rem] uppercase leading-tight text-ink">Thank you — your note is in.</p>' +
            '<p class="mt-4 text-[15px] leading-relaxed text-ink/70">I read every inquiry myself and reply to the email you left. If it\'s easier, you can also write to me directly.</p>' +
            '<a href="mailto:' + EMAIL + '" class="mt-6 inline-block text-[13px] font-semibold uppercase tracking-[0.16em] text-cardinal underline decoration-cardinal/30 underline-offset-[6px]">' + EMAIL + '</a>';
          form.replaceWith(done);
        })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = 'Send inquiry'; }
          var p = document.createElement('p');
          p.setAttribute('role', 'alert');
          p.className = 'text-[13px] leading-relaxed text-cardinal';
          p.textContent = "That didn't go through. Please email " + EMAIL + ' directly.';
          if (btn) btn.parentNode.insertBefore(p, btn);
        });
    });
  }


  /* ---------- Timeline: click a thumbnail to make it the main photo/video ---------- */
  var FRAMES = {"Ruby in a leg brace and wheelchair after knee surgery at thirteen": "aspect-[3/4]", "Ruby training on the sand with MB Sand in Manhattan Beach": "aspect-[9/16]", "Ruby and her partner holding the 2026 CIF-SS Division 1 championship plaque": "aspect-[3/4]", "Ruby, her partner and coach with the 2026 CIF-SS Division 1 championship plaque": "aspect-[3/4]", "Ruby Cochrane in her Stanford jersey, holding a volleyball": "aspect-[2/3]"};
  var MAIN_CLS = 'h-[38vh] w-full md:h-[42vh]';
  var THUMB_BTN = 'h-16 w-24 cursor-pointer overflow-hidden opacity-75 transition-opacity hover:opacity-100 focus-visible:opacity-100 md:h-[8vh] md:w-[6vw]';
  function itemLabel(node) {
    var v = node.querySelector('video'); if (v) return v.getAttribute('aria-label') || '';
    var i = node.querySelector('img'); return i ? (i.getAttribute('alt') || '') : '';
  }
  function setItemClass(node, cls) {
    var isVideo = node.tagName === 'DIV' && node.querySelector('video');
    node.className = (isVideo ? 'relative isolate overflow-hidden bg-ink ' : '') + cls;
  }
  document.querySelectorAll('#competition article').forEach(function (article) {
    var main = article.firstElementChild;
    var meta = main && main.nextElementSibling;
    if (!main || !meta || !/^(FIGURE|DIV)$/.test(main.tagName) || !(main.querySelector('img,video'))) return;
    var strip = article.querySelector('div.flex-wrap');
    if (!strip) return;
    var items = [main].concat([].map.call(strip.querySelectorAll('button'), function (b) { return b.firstElementChild; }));
    var sel = 0;
    function render() {
      var cur = items[sel];
      var frame = FRAMES[itemLabel(cur)];
      setItemClass(cur, frame ? frame + ' h-[38vh] w-auto self-start md:h-[42vh]' : MAIN_CLS);
      article.insertBefore(cur, meta);
      strip.innerHTML = '';
      items.forEach(function (it, idx) {
        if (idx === sel) return;
        setItemClass(it, 'h-full w-full');
        var b = document.createElement('button');
        b.type = 'button';
        b.className = THUMB_BTN;
        b.setAttribute('aria-label', 'Show ' + itemLabel(it));
        b.appendChild(it);
        b.addEventListener('click', function () { sel = idx; render(); });
        strip.appendChild(b);
      });
      article.querySelectorAll('video').forEach(function (v) {
        v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function () {});
      });
      reqStory();
    }
    render();
  });

  /* ---------- wire up ---------- */
  function onScroll() { onScrollHeader(); reqStory(); reqPar(); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { reqStory(); reqPar(); });
  [mqDesk, mqMobile, mqReduce].forEach(function (m) {
    if (m.addEventListener) m.addEventListener('change', function () { reqStory(); reqPar(); });
  });
  current = 'top';
  var hb = document.querySelector('header button[aria-controls="mobile-nav"]');
  if (hb) hb.addEventListener('click', function () { menuOpen = !menuOpen; renderHeader(); });
  onScrollHeader(); updateStory(); updateParallax();
})();
