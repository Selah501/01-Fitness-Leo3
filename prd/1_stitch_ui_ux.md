# PRD 1: Stitch UI/UX Design System (01-Fitness-Leo3)

## 1. 개요
글로벌 타겟의 PWA 기반 스쿼트 홈트레이닝 앱 '01-Fitness-Leo3'의 UI/UX 설계를 정의한다. 운동 중 가독성과 캐릭터 '레오'와의 상호작용을 극대화하는 데 초점을 맞춘다.

## 2. 디자인 아이덴티티
- **컨셉**: Energetic, Modern, Gamified
- **컬러 팔레트**:
  - Primary: Neon Orange (#FF6B35) - 역동성과 에너지 상징
  - Secondary: Vibrant Mint (#2EE779) - 성공, 건강, 긍정적 피드백
  - Background: Deep Charcoal (#1A1A1A) - 카메라 화면 대비 최적화 및 세련미
  - Accent: White (#FFFFFF) - 텍스트 가독성 확보
- **타이포그래피**: 
  - Font: **Lexend** (현대적, 원형의 부드러움) 또는 **Inter** (가독성 특화)
  - Heading: Bold (운동 중에도 숫자와 피드백이 한눈에 들어와야 함)

## 3. 핵심 화면 구성 (MVP 5화면)
### 1) Splash & Onboarding
- 캐릭터 '레오'가 등장하여 앱의 목적(21일 스쿼트 챌린지) 설명
- [챌린지 시작하기] 버튼 (게스트 로그인 자동 수행)

### 2) Dashboard (Leo's Home)
- 현재 레오의 상태(레벨, 감정) 시각화
- 챌린지 진척도 (21일 중 N일차 표시)
- [오늘의 운동 시작] 메인 버튼 (Floating Action Button 스타일)

### 3) Squat Workout (Main Action)
- 전체 화면 카메라 뷰 (MediaPipe 오버레이)
- 상단: 대형 텍스트로 현재 횟수 표시 (예: 12 / 20)
- 우측 하단: 레오 캐릭터가 투명 WebP/Lottie로 배치되어 실시간 자세 피드백 제공
- 하단: 운동 중단/종료 버튼 (Pause/Stop)

### 4) Workout Result & Reward
- 성공 시 축하 애니메이션 (레오가 기뻐함)
- 획득 경험치, 소모 칼로리, 정확도 요약
- [내일도 하기] 리마인더 설정 유도 (PWA 알림 권한)

### 5) Premium Payment (Upsell)
- 21일 마스터 챌린지 상세 및 혜택 설명
- $14.99 결제 버튼 (PayPal 통합)

## 4. Stitch MCP 제약 및 이미지 전략 (중요)
- **Stitch 제약**: Stitch는 텍스트 프롬프트만 처리하므로 캐릭터 이미지를 직접 볼 수 없음. 
- **임시 Placeholder**: Stitch UI 생성 시 레오 캐릭터가 들어갈 자리는 `[LEO_CHARACTER_PLACEHOLDER]`와 같은 텍스트 레이아웃으로 처리한다.
- **이미지 최적화 계획 (v0.9.6)**: 
  - 캐릭터 원본 폴더(`C:\dev\iB_2026\레오이미지`)의 이미지를 분석하여 `generate_image`로 앱 규격에 맞는 배경 제거(Transparent) WebP 생성.
  - 화면별 용도(온보딩용, 운동중 응원용, 결과 성공용)에 맞춰 3-4종의 변형 이미지 생성.
  - ⛔ **절대 원본 이미지를 코드에 직접 삽입하지 않고**, 최적화된 결과물만 사용한다.

## 5. 이미지 교체 매핑표 (Phase 3 참조)
| Stitch Placeholder | 실제 적용 이미지 | 생성 조건 (Prompt 지시어) |
|--------------------|----------------|--------------------------|
| [LEO_WELCOME] | leo_hero.webp | 친근하게 인사하는 레오, 고해상도, 투명 배경 |
| [LEO_ACTION] | leo_squat.webp | 함께 스쿼트 자세를 잡는 레오, 하단 배치용 |
| [LEO_SUCCESS] | leo_happy.webp | 화환을 쓰고 기뻐하는 레오, 축하 분위기 |
