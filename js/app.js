(function () {
  const DATA = window.PORTFOLIO_DATA;
  const audioEl = document.getElementById("intro-audio");
  const introOverlay = document.getElementById("intro-overlay");
  const introStage = document.getElementById("intro-stage");
  const auroraSparks = document.getElementById("aurora-sparks");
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

  function buildAuroraSparks() {
    if (!auroraSparks) return;
    const sparks = [
      { left: "18%", top: "42%", size: 6, color: "#22d3ee", delay: "0.95s" },
      { left: "28%", top: "58%", size: 4, color: "#fde047", delay: "1.05s" },
      { left: "38%", top: "36%", size: 5, color: "#14b8a6", delay: "1.12s" },
      { left: "48%", top: "62%", size: 7, color: "#99f6e4", delay: "1.0s" },
      { left: "58%", top: "38%", size: 5, color: "#eab308", delay: "1.15s" },
      { left: "66%", top: "56%", size: 4, color: "#22d3ee", delay: "1.2s" },
      { left: "74%", top: "44%", size: 6, color: "#fde047", delay: "1.08s" },
      { left: "82%", top: "54%", size: 5, color: "#14b8a6", delay: "1.25s" }
    ];
    auroraSparks.innerHTML = sparks
      .map(
        (s) =>
          `<span class="aurora-spark" style="left:${s.left};top:${s.top};width:${s.size}px;height:${s.size}px;background:${s.color};box-shadow:0 0 14px ${s.color};animation-delay:${s.delay};"></span>`
      )
      .join("");
  }

  function finishIntro() {
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    introOverlay.classList.add("fade-out");
    document.body.classList.remove("intro-locked");
  }

  // Starts immediately with ONLY 'J' -> J glides left + horizontal aurora beam unveils JUHI KOTHARI -> Home
  function runIntroAnimation(tryAudio) {
    if (introTimer) clearTimeout(introTimer);

    introOverlay.classList.remove("fade-out");
    document.body.classList.add("intro-locked");

    introStage.classList.remove("playing");
    void introStage.offsetWidth;
    introStage.classList.add("playing");

    if (tryAudio && audioEl) {
      audioEl.currentTime = 0;
      audioEl.volume = 0.85;
      audioEl.play().catch(() => {
        // Silent fallback if browser restricts unmuted autoplay — animation never blocks
      });
    }

    introTimer = setTimeout(finishIntro, 3300);
  }

  function initIntro() {
    buildAuroraSparks();
    const params = new URLSearchParams(window.location.search);
    if (params.get("skipIntro") === "1") {
      finishIntro();
      return;
    }
    runIntroAnimation(true);
  }

  // ==================== NAVIGATION ====================
  function showView(viewId, scrollTop = true, updateHash = true) {
    const valid = ["home", "about", "projects", "internships", "achievements", "contact"];
    const target = valid.includes(viewId) ? viewId : "home";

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

  // ==================== HOME PAGE CHANNELS & CERTIFICATIONS ====================
  function renderHomeChannels() {
    const grid = document.getElementById("home-channels-grid");
    grid.innerHTML = DATA.channels
      .map(
        (ch) => `
      <button class="channel-card" type="button" data-nav="${ch.id}">
        <div class="channel-poster" style="background:${ch.accent};">
          <span class="channel-num">${ch.number}</span>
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

    const homeCerts = document.getElementById("home-certs-list");
    if (homeCerts) {
      homeCerts.innerHTML = DATA.certifications
        .map(
          (c) => `
        <div class="home-cert-pill">
          <strong>${c.name}</strong>
          <span>${c.issuer} · ${c.tag}</span>
        </div>
      `
        )
        .join("");
    }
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
          <button class="back-btn" type="button" data-nav="home">← Back to Home</button>
          <a class="nav-resume-btn" href="${DATA.profile.resumeUrl}" download="Juhi_Kothari_Resume.pdf">⬇ Download Full Resume</a>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-accent">CHANNEL 01 · ORIGIN &amp; ARSENAL</p>
          <h1>ABOUT &amp; TECHNICAL SKILLS</h1>
          <p>${DATA.profile.summary}</p>
        </div>

        <h2 class="block-heading">Profile Snapshot</h2>
        <div class="about-bio-grid">
          <img class="about-photo" src="assets/profile.jpeg" alt="Juhi Kothari" />
          <div>
            <h3>${DATA.profile.name}</h3>
            <p style="color:#cbd5e1; margin: 0.45rem 0 0.75rem;">
              Final-year B.E. AI &amp; ML Engineering student at <strong>RNS Institute of Technology, Bengaluru</strong> (CGPA <strong>9.28</strong>),
              combining enterprise software &amp; ETL experience at <strong>Société Générale GSC</strong>, full-stack product engineering at <strong>Adversity</strong>,
              and peer-reviewed IEEE research.
            </p>
            <div class="about-facts">
              <span class="fact-pill">📍 ${DATA.profile.location}</span>
              <span class="fact-pill">🎓 CGPA 9.28 / 10</span>
              <span class="fact-pill">💼 Société Générale GSC &amp; Adversity</span>
              <span class="fact-pill">📄 IEEE Xplore Published Author</span>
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
        <div class="filter-bar">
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
          <button class="btn-soft-dark" type="button" data-nav="home">← Back to Home</button>
          <button class="btn-primary-accent" type="button" data-nav="projects">Next: Projects &amp; Demos ›</button>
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
          <button class="back-btn" type="button" data-nav="home">← Back to Home</button>
          <a class="nav-pill-btn" href="${DATA.profile.github}" target="_blank" rel="noopener noreferrer">GitHub Profile ↗</a>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-accent">CHANNEL 02 · PROJECTS &amp; INTERACTIVE DEMOS</p>
          <h1>FEATURED PROJECTS &amp; LIVE DEMOS</h1>
          <p>Click <strong>Live Demo</strong> on any project below to try an interactive simulation of the model, pipeline, or hardware telemetry, or inspect the architecture &amp; GitHub code.</p>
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
              <div class="project-tag">${p.tag}</div>
              <h3>${p.title}</h3>
              <p class="project-subtitle">${p.subtitle}</p>
              <p class="project-desc">${p.shortDesc}</p>
              <div class="stack-row">
                ${p.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
              </div>
              <div class="project-actions">
                <button class="btn-card-sm btn-card-amber" type="button" data-project-modal="${p.id}" data-modal-tab="demo">
                  ▶ Live Demo
                </button>
                <button class="btn-card-sm btn-card-accent" type="button" data-project-modal="${p.id}" data-modal-tab="details">
                  Details
                </button>
                ${
                  p.github
                    ? `<a class="btn-card-sm btn-card-outline" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
                    : `<span class="btn-card-sm btn-card-outline" style="opacity:0.6; cursor:default;">Hardware Build</span>`
                }
              </div>
            </article>
          `
            )
            .join("")}
        </div>

        <div class="screen-pager">
          <button class="btn-soft-dark" type="button" data-nav="about">‹ Prev: About &amp; Skills</button>
          <button class="btn-primary-accent" type="button" data-nav="internships">Next: Internships ›</button>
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
          <button class="back-btn" type="button" data-nav="home">← Back to Home</button>
          <button class="nav-pill-btn" type="button" data-nav="contact">Contact Juhi ›</button>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-accent">CHANNEL 03 · INDUSTRY EXPERIENCE</p>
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
          <button class="btn-soft-dark" type="button" data-nav="projects">‹ Prev: Projects</button>
          <button class="btn-primary-accent" type="button" data-nav="achievements">Next: Achievements &amp; Certs ›</button>
        </div>
      </div>
    `;
  }

  // ==================== SCREEN 4: ACHIEVEMENTS & CERTIFICATIONS ====================
  function renderAchievementsScreen() {
    const sec = document.getElementById("view-achievements");
    sec.innerHTML = `
      <div class="screen-wrap">
        <div class="screen-topbar">
          <button class="back-btn" type="button" data-nav="home">← Back to Home</button>
          <button class="nav-pill-btn" type="button" data-nav="contact">Connect with Juhi ›</button>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-accent">CHANNEL 04 · AWARDS, RESEARCH &amp; CERTIFICATIONS</p>
          <h1>ACHIEVEMENTS &amp; CERTIFICATIONS</h1>
          <p>Research Excellence Award, Best Paper Presentation at iCREATE 2025, IEEE Xplore publication, and verified Infosys Springboard certifications.</p>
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

        <div class="screen-pager">
          <button class="btn-soft-dark" type="button" data-nav="internships">‹ Prev: Internships</button>
          <button class="btn-primary-accent" type="button" data-nav="contact">Open Contact Page ›</button>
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
          <button class="back-btn" type="button" data-nav="home">← Back to Home</button>
          <a class="nav-resume-btn" href="${DATA.profile.resumeUrl}" download="Juhi_Kothari_Resume.pdf">⬇ Download Resume PDF</a>
        </div>

        <div class="screen-banner">
          <p class="eyebrow-accent">DIRECT CONNECTION</p>
          <h1>CONTACT JUHI KOTHARI</h1>
          <p>Reach out for AI/ML Engineering, Data Engineering, Full-Stack Software Development roles, or research collaborations.</p>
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
                <a class="btn-card-sm btn-card-accent" href="mailto:${DATA.profile.email}">Email ↗</a>
              </div>
            </div>

            <div class="contact-item-card">
              <div>
                <div class="contact-label">Phone</div>
                <div class="contact-value">${DATA.profile.phone}</div>
              </div>
              <div class="contact-card-actions">
                <button class="btn-card-sm btn-card-outline" type="button" data-copy="${DATA.profile.phone}" data-label="Phone">Copy</button>
                <a class="btn-card-sm btn-card-accent" href="tel:+916363669794">Call ↗</a>
              </div>
            </div>

            <div class="contact-item-card">
              <div>
                <div class="contact-label">GitHub</div>
                <div class="contact-value">${DATA.profile.githubHandle}</div>
              </div>
              <div class="contact-card-actions">
                <a class="btn-card-sm btn-card-accent" href="${DATA.profile.github}" target="_blank" rel="noopener noreferrer">Open GitHub ↗</a>
              </div>
            </div>

            <div class="contact-item-card">
              <div>
                <div class="contact-label">LinkedIn</div>
                <div class="contact-value">${DATA.profile.linkedinHandle}</div>
              </div>
              <div class="contact-card-actions">
                <a class="btn-card-sm btn-card-accent" href="${DATA.profile.linkedin}" target="_blank" rel="noopener noreferrer">Open LinkedIn ↗</a>
              </div>
            </div>
          </div>

          <form id="contact-form" class="contact-form-card">
            <h3>Send a Quick Message</h3>
            <p>Composes an email directly to ${DATA.profile.email} with your details.</p>
            <div class="form-field">
              <label for="sender-name">Your Name</label>
              <input id="sender-name" type="text" required placeholder="Your Name" />
            </div>
            <div class="form-field">
              <label for="sender-subject">Subject</label>
              <input id="sender-subject" type="text" required placeholder="AI/ML or SDE Opportunity" />
            </div>
            <div class="form-field">
              <label for="sender-message">Message</label>
              <textarea id="sender-message" rows="4" required placeholder="Hi Juhi, I reviewed your portfolio..."></textarea>
            </div>
            <button class="btn-primary-accent" type="submit" style="width:100%; justify-content:center;">
              ✉ Send via Email Client
            </button>
          </form>
        </div>

        <div class="screen-pager">
          <button class="btn-soft-dark" type="button" data-nav="achievements">‹ Prev: Achievements &amp; Certs</button>
          <button class="btn-primary-accent" type="button" data-nav="home">Back to Home ›</button>
        </div>
      </div>
    `;
  }

  // ==================== INTERACTIVE PROJECT DEMOS ====================
  function renderProjectDemoHtml(projectId) {
    if (projectId === "yolov8-misconduct") {
      return `
        <div class="demo-box" id="demo-yolo">
          <p class="eyebrow-accent">INTERACTIVE WORKPLACE MONITOR SIMULATION</p>
          <p style="font-size:0.86rem; color:#cbd5e1; margin-bottom:0.85rem;">
            Select a camera feed scenario to simulate <code>combined_live_detection.py</code> (YOLOv8 + MediaPipe Face Mesh):
          </p>
          <div class="demo-controls">
            <button class="demo-btn active" type="button" data-yolo-scene="normal">Focused Desk</button>
            <button class="demo-btn" type="button" data-yolo-scene="phone">Mobile Phone Usage</button>
            <button class="demo-btn" type="button" data-yolo-scene="drowsy">Drowsiness / Eye Closure</button>
            <button class="demo-btn" type="button" data-yolo-scene="crowd">Unauthorized Crowding</button>
          </div>
          <div class="demo-viewport" id="yolo-viewport"></div>
        </div>
      `;
    }

    if (projectId === "auratunes") {
      return `
        <div class="demo-box" id="demo-auratunes">
          <p class="eyebrow-accent">INTERACTIVE EMOTION-TO-PLAYLIST SIMULATOR</p>
          <p style="font-size:0.86rem; color:#cbd5e1; margin-bottom:0.85rem;">
            Simulate DeepFace emotion recognition + GoEmotions / DEAM playlist mapping:
          </p>
          <div class="demo-controls">
            <button class="demo-btn active" type="button" data-mood="happy">😊 Happy</button>
            <button class="demo-btn" type="button" data-mood="calm">😌 Neutral / Focus</button>
            <button class="demo-btn" type="button" data-mood="sad">🌧️ Sad</button>
            <button class="demo-btn" type="button" data-mood="angry">⚡ Energetic / Angry</button>
            <button class="demo-btn" type="button" data-mood="surprise">✨ Surprise</button>
          </div>
          <div class="demo-viewport" id="aura-viewport"></div>
        </div>
      `;
    }

    if (projectId === "retail-multiagent") {
      return `
        <div class="demo-box" id="demo-retail">
          <p class="eyebrow-accent">INTERACTIVE MULTI-AGENT INVENTORY &amp; PRICING SIMULATOR</p>
          <p style="font-size:0.86rem; color:#cbd5e1; margin-bottom:0.85rem;">
            Adjust store stock and competitor price to preview Inventory Agent &amp; Linear Regression Pricing Agent decisions:
          </p>
          <div class="demo-slider-group">
            <div>
              <div class="demo-slider-label"><span>Store Current Stock (Units)</span><strong id="retail-stock-val">28 units</strong></div>
              <input id="retail-stock-slider" type="range" min="5" max="150" value="28" />
            </div>
            <div>
              <div class="demo-slider-label"><span>Competitor Price (₹)</span><strong id="retail-price-val">₹520</strong></div>
              <input id="retail-price-slider" type="range" min="300" max="900" step="10" value="520" />
            </div>
          </div>
          <div class="demo-viewport" id="retail-viewport"></div>
        </div>
      `;
    }

    if (projectId === "image-classification") {
      return `
        <div class="demo-box" id="demo-classifier">
          <p class="eyebrow-accent">DUAL-MODEL IMAGE CLASSIFIER PREVIEW (MOBILENETV2 &amp; CIFAR-10)</p>
          <p style="font-size:0.86rem; color:#cbd5e1; margin-bottom:0.85rem;">
            Switch models and pick a sample input to inspect top predictions &amp; confidence scores:
          </p>
          <div class="demo-controls">
            <button class="demo-btn active" type="button" data-clf-model="mobilenet">MobileNetV2 (ImageNet)</button>
            <button class="demo-btn" type="button" data-clf-model="cifar">Custom CIFAR-10 CNN</button>
          </div>
          <div class="demo-controls">
            <button class="demo-btn active" type="button" data-clf-sample="airplane">✈️ Jet Airplane</button>
            <button class="demo-btn" type="button" data-clf-sample="dog">🐕 Golden Retriever</button>
            <button class="demo-btn" type="button" data-clf-sample="car">🚗 Sports Coupe</button>
            <button class="demo-btn" type="button" data-clf-sample="ship">🚢 Cargo Ship</button>
          </div>
          <div class="demo-viewport" id="clf-viewport"></div>
        </div>
      `;
    }

    return `
      <div class="demo-box" id="demo-iot">
        <p class="eyebrow-accent">LIVE ARDUINO + DHT11 + MQ3 TELEMETRY SIMULATOR</p>
        <p style="font-size:0.86rem; color:#cbd5e1; margin-bottom:0.85rem;">
          Adjust environmental sensor inputs to preview real-time alert thresholds:
        </p>
        <div class="demo-slider-group">
          <div>
            <div class="demo-slider-label"><span>DHT11 Temperature (°C)</span><strong id="iot-temp-val">27 °C</strong></div>
            <input id="iot-temp-slider" type="range" min="15" max="55" value="27" />
          </div>
          <div>
            <div class="demo-slider-label"><span>MQ3 Alcohol Gas Level (PPM)</span><strong id="iot-gas-val">110 PPM</strong></div>
            <input id="iot-gas-slider" type="range" min="50" max="600" step="10" value="110" />
          </div>
        </div>
        <div class="demo-viewport" id="iot-viewport"></div>
      </div>
    `;
  }

  function updateYoloScene(scene) {
    const vp = document.getElementById("yolo-viewport");
    if (!vp) return;
    const scenes = {
      normal: {
        status: "COMPLIANT",
        cls: "demo-badge-ok",
        event: "No misconduct detected",
        ear: "0.31 (Eyes Open)",
        gender: "Female · 96.4%",
        action: "Logged normal focus state"
      },
      phone: {
        status: "ALERT · PHONE DETECTED",
        cls: "demo-badge-alert",
        event: "YOLOv8 Class: cell phone (0.91)",
        ear: "0.28 (Gaze Down)",
        gender: "Male · 94.8%",
        action: "Appended timestamp to misconduct_log.csv"
      },
      drowsy: {
        status: "WARNING · DROWSINESS",
        cls: "demo-badge-warn",
        event: "Eye Aspect Ratio < 0.21 for 18 frames",
        ear: "0.17 (Eyes Closed)",
        gender: "Female · 95.2%",
        action: "Triggered Streamlit fatigue alert"
      },
      crowd: {
        status: "ALERT · CROWDING",
        cls: "demo-badge-alert",
        event: "4 persons detected in restricted zone",
        ear: "Multi-face Mesh Active",
        gender: "Mixed Group",
        action: "Zone occupancy threshold exceeded"
      }
    };
    const s = scenes[scene] || scenes.normal;
    vp.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.5rem;">
        <span class="${s.cls}">${s.status}</span>
        <span style="font-family:var(--font-mono); font-size:0.75rem; color:#94a3b8;">FPS: 29.4 · YOLOv8n + MediaPipe</span>
      </div>
      <div class="demo-metrics-row">
        <div class="demo-stat"><span>Detection</span><strong>${s.event}</strong></div>
        <div class="demo-stat"><span>Face Mesh</span><strong>${s.ear}</strong></div>
        <div class="demo-stat"><span>Gender Classifier</span><strong>${s.gender}</strong></div>
        <div class="demo-stat"><span>Pipeline Output</span><strong>${s.action}</strong></div>
      </div>
    `;
  }

  function updateAuraMood(mood) {
    const vp = document.getElementById("aura-viewport");
    if (!vp) return;
    const moods = {
      happy: {
        conf: 94,
        valence: "0.86 High Valence / High Energy",
        playlist: "Upbeat Pop & Feel-Good Indie",
        tracks: ["Levitating — Dua Lipa", "Sunroof — Nicky Youre", "Ilahi — Arijit Singh"]
      },
      calm: {
        conf: 89,
        valence: "0.55 Balanced Valence / Steady Focus",
        playlist: "Lo-Fi Deep Focus & Acoustic",
        tracks: ["Weightless — Marconi Union", "Snowfall — Øneheart", "Kun Faya Kun (Instrumental)"]
      },
      sad: {
        conf: 91,
        valence: "0.24 Low Valence / Reflective",
        playlist: "Soulful Acoustics & Comfort Mix",
        tracks: ["Fix You — Coldplay", "Channa Mereya — Arijit Singh", "Someone Like You — Adele"]
      },
      angry: {
        conf: 87,
        valence: "0.32 High Arousal / Cathartic",
        playlist: "High-Tempo Rock & Workout Reset",
        tracks: ["Believer — Imagine Dragons", "Numb — Linkin Park", "Zinda — Siddharth Mahadevan"]
      },
      surprise: {
        conf: 85,
        valence: "0.78 High Arousal / Discovery",
        playlist: "Fresh Electronic & Global Hits",
        tracks: ["Midnight City — M83", "Starboy — The Weeknd", "Blinding Lights — The Weeknd"]
      }
    };
    const m = moods[mood] || moods.happy;
    vp.innerHTML = `
      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:0.5rem;">
        <strong>Detected Mood: ${mood.toUpperCase()} (${m.conf}% DeepFace Confidence)</strong>
        <span style="font-family:var(--font-mono); font-size:0.75rem; color:#fcd34d;">${m.valence}</span>
      </div>
      <div class="demo-bar-track"><div class="demo-bar-fill" style="width:${m.conf}%;"></div></div>
      <p style="margin-top:0.85rem; font-size:0.85rem; color:#cbd5e1;">Recommended Spotify Playlist: <strong>${m.playlist}</strong></p>
      <div class="demo-metrics-row">
        ${m.tracks.map((t, idx) => `<div class="demo-stat"><span>Track 0${idx + 1}</span><strong>${t}</strong></div>`).join("")}
      </div>
    `;
  }

  function updateRetailSim() {
    const stockEl = document.getElementById("retail-stock-slider");
    const priceEl = document.getElementById("retail-price-slider");
    const vp = document.getElementById("retail-viewport");
    if (!stockEl || !priceEl || !vp) return;

    const stock = Number(stockEl.value);
    const compPrice = Number(priceEl.value);
    document.getElementById("retail-stock-val").textContent = `${stock} units`;
    document.getElementById("retail-price-val").textContent = `₹${compPrice}`;

    let status = "BALANCED STOCK";
    let transfer = "No transfer required";
    let cls = "demo-badge-ok";
    if (stock < 35) {
      status = "LOW STOCK ALERT";
      transfer = `Transfer +${50 - stock} units from Surplus Store B`;
      cls = "demo-badge-alert";
    } else if (stock > 110) {
      status = "OVERSTOCK";
      transfer = `Redistribute ${stock - 90} units to High-Demand Store C`;
      cls = "demo-badge-warn";
    }

    const optimalPrice = Math.round(compPrice * (stock < 35 ? 1.06 : stock > 110 ? 0.91 : 0.97));
    const delta = (((optimalPrice - compPrice) / compPrice) * 100).toFixed(1);

    vp.innerHTML = `
      <span class="${cls}">${status}</span>
      <div class="demo-metrics-row">
        <div class="demo-stat"><span>Inventory Agent</span><strong>${transfer}</strong></div>
        <div class="demo-stat"><span>Pricing Agent (LR)</span><strong>₹${optimalPrice} (${delta >= 0 ? "+" : ""}${delta}% vs comp.)</strong></div>
        <div class="demo-stat"><span>7-Day Demand Forecast</span><strong>${Math.round(42 + (600 - compPrice) * 0.06)} units</strong></div>
      </div>
    `;
  }

  let currentClfModel = "mobilenet";
  let currentClfSample = "airplane";

  function updateClassifierSim() {
    const vp = document.getElementById("clf-viewport");
    if (!vp) return;
    const preds = {
      mobilenet: {
        airplane: [
          ["airliner", 93.4],
          ["wing", 4.1],
          ["warplane", 1.8]
        ],
        dog: [
          ["golden_retriever", 96.1],
          ["Labrador_retriever", 2.9],
          ["cocker_spaniel", 0.6]
        ],
        car: [
          ["sports_car", 91.7],
          ["convertible", 5.8],
          ["racer", 1.9]
        ],
        ship: [
          ["container_ship", 94.2],
          ["liner", 3.6],
          ["aircraft_carrier", 1.1]
        ]
      },
      cifar: {
        airplane: [
          ["airplane", 95.8],
          ["bird", 2.4],
          ["ship", 1.1]
        ],
        dog: [
          ["dog", 92.6],
          ["cat", 4.9],
          ["deer", 1.4]
        ],
        car: [
          ["automobile", 96.4],
          ["truck", 2.7],
          ["airplane", 0.4]
        ],
        ship: [
          ["ship", 94.9],
          ["airplane", 3.1],
          ["truck", 1.2]
        ]
      }
    };
    const rows = preds[currentClfModel][currentClfSample];
    vp.innerHTML = `
      <p style="font-size:0.84rem; color:#cbd5e1; margin-bottom:0.65rem;">
        Active Architecture: <strong>${currentClfModel === "mobilenet" ? "MobileNetV2 (ImageNet 1000-Class)" : "Custom CIFAR-10 CNN (10-Class)"}</strong>
      </p>
      ${rows
        .map(
          ([label, pct]) => `
        <div style="margin-bottom:0.55rem;">
          <div style="display:flex; justify-content:space-between; font-size:0.82rem;">
            <code>${label}</code><strong>${pct}%</strong>
          </div>
          <div class="demo-bar-track"><div class="demo-bar-fill" style="width:${pct}%;"></div></div>
        </div>
      `
        )
        .join("")}
    `;
  }

  function updateIotSim() {
    const tempEl = document.getElementById("iot-temp-slider");
    const gasEl = document.getElementById("iot-gas-slider");
    const vp = document.getElementById("iot-viewport");
    if (!tempEl || !gasEl || !vp) return;

    const temp = Number(tempEl.value);
    const gas = Number(gasEl.value);
    document.getElementById("iot-temp-val").textContent = `${temp} °C`;
    document.getElementById("iot-gas-val").textContent = `${gas} PPM`;

    const isAlert = gas >= 350 || temp >= 44;
    const isWarn = !isAlert && (gas >= 220 || temp >= 36);
    const status = isAlert ? "ALERT · THRESHOLD EXCEEDED" : isWarn ? "WARNING · ELEVATED READING" : "SAFE · NORMAL AMBIENT";
    const cls = isAlert ? "demo-badge-alert" : isWarn ? "demo-badge-warn" : "demo-badge-ok";
    const humidity = Math.max(25, Math.min(88, Math.round(74 - (temp - 20) * 1.1)));

    vp.innerHTML = `
      <span class="${cls}">${status}</span>
      <div class="demo-metrics-row">
        <div class="demo-stat"><span>Temperature</span><strong>${temp} °C</strong></div>
        <div class="demo-stat"><span>Humidity (DHT11)</span><strong>${humidity}% RH</strong></div>
        <div class="demo-stat"><span>Gas Level (MQ3)</span><strong>${gas} PPM</strong></div>
      </div>
    `;
  }

  // ==================== PROJECT MODAL (DETAILS + LIVE DEMO) ====================
  function openProjectModal(projectId, initialTab = "details") {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    modalBody.innerHTML = `
      <p class="eyebrow-accent">${project.tag}</p>
      <h2 id="modal-title" style="font-size:1.55rem; margin-bottom:0.25rem;">${project.title}</h2>
      <p style="color:#cbd5e1; font-weight:600; margin-bottom:0.4rem;">${project.subtitle}</p>

      <div class="modal-tabs">
        <button class="modal-tab-btn ${initialTab === "demo" ? "active" : ""}" type="button" data-switch-tab="demo">▶ Live Demo</button>
        <button class="modal-tab-btn ${initialTab === "details" ? "active" : ""}" type="button" data-switch-tab="details">Architecture &amp; Details</button>
      </div>

      <div id="tab-panel-demo" class="${initialTab === "demo" ? "" : "hidden"}">
        ${renderProjectDemoHtml(project.id)}
      </div>

      <div id="tab-panel-details" class="${initialTab === "details" ? "" : "hidden"}">
        <p style="color:#94a3b8; margin-bottom:1rem;">${project.shortDesc}</p>
        <ul class="intern-bullets">
          ${project.bullets.map((b) => `<li>${b}</li>`).join("")}
        </ul>
      </div>

      <div class="stack-row">
        ${project.stack.map((t) => `<span class="stack-tag">${t}</span>`).join("")}
      </div>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
        ${
          project.github
            ? `<a class="btn-primary-accent" href="${project.github}" target="_blank" rel="noopener noreferrer">View Code on GitHub ↗</a>`
            : ""
        }
        <button class="btn-soft-dark" type="button" id="modal-done-btn">Close</button>
      </div>
    `;

    // Initialize interactive demo state
    updateYoloScene("normal");
    updateAuraMood("happy");
    updateRetailSim();
    updateClassifierSim();
    updateIotSim();

    detailModal.classList.remove("hidden");
  }

  function closeProjectModal() {
    detailModal.classList.add("hidden");
  }

  // ==================== EVENTS ====================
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
      openProjectModal(modalTrigger.dataset.projectModal, modalTrigger.dataset.modalTab || "details");
      return;
    }

    const tabBtn = e.target.closest("[data-switch-tab]");
    if (tabBtn) {
      const target = tabBtn.dataset.switchTab;
      document.querySelectorAll("[data-switch-tab]").forEach((b) => b.classList.toggle("active", b.dataset.switchTab === target));
      document.getElementById("tab-panel-demo").classList.toggle("hidden", target !== "demo");
      document.getElementById("tab-panel-details").classList.toggle("hidden", target !== "details");
      return;
    }

    const yoloBtn = e.target.closest("[data-yolo-scene]");
    if (yoloBtn) {
      document.querySelectorAll("[data-yolo-scene]").forEach((b) => b.classList.toggle("active", b === yoloBtn));
      updateYoloScene(yoloBtn.dataset.yoloScene);
      return;
    }

    const moodBtn = e.target.closest("[data-mood]");
    if (moodBtn) {
      document.querySelectorAll("[data-mood]").forEach((b) => b.classList.toggle("active", b === moodBtn));
      updateAuraMood(moodBtn.dataset.mood);
      return;
    }

    const clfModelBtn = e.target.closest("[data-clf-model]");
    if (clfModelBtn) {
      currentClfModel = clfModelBtn.dataset.clfModel;
      document.querySelectorAll("[data-clf-model]").forEach((b) => b.classList.toggle("active", b === clfModelBtn));
      updateClassifierSim();
      return;
    }

    const clfSampleBtn = e.target.closest("[data-clf-sample]");
    if (clfSampleBtn) {
      currentClfSample = clfSampleBtn.dataset.clfSample;
      document.querySelectorAll("[data-clf-sample]").forEach((b) => b.classList.toggle("active", b === clfSampleBtn));
      updateClassifierSim();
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

  document.addEventListener("input", (e) => {
    if (e.target.id === "retail-stock-slider" || e.target.id === "retail-price-slider") {
      updateRetailSim();
    }
    if (e.target.id === "iot-temp-slider" || e.target.id === "iot-gas-slider") {
      updateIotSim();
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

  skipIntroBtn.addEventListener("click", finishIntro);
  replayIntroBtn.addEventListener("click", () => runIntroAnimation(true));
  modalCloseBtn.addEventListener("click", closeProjectModal);
  mobileMenuBtn.addEventListener("click", () => mobileNav.classList.toggle("hidden"));

  // ==================== BOOT ====================
  renderHomeChannels();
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
    showView(h || "home", true, false);
  });

  initIntro();
})();
