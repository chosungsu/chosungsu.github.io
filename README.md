# GitHub Pages 프로필 사이트

namgyu97.github.io 스타일의 2단(사이드바 + 본문) 프로필 사이트입니다. 빌드 도구 없이 HTML·CSS·JS만으로 동작합니다.

- **왼쪽 사이드바**: 사진, 이름, 소속, 연락처 박스, BIOGRAPHY, EDUCATION, INTERESTS(해시태그), ACTIVITIES, AWARDS & PATENTS
- **오른쪽 본문**: ABOUT(소개글·풀어 온 문제), PROJECTS(In Progress / Complete 목록)
- KOR/ENG 전환, 전구 아이콘으로 라이트/다크 테마 전환, 모바일 대응, 인쇄용 스타일

## 내용 바꾸기
**`data.js` 하나만 고치면 됩니다.**

- 문자열은 `"텍스트"` 또는 `{ ko: "한국어", en: "English" }` 둘 다 됩니다.
- 본문 안에서 `[텍스트](https://주소)` 로 링크, `**굵게**` 로 강조할 수 있습니다.
- `contacts` 의 `icon` 은 `mail | github | scholar | orcid | link | location` 중 하나입니다.
- 프로젝트의 `status` 를 `"progress"` 로 두면 In Progress, `"done"` 이면 Complete 묶음에 들어갑니다.

## 주소
- `/` 로 들어오면 `/ko/` 로 이동합니다. ENG를 누르면 `/en/`, KOR를 누르면 `/ko/` 입니다.
- 두 페이지 모두 같은 `data.js` 를 쓰고, `ko/index.html`·`en/index.html` 의 `<html lang>` 값으로 언어가 정해집니다.

## 사진
`images/profile.jpg` 를 넣고 `data.js` 의 `photo` 를 `"images/profile.jpg"` 로 바꾸세요. (세로 7:9 비율 권장)

## 로컬 미리보기
폴더에서 `python -m http.server 8123` 을 실행하고 `http://localhost:8123` 을 여세요. (/ko/ · /en/ 경로를 쓰므로 파일을 더블클릭하면 제대로 보이지 않습니다.)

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
