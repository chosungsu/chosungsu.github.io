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
  // 형태로, 왼쪽에 점과 세로선이 붙습니다.  icon: cap | users | trophy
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
      title: "ACTIVITIES",
      icon: "users",
      items: [
        {
          title: { ko: "Upstage AI Lab 4기", en: "Upstage AI Lab 4th" },
          sub: { ko: "업스테이지", en: "Upstage" },
          date: "2024.07 - 2025.02",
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
      ko: "라벨이 거의 없는 반도체 펌프 센서 데이터, 클래스당 평균 5.5장뿐인 산업 재고 이미지, 충돌 위험이 있는 다중 로봇 환경처럼 **실제 시스템의 제약**에서 출발하는 문제를 풀어 왔습니다. 정확도뿐 아니라 **조기 탐지 시간, 충돌 확률, 서비스 지연** 같은 운영 지표로 모델을 평가하는 것을 중요하게 생각하며, 앞으로 **강화학습과 딥러닝을 결합한 Physical AI**를 깊이 연구하고자 합니다.",
      en: "I have worked on problems that start from **real-system constraints**: semiconductor pump sensors with almost no failure labels, industrial inventory images with only 5.5 per class, and multi-robot spaces with collision risk. I evaluate models on **operational metrics** such as detection lead time, collision probability and service delay, not accuracy alone, and I want to go deeper into **Physical AI that combines reinforcement learning and deep learning**.",
    },
    interests: ["Reinforcement Learning", "Deep Learning", "Physical AI", "Multi-Agent Systems", "Computer Vision", "Anomaly Detection"],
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
