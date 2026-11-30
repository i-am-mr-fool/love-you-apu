(() => {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  const projects = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
  const empty = document.getElementById("project-empty");
  const count = document.getElementById("project-count");
  const filters = document.getElementById("project-filters");
  const render = (filter = "all") => {
    const items = projects.filter(p => filter === "all" || p.category === filter);
    count.textContent = `PROJECT ARCHIVE · ${String(items.length).padStart(2, "0")}`;
    empty.hidden = projects.length > 0;
    grid.innerHTML = "";
    items.forEach((p, i) => {
      const card = document.createElement("a");
      card.className = "project-card reveal visible";
      card.href = `project.html?id=${encodeURIComponent(p.id)}`;
      const visual = document.createElement("div");
      visual.className = "project-thumb";
      if (p.thumbnail) {
        const img = document.createElement("img"); img.src = p.thumbnail; img.alt = `${p.title} thumbnail`; img.loading = "lazy"; visual.appendChild(img);
      } else {
        visual.innerHTML = '<span class="thumb-placeholder">NS<span>®</span></span>';
      }
      const play = document.createElement("span"); play.className = "thumb-play"; play.textContent = "↗"; visual.appendChild(play);
      const meta = document.createElement("div"); meta.className = "project-meta";
      const category = document.createElement("span"); category.textContent = (p.category || "other").toUpperCase();
      const year = document.createElement("span"); year.textContent = p.year || "";
      meta.append(category, year);
      const title = document.createElement("h3"); title.textContent = p.title || "Untitled project";
      const desc = document.createElement("p"); desc.textContent = p.description || "";
      card.append(visual, meta, title, desc); grid.appendChild(card);
    });
    if (projects.length && !items.length) {
      empty.hidden = false;
      empty.querySelector("h2").innerHTML = "Nothing in this<br><em>category yet.</em>";
      empty.querySelector("p").textContent = "Try another filter to see more work.";
    }
  };
  filters?.addEventListener("click", e => {
    const btn = e.target.closest("[data-filter]"); if (!btn) return;
    filters.querySelectorAll("button").forEach(b => b.classList.toggle("active", b === btn));
    render(btn.dataset.filter);
  });
  render();
})();