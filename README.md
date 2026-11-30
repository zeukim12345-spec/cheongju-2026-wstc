# Cheongju 2026 WSTC Match Center

2026 청주 세계 스쿼시 단체 선수권대회 매치센터. 일정, 1:1 승부 예측, 기록, 파워 랭킹을 한 화면에서 봅니다.

- 한국어 / English
- 남자 / 여자 부문
- 개막 전 Elo 기반 예상 스코어
- 결과 입력은 브라우저에만 저장됩니다. 서버로 전송되지 않습니다.

## 실행

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:8080` 을 엽니다.

## 구성

- `src/routes` — 페이지
- `src/components/match-center.tsx` — 화면
- `src/lib/matches.ts` — 공식 전적과 일정
- `src/lib/security.ts` — 입력 검증, CSV 보호
- `src/lib/i18n.ts` — 문구

일정과 예상 승률은 개막 전 프리뷰입니다. 공식 대진이나 배당이 아닙니다.
