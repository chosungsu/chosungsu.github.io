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
      tags: ["Reinforcement Learning", "Deep Learning", "Physical AI", "Multi-Agent Systems", "Computer Vision", "Anomaly Detection"],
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
  //  problems: "풀어 온 문제" 문단들 (문제 → 접근 → 결과 순서로 한 문단씩)
  intro: {
    headline: {
      ko: "데이터가 부족하고 환경이 거친 현장에서도\n동작하는 AI를 만듭니다.",
      en: "Building AI that keeps working\nwhere data is scarce and conditions are rough.",
    },
    body: {
      ko: "광운대학교에서 데이터사이언스를 전공했고, 경희대학교 실감AX융합학부 석사 과정에서 강화학습과 딥러닝을 결합한 Physical AI를 연구할 예정입니다. 반도체 설비, 물류 재고, 서비스 로봇처럼 실제 물리 시스템에서 나온 문제를 주로 다뤄 왔습니다.",
      en: "I studied Data Science at Kwangwoon University and will research Physical AI, combining reinforcement learning and deep learning, in the M.S. program of Immersive AX Convergence at Kyung Hee University. Most of my work has started from real physical systems: semiconductor equipment, logistics inventory and service robots.",
    },
    problemsTitle: { ko: "풀어 온 문제", en: "Problems I have worked on" },
    problems: [
      {
        ko: "반도체 펌프 센서 데이터에는 고장 라벨이 거의 없었습니다. Isolation Forest와 One-Class SVM으로 기준선을 세운 뒤 재구성·예측·분류를 함께 학습하는 멀티태스크 모델을 설계했고, 이상 패턴을 고장 모드와 연결하는 진단 파이프라인까지 만들어 기존 사람 규칙보다 5~10% 빠르게 이상을 탐지했습니다.",
        en: "Semiconductor pump sensor data came with almost no failure labels. After baselines with Isolation Forest and One-Class SVM, I designed a multi-task model that jointly learns reconstruction, forecasting and classification, plus a diagnosis pipeline that maps anomalies to failure modes, detecting anomalies 5–10% earlier than the existing human rules.",
      },
      {
        ko: "산업 재고 인식에서는 110개 클래스에 클래스당 평균 5.5장, 적게는 1장의 이미지만 있었고, 근접 촬영한 학습 이미지와 여러 상품이 겹친 실제 카트 장면 사이의 차이도 컸습니다. DINOv2 특징과 SubCenter ArcFace를 쓰는 검색 방식에 가림을 흉내 낸 증강을 더해 정확도를 54%에서 72%로 높였습니다.",
        en: "Industrial inventory recognition had 110 classes with 5.5 images per class on average, some with only one, and a large gap between close-up training shots and crowded real cart scenes. A retrieval pipeline with DINOv2 features, SubCenter ArcFace and occlusion-style augmentation raised accuracy from 54% to 72%.",
      },
      {
        ko: "레스토랑 서비스 로봇 문제는 동시 주문, 공유 공간, 충돌 위험을 고려한 다중 에이전트 작업 할당·경로 계획으로 정의했습니다. A*·Greedy 기준선을 세운 뒤 로봇·작업·장애물 사이의 관계를 GNN으로 담은 PPO 정책을 학습해 충돌 확률과 전체 지연을 15% 이상 줄였습니다.",
        en: "For restaurant service robots, I framed simultaneous orders, shared space and collision risk as multi-agent task allocation and path planning. Starting from an A* and greedy baseline, a PPO policy with a GNN encoding robots, tasks and obstacles cut collision probability and overall delay by more than 15%.",
      },
      {
        ko: "한국어 수사 표현을 발음으로 바꾸는 과제에서는 GPU 자원이 제한되어 있었습니다. Pko-T5-large를 QLoRA와 양자화로 미세조정해 97%의 변환 정확도를 얻고, Streamlit 데모로 배포했습니다.",
        en: "Converting Korean numerical expressions into pronunciations had to fit limited GPU resources. Fine-tuning Pko-T5-large with QLoRA and quantization reached 97% conversion accuracy, served through a Streamlit demo.",
      },
    ],
    problemsNote: {
      ko: "분야는 달랐지만 공통된 질문은 데이터가 부족하고 환경이 거친 곳에서도 모델이 동작하게 만드는 것이었습니다. 그래서 정확도만큼 조기 탐지 시간, 충돌 확률, 서비스 지연 같은 운영 지표로 결과를 확인해 왔습니다.",
      en: "The domains differed, but the question was the same: making models work where data is scarce and conditions are rough. That is why I check results on operational metrics such as detection lead time, collision probability and service delay, not accuracy alone.",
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
