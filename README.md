# GitHub Pages 프로필 사이트

한 단 레이아웃의 깔끔한 연구자/개발자 프로필 사이트입니다. 빌드 도구 없이 HTML·CSS·JS만으로 동작합니다.

- **소개** (`index.html`): 이름·한 줄 소개·약력·링크·사진, 풀어 온 문제, 최근/이전 소식, 주요 논문
- **연구** (`research.html`): 연구 주제, 논문·특허 전체(종류별 필터), 프로젝트
- **이력** (`cv.html`): 학력·경력·수상·기술, PDF 이력서 링크
- 한국어/영어 전환(KO/EN), 라이트/다크 테마, 모바일 대응, 인쇄용 스타일

## 내용 바꾸기
**`data.js` 하나만 고치면 됩니다.**

- 문자열은 `"텍스트"` 또는 `{ ko: "한국어", en: "English" }` 둘 다 됩니다.
- 본문 안에서 `[텍스트](https://주소)` 로 링크, `**굵게**` 로 강조할 수 있습니다.
- `news` 는 최신순으로 적고, `recentNewsCount` 개수만큼 '최근 소식'에 보입니다.
- 논문의 `selected: true` 인 것만 소개 페이지 '주요 논문'에 나옵니다.
- `me` 에 적은 이름은 저자 목록에서 굵게 표시됩니다.

## 사진 / PDF
- 사진: `images/profile.jpg` 를 넣고 `data.js` 의 `photo` 를 `"images/profile.jpg"` 로 바꾸세요. (세로 5:6 비율 권장)
- 이력서 PDF: `files/cv.pdf` 를 넣고 `cvFile: "files/cv.pdf"` 로 지정하세요.

## 로컬 미리보기
`index.html` 을 브라우저로 더블클릭해서 열면 됩니다.

## GitHub Pages 배포
1. GitHub에서 `사용자이름.github.io` 라는 이름의 **공개** 저장소를 만듭니다.
2. 이 폴더의 파일을 전부 저장소 루트에 올립니다. (`.nojekyll` 포함)
3. 저장소 **Settings → Pages** 에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)` 로 지정합니다.
4. 1~2분 뒤 `https://사용자이름.github.io` 에서 확인할 수 있습니다.

```bash
git init
git add .
git commit -m "Add profile site"
git branch -M main
git remote add origin https://github.com/사용자이름/사용자이름.github.io.git
git push -u origin main
```
