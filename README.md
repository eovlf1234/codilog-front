# Codilog - Frontend

날씨 기반 AI 코디 추천 및 패션 공유 서비스, **코디로그(Codilog)** 입니다.

현재 날씨와 기온을 바탕으로 AI 코디를 추천받고, 자신만의 코디를 게시하여 다른 사용자와 공유할 수 있습니다.

## 🔗 서비스 및 프로젝트 링크

- **서비스:** https://codilog-front.pages.dev/
- **Frontend Repository:** https://github.com/eovlf1234/codilog-front
- **Backend Repository:** https://github.com/eovlf1234/codilog-back

## 🖥️ 화면 미리보기

<img width="361" height="687" alt="코디로그1" src="https://github.com/user-attachments/assets/0744de8f-5566-4e9f-85b7-798f57f94b7b" />
<img width="364" height="686" alt="코디로그2" src="https://github.com/user-attachments/assets/8ac0961b-99c8-4777-9818-4d9405086d12" />

## ✨ 주요 기능

| 기능 | 설명 |
|---|---|
| 회원가입 / 로그인 | 사용자 인증 및 로그인 관리 |
| 날씨 조회 | 현재 위치 기반 날씨 정보 조회 |
| AI 코디 추천 | 날씨와 기온에 따른 AI 의상 추천 |
| 코디 게시글 | 코디 이미지 및 게시글 작성, 수정, 삭제 |
| 좋아요 | 게시글 좋아요 및 취소 |
| 댓글 | 게시글 댓글 작성 및 관리 |
| 마이페이지 | 프로필 수정 및 내가 작성한 게시글 관리 |
| 코디 모아보기 | 다른 사용자의 코디 게시글 조회 |

## 🛠️ 기술 스택

**Frontend**
- React
- TypeScript
- Vite
- React Router
- Zustand
- Axios
- CSS

## 📂 프로젝트 구조

```text
src/
├── api/          # API 통신
├── components/   # 공통 컴포넌트
├── hooks/        # Custom Hooks
├── pages/        # 페이지 컴포넌트
├── store/        # 전역 상태 관리
├── types/        # TypeScript 타입 정의
└── assets/       # 이미지 및 정적 리소스
```

※ 실제 폴더 구성에 맞춰 수정해 주세요.

## 💻 실행 방법

```bash
# 프로젝트 클론
git clone https://github.com/eovlf1234/codilog-front.git

# 프로젝트 폴더 이동
cd codilog-front

# 패키지 설치
npm install

# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build
```

## 🚀 배포 환경

- Hosting: Cloudflare Pages
- Backend: Render
- Database: TiDB Cloud
- Image Storage: Cloudinary


