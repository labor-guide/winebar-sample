# 달빛잔 DALBITJAN — 와인바 사진 샘플 웹페이지

김상순 님(IroKAI Lab)이 2026-12-30 밤 통화에서 지시한 **와인바 소개 샘플 페이지** 완성본입니다.
상업 배포·GitHub push·`kimsangsoon.com` 수정은 하지 않았고, 이 폴더 안에만 있습니다.

## 바로 열기
- `index.html` 을 브라우저로 열면 됩니다 (인터넷 없이 로컬 동작, 사진·폰트 모두 로컬 파일).
- 언어는 상단 오른쪽 지구본 버튼(또는 맨 아래 언어 버튼)으로 바꿉니다. 기본 표시어는 **한국어**.
- 주소 끝에 `?lang=en` 처럼 붙여 바로 특정 언어로 열 수 있습니다. (`ko, en, ja, zh, es, vi, th, id, tl, ar, de, fr, pt, ru, hi, tr`)

## 구성 (위에서 아래로, 사진 중심)
1. **샘플 고지 바** — 맨 위 한 줄 "샘플 페이지입니다" (16개 언어 전환, 가게 이름·주소·메뉴·가격이 모두 예시임을 알리는 고지).
2. **헤더** — 달빛잔 로고(옆에 작게 `와인바 · 비즈니스 라운지`, 16개 언어), 메뉴 7개, 16개 언어 선택기(데스크톱 4×4 그리드), `동시통역` 버튼(새 창 → https://kimsangsoon.com/tongyeok/).
3. **Hero(첫 화면)** — 와인바 바 카운터 사진이 화면을 꽉 채우고, 그 위에 한 줄 태그라인
   `외국인 비즈니스 라운지 · 동시통역 · 보틀 키프`, 제목 "잔을 기울이는 자리, 비즈니스가 열리는 밤".
4. **About(달빛잔)** — "술만 마시는 곳이 아닙니다" + 사진 3장 + 3기둥(와인 큐레이션 · 비즈니스 라운지 · 환대).
5. **Business Lounge** — "비즈니스를 연장하는 저녁" + 라운지 사진 4장 + 특징 4개
   (프라이빗 룸 · 실시간 동시통역 · 인터내셔널 응대 · 조용한 저녁 시간) + 동시통역 배너.
6. **Menu** — 탭 6개(레드 / 화이트·로제 / 스파클링 / 시그니처 칵테일 / 논알코올 0.0% / 스몰 플레이트),
   탭마다 사진 1장 + 메뉴 3종(이름·설명·태그). **샘플 메뉴, 실제 가격 없음.**
7. **Gallery** — 사진 20장(마소니리). 클릭하면 라이트박스로 크게 보기, 좌우 이동·Esc 닫기.
8. **Bottle Keep** — "당신의 이름으로 남겨 두는 한 병" + 사진 4장 + 4단계(이름표·전용 보관·보관 기간·다시 찾을 때)
   + 보관 가능한 술 안내 + **샘플 안내(기간·요금·조건은 실제 영업 기준 아님)**.
9. **Guest Wall** — 손님 8장 카드(이니셜 모노그램 + 자리표시자 이름·도시). **실제 인명·실제 방문 아님**을 작게 명시.
   `index.html` 안에 `GUEST WALL — 교체 구역` 주석으로 따로 떼어 두어 실제 방문 손님 이름으로 바꿔 끼우기 쉽게 했습니다.
10. **Visit** — 주소·영업시간·예약·문의·단체 안내(모두 '준비 중/예시' 자리표시자), 지도 준비 중, 동시통역 버튼.
11. **Footer** — 한 줄 태그라인, **기획 · 제작 김상순 · 이로운 코리아 AI (IroKAI Lab)**, © 2026 IroKAI Lab,
    사진 출처(Unsplash 무료 라이선스), 언어 16개 버튼.
12. **플로팅 '동시통역' 버튼** — 어느 위치에서든 새 창으로 https://kimsangsoon.com/tongyeok/ 열기.

## 16개 언어
한국어(ko) · English(en) · 日本語(ja) · 中文(zh, 간체) · Español(es) · Tiếng Việt(vi) · ไทย(th) · Bahasa Indonesia(id) · Tagalog(tl) · العربية(ar) · Deutsch(de) · Français(fr) · Português(pt) · Русский(ru) · हिन्दी(hi) · Türkçe(tr)

- 모든 문구(고지 바·메뉴·Hero·소개·라운지·메뉴 18종·갤러리 캡션·보틀 키프·손님의 벽·오시는 길·푸터·버튼·aria 라벨·문서 제목·메타 설명)가 전환됩니다. 번역 키 186개 × 16언어 = 2,976줄.
- 번역 원본: `i18n/ko.js` … `i18n/tr.js`.
- **아랍어(RTL)**: 페이지 전체 방향은 LTR 그대로 두고, 문단 요소에만 `dir="rtl"`을 붙입니다(`html[lang="ar"]`에서 letter-spacing 제거, 아랍어 전용 폰트 적용). 레이아웃은 깨지지 않습니다.
- 언어 선택은 `localStorage`에 기억됩니다.

## 동시통역 바로가기
- 모든 '동시통역' 버튼은 김상순 님의 동시통역 웹앱 **https://kimsangsoon.com/tongyeok/** 로 새 창(`target="_blank" rel="noopener"`)으로 연결됩니다.
- 2026-12-30 확인: `HTTP/2 200`, `<title>동시통역 · 한국어 ⇄ 中文</title>` (실서비스 확인).
- 새로 만들지 않았고 링크만 연결했습니다.

## 사진 (총 40장, 모두 Unsplash License)
- 상업 이용 가능한 무료 라이선스(Unsplash License, 출처 표기 의무 없음) 사진만 사용. AI 생성 이미지 없음.
- 로컬 `images/` 에 직접 내려받아 두어 외부 핫링크가 없습니다 (총 약 8MB).
- 원본·작가·라이선스 목록: `images/credits.json` (아래 표와 동일).

| 파일 | 사진가 (Unsplash) | Photo ID | 원본 |
|---|---|---|---|
| `images/hero.jpg` | @dzshawn | `photo-1739799120521-c5f44a9335a3` | [원본](https://images.unsplash.com/photo-1739799120521-c5f44a9335a3) · [작가](https://unsplash.com/@dzshawn) |
| `images/about-1.jpg` | @francotheshooter | `photo-1783377996459-214e058db28f` | [원본](https://images.unsplash.com/photo-1783377996459-214e058db28f) · [작가](https://unsplash.com/@francotheshooter) |
| `images/about-2.jpg` | @grissphoto | `photo-1774509625509-8c452b51649e` | [원본](https://images.unsplash.com/photo-1774509625509-8c452b51649e) · [작가](https://unsplash.com/@grissphoto) |
| `images/about-3.jpg` | @alamanga | `photo-1752332000858-f2821a5b2826` | [원본](https://images.unsplash.com/photo-1752332000858-f2821a5b2826) · [작가](https://unsplash.com/@alamanga) |
| `images/lounge-1.jpg` | @jacquesbopp | `photo-1602081115720-72e5b0a254b8` | [원본](https://images.unsplash.com/photo-1602081115720-72e5b0a254b8) · [작가](https://unsplash.com/@jacquesbopp) |
| `images/lounge-2.jpg` | @frontrowsociety_net | `photo-1797674644288-ead2dea5f0bd` | [원본](https://images.unsplash.com/photo-1797674644288-ead2dea5f0bd) · [작가](https://unsplash.com/@frontrowsociety_net) |
| `images/lounge-3.jpg` | @sarah_lu | `photo-1434569842867-4d6d1d4d1ef0` | [원본](https://images.unsplash.com/photo-1434569842867-4d6d1d4d1ef0) · [작가](https://unsplash.com/@sarah_lu) |
| `images/lounge-4.jpg` | @alekxandrolsonphotography | `photo-1679419859523-97c0f0e8985d` | [원본](https://images.unsplash.com/photo-1679419859523-97c0f0e8985d) · [작가](https://unsplash.com/@alekxandrolsonphotography) |
| `images/menu-wine.jpg` | @jessiemaxwellphotography | `photo-1762922425277-52f62cac2916` | [원본](https://images.unsplash.com/photo-1762922425277-52f62cac2916) · [작가](https://unsplash.com/@jessiemaxwellphotography) |
| `images/menu-cocktail.jpg` | @meeuwesen | `photo-1605270012917-bf157c5a9541` | [원본](https://images.unsplash.com/photo-1605270012917-bf157c5a9541) · [작가](https://unsplash.com/@meeuwesen) |
| `images/menu-food.jpg` | @siorraidh | `photo-1773754109448-13d2af138059` | [원본](https://images.unsplash.com/photo-1773754109448-13d2af138059) · [작가](https://unsplash.com/@siorraidh) |
| `images/menu-zero.jpg` | @off_the_paige | `photo-1595977514600-72cbc8376c38` | [원본](https://images.unsplash.com/photo-1595977514600-72cbc8376c38) · [작가](https://unsplash.com/@off_the_paige) |
| `images/keep-1.jpg` | @andreyfoley | `photo-1723013824329-58e636ce9650` | [원본](https://images.unsplash.com/photo-1723013824329-58e636ce9650) · [작가](https://unsplash.com/@andreyfoley) |
| `images/keep-2.jpg` | @filipp_roman_photography | `photo-1758580815179-a35963ca52b2` | [원본](https://images.unsplash.com/photo-1758580815179-a35963ca52b2) · [작가](https://unsplash.com/@filipp_roman_photography) |
| `images/keep-3.jpg` | @hermez777 | `photo-1562601579-599dec564e06` | [원본](https://images.unsplash.com/photo-1562601579-599dec564e06) · [작가](https://unsplash.com/@hermez777) |
| `images/keep-4.jpg` | @aminzabardast | `photo-1724882207681-9e7e8c3dd45c` | [원본](https://images.unsplash.com/photo-1724882207681-9e7e8c3dd45c) · [작가](https://unsplash.com/@aminzabardast) |
| `images/visit-1.jpg` | @weareambitious | `photo-1662738221889-2344690f7dc1` | [원본](https://images.unsplash.com/photo-1662738221889-2344690f7dc1) · [작가](https://unsplash.com/@weareambitious) |
| `images/visit-2.jpg` | @alessionord | `photo-1719996155228-bbac3f5a8843` | [원본](https://images.unsplash.com/photo-1719996155228-bbac3f5a8843) · [작가](https://unsplash.com/@alessionord) |
| `images/g01.jpg` | @lensfables | `photo-1779591211987-f82cbbacc94b` | [원본](https://images.unsplash.com/photo-1779591211987-f82cbbacc94b) · [작가](https://unsplash.com/@lensfables) |
| `images/g02.jpg` | @quinguyen | `photo-1543007631-283050bb3e8c` | [원본](https://images.unsplash.com/photo-1543007631-283050bb3e8c) · [작가](https://unsplash.com/@quinguyen) |
| `images/g03.jpg` | @frontrowsociety_net | `photo-1797397527590-81b70ac1ba57` | [원본](https://images.unsplash.com/photo-1797397527590-81b70ac1ba57) · [작가](https://unsplash.com/@frontrowsociety_net) |
| `images/g04.jpg` | @jvmarcilio | `photo-1765850258613-9e671f59a9ad` | [원본](https://images.unsplash.com/photo-1765850258613-9e671f59a9ad) · [작가](https://unsplash.com/@jvmarcilio) |
| `images/g05.jpg` | @frontrowsociety_net | `photo-1798109579084-d3c47b0347ea` | [원본](https://images.unsplash.com/photo-1798109579084-d3c47b0347ea) · [작가](https://unsplash.com/@frontrowsociety_net) |
| `images/g06.jpg` | @petepxl | `photo-1786209677036-1580ca1b280d` | [원본](https://images.unsplash.com/photo-1786209677036-1580ca1b280d) · [작가](https://unsplash.com/@petepxl) |
| `images/g07.jpg` | @weareambitious | `photo-1615887584283-91f1be7fdc34` | [원본](https://images.unsplash.com/photo-1615887584283-91f1be7fdc34) · [작가](https://unsplash.com/@weareambitious) |
| `images/g08.jpg` | @alyonayankovska | `photo-1591243315780-978fd00ff9db` | [원본](https://images.unsplash.com/photo-1591243315780-978fd00ff9db) · [작가](https://unsplash.com/@alyonayankovska) |
| `images/g09.jpg` | @scottiewarman | `photo-1516600164266-f3b8166ae679` | [원본](https://images.unsplash.com/photo-1516600164266-f3b8166ae679) · [작가](https://unsplash.com/@scottiewarman) |
| `images/g10.jpg` | @5tep5 | `photo-1575184560884-5f3ece6e636c` | [원본](https://images.unsplash.com/photo-1575184560884-5f3ece6e636c) · [작가](https://unsplash.com/@5tep5) |
| `images/g11.jpg` | @torgonskayaa | `photo-1646296586390-723f37ba380a` | [원본](https://images.unsplash.com/photo-1646296586390-723f37ba380a) · [작가](https://unsplash.com/@torgonskayaa) |
| `images/g12.jpg` | @chelseap98 | `photo-1598306442890-742e834da092` | [원본](https://images.unsplash.com/photo-1598306442890-742e834da092) · [작가](https://unsplash.com/@chelseap98) |
| `images/g13.jpg` | @anil_sharma_india | `photo-1654074518426-7ef871efccce` | [원본](https://images.unsplash.com/photo-1654074518426-7ef871efccce) · [작가](https://unsplash.com/@anil_sharma_india) |
| `images/g14.jpg` | @brelynkk | `photo-1771995356602-6548d587af25` | [원본](https://images.unsplash.com/photo-1771995356602-6548d587af25) · [작가](https://unsplash.com/@brelynkk) |
| `images/g15.jpg` | @weareambitious | `photo-1696524491689-facc090e731d` | [원본](https://images.unsplash.com/photo-1696524491689-facc090e731d) · [작가](https://unsplash.com/@weareambitious) |
| `images/g16.jpg` | @quinguyen | `photo-1572116469696-31de0f17cc34` | [원본](https://images.unsplash.com/photo-1572116469696-31de0f17cc34) · [작가](https://unsplash.com/@quinguyen) |
| `images/g17.jpg` | @honni | `photo-1568750478003-363de8288453` | [원본](https://images.unsplash.com/photo-1568750478003-363de8288453) · [작가](https://unsplash.com/@honni) |
| `images/g18.jpg` | @anil_sharma_india | `photo-1654074517750-f854f7c27d62` | [원본](https://images.unsplash.com/photo-1654074517750-f854f7c27d62) · [작가](https://unsplash.com/@anil_sharma_india) |
| `images/g19.jpg` | @danielstiel | `photo-1776941567618-3d90f7be638e` | [원본](https://images.unsplash.com/photo-1776941567618-3d90f7be638e) · [작가](https://unsplash.com/@danielstiel) |
| `images/g20.jpg` | @shootervision | `photo-1547595628-c61a29f496f0` | [원본](https://images.unsplash.com/photo-1547595628-c61a29f496f0) · [작가](https://unsplash.com/@shootervision) |
| `images/menu-white.jpg` | @weareambitious | `photo-1615887023516-9b6bcd559e87` | [원본](https://images.unsplash.com/photo-1615887023516-9b6bcd559e87) · [작가](https://unsplash.com/@weareambitious) |
| `images/menu-spark.jpg` | @louishansel | `photo-1566417713940-fe7c737a9ef2` | [원본](https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2) · [작가](https://unsplash.com/@louishansel) |

## 폰트 (로컬 번들, OFL)
- Cormorant Garamond — 라틴 제목 세리프 (Google Fonts, SIL OFL)
- Noto Sans / Noto Sans Thai / Noto Sans Arabic — 라틴·타이·아랍어 (Google Fonts, SIL OFL)
- `dalbit-serif-cjk.woff2` — Noto Serif CJK KR(Regular)에서 이 페이지에 쓰인 한·중·일 글자만 서브셋 (SIL OFL)

## 파일 구조
```
projects/winebar-sample/
├─ index.html          # 페이지 (한국어 기본 문구가 HTML에 박혀 있음)
├─ styles.css          # 디자인 (딥 와인·샴페인 골드, 반응형)
├─ app.js              # 16개 언어 전환 · 메뉴 탭 · 라이트박스 · 모바일 메뉴
├─ i18n/               # ko·en·ja·zh·es·vi·th·id·tl·ar·de·fr·pt·ru·hi·tr.js (각 186키)
├─ images/             # 사진 40장 + credits.json
├─ fonts/              # woff2 + fonts.css
├─ previews/           # PC(1280×800)·모바일(390×844) 스크린샷, 전체 페이지, 언어별 첫 화면
└─ README.md
```

## 검수 (2026-12-30, Playwright/Chromium)
- PC 1280×800 · 모바일 390×844: 가로 넘침 없음(`scrollWidth == innerWidth`), 콘솔/페이지 오류 0, 깨진 사진 0.
- 16개 언어 전부에서 빈 번역·키 누락 0, 문서 제목·`<html lang>` 전환 확인.
- 아랍어: `<html dir="ltr">` 유지, `dir="rtl"` 요소 157개, 가로 넘침 없음.
- 스크린샷: `previews/desktop-1280x800.png`, `previews/mobile-390x844.png`, `previews/desktop-1280x800-full.jpg`, `previews/mobile-390x844-full.jpg`, `previews/languages-10-sheet.png`.

## 샘플·가상 정보 안내
- 가게 이름 **달빛잔(Dalbitjan)** 은 가상입니다. 주소·전화·이메일·지도 링크는 지어내지 않고 "준비 중(샘플)"으로 두었습니다.
- 메뉴 이름·설명·영업시간·보관 기간 등은 예시이며, 실제 가격·조건은 표기하지 않았습니다.
- Guest Wall의 이름(M. Al-Rashid 등)과 도시는 **자리표시자**이며 실제 인물·실제 방문이 아닙니다.
