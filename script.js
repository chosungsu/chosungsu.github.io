// ====================================================
// 여기만 수정하면 프로필 페이지 전체가 바뀝니다.
// ====================================================
const PROFILE = {
  name: "홍길동",
  headline: "Backend Developer · Data Enthusiast",
  bio: "사용자 경험과 안정적인 시스템에 관심이 많은 개발자입니다.",
  avatar: "https://github.com/github.png", // 본인 사진 URL 또는 "images/me.png"
  logo: "Hong's Profile",
  github: "https://github.com/your-username",

  about: [
    { label: "Location", value: "Seoul, Korea" },
    { label: "Education", value: "고려대학교 대학원" },
    { label: "Interests", value: "AI, 웹 개발, 자동화" },
    { label: "Status", value: "새로운 기회를 찾고 있어요" },
  ],

  skills: ["Python", "JavaScript", "React", "Node.js", "SQL", "Docker", "Git"],

  projects: [
    {
      title: "Project A",
      description: "프로젝트에 대한 짧은 설명을 적어주세요.",
      tags: ["Python", "FastAPI"],
      link: "https://github.com/your-username/project-a",
    },
    {
      title: "Project B",
      description: "두 번째 프로젝트 설명입니다.",
      tags: ["React", "Vite"],
      link: "https://github.com/your-username/project-b",
    },
    {
      title: "Project C",
      description: "세 번째 프로젝트 설명입니다.",
      tags: ["Data", "Pandas"],
      link: "https://github.com/your-username/project-c",
    },
  ],

  contact: [
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "Email", url: "mailto:you@example.com" },
    { label: "Blog", url: "https://your-blog.example.com" },
  ],

  footer: `© ${new Date().getFullYear()} Hong Gil-dong. Built with HTML, CSS & JS.`,
};

// ----------------------------------------------------
// 렌더링 (textContent 사용으로 XSS 방지)
// ----------------------------------------------------
const $ = (id) => document.getElementById(id);

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => {
    if (k === "text") node.textContent = v;
    else node.setAttribute(k, v);
  });
  children.forEach((c) => node.appendChild(c));
  return node;
}

function render() {
  document.title = PROFILE.name + " | Profile";
  $("logo").textContent = PROFILE.logo;
  $("avatar").src = PROFILE.avatar;
  $("avatar").alt = PROFILE.name;
  $("name").textContent = PROFILE.name;
  $("headline").textContent = PROFILE.headline;
  $("bio").textContent = PROFILE.bio;
  $("footer-text").textContent = PROFILE.footer;

  $("hero-links").append(
    el("a", { href: PROFILE.github, target: "_blank", rel: "noopener", text: "GitHub 바로가기" })
  );

  PROFILE.about.forEach((item) => {
    $("about").append(
      el("li", {}, [
        el("strong", { text: item.label }),
        document.createTextNode(item.value),
      ])
    );
  });

  PROFILE.skills.forEach((s) => $("skills").append(el("span", { class: "chip", text: s })));

  PROFILE.projects.forEach((p) => {
    const card = el("div", { class: "project" }, [
      el("h3", { text: p.title }),
      el("p", { text: p.description }),
      el("div", { class: "tags" }, p.tags.map((t) => el("span", { class: "tag", text: t }))),
      el("a", { href: p.link, target: "_blank", rel: "noopener", text: "자세히 보기 →" }),
    ]);
    $("projects").append(card);
  });

  PROFILE.contact.forEach((c) =>
    $("contact").append(el("a", { href: c.url, target: "_blank", rel: "noopener", text: c.label }))
  );
}

// ----------------------------------------------------
// 다크/라이트 테마 (선택 값은 localStorage에 저장)
// ----------------------------------------------------
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("theme-toggle").textContent = theme === "dark" ? "☀️" : "🌙";
}

function initTheme() {
  const saved = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  $("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });
}

render();
initTheme();
