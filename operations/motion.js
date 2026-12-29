/* Page motion. Everything stays visible without this file, and it does nothing for visitors who prefer less movement. */
{
  const ok = !matchMedia("(prefers-reduced-motion: reduce)").matches && "animate" in Element.prototype;
  const ease = "cubic-bezier(.2,.8,.2,1)";

  /* Case links: carry the project title into the next page. */
  document.querySelectorAll(".it .go a").forEach(a => a.addEventListener("click", () => {
    a.closest(".it").querySelector("h3").style.viewTransitionName = "title";
  }));
  addEventListener("pageshow", e => { if (e.persisted) document.querySelectorAll(".it h3").forEach(h => h.style.viewTransitionName = ""); });

  /* A link ending in #hi-Sarah greets Sarah. Letters only, and nothing is stored or sent. */
  const to = document.getElementById("to");
  if (to && location.hash.startsWith("#hi-")) {
    let n = ""; try { n = decodeURIComponent(location.hash.slice(4)).replace(/[-_+]/g, " ").trim(); } catch {}
    if (n.length <= 30 && /^[\p{L}\p{M}.’' ]+$/u.test(n)) to.textContent = ", " + n;
  }

  if (ok) {
    document.documentElement.classList.add("js");
    const spring = "cubic-bezier(.2,1.5,.4,1)", clamp01 = v => Math.max(0, Math.min(1, v));
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

    /* Opening. The word grows letter by letter, then five of me rise, smallest first. */
    const grow = document.getElementById("grow");
    if (grow) {
      const people = [...grow.querySelectorAll(".pp")], word = grow.querySelector(".word"), dot = grow.querySelector(".dot"), seed = grow.querySelector(".seed"), stage = grow.querySelector(".stage");
      const fresh = scrollY < 40;
      if (fresh) {
        grow.querySelector(".l1").animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }], { duration: 500, easing: ease, fill: "backwards" });
        word.querySelectorAll("i").forEach((l, i) => l.animate([{ transform: "scale(.06)", opacity: 0 }, { opacity: 1, offset: .3 }, { transform: "none" }], { duration: 720, delay: 260 + i * 95, easing: spring, fill: "backwards" }));
        dot.animate([{ transform: "scale(0)" }, { transform: "none" }], { duration: 520, delay: 960, easing: spring, fill: "backwards" });
        people.forEach((p, i) => p.firstElementChild.animate([{ transform: "translateY(105%)" }, { transform: "none" }], { duration: 760, delay: 700 + i * 150, easing: "cubic-bezier(.2,1.25,.4,1)", fill: "backwards" }));
        people.forEach((p, i) => p.lastElementChild.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "none" }], { duration: 300, delay: 1250 + i * 150, easing: spring, fill: "backwards" }));
        grow.querySelectorAll(".hi > *").forEach(e => e.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 520, delay: 620, easing: ease, fill: "backwards" }));
      }
      let mx = 0, my = 0, tx = 0, ty = 0, p = 0, busy = false, spot = null;
      const measure = () => { const s = stage.getBoundingClientRect(); let x = dot.offsetWidth / 2, y = dot.offsetHeight / 2, e = dot; while (e && e !== stage) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } spot = { x, y, r: dot.offsetWidth / 2, max: Math.hypot(Math.max(x, s.width - x), Math.max(y, s.height - y)) + 20 }; };
      const draw = () => {
        busy = false;
        mx += (tx - mx) * .12; my += (ty - my) * .12;
        const q = clamp01((p - .04) / .78), g = q * q * (q + 1) / 2;
        people.forEach((f, i) => { const d = +f.dataset.d; f.style.translate = `${(-mx * d).toFixed(1)}px ${(-my * d * .3 + p * (people.length - i) * 46).toFixed(1)}px`; f.style.scale = 1 + p * .05 * i; f.style.transformOrigin = "50% 100%"; });
        word.style.translate = `${(mx * 10).toFixed(1)}px ${(my * 6).toFixed(1)}px`;
        seed.style.clipPath = p > .02 ? `circle(${(spot.r + g * spot.max).toFixed(1)}px at ${(spot.x + mx * 10).toFixed(1)}px ${(spot.y + my * 6).toFixed(1)}px)` : "circle(0px at 50% 50%)";
        if (Math.abs(tx - mx) > .004 || Math.abs(ty - my) > .004) ask();
      };
      const ask = () => { if (!busy) { busy = true; requestAnimationFrame(draw); } };
      const scroll = () => { p = clamp01(scrollY / Math.max(1, grow.offsetHeight - innerHeight)); ask(); };
      measure(); document.fonts?.ready.then(() => { measure(); ask(); }); addEventListener("resize", () => { measure(); scroll(); });
      addEventListener("scroll", scroll, { passive: true }); scroll();
      if (fine) stage.addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; ask(); });
      people.forEach(f => f.addEventListener("click", () => f.firstElementChild.animate([{ transform: "none" }, { transform: "translateY(-34px) rotate(-3deg)" }, { transform: "none" }], { duration: 520, easing: ease })));
    }

    /* Name page: the two syllables part, and I step in between. */
    const name = document.querySelector(".name");
    if (name) new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect();
      name.querySelector(".ha").animate([{ transform: "translateX(60%) scale(.7)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 900, easing: ease, fill: "backwards" });
      name.querySelector(".yeon").animate([{ transform: "translateX(-60%) scale(.7)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 900, easing: ease, fill: "backwards" });
      name.querySelector(".me").animate([{ transform: "translateY(104%)" }, { transform: "none" }], { duration: 850, delay: 420, easing: "cubic-bezier(.2,1.2,.4,1)", fill: "backwards" });
      name.querySelectorAll(".mean p").forEach((e, i) => e.animate([{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "none" }], { duration: 360, delay: 1150 + i * 160, easing: spring, fill: "backwards" }));
    }, { threshold: .25 }).observe(name);

    /* Statements light up word by word as you read down. */
    const lines = [...document.querySelectorAll(".scrub")].map(el => {
      const words = el.textContent.split(" "); el.textContent = "";
      return { el, spans: words.map((w, i) => { const s = document.createElement("span"); s.textContent = w; if (i) el.append(" "); el.append(s); return s; }) };
    });
    if (lines.length) {
      let wait = false;
      const read = () => { wait = false; lines.forEach(({ el, spans }) => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const k = clamp01((innerHeight * .88 - r.top) / (innerHeight * .3 + r.height)) * (spans.length + 3); spans.forEach((s, i) => s.style.opacity = (.16 + .84 * clamp01((k - i) / 3)).toFixed(2)); }); };
      const go = () => { if (!wait) { wait = true; requestAnimationFrame(read); } };
      addEventListener("scroll", go, { passive: true }); addEventListener("resize", go); go();
      addEventListener("beforeprint", () => lines.forEach(l => l.spans.forEach(s => s.style.opacity = 1)));
    }

    /* Section headings rise word by word, cutouts rise from the edge. Once each. */
    const once = (els, run, margin) => { const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); run(e.target); } }), { rootMargin: margin || "0px 0px -10% 0px" }); els.forEach(e => o.observe(e)); };
    const heads = [...document.querySelectorAll("main h2.h-lg, main .ph")].filter(h => h.getBoundingClientRect().top > innerHeight);
    heads.forEach(h => { const w = h.textContent.split(" "); h.setAttribute("aria-label", h.textContent); h.textContent = ""; w.forEach((t, i) => { const a = document.createElement("span"), b = document.createElement("span"); a.className = "hw"; a.setAttribute("aria-hidden", "true"); b.textContent = t; a.append(b); if (i) h.append(" "); h.append(a); }); });
    once(heads, h => h.querySelectorAll(".hw>span").forEach((s, i) => s.animate([{ transform: "translateY(110%)" }, { transform: "none" }], { duration: 620, delay: i * 55, easing: ease, fill: "backwards" })), "0px 0px 0px 0px");
    once(document.querySelectorAll(".side img, .wave"), i => i.animate([{ transform: "translateY(60%)" }, { transform: "none" }], { duration: 800, easing: "cubic-bezier(.2,1.2,.4,1)", fill: "backwards" }), "0px");

    /* The startups arrive unsorted, then move into order of fit. */
    const rows = [...document.querySelectorAll("#match > ol > li")];
    if (rows.length === 3) once([rows[1]], () => {
      const y = rows.map(r => r.offsetTop), arrive = [2, 0, 1], h = rows.map(r => r.offsetHeight), from = [];
      let t = y[0]; arrive.forEach(i => { from[i] = t - y[i]; t += h[i]; });
      rows.forEach((r, i) => {
        r.animate([{ transform: `translateY(${from[i]}px)` }, { transform: "none" }], { duration: 750, delay: 500 + i * 90, easing: ease, fill: "backwards" });
        r.querySelector(".vd").animate([{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "none" }], { duration: 260, delay: 1150 + i * 140, easing: ease, fill: "backwards" });
      });
    });

    /* Groups below the first screen arrive one item after another, once. */
    const groups = document.querySelectorAll(".acc:not(.sm), .ppl, .trio, .nums, .gal, .ask dl");
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      [...e.target.children].forEach((c, i) => {
        c.style.opacity = "";
        c.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 480, delay: Math.min(i, 5) * 80, easing: ease, fill: "backwards" });
      });
    }), { rootMargin: "0px 0px -8% 0px" });
    groups.forEach(g => {
      if (g.closest("details") || g.getBoundingClientRect().top < innerHeight) return;
      [...g.children].forEach(c => c.style.opacity = "0");
      io.observe(g);
    });
    addEventListener("beforeprint", () => groups.forEach(g => [...g.children].forEach(c => c.style.opacity = "")));

    /* Opening a dropdown. */
    document.querySelectorAll("details.it").forEach(d => d.addEventListener("toggle", () => {
      if (d.open && d.dataset.used) d.lastElementChild.animate([{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "none" }], { duration: 300, easing: ease });
      d.dataset.used = 1;
    }));

    /* Buttons lean toward the pointer, at most 8px. */
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) document.querySelectorAll(".btn").forEach(b => {
      const max = 8, clamp = v => Math.max(-max, Math.min(max, v));
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect(), s = b.style;
        s.translate = `${clamp((e.clientX - r.left - r.width / 2) * .18)}px ${clamp((e.clientY - r.top - r.height / 2) * .35)}px`;
      });
      b.addEventListener("pointerleave", () => b.style.translate = "");
    });
  }
}
