/* ==========================================================
   NAA-WUNI VELA · SHARED APP LAYER
   Theme, nav, bag (cart), drawer, toasts, reveals, cursor,
   magnetic buttons, parallax and counters. Used on every page.
   ========================================================== */
(function () {
  "use strict";

  const D = window.NWV;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const root = document.documentElement;

  /* ---------------- theme ---------------- */
  function applyTheme(t) {
    root.setAttribute("data-theme", t);
    document.body.setAttribute("data-theme", t); // the assistant watches <body>
    try {
      localStorage.setItem(D.CONFIG.themeKey, t);
    } catch (e) {}
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === "dark" ? "#120c08" : "#2b1b10";
  }
  function initTheme() {
    applyTheme(root.getAttribute("data-theme") || "light");
    const btn = $("#themeToggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      if (document.startViewTransition && !reduceMotion) {
        document.startViewTransition(() => applyTheme(next));
      } else {
        applyTheme(next);
      }
    });
  }

  /* ---------------- bag (cart) store ---------------- */
  const Bag = {
    items: {},
    listeners: [],
    load() {
      try {
        const raw = JSON.parse(localStorage.getItem(D.CONFIG.cartKey) || "{}");
        this.items = {};
        Object.keys(raw).forEach((id) => {
          const p = D.findProduct(id);
          const q = parseInt(raw[id], 10);
          if (p && q > 0) this.items[p.id] = Math.min(q, 9999);
        });
      } catch (e) {
        this.items = {};
      }
    },
    save() {
      try {
        localStorage.setItem(D.CONFIG.cartKey, JSON.stringify(this.items));
      } catch (e) {}
      this.listeners.forEach((fn) => fn(this));
    },
    set(id, qty) {
      const p = D.findProduct(id);
      if (!p) return;
      const q = Math.max(0, Math.min(9999, parseInt(qty, 10) || 0));
      if (q === 0) delete this.items[p.id];
      else this.items[p.id] = q;
      this.save();
    },
    add(id, n = 1) {
      const p = D.findProduct(id);
      if (!p) return;
      this.set(p.id, (this.items[p.id] || 0) + n);
    },
    qty(id) {
      const p = D.findProduct(id);
      return p ? this.items[p.id] || 0 : 0;
    },
    lines() {
      return D.PRODUCTS.filter((p) => this.items[p.id]).map((p) => ({
        product: p,
        quantity: this.items[p.id],
        subtotal: this.items[p.id] * p.price,
      }));
    },
    count() {
      return Object.values(this.items).reduce((a, b) => a + b, 0);
    },
    total() {
      return this.lines().reduce((a, l) => a + l.subtotal, 0);
    },
    clear() {
      this.items = {};
      this.save();
    },
    onChange(fn) {
      this.listeners.push(fn);
    },
  };
  Bag.load();
  window.addEventListener("storage", (e) => {
    if (e.key === D.CONFIG.cartKey) {
      Bag.load();
      Bag.listeners.forEach((fn) => fn(Bag));
    }
  });

  function productLabel(p) {
    return p.family === "whipped" ? `${p.name} · ${p.size}` : `${p.name} · ${p.size}`;
  }

  /* ---------------- bag badge + drawer ---------------- */
  function updateBadge(bump) {
    const el = $("#bagCount");
    if (!el) return;
    const c = Bag.count();
    el.textContent = c > 99 ? "99+" : String(c);
    el.classList.toggle("has-items", c > 0);
    if (bump && c > 0 && !reduceMotion) {
      el.classList.remove("bump");
      void el.offsetWidth;
      el.classList.add("bump");
    }
  }

  function renderDrawer() {
    const body = $("#drawerBody");
    if (!body) return;
    const lines = Bag.lines();
    const checkout = $("#drawerCheckout");
    if (!lines.length) {
      body.innerHTML = `
        <div class="drawer-empty">
          <i class="fa-solid fa-seedling"></i>
          <strong>Your bag is empty</strong>
          <span>Add pure or whipped shea butter to get started.</span>
          <a href="index.html#products" class="btn btn-sm btn-ghost" data-close-drawer>Browse the collection</a>
        </div>`;
      if (checkout) checkout.setAttribute("aria-disabled", "true");
    } else {
      body.innerHTML = lines
        .map(
          (l, i) => `
        <div class="line-item" style="animation-delay:${i * 0.05}s">
          <div class="line-thumb"><img src="${l.product.image}" alt="" class="${l.product.studio ? "" : "photo"}"></div>
          <div>
            <h4>${l.product.name}</h4>
            <div class="muted">${l.product.size} · ${D.money(l.product.price)}</div>
            <div class="stepper" role="group" aria-label="Quantity for ${productLabel(l.product)}">
              <button type="button" data-bag-dec="${l.product.id}" aria-label="Remove one"><i class="fa-solid fa-minus"></i></button>
              <output>${l.quantity}</output>
              <button type="button" data-bag-inc="${l.product.id}" aria-label="Add one"><i class="fa-solid fa-plus"></i></button>
            </div>
          </div>
          <div class="line-price">${D.money(l.subtotal)}</div>
        </div>`
        )
        .join("");
      if (checkout) checkout.removeAttribute("aria-disabled");
    }
    const total = $("#drawerTotal");
    if (total) total.textContent = D.money(Bag.total());
  }

  let lastFocus = null;
  function openDrawer() {
    const d = $("#drawer");
    if (!d) return;
    lastFocus = document.activeElement;
    renderDrawer();
    d.classList.add("is-open");
    d.setAttribute("aria-hidden", "false");
    $("#overlay").classList.add("is-shown");
    document.body.classList.add("is-locked");
    setTimeout(() => $("[data-close-drawer]", d)?.focus(), 300);
  }
  function closeDrawer() {
    const d = $("#drawer");
    if (!d || !d.classList.contains("is-open")) return;
    d.classList.remove("is-open");
    d.setAttribute("aria-hidden", "true");
    if (!$(".modal.is-open")) {
      $("#overlay").classList.remove("is-shown");
      document.body.classList.remove("is-locked");
    }
    lastFocus?.focus?.();
  }

  function initBagUI() {
    updateBadge(false);
    Bag.onChange(() => {
      updateBadge(true);
      if ($("#drawer")?.classList.contains("is-open")) renderDrawer();
    });
    $("#bagBtn")?.addEventListener("click", openDrawer);
    $("#overlay")?.addEventListener("click", () => {
      closeDrawer();
      window.NWVApp?.closeModal?.();
    });
    document.addEventListener("click", (e) => {
      const inc = e.target.closest("[data-bag-inc]");
      const dec = e.target.closest("[data-bag-dec]");
      if (inc) Bag.add(inc.dataset.bagInc, 1);
      if (dec) Bag.add(dec.dataset.bagDec, -1);
      if (e.target.closest("[data-close-drawer]")) closeDrawer();
      const co = e.target.closest("#drawerCheckout[aria-disabled='true']");
      if (co) {
        e.preventDefault();
        toast("Add something to your bag first.", "fa-seedling");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDrawer();
    });
  }

  /* fly a thumbnail from a source element into the bag button */
  function flyToBag(fromEl, image) {
    const target = $("#bagBtn");
    if (!fromEl || !target || reduceMotion) return;
    const a = fromEl.getBoundingClientRect();
    const b = target.getBoundingClientRect();
    const dot = document.createElement("div");
    dot.className = "fly";
    dot.style.backgroundImage = `url("${image}")`;
    const sx = a.left + a.width / 2 - 32;
    const sy = a.top + a.height / 2 - 32;
    const ex = b.left + b.width / 2 - 32;
    const ey = b.top + b.height / 2 - 32;
    dot.style.left = sx + "px";
    dot.style.top = sy + "px";
    document.body.appendChild(dot);
    const midX = (ex - sx) * 0.5;
    const lift = Math.min(-160, ey - sy - 120);
    dot.animate(
      [
        { transform: "translate(0,0) scale(1.2)", opacity: 1 },
        { transform: `translate(${midX}px, ${lift}px) scale(0.9)`, opacity: 1, offset: 0.55 },
        { transform: `translate(${ex - sx}px, ${ey - sy}px) scale(0.2)`, opacity: 0.4 },
      ],
      { duration: 900, easing: "cubic-bezier(.5,0,.2,1)" }
    ).onfinish = () => dot.remove();
  }

  /* ---------------- toasts ---------------- */
  function toast(html, icon = "fa-check", ms = 3400) {
    const stack = $("#toasts");
    if (!stack) return;
    const t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = `<span class="t-ico"><i class="fa-solid ${icon}"></i></span><span>${html}</span>`;
    stack.appendChild(t);
    setTimeout(() => {
      t.classList.add("out");
      setTimeout(() => t.remove(), 450);
    }, ms);
  }

  /* ---------------- nav ---------------- */
  function initNav() {
    const nav = $("#nav");
    const menuBtn = $("#menuBtn");
    const mobile = $("#mobileMenu");
    if (menuBtn && mobile) {
      const setMenu = (open) => {
        document.body.classList.toggle("menu-open", open);
        document.body.classList.toggle("is-locked", open);
        menuBtn.setAttribute("aria-expanded", String(open));
        menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        mobile.setAttribute("aria-hidden", String(!open));
      };
      menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
      $$("a", mobile).forEach((a) => a.addEventListener("click", () => setMenu(false)));
      document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
    }

    // pill that slides under the active link
    const links = $("#navLinks");
    const pill = $(".nav-pill", links || document);
    function movePill(a) {
      if (!pill || !a) {
        if (pill) pill.style.opacity = "0";
        return;
      }
      pill.style.opacity = "1";
      pill.style.width = a.offsetWidth + "px";
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
    }
    if (links) {
      $$("a", links).forEach((a) => {
        a.addEventListener("mouseenter", () => movePill(a));
      });
      links.addEventListener("mouseleave", () => movePill($("a.is-active", links)));
    }

    // scroll spy
    const spyLinks = $$("[data-spy]");
    if (spyLinks.length && "IntersectionObserver" in window) {
      const map = new Map(spyLinks.map((a) => [a.dataset.spy, a]));
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              spyLinks.forEach((l) => l.classList.remove("is-active"));
              const a = map.get(en.target.id);
              if (a) {
                a.classList.add("is-active");
                movePill(a);
              }
            }
          });
        },
        { rootMargin: "-45% 0px -50% 0px" }
      );
      map.forEach((_, id) => {
        const s = document.getElementById(id);
        if (s) io.observe(s);
      });
    }

    // hide on scroll down, show on scroll up
    let lastY = window.scrollY;
    const progress = $("#scrollProgress");
    const toTop = $("#toTop");
    function onScroll() {
      const y = window.scrollY;
      if (nav) {
        nav.classList.toggle("is-scrolled", y > 20);
        const goingDown = y > lastY && y > 400;
        if (!document.body.classList.contains("menu-open")) nav.classList.toggle("is-hidden", goingDown);
      }
      lastY = y;
      if (progress) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      }
      if (toTop) toTop.classList.toggle("is-shown", y > 900);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  }

  /* ---------------- text splitting ---------------- */
  function splitHeadings() {
    $$("[data-split]").forEach((el) => {
      if (el.dataset.splitDone) return;
      el.dataset.splitDone = "1";
      el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " "));
      const parts = [];
      el.childNodes.forEach((node) => {
        if (node.nodeType === 3) {
          node.textContent.split(/(\s+)/).forEach((w) => w && parts.push({ text: w, em: false }));
        } else if (node.nodeType === 1) {
          node.textContent.split(/(\s+)/).forEach((w) => w && parts.push({ text: w, em: node.tagName === "EM" }));
        }
      });
      let i = 0;
      el.innerHTML = parts
        .map((p) => {
          if (/^\s+$/.test(p.text)) return " ";
          const inner = p.em ? `<em>${p.text}</em>` : p.text;
          return `<span class="split-line" aria-hidden="true"><span style="--d:${(i++ * 0.06).toFixed(2)}s">${inner}</span></span>`;
        })
        .join("");
      el.classList.add("split-ready");
      el.setAttribute("data-reveal", "fade");
    });
    $$("[data-split-chars]").forEach((el) => {
      const txt = el.textContent;
      el.innerHTML = Array.from(txt)
        .map((c, i) => `<span style="animation-delay:${0.15 + i * 0.04}s">${c === " " ? "&nbsp;" : c}</span>`)
        .join("");
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  let revealIO;
  function observeReveals(scope = document) {
    const els = $$("[data-reveal]:not(.is-in)", scope);
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (en.isIntersecting) {
              en.target.classList.add("is-in");
              revealIO.unobserve(en.target);
            }
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
      );
    }
    els.forEach((e) => revealIO.observe(e));
  }

  /* ---------------- counters ---------------- */
  function countUp(el) {
    const end = parseFloat(el.dataset.count);
    if (isNaN(end)) return;
    if (reduceMotion) {
      el.textContent = end.toLocaleString();
      return;
    }
    const dur = 1800 + Math.min(end, 1000) * 0.6;
    const start = performance.now();
    const ease = (t) => 1 - Math.pow(1 - t, 4);
    (function step(now) {
      const t = Math.max(0, Math.min(1, (now - start) / dur));
      el.textContent = Math.round(end * ease(t)).toLocaleString();
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = end.toLocaleString() + (el.dataset.suffix || "");
    })(start);
  }
  function initCounters() {
    const els = $$("[data-count]");
    if (!("IntersectionObserver" in window)) return els.forEach(countUp);
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            countUp(en.target);
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.6 }
    );
    els.forEach((e) => io.observe(e));
  }

  /* ---------------- parallax ---------------- */
  function initParallax() {
    const els = $$("[data-parallax]");
    if (!els.length || reduceMotion) return;
    let ticking = false;
    function update() {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const speed = parseFloat(el.dataset.parallax) || 0.1;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.translate = `0 ${offset.toFixed(1)}px`;
      });
      ticking = false;
    }
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ---------------- magnetic buttons ---------------- */
  function initMagnetic(scope = document) {
    if (!finePointer || reduceMotion) return;
    $$("[data-magnetic]", scope).forEach((el) => {
      if (el.dataset.magDone) return;
      el.dataset.magDone = "1";
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.28;
        const y = (e.clientY - r.top - r.height / 2) * 0.38;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }

  /* ---------------- custom cursor ---------------- */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    const dot = $(".cursor");
    const ring = $(".cursor-ring");
    if (!dot || !ring) return;
    let mx = -100,
      my = -100,
      rx = -100,
      ry = -100;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    });
    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseover", (e) => {
      const view = e.target.closest("[data-cursor='view']");
      const hover = e.target.closest("a, button, [role='button'], input, textarea, label, .p-stage");
      ring.classList.toggle("is-view", !!view);
      ring.dataset.label = view ? view.dataset.cursorLabel || "View" : "";
      ring.classList.toggle("is-hover", !view && !!hover);
    });
    document.addEventListener("mouseleave", () => {
      dot.style.transform = ring.style.transform = "translate3d(-100px,-100px,0)";
    });
  }

  /* ---------------- marquee ---------------- */
  function initMarquee() {
    $$("[data-marquee]").forEach((el) => {
      const words = el.dataset.marquee.split("|");
      const html = words.map((w) => `<span>${w}</span>`).join("");
      el.innerHTML = html + html + html + html;
    });
  }

  /* ---------------- preloader ---------------- */
  function initPreloader(onDone) {
    const pre = $("#preloader");
    const finish = () => {
      document.body.classList.add("is-ready");
      onDone && onDone();
    };
    if (!pre) return finish();
    let seen = false;
    try {
      seen = sessionStorage.getItem("nwv_seen") === "1";
      sessionStorage.setItem("nwv_seen", "1");
    } catch (e) {}
    if (seen || reduceMotion) {
      pre.classList.add("is-hidden");
      return requestAnimationFrame(finish);
    }
    let done = false;
    const go = () => {
      if (done) return;
      done = true;
      pre.classList.add("is-done");
      setTimeout(finish, 350);
      setTimeout(() => pre.classList.add("is-hidden"), 1100);
    };
    const minTime = new Promise((r) => setTimeout(r, 1500));
    const loaded = new Promise((r) => (document.readyState === "complete" ? r() : window.addEventListener("load", r)));
    Promise.all([minTime, loaded]).then(go);
    setTimeout(go, 3200); // never hold the visitor longer than this
  }

  /* ---------------- year ---------------- */
  function initYear() {
    $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
  }

  /* ---------------- boot ---------------- */
  function boot() {
    initTheme();
    splitHeadings();
    initMarquee();
    initNav();
    initBagUI();
    initCursor();
    initMagnetic();
    initParallax();
    initCounters();
    initYear();
    initPreloader(() => observeReveals());
    const fw = $("[data-footer-word]");
    if (fw && "IntersectionObserver" in window) {
      new IntersectionObserver((en) => en.forEach((x) => x.isIntersecting && fw.classList.add("is-in")), {
        threshold: 0.6,
      }).observe(fw);
    }
  }

  window.NWVApp = {
    $,
    $$,
    Bag,
    toast,
    flyToBag,
    openDrawer,
    closeDrawer,
    observeReveals,
    initMagnetic,
    reduceMotion,
    finePointer,
    productLabel,
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
