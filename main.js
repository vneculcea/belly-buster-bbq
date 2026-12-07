(function () {
  const C = window.BBQ || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // "?&body=" works on both iOS and Android messages apps
  const smsHref = (body) => `sms:${C.phoneDigits}${body ? "?&body=" + encodeURIComponent(body) : ""}`;

  // Phone + text links
  $$("[data-phone]").forEach((el) => (el.textContent = C.phone));
  $$("[data-sms]").forEach((a) => (a.href = smsHref(a.dataset.smsBody || "")));
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Mobile nav
  const toggle = $(".nav-toggle"), nav = $("#nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "Close" : "Menu";
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Menu";
  }));

  // Photos not added yet: show a labelled placeholder instead of a broken image
  $$(".ph img").forEach((img) => {
    const fail = () => { img.parentElement.classList.add("missing"); img.parentElement.dataset.label = "Photo: " + img.alt; img.remove(); };
    if (img.complete && img.naturalWidth === 0) fail(); else img.addEventListener("error", fail);
  });

  // Pre-order drop
  const d = C.drop || {};
  const ticket = $("#drop");
  if (d.open) {
    $("[data-drop-title]").textContent = d.title;
    $("[data-drop-note]").textContent = d.note;
    $("[data-drop-orderby]").textContent = d.orderBy;
    $("[data-drop-pickup]").textContent = d.pickup;
    const left = Math.max(0, d.slotsLeft), total = Math.max(1, d.slotsTotal);
    $("[data-slots-label]").textContent = left === 0 ? "Sold out" : `${left} of ${total} left`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      $("[data-slots-fill]").style.width = ((total - left) / total) * 100 + "%";
    }));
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

  // Menu board
  $("[data-menu]").innerHTML = (C.menu || []).map((m) => `
    <li class="board-item">
      <h3 class="board-name">${esc(m.name)}</h3>
      <span class="board-price${m.price ? "" : " ask"}">${m.price ? esc(m.price) : "Text for price"}</span>
      <p class="board-desc">${esc(m.desc)}</p>
      <span class="board-unit">${esc(m.unit)}</span>
    </li>`).join("");

  // Pop-ups
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const events = (C.events || [])
    .map((e) => ({ ...e, d: new Date(e.date + "T12:00:00") }))
    .filter((e) => e.d >= today)
    .sort((a, b) => a.d - b.d);
  const evEl = $("[data-events]");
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

  // Catering inquiry: builds a text message
  const form = $("[data-inquiry]");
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
})();
