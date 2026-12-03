const duties = [
  {
    id: "rnd-innovation",
    category: "science",
    categoryLabel: "과학기술·R&D",
    title: "국가 연구개발(R&D) 혁신 및 기초연구 지원",
    summary: "창의적이고 도전적인 기초연구를 지원하고, 국가 R&D 예산의 효율적 배분·조정을 총괄합니다.",
    points: [
      "연구자가 실패를 두려워하지 않고 도전할 수 있는 선도형 R&D 시스템 구축",
      "신진·청년 연구자 성장 지원 및 글로벌 공동연구 확대",
      "국가전략기술 분야 중심의 중장기 연구개발 투자 강화"
    ],
    impact: "미래 산업의 뿌리가 되는 원천기술을 확보하고, 청년 과학기술인이 안정적으로 연구에 몰입할 수 있습니다.",
    tags: ["R&D", "기초연구", "연구자지원", "과학기술"]
  },
  {
    id: "strategic-tech",
    category: "science",
    categoryLabel: "과학기술·R&D",
    title: "12대 국가전략기술 육성 및 인재 양성",
    summary: "반도체·디스플레이, 이차전지, 첨단바이오 등 국가 경쟁력과 직결된 핵심 기술을 집중 육성합니다.",
    points: [
      "산·학·연 협력을 통한 초격차 전략기술 확보",
      "석·박사급 고급 과학기술 인재 양성 및 해외 우수 인재 유치",
      "지역 특화 연구개발 거점 및 과학기술원 연계 강화"
    ],
    impact: "대한민국 핵심 산업의 기술 자립도를 높이고, 양질의 미래 기술 일자리를 창출합니다.",
    tags: ["국가전략기술", "반도체", "이차전지", "인재양성"]
  },
  {
    id: "ai-everyday",
    category: "ai",
    categoryLabel: "AI·디지털",
    title: "인공지능(AI) 일상화 및 산업 디지털 전환",
    summary: "국민 생활과 산업 현장에 안전하고 신뢰할 수 있는 인공지능 기술을 확산합니다.",
    points: [
      "의료·복지·교육·재난안전 등 국민 체감형 AI 서비스 보급",
      "중소기업·소상공인 대상 AI·데이터·클라우드 바우처 지원",
      "AI 윤리·신뢰성 확보 및 디지털 권리장전 기반의 규범 정립"
    ],
    impact: "국민 누구나 AI의 혜택을 편리하게 누리고, 중소기업도 적은 비용으로 디지털 전환을 이룰 수 있습니다.",
    tags: ["AI", "인공지능", "디지털전환", "바우처"]
  },
  {
    id: "digital-inclusion",
    category: "ai",
    categoryLabel: "AI·디지털",
    title: "전 국민 디지털 포용 및 역량 강화",
    summary: "고령층·장애인·농어촌 주민 등 누구나 디지털 사회에서 소외되지 않도록 지원합니다.",
    points: [
      "생활 밀착형 '디지털 배움터' 운영 및 맞춤형 방문 교육",
      "고령층·장애인을 위한 키오스크·모바일 앱 접근성 개선",
      "취약계층 대상 스마트기기 및 통신 이용 지원"
    ],
    impact: "디지털 격차를 해소해 모든 국민이 키오스크, 모바일 금융, 공공서비스를 불편 없이 이용할 수 있습니다.",
    tags: ["디지털배움터", "디지털포용", "접근성", "교육"]
  },
  {
    id: "telecom-welfare",
    category: "telecom",
    categoryLabel: "통신·전파·보안",
    title: "초고속 네트워크 고도화 및 가계통신비 완화",
    summary: "5G·6G 통신 인프라를 고도화하고 공정한 시장 경쟁을 통해 국민 통신비 부담을 낮춥니다.",
    points: [
      "농어촌·도서벽지 포함 전국 단위 초고속 통신망 품질 개선",
      "중저가 요금제 다양화 및 알뜰폰(MVNO) 경쟁력 강화",
      "차세대 6G 및 저궤도 위성통신 핵심 기술 선도"
    ],
    impact: "전국 어디서나 빠르고 끊김 없는 통신을 이용하며, 합리적인 요금 선택으로 가계 부담을 줄일 수 있습니다.",
    tags: ["통신비", "5G", "6G", "알뜰폰", "네트워크"]
  },
  {
    id: "cyber-security",
    category: "telecom",
    categoryLabel: "통신·전파·보안",
    title: "사이버 보안 강화 및 디지털 재난 예방",
    summary: "지능화되는 사이버 위협과 통신 장애로부터 국민의 일상과 국가 기반시설을 보호합니다.",
    points: [
      "보이스피싱·스미싱 등 민생 침해 디지털 범죄 예방 및 차단",
      "중소기업 정보보호 지원 및 사이버 침해사고 신속 대응",
      "데이터센터·통신망 등 디지털 핵심 인프라 안전관리 강화"
    ],
    impact: "국민이 안심하고 인터넷·금융·통신 서비스를 이용할 수 있는 안전한 디지털 환경을 제공합니다.",
    tags: ["사이버보안", "스미싱", "보이스피싱", "디지털안전"]
  },
  {
    id: "quantum-bio",
    category: "future",
    categoryLabel: "미래원천·우주",
    title: "양자과학기술 및 첨단바이오 원천기술 확보",
    summary: "미래 게임체인저로 불리는 양자컴퓨팅·양자통신과 첨단바이오 분야의 기술 주권을 확보합니다.",
    points: [
      "양자컴퓨터·양자암호통신 등 핵심 원천기술 개발 및 실증",
      "합성생물학·디지털 헬스케어 등 첨단바이오 융합 연구 지원",
      "글로벌 선도 연구기관과의 국제 공동연구 네트워크 구축"
    ],
    impact: "난치병 극복, 초고속 연산, 해킹 불가능한 통신 등 미래 사회의 혁신적 변화를 앞당깁니다.",
    tags: ["양자기술", "첨단바이오", "미래기술", "원천기술"]
  },
  {
    id: "space-nuclear",
    category: "future",
    categoryLabel: "미래원천·우주",
    title: "우주·원자력 등 거대과학 기술 협력",
    summary: "우주항공청 등 관계기관과 협력해 우주 기술과 차세대 원자력·핵융합 연구를 뒷받침합니다.",
    points: [
      "위성통신·우주탐사 기반 기초·원천 연구 지원",
      "소형모듈원자로(SMR) 등 차세대 원자력 안전·혁신 기술 개발",
      "인공태양(핵융합) 등 미래 청정에너지 원천기술 연구"
    ],
    impact: "기후위기 대응을 위한 차세대 청정에너지와 우주 시대 신산업 기반을 마련합니다.",
    tags: ["우주", "원자력", "핵융합", "청정에너지"]
  }
];

