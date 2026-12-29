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
    subtitle: "베트남 프라이빗 VIP 투어",
    chatUrl: "", // 상담용 https 주소가 있으면 입력. 비워두면 문의 문구 복사만 제공
    preview: true
  },
  // 각 상품의 options에 아래 id별로 숙소, 전용 차량, 클럽 테이블, 다이닝을 등록합니다.
  tiers: [
    { id: "gold", name: "Gold" },
    { id: "platinum", name: "Platinum" },
    { id: "black", name: "Black" }
  ],
  // gallery의 첫 장이 상품 카드 표지입니다. src와 caption을 한 줄씩 추가하면 사진 수가 자동으로 바뀝니다.
  packages: [
    {
      id: "danang", nights: 3,
      city: "다낭", cityEn: "Da Nang",
      name: "다낭 선셋 풀파티",
      title: ["Sunset", "Pool Party"],
      headline: "해안 드라이브와 선셋 풀파티, 비치 클럽에서 보내는 다낭의 밤",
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
        black:    { stay: "독채 풀빌라", ride: "쇼퍼 리무진 밴", table: "무대 앞 단독 카바나", dining: "빌라 전담 셰프 디너" }
      },
      summary: "미케 해변을 따라 드라이브를 즐기고 해 질 녘 오션뷰 풀파티에 합류합니다. 해가 지면 비치 클럽에서 일행만의 테이블로 안내합니다."
    },
    {
      id: "saigon", nights: 2,
      city: "호치민", cityEn: "Ho Chi Minh City",
      name: "사이공 VIP 나이트",
      title: ["Saigon", "After Dark"],
      headline: "도심의 야경과 루프톱 파티, 호치민의 밤을 여는 VIP 클럽",
      hero: "assets/images/saigon.webp", focus: "70%",
      logo: "", label: "CITY NIGHT",
      gallery: [
        { src: "assets/images/rooftop-party.webp", caption: "루프톱 이브닝 파티" },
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
        black:    { stay: "펜트하우스 스위트", ride: "쇼퍼 리무진 밴", table: "DJ 부스 앞 전용석", dining: "프라이빗 룸 오마카세" }
      },
      summary: "사이공강이 내려다보이는 루프톱에서 첫 잔을 즐깁니다. 도심에서 저녁을 보낸 뒤 전용 차량으로 클럽에 도착하면 예약한 테이블로 안내합니다."
    },
    {
      id: "nhatrang", nights: 3,
      city: "나트랑", cityEn: "Nha Trang",
      name: "나트랑 프라이빗 요트",
      title: ["Private", "Yacht Club"],
      headline: "우리만의 선셋 요트 파티, 바닷가에서 즐기는 디너와 라이브 재즈",
      hero: "assets/images/yacht.webp", focus: "84%", mobileHeight: "59%",
      logo: "", label: "YACHT CLUB",
      gallery: [
        { src: "assets/images/yacht.webp", caption: "나트랑 프라이빗 요트", focus: "90%" },
        { src: "assets/images/yacht-party.webp", caption: "선셋 요트 파티" },
        { src: "assets/images/islands.webp", caption: "스피드보트 아일랜드 투어" },
        { src: "assets/images/ocean-villa.webp", caption: "오션프런트 풀빌라" },
        { src: "assets/images/lobster.webp", caption: "비치프런트 랍스터 디너" },
        { src: "assets/images/jazz.webp", caption: "라이브 재즈 라운지" },
        { src: "assets/images/chauffeur.webp", caption: "전용 차량 픽업" }
      ],
      highlights: "선셋 요트 · 아일랜드 투어 · 재즈 라운지",
      options: {
        gold:     { stay: "오션뷰 디럭스룸", ride: "전용 세단", table: "비치 클럽 테라스석", dining: "시푸드 그릴 디너" },
        platinum: { stay: "풀 액세스 스위트", ride: "프리미엄 SUV", table: "오션뷰 VIP 테이블", dining: "해변 랍스터 디너" },
        black:    { stay: "오션프런트 풀빌라", ride: "쇼퍼 리무진 밴", table: "해변 단독 카바나", dining: "전용 해변 셰프 디너" }
      },
      summary: "전세 요트 갑판에서 노을을 감상하고 해변으로 돌아와 저녁을 즐깁니다. 비치 클럽의 열기와 재즈 라운지의 라이브 연주를 모두 경험합니다."
    }
  ],
  terms: {
    notice: "객실과 차종, 테이블 위치는 방문 날짜와 인원에 맞춰 개별 상담에서 확정합니다.",
    excludes: "항공권, 여행자 보험, 주류와 일정 외 식사는 포함되지 않습니다."
  },
  services: [
    {
      en: "Nightlife", title: "클럽 & VIP 테이블",
      text: "음악 취향과 일행 수에 맞춰 클럽과 좌석 구역을 고릅니다. 테이블 위치와 업장별 이용 조건을 방문 전에 안내합니다.",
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
    ["맞춤 구성", "숙소와 차량, 클럽 테이블을 취향에 맞춰 조율합니다."],
    ["일정 확정", "예약 조건과 취소 규정을 확인한 후 일정을 확정합니다."],
    ["현지 픽업", "안내받은 미팅 장소에서 전용 기사와 만납니다."]
  ],
  faq: [
    ["같은 도시에서 등급별로 무엇이 달라지나요?", "모든 도시에서 Gold, Platinum, Black의 서비스 구성을 미리 볼 수 있습니다. 도시별 여행 테마는 그대로 유지되며 숙소, 전용 차량, 클럽 테이블과 다이닝 구성이 달라집니다. 멤버십에서 등급 비교를 누르면 세 가지 구성을 한눈에 볼 수 있습니다."],
    ["상세 일정과 회원 전용 혜택은 어디서 확인하나요?", "일자별 일정표와 회원 전용 혜택은 담당자가 회원 등급을 확인한 뒤 개별 안내합니다. 현재 테스트 페이지에서는 문의 문구 복사까지 가능합니다."],
    ["다른 일행과 합류하나요?", "전용 차량과 숙소, 예약 테이블은 우리 일행만 이용합니다. 나트랑 요트도 단독 대여입니다. 풀파티와 클럽, 레스토랑의 공용 공간에는 다른 방문객도 함께합니다."],
    ["2명이나 6명도 이용할 수 있나요?", "네. 인원에 따라 객실 수와 차량 크기, 테이블 구성을 조정합니다. 상담 시 일행 수와 희망하는 객실 구성을 알려주세요."],
    ["클럽에서 주문하는 주류도 포함되나요?", "테이블은 좌석 예약 기준이며 주류는 포함되지 않습니다. 업장별 주문 조건은 방문 전에 따로 안내합니다."],
    ["클럽 방문 전 준비할 것이 있나요?", "성인 전용 일정입니다. 입장 전 업장별 연령 기준과 드레스 코드, 본인 확인에 필요한 신분증을 확인해 주세요."],
    ["일정 변경이나 취소는 어떻게 하나요?", "숙소와 업장마다 변경 마감일과 취소 조건이 다릅니다. 예약 확정 전에 제공되는 항목별 조건을 확인하고, 변경 희망 시 담당자에게 문의해 주세요."]
  ]
};
