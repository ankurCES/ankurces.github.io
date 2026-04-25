// Render and filter project cards

document.getElementById("year").textContent = new Date().getFullYear();

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function projectCard(p, opts = {}) {
  const color = LANG_COLORS[p.language] || LANG_COLORS.Other;
  const featured = opts.featuredHighlight && p.featured ? "featured" : "";
  const topicTags = (p.topics || []).slice(0, 4).map(t =>
    `<span class="topic-tag">${escapeHtml(t)}</span>`
  ).join("");

  return `
    <article class="project-card ${featured}" data-language="${escapeHtml(p.language)}" data-featured="${p.featured ? "1" : "0"}" data-name="${escapeHtml(p.name.toLowerCase())}" data-desc="${escapeHtml((p.desc || "").toLowerCase())}">
      <div class="project-header">
        <h3 class="project-title">
          <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener">${escapeHtml(p.name)}</a>
          ${p.badge ? `<span class="project-badge">${escapeHtml(p.badge)}</span>` : ""}
        </h3>
        <div class="project-stats">
          ${p.stars > 0 ? `<span title="Stars">★ ${p.stars}</span>` : ""}
          ${p.forks > 0 ? `<span title="Forks">⑂ ${p.forks}</span>` : ""}
        </div>
      </div>
      <p class="project-desc">${escapeHtml(p.desc || "No description provided.")}</p>
      ${topicTags ? `<div class="topic-tags">${topicTags}</div>` : ""}
      <div class="project-footer">
        <span class="lang-badge">
          <span class="lang-dot" style="background:${color}"></span>${escapeHtml(p.language || "—")}
        </span>
        <a class="project-link" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">View on GitHub →</a>
      </div>
    </article>
  `;
}

// ============ RENDER CES PROJECTS ============
const cesGrid = document.getElementById("ces-projects-grid");
cesGrid.innerHTML = CES_PROJECTS
  .sort((a, b) =>
    (b.badge ? 1 : 0) - (a.badge ? 1 : 0) ||
    (b.featured ? 1 : 0) - (a.featured ? 1 : 0) ||
    b.stars - a.stars
  )
  .map(p => projectCard(p, { featuredHighlight: true }))
  .join("");

// ============ RENDER PERSONAL PROJECTS ============
const personalGrid = document.getElementById("personal-projects-grid");
const sortedPersonal = [...PERSONAL_PROJECTS].sort((a, b) => {
  const fa = a.featured ? 1 : 0;
  const fb = b.featured ? 1 : 0;
  if (fa !== fb) return fb - fa;
  return b.stars - a.stars;
});
personalGrid.innerHTML = sortedPersonal.map(p => projectCard(p, { featuredHighlight: true })).join("");

// ============ FILTERING ============
const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("search-input");
let activeFilter = "all";

function applyFilters() {
  const q = (searchInput.value || "").toLowerCase().trim();
  document.querySelectorAll("#personal-projects-grid .project-card").forEach(card => {
    const lang = card.dataset.language;
    const featured = card.dataset.featured === "1";
    const name = card.dataset.name;
    const desc = card.dataset.desc;

    let langOk = true;
    if (activeFilter === "featured") langOk = featured;
    else if (activeFilter !== "all") langOk = lang === activeFilter;

    const searchOk = !q || name.includes(q) || desc.includes(q);

    card.classList.toggle("hidden", !(langOk && searchOk));
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);
