(function () {
  const C = window.CLIPMATE_CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const PKG = {
    podcast: "1 podcast episode",
    shorts: "2 premium shorts",
  };

  // ---------- spots counter ----------
  const left = Math.max(0, C.totalSpots - C.spotsTaken);
  const soldOut = left === 0;
  $$("[data-spots-left]").forEach((el) => (el.textContent = left));
  $$("[data-spots-total]").forEach((el) => (el.textContent = C.totalSpots));
  $$("[data-spots-taken]").forEach((el) => (el.textContent = C.spotsTaken));
  $$("[data-price]").forEach((el) => (el.textContent = C.price));
  requestAnimationFrame(() => {
    const fill = $("[data-meter]");
    if (fill) fill.style.width = Math.min(100, (C.spotsTaken / C.totalSpots) * 100) + "%";
  });

  // ---------- contact / call links ----------
  $$("[data-contact]").forEach((a) => (a.href = "mailto:" + C.contactEmail));
  if (C.callLink) {
    const links = $(".nav-links");
    const a = document.createElement("a");
    a.href = C.callLink; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Book a call";
    links.insertBefore(a, links.lastElementChild);
  }

  // ---------- package selection ----------
  const form = $("#booking-form");
  const summaryPkg = $("[data-summary-pkg]");
  const syncSummary = () => {
    const v = form.package.value;
    summaryPkg.textContent = PKG[v];
  };
  $$('input[name="package"]').forEach((r) => r.addEventListener("change", syncSummary));
  $$("[data-pick]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const r = $("#pkg-" + btn.dataset.pick);
      if (r) { r.checked = true; syncSummary(); }
    })
  );

  // ---------- sold-out state ----------
  const payBtn = $("#pay-btn");
  if (soldOut) {
    $("#soldout").hidden = false;
    $$(".fstep")[0].hidden = true;
    $$(".fstep")[2].hidden = true;
    $(".agree").hidden = true;
    payBtn.textContent = "Join the waitlist";
  }

  // ---------- submit ----------
  const err = $("#form-error");
  const bookingId = () =>
    "CM-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 5).toUpperCase();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.textContent = "";

    const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name.trim()) return fail("Please add your name.", "#name");
    if (!/^\S+@\S+\.\S+$/.test(data.email)) return fail("Please add a valid email.", "#email");
    if (!soldOut && !$("#agree").checked) return fail("Please tick the box to continue.", "#agree");

    const id = bookingId();
    const payload = {
      booking_id: id,
      status: soldOut ? "waitlist" : "pending_payment",
      package: soldOut ? "-" : PKG[data.package],
      ...data,
      submitted_at: new Date().toISOString(),
      _subject: (soldOut ? "Waitlist: " : "New booking " + id + ": ") + data.name,
    };

    payBtn.disabled = true;
    payBtn.textContent = soldOut ? "Saving…" : "Taking you to checkout…";

    // Save booking (best effort: never block the payment on this).
    if (C.formEndpoint) {
      try {
        await fetch(C.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        });
      } catch (_) { /* ignore */ }
    }
    try { localStorage.setItem("clipmate_booking", JSON.stringify(payload)); } catch (_) {}

    if (soldOut) {
      payBtn.textContent = "You're on the list ✓";
      return;
    }

    // Send to Gumroad checkout. Gumroad keeps extra URL params on the sale,
    // so `booking` and `package` show up next to the order.
    const base = C.gumroad[data.package];
    const url = new URL(base);
    url.searchParams.set("wanted", "true");
    url.searchParams.set("booking", id);
    url.searchParams.set("package", data.package);
    window.location.href = url.toString();
  });

  function fail(msg, sel) {
    err.textContent = msg;
    const el = $(sel);
    if (el) el.focus();
  }
})();
