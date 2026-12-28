/* ==========================================================
   NAA-WUNI VELA · ORDER PAGE
   Same flow as before: record the order with Formspree, then
   hand it to the team on WhatsApp with the full order text.
   ========================================================== */
(function () {
  "use strict";

  const D = window.NWV;
  const A = window.NWVApp;
  const { $, $$, Bag, toast } = A;
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const els = {};

  /* ---------------- product list ---------------- */
  function renderList() {
    els.list.innerHTML = D.PRODUCTS.map(
      (p, i) => `
      <article class="co-item" data-id="${p.id}" style="--d:${0.1 + i * 0.08}s">
        <div class="co-thumb ${p.studio ? "studio" : ""}"><img src="${p.image}" alt="${esc(p.name)}, ${esc(p.size)}" class="${p.studio ? "" : "photo"}" /></div>
        <div class="co-info">
          ${p.badge ? `<span class="co-badge">${esc(p.badge)}</span>` : ""}
          <h3>${esc(p.orderName)}</h3>
          <p>${esc(p.description)}</p>
          <div class="chips">${p.features.map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</div>
        </div>
        <div class="co-side">
          <div class="co-price">${D.money(p.price)}</div>
          <div class="stepper co-stepper" role="group" aria-label="Quantity for ${esc(p.orderName)}">
            <button type="button" data-dec aria-label="Remove one"><i class="fa-solid fa-minus"></i></button>
            <input type="number" inputmode="numeric" min="0" max="9999" value="0" id="qty-${p.id}" aria-label="Quantity" />
            <button type="button" data-inc aria-label="Add one"><i class="fa-solid fa-plus"></i></button>
          </div>
        </div>
      </article>`
    ).join("");

    els.list.addEventListener("click", (e) => {
      const item = e.target.closest(".co-item");
      if (!item) return;
      const id = item.dataset.id;
      if (e.target.closest("[data-inc]")) Bag.add(id, 1);
      else if (e.target.closest("[data-dec]")) Bag.add(id, -1);
      else if (!e.target.closest("input, a, button") && Bag.qty(id) === 0) Bag.add(id, 1);
    });
    els.list.addEventListener("change", (e) => {
      const input = e.target.closest("input[type=number]");
      if (!input) return;
      Bag.set(input.closest(".co-item").dataset.id, input.value);
    });
  }

  function syncList() {
    $$(".co-item", els.list).forEach((item) => {
      const q = Bag.qty(item.dataset.id);
      const input = $("input", item);
      if (document.activeElement !== input) input.value = q;
      item.classList.toggle("is-selected", q > 0);
    });
  }

  /* ---------------- summary ---------------- */
  let shownTotal = 0;
  function animateTotal(to) {
    const from = shownTotal;
    shownTotal = to;
    if (A.reduceMotion) return (els.total.textContent = D.money(to));
    const start = performance.now();
    const dur = 600;
    (function step(now) {
      const t = Math.max(0, Math.min(1, (now - start) / dur));
      const e = 1 - Math.pow(1 - t, 3);
      els.total.textContent = D.money(from + (to - from) * e);
      if (t < 1) requestAnimationFrame(step);
    })(start);
    els.total.classList.remove("pop");
    void els.total.offsetWidth;
    els.total.classList.add("pop");
  }

  function renderSummary() {
    const lines = Bag.lines();
    const count = Bag.count();
    els.count.textContent = `${count} item${count === 1 ? "" : "s"}`;
    if (!lines.length) {
      els.items.innerHTML = '<p class="empty-cart">No items selected yet. Tap a product to add it.</p>';
      els.submit.disabled = true;
    } else {
      els.items.innerHTML = lines
        .map(
          (l) => `<div class="summary-item"><span>${esc(l.product.orderName)} <em>×${l.quantity}</em></span><span>${D.money(
            l.subtotal
          )}</span></div>`
        )
        .join("");
      els.submit.disabled = false;
    }
    animateTotal(Bag.total());
    updateSteps();
  }

  function updateSteps() {
    const steps = $$(".co-steps li");
    const hasItems = Bag.count() > 0;
    const required = ["customerName", "customerEmail", "customerPhone", "customerLocation"];
    const filled = required.every((n) => els.form.elements[n].value.trim().length > 1);
    const active = !hasItems ? 1 : filled ? 3 : 2;
    steps.forEach((li) => {
      const n = +li.dataset.step;
      li.classList.toggle("is-active", n === active);
      li.classList.toggle("is-done", n < active);
    });
  }

  /* ---------------- validation (same rules as the old order page) ---------------- */
  function rule(field) {
    const v = field.value.trim();
    switch (field.name) {
      case "customerName":
        if (!v) return "Full name is required";
        if (v.length < 2) return "Name must be at least 2 characters";
        return "";
      case "customerEmail":
        if (!v) return "Email address is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Please enter a valid email address";
        return "";
      case "customerPhone": {
        const clean = v.replace(/[\s\-()]/g, "");
        if (!v) return "Phone number is required";
        if (clean.length < 9) return "Phone number must be at least 9 digits";
        if (!/^(\+?233|\+?1|0)[0-9]{7,15}$/.test(clean))
          return "Please enter a valid phone number (e.g., +233XXXXXXXXX or 0XXXXXXXXX)";
        return "";
      }
      case "customerLocation":
        if (!v) return "Delivery address is required";
        if (v.length < 10) return "Please provide a detailed delivery address";
        return "";
      default:
        return "";
    }
  }
  function showError(field, msg) {
    const f = field.closest(".field");
    f.querySelector(".field-error")?.remove();
    f.classList.remove("has-error");
    field.removeAttribute("aria-invalid");
    if (!msg) return true;
    void f.offsetWidth;
    f.classList.add("has-error");
    const e = document.createElement("div");
    e.className = "field-error";
    e.id = "err-" + field.id;
    e.textContent = msg;
    f.appendChild(e);
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", e.id);
    return false;
  }
  function validateAll() {
    let first = null;
    $$("[required]", els.form).forEach((f) => {
      const ok = showError(f, rule(f));
      if (!ok && !first) first = f;
    });
    if (first) first.focus();
    return !first;
  }

  /* ---------------- submit ---------------- */
  async function submit(e) {
    e.preventDefault();
    if (!Bag.count()) {
      toast("Please select at least one product to order.", "fa-seedling");
      return;
    }
    if (!validateAll()) {
      toast("Please correct the highlighted fields.", "fa-triangle-exclamation");
      return;
    }
    if (els.form.elements._gotcha.value) return; // bot

    els.submit.disabled = true;
    els.submit.classList.add("is-loading");
    $(".btn-text", els.submit).textContent = "Processing...";

    const val = (n) => els.form.elements[n].value.trim();
    const customerName = val("customerName");
    const customerEmail = val("customerEmail");
    const customerPhone = val("customerPhone");
    const customerLocation = val("customerLocation");
    const specialInstructions = val("specialInstructions");
    const lines = Bag.lines();
    const total = Bag.total();
    const orderItemsText = lines
      .map((l) => `- ${l.product.orderName} (x${l.quantity}) - GHc ${l.subtotal.toFixed(2)}`)
      .join("\n");

    const orderData = {
      orderId: `NV-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${Math.random()
        .toString(36)
        .slice(2, 8)
        .toUpperCase()}`,
      customerName,
      customerEmail,
      customerPhone,
      customerLocation,
      specialInstructions: specialInstructions || "None",
      items: orderItemsText,
      totalAmount: `GHc ${total.toFixed(2)}`,
      _subject: `New Order from ${customerName}`,
    };

    // 1. Record the order with Formspree. Carry on to WhatsApp even if this fails.
    try {
      await fetch(D.CONFIG.formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(orderData),
      });
    } catch (err) {
      console.warn("Formspree submission failed, continuing to WhatsApp:", err);
    }

    // 2. WhatsApp hand-off, same message as before.
    const waText =
      `*NEW ORDER - NAA-WUNI VELA*\n\n` +
      `*Order ID:* ${orderData.orderId}\n` +
      `*Name:* ${customerName}\n` +
      `*Phone:* ${customerPhone}\n` +
      `*Location:* ${customerLocation}\n\n` +
      `*Items Ordered:*\n${orderItemsText}\n\n` +
      `*Total Amount:* GHc ${total.toFixed(2)}\n\n` +
      `*Instructions:* ${orderData.specialInstructions}`;
    const waUrl = `https://wa.me/${D.CONTACT.whatsapp}?text=${encodeURIComponent(waText)}`;

    $("#orderId").textContent = orderData.orderId;
    $("#waLink").href = waUrl;
    try {
      sessionStorage.setItem("nwv_last_order", JSON.stringify({ id: orderData.orderId, wa: waUrl }));
    } catch (er) {}

    els.form.reset();
    Bag.clear();
    els.submit.classList.remove("is-loading");
    $(".btn-text", els.submit).textContent = "Place order";
    openSuccess();
  }

  /* ---------------- success + confetti ---------------- */
  function openSuccess() {
    const m = $("#successModal");
    m.classList.add("is-shown");
    m.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    setTimeout(() => $("#waLink").focus(), 400);
    confetti();
  }
  function confetti() {
    if (A.reduceMotion) return;
    const c = $("#confetti");
    const ctx = c.getContext("2d");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = innerWidth * dpr;
    c.height = innerHeight * dpr;
    ctx.scale(dpr, dpr);
    const colors = ["#c8962e", "#e9c46a", "#f6e3b0", "#2f6b3a", "#b4552d", "#fffbf4"];
    const parts = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 120,
      y: innerHeight * 0.45,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 16 - 4,
      r: Math.random() * 6 + 3,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      c: colors[(Math.random() * colors.length) | 0],
      leaf: Math.random() > 0.6,
    }));
    const start = performance.now();
    (function frame(now) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += 0.38;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        if (p.leaf) {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r * 1.4, p.r * 0.6, 0, 0, Math.PI * 2);
          ctx.fill();
        } else ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
        ctx.restore();
      });
      if (now - start < 3200) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(start);
  }

  /* ---------------- preselect from ?product= ---------------- */
  function preselect() {
    const id = new URLSearchParams(location.search).get("product");
    const p = D.findProduct(id);
    if (!p) return;
    if (!Bag.qty(p.id)) Bag.add(p.id, 1);
    const item = $(`.co-item[data-id="${p.id}"]`);
    if (item) {
      item.classList.add("is-highlight");
      setTimeout(() => item.scrollIntoView({ behavior: A.reduceMotion ? "auto" : "smooth", block: "center" }), 500);
      setTimeout(() => item.classList.remove("is-highlight"), 2600);
    }
  }

  function boot() {
    els.list = $("#orderProducts");
    els.form = $("#orderForm");
    els.items = $("#summaryItems");
    els.total = $("#totalAmount");
    els.count = $("#itemsCount");
    els.submit = $("#submitOrderBtn");
    if (!els.list || !els.form) return;

    renderList();
    Bag.onChange(() => {
      syncList();
      renderSummary();
    });
    syncList();
    renderSummary();
    preselect();

    $$("[required]", els.form).forEach((f) => {
      f.addEventListener("blur", () => f.value && showError(f, rule(f)));
      f.addEventListener("input", () => {
        showError(f, "");
        updateSteps();
      });
    });
    els.form.addEventListener("submit", submit);
    A.observeReveals();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
