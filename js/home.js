/* ==========================================================
   NAA-WUNI VELA · HOME PAGE
   ========================================================== */
(function () {
  "use strict";

  const D = window.NWV;
  const A = window.NWVApp;
  const { $, $$, Bag, toast } = A;
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------------- odometer price ---------------- */
  function odometerHTML(value) {
    const str = Number(value).toFixed(2);
    return Array.from(str)
      .map((ch) => {
        if (!/\d/.test(ch)) return `<span>${ch}</span>`;
        const n = +ch;
        const col = Array.from({ length: 10 }, (_, i) => `<span>${i}</span>`).join("");
        return `<span class="odo-digit" data-d="${n}" style="transform:translateY(-${n * 1.15}em)">${col}</span>`;
      })
      .join("");
  }
  function setOdometer(el, value) {
    const str = Number(value).toFixed(2);
    const digits = $$(".odo-digit", el);
    const numericCount = (str.match(/\d/g) || []).length;
    if (digits.length !== numericCount) {
      el.innerHTML = odometerHTML(value);
      return;
    }
    let k = 0;
    Array.from(str).forEach((ch) => {
      if (/\d/.test(ch)) {
        const d = digits[k++];
        d.style.transform = `translateY(-${+ch * 1.15}em)`;
      }
    });
  }

  /* ---------------- products ---------------- */
  function groupProducts() {
    const groups = [];
    const seen = {};
    D.PRODUCTS.forEach((p) => {
      if (!seen[p.family]) {
        seen[p.family] = { family: p.family, variants: [] };
        groups.push(seen[p.family]);
      }
      seen[p.family].variants.push(p);
    });
    return groups;
  }

  function cardHTML(g, idx) {
    const p = g.variants[0];
    const sizes =
      g.variants.length > 1
        ? `<div class="sizes" role="group" aria-label="Choose a size">
            <span class="size-pill" aria-hidden="true"></span>
            ${g.variants
              .map(
                (v, i) =>
                  `<button type="button" data-variant="${v.id}" aria-pressed="${i === 0}">${esc(v.size)}</button>`
              )
              .join("")}
          </div>`
        : `<div class="chips">${p.features.map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</div>`;
    return `
      <article class="p-card" data-reveal style="--d:${idx * 0.12}s" data-family="${g.family}" data-current="${p.id}">
        <div class="p-stage" data-quick="${p.id}" data-cursor="view" data-cursor-label="View">
          ${p.badge ? `<span class="p-badge ${p.badge === "New" ? "new" : ""}">${esc(p.badge)}</span>` : ""}
          <button class="p-quick" type="button" data-quick="${p.id}" aria-label="Quick view of ${esc(p.name)}"><i class="fa-solid fa-expand"></i></button>
          <img class="p-img ${p.studio ? "studio" : "photo"}" src="${p.image}" alt="${esc(p.name)}, ${esc(p.size)}" loading="lazy" />
          <span class="p-glare" aria-hidden="true"></span>
          <span class="p-sheen" aria-hidden="true"></span>
        </div>
        <div class="p-body">
          <div class="p-top">
            <div>
              <h3 class="p-name">${esc(p.name)}</h3>
              <p class="p-tag" data-tag>${esc(p.size)} · ${esc(p.tagline)}</p>
            </div>
            <div class="p-price"><small>${D.CONFIG.currency}</small><span class="odo" data-price>${odometerHTML(p.price)}</span></div>
          </div>
          <p class="p-desc">${esc(p.description)}</p>
          ${sizes}
          <div class="p-actions">
            <button class="btn btn-sm" type="button" data-add="${p.id}"><i class="fa-solid fa-plus btn-label-icon"></i> Add to bag</button>
            <a class="btn btn-sm btn-ghost" data-order href="order.html?product=${encodeURIComponent(p.id)}">Order now</a>
          </div>
        </div>
      </article>`;
  }

  function soonHTML(idx) {
    const s = D.COMING_SOON;
    return `
      <article class="p-card is-soon" data-reveal style="--d:${idx * 0.12}s">
        <div class="p-stage">
          <span class="p-badge soon">Coming soon</span>
          <img class="p-img studio" src="${s.image}" alt="${esc(s.name)}" loading="lazy" />
          <span class="p-glare" aria-hidden="true"></span>
          <span class="p-sheen" aria-hidden="true"></span>
        </div>
        <div class="p-body">
          <div class="p-top">
            <div>
              <h3 class="p-name">Shea Soap</h3>
              <p class="p-tag">With essential oils · ${esc(s.tagline)}</p>
            </div>
          </div>
          <p class="p-desc">${esc(s.description)}</p>
          <div class="chips"><span class="chip">Essential oils</span><span class="chip">Gift box</span></div>
          <div class="p-actions">
            <button class="btn btn-sm btn-ghost" type="button" data-notify-soap><i class="fa-regular fa-bell"></i> Tell me when it's ready</button>
          </div>
        </div>
      </article>`;
  }

  function positionSizePill(card) {
    const wrap = $(".sizes", card);
    if (!wrap) return;
    const active = $('button[aria-pressed="true"]', wrap);
    const pill = $(".size-pill", wrap);
    if (!active || !pill) return;
    pill.style.width = active.offsetWidth + "px";
    pill.style.transform = `translateX(${active.offsetLeft - 4}px)`;
  }

  function selectVariant(card, id) {
    const p = D.findProduct(id);
    if (!p) return;
    card.dataset.current = p.id;
    $$(".sizes button", card).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.variant === p.id)));
    positionSizePill(card);
    setOdometer($("[data-price]", card), p.price);
    $("[data-tag]", card).textContent = `${p.size} · ${p.tagline}`;
    $("[data-add]", card).dataset.add = p.id;
    $("[data-order]", card).href = "order.html?product=" + encodeURIComponent(p.id);
    $$("[data-quick]", card).forEach((q) => (q.dataset.quick = p.id));
    const img = $(".p-img", card);
    img.classList.add("is-swapping");
    setTimeout(() => {
      img.src = p.image;
      img.alt = `${p.name}, ${p.size}`;
      img.onload = () => img.classList.remove("is-swapping");
      setTimeout(() => img.classList.remove("is-swapping"), 400);
    }, 220);
  }

  function initTilt(card) {
    if (!A.finePointer || A.reduceMotion) return;
    const stage = $(".p-stage", card);
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      card.style.transform = `rotateY(${(px - 0.5) * 10}deg) rotateX(${(0.5 - py) * 8}deg) translateY(-6px)`;
      stage.style.setProperty("--gx", px * 100 + "%");
      stage.style.setProperty("--gy", py * 100 + "%");
    });
    card.addEventListener("mouseleave", () => (card.style.transform = ""));
  }

  function renderProducts() {
    const grid = $("#productGrid");
    if (!grid) return;
    const groups = groupProducts();
    grid.innerHTML = groups.map(cardHTML).join("") + soonHTML(groups.length);
    $$(".p-card", grid).forEach((card) => {
      initTilt(card);
      requestAnimationFrame(() => positionSizePill(card));
    });
    window.addEventListener("resize", () => $$(".p-card", grid).forEach(positionSizePill));
    document.fonts?.ready?.then(() => $$(".p-card", grid).forEach(positionSizePill));

    grid.addEventListener("click", (e) => {
      const v = e.target.closest("[data-variant]");
      if (v) return selectVariant(v.closest(".p-card"), v.dataset.variant);
      const add = e.target.closest("[data-add]");
      if (add) {
        const p = D.findProduct(add.dataset.add);
        Bag.add(p.id, 1);
        A.flyToBag($(".p-img", add.closest(".p-card")), p.image);
        toast(`${esc(p.name)} (${esc(p.size)}) is in your bag. <a href="order.html">Order now</a>`, "fa-bag-shopping");
        return;
      }
      const q = e.target.closest("[data-quick]");
      if (q) return openQuick(q.dataset.quick);
      if (e.target.closest("[data-notify-soap]")) {
        prefillContact(
          "Shea Soap: notify me",
          "Hello, please let me know when your Shea Soap with Essential Oils is available.",
          "Leave your details and we'll tell you as soon as the soap is ready."
        );
      }
    });
    A.observeReveals(grid);
  }

  /* ---------------- quick view ---------------- */
  let qvLast = null;
  function openQuick(id) {
    const p = D.findProduct(id);
    const modal = $("#quickView");
    if (!p || !modal) return;
    qvLast = document.activeElement;
    const siblings = D.PRODUCTS.filter((x) => x.family === p.family);
    $("#qvStage").innerHTML = `<img src="${p.image}" alt="${esc(p.name)}" class="${p.studio ? "studio" : "photo"}">`;
    $("#qvBody").innerHTML = `
      ${p.badge ? `<span class="eyebrow">${esc(p.badge)}</span>` : ""}
      <h3 id="qvTitle">${esc(p.name)}</h3>
      <div class="p-price" style="font-size:34px"><small>${D.CONFIG.currency}</small><span>${p.price.toFixed(2)}</span></div>
      <p style="color:var(--text-2)">${esc(p.description)}</p>
      <div class="chips">${p.features.map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</div>
      ${
        siblings.length > 1
          ? `<div><small style="font-weight:700;color:var(--muted)">Sizes</small><div class="chips" style="margin-top:8px">${siblings
              .map(
                (s) =>
                  `<button type="button" class="chip" data-qv-switch="${s.id}" style="${
                    s.id === p.id ? "border-color:var(--gold);color:var(--text);background:rgba(200,150,46,.14)" : ""
                  }">${esc(s.size)} · ${D.money(s.price)}</button>`
              )
              .join("")}</div></div>`
          : ""
      }
      <div class="p-actions" style="margin-top:10px">
        <button class="btn btn-gold" type="button" data-qv-add="${p.id}"><i class="fa-solid fa-plus"></i> Add to bag</button>
        <a class="btn btn-ghost" href="order.html?product=${encodeURIComponent(p.id)}">Order now</a>
      </div>
      <p style="font-size:13px;color:var(--muted)"><i class="fa-brands fa-whatsapp"></i> You'll confirm delivery and payment with our team on WhatsApp.</p>`;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    $("#overlay").classList.add("is-shown");
    document.body.classList.add("is-locked");
    setTimeout(() => $(".modal-close", modal).focus(), 200);
  }
  function closeModal() {
    const modal = $("#quickView");
    if (!modal || !modal.classList.contains("is-open")) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!$("#drawer.is-open")) {
      $("#overlay").classList.remove("is-shown");
      document.body.classList.remove("is-locked");
    }
    qvLast?.focus?.();
  }
  function initQuick() {
    const modal = $("#quickView");
    if (!modal) return;
    A.closeModal = closeModal;
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close-modal]")) return closeModal();
      const sw = e.target.closest("[data-qv-switch]");
      if (sw) return openQuick(sw.dataset.qvSwitch);
      const add = e.target.closest("[data-qv-add]");
      if (add) {
        const p = D.findProduct(add.dataset.qvAdd);
        Bag.add(p.id, 1);
        A.flyToBag($("#qvStage img"), p.image);
        closeModal();
        toast(`${esc(p.name)} (${esc(p.size)}) is in your bag. <a href="order.html">Order now</a>`, "fa-bag-shopping");
      }
    });
    document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());
  }

  /* ---------------- hero arch slideshow ---------------- */
  function initHeroSlides() {
    const arch = $("#heroArch");
    if (!arch) return;
    const imgs = $$("img", arch);
    const dots = $("#archDots");
    dots.innerHTML = imgs.map((_, i) => `<i class="${i === 0 ? "is-active" : ""}"></i>`).join("");
    if (imgs.length < 2 || A.reduceMotion) return;
    let i = 0;
    let timer;
    const show = (n) => {
      imgs[i].classList.remove("is-active");
      dots.children[i].classList.remove("is-active");
      i = (n + imgs.length) % imgs.length;
      imgs[i].classList.add("is-active");
      dots.children[i].classList.add("is-active");
    };
    const start = () => {
      clearInterval(timer);
      timer = setInterval(() => show(i + 1), 4200);
    };
    start();
    arch.addEventListener("mouseenter", () => clearInterval(timer));
    arch.addEventListener("mouseleave", start);
    document.addEventListener("visibilitychange", () => (document.hidden ? clearInterval(timer) : start()));
  }

  /* ---------------- journey: pinned horizontal scroll ---------------- */
  function initJourney() {
    const section = $("#journey");
    const pin = $("#journeyPin");
    const track = $("#journeyTrack");
    const bar = $("#journeyBar");
    if (!section || !pin || !track) return;
    const wide = window.matchMedia("(min-width: 861px)");
    let distance = 0;
    function layout() {
      if (!wide.matches || A.reduceMotion) {
        section.classList.add("is-static");
        pin.style.height = "";
        track.style.transform = "";
        return;
      }
      section.classList.remove("is-static");
      const steps = track.querySelectorAll(".step");
      const last = steps[steps.length - 1];
      const padL = parseFloat(getComputedStyle(track).paddingLeft) || 24;
      distance = last ? Math.max(0, last.offsetLeft + last.offsetWidth + padL - window.innerWidth) : 0;
      pin.style.height = window.innerHeight + distance + "px";
      update();
    }
    function update() {
      if (section.classList.contains("is-static")) {
        if (bar) {
          const max = track.scrollWidth - track.clientWidth;
          bar.style.transform = `scaleX(${max > 0 ? track.scrollLeft / max : 0})`;
        }
        return;
      }
      const r = pin.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -r.top / (pin.offsetHeight - window.innerHeight || 1)));
      track.style.transform = `translate3d(${-distance * p}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
      $$(".step-img img", track).forEach((img) => {
        const ir = img.parentElement.getBoundingClientRect();
        const c = (ir.left + ir.width / 2 - window.innerWidth / 2) / window.innerWidth;
        img.style.translate = `${(c * -40).toFixed(1)}px 0`;
      });
    }
    let raf = 0;
    window.addEventListener(
      "scroll",
      () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(update);
      },
      { passive: true }
    );
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", layout);
    wide.addEventListener?.("change", layout);
    window.addEventListener("load", layout);
    layout();
  }

  /* ---------------- story timeline + video ---------------- */
  function initTimeline() {
    const tl = $("#timeline");
    const fill = $("#timelineFill");
    if (!tl || !fill) return;
    const items = $$(".t-item", tl);
    function update() {
      const r = tl.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / r.height));
      fill.style.transform = `scaleY(${p})`;
      items.forEach((it) => {
        const ir = it.getBoundingClientRect();
        it.classList.toggle("is-in-dot", ir.top < vh * 0.75);
        if (ir.top < vh * 0.75) it.classList.add("is-in");
      });
    }
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  }

  function initVideo() {
    const card = $("#storyVideo");
    if (!card) return;
    const id = D.CONFIG.youtubeId;
    card.style.backgroundImage = `url(assets/web/training-session.webp)`;
    const play = () => {
      if (card.dataset.playing) return;
      card.dataset.playing = "1";
      const f = document.createElement("iframe");
      f.src = `https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      f.title = "Naa-Wuni Vela story video";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      card.appendChild(f);
      card.removeAttribute("data-cursor");
    };
    card.addEventListener("click", play);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        play();
      }
    });
    $$("[data-open-video]").forEach((b) =>
      b.addEventListener("click", () => {
        $("#story").scrollIntoView({ behavior: A.reduceMotion ? "auto" : "smooth" });
        setTimeout(play, A.reduceMotion ? 0 : 900);
      })
    );
  }

  /* ---------------- team + supporters ---------------- */
  const SOCIAL_ICON = {
    facebook: "fa-brands fa-facebook-f",
    instagram: "fa-brands fa-instagram",
    linkedin: "fa-brands fa-linkedin-in",
    twitter: "fa-brands fa-x-twitter",
    github: "fa-brands fa-github",
    globe: "fa-solid fa-globe",
  };
  function renderTeam() {
    const grid = $("#teamGrid");
    if (grid) {
      grid.innerHTML = D.TEAM.map(
        (m, i) => `
        <article class="member" data-reveal style="--d:${(i % 3) * 0.1}s">
          <div class="member-photo">
            <img src="${m.image}" alt="${esc(m.name)}" loading="lazy" />
            ${
              m.social
                ? `<div class="member-social">${Object.entries(m.social)
                    .map(
                      ([k, url]) =>
                        `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(m.name)} on ${k === "globe" ? "the web" : k}"><i class="${SOCIAL_ICON[k] || "fa-solid fa-link"}"></i></a>`
                    )
                    .join("")}</div>`
                : ""
            }
          </div>
          <div class="member-info">
            <h3>${esc(m.name)}</h3>
            <p class="member-role">${esc(m.role)}</p>
            <p class="member-bio">${esc(m.bio)}</p>
          </div>
        </article>`
      ).join("");
      A.observeReveals(grid);
    }
    const sup = $("#supporters");
    if (sup) {
      sup.innerHTML = D.SUPPORTERS.map(
        (s) => `
        <div class="supporter" data-reveal>
          <img src="${s.image}" alt="${esc(s.name)}" loading="lazy" />
          <div>
            <span class="eyebrow">Our supporters &amp; partners</span>
            <h3>${esc(s.name)}</h3>
            <p class="member-role">${esc(s.role)}</p>
            <p>${esc(s.bio)}</p>
          </div>
          <a href="#contact" class="btn btn-gold" data-become-supporter><i class="fa-solid fa-handshake"></i> Become a supporter</a>
        </div>`
      ).join("");
      A.observeReveals(sup);
    }
  }

  /* ---------------- testimonials ---------------- */
  function initVoices() {
    const stage = $("#voiceStage");
    if (!stage) return;
    const T = D.TESTIMONIALS;
    stage.innerHTML = T.map((t, i) => {
      let w = 0;
      const words = t.text
        .split(" ")
        .map((x) => `<span class="w" style="transition-delay:${(w++ * 0.025).toFixed(3)}s">${esc(x)}</span>`)
        .join(" ");
      return `<figure class="voice ${i === 0 ? "is-active" : ""}" aria-hidden="${i !== 0}">
          <div class="stars" aria-label="Five stars">★★★★★</div>
          <blockquote>“${words}”</blockquote>
          <figcaption><span class="avatar" aria-hidden="true">${esc(t.author.charAt(0))}</span>${esc(t.author)} <span>${esc(t.location)}</span></figcaption>
        </figure>`;
    }).join("");
    const slides = $$(".voice", stage);
    const count = $("#voiceCount");
    const ring = $("#voiceRing");
    let i = 0;
    let timer;
    const DUR = 7000;
    function go(n) {
      slides[i].classList.remove("is-active");
      slides[i].setAttribute("aria-hidden", "true");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("is-active");
      slides[i].setAttribute("aria-hidden", "false");
      count.textContent = `${i + 1} / ${slides.length}`;
      restart();
    }
    function restart() {
      clearTimeout(timer);
      if (ring && !A.reduceMotion) {
        ring.getAnimations?.().forEach((a) => a.cancel());
        ring.animate?.([{ strokeDashoffset: 182 }, { strokeDashoffset: 0 }], { duration: DUR, easing: "linear", fill: "forwards" });
      }
      timer = setTimeout(() => go(i + 1), DUR);
    }
    $("#voicePrev").addEventListener("click", () => go(i - 1));
    $("#voiceNext").addEventListener("click", () => go(i + 1));
    let sx = null;
    stage.addEventListener("pointerdown", (e) => (sx = e.clientX));
    stage.addEventListener("pointerup", (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      sx = null;
    });
    const io = new IntersectionObserver((en) => en.forEach((x) => (x.isIntersecting ? restart() : clearTimeout(timer))));
    io.observe(stage);
  }

  /* ---------------- contact form ---------------- */
  function prefillContact(subject, message, desc) {
    const s = $("#formSubject");
    const m = $("#message");
    const d = $("#formDescription");
    if (s) s.value = subject;
    if (m && !m.value.trim()) {
      m.value = message;
      m.dispatchEvent(new Event("input"));
    }
    if (d && desc) d.textContent = desc;
    $("#contact").scrollIntoView({ behavior: A.reduceMotion ? "auto" : "smooth" });
    setTimeout(() => {
      m?.focus({ preventScroll: true });
      if (m) m.selectionStart = m.selectionEnd = m.value.length;
    }, 800);
  }

  function initContact() {
    const form = $("#contactForm");
    if (!form) return;
    const msg = $("#message");
    const counter = $("#charCount");
    const DRAFT = "naawuni_form_draft";

    const updateCount = () => {
      const n = msg.value.length;
      counter.textContent = `${n} / 500`;
      counter.classList.toggle("warn", n > 450);
    };
    msg.addEventListener("input", updateCount);

    // draft autosave (kept from the old site)
    try {
      const saved = JSON.parse(localStorage.getItem(DRAFT) || "{}");
      ["name", "email", "phone", "message"].forEach((k) => {
        if (saved[k] && form.elements[k]) form.elements[k].value = saved[k];
      });
    } catch (e) {}
    updateCount();
    let t;
    form.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const data = {};
        ["name", "email", "phone", "message"].forEach((k) => (data[k] = form.elements[k].value));
        try {
          localStorage.setItem(DRAFT, JSON.stringify(data));
        } catch (e) {}
      }, 600);
      const f = document.activeElement?.closest(".field");
      if (f) {
        f.classList.remove("has-error");
        f.querySelector(".field-error")?.remove();
      }
    });

    function fieldError(input, text) {
      const f = input.closest(".field");
      f.classList.remove("has-error");
      void f.offsetWidth;
      f.classList.add("has-error");
      f.querySelector(".field-error")?.remove();
      const e = document.createElement("div");
      e.className = "field-error";
      e.id = "err-" + input.id;
      e.textContent = text;
      f.appendChild(e);
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", e.id);
    }
    function validate() {
      let ok = true;
      $$(".field-error", form).forEach((e) => e.remove());
      $$(".has-error", form).forEach((e) => e.classList.remove("has-error"));
      const name = form.elements.name;
      const email = form.elements.email;
      if (name.value.trim().length < 2) {
        fieldError(name, "Please tell us your name.");
        ok = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        fieldError(email, "Please enter a valid email address.");
        ok = false;
      }
      if (!msg.value.trim()) {
        fieldError(msg, "Please write a short message.");
        ok = false;
      }
      return ok;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate()) return;
      const btn = $("button[type=submit]", form);
      btn.classList.add("is-loading");
      btn.disabled = true;
      if (!form.elements._subject.value) form.elements._subject.value = "New message from the Naa-Wuni Vela website";
      try {
        const res = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (!res.ok) throw new Error("Formspree " + res.status);
        form.reset();
        updateCount();
        try {
          localStorage.removeItem(DRAFT);
        } catch (er) {}
        $("#formSuccess").classList.add("is-shown");
      } catch (err) {
        console.error(err);
        toast("We couldn't send that just now. Please try again or message us on WhatsApp.", "fa-triangle-exclamation", 5000);
      } finally {
        btn.classList.remove("is-loading");
        btn.disabled = false;
        form.elements._subject.value = "";
      }
    });
    $("#formAgain")?.addEventListener("click", () => $("#formSuccess").classList.remove("is-shown"));

    if (new URLSearchParams(location.search).get("success") === "true") {
      $("#formSuccess").classList.add("is-shown");
    }

    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-share-story]")) {
        e.preventDefault();
        prefillContact(
          "My Story / Testimonial",
          "I'd love to share my experience with Naa-Wuni Vela...",
          "Tell us your experience. We'd love to feature your story!"
        );
      }
      if (e.target.closest("[data-become-supporter]")) {
        e.preventDefault();
        prefillContact(
          "Becoming a supporter",
          "Hello, I would like to support the Naa-Wuni Vela mission.",
          "Tell us how you'd like to support the project and we'll be in touch."
        );
      }
    });
  }

  function boot() {
    renderProducts();
    initQuick();
    initHeroSlides();
    initJourney();
    initTimeline();
    initVideo();
    renderTeam();
    initVoices();
    initContact();
    A.initMagnetic();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
