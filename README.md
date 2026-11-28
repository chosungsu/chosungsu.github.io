# GitHub Profile Page

`script.js` 상단의 `PROFILE` 객체만 수정하면 페이지 내용이 바뀝니다.

## 파일 구성
- `index.html` : 페이지 구조
- `style.css` : 디자인 (라이트/다크 테마 포함)
- `script.js` : 내용 데이터(`PROFILE`) 및 렌더링 로직

## 로컬에서 미리보기
`index.html`을 브라우저로 열면 바로 확인할 수 있습니다.

## GitHub Pages로 배포하기
1. GitHub에서 `사용자이름.github.io` 이름의 공개 저장소를 만듭니다.
2. 이 폴더의 파일을 저장소 루트에 올립니다.
3. 저장소 Settings → Pages → Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 설정합니다.
4. 몇 분 뒤 `https://사용자이름.github.io` 에서 확인할 수 있습니다.

## 사진 바꾸기
`images/` 폴더를 만들어 사진을 넣고 `PROFILE.avatar`를 `"images/me.png"`처럼 지정하세요.
