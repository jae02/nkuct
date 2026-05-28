export const SITE_CONFIG = {
  name: 'NK UCT',
  nameKo: '엔케이UCT',
  fullName: 'NK UCT Co., Ltd.',
  tagline: '반도체 생산라인의 화재를 0.3초 만에 감지합니다.',
  taglineEn: 'Detecting semiconductor fab fires in 0.3 seconds.',
  url: 'https://nkuct.co.kr',
  contact: {
    phone: '031-000-0000',
    email: 'info@nkuct.co.kr',
    address: '경기도 화성시 동탄첨단산업1로 00',
  },
} as const;

export const NAV_ITEMS = [
  {
    label: '회사소개',
    labelEn: 'Company',
    href: '/company',
    children: [
      { label: 'CEO 인사말', href: '/company#ceo' },
      { label: '회사 연혁', href: '/company#history' },
      { label: '파트너십', href: '/company#partners' },
      { label: '인증 현황', href: '/company#certifications' },
    ],
  },
  {
    label: '솔루션',
    labelEn: 'Solutions',
    href: '/solutions',
    children: [
      { label: '반도체 장비 소화', href: '/solutions/semiconductor' },
      { label: '디스플레이 라인', href: '/solutions/display' },
      { label: 'ESS 화재 방호', href: '/solutions/ess' },
      { label: '클린룸 통합 방재', href: '/solutions/cleanroom' },
      { label: '배기덕트 소화', href: '/solutions/exhaust' },
    ],
  },
  {
    label: '제품',
    labelEn: 'Products',
    href: '/products',
    children: [
      { label: '자동소화설비', href: '/products?category=suppression' },
      { label: '화염감지기', href: '/products?category=flame-detector' },
      { label: '열감지기', href: '/products?category=heat-detector' },
      { label: '제어반', href: '/products?category=control-panel' },
      { label: '소화약제', href: '/products?category=agent' },
    ],
  },
  {
    label: '납품실적',
    labelEn: 'References',
    href: '/references',
  },
  {
    label: '고객지원',
    labelEn: 'Support',
    href: '/support',
    children: [
      { label: '기술 문의', href: '/support/contact' },
      { label: '견적 요청', href: '/support/contact?type=rfq' },
      { label: '자료 다운로드', href: '/support/downloads' },
    ],
  },
] as const;

export const APPLICATION_LABELS: Record<string, string> = {
  semiconductor: '반도체',
  display: '디스플레이',
  ess: 'ESS',
  cleanroom: '클린룸',
  exhaust: '배기덕트',
} as const;

export const CATEGORY_LABELS: Record<string, string> = {
  suppression: '자동소화설비',
  'flame-detector': '화염감지기',
  'heat-detector': '열감지기',
  'control-panel': '제어반',
  agent: '소화약제',
} as const;

export const CERTIFICATION_LABELS: Record<string, { label: string; color: string }> = {
  FM: { label: 'FM Approved', color: 'badge-fm' },
  KFI: { label: 'KFI 인정', color: 'badge-kfi' },
  UL: { label: 'UL Listed', color: 'badge-ul' },
} as const;
