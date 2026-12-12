// 페이지에 표시되는 모든 콘텐츠 데이터

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export type BillingCycle = 'monthly' | 'yearly';

export interface Plan {
  id: string;
  name: string;
  /** 월 기준 가격(원). null이면 '문의' */
  monthlyPrice: number | null;
  unit: string;
  description: string;
  features: readonly string[];
  cta: { label: string; href: string };
  popular?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** 연간 결제 할인율 */
export const YEARLY_DISCOUNT = 0.2;

export const logos: readonly string[] = ['ACME', 'Northwind', 'Globex', 'Initech', 'Umbrella'];

export const features: readonly Feature[] = [
  { icon: '⚡', title: '업무 자동화', description: '조건과 동작만 정하면 반복 작업이 알아서 처리됩니다.' },
  { icon: '📊', title: '실시간 대시보드', description: '프로젝트 진행 상황을 한눈에 확인하고 공유하세요.' },
  { icon: '🔗', title: '100+ 연동', description: '이미 쓰고 있는 도구와 클릭 몇 번으로 연결됩니다.' },
  { icon: '🔒', title: '엔터프라이즈 보안', description: 'SSO, 권한 관리, 감사 로그를 기본으로 제공합니다.' },
  { icon: '💬', title: '맥락 있는 대화', description: '업무 카드마다 댓글과 멘션으로 바로 소통하세요.' },
  { icon: '📱', title: '모바일 앱', description: 'iOS·Android 앱으로 어디서든 업무를 이어갑니다.' },
];

export const plans: readonly Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 0,
    unit: '월',
    description: '작은 팀을 위한 기본 기능',
    features: ['멤버 5명까지', '프로젝트 3개', '기본 연동'],
    cta: { label: '시작하기', href: '#signup' },
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 9900,
    unit: '인 · 월',
    description: '성장하는 팀을 위한 모든 기능',
    features: ['멤버 무제한', '프로젝트 무제한', '업무 자동화', '우선 지원'],
    cta: { label: '14일 무료 체험', href: '#signup' },
    popular: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: null,
    unit: '',
    description: '대규모 조직을 위한 맞춤 구성',
    features: ['SSO / SAML', '감사 로그', '전담 매니저'],
    cta: { label: '영업팀 문의', href: '#signup' },
  },
];

export const testimonials: readonly Testimonial[] = [
  {
    quote: '주간 보고서를 만드는 데 쓰던 반나절이 사라졌어요. 자동화 규칙 몇 개로 팀 전체의 리듬이 바뀌었습니다.',
    name: '김서연',
    role: '프로덕트 매니저 · Northwind',
    initials: '서연',
  },
  {
    quote: '메신저, 문서, 일정을 오가며 찾던 정보가 이제 한 화면에 있습니다. 온보딩도 하루면 충분했어요.',
    name: '박지훈',
    role: '엔지니어링 리드 · Globex',
    initials: '지훈',
  },
  {
    quote: '권한 관리와 감사 로그가 기본이라 보안팀 검토가 정말 빨리 끝났습니다. 도입 결정이 쉬웠어요.',
    name: '이하은',
    role: 'IT 운영 담당 · Initech',
    initials: '하은',
  },
  {
    quote: '모바일 앱 덕분에 현장에서도 바로 업무를 확인하고 처리합니다. 팀 커뮤니케이션 속도가 확실히 빨라졌어요.',
    name: '최민준',
    role: '운영 매니저 · ACME',
    initials: '민준',
  },
];

export const faqs: readonly FaqItem[] = [
  {
    question: '무료 체험 후 자동으로 결제되나요?',
    answer: '아니요. 체험 기간이 끝나면 Starter 요금제로 전환되며, 직접 업그레이드하기 전까지 결제되지 않습니다.',
  },
  {
    question: '데이터를 내보낼 수 있나요?',
    answer: '모든 데이터는 CSV와 JSON 형식으로 언제든지 내보낼 수 있습니다.',
  },
  {
    question: '요금제를 중간에 바꿀 수 있나요?',
    answer: '네. 변경 즉시 적용되며 남은 기간은 일할 계산됩니다.',
  },
  {
    question: '교육·비영리 할인이 있나요?',
    answer: '인증된 교육 기관과 비영리 단체는 Pro 요금제를 50% 할인된 가격에 이용할 수 있습니다.',
  },
  {
    question: '연간 결제는 얼마나 저렴한가요?',
    answer: '연간 결제를 선택하면 월 결제 대비 20% 할인된 가격으로 이용할 수 있으며, 금액은 1년 단위로 한 번에 청구됩니다.',
  },
];
