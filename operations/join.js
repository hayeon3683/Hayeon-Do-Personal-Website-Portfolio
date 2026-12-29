/* The county-code problem from the datathon, in five rows.
   Same rule as the Alteryx workflow: Right("00000" + ToString([GEOID]), 5) */
{
  const root = document.getElementById("join");
  if (root) {
    const rows = [["Autauga, AL", "01001", 1001], ["Los Angeles, CA", "06037", 6037], ["Denver, CO", "08031", 8031], ["New York, NY", "36061", 36061], ["Harris, TX", "48201", 48201]];
    const body = root.querySelector("tbody"), count = root.querySelector(".cnt"), buttons = [...root.querySelectorAll(".tabs button")];
    const draw = fixed => {
      body.textContent = "";
      let hits = 0;
      rows.forEach(([county, health, census]) => {
        const code = fixed ? ("00000" + census).slice(-5) : String(census), ok = code === health;
        hits += ok;
        const tr = document.createElement("tr"); tr.className = ok ? "ok" : "miss";
        [county, health, code, ok ? "Joined" : "Dropped"].forEach(t => { const td = document.createElement("td"); td.textContent = t; tr.append(td); });
        body.append(tr);
      });
      count.textContent = `${hits} of ${rows.length} counties join`;
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(!!i === fixed)));
    };
    buttons.forEach((b, i) => b.addEventListener("click", () => draw(!!i)));
    draw(false);
  }
}
