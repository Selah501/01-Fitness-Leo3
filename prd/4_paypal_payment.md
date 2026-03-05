# PRD 4: PayPal Payment Integration (01-Fitness-Leo3)

## 1. 개요
21일 스쿼트 챌린지의 수익화를 위한 PayPal 결제 시스템 및 비즈니스 모델을 정의한다.

## 2. 비즈니스 모델
- **상품명**: Leo's 21-Day Elite Challenge
- **가격**: $14.99 (일회성 결제)
- **혜택**: 
  - 광고 제거 (MVP에는 광고 없으나 정책상 명시)
  - 레오의 프리미엄 코칭 음성/모션 잠금 해제
  - 21일 완료 후 스페셜 NFT 스타일 인증서 발급 (고도화 비전)
  - 상세 데이터 리포트 제공

## 3. PayPal Integration 전략
- **환경**: PayPal Sandbox (개발/테스트용)
- **SDK**: `@paypal/react-paypal-js` 활용
- **흐름**:
  1. 사용자가 결제 화면에서 [구매하기] 버튼 클릭.
  2. PayPal 버튼 렌더링 (Smart Payment Buttons).
  3. 결제 승인(`onApprove`) 시 Firebase Firestore의 `users[uid].isPremium` 필드를 `true`로 업데이트.
  4. 결제 완료 완료 페이지로 리다이렉트 및 레오의 축하 메시지.

## 4. 보안 및 검증
- 클라이언트 단의 상태 업데이트 후, 웹훅(Webhook) 또는 Firebase Functions를 통한 서버 측 검증 권장 (MVP 이후 단계).
- Sandbox 자격 증명: `credentials.env`의 정보를 시크릿으로 관리하여 사용.

## 5. ROI 및 분석 (Lean 리서치 기반)
- PWA를 통한 수수료 30% 절감 (Apple/Google 비종속).
- $14.99는 글로벌 홈트레이닝 앱의 평균 구독료 대비 경쟁력 있는 가격대임.
- 초기 1,000명의 'True Fans' 확보를 목표로 하는 Lean Startup 전략 고수.
