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
  me: "G. Hong", // 저자 목록에서 굵게 표시할 내 이름
  publications: [
    {
      title: "Paper Title Goes Here: A Subtitle If Any",
      url: "https://example.com/paper1",
      authors: "G. Hong, A. Kim, B. Lee",
      venue: "Journal of Something",
      date: "2026.08",
      type: "journal", // journal | conference | preprint | patent
      selected: true,  // 소개 페이지 '주요 논문'에 보일지
    },
    {
      title: "Another Paper Title",
      url: "https://example.com/paper2",
      authors: "A. Kim, G. Hong",
      venue: "Proc. of Some Conference",
      date: "2026.03",
      type: "conference",
      selected: true,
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
