// =====================================================================
//  렌더링 로직 — 보통은 고칠 필요 없습니다. 내용은 data.js 에서 수정하세요.
// =====================================================================
(function () {
  const UI = {
    ko: {
      skip: "본문으로 건너뛰기",
      nav: { about: "소개", projects: "프로젝트" },
      sec: { bio: "BIOGRAPHY", edu: "EDUCATION", awards: "AWARDS", skills: "SKILLS", intro: "ABOUT", projects: "PROJECTS" },
      progress: "In Progress",
      done: "Complete",
      count: (n) => `${n} Project${n > 1 ? "s" : ""}`,
      themeLight: "어두운 테마로 전환",
      themeDark: "밝은 테마로 전환",
    },
    en: {
      skip: "Skip to content",
      nav: { about: "About", projects: "Projects" },
      sec: { bio: "BIOGRAPHY", edu: "EDUCATION", awards: "AWARDS", skills: "SKILLS", intro: "ABOUT", projects: "PROJECTS" },
      progress: "In Progress",
      done: "Complete",
      count: (n) => `${n} Project${n > 1 ? "s" : ""}`,
      themeLight: "Switch to dark theme",
      themeDark: "Switch to light theme",
    },
  };

  // ---------- 아이콘 (인라인 SVG) ----------
  const svg = (d, size = 16) =>
    `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    github: svg('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
    scholar: svg('<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'),
    orcid: svg('<circle cx="12" cy="12" r="9"/><path d="M9 8v8M12 8h1.5a4 4 0 0 1 0 8H12z"/>'),
    link: svg('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
    location: svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
    cap: svg('<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>'),
    tool: svg('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>'),
    spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'),
    trophy: svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>'),
    flask: svg('<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>'),
    // 테마 아이콘: 전구 (켜짐 = 밝은 테마, 꺼짐 = 어두운 테마)
    bulbOn: svg('<path d="M9 18h6M10 21h4"/><path d="M12 5a5 5 0 0 0-3 9c.6.5 1 1.1 1 1.9v.1h4v-.1c0-.8.4-1.4 1-1.9a5 5 0 0 0-3-9z" fill="currentColor" fill-opacity=".25"/><path d="M12 1v1.5M4.2 4.2l1 1M19.8 4.2l-1 1M2 11h1.5M20.5 11H22"/>', 18),
    bulbOff: svg('<path d="M9 18h6M10 21h4"/><path d="M12 5a5 5 0 0 0-3 9c.6.5 1 1.1 1 1.9v.1h4v-.1c0-.8.4-1.4 1-1.9a5 5 0 0 0-3-9z"/>', 18),
  };

  // ---------- helpers ----------
  const lang = document.documentElement.lang === "en" ? "en" : "ko"; // ko/index.html, en/index.html 이 정함
  const ui = UI[lang];
  const t = (v) => (v == null ? "" : typeof v === "string" ? v : v[lang] ?? v.ko ?? "");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const safeUrl = (u) => (/^\s*(javascript|data|vbscript):/i.test(u) ? "#" : u);
  const aAttrs = (u) => `href="${esc(safeUrl(u))}"${/^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : ""}`;
  const md = (s) =>
    esc(t(s))
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) => `<a ${aAttrs(url.replace(/&amp;/g, "&"))}>${txt}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");

  const secHead = (icon, title) => `<h2 class="sec-head">${ICON[icon]}<span>${esc(title)}</span></h2>`;

  // ---------- 상단 바 ----------
  const topbar = () => `
    <button type="button" class="skip" data-scroll="content">${ui.skip}</button>
    <div class="topbar">
      <nav class="anchors">
        <button type="button" data-scroll="about">${ui.nav.about}</button>
        <button type="button" data-scroll="projects">${ui.nav.projects}</button>
      </nav>
      <div class="lang" aria-label="Language">
        <a href="ko/" hreflang="ko"${lang === "ko" ? ' aria-current="page"' : ""}>KOR</a>
        <span aria-hidden="true">|</span>
        <a href="en/" hreflang="en"${lang === "en" ? ' aria-current="page"' : ""}>ENG</a>
      </div>
      <button type="button" id="theme-toggle" class="theme"></button>
    </div>`;

  // ---------- 왼쪽 사이드바 ----------
  const sidebar = () => `
    <div class="profile">
      <img class="profile-img" src="${esc(SITE.photo)}" alt="${esc(t(SITE.name))}" width="150" height="150">
      <h1 class="profile-name">${esc(t(SITE.name))}</h1>
      ${SITE.nameSub ? `<p class="profile-sub">${esc(t(SITE.nameSub))}</p>` : ""}
      <p class="profile-title">${esc(t(SITE.title))}</p>
      <p class="profile-affil">${esc(t(SITE.affiliation))}</p>
    </div>

    <ul class="profile-contact">
      ${SITE.contacts
        .map((c) => {
          const label = esc(t(c.label));
          return `<li>${ICON[c.icon] || ICON.link}${c.url ? `<a ${aAttrs(c.url)}>${label}</a>` : `<span>${label}</span>`}</li>`;
        })
        .join("")}
    </ul>

    <section>
      ${secHead("user", ui.sec.bio)}
      <p class="bio">${md(SITE.biography)}</p>
    </section>

    <section>
      ${secHead("cap", ui.sec.edu)}
      <ul class="edu">
        ${SITE.education
          .map((e) => `
          <li>
            <p class="edu-school">${esc(t(e.school))}</p>
            <p class="edu-degree">${esc(t(e.degree))}</p>
            <p class="edu-period">${esc(e.period)}</p>
          </li>`)
          .join("")}
      </ul>
    </section>

    ${SITE.awards?.length ? `
    <section>
      ${secHead("trophy", ui.sec.awards)}
      <ul class="edu awards">
        ${SITE.awards
          .map((a) => `
          <li>
            <p class="edu-school">${esc(t(a.title))}<span class="award-event"> · ${esc(t(a.event))}</span></p>
            ${a.note ? `<p class="edu-degree">${esc(t(a.note))}</p>` : ""}
            <p class="edu-period">${esc(a.date)}</p>
          </li>`)
          .join("")}
      </ul>
    </section>` : ""}

    <section>
      ${secHead("tool", ui.sec.skills)}
      <p class="chips">${SITE.skills.map((s) => `<span>${esc(s)}</span>`).join("")}</p>
    </section>`;

  // ---------- 오른쪽: 소개 ----------
  const intro = () => `
    <section id="about">
      ${secHead("spark", ui.sec.intro)}
      <p class="headline">${md(SITE.intro.headline)}</p>
      <p class="intro-body">${md(SITE.intro.body)}</p>
      <p class="interests">${SITE.intro.interests.map((s) => `<span>${esc(s)}</span>`).join("")}</p>
    </section>`;

  // ---------- 오른쪽: 프로젝트 (번호 타임라인) ----------
  const projectItem = (p, n) => `
    <li class="tl-item">
      <div class="marker-wrap"><div class="marker">${n}</div><div class="marker-type">${esc(p.kind || "")}</div></div>
      <article class="tl-card">
        <p class="tl-meta">
          ${p.role ? `<span class="role">${esc(t(p.role))}</span>` : ""}
          <span>${[t(p.team), p.period].filter(Boolean).map(esc).join(" · ")}</span>
        </p>
        <h3 class="tl-title">${p.url ? `<a ${aAttrs(p.url)}>${esc(t(p.title))}</a>` : esc(t(p.title))}</h3>
        <p class="tl-text">${md(p.text)}</p>
        ${p.metric ? `<p class="metric">${esc(t(p.metric))}</p>` : ""}
        <p class="tl-foot">
          ${(p.tags || []).map((x) => `<span class="tag">${esc(x)}</span>`).join("")}
          ${p.url ? `<a class="btn" ${aAttrs(p.url)}>${ICON.github}GitHub</a>` : ""}
        </p>
      </article>
    </li>`;

  const projects = () => {
    let n = SITE.projects.length;
    return `
    <section id="projects">
      ${secHead("flask", ui.sec.projects)}
      ${[
        ["progress", ui.progress],
        ["done", ui.done],
      ]
        .map(([key, label]) => {
          const items = SITE.projects.filter((p) => (p.status || "done") === key);
          if (!items.length) return "";
          return `
          <div class="status-block"><span class="status-title">${label}</span><span class="status-badge">${ui.count(items.length)}</span></div>
          <ol class="timeline">${items.map((p) => projectItem(p, n--)).join("")}</ol>`;
        })
        .join("")}
    </section>`;
  };

  const footer = () => `
    <span>© ${new Date().getFullYear()} ${esc(t(SITE.name))}</span>
    <a ${aAttrs(SITE.github)}>GitHub</a>`;

  // ---------- 그리기 ----------
  document.documentElement.lang = lang;
  document.title = `${t(SITE.name)} | ${t(SITE.title)}`;
  document.getElementById("site-header").innerHTML = topbar();
  document.getElementById("sidebar").innerHTML = sidebar();
  document.getElementById("content").innerHTML = intro() + projects();
  document.getElementById("site-footer").innerHTML = footer();

  const img = document.querySelector(".profile-img");
  img.addEventListener("error", () => img.remove());

  // 소개 / 프로젝트: 주소창에 #을 남기지 않고 해당 섹션으로 스크롤
  document.querySelectorAll("[data-scroll]").forEach((b) =>
    b.addEventListener("click", () => {
      const target = document.getElementById(b.dataset.scroll);
      if (!target) return;
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    })
  );

  // 테마 전환 (초기값은 head 의 인라인 스크립트가 이미 적용)
  const themeBtn = document.getElementById("theme-toggle");
  const paint = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    themeBtn.innerHTML = dark ? ICON.bulbOff : ICON.bulbOn;
    const label = dark ? ui.themeDark : ui.themeLight;
    themeBtn.title = label;
    themeBtn.setAttribute("aria-label", label);
  };
  paint();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    paint();
  });
})();
