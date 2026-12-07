(function () {
  const C = window.BBQ || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let fillSlots = () => {};
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // "?&body=" works on both iOS and Android messages apps
  const smsHref = (body) => `sms:${C.phoneDigits}${body ? "?&body=" + encodeURIComponent(body) : ""}`;

  // Phone + text links (every page)
  $$("[data-phone]").forEach((el) => (el.textContent = C.phone));
  $$("[data-sms]").forEach((a) => (a.href = smsHref(a.dataset.smsBody || "")));
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Mobile nav
  const toggle = $(".nav-toggle"), nav = $("#nav");
  const closeNav = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "Menu"; };
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.textContent = open ? "Close" : "Menu";
    });
    $$("#nav a").forEach((a) => a.addEventListener("click", closeNav));
  }

  /* ---------- Home page: buttons that open sections ---------- */
  const panels = $$(".panel");
  if (panels.length) {
    const tiles = $$(".tile[data-open]");
    const show = (id, scroll = true) => {
      panels.forEach((p) => (p.hidden = p.id !== id));
      tiles.forEach((t) => {
        const on = t.dataset.open === id;
        t.classList.toggle("active", on);
        t.setAttribute("aria-expanded", on);
      });
      const panel = id && document.getElementById(id);
      if (panel) {
        history.replaceState(null, "", "#" + id);
        if (id === "preorder") fillSlots();
        if (scroll) panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      } else {
        history.replaceState(null, "", location.pathname);
      }
    };

    $$("[data-open]").forEach((el) => el.addEventListener("click", (e) => {
      e.preventDefault();
      const id = el.dataset.open;
      const isOpen = !document.getElementById(id).hidden;
      // Clicking an open section's button closes it again
      if (isOpen && el.classList.contains("tile")) show(null, false);
      else show(id);
    }));
    $$("[data-close]").forEach((b) => b.addEventListener("click", () => {
      show(null, false);
      $(".tiles").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    }));

    // Arriving with a link like index.html#catering opens that section
    const fromHash = location.hash.slice(1);
    if (fromHash && document.getElementById(fromHash)?.classList.contains("panel")) show(fromHash);
  }

  /* ---------- Pre-order drop ---------- */
  const d = C.drop || {};
  const ticket = $("#drop");
  const badge = $("[data-drop-badge]");
  if (ticket) {
    if (d.open) {
      $("[data-drop-title]").textContent = d.title;
      $("[data-drop-note]").textContent = d.note;
      $("[data-drop-orderby]").textContent = d.orderBy;
      $("[data-drop-pickup]").textContent = d.pickup;
      const left = Math.max(0, d.slotsLeft), total = Math.max(1, d.slotsTotal);
      $("[data-slots-label]").textContent = left === 0 ? "Sold out" : `${left} of ${total} left`;
      fillSlots = () => requestAnimationFrame(() => requestAnimationFrame(() => {
        $("[data-slots-fill]").style.width = ((total - left) / total) * 100 + "%";
      }));
      if (badge) {
        badge.innerHTML = left === 0
          ? `<b>${esc(d.title)}</b> is sold out`
          : `<b>${esc(d.title)}</b> · ${left} left · order by ${esc(d.orderBy)}`;
        badge.hidden = false;
      }
      if (left === 0) {
        $("[data-drop-status]").textContent = "Sold out";
        ticket.classList.add("closed");
        const btn = $(".btn", ticket);
        btn.textContent = "Text to join the waitlist";
        btn.href = smsHref("Hi! Please put me on the waitlist for the next brisket drop.");
      }
    } else {
      ticket.classList.add("closed");
      $("[data-drop-status]").textContent = "Between cooks";
      $("[data-drop-title]").textContent = "Next drop coming soon";
      $("[data-drop-note]").textContent = "Pre-orders open a couple of weeks before each cook. Get a text when the next one opens.";
      $("[data-drop-slots]").remove();
      $("[data-drop-dates]").remove();
      const btn = $(".btn", ticket);
      btn.textContent = "Text me when it opens";
      btn.href = smsHref("Hi! Please text me when the next pre-order opens.");
    }
    if (!$("#preorder").hidden) fillSlots();
  }

  /* ---------- Menu board ---------- */
  const menuEl = $("[data-menu]");
  if (menuEl) {
    menuEl.innerHTML = (C.menu || []).map((m) => `
      <li class="board-item">
        <h3 class="board-name">${esc(m.name)}</h3>
        <span class="board-price${m.price ? "" : " ask"}">${m.price ? esc(m.price) : "Text for price"}</span>
        <p class="board-desc">${esc(m.desc)}</p>
        <span class="board-unit">${esc(m.unit)}</span>
      </li>`).join("");
  }

  /* ---------- Pop-ups ---------- */
  const evEl = $("[data-events]");
  if (evEl) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const events = (C.events || [])
      .map((e) => ({ ...e, d: new Date(e.date + "T12:00:00") }))
      .filter((e) => e.d >= today)
      .sort((a, b) => a.d - b.d);
    if (events.length) {
      evEl.innerHTML = events.map((e) => `
        <li class="event">
          <div class="event-date"><b>${e.d.getDate()}</b><span>${e.d.toLocaleString("en-US", { month: "short" })}</span></div>
          <div><h3>${esc(e.title)}</h3><p>${esc(e.place)}</p></div>
          <div class="event-time">${esc(e.time)}</div>
        </li>`).join("");
    } else {
      evEl.outerHTML = `<div class="events-empty">
        <p>No pop-ups on the calendar right now. New dates go up on Instagram first.</p>
        <a class="btn btn-ghost" href="${esc(C.instagram)}" target="_blank" rel="noopener">Follow on Instagram</a>
      </div>`;
    }
  }

  /* ---------- Catering inquiry: builds a text message ---------- */
  const form = $("[data-inquiry]");
  if (form) {
    const err = $("[data-form-error]");
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const missing = [];
      ["name", "date", "guests"].forEach((n) => {
        const f = form.elements[n];
        const bad = !f.value.trim();
        f.setAttribute("aria-invalid", bad);
        if (bad) missing.push(f.closest("label").firstChild.textContent.trim().toLowerCase());
      });
      if (missing.length) {
        err.textContent = `Add your ${missing.join(", ")} so we can check the date.`;
        err.hidden = false;
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      err.hidden = true;
      const v = (n) => form.elements[n].value.trim();
      const body = [
        `Catering request from ${v("name")}`,
        `Date: ${v("date")}`,
        `Guests: ${v("guests")}`,
        v("town") && `Town: ${v("town")}`,
        `Service: ${v("style")}`,
        v("notes") && `Notes: ${v("notes")}`,
      ].filter(Boolean).join("\n");
      window.location.href = smsHref(body);
    });
  }

  /* ---------- Gallery page lightbox ---------- */
  const box = $("[data-lightbox]");
  if (box && box.showModal) {
    const boxImg = $("img", box);
    $$("[data-gallery] a").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      boxImg.src = a.href;
      boxImg.alt = $("img", a).alt;
      box.showModal();
    }));
    box.addEventListener("click", () => box.close());
  }
})();
