# 오늘도 버거집 🍔

햄버거 가게를 **알바 · 손님 · 사장** 세 가지 입장에서 플레이하는 레트로 시뮬레이터.
세 역할이 같은 가게 상태(현금·재고·평판·직원)를 공유한다.

- 라이브: https://tarrypotter.github.io/burger-sim/
- 단일 파일 앱: `index.html` (게임 데이터는 안의 `#game-data` JSON)

## 설치형 앱(PWA)

- `manifest.webmanifest` — 홈 화면 추가용 매니페스트 (`/burger-sim/` 기준 상대 경로)
- `sw.js` — 앱 셸 프리캐시 + 오프라인 동작, `VERSION` 키를 올리면 이전 캐시가 지워진다
- `icons/` — 192·512·마스커블·apple-touch 아이콘 (`tools/make_icons.py`로 재생성)

## 효과음

Web Audio API로 합성한다(외부 오디오 파일 없음). 헤더의 스피커 버튼으로 끄고 켜며,
설정은 `localStorage`의 `burgerSim.muted`에 남는다. iOS Safari를 위해 첫 터치에서
`AudioContext`를 resume 한다.
