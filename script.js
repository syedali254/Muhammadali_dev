/* ================= cursor ================= */
window.__errs = [];
addEventListener('error', (e) => window.__errs.push(String(e.message)));
(function () {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return;

  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;
  let shown = false;

  addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!shown) {
      shown = true;
      dot.style.opacity = 1;
      ring.style.opacity = 1;
    }
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
  });

  (function loop() {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
    requestAnimationFrame(loop);
  })();

  const hoverables = 'a, button, [data-cursor-hover], input, textarea, .accordion button';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverables)) ring.classList.add('is-hover');
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverables)) ring.classList.remove('is-hover');
  });
})();

/* ================= menu ================= */
(function () {
  const overlay = document.getElementById('menuOverlay');
  const openBtn = document.getElementById('menuBtn');
  const closeBtn = document.getElementById('menuClose');
  if (!overlay || !openBtn) return;

  const open = () => {
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.style.overflow = 'hidden';
    overlay.querySelectorAll('.menu-link').forEach((el, i) => {
      el.style.transition = 'opacity .6s ease, transform .6s ease';
      el.style.transitionDelay = 0.05 * i + 's';
      requestAnimationFrame(() => {
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      });
    });
  };
  const close = () => {
    overlay.classList.add('opacity-0', 'pointer-events-none');
    document.body.style.overflow = '';
    overlay.querySelectorAll('.menu-link').forEach((el) => {
      el.style.opacity = 0;
      el.style.transform = 'translateY(30px)';
      el.style.transitionDelay = '0s';
    });
  };

  overlay.querySelectorAll('.menu-link').forEach((el) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(30px)';
  });

  openBtn.addEventListener('click', open);
  closeBtn && closeBtn.addEventListener('click', close);
  overlay.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  addEventListener('keydown', (e) => e.key === 'Escape' && close());
})();

/* ================= typing ================= */
(function () {
  const el = document.getElementById('typedText');
  if (!el) return;
  const text = 'Applied AI';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    el.textContent = text;
    return;
  }
  let i = 0;
  const tick = () => {
    el.textContent = text.slice(0, i);
    i++;
    if (i <= text.length) setTimeout(tick, 95 + Math.random() * 70);
  };
  setTimeout(tick, 500);
})();

/* ================= scroll reveals ================= */
(function () {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
  );

  document.querySelectorAll('.fade-up').forEach((el) => io.observe(el));

  // split words for word-by-word reveal
  document.querySelectorAll('.split-words').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, i) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = w;
      span.style.transitionDelay = Math.min(i * 0.022, 1.6) + 's';
      el.appendChild(span);
      el.appendChild(document.createTextNode(' '));
    });
    io.observe(el);
  });

  // headline lines — the line itself is translated 110% inside an
  // overflow-hidden wrapper, so it never intersects while hidden. Observe
  // the wrapper instead; CSS reveals the line via `.in-view .char-line`.
  document.querySelectorAll('.char-line').forEach((el, i) => {
    el.style.transitionDelay = 0.12 * i + 's';
    const wrapper =
      el.parentElement &&
      getComputedStyle(el.parentElement).overflow === 'hidden'
        ? el.parentElement
        : el;
    io.observe(wrapper);
  });

  // skill chart bars container
  const chart = document.getElementById('skillChart');
  if (chart) io.observe(chart);
})();

/* ================= holographic card pointer ================= */
(function () {
  document.querySelectorAll('.pc-card-wrapper').forEach((wrap) => {
    const set = (x, y) => {
      const r = wrap.getBoundingClientRect();
      const px = ((x - r.left) / r.width) * 100;
      const py = ((y - r.top) / r.height) * 100;
      wrap.style.setProperty('--pointer-x', px + '%');
      wrap.style.setProperty('--pointer-y', py + '%');
      wrap.style.setProperty('--pointer-from-left', (px / 100).toFixed(3));
      wrap.style.setProperty('--pointer-from-top', (py / 100).toFixed(3));
      wrap.style.setProperty(
        '--pointer-from-center',
        Math.min(1, Math.hypot(px - 50, py - 50) / 50).toFixed(3)
      );
    };
    wrap.addEventListener('mousemove', (e) => set(e.clientX, e.clientY));
    wrap.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      t && set(t.clientX, t.clientY);
    });
  });
})();

/* ================= accordion ================= */
document.querySelectorAll('.accordion').forEach((acc) => {
  const btn = acc.querySelector('button');
  btn &&
    btn.addEventListener('click', () => {
      const isOpen = acc.classList.contains('open');
      document
        .querySelectorAll('.accordion.open')
        .forEach((o) => o.classList.remove('open'));
      if (!isOpen) acc.classList.add('open');
    });
});

/* ================= marquee / filmstrip clone ================= */
document.querySelectorAll('[data-clone]').forEach((track) => {
  const kids = Array.from(track.children);
  kids.forEach((k) => track.appendChild(k.cloneNode(true)));
});

