# PRD 2: Firebase Auth & Database (01-Fitness-Leo3)

## 1. 개요
사용자의 운동 데이터 저장, 챌린지 관리, 그리고 원활한 온보딩을 위한 Firebase 인프라 설계를 정의한다.

## 2. Authentication (Auth) 
- **Anonymous Login (기본)**: 진입 장벽을 낮추기 위해 앱 실행 시 자동으로 익명 로그인을 수행한다.
- **가이드**: 사용자가 챌린지를 완료하거나 결제를 진행할 때 이메일/구글 계정 연동을 제안하여 데이터 보존을 유도한다.

## 3. Firestore Database Schema
### `users` (Collection)
- `uid`: string (Primary Key)
- `displayName`: string
- `createdAt`: timestamp
- `isPremium`: boolean (Default: false)
- `streakCount`: number (연속 달성일)
- `leoStats`: object { level: number, exp: number }

### `challenges` (Collection)
- `userId`: string (Reference)
- `startDate`: timestamp
- `targetDays`: 21
- `completedDays`: number
- `status`: string ('active', 'completed', 'failed')

### `workouts` (Sub-collection under users)
- `date`: string (YYYY-MM-DD)
- `count`: number (성공한 스쿼트 횟수)
- `accuracy`: number (평균 정확도)
- `duration`: number (초 단위)

## 4. Security Rules
- 본인 데이터만 읽기/쓰기 가능 (`request.auth.uid == userId`)
- 프리미엄 기능 관련 필드(`isPremium`)는 Admin SDK 또는 특정 조건 하에서만 수정 가능하도록 제한.

## 5. Hosting & PWA
- Firebase Hosting을 통해 배포.
- `firebase.json` 설정에 `rewrites`를 포함하여 싱글 페이지 앱(SPA) 라우팅 지원.
- SSL(HTTPS) 필수 적용 (PWA 및 Camera API 사용을 위함).