const dutyGrid = document.getElementById("dutyGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const searchClearBtn = document.getElementById("searchClearBtn");
const tabButtons = document.querySelectorAll(".tab-btn");

const modal = document.getElementById("dutyModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalSummary = document.getElementById("modalSummary");
const modalPoints = document.getElementById("modalPoints");
const modalImpact = document.getElementById("modalImpact");
const modalTags = document.getElementById("modalTags");

let activeCategory = "all";
let searchQuery = "";

function renderDuties() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = duties.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    if (!matchCategory) return false;
    if (!query) return true;

    const haystack = [
      item.title,
      item.summary,
      item.categoryLabel,
      item.impact,
      ...item.points,
      ...item.tags
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  dutyGrid.innerHTML = "";
  emptyState.hidden = filtered.length > 0;

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "duty-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `${item.title} 자세히 보기`);

    card.innerHTML = `
      <div>
        <span class="duty-badge">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </div>
      <span class="duty-more">자세히 보기 →</span>
    `;

    card.addEventListener("click", () => openModal(item));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(item);
      }
    });

    dutyGrid.appendChild(card);
  });
}

function openModal(item) {
  modalBadge.textContent = item.categoryLabel;
  modalTitle.textContent = item.title;
  modalSummary.textContent = item.summary;
  modalImpact.textContent = item.impact;

  modalPoints.innerHTML = "";
  item.points.forEach((point) => {
    const li = document.createElement("li");
    li.textContent = point;
    modalPoints.appendChild(li);
  });

  modalTags.innerHTML = "";
  item.tags.forEach((tag) => {
    const span = document.createElement("span");
    span.className = "modal-tag";
    span.textContent = `#${tag}`;
    modalTags.appendChild(span);
  });

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modalCloseBtn.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeCategory = btn.dataset.category;
    renderDuties();
  });
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  searchClearBtn.hidden = searchQuery.length === 0;
  renderDuties();
});

searchClearBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  searchClearBtn.hidden = true;
  renderDuties();
  searchInput.focus();
});

modalCloseBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

// FAQ 아코디언
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector(".faq-icon");

    btn.setAttribute("aria-expanded", String(!expanded));
    answer.hidden = expanded;
    icon.textContent = expanded ? "+" : "−";
  });
});

// 모바일 메뉴 토글
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mainNav = document.getElementById("mainNav");

mobileMenuBtn.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  });
});

renderDuties();
