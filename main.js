(function () {
  const C = window.BBQ || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // "?&body=" works on both iOS and Android messages apps
  const smsHref = (body) => `sms:${C.phoneDigits}${body ? "?&body=" + encodeURIComponent(body) : ""}`;

  $$("[data-phone]").forEach((el) => (el.textContent = C.phone));
  $$("[data-sms]").forEach((a) => (a.href = smsHref(a.dataset.smsBody || "")));
  $$("[data-instagram]").forEach((a) => (a.href = C.instagram));
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Announcement badge
  const badge = $("[data-drop]");
  if (C.announcement) { badge.textContent = C.announcement; badge.hidden = false; }

  // Menu
  $("[data-menu]").innerHTML = (C.menu || []).map((m) => `
    <li>
      <div class="menu-row"><h3>${esc(m.name)}</h3><span class="dots"></span><span class="price">${m.price ? esc(m.price) : "Text for price"}</span></div>
      <p>${esc(m.desc)}</p>
    </li>`).join("");

  // Gallery lightbox
  const box = $("[data-lightbox]");
  const boxImg = $("img", box);
  $$("[data-gallery] a").forEach((a) => a.addEventListener("click", (e) => {
    if (!box.showModal) return; // old browsers just open the image
    e.preventDefault();
    const img = $("img", a);
    boxImg.src = a.href; boxImg.alt = img.alt;
    box.showModal();
  }));
  box.addEventListener("click", () => box.close());
})();
