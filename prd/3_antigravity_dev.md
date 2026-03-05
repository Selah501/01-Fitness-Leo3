# PRD 3: Anti-Gravity Development & MediaPipe (01-Fitness-Leo3)

## 1. 개요
브라우저 기반의 AI 스쿼트 인식 로직과 PWA 기술 스택을 활용한 프론트엔드 구현 전략을 정의한다.

## 2. Technology Stack
- **Framework**: Vite + React
- **PWA**: `vite-plugin-pwa` (Service Worker, Web Manifest, Offline support)
- **AI Core**: `@mediapipe/pose` 및 `@tensorflow/tfjs` (BlazePose 모델 사용)
- **State Management**: React Context 또는 간단한 Hook 기반 상태 관리
- **Deployment**: Firebase Hosting

## 3. MediaPipe 스쿼트 인식 로직 (Heuristic Algorithm)
- **모델**: BlazePose (33 Keypoints)
- **상태 정의**: 
  - `UP`: 똑바로 선 상태 (무릎 각도 > 160도)
  - `DOWN`: 충분히 앉은 상태 (무릎 각도 < 90도, 고관절 위치 < 무릎 위치)
- **카운팅**: `UP` -> `DOWN` -> `UP` 사이클이 완료될 때 +1 카운트. 
- **정확도 피드백**: 
  - "조금 더 깊게 앉으세요!" (무릎 각도 부족)
  - "허리를 세우세요!" (상체 기울기 분석)

## 4. PWA & Habit Formation (Fogg Model 반영)
- **Ability (마찰 감소)**: 설치 없이 즉시 실행. Service Worker를 통한 초고속 로딩.
- **Trigger**: Web Push API 또는 로컬 알림을 사용해 특정 시간(예: 오전 8시)에 챌린지 알림 전송.
- **Persistence**: IndexedDB (Firebase Offline)를 활용해 네트워크 불안정 시에도 운동 데이터 기록 가능.

## 5. 이미지 교체 및 구현 디테일
- **Generate Image 연동**: Stitch가 생성한 UI 에셋들을 `generate_image` 결과물로 동적 교체.
- **Component**: 
  - `CameraOverlay.jsx`: MediaPipe 로직 및 캔버스 렌더링 담당.
  - `LeoCharacter.jsx`: 레오의 상태(감정/모션)에 따른 WebP 교체 렌더링.
  - `RewardConfetti.jsx`: 챌린지 성공 시 애니메이션 효과.

## 6. 개발 로드맵 (Phase 3)
1. Vite 프로젝트 초기화 및 PWA 설정.
2. MediaPipe Pose 기본 라이브러리 연동 및 카메라 테스트.
3. 스쿼트 인식 알고리즘 구현 및 레오 피드백 UI 연결.
4. Firebase 연결 (Auth, Firestore).
5. PayPal Sandbox 결제 모듈 연치.
