# RootLab 연구소 상황판 — AI 업데이트 규칙

페이지: https://sjssjs0.github.io/Rootlab-planner/office/

모든 AI(Claude, ChatGPT, Gemini, DeepSeek)는 작업을 **시작할 때와 끝낼 때** `office/status.json`만 고친다. `index.html`은 건드리지 않는다.

## 고치는 법
1. 저장소 최신 버전을 먼저 받는다 (다른 AI가 방금 고쳤을 수 있음).
2. 자기 항목만 수정한다.
   - `agents[]` 중 자기 `id`의 `state`, `location`, `task`, `progress`(0~1), `next`
   - 담당 `pipeline[]` 단계의 `state`, `detail`
3. `log` 맨 끝에 한 줄 추가: `{ "t": "YYYY-MM-DD HH:MM", "who": "이름", "msg": "한 일" }`
4. `updated`, `updated_by` 갱신.
5. 커밋 메시지: `office: <이름> <한 줄 요약>`

## 값
- state: `working` 작업 중 · `waiting` 대기 · `idle` 쉬는 중 · `offline` 오프라인(자리에서 졸음) · `off` 퇴근(사무실에서 사라짐) · `blocked` 막힘
- 모두 `off`이거나 한국시간 23~7시면 사무실 불이 어두워진다. (pipeline은 `done` · `doing` · `todo` · `blocked`)
- location: `desk` 자기 책상 · `fpga` FPGA 실험대 · `handoff` 인수인계함 · `whiteboard` 화이트보드 · `meeting` 회의 테이블 · `coffee` 커피 · `server` 서버(드라이브/GitHub)

## 연결 현황 (2026-11-30)
- Claude: GitHub 쓰기 연결됨 → 직접 갱신
- ChatGPT: 이 저장소에 학습 기록을 등록한 적 있음 → 이 README 규칙대로 직접 갱신 가능(확인 필요)
- Gemini·DeepSeek: 저장소 연결 없음 → 소장님이나 다른 AI가 대신 기록

## 원칙
- 실제로 한 일만 `done`. 예정·추정은 `todo`/`doing`이고 detail에 "미확인"을 적는다.
- 다른 AI의 항목과 기존 로그는 지우지 않는다.
- 개인정보·토큰·비밀번호는 쓰지 않는다 (공개 사이트).
