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
  affiliation: { ko: "광운대학교 졸업", en: "Kwangwoon University" },
  photo: "images/profile.jpg",
  github: "https://github.com/chosungsu",

  // 연락처 박스. icon: mail | github | scholar | orcid | link | location
  contacts: [
    // { icon: "mail", label: "you@example.com", url: "mailto:you@example.com" },  ← 공개해도 되는 메일을 적고 주석 해제
    { icon: "github", label: "github.com/chosungsu", url: "https://github.com/chosungsu" },
    { icon: "location", label: { ko: "서울, 대한민국", en: "Seoul, Korea" } },
  ],

  biography: {
    ko: "광운대학교에서 데이터사이언스를 전공했습니다. 적은 데이터와 현실의 노이즈 속에서도 동작하는 모델에 관심이 많으며, 산업 현장의 비전·시계열 문제를 직접 풀어 왔습니다. 현재는 **Physical AI**와 **Vision Agent**를 공부하며 석사 과정 진학을 준비하고 있습니다.",
    en: "I majored in Data Science at Kwangwoon University. I care about models that keep working with scarce data and real-world noise, and I have worked on vision and time-series problems from industrial settings. I am now studying **Physical AI** and **Vision Agents** while preparing for graduate school.",
  },

  education: [
    {
      period: "2018 — 2024",
      school: { ko: "광운대학교", en: "Kwangwoon University" },
      degree: { ko: "학사 · 데이터사이언스", en: "B.S. in Data Science" },
    },
  ],

  awards: [
    {
      date: "2023.02",
      title: { ko: "장려상", en: "Honorable Mention" },
      event: { ko: "산학 SW 연계 프로젝트", en: "Industry-Academia SW Collaboration Project" },
      note: { ko: "이상 탐지 알고리즘 개발", en: "Anomaly detection algorithm" },
    },
  ],

  skills: ["Python", "PyTorch", "TensorFlow", "OpenCV", "Hugging Face", "FAISS", "Docker", "Linux", "Git"],

  // ---------- 오른쪽: 소개 ----------
  intro: {
    headline: {
      ko: "적은 데이터로도 현실에서 동작하는\n비전 · 산업 AI를 만듭니다.",
      en: "Building vision and industrial AI\nthat works in the real world with little data.",
    },
    body: {
      ko: "벤치마크에서는 잘 되지만 현장에서는 무너지는 모델을 여러 번 마주했습니다. 그래서 **학습과 추론 환경의 차이(domain gap)**, **극소량 데이터**, **라벨 없는 센서 데이터**처럼 실제 데이터가 가진 제약을 먼저 이해하고, 그 제약을 견디는 표현(representation)을 설계하는 데 집중합니다.",
      en: "I have seen many models that shine on benchmarks and fail in the field. So I start from the constraints of real data — **domain gaps between training and deployment**, **extreme few-shot settings**, **unlabeled sensor streams** — and design representations that survive them.",
    },
    interests: ["Computer Vision", "Few-shot Learning", "Industrial AI", "Time-series Anomaly Detection", "Physical AI", "Vision Agents"],
  },

  // ---------- 오른쪽: 프로젝트 ----------
  //  status : "progress"(진행 중) | "done"(완료)
  //  kind   : 원 아래 작은 글자 (VISION / TS / NLP / TOOL 등)
  //  role   : 맡은 역할 칩
  //  metric : 파란 글씨로 강조할 성과 한 줄
  projects: [
    {
      status: "done",
      kind: "VISION",
      title: "ORCA: Object Representation for Cross-domain Adaptation",
      role: { ko: "모델 설계 · 구현", en: "Model design & implementation" },
      team: { ko: "4인 팀 · CJ대한통운 산학 과제", en: "Team of 4 · CJ Logistics industry project" },
      period: "2026.07 — 2026.08",
      text: {
        ko: "클래스당 평균 5.5장의 이미지만으로 실제 장바구니 속 상품을 인식하는 Few-shot 객체 인식 프레임워크. 일반 FSOD 모델이 domain gap과 scale mismatch에서 무너지는 것을 확인하고, **DINOv2 임베딩 + Sub-center ArcFace + FAISS 검색** 구조로 전환했습니다. 도메인·스케일 적응 모듈(DAFA, SAFA)을 더해 재학습 없이 새 클래스를 추가할 수 있습니다.",
        en: "Few-shot product recognition in real shopping baskets with an average of 5.5 images per class. After classic FSOD models broke under domain gap and scale mismatch, I switched to **DINOv2 embeddings + Sub-center ArcFace + FAISS retrieval**, adding domain/scale adaptation modules (DAFA, SAFA). New classes are added without retraining.",
      },
      metric: { ko: "정확도 54.0% → 72.0%", en: "Accuracy 54.0% → 72.0%" },
      tags: ["DINOv2", "Metric Learning", "FAISS", "PyTorch"],
      url: "https://github.com/chosungsu/orca",
    },
    {
      status: "done",
      kind: "TS",
      title: "MDR-AD: Multi-Stream Deep Residual Anomaly Detection",
      role: { ko: "개인 프로젝트", en: "Solo project" },
      period: "2026.06",
      text: {
        ko: "산업 설비 다변량 센서 데이터를 위한 비지도 이상 탐지 모델. **Transformer(전역 문맥) · ResNet-1D(국소 패턴) · 속성 행렬 VAE(센서 간 상관)** 세 스트림을 결합하고, 2-성분 GMM으로 정상/주의/위험 경계를 자동으로 학습합니다. TCAD, MSCVAE와 비교 실험했습니다.",
        en: "Unsupervised anomaly detection for multivariate industrial sensor data. Fuses three streams — **Transformer (global context), ResNet-1D (local patterns), attribute-matrix VAE (cross-sensor correlation)** — and learns Normal/Warning/Danger boundaries with a 2-component GMM. Benchmarked against TCAD and MSCVAE.",
      },
      metric: { ko: "비교 모델 중 가장 낮은 위험 오탐률 8.3%", en: "Lowest danger false-positive rate among baselines: 8.3%" },
      tags: ["Transformer", "VAE", "GMM", "Time-series"],
      url: "https://github.com/chosungsu/mdr-ad",
    },
    {
      status: "done",
      kind: "TOOL",
      title: "LaB_it: Click-based Segmentation Labeling Tool",
      role: { ko: "개인 프로젝트", en: "Solo project" },
      period: "2025.06",
      text: {
        ko: "클릭 몇 번으로 객체를 분할하고 결과를 관리하는 데스크톱 라벨링 도구. CustomTkinter로 GUI를 만들고 Google Drive 연동으로 데이터셋을 바로 주고받을 수 있게 했습니다.",
        en: "A desktop labeling tool that segments objects with a few clicks and manages results. Built the GUI with CustomTkinter and added Google Drive sync for datasets.",
      },
      tags: ["CustomTkinter", "OpenCV", "Segmentation"],
      url: "https://github.com/chosungsu/LaB_it",
    },
    {
      status: "done",
      kind: "NLP",
      title: "T5N2: Korean Numeral Text Normalization",
      role: { ko: "개인 프로젝트", en: "Solo project" },
      period: "2025.01 — 2025.02",
      text: {
        ko: "한국어 문장 속 숫자 표현('1', '10', '백' 등)을 문맥에 맞는 한글 읽기로 바꾸는 텍스트 정규화 모델. **pko-t5-large**를 미세조정하고, 괄호 안 정답 일치도와 나머지 텍스트 보존율을 따로 재는 평가 지표를 설계했습니다.",
        en: "Text normalization that turns numerals in Korean sentences into context-appropriate readings. Fine-tuned **pko-t5-large** and designed metrics that separately score bracketed-span accuracy and preservation of the remaining text.",
      },
      tags: ["T5", "Hugging Face", "NLP"],
      url: "https://github.com/chosungsu/T5N2",
    },
    {
      status: "done",
      kind: "OCR",
      title: "OCR Viewer: AI OCR PDF Viewer",
      role: { ko: "개인 프로젝트", en: "Solo project" },
      period: "",
      text: {
        ko: "PDF 문서를 열면 AI OCR로 텍스트를 인식해 검색·복사할 수 있게 해 주는 뷰어.",
        en: "A PDF viewer that runs AI OCR so scanned text can be searched and copied.",
      },
      tags: ["OCR", "PDF"],
      url: "",
    },
  ],
};
