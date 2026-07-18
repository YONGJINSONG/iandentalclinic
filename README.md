# 광명 이안치과 홈페이지 시안

정직한탑치과의 여백 중심 브랜드 흐름과 신영통튼튼이치과의 증상·진료 정보 구조를 참고해 만든 반응형 정적 프로토타입입니다.

## 파일 구성

- `index.html` — 홈페이지
- `about.html` — 치과소개
- `implant.html` — 임플란트
- `orthodontics.html` — 교정치료
- `special-care.html` — 특수진료
- `general-care.html` — 일반진료
- `cases.html` — 치료증례
- `columns.html` — 칼럼
- `styles.css` / `pages.css` / `app.js` — 공통 스타일·동작

FTP처럼 `index.html` 자동 연결이 없는 환경에서도 바로 열리도록, 대메뉴는 폴더가 아니라 **메뉴명 HTML 파일**로 구성했습니다.

소메뉴는 각 대메뉴 파일 안의 섹션 앵커로 연결됩니다.

예: `implant.html#single`, `about.html#doctor`, `general-care.html#cavity`