/* ================= rolling footer links ================= */
document.querySelectorAll('[data-roll]').forEach((link) => {
  const text = link.textContent.trim();
  link.textContent = '';
  link.setAttribute('aria-label', text);
  [...text].forEach((ch) => {
    const glyph = ch === ' ' ? '\u00A0' : ch;
    const outer = document.createElement('span');
    outer.className = 'rolling-char';
    outer.setAttribute('aria-hidden', 'true');
    const a = document.createElement('span');
    a.className = 'rolling-char-face';
    a.textContent = glyph;
    const b = document.createElement('span');
    b.className = 'rolling-char-face dup';
    b.textContent = glyph;
    outer.appendChild(a);
    outer.appendChild(b);
    link.appendChild(outer);
  });
});

/* ================= skill chart ================= */
(function () {
  const chart = document.getElementById('skillChart');
  if (!chart) return;

  const skills = [
    { name: 'Python', a: 95, b: 88 },
    { name: 'LLM/RAG', a: 93, b: 85 },
    { name: 'PyTorch', a: 88, b: 78 },
    { name: 'LangGraph', a: 92, b: 84 },
    { name: 'FastAPI', a: 90, b: 86 },
    { name: 'OpenCV', a: 84, b: 74 },
  ];

  chart.innerHTML = skills
    .map(
      (s) => `
    <div class="flex flex-col items-center gap-2 flex-1 h-full justify-end group/bar">
      <div class="flex items-end gap-1 h-full w-full justify-center">
        <div class="chart-bar w-2 md:w-2.5 rounded-t-full bg-[#3b82f6] group-hover/bar:brightness-125 transition-all" style="height:${s.a}%;transition-delay:.05s" title="${s.name} proficiency ${s.a}%"></div>
        <div class="chart-bar w-2 md:w-2.5 rounded-t-full bg-[#8b5cf6] group-hover/bar:brightness-125 transition-all" style="height:${s.b}%;transition-delay:.15s" title="${s.name} production depth ${s.b}%"></div>
      </div>
      <span class="text-[8px] md:text-[9px] font-mono uppercase tracking-wider text-white/45 whitespace-nowrap group-hover/bar:text-accent transition-colors">${s.name}</span>
    </div>`
    )
    .join('');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in-view');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  io.observe(chart);
})();

/* ================= contact chips ================= */
document.querySelectorAll('[data-chips]').forEach((wrap) => {
  wrap.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => chip.classList.toggle('chip-active'));
  });
});

/* ================= contact form ================= */
(function () {
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const chips = Array.from(
      document.querySelectorAll('.chip-active')
    ).map((c) => c.textContent.trim());
    const subject = encodeURIComponent(
      `Portfolio inquiry${data.get('company') ? ' — ' + data.get('company') : ''}`
    );
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nCompany: ${
        data.get('company') || '-'
      }\nHelp with: ${chips.join(', ') || '-'}\n\n${data.get('brief')}`
    );
    if (note) {
      note.style.opacity = 1;
      setTimeout(() => (note.style.opacity = 0), 3200);
    }
    location.href = `mailto:p230556@pwr.nu.edu.pk?subject=${subject}&body=${body}`;
  });
})();

/* ================= year ================= */
document.getElementById('year') && (document.getElementById('year').textContent = new Date().getFullYear());

/* ================= lazy video: flagship builds ================= */
function setupFlagshipVideo(btnId, videoId, src) {
  const btn = document.getElementById(btnId);
  const video = document.getElementById(videoId);
  if (!btn || !video) return;
  btn.addEventListener('click', () => {
    if (!video.src) {
      video.src = src;
      video.load();
    }
    btn.classList.add('hidden');
    video.classList.remove('hidden');
    video.play().catch(() => {});
  });
}
setupFlagshipVideo('seeflowPlay', 'seeflowVideo', './assets/videos/seeflow-demo.mp4');
setupFlagshipVideo('revopsPlay', 'revopsVideo', './assets/videos/revops-demo.mp4');

/* ================= showreel lightbox ================= */
(function () {
  const modal = document.getElementById('showreelModal');
  const triggers = document.querySelectorAll('[data-showreel]');
  const closeBtn = document.getElementById('showreelClose');
  const video = document.getElementById('showreelVideo');
  if (!modal || !triggers.length || !video) return;

  const open = () => {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (!video.src) {
      video.src = './assets/videos/showreel.mp4';
      video.load();
    }
    video.play().catch(() => {});
  };
  const close = () => {
    video.pause();
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  };

  triggers.forEach((btn) => btn.addEventListener('click', open));
  closeBtn && closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
  });
})();



/* ================= motion: project cards + scroll progress ================= */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isStatic = location.search.indexOf('static') !== -1;

  const cards = document.querySelectorAll('.stack-card');
  if (cards.length && !reduce && !isStatic && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-motion');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    cards.forEach((c) => io.observe(c));
  }

  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
    ticking = false;
  };
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();
})();

/* ================= static preview mode (?static=1) ================= */
if (location.search.indexOf('static') !== -1) {
  document.documentElement.classList.add('static-preview');
  setTimeout(() => {
    document
      .querySelectorAll('.fade-up, .word, .char-line, .stack-card')
      .forEach((el) => el.classList.add('in-view'));
    const t = document.getElementById('typedText');
    if (t) t.textContent = 'Applied AI';
  }, 60);
}