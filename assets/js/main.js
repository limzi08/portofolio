(function () {
  "use strict";

  const DATA = window.PORTFOLIO || {};

  /* =====================================================
     HELPERS
     ===================================================== */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
    );

  /* =====================================================
     SCROLL REVEAL
     ===================================================== */
  let revealObserver;
  function attachReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
    }
    $$(".reveal:not(.visible)").forEach((el) => revealObserver.observe(el));
  }
  attachReveal();

  /* =====================================================
     THEME
     ===================================================== */
  const THEME_KEY = "alim-portfolio-theme";
  const root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0E0E10" : "#FAFAF8");
  }
  function initTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return applyTheme(stored);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  }
  initTheme();

  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  /* =====================================================
     NAV
     ===================================================== */
  const header = $("#siteHeader");
  const menuToggle = $("#menuToggle");
  const mobileMenu = $("#mobileMenu");

  menuToggle?.addEventListener("click", () => {
    const open = mobileMenu.hasAttribute("hidden");
    if (open) mobileMenu.removeAttribute("hidden");
    else mobileMenu.setAttribute("hidden", "");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  $$(".mobile-link").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.setAttribute("hidden", "");
      menuToggle.setAttribute("aria-expanded", "false");
    })
  );

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
  }, { passive: true });

  const sections = ["about", "skills", "projects", "experience", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (sections.length) {
    const activeMap = new Map();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => activeMap.set(e.target.id, e.isIntersecting));
        const current = sections.find((s) => activeMap.get(s.id))?.id;
        $$("[data-nav]").forEach((a) => {
          const match = current && a.getAttribute("href") === "#" + current;
          a.classList.toggle("active", !!match);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => obs.observe(s));
  }

  /* =====================================================
     HERO
     ===================================================== */
  (function bindProfile() {
    const p = DATA.profile || {};
    if (p.name) $("#profileName").textContent = p.name;
    if (p.headline) $("#profileHeadline").textContent = p.headline;
    if (p.location) $("#profileLocation").textContent = p.location;
    if (p.summary) $("#profileSummary").textContent = p.summary;
    if (p.cv) $("#cvDownload").setAttribute("href", p.cv);

    const photo = $(".photo-frame img");
    if (photo && p.photo) {
      photo.src = p.photo;
      photo.alt = "Foto profil " + (p.name || "Alim Afandi");
    }
  })();

  /* =====================================================
     CONTACTS
     ===================================================== */
  const iconSVG = {
    email: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/><path d="M8.5 9.5c0 3 2 5 5 5"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4 1.5-4-2.5-6-3m12 6v-3.5a3 3 0 0 0-1-2.5c3-.4 6-2 6-6a4.5 4.5 0 0 0-1.5-3.5 4 4 0 0 0-.1-3.5s-1.5-.5-4 1.5a13 13 0 0 0-7 0C5 .7 3.5 1.2 3.5 1.2a4 4 0 0 0-.1 3.5A4.5 4.5 0 0 0 2 8c0 4 3 5.5 6 6a3 3 0 0 0-1 2.5V21"/></svg>',
  };

  (function renderContacts() {
    const socialsList = $("#socialsList");
    const contactGrid = $("#contactGrid");
    if (!socialsList || !contactGrid) return;

    const items = DATA.contacts || [];

    socialsList.innerHTML = items
      .filter((c) => c.href)
      .map(
        (c) =>
          `<li><a href="${esc(c.href)}" target="_blank" rel="noopener">${esc(
            c.label
          )}</a></li>`
      )
      .join("");

    if (!items.some((c) => c.href)) {
      socialsList.innerHTML = "";
    }

    contactGrid.innerHTML = items
      .map((c) => {
        const icon = iconSVG[c.key] || iconSVG.email;
        const inner = `
          <span class="icon">${icon}</span>
          <span class="info">
            <span class="label">${esc(c.label)}</span>
            <span class="value">${esc(c.value || "—")}</span>
          </span>`;
        return c.href
          ? `<a class="contact-card" href="${esc(c.href)}" target="_blank" rel="noopener">${inner}</a>`
          : `<div class="contact-card" aria-disabled="true" title="Belum tersedia">${inner}</div>`;
      })
      .join("");
  })();

  /* =====================================================
     SKILLS
     ===================================================== */
  (function renderSkills() {
    const grid = $("#skillsGrid");
    if (!grid) return;
    grid.innerHTML = (DATA.skills || [])
      .map(
        (g) => `
        <div class="skill-group reveal">
          <h3>${esc(g.group)}</h3>
          <ul class="skill-tags">
            ${(g.items || []).map((i) => `<li>${esc(i)}</li>`).join("")}
          </ul>
        </div>`
      )
      .join("");
  })();

  /* =====================================================
     PROJECTS
     ===================================================== */
  (function renderProjects() {
    const grid = $("#projectsGrid");
    const filters = $("#projectFilters");
    if (!grid || !filters) return;

    const projects = DATA.projects || [];
    const categories = ["All", ...new Set(projects.map((p) => p.category))];

    filters.innerHTML = categories
      .map(
        (c, i) =>
          `<button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${esc(
            c
          )}" role="tab" aria-selected="${i === 0}">${esc(c)}</button>`
      )
      .join("");

    function cardHTML(p) {
      const tech = (p.tech || []).slice(0, 4);
      const extra = (p.tech || []).length - tech.length;
      return `
        <article class="project-card reveal" data-category="${esc(p.category)}">
          <div class="project-thumb">
            <img src="${esc(p.thumb)}" alt="Preview ${esc(p.title)}"
                 loading="lazy" width="800" height="500" />
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${esc(p.category)}</span>
              ${p.year ? `<span>${esc(p.year)}</span>` : ""}
            </div>
            <h3 class="project-title">${esc(p.title)}</h3>
            <p class="project-desc">${esc(p.description)}</p>
            <ul class="project-tags">
              ${tech.map((t) => `<li>${esc(t)}</li>`).join("")}
              ${extra > 0 ? `<li>+${extra}</li>` : ""}
            </ul>
            <div class="project-actions">
              <button class="btn-detail" data-project="${esc(p.id)}">
                View detail
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </button>
            </div>
          </div>
        </article>`;
    }

    function paint(filter = "All") {
      const list =
        filter === "All"
          ? projects
          : projects.filter((p) => p.category === filter);
      grid.innerHTML = list.map(cardHTML).join("");
      attachReveal();
    }
    paint();

    filters.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$("[data-filter]", filters).forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      paint(btn.dataset.filter);
    });

    const modal = $("#projectModal");
    const modalBody = $("#modalBody");
    let lastFocus = null;

    function openModal(id) {
      const p = projects.find((x) => x.id === id);
      if (!p) return;
      lastFocus = document.activeElement;

      const links = [];
      if (p.github)
        links.push(
          `<a class="m-link" href="${esc(
            p.github
          )}" target="_blank" rel="noopener">GitHub</a>`
        );
      if (p.demo)
        links.push(
          `<a class="m-link" href="${esc(
            p.demo
          )}" target="_blank" rel="noopener">Live Demo</a>`
        );

      modalBody.innerHTML = `
        <div class="m-head">
          <div class="m-meta">${esc(p.category)}${
        p.year ? " · " + esc(p.year) : ""
      }</div>
          <h3 class="m-title" id="modalTitle">${esc(p.title)}</h3>
        </div>
        <div class="m-img">
          <img src="${esc(p.thumb)}" alt="Preview ${esc(p.title)}"
               loading="lazy" width="800" height="450" />
        </div>
        <div class="m-content">
          <div class="m-section">
            <h4>Description</h4>
            <p>${esc(p.description)}</p>
          </div>
          ${
            p.detail
              ? `
          <div class="m-section"><h4>Problem</h4><p>${esc(
            p.detail.problem
          )}</p></div>
          <div class="m-section"><h4>Solution</h4><p>${esc(
            p.detail.solution
          )}</p></div>
          <div class="m-section"><h4>Process</h4><p>${esc(
            p.detail.process
          )}</p></div>
          <div class="m-section"><h4>Outcome</h4><p>${esc(
            p.detail.outcome
          )}</p></div>`
              : ""
          }
          <div class="m-section">
            <h4>Technologies</h4>
            <ul class="m-tags">${(p.tech || [])
              .map((t) => `<li>${esc(t)}</li>`)
              .join("")}</ul>
          </div>
          ${
            links.length
              ? `<div class="m-actions">${links.join("")}</div>`
              : `<div class="m-section"><p style="font-size:.85rem">Repository & demo belum tersedia.</p></div>`
          }
        </div>`;

      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $(".modal-close", modal)?.focus();
    }

    function closeModal() {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      lastFocus?.focus?.();
    }

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project]");
      if (btn) openModal(btn.dataset.project);
    });
    modal.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  })();

  /* =====================================================
     EXPERIENCE
     ===================================================== */
  (function renderExperience() {
    const list = $("#timeline");
    if (!list) return;
    list.innerHTML = (DATA.experience || [])
      .map(
        (e) => `
        <li class="reveal">
          <div class="timeline-when">${esc(e.when)}</div>
          <div>
            <div class="timeline-title">${esc(e.title)}</div>
            <div class="timeline-desc">${esc(e.desc)}</div>
          </div>
        </li>`
      )
      .join("");
  })();

  /* =====================================================
     EDUCATION / CERTIFICATIONS
     ===================================================== */
  (function renderEducation() {
    const eduCol = $("#eduCol");
    const certCol = $("#certCol");
    if (!eduCol || !certCol) return;

    // Render Pendidikan
    const renderEdu = (arr) =>
      arr.map(x => `
        <div class="edu-item">
          <div class="edu-title">${esc(x.title)}${x.status ? `<span class="edu-status">${esc(x.status)}</span>` : ""}</div>
          <div class="edu-sub">${esc(x.sub || "")}</div>
        </div>
      `).join("");

    // Render Sertifikat (COMPACT LIST)
    const renderCerts = (arr) => {
      if (!arr || !arr.length) return `<p class="edu-empty">Sertifikat akan ditambahkan di sini.</p>`;
      return `<div class="cert-list">` + arr.map((x, i) => `
        <div class="cert-item" data-cert-index="${i}">
          ${x.image ? `<img src="${esc(x.image)}" alt="${esc(x.title)}" class="cert-thumb" loading="lazy">` : ''}
          <div class="cert-text">
            <div class="edu-title">${esc(x.title)}</div>
            <div class="edu-sub">${esc(x.sub || "")}</div>
          </div>
          <div class="cert-arrow">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg>
          </div>
        </div>
      `).join("") + `</div>`;
    };

    eduCol.innerHTML = `
      <div class="edu-block">
        <h3>Education</h3>
        ${renderEdu(DATA.education)}
      </div>`;
      
    certCol.innerHTML = `
      <div class="edu-block">
        <h3>Certifications</h3>
        ${renderCerts(DATA.certifications)}
      </div>`;
  })();

  /* =====================================================
     YEAR & BACK TO TOP
     ===================================================== */
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  $("#backToTop")?.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
  
  /* =====================================================
     CERTIFICATE MODAL
     ===================================================== */
  document.addEventListener("click", (e) => {
    const certItem = e.target.closest(".cert-item");
    if (!certItem) return;

    const index = certItem.dataset.certIndex;
    const cert = DATA.certifications[index];
    if (!cert) return;

    const modal = $("#projectModal");
    const modalBody = $("#modalBody");

    modalBody.innerHTML = `
      <div class="m-head">
        <div class="m-meta">Certification</div>
        <h3 class="m-title">${esc(cert.title)}</h3>
        <p class="m-desc" style="color: var(--fg-muted); margin-top: 0.5rem;">${esc(cert.sub)}</p>
      </div>
      ${cert.image ? `
      <div class="m-content">
        <img src="${esc(cert.image)}" alt="${esc(cert.title)}" class="m-cert-img">
      </div>` : ""}
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });

})();