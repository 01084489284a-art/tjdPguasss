import { Restaurant, MenuItem, Review } from './types';

export const RESTAURANTS: Restaurant[] = [
  {
    id: 'jeongdon',
    name: '정돈',
    category: 'korean',
    description: '등심/안심 돈카츠, 소금 찍어 먹는 고품격 육질',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD5NgZXPjntCyNh72xxzAoLFFcs1kzjziLO-vtT3u3yWwkq1jNk9Acz_XNaXzExQDuTlMoTaCbZV92IpZT2sP6Hb9JiVxuqZ9G_9O0U-0PjmjiZ6p52n3PDjrY8uyxKdrr4-sfwCIw9mSfrlmXf2o3sCOX1bbeyWEIPWPy2kAAkBtRRHWUDu9iN4eK9jjXmk7opEKOw3EkbHjSJlFVjagoFAyuuE1gbO_bnZZQ3l05BrSal18ItrkkylxFFWNdEY-TBAKpMY4b_q4A',
    quote: '"인생 돈카츠, 웨이팅이 아깝지 않음"',
    topRated: true
  },
  {
    id: 'solsol',
    name: '솔솥',
    category: 'korean',
    description: '정갈하게 차려진 한 상, 깊은 풍미의 솥밥을 경험해보세요.',
    image: 'https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?auto=format&fit=crop&q=80&w=600',
    signature: '스테이크 솥밥'
  },
  {
    id: 'hohosikdang',
    name: '호호식당',
    category: 'japanese',
    description: '대학로에서 즐기는 고즈넉한 한옥 속 일본 가정식',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbzmuBcX9aBbyCmysYSl5CF_5bbGnE1vPxYwEGRjWh0iCiwr3FHLUoW7grJSiLydV67T5U7uJOMKc2DbGaxCzIuXAV2T5bxN_gA02TBqpYu1RJ6bJIQkxQz47niv3VqdTHDBscvDs7zKDzMNhC0o5ChrYFVlDqHIhfxT12rbxH2MyzeOz3hclM0in7o-yorza5V2aRbuTW_-6OQ9-qrT7A6TFVO9p3MhIh60IzXSZWk7OdRTTJgVNrCaXjLoyPOhGr-tVi3t6_Yfc',
    quote: '"분위기에 취하고 맛에 반함"',
    tags: ['#한옥맛집', '#데이트']
  },
  {
    id: 'butanchu',
    name: '부탄츄',
    category: 'japanese',
    description: '진한 육수의 깊은 맛, 내 입맛에 맞게 조절하세요.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDm6jehSR5cEXRCVQesLfc5Qyg3Ez_1ou2fiSwxg9cResYwUG2DOGaeJoAXV-Q8YZU8RzupGipMX4nqHtfuXJ4aClS0HJNsu4xaGJLc0j-dhef2bY1_UV1ni5gXugP0EGEHxNPDuKqMcNrCystB1mGeeldx7TmkMzDxFYntQAdef1fjHFjVYdgFAoB_qRmMO5Axq_p6s1p9cZNJdMUdklay7m1ScnsLaS6wOV20zXum2NKRRNfqfRU9LBoEyZ9y1Ynyp9LvUvsTcWI',
    signature: '라멘 커스터마이징 가능'
  },
  {
    id: 'jinachun',
    name: '진아춘',
    category: 'chinese',
    description: '1923년부터 시작된 전통의 맛, 자극적이지 않은 담백함이 특징입니다.',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600',
    extraInfo: 'SINCE 1923'
  },
  {
    id: 'manliseong',
    name: '만리성',
    category: 'chinese',
    description: '푸짐한 양과 시원한 국물, 정화예대생들의 든든한 한 끼를 책임집니다.',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=600',
    signature: '시그니처: 굴짬뽕'
  },
  {
    id: 'yijakdang',
    name: '이작당',
    category: 'western',
    description: '깻잎 페스토 파스타, 창의적인 퓨전 이탈리안',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsYMaLsVI0eaBZHC3d06ZjrmirG1e9oo2CyAwgXjIHKhGAj-YeiMoJnImhys-koZa_SBPdvDsRDRt1YaM5A4O8dZWwBgtCbQ4htn3czbilgvNVr49YJ3vW6tMEUS-ybNPTpxRyIZMXcVVV49Tg3u58juqbIDPITqJ3ldy3Xo3FsayKRc2xcDGZfMRBLJTJb0KGZHR4whmRCl6Ns7MEczkIPtqw4vL1MyNb_Gnnp4qX4I6YVELtwfBZM2zX68kNoYcA0CWXouKzg5o',
    quote: '"색다른 맛의 조화가 예술"',
    signature: '가성비 추천: 피터팬 스테이크'
  }
];

