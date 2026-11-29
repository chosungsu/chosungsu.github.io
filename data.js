// =====================================================================
//  내 정보 — 이 파일만 고치면 사이트 전체가 바뀝니다.
//
//  • 문자열은 "그냥 문자열" 또는 { ko: "...", en: "..." } 둘 다 됩니다.
//    (영어가 없으면 한국어가 그대로 나옵니다.)
//  • 본문 안에서 [링크 텍스트](https://주소) 로 링크, **굵게** 로 강조할 수 있습니다.
// =====================================================================
const SITE = {
  // ---------- 기본 정보 (왼쪽 사이드바) ----------
  name: { ko: "조성수", en: "Sungsu Cho" },
  nameSub: { ko: "Sungsu Cho", en: "조성수" },
  affiliation: {
    ko: "경희대학교 실감AX융합학부\n석사 과정 진학 예정",
    en: "Incoming M.S. Student\nImmersive AX Convergence, Kyung Hee University",
  },
  photo: "images/profile.jpg",
  github: "https://github.com/chosungsu",

  // 연락처 박스. icon: mail | scholar | lab | github | orcid | link | location
  //  url 이 비어 있으면 회색 글씨(아직 없음)로 표시됩니다.
  contacts: [
    { icon: "mail", label: "ski06043@naver.com", url: "mailto:ski06043@naver.com" },
    { icon: "scholar", label: { ko: "Google Scholar (예정)", en: "Google Scholar (coming soon)" }, url: "" },
    { icon: "lab", label: { ko: "연구실 홈페이지 (예정)", en: "Lab website (coming soon)" }, url: "" },
  ],

  biography: {
    ko: "광운대학교 정보융합학부에서 데이터사이언스를 전공했습니다. 반도체 설비 이상 탐지, 산업용 Few-shot 비전, 서비스 로봇 다중 에이전트 강화학습까지 현실의 물리 시스템에서 동작하는 AI를 만들어 왔고, 경희대학교 실감AX융합학부 석사 과정에서 Physical AI를 연구할 예정입니다.",
    en: "I majored in Data Science in the School of Information Convergence at Kwangwoon University. From semiconductor equipment anomaly detection to industrial few-shot vision and multi-agent RL for service robots, I have built AI that works on real physical systems, and I will study Physical AI in the M.S. program of Immersive AX Convergence at Kyung Hee University.",
  },

  // 사이드바 목록 섹션 (위에서부터 순서대로). 각 항목은
  //   굵은 제목
  //   회색 줄: sub | date
  // 형태로, 왼쪽에 점과 세로선이 붙습니다.  icon: cap | users | trophy | spark
  lists: [
    {
      title: "EDUCATION",
      icon: "cap",
      items: [
        {
          title: { ko: "데이터사이언스학 학사", en: "B.S. in Data Science" },
          sub: { ko: "광운대학교", en: "Kwangwoon University" },
          date: "2018.02 - 2024.02",
        },
      ],
    },
    {
      // 관심 분야: tags 가 있으면 해시태그(#)로 표시됩니다.
      title: "INTERESTS",
      icon: "spark",
      tags: ["Agentic AI", "Multi-Agent Systems", "PHM", "Multimodal Learning", "Physical AI", "Computer Vision", "Reinforcement Learning"],
    },
    {
      title: "ACTIVITIES",
      icon: "users",
      items: [
        {
          title: { ko: "Upstage AI Lab 4기", en: "Upstage AI Lab 4th" },
          sub: { ko: "업스테이지", en: "Upstage" },
          date: "2024.07 - 2025.02",
        },
        {
          title: { ko: "LG Aimers 3기", en: "LG Aimers 3rd" },
          sub: { ko: "LG AI연구원", en: "LG AI Research" },
          date: "2023.07 - 2023.08",
        },
      ],
    },
    {
      title: "AWARDS & PATENTS",
      icon: "trophy",
      items: [
        {
          title: { ko: "산학 SW 연계 프로젝트 장려상 (3위)", en: "Honorable Mention (3rd), Industry-Academia SW Project" },
          sub: { ko: "광운대학교", en: "Kwangwoon University" },
          date: "2023.02",
        },
        {
          title: { ko: "라벨 없는 이상 탐지 MTL 모델링", en: "Anomaly Detection MTL Modeling without Labels" },
          sub: "C-2023-009102",
          date: "2023.01",
        },
      ],
    },
  ],

  // ---------- 오른쪽: 소개 ----------
  intro: {
    headline: {
      ko: "데이터가 부족하고 환경이 거친 현장에서도\n동작하는 AI를 만듭니다.",
      en: "Building AI that keeps working\nwhere data is scarce and conditions are rough.",
    },
    body: {
      ko: "AI가 실제 현장을 이해하고, 움직이고, 스스로 운영하는 것에 관심이 있습니다.\n\n먼저 센서 시계열, 영상, 공정 로그 같은 멀티모달 정보를 함께 읽어 반도체를 비롯한 양산·공정 설비의 상태를 진단하고 고장을 미리 예측하는 PHM(예지보전)입니다. 다음은 비전 인식으로 주변을 파악하고 기기의 움직임을 제어하는 Physical AI, 그리고 여러 에이전트가 스스로 계획하고 판단하며 복잡한 작업을 끝까지 수행하는 에이전틱 시스템입니다.\n\n설비를 이해하는 PHM, 현장에서 직접 움직이는 Physical AI, 이 둘을 엮어 스스로 운영하는 에이전틱 시스템이 하나로 이어지는 AI를 만드는 것이 제 목표입니다.",
      en: "I am interested in AI that understands real sites, acts in them and runs them on its own.\n\nThe first thread is PHM (prognostics and health management): reading multimodal signals such as sensor time series, images and process logs together to diagnose equipment and predict failures in mass-production and process technology, including semiconductors. The second is Physical AI, which uses vision to perceive its surroundings and controls the motion of devices. The third is agentic systems, where multiple agents plan, decide and carry complex tasks through to the end.\n\nMy goal is AI that connects all three: PHM that understands the equipment, Physical AI that acts on site, and agentic systems that tie them together and operate on their own.",
    },
  },

  // ---------- 오른쪽: 프로젝트 ----------
  //  status : "progress"(In Progress) | "done"(Complete)
  //  lead   : true 면 파란 칩, 아니면 회색 칩
  //  program: 주어진 과제,  org: 기업명 · 주관사명,  period: 기간
  //   → 회색 줄에 "program | org, period" 로 표시됩니다.
  projects: [
    {
      status: "done",
      lead: false,
      role: { ko: "팀원", en: "Team Member" },
      title: { ko: "효율적인 한국어 수사 표현 발음 변환", en: "Efficient Korean Numerical Expression Conversion" },
      program: { ko: "Upstage AI Lab 4기 기업 연계 프로젝트", en: "Upstage AI Lab 4th, industry-linked project" },
      org: { ko: "업스테이지", en: "Upstage" },
      period: "2024.10 ~ 2024.11",
    },
    {
      status: "done",
      lead: false,
      role: { ko: "팀원", en: "Team Member" },
      title: { ko: "산업 재고관리를 위한 일반화 가능한 Few-shot 객체 인식", en: "Generalizable Few-Shot Object Recognition for Industrial Inventory Management" },
      program: { ko: "산업 재고관리 상품 인식 과제", en: "Industrial inventory product recognition" },
      org: { ko: "CJ대한통운", en: "CJ Logistics" },
      period: "2023.06 ~ 2023.08",
    },
    {
      status: "done",
      lead: true,
      role: { ko: "팀장", en: "Team Leader" },
      title: { ko: "서비스 로봇 군집 최적화를 위한 다중 에이전트 강화학습", en: "Multi-Agent Reinforcement Learning for Service Robot Fleet Optimization" },
      program: { ko: "레스토랑 서비스 로봇 작업 할당 · 경로 계획", en: "Restaurant service robot task allocation & path planning" },
      org: "", // 기업명 · 주관사명을 적어 주세요
      period: "2023.04 ~ 2023.06",
    },
    {
      status: "done",
      lead: true,
      role: { ko: "팀장", en: "Team Leader" },
      title: { ko: "반도체 펌프 시스템 예지보전 및 고장 진단", en: "Predictive Maintenance and Fault Diagnosis for Semiconductor Pump Systems" },
      program: { ko: "산학 SW 연계 프로젝트", en: "Industry-Academia SW Collaboration Project" },
      org: { ko: "광운대학교", en: "Kwangwoon University" }, // 참여 기업명이 있으면 "○○ · 광운대학교" 로
      period: "2022.06 ~ 2023.02",
    },
  ],
};
