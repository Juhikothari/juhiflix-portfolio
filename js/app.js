(function () {
  const DATA = window.JUHIFLIX_DATA;
  const audioEl = document.getElementById("netflix-audio");
  const introOverlay = document.getElementById("intro-overlay");
  const introGate = document.getElementById("intro-gate");
  const introStage = document.getElementById("intro-stage");
  const spectrumBars = document.getElementById("spectrum-bars");
  const playIntroBtn = document.getElementById("play-intro-btn");
  const gateSkipBtn = document.getElementById("gate-skip-btn");
  const skipIntroBtn = document.getElementById("skip-intro-btn");
  const replayIntroBtn = document.getElementById("replay-intro-btn");

  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const detailModal = document.getElementById("detail-modal");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const toastEl = document.getElementById("toast");

  let introTimer = null;
  let activeSkillFilter = "All";
  let activeProjectFilter = "All";

  const SPECTRUM_COLORS = [
    "#e50914", "#b20710", "#ff1f2c", "#ff5e00", "#ff0055",
    "#9b00ff", "#00c8ff", "#e50914", "#ff2a4b", "#ff8800",
    "#7928ca", "#00e5ff", "#e50914", "#ff1f2c", "#c3073f",
    "#ffaa00", "#e50914", "#ff007f"
  ];

  function buildSpectrumBars() {
    if (!spectrumBars) return;
    spectrumBars.innerHTML = SPECTRUM_COLORS.map(
      (color) => `<span class="spectrum-bar" style="background:${color};"></span>`
    ).join("");
  }

  function finishIntro() {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    introOverlay.classList.add("fade-out");
    document.body.classList.remove("intro-locked");
  }

  function runIntroAnimation(withAudio) {
    if (introTimer) clearTimeout(introTimer);

    introGate.classList.add("hidden");
    skipIntroBtn.classList.remove("hidden");
    introOverlay.classList.remove("fade-out");
    document.body.classList.add("intro-locked");

    // Restart CSS animations cleanly
    introStage.classList.remove("playing");
    void introStage.offsetWidth;
    introStage.classList.add("playing");

    if (withAudio && audioEl) {
      audioEl.currentTime = 0;
      audioEl.volume = 0.9;
      audioEl.play().catch(() => {});
    }

    introTimer = setTimeout(finishIntro, 3600);
  }

  function initIntro() {
    buildSpectrumBars();
    const params = new URLSearchParams(window.location.search);
    if (params.get("skipIntro") === "1") {
      finishIntro();
      return;
    }

    document.body.classList.add("intro-locked");

    if (!audioEl) {
      runIntroAnimation(false);
      return;
    }

    audioEl.currentTime = 0;
    audioEl.volume = 0.9;
    const playPromise = audioEl.play();

    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          runIntroAnimation(false);
        })
        .catch(() => {
          // Browser blocked unmuted autoplay: show sleek 1-click "Play Intro with Sound" gate
          introStage.classList.remove("playing");
          introGate.classList.remove("hidden");
          skipIntroBtn.classList.add("hidden");
        });
    } else {
      runIntroAnimation(true);
    }
  }

  // ==================== NAVIGATION & VIEWS ====================
  function showView(viewId, scrollTop = true, updateHash = true) {
    const valid = ["cover", "about", "projects", "internships", "achievements", "contact"];
    const target = valid.includes(viewId) ? viewId : "cover";

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${target}`);
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-link") || btn.classList.contains("mobile-nav-link")) {
        btn.classList.toggle("active", btn.dataset.nav === target);
      }
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }

    mobileNav.classList.add("hidden");
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.add("hidden"), 2500);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(`${label} copied: ${text}`));
    } else {
      showToast(`${label}: ${text}`);
    }
  }

  // ==================== RENDER COVER CHANNELS ====================
  function renderCoverChannels() {
    const grid = document.getElementById("cover-channels-grid");
    grid.innerHTML = DATA.channels
      .map(
        (ch) => `
      <button class="channel-card" type="button" data-nav="${ch.id}">
        <div class="channel-poster" style="background:${ch.accent};">
          <div class="channel-poster-top">
            <span class="channel-num">${ch.number}</span>
            <span class="channel-badge">${ch.badge}</span>
          </div>
          <div class="channel-icon-row">
            <span class="channel-icon" aria-hidden="true">${ch.icon}</span>
            <span class="channel-tag">${ch.tag}</span>
          </div>
        </div>
        <div class="channel-body">
          <h3>${ch.title}</h3>
          <p class="channel-sub">${ch.subtitle}</p>
          <p class="channel-desc">${ch.description}</p>
          <span class="channel-cta">
            <span>Open ${ch.title}</span>
            <span>›</span>
          </span>
        </div>
      </button>
    `
      )
      .join("");
  }

  // ==================== SCREEN 1: ABOUT & SKILLS ====================
  function renderAboutScreen() {
    const sec = document.getElementById("view-about");
    const categories = ["All", ...DATA.skillCategories.map((c) => c.category)];

    const filteredSkills =
      activeSkillFilter === "All"
        ? DATA.skillCategories
        : DATA.skillCategories.filter((c) => c.category === activeSkillFilter);

    sec.innerHTML = `
      <div class="screen-wrap">
        <div class="screen-topbar">
          <button class="back-btn" type="button" data-nav="cover">← Back to Cover</button>
          <a class="nav-resume-btn" href="${DATA.profile.resumeUrl}" download="Juhi_Kothari_Resume.pdf">⬇ Download Full Resume</a>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-red">CHANNEL 01 · ORIGIN &amp; ARSENAL</p>
          <h1>ABOUT JUHI &amp; TECHNICAL SKILLS</h1>
          <p>${DATA.profile.summary}</p>
        </div>

        <h2 class="block-heading">Profile Snapshot</h2>
        <div class="about-bio-grid">
          <img class="about-photo" src="assets/profile.jpeg" alt="Juhi Kothari" />
          <div>
            <h3>${DATA.profile.name}</h3>
            <p style="color:#d6d6d6; margin: 0.45rem 0 0.75rem;">
              Final-year B.E. AI &amp; ML Engineering student at <strong>RNS Institute of Technology, Bengaluru</strong> (CGPA <strong>9.28</strong>),
              combining enterprise software &amp; ETL experience at <strong>Société Générale GSC</strong>, full-stack product engineering at <strong>Adversity</strong>,
              and peer-reviewed IEEE research.
            </p>
            <div class="about-facts">
              <span class="fact-pill">📍 ${DATA.profile.location}</span>
              <span class="fact-pill">🎓 CGPA 9.28 / 10</span>
              <span class="fact-pill">💼 2 Internships</span>
              <span class="fact-pill">📄 3 Published Papers</span>
              <span class="fact-pill">🏅 6 Infosys Certifications</span>
            </div>
          </div>
        </div>

        <h2 class="block-heading">Education Timeline</h2>
        <div class="edu-grid">
          ${DATA.education
            .map(
              (ed) => `
            <article class="edu-card">
              <div class="edu-period">${ed.period}</div>
              <h3>${ed.institution}</h3>
              <p class="edu-degree">${ed.degree}</p>
              <span class="edu-score">${ed.score}</span>
              <p class="edu-note">${ed.highlight}</p>
            </article>
          `
            )
            .join("")}
        </div>

        <h2 class="block-heading">Technical Stack &amp; Extra Skills</h2>
        <div class="filter-bar" id="skill-filter-bar">
          ${categories
            .map(
              (cat) => `
            <button class="filter-pill ${activeSkillFilter === cat ? "active" : ""}" type="button" data-skill-filter="${cat}">
              ${cat}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="skills-cards-grid">
          ${filteredSkills
            .map(
              (group) => `
            <article class="skill-group-card ${group.isExtra ? "is-extra" : ""}">
              <div class="skill-group-head">
                <h3>${group.title}</h3>
                <span class="skill-cat-tag">${group.category}</span>
              </div>
              <div class="skill-pills-wrap">
                ${group.items.map((item) => `<span class="skill-chip">${item}</span>`).join("")}
              </div>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="screen-pager">
          <button class="btn-netflix-ghost" type="button" data-nav="cover">← Back to Cover</button>
          <button class="btn-netflix-primary" type="button" data-nav="projects">Next: Channel 02 · Projects ›</button>
        </div>
      </div>
    `;
  }

  // ==================== SCREEN 2: PROJECTS ====================
  function renderProjectsScreen() {
    const sec = document.getElementById("view-projects");
    const categories = ["All", "Computer Vision", "Deep Learning", "Multi-Agent & LLM", "IoT"];
    const filtered =
      activeProjectFilter === "All"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === activeProjectFilter);

    sec.innerHTML = `
      <div class="screen-wrap">
        <div class="screen-topbar">
          <button class="back-btn" type="button" data-nav="cover">← Back to Cover</button>
          <a class="nav-pill-btn" href="${DATA.profile.github}" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-red">CHANNEL 02 · JUHIFLIX ORIGINALS</p>
          <h1>FEATURED PROJECTS &amp; BUILDS</h1>
          <p>End-to-end computer vision pipelines, human-in-the-loop emotion AI, multi-agent retail optimization, supervised ML, and IoT hardware systems.</p>
        </div>

        <div class="filter-bar">
          ${categories
            .map(
              (cat) => `
            <button class="filter-pill ${activeProjectFilter === cat ? "active" : ""}" type="button" data-project-filter="${cat}">
              ${cat}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="projects-grid">
          ${filtered
            .map(
              (p) => `
            <article class="project-card">
              <div class="project-top">
                <span class="project-ep">${p.episode}</span>
                <span class="project-match">${p.match}</span>
              </div>
              <h3>${p.title}</h3>
              <p class="project-subtitle">${p.subtitle}</p>
              <p class="project-desc">${p.shortDesc}</p>
              <div class="stack-row">
                ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
              </div>
              <div class="project-actions">
                <button class="btn-card-sm btn-card-red" type="button" data-project-modal="${p.id}">
                  ▶ Episode Details
                </button>
                ${
                  p.github
                    ? `<a class="btn-card-sm btn-card-outline" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub Repo ↗</a>`
                    : `<span class="btn-card-sm btn-card-outline" style="opacity:0.6; cursor:default;">Hardware Prototype</span>`
                }
              </div>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="screen-pager">
          <button class="btn-netflix-ghost" type="button" data-nav="about">‹ Prev: About &amp; Skills</button>
          <button class="btn-netflix-primary" type="button" data-nav="internships">Next: Channel 03 · Internships ›</button>
        </div>
      </div>
    `;
  }

  // ==================== SCREEN 3: INTERNSHIPS ====================
  function renderInternshipsScreen() {
    const sec = document.getElementById("view-internships");
    sec.innerHTML = `
      <div class="screen-wrap">
        <div class="screen-topbar">
          <button class="back-btn" type="button" data-nav="cover">← Back to Cover</button>
          <button class="nav-pill-btn" type="button" data-nav="contact">Hire / Contact Juhi ›</button>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-red">CHANNEL 03 · INDUSTRY EXPERIENCE</p>
          <h1>INTERNSHIPS &amp; PRODUCTION IMPACT</h1>
          <p>Hands-on engineering across enterprise SQL/Python ETL pipelines at Société Générale Global Solution Centre and full-stack web systems at Adversity.</p>
        </div>

        <div class="internships-stack">
          ${DATA.internships
            .map(
              (job) => `
            <article class="internship-card">
              <div class="intern-header">
                <div>
                  <div class="intern-ep">${job.episode}</div>
                  <h2 class="intern-role">${job.role}</h2>
                  <p class="intern-company">${job.company}</p>
                </div>
                <span class="intern-focus-pill">${job.focus}</span>
              </div>
              <p class="intern-summary">${job.summary}</p>
              <ul class="intern-bullets">
                ${job.highlights.map((h) => `<li>${h}</li>`).join("")}
              </ul>
              <div class="stack-row" style="margin-bottom:0;">
                ${job.stack.map((s) => `<span class="stack-tag">${s}</span>`).join("")}
              </div>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="screen-pager">
          <button class="btn-netflix-ghost" type="button" data-nav="projects">‹ Prev: Projects</button>
          <button class="btn-netflix-primary" type="button" data-nav="achievements">Next: Channel 04 · Achievements ›</button>
        </div>
      </div>
    `;
  }

  // ==================== SCREEN 4: ACHIEVEMENTS ====================
  function renderAchievementsScreen() {
    const sec = document.getElementById("view-achievements");
    sec.innerHTML = `
      <div class="screen-wrap">
        <div class="screen-topbar">
          <button class="back-btn" type="button" data-nav="cover">← Back to Cover</button>
          <button class="nav-pill-btn" type="button" data-nav="contact">Connect with Juhi ›</button>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-red">CHANNEL 04 · AWARDS, RESEARCH &amp; CERTS</p>
          <h1>ACHIEVEMENTS &amp; PUBLICATIONS</h1>
          <p>Recognized for research excellence, IEEE Xplore publication, best paper presentation at iCREATE 2025, and verified Infosys Springboard certifications.</p>
        </div>

        <h2 class="block-heading">Awards &amp; Honors</h2>
        <div class="ach-two-col">
          ${DATA.achievements
            .map(
              (a) => `
            <article class="ach-card">
              <span class="ach-badge">${a.badge}</span>
              <h3>${a.title}</h3>
              <p class="ach-org">${a.org}</p>
              <p class="ach-detail">${a.detail}</p>
            </article>
          `
            )
            .join("")}
        </div>

        <h2 class="block-heading">Publications</h2>
        <div class="ach-two-col">
          ${DATA.publications
            .map(
              (pub) => `
            <article class="ach-card">
              <span class="ach-badge">${pub.venue}</span>
              <h3>${pub.title}</h3>
              <p class="ach-detail">${pub.detail}</p>
            </article>
          `
            )
            .join("")}
        </div>

        <h2 class="block-heading">Certifications (Infosys Springboard)</h2>
        <div class="certs-grid">
          ${DATA.certifications
            .map(
              (c) => `
            <article class="cert-card">
              <span class="cert-tag">VERIFIED · ${c.tag}</span>
              <h4>${c.name}</h4>
              <p class="cert-issuer">${c.issuer}</p>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="screen-pager">
          <button class="btn-netflix-ghost" type="button" data-nav="internships">‹ Prev: Internships</button>
          <button class="btn-netflix-primary" type="button" data-nav="contact">Open Contact Screen ›</button>
        </div>
      </div>
    `;
  }

  // ==================== SCREEN 5: CONTACT ====================
  function renderContactScreen() {
    const sec = document.getElementById("view-contact");
    sec.innerHTML = `
      <div class="screen-wrap">
        <div class="screen-topbar">
          <button class="back-btn" type="button" data-nav="cover">← Back to Cover</button>
          <a class="nav-resume-btn" href="${DATA.profile.resumeUrl}" download="Juhi_Kothari_Resume.pdf">⬇ Download Resume PDF</a>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-red">DIRECT CONNECTION</p>
          <h1>CONTACT JUHI KOTHARI</h1>
          <p>Open to AI/ML Engineer, Data Engineering, and Full-Stack Software Development opportunities, research collaborations, and innovative projects.</p>
        </div>

        <div class="contact-layout">
          <div class="contact-cards-grid">
            <div class="contact-item-card">
              <div>
                <div class="contact-label">Email</div>
                <div class="contact-value">${DATA.profile.email}</div>
              </div>
              <div class="contact-card-actions">
                <button class="btn-card-sm btn-card-outline" type="button" data-copy="${DATA.profile.email}" data-label="Email">Copy</button>
                <a class="btn-card-sm btn-card-red" href="mailto:${DATA.profile.email}">Email ↗</a>
              </div>
            </div>

            <div class="contact-item-card">
              <div>
                <div class="contact-label">Phone</div>
                <div class="contact-value">${DATA.profile.phone}</div>
              </div>
              <div class="contact-card-actions">
                <button class="btn-card-sm btn-card-outline" type="button" data-copy="${DATA.profile.phone}" data-label="Phone">Copy</button>
                <a class="btn-card-sm btn-card-red" href="tel:+916363669794">Call ↗</a>
              </div>
            </div>

            <div class="contact-item-card">
              <div>
                <div class="contact-label">GitHub</div>
                <div class="contact-value">${DATA.profile.githubHandle}</div>
              </div>
              <div class="contact-card-actions">
                <a class="btn-card-sm btn-card-red" href="${DATA.profile.github}" target="_blank" rel="noopener noreferrer">Open GitHub ↗</a>
              </div>
            </div>

            <div class="contact-item-card">
              <div>
                <div class="contact-label">LinkedIn</div>
                <div class="contact-value">${DATA.profile.linkedinHandle}</div>
              </div>
              <div class="contact-card-actions">
                <a class="btn-card-sm btn-card-red" href="${DATA.profile.linkedin}" target="_blank" rel="noopener noreferrer">Open LinkedIn ↗</a>
              </div>
            </div>
          </div>

          <form id="contact-form" class="contact-form-card">
            <h3>Send a Quick Message</h3>
            <p>Composes an email directly to ${DATA.profile.email} with your details.</p>
            <div class="form-field">
              <label for="sender-name">Your Name</label>
              <input id="sender-name" type="text" required placeholder="Recruiter / Collaborator Name" />
            </div>
            <div class="form-field">
              <label for="sender-subject">Subject</label>
              <input id="sender-subject" type="text" required placeholder="AI/ML or SDE Opportunity" />
            </div>
            <div class="form-field">
              <label for="sender-message">Message</label>
              <textarea id="sender-message" rows="4" required placeholder="Hi Juhi, I reviewed your Juhiflix portfolio..."></textarea>
            </div>
            <button class="btn-netflix-primary" type="submit" style="width:100%; justify-content:center;">
              ✉ Send via Email Client
            </button>
          </form>
        </div>

        <div class="screen-pager">
          <button class="btn-netflix-ghost" type="button" data-nav="achievements">‹ Prev: Achievements</button>
          <button class="btn-netflix-primary" type="button" data-nav="cover">Back to Cover Page ›</button>
        </div>
      </div>
    `;
  }

  // ==================== PROJECT DETAILS MODAL ====================
  function openProjectModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    modalBody.innerHTML = `
      <p class="eyebrow-red">${project.episode} · ${project.year}</p>
      <h2 id="modal-title" style="font-size:1.6rem; margin-bottom:0.3rem;">${project.title}</h2>
      <p style="color:#d4d4d4; font-weight:600; margin-bottom:1rem;">${project.subtitle}</p>
      <p style="color:#b3b3b3; margin-bottom:1.1rem;">${project.shortDesc}</p>
      <ul class="intern-bullets">
        ${project.bullets.map((b) => `<li>${b}</li>`).join("")}
      </ul>
      <div class="stack-row">
        ${project.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
      </div>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
        ${
          project.github
            ? `<a class="btn-netflix-primary" href="${project.github}" target="_blank" rel="noopener noreferrer">View Source on GitHub ↗</a>`
            : ""
        }
        <button class="btn-netflix-ghost" type="button" id="modal-done-btn">Close</button>
      </div>
    `;
    detailModal.classList.remove("hidden");
  }

  function closeProjectModal() {
    detailModal.classList.add("hidden");
  }

  // ==================== EVENT DELEGATION ====================
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-nav]");
    if (navBtn) {
      showView(navBtn.dataset.nav);
      return;
    }

    const skillFilterBtn = e.target.closest("[data-skill-filter]");
    if (skillFilterBtn) {
      activeSkillFilter = skillFilterBtn.dataset.skillFilter;
      renderAboutScreen();
      return;
    }

    const projectFilterBtn = e.target.closest("[data-project-filter]");
    if (projectFilterBtn) {
      activeProjectFilter = projectFilterBtn.dataset.projectFilter;
      renderProjectsScreen();
      return;
    }

    const modalTrigger = e.target.closest("[data-project-modal]");
    if (modalTrigger) {
      openProjectModal(modalTrigger.dataset.projectModal);
      return;
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, copyBtn.dataset.label || "Copied");
      return;
    }

    if (e.target.id === "modal-done-btn" || e.target === detailModal) {
      closeProjectModal();
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target.id === "contact-form") {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const message = document.getElementById("sender-message").value.trim();
      const body = `Hi Juhi,%0D%0A%0D%0A${encodeURIComponent(message)}%0D%0A%0D%0ABest,%0D%0A${encodeURIComponent(name)}`;
      window.location.href = `mailto:${DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`;
      showToast("Opening your email client...");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  playIntroBtn.addEventListener("click", () => runIntroAnimation(true));
  gateSkipBtn.addEventListener("click", finishIntro);
  skipIntroBtn.addEventListener("click", finishIntro);
  replayIntroBtn.addEventListener("click", () => runIntroAnimation(true));
  modalCloseBtn.addEventListener("click", closeProjectModal);
  mobileMenuBtn.addEventListener("click", () => mobileNav.classList.toggle("hidden"));

  // ==================== BOOT ====================
  renderCoverChannels();
  renderAboutScreen();
  renderProjectsScreen();
  renderInternshipsScreen();
  renderAchievementsScreen();
  renderContactScreen();
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash) {
    showView(initialHash, false, false);
  }
  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace("#", "");
    showView(h || "cover", true, false);
  });
  initIntro();
})();
