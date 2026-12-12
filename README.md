# Flowly — SaaS 랜딩 페이지

가상의 협업 도구 **Flowly**를 소개하는 SaaS 랜딩 페이지입니다.
프레임워크 없이 **Vite + Vanilla TypeScript + Tailwind CSS v4**만으로 구성했으며, 다크 네이비 배경에 바이올렛·틸 그라디언트를 사용한 디자인입니다.

![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

**데모:** https://garliccoding.github.io/landing-tailwind/ · 스크린샷: _(추가 예정)_

## 주요 기능

- **반응형 내비게이션** — 스크롤 시 고정되는 상단 바, 모바일 햄버거 메뉴(`aria-expanded`, Esc로 닫기)
- **요금제 월간/연간 토글** — 연간 결제 시 20% 할인 가격을 타입이 지정된 데이터로부터 다시 렌더링
- **고객 후기 캐러셀** — 자동 재생, 마우스 호버·포커스 시 일시정지, 점 내비게이션, 좌우 화살표 키 이동, 재생/정지 버튼
- **FAQ 아코디언** — `button` + `aria-expanded` / `aria-controls` 기반의 접근성 있는 구조, 부드러운 펼침 애니메이션
- **이메일 신청 폼** — 클라이언트 측 유효성 검사, 오류 메시지(`aria-invalid`), 성공 토스트 알림
- **다크/라이트 테마** — 최초에는 시스템 설정(`prefers-color-scheme`)을 따르고, 선택한 테마는 `localStorage`에 저장
- **스크롤 리빌 애니메이션** — `IntersectionObserver` 사용, `prefers-reduced-motion` 설정 시 애니메이션 비활성화
- **디자인 토큰** — CSS의 `@theme`로 색상·반경·애니메이션 토큰을 정의하고 Tailwind 유틸리티로 사용

## 기술 스택

| 구분 | 사용 기술 |
| --- | --- |
| 빌드 도구 | [Vite](https://vite.dev/) |
| 언어 | TypeScript (strict 모드) |
| 스타일 | [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite` 플러그인) |
| 배포 | GitHub Actions + GitHub Pages |

## 폴더 구조

```
landing-tailwind/
├── .github/workflows/deploy.yml   # GitHub Pages 배포 워크플로우
├── public/
│   └── favicon.svg
├── src/
│   ├── main.ts        # 진입점: 각 모듈 초기화
│   ├── style.css      # Tailwind 임포트, @theme 디자인 토큰, 공용 컴포넌트 클래스
│   ├── data.ts        # 기능·요금제·후기·FAQ 콘텐츠와 타입 정의
│   ├── utils.ts       # DOM 헬퍼, HTML 이스케이프, 모션 설정 감지
│   ├── theme.ts       # 다크/라이트 테마 전환
│   ├── nav.ts         # 모바일 메뉴, 스크롤 그림자
│   ├── features.ts    # 기능 카드 렌더링
│   ├── pricing.ts     # 요금제 렌더링 및 월간/연간 토글
│   ├── carousel.ts    # 고객 후기 캐러셀
│   ├── faq.ts         # FAQ 아코디언
│   ├── signup.ts      # 이메일 신청 폼 검증 및 토스트
│   └── reveal.ts      # 스크롤 리빌 애니메이션
├── index.html
├── vite.config.ts
├── tsconfig.json
├── package.json
└── LICENSE
```

## 실행 방법

Node.js 20 이상이 필요합니다.

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:5173)
npm run dev

# 타입 검사
npm run typecheck

# 프로덕션 빌드 (dist/ 폴더 생성)
npm run build

# 빌드 결과 미리보기
npm run preview
```

## 배포

`main` 브랜치에 푸시하면 GitHub Actions가 자동으로 빌드하여 GitHub Pages에 배포합니다.

1. 이 저장소를 GitHub에 올립니다.
2. 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 설정합니다.
3. `main` 브랜치에 푸시하면 `.github/workflows/deploy.yml`이 실행되어 `dist` 폴더가 배포됩니다.

`vite.config.ts`에 `base: './'`가 설정되어 있어 `https://<사용자명>.github.io/<저장소명>/` 같은 하위 경로에서도 그대로 동작합니다.

## 라이선스

[MIT](./LICENSE)
