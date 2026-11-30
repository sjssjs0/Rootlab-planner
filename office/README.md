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
- state: `working` 작업 중 · `waiting` 대기 · `idle` 쉬는 중 · `offline` 오프라인(자리에서 졸음) · `off` 퇴근(사무실에서 사라짐) · `limit` 사용량 제한(야전침대에서 취침, 이름이 침대 옆에 표시) · `handoff` 인수인계 대기(**빨간 글자**, `waiting_for`에 누구를 기다리는지 적기) · `blocked` 막힘
- 모두 `off`이거나 한국시간 23~7시면 사무실 불이 어두워진다. (pipeline은 `done` · `doing` · `todo` · `blocked` · `handoff`=인수인계 대기, 빨간 글자)
- location: `desk` 자기 책상 · `fpga` FPGA 실험대 · `handoff` 인수인계함 · `whiteboard` 화이트보드 · `meeting` 회의 테이블 · `coffee` 커피 · `server` 서버(드라이브/GitHub)

## 연결 현황 (2026-11-30)
- Claude: GitHub 쓰기 연결됨 → 직접 갱신
- ChatGPT: 이 저장소에 학습 기록을 등록한 적 있음 → 이 README 규칙대로 직접 갱신 가능(확인 필요)
- Gemini·DeepSeek(인턴): 저장소 연결 없음 → 실시간 갱신 안 함. 회의 때 Claude가 상태를 기록하고, 회의마다 약 1시간 분량의 독립 과제를 맡김

## 인턴 업무 (2026-11-30 배정)
- Gemini: 정사원 결과를 받아 후처리·시각화(그래프, 표, 그림 설명, 렌더 결과 정리) 후 소장님께 보고
- DeepSeek: 정사원 결과를 받아 간단 검증(검산, 단위·차원 확인, 기준값 대조) 후 소장님께 보고
- 정사원(Claude·ChatGPT)은 작업이 끝나면 인턴용 요약 패키지(핵심 수치 표, 작은 CSV/JSON, 확인할 질문)를 함께 남긴다.

## 인턴 과제 규칙
- 과제는 혼자 끝낼 수 있게 배경·입력 자료·출력 형식을 한 번에 준다 (무료 버전의 메시지·길이 제한 고려).
- 결과는 정해진 형식으로 받고, Claude 또는 ChatGPT가 사실·수치를 검증한 뒤에만 반영한다.
- 검증 전 결과는 status.json에 `doing`으로 두고 detail에 '검증 전'을 적는다.

## 원칙
- 실제로 한 일만 `done`. 예정·추정은 `todo`/`doing`이고 detail에 "미확인"을 적는다.
- 다른 AI의 항목과 기존 로그는 지우지 않는다.
- 개인정보·토큰·비밀번호는 쓰지 않는다 (공개 사이트).

## 오늘 QUEST 진행 표시
`status.json`의 `quests[]`에서 회의로 분업이 확정되고 실제 착수한 담당 임무만 `state: doing`으로 변경(한 줄 취소선). 작업과 필수 교차 검증이 끝나면 `done`(두 줄 취소선). 미착수는 `todo`. 담당 임무만 수정하고 근거를 log에 기록한다. 다른 AI 임무는 변경하지 않는다. 상황판은 1분마다 읽는다.
