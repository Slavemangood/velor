/* VÉLOR 콘텐츠 관리
 * 글자와 사진은 이 파일에서 바꿉니다. 경로는 index.html 기준입니다.
 * 상품 배열 순서 = 메인 슬라이드와 상품 카드 순서. id는 영문으로 고유하게 지정합니다.
 * 공개 안내 페이지만 관리합니다. 회원용 일정과 전용 혜택 원문은 등록하지 마세요.
 */
window.TOUR = {
  brand: {
    name: "VÉLOR",
    logo: "assets/images/velor.svg",
    showName: true, // 글자가 포함된 통짜 로고를 쓴다면 false
    subtitle: "베트남 프라이빗 투어",
    chatUrl: "", // 상담용 https 주소가 있으면 입력. 비워두면 문의 문구 복사만 제공
    preview: true
  },
  // 각 상품의 options에 아래 id별로 숙소, 전용 차량, 클럽 테이블, 다이닝을 등록합니다.
  tiers: [
    { id: "gold", name: "Gold", visits: "1~2회", service: "공항 픽업 및 테이블 예약" },
    { id: "platinum", name: "Platinum", visits: "3~5회", service: "선호 좌석 우선 요청 · 심야 차량 대기" },
    { id: "black", name: "Black", visits: "6회 이상", service: "전담 컨시어지 · 단독 파티 기획" }
  ],
  // 등급 안내 문구입니다. 실제 회원 정보나 결제 기록은 저장하지 않습니다.
  membership: {
    basis: "회원 등급은 누적 결제금액과 이용 횟수에 따라 정해집니다.",
    visits: "한 번의 여행은 결제 건수와 관계없이 1회로 계산합니다.",
    amount: "{brand}에 결제한 패키지 대금과 여행 중 추가 결제분을 합산합니다. 팁은 제외합니다."
  },
  // gallery의 첫 장이 상품 카드 표지입니다. src와 caption을 한 줄씩 추가하면 사진 수가 자동으로 바뀝니다.
  packages: [
    {
      id: "danang", nights: 3,
      city: "다낭", cityEn: "Da Nang",
      name: "다낭 선셋 풀파티",
      title: ["Sunset", "Pool Party"],
      headline: "다낭의 오후는 미케 해변에서, 밤은 비치 클럽에서.",
      hero: "assets/images/pool-sunset.webp", focus: "68%", mobileHeight: "74%",
      logo: "", label: "BEACH PARTY",
      gallery: [
        { src: "assets/images/pool-party.webp", caption: "오션뷰 풀파티" },
        { src: "assets/images/coast-drive.webp", caption: "해안 드라이브" },
        { src: "assets/images/my-khe.webp", caption: "미케 해변 투어" },
        { src: "assets/images/beach-sunset.webp", caption: "선셋 칵테일" },
        { src: "assets/images/pool-sunset.webp", caption: "선셋 풀사이드 파티", focus: "78%" },
        { src: "assets/images/beach-night.webp", caption: "비치 클럽 DJ 스테이지" },
        { src: "assets/images/danang.webp", caption: "독채 풀빌라", focus: "70%" }
      ],
      highlights: "해안 드라이브 · 선셋 풀파티 · 비치 클럽",
      options: {
        gold:     { stay: "미케 비치 디럭스룸", ride: "전용 세단", table: "비치 클럽 라운지석", dining: "해변 그릴 디너" },
        platinum: { stay: "오션뷰 스위트", ride: "프리미엄 밴", table: "풀사이드 VIP 테이블", dining: "오션뷰 코스 디너" },
        black:    { stay: "독채 풀빌라", ride: "전용 기사와 리무진 밴", table: "무대 앞 단독 카바나", dining: "풀빌라 셰프 디너" }
      },
      summary: "미케 해변을 따라 드라이브한 뒤 해 질 무렵 풀파티를 즐깁니다. 밤에는 일행을 위해 미리 자리를 잡아 둔 비치 클럽으로 옮깁니다."
    },
    {
      id: "saigon", nights: 2,
      city: "호치민", cityEn: "Ho Chi Minh City",
      name: "사이공 VIP 나이트",
      title: ["Saigon", "After Dark"],
      headline: "사이공강이 내려다보이는 루프톱에서 첫 잔을.",
      hero: "assets/images/saigon.webp", focus: "70%",
      logo: "", label: "CITY NIGHT",
      gallery: [
        { src: "assets/images/rooftop-party.webp", caption: "루프톱 파티" },
        { src: "assets/images/dj.webp", caption: "클럽 메인 스테이지" },
        { src: "assets/images/saigon.webp", caption: "프라이빗 VIP 테이블", focus: "85%" },
        { src: "assets/images/suite.webp", caption: "시티뷰 스위트" },
        { src: "assets/images/skyline.webp", caption: "사이공강 야경" },
        { src: "assets/images/steak.webp", caption: "스테이크 코스 디너" },
        { src: "assets/images/dining.webp", caption: "프라이빗 다이닝 룸" }
      ],
      highlights: "루프톱 파티 · VIP 클럽 · 사이공강 야경",
      options: {
        gold:     { stay: "시티뷰 디럭스룸", ride: "전용 세단", table: "클럽 라운지 테이블", dining: "스테이크 디너" },
        platinum: { stay: "리버뷰 스위트", ride: "프리미엄 대형 세단", table: "메인 플로어 VIP석", dining: "루프톱 코스 디너" },
        black:    { stay: "펜트하우스 스위트", ride: "전용 기사와 리무진 밴", table: "DJ 부스 앞 전용석", dining: "프라이빗 룸 오마카세" }
      },
      summary: "저녁 식사를 마치실 때쯤 전용 차량이 레스토랑 앞에서 기다립니다. 그날 밤 들를 클럽은 평소 즐겨 듣는 음악에 맞춰 추천해 드립니다."
    },
    {
      id: "nhatrang", nights: 3,
      city: "나트랑", cityEn: "Nha Trang",
      name: "나트랑 프라이빗 요트",
      title: ["Private", "Yacht Club"],
      headline: "나트랑의 노을을 우리만의 요트에서.",
      hero: "assets/images/yacht.webp", focus: "84%", mobileHeight: "59%",
      logo: "", label: "YACHT CLUB",
      gallery: [
        { src: "assets/images/yacht.webp", caption: "나트랑 프라이빗 요트", focus: "90%" },
        { src: "assets/images/yacht-party.webp", caption: "선셋 요트 파티" },
        { src: "assets/images/islands.webp", caption: "스피드보트 아일랜드 투어" },
        { src: "assets/images/ocean-villa.webp", caption: "오션프런트 풀빌라" },
        { src: "assets/images/lobster.webp", caption: "해변 랍스터 디너" },
        { src: "assets/images/jazz.webp", caption: "라이브 재즈 라운지" },
        { src: "assets/images/chauffeur.webp", caption: "전용 차량 픽업" }
      ],
      highlights: "선셋 요트 · 아일랜드 투어 · 재즈 라운지",
      options: {
        gold:     { stay: "오션뷰 디럭스룸", ride: "전용 세단", table: "비치 클럽 테라스석", dining: "시푸드 그릴 디너" },
        platinum: { stay: "풀 액세스 스위트", ride: "프리미엄 SUV", table: "오션뷰 VIP 테이블", dining: "해변 랍스터 디너" },
        black:    { stay: "오션프런트 풀빌라", ride: "전용 기사와 리무진 밴", table: "해변 단독 카바나", dining: "전용 해변 셰프 디너" }
      },
      summary: "오후에 요트를 타고 나가 해가 질 때까지 바다에 머뭅니다. 선착장으로 돌아와 해변에서 저녁을 먹고, 비치 클럽과 재즈 라운지에 들릅니다."
    }
  ],
  terms: {
    guide: "현지 가이드 동행", // 모든 도시와 등급에 공통으로 제공하는 안내 서비스
    notice: "여행 날짜와 인원을 알려주시면 예약 가능한 객실과 차량, 테이블을 안내해 드립니다.",
    excludes: "항공권과 여행자 보험, 주류, 일정에 없는 식사는 별도입니다."
  },
  services: [
    {
      en: "Nightlife", title: "클럽과 VIP 테이블",
      text: "무대 앞자리를 좋아하시나요, 대화하기 좋은 라운지석이 편하신가요? 좋아하는 음악과 자리까지 고려해 클럽을 추천해 드립니다.",
      image: "assets/images/nightclub.webp"
    },
    {
      en: "Chauffeur", title: "공항 픽업과 전용 차량",
      text: "도착 시간에 맞춰 공항으로 모시러 갑니다. 늦은 밤 클럽에서 숙소로 돌아오실 때도 전용 차량을 이용하실 수 있습니다.",
      image: "assets/images/chauffeur.webp"
    },
    {
      en: "Private Stay", title: "호텔 스위트와 독채 풀빌라",
      text: "밤늦게 이동하기 편한 도심 호텔이나 일행끼리 지낼 수 있는 독채 풀빌라를 추천해 드립니다. 필요한 침실 수를 미리 알려주세요.",
      image: "assets/images/suite.webp"
    },
    {
      en: "Fine Dining", title: "프라이빗 다이닝",
      text: "해변에 테이블을 예약해 드리거나 풀빌라로 셰프를 모십니다. 원하시는 메뉴나 드시지 못하는 음식은 미리 알려주세요.",
      image: "assets/images/dining.webp"
    }
  ],
  steps: [
    ["일정 문의", "가고 싶은 도시와 여행 날짜, 인원을 알려주세요."],
    ["일정 상담", "담당자와 함께 숙소와 차량, 클럽 좌석을 고릅니다."],
    ["예약 확정", "일정표와 예약·취소 조건을 확인하신 뒤 예약을 확정합니다."],
    ["공항 픽업", "도착 시간에 맞춰 전용 기사가 공항에서 기다립니다."]
  ],
  faq: [
    ["등급에 따라 여행지가 달라지나요?", "모든 등급에서 다낭, 호치민, 나트랑을 선택하실 수 있습니다. 현지 가이드 동행은 공통이며, 숙소와 차량, 클럽 테이블, 식사와 세부 서비스가 등급에 따라 달라집니다."],
    ["일정표와 회원 혜택은 어디서 확인하나요?", "상담 담당자가 회원 등급을 확인한 뒤 일정표와 혜택을 따로 안내해 드립니다."],
    ["다른 팀과 함께 다니나요?", "차량과 객실, 예약한 테이블은 일행만 이용합니다. 나트랑 요트도 단독으로 빌립니다. 풀파티와 클럽, 레스토랑의 공용 공간은 다른 손님과 함께 이용합니다."],
    ["두 명이나 여섯 명도 예약할 수 있나요?", "네. 일행 수와 필요한 객실 수를 알려주시면 인원에 맞는 차량과 테이블까지 함께 알아봐 드립니다."],
    ["클럽 테이블에 주류도 포함되나요?", "주류는 별도입니다. 클럽마다 테이블 예약에 필요한 주문 조건이 달라 예약 전에 안내해 드립니다."],
    ["클럽 방문 전 준비할 것이 있나요?", "클럽 일정은 성인만 참여할 수 있습니다. 신분증을 지참해 주세요. 입장 연령과 복장 규정은 방문할 클럽에 맞춰 안내해 드립니다."],
    ["일정 변경이나 취소는 어떻게 하나요?", "예약 담당자에게 연락해 주세요. 숙소와 클럽마다 변경 기한과 취소 조건이 달라 예약 전에 각각 안내해 드립니다."]
  ]
};
