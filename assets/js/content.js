/* VÉLOR 콘텐츠 관리
 * 글자와 사진은 이 파일에서 바꿉니다. 경로는 index.html 기준입니다.
 * 상품 배열 순서 = 메인 슬라이드와 상품 카드 순서. id는 영문으로 고유하게 지정합니다.
 * 공개 안내 페이지만 관리합니다. 회원용 일정과 전용 혜택 원문은 등록하지 마세요.
 * 알 수 없는 가격은 price: null 로 두세요. 금액은 원화 숫자만 입력합니다.
 */
window.TOUR = {
  brand: {
    name: "VÉLOR",
    logo: "assets/images/velor.svg",
    showName: true, // 글자가 포함된 통짜 로고를 쓴다면 false
    subtitle: "베트남 프라이빗 VIP 투어",
    chatUrl: "", // 상담용 https 주소가 있으면 입력. 비워두면 문의 문구 복사만 제공
    preview: true
  },
  // 낮은 등급부터 정렬합니다. 상위 등급 안내에는 하위 등급 상품도 표시합니다.
  tiers: [
    { id: "gold", name: "Gold", headline: "사이공의 밤, VIP 테이블에서",
      benefits: ["시티뷰 스위트와 루프톱 파티", "클럽 VIP 테이블과 심야 전용 차량"] },
    { id: "platinum", name: "Platinum", headline: "다낭 풀파티부터 비치 클럽까지",
      benefits: ["Gold 전 일정과 다낭 선셋 풀파티", "비치 클럽 VIP석과 독채 풀빌라 디너"] },
    { id: "black", name: "Black", headline: "일행만을 위한 나트랑 선셋 요트",
      benefits: ["Gold·Platinum 전 일정과 나트랑 전세 요트", "해변 랍스터 디너와 라이브 재즈 라운지"] }
  ],
  // gallery의 첫 장이 상품 카드 표지입니다. src와 caption을 한 줄씩 추가하면 사진 수가 자동으로 바뀝니다.
  packages: [
    {
      id: "danang", minTier: "platinum", nights: 3,
      city: "다낭", cityEn: "Da Nang",
      name: "다낭 선셋 풀파티",
      title: ["Sunset", "Pool Party"],
      headline: "해안 드라이브와 선셋 풀파티, 비치 클럽에서 보내는 다낭의 밤",
      hero: "assets/images/pool-sunset.webp", focus: "68%", mobileHeight: "74%",
      logo: "", label: "BEACH PARTY", price: 1690000,
      gallery: [
        { src: "assets/images/pool-party.webp", caption: "오션뷰 풀파티" },
        { src: "assets/images/coast-drive.webp", caption: "해안 드라이브" },
        { src: "assets/images/my-khe.webp", caption: "미케 해변 투어" },
        { src: "assets/images/beach-sunset.webp", caption: "선셋 칵테일" },
        { src: "assets/images/pool-sunset.webp", caption: "선셋 풀사이드 파티", focus: "78%" },
        { src: "assets/images/beach-night.webp", caption: "비치 클럽 DJ 스테이지" },
        { src: "assets/images/danang.webp", caption: "독채 풀빌라", focus: "70%" }
      ],
      stay: "독채 풀빌라 3박", nightlife: "풀파티 · 비치 클럽 VIP석",
      ride: "공항 왕복 · 해안 드라이브", extra: "빌라 셰프 디너 1회",
      summary: "전용 차량으로 미케 해변을 따라 달리고, 해 질 녘에는 오션뷰 풀파티를 즐깁니다. 밤에는 야자수 아래 비치 클럽에 일행만을 위한 VIP 테이블이 준비됩니다."
    },
    {
      id: "saigon", minTier: "gold", nights: 2,
      city: "호치민", cityEn: "Ho Chi Minh City",
      name: "사이공 VIP 나이트",
      title: ["Saigon", "After Dark"],
      headline: "도심의 스위트룸과 루프톱 파티, 호치민의 밤을 여는 VIP 클럽",
      hero: "assets/images/saigon.webp", focus: "70%",
      logo: "", label: "CITY NIGHT", price: 1290000,
      gallery: [
        { src: "assets/images/rooftop-party.webp", caption: "루프톱 이브닝 파티" },
        { src: "assets/images/dj.webp", caption: "클럽 메인 스테이지" },
        { src: "assets/images/saigon.webp", caption: "프라이빗 VIP 테이블", focus: "85%" },
        { src: "assets/images/suite.webp", caption: "시티뷰 스위트" },
        { src: "assets/images/skyline.webp", caption: "사이공강 야경" },
        { src: "assets/images/steak.webp", caption: "스테이크 코스 디너" },
        { src: "assets/images/dining.webp", caption: "프라이빗 다이닝 룸" }
      ],
      stay: "5성급 스위트 2박", nightlife: "클럽 VIP 테이블 2회",
      ride: "공항 왕복 · 심야 전용 차량", extra: "프라이빗 코스 디너 1회",
      summary: "사이공강의 불빛이 내려다보이는 루프톱에서 파티를 시작합니다. 일행을 위한 코스 요리를 맛보고, 밤이 깊어지면 클럽 메인 스테이지가 보이는 테이블로 안내합니다."
    },
    {
      id: "nhatrang", minTier: "black", nights: 3,
      city: "나트랑", cityEn: "Nha Trang",
      name: "나트랑 프라이빗 요트",
      title: ["Private", "Yacht Club"],
      headline: "우리만의 선셋 요트 파티, 바닷가에서 즐기는 랍스터 디너와 재즈",
      hero: "assets/images/yacht.webp", focus: "84%", mobileHeight: "59%",
      logo: "", label: "YACHT CLUB", price: 1890000,
      gallery: [
        { src: "assets/images/yacht.webp", caption: "나트랑 프라이빗 요트", focus: "90%" },
        { src: "assets/images/yacht-party.webp", caption: "선셋 요트 파티" },
        { src: "assets/images/islands.webp", caption: "스피드보트 아일랜드 투어" },
        { src: "assets/images/ocean-villa.webp", caption: "오션프런트 풀빌라" },
        { src: "assets/images/lobster.webp", caption: "비치프런트 랍스터 디너" },
        { src: "assets/images/jazz.webp", caption: "라이브 재즈 라운지" },
        { src: "assets/images/chauffeur.webp", caption: "전용 차량 픽업" }
      ],
      stay: "오션뷰 풀빌라 3박", nightlife: "선셋 요트 파티 · 재즈 라운지",
      ride: "공항 왕복 · 선착장 전용 차량", extra: "해변 랍스터 디너 1회",
      summary: "전세 요트를 타고 잔잔한 만을 따라 달립니다. 갑판에서 노을을 보고 돌아와 해변 테이블에서 랍스터를 즐기고, 라이브 재즈가 흐르는 라운지에서 밤을 마무리합니다."
    }
  ],
  terms: {
    basis: "4인 출발 기준 · 1인 예상가",
    excludes: "항공권, 여행자 보험, 주류 및 테이블 최소 주문액, 일정 외 식사와 개인 경비는 별도입니다.",
    notice: "테이블은 좌석 예약 기준입니다. 업장과 날짜별 최소 주문액은 예약 전 견적에서 확인해 주세요."
  },
  services: [
    {
      en: "Nightlife", title: "클럽 & VIP 테이블",
      text: "음악 취향과 일행 수에 맞춰 클럽과 좌석 구역을 고릅니다. 테이블 위치와 최소 주문 금액은 방문 전에 안내합니다.",
      image: "assets/images/nightclub.webp"
    },
    {
      en: "Chauffeur", title: "전용 차량 & 공항 픽업",
      text: "도착 항공편에 맞춘 공항 픽업부터 늦은 밤 숙소 복귀까지, 일행 수와 짐에 맞춰 차량과 이동 시간을 조율합니다.",
      image: "assets/images/chauffeur.webp"
    },
    {
      en: "Private Stay", title: "스위트 & 독채 풀빌라",
      text: "도심의 스위트룸과 프라이빗 풀빌라 중에서 고를 수 있습니다. 침실 수와 선호 지역을 알려주시면 객실 구성을 제안합니다.",
      image: "assets/images/suite.webp"
    },
    {
      en: "Fine Dining", title: "프라이빗 다이닝",
      text: "밤 일정이 시작되기 전, 일행만을 위한 다이닝 룸이나 빌라 셰프 디너를 준비합니다. 선호하는 메뉴와 식사 시간을 알려주세요.",
      image: "assets/images/dining.webp"
    }
  ],
  steps: [
    ["일정 문의", "희망 도시와 출발일, 인원수를 알려주세요."],
    ["맞춤 견적", "숙소와 클럽 좌석을 고르고 추가 비용을 확인합니다."],
    ["일정 확정", "예약 조건과 취소 규정을 확인한 후 일정을 확정합니다."],
    ["현지 픽업", "안내받은 미팅 장소에서 전용 기사와 만납니다."]
  ],
  faq: [
    ["멤버십 등급에 따라 어떤 상품을 이용할 수 있나요?", "멤버십에서 관심 등급을 누르면 이용할 수 있는 도시가 표시됩니다. 상위 등급은 하위 등급의 패키지도 이용할 수 있습니다. 도시 이름을 누르면 해당 상품 소개가 열립니다."],
    ["상세 일정과 회원 전용 혜택은 어디서 확인하나요?", "상품 소개에서 필요한 등급을 확인하세요. 일자별 일정표와 회원 전용 혜택은 담당자가 회원 등급을 확인한 뒤 개별 안내합니다. 현재 테스트 페이지에서는 문의 문구 복사까지 가능합니다."],
    ["다른 일행과 합류하나요?", "전용 차량과 숙소, 예약 테이블은 우리 일행만 이용합니다. 나트랑 요트도 단독 대여입니다. 풀파티와 클럽, 레스토랑의 공용 공간에는 다른 방문객도 함께합니다."],
    ["2명이나 6명도 이용할 수 있나요?", "네. 표시 금액은 4인 기준 예시입니다. 실제 인원에 따라 객실 수, 차량 크기, 테이블 구성이 달라지므로 인원별로 다시 견적을 안내합니다."],
    ["클럽에서 주문하는 주류도 포함되나요?", "VIP 테이블은 좌석 예약을 의미합니다. 주류와 업장별 최소 주문 금액은 별도이며, 날짜와 좌석에 따라 달라집니다. 견적에서 별도 비용을 확인해 주세요."],
    ["클럽 방문 전 준비할 것이 있나요?", "성인 전용 일정입니다. 입장 전 업장별 연령 기준과 드레스 코드, 본인 확인에 필요한 신분증을 확인해 주세요."],
    ["일정 변경이나 취소는 어떻게 하나요?", "숙소와 업장마다 변경 마감일과 취소 수수료가 다릅니다. 예약 확정 전에 제공되는 항목별 조건을 확인하고, 변경 희망 시 담당자에게 문의해 주세요."]
  ]
};
