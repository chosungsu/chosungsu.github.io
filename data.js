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
  title: { ko: "석사 과정 진학 예정", en: "Incoming M.S. Student" },
  affiliation: { ko: "광운대학교 정보융합학부 졸업", en: "Kwangwoon University" },
  photo: "images/profile.jpg",
  github: "https://github.com/chosungsu",

  // 연락처 박스. icon: mail | github | scholar | orcid | link | location
  contacts: [
    // { icon: "mail", label: "you@example.com", url: "mailto:you@example.com" },  ← 공개해도 되는 메일을 적고 주석 해제
    { icon: "github", label: "github.com/chosungsu", url: "https://github.com/chosungsu" },
    { icon: "location", label: { ko: "서울, 대한민국", en: "Seoul, Korea" } },
  ],

  biography: {
    ko: "광운대학교 정보융합학부에서 데이터사이언스를 전공했습니다. 반도체 설비 이상 탐지, 산업용 Few-shot 비전, 서비스 로봇 다중 에이전트 강화학습까지 **현실의 물리 시스템에서 동작하는 AI**를 만들어 왔고, 이를 바탕으로 **Physical AI** 연구를 위한 석사 과정 진학을 준비하고 있습니다.",
    en: "I majored in Data Science in the School of Information Convergence at Kwangwoon University. From semiconductor equipment anomaly detection to industrial few-shot vision and multi-agent RL for service robots, I have built **AI that works on real physical systems**, and I am preparing for graduate study in **Physical AI**.",
  },

  // 사이드바 목록 섹션들 (위에서부터 순서대로 나옵니다)
  //  icon: cap | trophy | users | badge
  lists: [
    {
      title: "EDUCATION",
      icon: "cap",
      items: [
        {
          date: "2018.03 — 2024.02",
          title: { ko: "광운대학교", en: "Kwangwoon University" },
          sub: { ko: "학사 · 정보융합학부 데이터사이언스 전공", en: "B.S. in Information Convergence, Major in Data Science" },
        },
      ],
    },
    {
      title: "AWARDS & PATENTS",
      icon: "trophy",
      items: [
        {
          date: "2023.02",
          title: { ko: "장려상 (3위)", en: "Honorable Mention (3rd)" },
          sub: { ko: "산학 SW 연계 프로젝트 · 광운대학교", en: "Industry-Academia SW Collaboration Project · Kwangwoon Univ." },
        },
        {
          date: "2023.01",
          title: { ko: "라벨 없는 이상 탐지 MTL 모델링", en: "Anomaly Detection MTL Modeling without Labels" },
          sub: { ko: "저작권 등록 C-2023-009102 · 광운대학교", en: "Registration C-2023-009102 · Kwangwoon Univ." },
        },
      ],
    },
    {
      title: "ACTIVITIES",
      icon: "users",
      items: [
        {
          date: "2024.07 — 2025.02",
          title: "Upstage AI Lab 4기",
          sub: { ko: "맥락 기반 한국어 수사 발음 변환 시스템 개발", en: "Context-aware Korean numeral pronunciation conversion system" },
        },
      ],
    },
    {
      title: "CERTIFICATIONS",
      icon: "badge",
      items: [
        { date: "2024.07", title: { ko: "빅데이터분석기사", en: "Big Data Analysis Engineer" } },
        { date: "2023.11", title: "ADsP" },
        { date: "2023.07", title: "SQLD" },
      ],
    },
  ],

  skills: ["Python", "PyTorch", "TensorFlow", "OpenCV", "Hugging Face", "FAISS", "Streamlit", "Docker", "Linux", "Git"],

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
  //  group  : 아래 projectGroups 의 key
  //  lead   : true 면 파란 '팀장' 칩, 아니면 회색 칩
  //  role   : 칩에 들어갈 글자
  //  meta   : 회색 작은 줄 (맥락 | 기간)
  //  summary: 한 줄 요약,  metric: 파란색으로 강조할 성과
  //  details: '자세히'를 누르면 펼쳐지는 항목 (없으면 생략)
  projectGroups: [
    { key: "key", title: { ko: "Key Projects", en: "Key Projects" } },
    { key: "side", title: { ko: "Side Projects", en: "Side Projects" } },
  ],
  projects: [
    {
      group: "key",
      lead: false,
      role: { ko: "팀원", en: "Team Member" },
      title: { ko: "효율적인 한국어 수사 표현 발음 변환", en: "Efficient Korean Numerical Expression Conversion" },
      meta: { ko: "Upstage AI Lab · 산학 협력", en: "Upstage AI Lab · Industry collaboration" },
      period: "2024.10 — 2024.11",
      summary: {
        ko: "pko-T5-large를 QLoRA와 양자화로 제한된 GPU에서 미세조정해 숫자 표현을 실제 발음으로 변환",
        en: "Fine-tuned pko-T5-large with QLoRA and quantization on limited GPUs to turn numerals into spoken Korean",
      },
      metric: { ko: "변환 정확도 97%", en: "97% conversion accuracy" },
      details: {
        ko: [
          "업스테이지 AI Lab 부트캠프에서 산업 파트너와 함께 숫자 표현을 발음대로 바꾸는 한국어 변환 모델 개발",
          "제한된 GPU 자원에서 Pko-T5-large를 도메인 문장 변환용으로 미세조정",
          "QLoRA와 모델 양자화로 연산·메모리 요구량을 줄이면서 성능 유지",
          "변환 정확도 97% 달성, Streamlit 인터페이스로 배포해 시연",
        ],
        en: [
          "Built a Korean text model that converts numerical expressions into their phonetic pronunciations with an industry partner through the Upstage AI Lab Bootcamp",
          "Fine-tuned Pko-T5-large for domain-specific sentence transformation under constrained GPU resources",
          "Applied QLoRA and quantization to cut compute and memory while keeping task performance",
          "Reached 97% conversion accuracy and deployed the model in a Streamlit interface for demonstration",
        ],
      },
      url: "https://github.com/chosungsu/T5N2",
    },
    {
      group: "key",
      lead: false,
      role: { ko: "팀원", en: "Team Member" },
      title: { ko: "산업 재고관리를 위한 일반화 가능한 Few-shot 객체 인식", en: "Generalizable Few-Shot Object Recognition for Industrial Inventory Management" },
      meta: { ko: "ORCA · 110개 상품 클래스", en: "ORCA · 110 product classes" },
      period: "2023.06 — 2023.08",
      summary: {
        ko: "클래스당 평균 5.5장으로 DINOv2 특징 + SubCenter ArcFace 임베딩 검색 기반 인식 파이프라인 설계",
        en: "Retrieval-based recognition with DINOv2 features and SubCenter ArcFace embeddings from 5.5 images per class",
      },
      metric: { ko: "정확도 54% → 72%", en: "Accuracy 54% → 72%" },
      details: {
        ko: [
          "110개 상품 클래스, 클래스당 평균 5.5장(최소 1장)인 현실적인 Few-shot 인식 문제 정의",
          "근접 촬영 학습 이미지와 다수 상품·작은 객체·가림이 있는 실제 카트 장면 사이의 domain gap과 scale mismatch 분석",
          "DINOv2 자기지도 특징 추출과 SubCenter ArcFace 메트릭 학습으로 검색 기반 인식 파이프라인 설계",
          "랜덤 크롭·회전·밝기/대비·뒤집기와 가림을 흉내 낸 Cutout 증강으로 클래스별 임베딩 DB 구축",
          "도메인·스케일 적응 기법을 단계적으로 더해 정확도를 54%에서 72%로 향상",
        ],
        en: [
          "Defined a realistic few-shot task with 110 product classes, 5.5 training images per class on average and as few as one",
          "Analyzed domain gap and scale mismatch between close-up training images and real cart scenes with many small, occluded products",
          "Designed a retrieval pipeline with DINOv2 self-supervised features and SubCenter ArcFace metric learning",
          "Built a class-level embedding database with crop, rotation, brightness/contrast, flip and custom Cutout augmentation",
          "Raised accuracy from 54% to 72% by progressively adding domain and scale adaptation",
        ],
      },
      url: "https://github.com/chosungsu/orca",
    },
    {
      group: "key",
      lead: true,
      role: { ko: "팀장", en: "Team Leader" },
      title: { ko: "서비스 로봇 군집 최적화를 위한 다중 에이전트 강화학습", en: "Multi-Agent Reinforcement Learning for Service Robot Fleet Optimization" },
      meta: { ko: "레스토랑 다중 로봇 작업 할당 · 경로 계획", en: "Restaurant multi-robot task allocation · path planning" },
      period: "2023.04 — 2023.06",
      summary: {
        ko: "로봇·작업·장애물의 공간 관계를 GNN으로 인코딩한 PPO 정책으로 분산형 다중 에이전트 의사결정",
        en: "GNN-enhanced PPO policy encoding robot–task–obstacle relations for decentralized multi-agent decisions",
      },
      metric: { ko: "A*+Greedy 대비 충돌 확률 · 전체 지연 15% 이상 감소", en: "Collision probability and delay down 15%+ vs. A*+Greedy" },
      details: {
        ko: [
          "동시 주문·공유 작업 공간·충돌 위험을 고려해 레스토랑 다중 로봇 서비스를 작업 할당·경로 계획 문제로 정식화",
          "해석 가능한 A* + Greedy 기준선으로 경로 계획·작업 스케줄링 기준 성능 확보",
          "로봇·작업·장애물 간 공간 관계를 인코딩하는 GNN 기반 PPO 정책 설계",
          "모델 정확도 대신 충돌 확률·작업 지연·서비스 효율 같은 운영 지표로 평가",
          "기준선 대비 충돌 확률과 전체 지연을 15% 이상 줄여 물리 시스템 최적화에 강화학습 적용 가능성 확인",
        ],
        en: [
          "Formulated a multi-robot restaurant service as task allocation and path planning with simultaneous orders, shared space and collision risk",
          "Built an interpretable A* + Greedy baseline for path planning and task scheduling",
          "Designed a GNN-enhanced PPO policy encoding spatial relations among robots, tasks and obstacles",
          "Evaluated with operational metrics — collision probability, task delay, service efficiency — rather than accuracy alone",
          "Cut collision probability and overall delay by more than 15% versus the baseline",
        ],
      },
      url: "",
    },
    {
      group: "key",
      lead: true,
      role: { ko: "팀장", en: "Team Leader" },
      title: { ko: "반도체 펌프 시스템 예지보전 및 고장 진단", en: "Predictive Maintenance and Fault Diagnosis for Semiconductor Pump Systems" },
      meta: { ko: "산학 SW 연계 프로젝트 · 장려상", en: "Industry-Academia SW Project · Honorable Mention" },
      period: "2022.06 — 2023.02",
      summary: {
        ko: "다변량 센서 시계열에 재구성·예측·분류를 함께 학습하는 MTL 이상 탐지와 고장 진단 PoC 구축",
        en: "Multi-task (reconstruction, forecasting, classification) anomaly detection and fault diagnosis PoC on multivariate sensors",
      },
      metric: { ko: "기존 규칙 기반 대비 5–10% 조기 탐지", en: "5–10% earlier detection than rule-based baseline" },
      details: {
        ko: [
          "반도체 펌프 다변량 센서 시계열에서 비정상 운전 패턴과 초기 열화 징후 분석",
          "Isolation Forest·One-Class SVM 기준선 후 OmniAnomaly·Anomaly Transformer 등 시계열 딥러닝 모델 비교",
          "고장 라벨이 부족한 상황에서 재구성·예측·분류를 함께 최적화하는 멀티태스크 학습 프레임워크 설계",
          "모델 출력과 설비 운전 조건·도메인 규칙을 결합해 이상 패턴을 고장 모드 후보로 연결하는 진단 파이프라인 개발",
          "실시간 이상 점수·고장 식별·탐지 선행 시간·설비 상태를 보여 주는 PoC 모니터링 파이프라인 구축",
        ],
        en: [
          "Analyzed multivariate sensor time series from semiconductor pumps for abnormal patterns and early degradation",
          "Set Isolation Forest and One-Class SVM baselines, then evaluated OmniAnomaly and Anomaly Transformer",
          "Designed a multi-task framework jointly optimizing reconstruction, forecasting and classification under scarce failure labels",
          "Mapped anomalous patterns to candidate failure modes by combining model outputs with operating conditions and domain rules",
          "Built a PoC monitoring pipeline for real-time anomaly scores, fault identification, lead time and equipment status",
        ],
      },
      url: "",
    },
    {
      group: "side",
      lead: false,
      role: { ko: "개인", en: "Solo" },
      title: "MDR-AD: Multi-Stream Deep Residual Anomaly Detection",
      meta: { ko: "Transformer · ResNet-1D · VAE 3-스트림 비지도 이상 탐지", en: "Transformer · ResNet-1D · VAE three-stream unsupervised AD" },
      period: "2026.06",
      metric: { ko: "비교 모델 중 가장 낮은 위험 오탐률 8.3%", en: "Lowest danger false-positive rate: 8.3%" },
      url: "https://github.com/chosungsu/mdr-ad",
    },
    {
      group: "side",
      lead: false,
      role: { ko: "개인", en: "Solo" },
      title: "LaB_it: Click-based Segmentation Labeling Tool",
      meta: { ko: "CustomTkinter GUI · Google Drive 연동", en: "CustomTkinter GUI · Google Drive sync" },
      period: "2025.06",
      url: "https://github.com/chosungsu/LaB_it",
    },
  ],
};
