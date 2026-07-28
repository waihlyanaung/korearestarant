export const brand = {
  name: '소담',
  tagline: '정성으로 차린 한국 식탁',
  phone: '+82-2-555-0188',
  email: 'hello@sodam-dining.com',
  hours: '매일 11:30 – 22:00 (라스트오더 21:30)',
}



export const menuCategories = [
  {
    id: 'grill',
    name: '구이',
    items: [
      {
        name: '한우 등심',
        desc: '1++ 등급 · 100g',
        price: 48000,
      },
      {
        name: '한우 갈비살',
        desc: '숙성 갈비살 · 150g',
        price: 42000,
      },
      {
        name: '삼겹살',
        desc: '두툼한 생 삼겹 · 180g',
        price: 18000,
      },
      {
        name: '목살',
        desc: '제주 흑돼지 · 180g',
        price: 19000,
      },
      {
        name: '엘에이 갈비',
        desc: '특제 양념 · 250g',
        price: 32000,
      },
      {
        name: '양념 불고기',
        desc: '소담 특제 소스',
        price: 22000,
      },
    ],
  },
  {
    id: 'stew',
    name: '찌개·전골',
    items: [
      {
        name: '김치찌개',
        desc: '묵은지 · 돼지고기',
        price: 12000,
      },
      {
        name: '된장찌개',
        desc: '집된장 · 두부 · 호박',
        price: 11000,
      },
      {
        name: '순두부찌개',
        desc: '해물 또는 고기',
        price: 13000,
      },
      {
        name: '부대찌개',
        desc: '2인 기준',
        price: 28000,
      },
      {
        name: '소고기 버섯전골',
        desc: '2–3인',
        price: 48000,
      },
      {
        name: '해물 순두부 전골',
        desc: '2–3인',
        price: 52000,
      },
    ],
  },
  {
    id: 'set',
    name: '한상',
    items: [
      {
        name: '소담 한정식',
        desc: '제철 반찬 12첩',
        price: 58000,
      },
      {
        name: '불고기 정식',
        desc: '밥 · 국 · 반찬',
        price: 28000,
      },
      {
        name: '갈비찜 정식',
        desc: '부드러운 소갈비찜',
        price: 38000,
      },
      {
        name: '비빔밥 정식',
        desc: '돌솥 · 고추장',
        price: 16000,
      },
      {
        name: '가족 한상 (4인)',
        desc: '구이 · 찌개 · 전 · 후식',
        price: 168000,
      },
    ],
  },
  {
    id: 'rice',
    name: '밥·면',
    items: [
      {
        name: '돌솥비빔밥',
        desc: '야채 · 계란 · 고추장',
        price: 14000,
      },
      {
        name: '김치볶음밥',
        desc: '치즈 추가 가능',
        price: 12000,
      },
      {
        name: '잡채',
        desc: '당면 · 야채 · 소고기',
        price: 15000,
      },
      {
        name: '냉면',
        desc: '물냉면 / 비빔냉면',
        price: 13000,
      },
      {
        name: '잔치국수',
        desc: '멸치육수',
        price: 10000,
      },
      {
        name: '떡볶이',
        desc: '쌀떡 · 어묵',
        price: 9000,
      },
    ],
  },
  {
    id: 'sides',
    name: '안주·전',
    items: [
      {
        name: '파전',
        desc: '해물파전 / 김치전',
        price: 16000,
      },
      {
        name: '감자전',
        desc: '바삭한 감자채전',
        price: 12000,
      },
      {
        name: '계란찜',
        desc: '부드러운 계란찜',
        price: 8000,
      },
      {
        name: '된장찌개 추가',
        desc: '구이 코스용',
        price: 5000,
      },
      {
        name: '공기밥',
        desc: '직접 지은 밥',
        price: 2000,
      },
      {
        name: '배추김치',
        desc: '소담 담근 김치',
        price: 4000,
      },
    ],
  },
  {
    id: 'drinks',
    name: '음료·주류',
    items: [
      {
        name: '전통차',
        desc: '유자 · 생강 · 보리',
        price: 6000,
      },
      {
        name: '식혜 / 수정과',
        desc: '직접 만든 전통음료',
        price: 5000,
      },
      {
        name: '소주',
        desc: '참이슬 / 진로',
        price: 5000,
      },
      {
        name: '생맥주',
        desc: '500ml',
        price: 7000,
      },
      {
        name: '막걸리',
        desc: '서울장수 / 집막걸리',
        price: 8000,
      },
      {
        name: '복분자주',
        desc: '잔 / 병',
        price: 12000,
      },
    ],
  },
]

export const locations = [
  {
    id: 'cheongdam',
    city: '서울',
    name: '청담점',
    address: '서울특별시 강남구 도산대로 445',
    phone: '+82-2-555-0188',
    hours: '11:30 – 22:00',
    note: '본점 · 프라이빗 룸 운영',
  },
  {
    id: 'haeundae',
    city: '부산',
    name: '해운대점',
    address: '부산광역시 해운대구 해운대해변로 264',
    phone: '+82-51-555-0199',
    hours: '11:30 – 22:00',
    note: '오션뷰 다이닝',
  },
  {
    id: 'yangon',
    city: '양곤',
    name: '바한점',
    address: '미얀마 양곤 바한타운십 인야로드 42번지',
    phone: '+95-9-1234-5678',
    hours: '11:00 – 22:00',
    note: '미얀마 본점',
  },
]

export const formatPrice = (n) =>
  new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
    maximumFractionDigits: 0,
  }).format(n)
