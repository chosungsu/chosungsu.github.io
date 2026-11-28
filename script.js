// =====================================================================
//  렌더링 로직 — 보통은 고칠 필요 없습니다. 내용은 data.js 에서 수정하세요.
// =====================================================================
(function () {
  const UI = {
    ko: {
      skip: "본문으로 건너뛰기",
      nav: { about: "소개", research: "연구", cv: "이력" },
      langBtn: "EN",
      research: "연구 목록 ↗",
      recent: "최근 소식",
      older: "이전 소식",
      selected: "주요 논문",
      viewAll: "전체 보기 ↗",
      pubs: "논문 및 특허",
      projects: "프로젝트",
      types: { journal: "저널", conference: "학회", preprint: "프리프린트", patent: "특허" },
      all: "전체",
      closing: (cv, file, mail) =>
        `더 자세한 이력은 [이력 페이지](${cv})${file ? `나 [PDF](${file})` : ""}에서 볼 수 있습니다. 연락은 [${mail}](mailto:${mail})로 주세요.`,
      cvDownload: "PDF 내려받기 ↗",
      theme: "테마 전환",
      roles: { first: "제1저자", corresponding: "교신저자", equal: "공동 제1저자" },
      paper: "Paper",
      code: "Code",
      count: (n) => `${n}편`,
    },
    en: {
      skip: "Skip to content",
      nav: { about: "About", research: "Research", cv: "CV" },
      langBtn: "KO",
      research: "Research ↗",
      recent: "Recent news",
      older: "Older news",
      selected: "Selected publications",
      viewAll: "View all ↗",
      pubs: "Publications & Patents",
      projects: "Projects",
      types: { journal: "Journal", conference: "Conference", preprint: "Preprint", patent: "Patent" },
      all: "All",
      closing: (cv, file, mail) =>
        `See the [CV page](${cv})${file ? ` or [PDF](${file})` : ""} for more. Reach me at [${mail}](mailto:${mail}).`,
      cvDownload: "Download PDF ↗",
      theme: "Toggle theme",
      roles: { first: "First author", corresponding: "Corresponding", equal: "Equal contribution" },
      paper: "Paper",
      code: "Code",
      count: (n) => String(n),
    },
  };

  // ---------- helpers ----------
  const lang = localStorage.getItem("lang") === "en" ? "en" : "ko";
  const ui = UI[lang];
  const t = (v) => (v == null ? "" : typeof v === "string" ? v : v[lang] ?? v.ko ?? "");

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const safeUrl = (u) => (/^\s*(javascript|data|vbscript):/i.test(u) ? "#" : u);
  const isExternal = (u) => /^https?:/i.test(u);
  const aAttrs = (u) => `href="${esc(safeUrl(u))}"${isExternal(u) ? ' target="_blank" rel="noopener"' : ""}`;

  // 아주 작은 마크다운: [text](url), **bold**, 줄바꿈
  const md = (s) =>
    esc(t(s))
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) => `<a ${aAttrs(url.replace(/&amp;/g, "&"))}>${txt}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");

  const authors = (s) => {
    const e = esc(s);
    return SITE.me ? e.split(esc(SITE.me)).join(`<strong>${esc(SITE.me)}</strong>`) : e;
  };

  const page = document.body.dataset.page || "about";

  // ---------- 공통: 헤더 / 푸터 ----------
  function header() {
    const items = [
      ["about", "index.html"],
      ["research", "research.html"],
      ["cv", "cv.html"],
    ]
      .map(([k, href]) => `<a href="${href}"${k === page ? ' aria-current="page"' : ""}>${ui.nav[k]}</a>`)
      .join("");
    return `
      <a class="skip" href="#content">${ui.skip}</a>
      <div class="wrap nav">
        <a class="brand" href="index.html">${esc(SITE.brand)}</a>
        <nav>${items}
          <button type="button" id="lang-toggle">${ui.langBtn}</button>
          <button type="button" id="theme-toggle" aria-label="${ui.theme}"></button>
        </nav>
      </div>`;
  }

  function footer() {
    const year = new Date().getFullYear();
    return `
      <div class="wrap foot">
        <span>© ${year} ${esc(t(SITE.name))}</span>
        <span class="foot-links">
          <a href="mailto:${esc(SITE.email)}">Email</a>
          <a ${aAttrs(SITE.github)}>GitHub</a>
        </span>
      </div>`;
  }

  // ---------- 조각들 ----------
  const linkRow = () =>
    `<p class="link-row">${SITE.links.map((l) => `<a ${aAttrs(l.url)}>${esc(l.label)}</a>`).join("")}</p>`;

  const newsList = (items) =>
    `<ul class="news">${items
      .map((n) => `<li><time>${esc(n.date)}</time><span>${md(n.text)}</span></li>`)
      .join("")}</ul>`;

  const yearRange = (items) => {
    const ys = items.map((n) => n.date.slice(0, 4));
    const hi = ys[0], lo = ys[ys.length - 1];
    return hi === lo ? hi : `${lo} — ${hi}`;
  };

  const TYPE_MARK = { journal: "J", conference: "C", preprint: "P", patent: "Pt" };

  const pubItem = (p, dot = false) => {
    const badges = [
      ...(p.role || []).map((r) => `<span class="badge role">${esc(ui.roles[r] || r)}</span>`),
      p.rank ? `<span class="badge rank">${esc(p.rank)}</span>` : "",
    ].join("");
    const btns = [
      p.url ? `<a class="btn" ${aAttrs(p.url)}>${ui.paper}</a>` : "",
      p.code ? `<a class="btn" ${aAttrs(p.code)}>${ui.code}</a>` : "",
    ].join("");
    return `
    <li class="pub" data-type="${esc(p.type || "")}">
      ${dot ? `<span class="tl-dot t-${esc(p.type || "")}">${TYPE_MARK[p.type] || "·"}</span>` : ""}
      <div class="pub-body">
      <p class="meta">${esc(p.venue)} · ${esc(p.date)}${p.type ? ` <span class="badge">${esc(ui.types[p.type] || p.type)}</span>` : ""}</p>
      <h3>${p.url ? `<a ${aAttrs(p.url)}>${esc(p.title)}</a>` : esc(p.title)}</h3>
      <p class="authors">${authors(p.authors)}</p>
      ${badges || btns ? `<p class="pub-foot">${badges}${btns}</p>` : ""}
      </div>
    </li>`;
  };

  // 연도별 타임라인
  const pubTimeline = (pubs) => {
    const years = [...new Set(pubs.map((p) => p.date.slice(0, 4)))].sort().reverse();
    return `<div class="timeline">${years
      .map((y) => `
        <div class="tl-year">
          <div class="tl-label">${esc(y)}</div>
          <ul class="tl-items">${pubs
            .filter((p) => p.date.startsWith(y))
            .map((p) => pubItem(p, true))
            .join("")}</ul>
        </div>`)
      .join("")}</div>`;
  };

  // 종류별 편수 막대
  const pubStats = (pubs) => {
    const counts = {};
    pubs.forEach((p) => (counts[p.type] = (counts[p.type] || 0) + 1));
    const total = pubs.length;
    return `
      <div class="stats">
        <div class="stats-bar">${Object.entries(counts)
          .map(([ty, n]) => `<span class="t-${esc(ty)}" style="flex:${n}" title="${esc(ui.types[ty] || ty)} ${n}"></span>`)
          .join("")}</div>
        <p class="stats-legend">${Object.entries(counts)
          .map(([ty, n]) => `<span><i class="t-${esc(ty)}"></i>${esc(ui.types[ty] || ty)} <b>${ui.count(n)}</b></span>`)
          .join("")}<span class="total">Total <b>${total}</b></span></p>
      </div>`;
  };

  const notesGrid = () =>
    SITE.notes?.items?.length
      ? `<section>
          ${sectionHead(t(SITE.notes.title))}
          <div class="notes">${SITE.notes.items
            .map((n) => {
              const inner = `<h3>${esc(t(n.title))}</h3><p>${esc(t(n.desc))}</p>`;
              return n.url ? `<a class="note" ${aAttrs(n.url)}>${inner}</a>` : `<div class="note">${inner}</div>`;
            })
            .join("")}</div>
        </section>`
      : "";

  const sectionHead = (title, link) =>
    `<div class="sec-head"><h2>${esc(title)}</h2>${link ? `<a class="more" href="${link[1]}">${esc(link[0])}</a>` : ""}</div>`;

  // ---------- 페이지: 소개 ----------
  function aboutPage() {
    const recentN = SITE.recentNewsCount ?? 5;
    const recent = SITE.news.slice(0, recentN);
    const older = SITE.news.slice(recentN);
    const selected = SITE.publications.filter((p) => p.selected);

    return `
      <section class="hero">
        <div class="hero-text">
          <div class="id">
            <img class="photo" src="${esc(SITE.photo)}" alt="${esc(t(SITE.name))}" width="96" height="96">
            <div>
              <p class="eyebrow">${esc(t(SITE.eyebrow))}</p>
              <h1>${esc(t(SITE.name))}${SITE.nameSub && lang === "ko" ? `<small>${esc(SITE.nameSub)}</small>` : ""}</h1>
              <p class="affil">${esc(t(SITE.affiliation))}</p>
            </div>
          </div>
          <p class="tagline">${md(SITE.tagline)}</p>
          <p>${md(SITE.bio)}</p>
          ${linkRow()}
        </div>
        ${SITE.menu?.length ? `
        <nav class="menu" aria-label="Sections">${SITE.menu
          .map((m) => `<a ${aAttrs(m.url)}><span><b>${esc(t(m.label))}</b><small>${esc(t(m.desc))}</small></span><i>→</i></a>`)
          .join("")}</nav>` : ""}
      </section>

      ${notesGrid()}

      <section>
        ${sectionHead(t(SITE.focus.title), [ui.research, "research.html"])}
        <div class="focus">
          ${SITE.focus.items.map((f) => `<div><h3>${esc(t(f.title))}</h3><p>${md(f.text)}</p></div>`).join("")}
        </div>
        <p class="keywords">${SITE.focus.keywords.map(esc).join(" <span>/</span> ")}</p>
      </section>

      <section>
        ${sectionHead(ui.recent)}
        ${recent.length ? `<p class="range">${yearRange(recent)}</p>${newsList(recent)}` : ""}
        ${older.length ? `<details><summary>${ui.older} <span class="range">${yearRange(older)}</span></summary>${newsList(older)}</details>` : ""}
      </section>

      ${selected.length ? `
      <section>
        ${sectionHead(ui.selected, [ui.viewAll, "research.html#publications"])}
        <ul class="pubs">${selected.map((p) => pubItem(p)).join("")}</ul>
      </section>` : ""}

      <section class="closing">
        <p>${md(ui.closing("cv.html", SITE.cvFile, SITE.email))}</p>
      </section>`;
  }

  // ---------- 페이지: 연구 ----------
  function researchPage() {
    const types = [...new Set(SITE.publications.map((p) => p.type).filter(Boolean))];
    const filters = types.length > 1
      ? `<div class="filters" role="group">
          <button type="button" data-filter="" aria-pressed="true">${ui.all}</button>
          ${types.map((ty) => `<button type="button" data-filter="${esc(ty)}" aria-pressed="false">${esc(ui.types[ty] || ty)}</button>`).join("")}
        </div>`
      : "";

    return `
      <section class="page-title">
        <p class="eyebrow">${esc(t(SITE.eyebrow))}</p>
        <h1>${ui.nav.research}</h1>
      </section>

      <section>
        ${sectionHead(t(SITE.focus.title))}
        <div class="focus">
          ${SITE.focus.items.map((f) => `<div><h3>${esc(t(f.title))}</h3><p>${md(f.text)}</p></div>`).join("")}
        </div>
      </section>

      <section id="publications">
        ${sectionHead(ui.pubs)}
        ${pubStats(SITE.publications)}
        ${filters}
        ${pubTimeline(SITE.publications)}
      </section>

      ${SITE.projects?.length ? `
      <section id="projects">
        ${sectionHead(ui.projects)}
        <ul class="projects">
          ${SITE.projects.map((p) => `
            <li>
              <p class="meta">${esc(p.period || "")}</p>
              <h3>${p.url ? `<a ${aAttrs(p.url)}>${esc(t(p.title))}</a>` : esc(t(p.title))}</h3>
              <p>${md(p.text)}</p>
              ${p.tags?.length ? `<p class="tags">${p.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</p>` : ""}
            </li>`).join("")}
        </ul>
      </section>` : ""}`;
  }

  // ---------- 페이지: 이력 ----------
  function cvPage() {
    return `
      <section class="page-title">
        <p class="eyebrow">${esc(t(SITE.affiliation))}</p>
        <h1>${ui.nav.cv}</h1>
        ${SITE.cvFile ? `<p><a class="more" ${aAttrs(SITE.cvFile)}>${ui.cvDownload}</a></p>` : ""}
      </section>
      ${SITE.cv.map((sec) => `
        <section>
          ${sectionHead(t(sec.title))}
          ${sec.items ? `<ul class="cv">${sec.items.map((it) => `
            <li>
              <time>${esc(it.period || "")}</time>
              <div>
                <h3>${esc(t(it.title))}</h3>
                ${it.org ? `<p class="org">${esc(t(it.org))}</p>` : ""}
                ${it.note ? `<p class="note">${md(it.note)}</p>` : ""}
              </div>
            </li>`).join("")}</ul>` : ""}
          ${sec.tags ? `<p class="tags">${sec.tags.map((x) => `<span>${esc(x)}</span>`).join("")}</p>` : ""}
        </section>`).join("")}`;
  }

  // ---------- 그리기 ----------
  document.documentElement.lang = lang;
  document.getElementById("site-header").innerHTML = header();
  document.getElementById("site-footer").innerHTML = footer();
  const main = document.getElementById("content");
  main.innerHTML = { about: aboutPage, research: researchPage, cv: cvPage }[page]();

  const titles = { about: "", research: ` — ${ui.nav.research}`, cv: ` — ${ui.nav.cv}` };
  document.title = t(SITE.name) + titles[page];

  // 사진이 없으면 숨김
  const img = main.querySelector("img.photo");
  if (img) img.addEventListener("error", () => img.remove());

  // 논문 필터
  main.querySelectorAll(".filters button").forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      main.querySelectorAll(".filters button").forEach((b) => b.setAttribute("aria-pressed", b === btn));
      main.querySelectorAll("#publications .pub").forEach((li) => (li.hidden = f && li.dataset.type !== f));
      // 보이는 논문이 없는 연도는 통째로 숨김
      main.querySelectorAll(".tl-year").forEach((y) => (y.hidden = !y.querySelector(".pub:not([hidden])")));
    })
  );

  // 언어 전환
  document.getElementById("lang-toggle").addEventListener("click", () => {
    localStorage.setItem("lang", lang === "ko" ? "en" : "ko");
    location.reload();
  });

  // 테마 전환 (초기값은 head 의 인라인 스크립트가 이미 적용)
  const themeBtn = document.getElementById("theme-toggle");
  const setIcon = () => (themeBtn.textContent = document.documentElement.dataset.theme === "dark" ? "☀" : "☾");
  setIcon();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setIcon();
  });

  // 해시(#publications 등)로 들어온 경우 렌더 후 위치 맞추기
  if (location.hash) {
    const go = () => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    go();
    document.fonts?.ready.then(go);
  }
})();
