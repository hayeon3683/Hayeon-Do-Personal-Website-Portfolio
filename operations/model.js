/* Weighted investor-fit model. Investors here are fictional.
   score = 1 + (weighted rating - 1) * 9/4, which maps a 1-5 rating onto 1-10. */
{
  const factors = ["Check size", "Stage", "Sector", "Geography", "Experience"];
  const start = [30, 25, 25, 15, 5];
  const investors = [
    { name: "Local seed fund", r: [5, 5, 3, 5, 4] },
    { name: "Global pre-seed fund", r: [4, 5, 4, 3, 3] },
    { name: "Corporate venture arm", r: [3, 2, 5, 3, 5] },
    { name: "Angel syndicate", r: [2, 5, 3, 4, 3] },
    { name: "US growth fund", r: [1, 1, 5, 4, 5] },
    { name: "Family office", r: [null, 3, 4, 4, 2] }
  ];
  const label = s => s >= 8.5 ? "Excellent fit" : s >= 6.5 ? "Good fit" : s >= 4.5 ? "Moderate fit" : s >= 2.5 ? "Weak fit" : "Poor fit";
  const root = document.getElementById("model");
  if (root) {
    const weights = root.querySelector(".weights"), rank = root.querySelector(".rank");
    weights.innerHTML = factors.map((f, i) =>
      `<label for="w${i}"><span>${f}</span><input id="w${i}" type="range" min="0" max="50" step="5" value="${start[i]}"><output for="w${i}"></output></label>`).join("");
    const inputs = [...weights.querySelectorAll("input")], outs = [...weights.querySelectorAll("output")];
    const rows = investors.map(v => {
      const li = document.createElement("li");
      li.innerHTML = `<div class="n">${v.name}<span></span></div><div class="cells">${v.r.map((x, i) =>
        `<i class="r${x ?? 0}" title="${factors[i]}: ${x ?? "not assessed"}">${x ?? "?"}</i>`).join("")}</div><div class="s"></div>`;
      rank.append(li);
      return { v, li, note: li.querySelector(".n span"), out: li.querySelector(".s") };
    });
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const update = animate => {
      const w = inputs.map(i => +i.value), sum = w.reduce((a, b) => a + b, 0);
      inputs.forEach((el, i) => {
        el.style.setProperty("--p", el.value * 2 + "%");
        const pct = sum ? Math.round(w[i] / sum * 100) + "%" : "0%";
        outs[i].textContent = pct; el.setAttribute("aria-valuetext", pct);
      });
      rows.forEach(x => {
        const known = sum && x.v.r.every((r, i) => r !== null || w[i] === 0);
        x.score = known ? 1 + (x.v.r.reduce((a, r, i) => a + (r ?? 0) * w[i], 0) / sum - 1) * 9 / 4 : -1;
        x.out.textContent = known ? x.score.toFixed(1) : "";
        x.note.textContent = known ? label(x.score) : sum ? "Check size unknown, so not scored" : "Set a weight to score";
      });
      const before = new Map(rows.map(x => [x, x.li.offsetTop]));
      [...rows].sort((a, b) => b.score - a.score).forEach(x => rank.append(x.li));
      if (animate && !calm.matches) rows.forEach(x => {
        const d = before.get(x) - x.li.offsetTop;
        if (d) x.li.animate([{ transform: `translateY(${d}px)` }, { transform: "none" }], { duration: 320, easing: "cubic-bezier(.2,.8,.2,1)" });
      });
    };
    weights.addEventListener("input", () => update(true));
    root.querySelector("button").addEventListener("click", () => { inputs.forEach((el, i) => el.value = start[i]); update(true); });
    update(false);
  }
}
