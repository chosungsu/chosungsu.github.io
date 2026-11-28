// =====================================================================
//  내 정보 — 이 파일만 고치면 사이트 전체(소개 / 연구 / 이력)가 바뀝니다.
//
//  • 문자열은 "그냥 문자열" 또는 { ko: "...", en: "..." } 둘 다 됩니다.
//    (영어 버전이 없으면 한국어가 그대로 나옵니다.)
//  • 본문 안에서 [링크 텍스트](https://주소) 형식으로 링크를 넣을 수 있고,
//    **굵게** 도 쓸 수 있습니다.
// =====================================================================
const SITE = {
  // ---------- 기본 정보 ----------
  name: { ko: "홍길동", en: "Gildong Hong" },
  nameSub: "Gildong Hong",            // 이름 옆에 작게 붙는 영문 이름 (필요 없으면 "")
  brand: "Gildong Hong.",             // 상단 왼쪽 사이트 제목
  eyebrow: { ko: "연구와 기록", en: "Research & Notes" },
  tagline: {
    ko: "한 줄로 나를 소개하는 문장을 적어 주세요.\n두 번째 줄도 쓸 수 있습니다.",
    en: "A one-line sentence that introduces you.\nA second line works too.",
  },
  bio: {
    ko: "○○대학교 ○○학과에서 석사 과정을 밟고 있으며, [○○ Lab](https://example.com)에서 ○○ 교수님과 함께 연구하고 있습니다. 관심 분야와 지금 하고 있는 일을 두세 문장으로 적어 주세요.",
    en: "I am an M.S. student in ○○ at ○○ University, working with Prof. ○○ at [○○ Lab](https://example.com). Describe your interests and current work in two or three sentences.",
  },
  photo: "images/profile.svg",        // 본인 사진: images/profile.jpg 로 넣고 경로 수정
  affiliation: { ko: "○○대학교 / ○○학과", en: "○○ University / Dept. of ○○" },
  github: "https://github.com/your-username",
  email: "you@example.com",
  cvFile: "",                          // 예: "files/cv.pdf" (없으면 "")

  links: [
    { label: "Email", url: "mailto:you@example.com" },
    { label: "Google Scholar", url: "https://scholar.google.com/" },
    { label: "GitHub", url: "https://github.com/your-username" },
    { label: "ORCID", url: "https://orcid.org/" },
  ],

  // ---------- 소개 페이지: 오른쪽 큰 메뉴 버튼 ----------
  menu: [
    { label: "Publications", desc: { ko: "논문 · 특허 전체", en: "Papers & patents" }, url: "research.html#publications" },
    { label: "Projects", desc: { ko: "연구 · 개발 프로젝트", en: "Research & dev projects" }, url: "research.html#projects" },
    { label: "CV", desc: { ko: "학력 · 경력 · 수상", en: "Education, experience, awards" }, url: "cv.html" },
  ],

  // ---------- 소개 페이지: 카드 그리드 (가이드, 노트, 발표자료 등) ----------
  notes: {
    title: { ko: "가이드 & 노트", en: "Guides & Notes" },
    items: [
      { title: { ko: "노트 제목 1", en: "Note title 1" }, desc: { ko: "한 줄 설명을 적어 주세요.", en: "A one-line description." }, url: "https://example.com" },
      { title: { ko: "노트 제목 2", en: "Note title 2" }, desc: { ko: "블로그 글, 튜토리얼, 발표자료 등.", en: "Blog posts, tutorials, slides." }, url: "https://example.com" },
      { title: { ko: "노트 제목 3", en: "Note title 3" }, desc: { ko: "링크가 없으면 url 을 \"\" 로.", en: "Leave url empty for no link." }, url: "" },
      { title: { ko: "노트 제목 4", en: "Note title 4" }, desc: { ko: "개수는 자유롭게.", en: "Any number of items." }, url: "https://example.com" },
      { title: { ko: "노트 제목 5", en: "Note title 5" }, desc: { ko: "3열 격자로 정렬됩니다.", en: "Laid out in a 3-column grid." }, url: "https://example.com" },
      { title: { ko: "노트 제목 6", en: "Note title 6" }, desc: { ko: "모바일에서는 1열.", en: "One column on mobile." }, url: "https://example.com" },
    ],
  },

  // ---------- 소개 페이지: 다뤄 온 문제 ----------
  focus: {
    title: { ko: "풀어 온 문제", en: "Problems I work on" },
    items: [
      {
        title: { ko: "문제 1 — 짧은 제목", en: "Problem 1 — short title" },
        text: {
          ko: "어떤 문제였는지, 어떻게 접근했는지, 결과가 어땠는지 **숫자**와 함께 적어 주세요.",
          en: "What the problem was, how you approached it, and the result — with **numbers**.",
        },
      },
      {
        title: { ko: "문제 2 — 짧은 제목", en: "Problem 2 — short title" },
        text: { ko: "두 번째 연구/프로젝트 요약.", en: "Summary of a second project." },
      },
      {
        title: { ko: "문제 3 — 짧은 제목", en: "Problem 3 — short title" },
        text: { ko: "세 번째 연구/프로젝트 요약.", en: "Summary of a third project." },
      },
    ],
    keywords: ["Keyword A", "Keyword B", "Keyword C"],
  },

  // ---------- 소식 (최신순으로 적기) ----------
  recentNewsCount: 5, // 이 개수만큼 '최근 소식', 나머지는 '이전 소식'(접힘)
  news: [
    { date: "2026.10", text: { ko: "○○ 학회에서 발표했습니다.", en: "Presented at ○○ Conference." } },
    { date: "2026.08", text: { ko: "○○ 논문이 게재되었습니다.", en: "Paper published in ○○." } },
    { date: "2026.05", text: { ko: "○○ 대회에서 수상했습니다.", en: "Won an award at ○○." } },
    { date: "2026.03", text: { ko: "○○ 특허를 출원했습니다.", en: "Filed a patent on ○○." } },
    { date: "2026.01", text: { ko: "○○ 연구실에 합류했습니다.", en: "Joined ○○ Lab." } },
    { date: "2025.09", text: { ko: "○○ 프로젝트를 시작했습니다.", en: "Started the ○○ project." } },
    { date: "2025.06", text: { ko: "○○ 학과를 졸업했습니다.", en: "Graduated from ○○." } },
  ],

  // ---------- 논문 ----------
  //  연구 페이지에서 연도별 타임라인으로 묶여 나옵니다.
  //  role : "first"(제1저자) / "corresponding"(교신저자) / "equal"(공동 제1저자) 중 해당하는 것
  //  rank : "JCR Q1", "Top 5%" 같은 등급 뱃지 (없으면 생략)
  //  code : 코드 저장소 주소 (없으면 생략)
  me: "G. Hong", // 저자 목록에서 굵게 표시할 내 이름
  publications: [
    {
      title: "Paper Title Goes Here: A Subtitle If Any",
      url: "https://example.com/paper1",
      code: "https://github.com/your-username/paper1",
      authors: "G. Hong, A. Kim, B. Lee",
      venue: "Journal of Something",
      date: "2026.08",
      type: "journal", // journal | conference | preprint | patent
      role: ["first"],
      rank: "JCR Q1",
      selected: true,  // 소개 페이지 '주요 논문'에 보일지
    },
    {
      title: "Another Paper Title",
      url: "https://example.com/paper2",
      authors: "A. Kim, G. Hong",
      venue: "Proc. of Some Conference",
      date: "2026.03",
      type: "conference",
      role: ["corresponding"],
      selected: true,
    },
    {
      title: "An Earlier Journal Paper",
      url: "https://example.com/paper3",
      authors: "G. Hong, C. Park",
      venue: "Another Journal",
      date: "2025.11",
      type: "journal",
      role: ["first"],
      rank: "Top 10%",
      selected: false,
    },
    {
      title: "A Domestic Patent Title",
      url: "",
      authors: "G. Hong, A. Kim",
      venue: "KR Patent Application 10-2026-0000000",
      date: "2026.03",
      type: "patent",
      selected: false,
    },
  ],

  // ---------- 연구 페이지: 프로젝트 ----------
  projects: [
    {
      title: { ko: "프로젝트 A", en: "Project A" },
      period: "2026.01 — 현재",
      text: { ko: "무엇을 만들었는지 한두 문장으로.", en: "One or two sentences on what you built." },
      tags: ["Python", "PyTorch"],
      url: "https://github.com/your-username/project-a",
    },
    {
      title: { ko: "프로젝트 B", en: "Project B" },
      period: "2025.03 — 2025.12",
      text: { ko: "두 번째 프로젝트 설명.", en: "Description of the second project." },
      tags: ["Raspberry Pi", "TFLite"],
      url: "",
    },
  ],

  // ---------- 이력 페이지 ----------
  cv: [
    {
      title: { ko: "학력", en: "Education" },
      items: [
        { period: "2025 — 현재", title: { ko: "석사, ○○학과", en: "M.S., ○○" }, org: { ko: "○○대학교", en: "○○ University" }, note: { ko: "지도교수: ○○○", en: "Advisor: Prof. ○○" } },
        { period: "2019 — 2025", title: { ko: "학사, ○○학과", en: "B.S., ○○" }, org: { ko: "○○대학교", en: "○○ University" } },
      ],
    },
    {
      title: { ko: "경력", en: "Experience" },
      items: [
        { period: "2024.07 — 2024.08", title: { ko: "연구 인턴", en: "Research Intern" }, org: "○○ Inc.", note: { ko: "하신 일 한 줄.", en: "One line about what you did." } },
      ],
    },
    {
      title: { ko: "수상", en: "Awards" },
      items: [
        { period: "2026.05", title: { ko: "우수논문상", en: "Best Paper Award" }, org: { ko: "○○학회", en: "○○ Society" } },
      ],
    },
    {
      title: { ko: "기술", en: "Skills" },
      tags: ["Python", "PyTorch", "scikit-learn", "SQL", "Git", "Linux"],
    },
  ],
};