export const HO_HO_STORY = {
  title: 'Our Story',
  description: "혜화의 한적한 골목길, 70년 된 한옥을 정성스레 매만져 태어난 호호식당은 '좋을 호(好)' 자를 두 번 써서 즐거운 웃음이 끊이지 않는 곳이라는 의미를 담았습니다. 정갈한 일본 가정식의 매력과 한국 전통 건축의 따스함이 어우러진 공간에서 특별한 한 끼를 경험해보세요.",
  image: 'https://lh3.googleusercontent.com/aida/ADBb0uif2WgDBoGK1VqPN9s8pK5BrbnSgxtK_TWxp0DyNRpbkAeTdXbrMCRyOl4Nn_QSctP0zjiFBkqGPgK743EvnA6GcLK1Pra1ZQwC2kvdm3MO-Ca78dRVt6s2OYP4ipRnHZwmMqrNfPZVPNjfZoHLKCNZzc6-bjctleNpWucltf_aWU0uQVYgvFGcOAPCbcUJXXPE-jODmawr7V1cSTTJOftBFf_Mzfu9FhTUA9jP9LALPkh0ORE7XP-2_E4'
};

export const HO_HO_SIGNATURES: MenuItem[] = [
  {
    id: 'sakedon',
    name: 'Sake-don',
    koreanName: '사케동',
    description: '최상급 연어를 도톰하게 썰어 올린 호호식당의 베스트셀러 덮밥입니다.',
    price: 15000,
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uif2WgDBoGK1VqPN9s8pK5BrbnSgxtK_TWxp0DyNRpbkAeTdXbrMCRyOl4Nn_QSctP0zjiFBkqGPgK743EvnA6GcLK1Pra1ZQwC2kvdm3MO-Ca78dRVt6s2OYP4ipRnHZwmMqrNfPZVPNjfZoHLKCNZzc6-bjctleNpWucltf_aWU0uQVYgvFGcOAPCbcUJXXPE-jODmawr7V1cSTTJOftBFf_Mzfu9FhTUA9jP9LALPkh0ORE7XP-2_E4'
  },
  {
    id: 'unipasta',
    name: 'Uni Pasta',
    koreanName: '우니 파스타',
    description: '신선한 성게알의 풍미를 가득 담은 진하고 고소한 오일 파스타입니다.',
    price: 20000,
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'donteki',
    name: 'Donteki',
    koreanName: '돈테키 정식',
    description: '수비드 공법으로 조리하여 입안에서 녹는 부드러운 목살 스테이크 정식입니다.',
    price: 16000,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'gatsunabe',
    name: 'Gatsunabe',
    koreanName: '가츠나베 정식',
    description: '특제 쯔유에 보글보글 끓여낸 촉촉하고 따뜻한 돈카츠 전골입니다.',
    price: 14000,
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=400'
  }
];

export const HO_HO_REVIEWS: Review[] = [
  {
    quote: '"분위기가 너무 좋아서 소개팅 장소로 딱이에요. 한옥의 정취가 일식과 이렇게 잘 어울릴 줄 몰랐어요."',
    author: '정화예대 디자인학부 박OO'
  },
  {
    quote: '"연어가 정말 신선해요. 웨이팅이 조금 길었지만 입구 정원 구경하느라 시간 가는 줄 몰랐네요. 추천합니다."',
    author: '글로벌 캠퍼스 이OO'
  }
];

// Pre-select Menu Items for Reservation (from 3rd screenshot)
export const RESERVATION_PRESELECT_MENU: MenuItem[] = [
  {
    id: 'sakedon',
    name: 'Sake-don',
    koreanName: '사케동',
    description: 'Fresh salmon over premium rice.',
    price: 18000, // Pre-select shows ₩18,000 in screenshot 3!
    image: 'https://lh3.googleusercontent.com/aida/ADBb0uif2WgDBoGK1VqPN9s8pK5BrbnSgxtK_TWxp0DyNRpbkAeTdXbrMCRyOl4Nn_QSctP0zjiFBkqGPgK743EvnA6GcLK1Pra1ZQwC2kvdm3MO-Ca78dRVt6s2OYP4ipRnHZwmMqrNfPZVPNjfZoHLKCNZzc6-bjctleNpWucltf_aWU0uQVYgvFGcOAPCbcUJXXPE-jODmawr7V1cSTTJOftBFf_Mzfu9FhTUA9jP9LALPkh0ORE7XP-2_E4'
  },
  {
    id: 'unipasta',
    name: 'Uni Pasta',
    koreanName: '우니 파스타',
    description: 'Creamy sea urchin sauce pasta.',
    price: 28000, // ₩28,000 in screenshot 3!
    image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'tonkatsu',
    name: 'Tonkatsu',
    koreanName: '돈카츠',
    description: 'Crispy fried pork cutlet.',
    price: 15000, // ₩15,000 in screenshot 3!
    image: 'https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'katsunabe',
    name: 'Katsunabe-tei',
    koreanName: '가츠나베 정식',
    description: 'Classic pork cutlet stew.',
    price: 16000, // ₩16,000 in screenshot 3!
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=400'
  }
];
