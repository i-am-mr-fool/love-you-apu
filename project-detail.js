(() => {
  const host = document.getElementById("project-detail");
  const id = new URLSearchParams(location.search).get("id");
  const project = (window.PROJECTS || []).find(p => p.id === id);
  if (!project) {
    host.innerHTML = '<p class="eyebrow">PROJECT NOT FOUND</p><h1>This frame is<br><em>still waiting.</em></h1><p class="page-lead">The project may not exist yet. Return to the gallery to explore available work.</p><a class="button button-primary" href="projects.html">Back to projects ↗</a>';
    return;
  }
  const safe = s => String(s || "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let media = "";
  if (project.youtube) {
    let url = project.youtube;
    let videoId = "";
    try { const u = new URL(url); videoId = u.hostname.includes("youtu.be") ? u.pathname.slice(1) : u.searchParams.get("v") || u.pathname.split("/").pop(); } catch {}
    if (videoId) media = `<div class="detail-video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}" title="${safe(project.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
  } else if (project.video) {
    media = `<div class="detail-video"><video controls playsinline preload="metadata" poster="${safe(project.thumbnail || "")}"><source src="${safe(project.video)}"></video></div>`;
  } else if (project.thumbnail) {
    media = `<div class="detail-video"><img src="${safe(project.thumbnail)}" alt="${safe(project.title)}"></div>`;
  }
  host.innerHTML = `<p class="eyebrow">${safe((project.category || "project").toUpperCase())} / ${safe(project.year || "")}</p><h1>${safe(project.title)}</h1><p class="page-lead">${safe(project.description)}</p>${media}<div class="detail-info"><div><span class="mini-label">MY ROLE</span><p>${safe(project.role || "Video editing")}</p></div><div><span class="mini-label">TOOLS</span><p>${safe((project.software || []).join(" · ") || "Details to be added")}</p></div></div>`;
})();