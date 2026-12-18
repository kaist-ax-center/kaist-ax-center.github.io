# KAIST AX Deep Tech Bridge Center

홈, 센터 소개(4개 센터 공통 AX Deep Tech Bridge 소개), PROOF 트랙·수료증, 수업 소개, 소식, FAQ를 담은 정적 웹사이트입니다.

- 사이트 주소: https://ax-center.kaist.ac.kr/ (GitHub 기본 주소 https://kaist-ax-center.github.io/ 는 이 주소로 자동 이동)
- 도메인: KAIST 도메인네임관리서비스에 등록한 CNAME `ax-center.kaist.ac.kr` → `kaist-ax-center.github.io` (사용 기한 2년, 만료 전 연장 신청 필요). 저장소의 `CNAME` 파일을 지우거나 바꾸지 않습니다.
- 저장소: `kaist-ax-center/kaist-ax-center.github.io` (GitHub Free 조직, Public)

## GitHub Pages 배포

1. 이 저장소의 최상위에 `index.html`, `app.js`, `data.js`, `style.css`, `assets/`, `.nojekyll`이 있어야 합니다. `.nojekyll`은 GitHub Pages가 정적 파일을 그대로 제공하도록 합니다.
2. 저장소 **Settings → Pages → Build and deployment → Deploy from a branch**를 선택합니다.
3. **main → / (root) → Save**를 선택합니다.
4. 배포가 끝나면 https://ax-center.kaist.ac.kr/ 에서 확인합니다. 빌드 과정은 없으며, `main`에 커밋하면 자동으로 다시 게시됩니다.

## 수정할 파일

| 파일 | 내용 |
|---|---|
| `data.js` | 과목·FAQ·참여기관 정보와 자료 링크 |
| `news.js` | 소식 글 (날짜·분류·제목·본문·사진) |
| `app.js` | 페이지 구성과 상호작용 |
| `style.css` | 색상·레이아웃·모바일 화면 |
| `assets/` | 캠퍼스 사진·구성도·로고·인물 사진, 강의계획서·포스터 PDF |

## 소식 글 올리기

`news.js`의 `newsData`에 항목 하나를 추가합니다. 작성 방법은 파일 맨 위에 적혀 있습니다. 날짜순으로 자동 정렬되고, 최근 3건이 홈에 표시됩니다. 사진은 WebP로 줄여 `assets/news/`에 넣습니다. 글마다 `?page=news&post=<id>` 주소가 생기므로 공개한 뒤에는 `id`를 바꾸지 않습니다.

## 수정하고 반영하기

1. 위 표의 파일을 고치고 `main` 브랜치에 커밋해 push합니다. 1~2분 안에 사이트에 반영됩니다.
2. 사진은 웹용 WebP로 줄여서 `assets/`에 넣습니다. 큰 원본(PNG 등)은 저장소에 올리지 않습니다(`.gitignore`).
3. 반영 후 실제 주소에서 홈, `?page=proof#certificate`, `?page=courses#catalog`, FAQ, 모바일 메뉴가 정상인지 확인합니다.

GitHub Pages는 파일을 10분간 캐시합니다. `style.css`, `app.js`, `data.js`, `news.js`를 고치면 `index.html`에서 해당 파일 주소의 `?v=` 값을 바꿔야 방문자 브라우저가 새 파일을 받습니다.

강의계획서와 포스터 PDF는 `assets/`에 있으며 `data.js`의 `resources`에서 연결합니다. 공개 저장소이므로 PDF를 포함한 이 저장소의 모든 파일은 누구나 볼 수 있습니다.
