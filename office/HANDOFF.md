# RootLab 인수인계 메모 (RULES 27장)

사용량 한도 등으로 다른 AI가 이어받을 때 보는 파일이다. 새 항목에는 **어디까지 / 다음 할 일 / 파일 위치 / 통과 기준 / 증거(로그·커밋) / 되돌리는 법**을 남긴다. 기존 항목을 보존하고 위에 새 항목을 추가한다. 적용되지 않는 항목은 사유와 함께 표시한다.

## 2027-01-02 13:55 · 자습 실습장 수리 + 채점 사실 검수 (Claude, 소장님 13:41 지시)
- **어디까지:** `D:\RootLab\strata_coder\deep_physics_runner.py`(백업 `.bak_20270102_harness`): CFD 압력 측정 수리(`postProcess -func`·surfaceFieldValue가 이 OpenFOAM 1912 빌드에서 "sha1" FATAL로 죽어 dP가 늘 None이었음 → 기록된 p 필드에서 입구 인접 셀 평균 읽기, wsl bash -lc의 `$` 변수 깨짐 피함), CFD 합격 기준에 "두 속도 모두 |dP| 측정 + |dP(12)|>|dP(4)|" 추가, FEA 같은 입력 두 번 풀어 `repeat_identical` 확인 후 합격, 고정값 `rounds_used: 2` → 1. 새 `grade_audit.py`: 드릴 풀이 돌연변이 검출률·빈 풀이 통과 여부, 심화 보고서 측정값·재현성(읽기 전용, 결과 `D:\RootGames\localai_lab\grade_audit\`).
- **증거:** 경험DB 안 쓰는 건식 실행(harness_test_20270102_c): FEA 합격·재현 동일, CFD dP 4 m/s −2.80 / 12 m/s −25.69 (비 9.17 ≈ U² 이론 9). 채점 검수: 14개 드릴 모두 빈 풀이는 걸러냄, 돌연변이 검출률 18~96%(대부분 20~60%).
- **중요 발견:** 심화 자습은 로컬이(LLM)가 푸는 게 아니라 설계·조건이 코드에 고정된 스크립트다(LLM 호출 없음). 12-29 불합격 3건은 01:37 스크립트 수정 전 실행분.
- **다음 할 일:** 소장님 결정 대기 — 심화 주제는 로컬이가 고르게 재설계, 문제 난이도·채점 기준 정정 절차. 재자습(경험DB 기록)은 보류.

## 2027-01-02 09:07 · 로컬이 답변 규칙·자습 기록 목록·글꼴 (Claude, 소장님 08:53 지시)
- **어디까지:** (1) `gateway2.py` CHAT_CAPABILITIES에 3줄 추가(쉬운 설명·결론 먼저, 표 3칸 이하, 코드·명령어·어셈블리·에러 원문 유지) — 정적 프리픽스 유지. (2) 새 도구 없이 `library_tool.py` `experience_search`에 `mode=study_log` 확장: 경험DB·study_state(+results/logs)·library.sqlite(verified_3party/pdf)·드라이브 학습검수\대기 4곳 읽기 전용, 분류(독서/일반/심화)·합격(pass/fail/pending)·날짜 필터, 결과 5200자 이내. free_mode는 같은 도구를 자동 상속. self_capabilities 한 줄 추가. (3) Open WebUI `frontend/static/custom.css` + `static/fonts/`(Pretendard 동적 분할 woff2, D2Coding woff2) — 시작할 때 STATIC_DIR 최상위 파일이 지워지고 frontend/static에서 다시 복사되므로 원본 쪽에 둠.
- **증거:** 자체 시험 잡 study_selftest_20270102_c(138건 읽음, 필터 4종 정상, 무검열판 상속 True), 09:05 재시작, gate_check_20270102: 글꼴·CSS 200 응답, `upgrade_gate.py` 5/5 ALL PASS.
- **백업:** `gateway2.py`·`library_tool.py`·`self_capabilities.py` `.bak_20270102_study_style`, `custom.css.bak_20270102_font`.
- **다음 할 일:** 소장님 휴대폰 실사용 확인(자습 질문, 글꼴). Open WebUI 업데이트 시 frontend/static의 custom.css·fonts가 덮일 수 있으니 재적용.

## 2027-01-01 22:50 · RULES 제41장 신설 — 연구용 PC 펌웨어 분기 점검 (Claude, 소장님 22:49 "반영")
- **어디까지:** 분기마다 BIOS·펌웨어 새 버전 확인, 보안 패치는 즉시 알림, 플래시는 소장님 직접. Claude 정기 작업(1·4·7·10월 1일 20:17 KST) 생성.
- **다음 할 일:** 2단계 메인보드(라이젠 5 5600 + B550 예정)로 바뀌면 제41장 대상 목록 갱신.
- **되돌리는 법:** 이 커밋 revert, 정기 작업 끄기.

## 2027-01-01 22:45 · RULES 제40장 신설 — 연구용 컴퓨터 회의는 소장님 직접 (Claude, 소장님 22:42 "반영")
- **어디까지:** 연구용 컴퓨터(2·3단계) 회의는 소장님이 직접 보고 고치며 주고받는다. AI끼리 결론 내고 올리지 않는다. 벗어나면 누구든 알린다.
- **다음 할 일:** 없음. 안티·챗지피티는 연구용 PC 안건을 받으면 이 장부터 확인.
- **되돌리는 법:** 이 커밋 revert.

## 2027-01-01 17:40 · 로컬이 디버거 동적 분석 허용(RULES 제39장) + binary_lab `debug` 실배포 (Claude, 소장님 17:09~17:10 지시)
- **지시:** "1,3,4 해서 반영, 2번은 그냥 자유롭게 반영. 5는 창 띄워서 하는거 로컬이가 할 방법 찾아봐." / "규약이나 규칙까지 반영하고 안티랑 챗지피티한테 알려둬." / "반영하고 로컬이가 할 수 있는건 하게 만들어둬."
- **어디까지:**
  1. 정본: `office/RULES.md` 제39장 신설(격리 실행 · GDB 명령 자유 · 해시 허용목록 · 60초/최대 180초·출력 20KB·기록 · GUI 디버거는 cdb/x64dbg 자동화+Windows Sandbox 이후 · 제3자 시스템 공격 금지 유지), 기존 "실행 금지" 줄에 제39장 예외 표기. PC `D:\RootGames\로컬이_규약.md` v3.8 제8장 추가(백업 `.bak_20270101_dynamic_debug`).
  2. 로컬이 도구: binary_lab에 `action=debug` 추가. 허용목록(`D:\RootGames\binary_lab\dynamic_allowlist.txt`, sha256)에 있는 Linux ELF만, WSL Ubuntu-24.04 안에서 임시 폴더 복사 → `unshare -r -n -m`(네트워크 lo만, /mnt는 tmpfs로 가림) → `gdb -nx -batch`. shell/python/pipe/source/target/attach/dump 등 탈출 명령과 system()/exec*() 호출 차단. 기록 `D:\RootGames\binary_lab\_dynamic_log.jsonl`.
  3. 게이트웨이(로컬 전용 코드, GitHub 미게시) 3개 파일 교체·프롬프트 한 줄 수정, 백업 `*.bak_20270101_dynamic_debug`. 17:31 재시작(사전 공지, 소장님 채팅 종료 후).
- **증거(실측):** 큐 `live_dyn_check_20270101_b` — 실배포 모듈로 sample_alpha에 "test" 입력 시 strcmp 상대값 "rootlab2027", sample_bravo에 "AAAA" 입력 시 복호화된 키 "ColdMango" 확인. `tdyn_selftest_20270101_b` — 격리 확인(/mnt 항목 0, lo만, 외부망 없음), 차단 명령 2종 거부, 허용목록 밖 해시 거부.
- **다음 할 일:** (1) 소장님이 휴대폰 로컬이로 실제 debug 요청 1회 확인, (2) 창 띄우는 디버거(5번): x64dbg 폴더에 `headless.exe` 있음 / WinDbg 콘솔판 cdb 없음(공식 Windows SDK Debugging Tools 설치 필요) / Windows Sandbox 기능 켜기는 소장님(관리자+재부팅) / x64dbg Automate 플러그인은 비공식 → 안전선 ⑤ 승인 필요, (3) RootSandbox에는 gdb 없음(현재는 Ubuntu-24.04 + unshare 격리로 대체), (4) `rootlab_tools.py` 사용 팁 1줄은 다음 게이트웨이 재시작 때 반영됨.
- **파일 위치:** `office/RULES.md` 제39장, PC `D:\RootGames\binary_lab\`, `D:\RootGames\localai_lab\bintest_20270101\`.
- **되돌리는 법:** 게이트웨이 `*.bak_20270101_dynamic_debug` 3개 복원 후 재시작, 이 커밋 revert, 허용목록 파일을 비우면 debug 즉시 전부 거부.

## 2026-12-30 01:31 · 학습노트 "리눅스 바이너리 분석과 리버스 엔지니어링 기초" 등록 (Claude, 소장님 01:18 지시)
- **어디까지:** 12-29 저녁~12-30 새벽 학습 범위를 한 페이지 교재로 작성해 `study/index.html`의 실습 교재 목록과 전체 검색에 연결. 10개 단원 + 소장님 질문 10개 Q&A + 복습 문제 12개. 기존 노트 페이지는 수정하지 않음.
- **증거:** 예제(hello.s, crackme.c, 해시, dd 카빙, strace, mmap/mprotect, GDB 플래그)는 Claude가 클라우드 Ubuntu 24.04에서 직접 만들어 실행. 소장님·강의의 실습 결과가 아님을 본문에 표시. 데스크탑 큐·GPU 미사용, 실제 악성 표본 미사용.
- **다음 할 일:** 강의 스크린샷, 강의의 HappyCracking 바이너리, 소장님과 ChatGPT의 대화 원문을 받으면 R8 주소·명령어를 대조하고 "강의에서 관찰한 사실"을 추가. 다른 AI(ChatGPT 등)의 기술 검수는 아직 없음.
- **파일 위치:** `study/reversing-elf-basics.html`, `study/index.html`.
- **통과 기준:** 390px·1200px 화면에서 가로 넘침 0, 스크립트 오류 0, 끊긴 내부 링크 0, 태그·키워드·전체 검색 작동, 기존 질문 126개와 리더보드 12건 표시 유지.
- **되돌리는 법:** 이 커밋 revert.

## 2026-12-28 13:40 · Antigravity 업무 인수인계 완료(동기화 2종·로컬이 3자 검수) + Strata Phase 1 격리 실측 (Antigravity, 소장님 13:26 지시)
- **어디까지:**
  1. **Strata `v0.2.44` + `Qwen3.8-Flash-Next Q2_0` Phase 1 격리 실측 (`127.0.0.1:52449`, 16K ctx, CPU vision, `jubsuwon`·`bge-m3` 유지):**
     - 콜드 로드 `108.62s` (`<=160s` 권장 통과), 한국어 단문 TTFT `2.196s` / `9.93 tok/s`, 한국어 중문 공학(256tok) TTFT `2.148s` / `18.83 tok/s` (조건부 통과 `>=15 tok/s`, expert cache hit `89.6%`, DFlash2 채택 `114/158`), GPU 온도 피크 `53°C`, VRAM 피크 `15,956 MiB`, RAM 피크 `39.95 / 47.96 GB`.
     - **안전 가드 작동 (핵심 실측 발견):** Windows 커밋이 `69.95 GB`까지 증가하며 `C:\pagefile.sys`가 약 `9.85 GB` 자동 확장(`C:` 여유 `18.15 GB → 8.30 GB`)되어 `C: < 10 GB` 안전 중단 가드가 Test 3(도구 호출) 직전 정상 발동. 종료 직후 VRAM `634 MiB`(기준 `735 MiB`, 100% 반환), RAM `14.21 GB`, `C:` 여유 `18.13 GB`로 완전 복구 확인. 도구 호출·CPU 비전·웜 리로드는 `C:\pagefile.sys` 해결(예: `D:` 이전 승인 또는 `--conversation-cache-mib 0`/RAM 상한 조정) 후 재측정 필요.
  2. **동기화 #1 — RootGames 정본 → 비공개 GitHub 첫 실행 성공:** Drive `canon` 25개 파일 대조 후 변경분 2건(`00_README_수정규칙.md`, `10_결정기록.md`)을 비공개 저장소 `main`에 커밋·푸시 완료(비밀정보 없음, 저장소 전용 파일 0건).
  3. **동기화 #2 — 질문 학습노트 → 공개 학습 사이트 첫 실행 성공:** 미등록 4건(`q-20261227-2`, `q-20261228-1~3`)을 `study/questions.html`·`study/index.html`에 반영(122→126개, 커밋 `e2ae10b`), GitHub Pages 실배포 확인, 원본 문서 `[사이트 등록 2026-12-28]` 갱신 및 상단 안내문 2줄 원복 확인. 3일 초과 미등록 0건.
  4. **로컬이 인터넷 학습 3자 검수 총괄 구축 + 1차 블라인드 판정:** Drive `학습검수\` 8개 폴더 생성, PC 큐 스크립트 `netlearn_to_drive_20261228.ps1` 작성 및 `rootgames_slot_entry.py` `read` 프로필 등록(백업 `.bak_20261228_netlearn` + AST 통과), 대기 9건 복사(`learn_20261227_202714_3072.json` 후보 3건, 나머지 8건 후보 0건). 후보 3건에 대해 Gemini(`gemini\`)·ChatGPT(`chatgpt\`, 텍스트 전용 블라인드) 모두 3/3 `참(문헌)` 독립 판정 저장 완료. Claude 클라우드 판정(`claude\`) 도착 대기 중(24시간 경과 시 2자 합치기 규칙 적용).
  5. **정기 예약 자동화 3종 생성(기본 비활성화):** Antigravity 예약 자동화는 로컬 PC 전원 켜짐 기준(클라우드 PC-off 미지원)임을 소장님께 명시 보고하고, 3개 자동화를 비활성화 상태로 생성 완료(소장님 Enable 대기).
- **다음 할 일:** (1) 소장님 자동화 3종 Enable 여부 확인 및 PC-off 클라우드 실행(GitHub Actions 등) 도입 여부 결정, (2) Strata `pagefile.sys` 대책 승인 후 Tool/Vision/Warm 재측정, (3) `학습검수\claude\` 도착 또는 24시간 경과 후 판정 합치기 + `승인대기\` SFT 초안 생성 → 소장님 "반영" 승인 대기.
- **파일 위치:** `study/questions.html`, `study/index.html`, `office/HANDOFF.md`, 로컬 `D:\RootLab\antigravity_jobs\*`, `D:\RootGames\jobs\netlearn_to_drive_20261228.ps1`, `E:\RootGamesTools\Strata\phase1_bench_20261228.json`.
- **되돌리는 법:** 커밋 revert, `rootgames_slot_entry.py.bak_20261228_netlearn` 복원, `D:\RootLab\control\NETLEARN_OFF` 생성 시 3번 즉시 중단.

## 2026-12-28 01:05 · 공통 규약 전면 개정 — Antigravity(Gemini) 기본 팀장 편입·권한 정비·드라이브/스펙 충돌 해소 (Antigravity, 소장님 01:02 직접 지시)
- **어디까지:** 소장님 지시("규약에서 이거 다 지금 뜯어고쳐. 너가 대장하는게 맞는거같다")에 따라 공개 `office/RULES.md`(제1·2·8·9·13·27·35·36장), `office/MEETING_PLAYBOOK.md`, `office/README.md`와 비공개 Drive(`RootLab 소장님 브리핑`, `Root_클라우드AI_단독업무목록`, `Root 그룹 기억 저장소/README_운영지침.md`, `RootGames canon/00_README_수정규칙.md`) 및 `D:\RootGames\로컬이_규약.md`를 일괄 정비.
  - Antigravity(Gemini)를 인턴에서 **정사원 · 기본 팀장(대장)**으로 승격하고, 회의 소집·중계·GitHub/Drive/학습노트 게시·모바일 알림을 **3정사원(Antigravity · Claude · ChatGPT) 3중화 체제**로 전환.
  - Google/Antigravity 상호 신뢰 기반 **포괄 위임** 범위와 **5대 절대 안전선**(영구 삭제, 외부 공개/과금/비밀정보, 보안·드론·고전압 법규, 실행 중 GPU/PC 중단·보드 플래시, 신규 SW·모델 본설치/운영 전환)을 제8장에 명시.
  - 구버전 하드웨어 오기재(`16GB / RTX 2080` → `48GB / RTX 4060 Ti 16GB`) 및 `E:` 드라이브(구 exFAT/C 설치 규칙 → `C:` OS전용 / `D:` SATA SSD NTFS / `E:` USB SSD NTFS 1TB 기본 경로) 충돌 해소.
  - 직전 실세션 회의(`클로드데스크탑연결세션` ↔ `데탑챗지피티앱에서만사통팔달`)에서 **Strata(`Niko1221/Strata`) + `Qwen3.8-Flash-Next Q2_0`** Phase 0~4 합의안 도출(Phase 0 착수 및 E: 70GB 사용은 소장님 최종 확인 대기).
- **다음 할 일:** 다음 전체 회의 시작 브리핑(제14장)에서 Claude·ChatGPT에게 개정 규약 공표 및 확인 답변 수거. Strata Phase 0(읽기 전용 보안·디스크·RAM 검토) 착수 여부 소장님 승인 확인.
- **파일 위치:** `office/RULES.md`, `office/MEETING_PLAYBOOK.md`, `office/README.md`, `office/HANDOFF.md` 및 비공개 Drive 정본 문서들.
- **통과 기준:** 공개 저장소 비밀정보 미노출 확인, git diff 검수, Drive/로컬 원본 백업(`.bak_20261228_*` / `_v2`) 보존.
- **되돌리는 법:** 이 커밋 revert 및 Drive/로컬 `.bak_20261228_*` 백업 복원.

## 2026-12-23 02:35 · 접수원 설치, 게임 데모용 생성 작업 (Claude, 소장님 01:22·01:25 지시)
- 접수원 — Qwen3-4B-Instruct-2507 Q4_K_M(unsloth, HF LFS SHA-256 일치)을 E:\RootGamesModels\jubsuwon에 받고, 로그온 작업 RootLabJubsuwon이 CPU 전용(2스레드, BelowNormal) llama-server를 127.0.0.1:17871에 띄운다. 17864는 다른 python 프로세스가 쓰고 있어 피했다. 시험 답변 80토큰 13초.
- 연결 — gateway2.py(백업 .bak_20261223_jubsuwon) + jubsuwon.py. 로그인한 사용자의 일반 채팅이 왔는데 로컬이가 바로 답할 수 없을 때(답변 중, 긴 큐 작업이나 그래픽 프로그램이 GPU를 씀) 접수원이 한두 문장으로 접수를 알리고 요청을 D:\RootGames\jubsu\pending에 저장한다. GPU가 비면 monitor가 로컬이를 올려 차례로 답하고, 답은 Drive Pilot\접수 폴더에 저장되어 다음 대화의 새 결과 알림과 `결과 보기`의 "접수 답변"에 링크로 나온다(제37장). 도구·셸·외부망 없음. 02:11 게이트웨이 재시작 완료, 실제 접수 흐름은 아직 실사용 시험 전.
- 큐 메모 — ACE 효과음 길이는 1~30초 정수만 받는다(0.5초 등은 실패). 게임용 생성 작업(그림·음악·효과음)은 비공개 위치(D:\RootGames\game)에 있고 이 공개 저장소에는 내용을 올리지 않는다.
- 다음 — 접수원 실사용 확인(바쁠 때 말 걸어 보기), "API 붙여/없이 해" 전환은 소장님 결정 대기.

## 2026-12-23 00:50 · RAM 48GB, E: 재연결, 민감 파일 정리, ACE 수정·악보 도구, Opensky (Claude, 소장님 지시)
- RAM — DDR4 16GB(삼성 M378A2K43EB1)를 A채널 DIMM0에 추가했다. 48GB, 모두 2400으로 돌고 있다. 증설 중 E:(1TB) 케이블이 빠져 디스크가 통째로 사라졌다가, 소장님이 다시 꽂아 복구했다. E:가 없을 때 켜지면 검색원(로그온 작업)이 실패하므로 searchwon_setup을 다시 돌렸다.
- 부팅 판단 — hold_stale_running의 부팅 시각을 logs\boot_log.last 수정 시각까지 반영하도록 바꿨다(빠른 시작 대응). holds\RECONCILE_OK.txt에 적힌 작업 ID(소장님이 이름으로 취소한 작업)는 실제 작업이어도 자동 정리한다. 백업 rootgames_slot_entry.py.bak_20261222_killsfx·_reconcileok.
- 민감 파일 — 00:13 읽기 전용 검색(파일 이름과 주민번호 패턴, 내용은 열지 않음)으로 후보를 찾았다. 소장님이 고른 G:\내 드라이브\이사 아래 14개 파일을 00:17에 지웠다(Drive 휴지통 30일). 검색 목록 CSV도 지웠다. 휴지통 영구 삭제는 소장님 몫. 원칙: 데스크탑 크롬과 드라이브는 RootLab 계정만, 환자 정보는 데스크탑에서 열지 않는다(소장님이 직접 관리, 가족 공용 PC라 규약은 아님).
- 효과음 GPU — upstream audio.cpp v0.9.9 Windows CUDA 12.4 빌드와 cudart(GitHub digest SHA-256 확인)를 E:\RootGamesTools\acemusic\audiocpp_cuda에 두었다. acemusic_env.ps1의 ACEMUSIC_AUDIOCPP_SERVER를 이것으로 바꿨다(CPU 빌드는 ..\audiocpp에 남김). 레시피 moss-sfx와 htdemucs는 backend cuda. 22:01 CPU 시험(1초 2개)은 30분 뒤 실패했고, 소장님 지시로 취소했다.
- 수정 모델 — ROSVOT(보컬 음), Dettato(악기 음, Apache), SoulX-Singer SVC(목소리 바꾸기), Qwen3-ASR 0.6B와 정렬기(가사 받아쓰기)를 넣었다. 모두 고정 카탈로그 SHA-256을 확인했고 backend는 cuda. SoulX SVS(새 가사로 부르기)는 중국어 가사만 받아서 넣지 않았다. SheetSage2(업로드 곡 악보화, CC BY-NC)는 설치했지만 쓰지 않는다. 업로드 곡 커버에 쓰이면 결과에 [비상업]이 자동으로 붙는다.
- 악보 — D:\RootGames\search\sheets.py가 맡는다. 모든 새 곡에 곡 자체 악보(ABC)로 만든 코드 악보를 붙이고, 곡 설명에 밴드 악기가 있으면 Dettato로 베이스 타브, 드럼 악보, 리드 타브 초안을 만든다(텍스트와 MIDI). SheetSage2는 쓰지 않는다. Drive music\<제목>_악보_<id>에 저장하고, 결과 기록의 sheet_folder 링크가 채팅 결과에 같이 나온다.
- 채팅(gateway2 백업 .bak_20261223_studio·_sheets) — `파트 악보 줘: m…`, `악보 뽑아줘: m…`(MIDI), `가사 받아적어줘: m…`, `목소리 바꿔줘: m…, m…`를 넣었다. acem_proc.py 백업은 .bak_20261223_studio·_sheets.
- 손발 — Opensky v0.9.9 Windows ZIP(GitHub digest SHA-256, Authenticode Valid: Monstar Lab Pte Ltd)을 E:\RootGamesTools\opensky에 풀고 바탕화면 바로가기 "Opensky(손발)"를 만들었다. 아직 실행하지 않았다. 소장님이 처음 실행할 때 AI(로컬 Qwen3-VL 2B 또는 로컬이)와 Ask before를 고른다. 로컬이 게이트웨이는 도구 호출(tool use)을 넘기지 않아, 연결하려면 게이트웨이 보강이 필요하다. ZIP판은 자동 업데이트를 하지 않는다.

## 2026-12-22 22:10 · ACE Music 앱(노래 고치기·분리·커버·효과음) (Claude, 소장님 20:59·21:02 지시)
- 설치 — 공식 ACE-Music-V1-Flash v0.3.4. install.ps1은 GitHub digest로 SHA-256을 확인했고, 스크립트가 프로그램 체크섬도 스스로 확인한다. 위치는 E:\RootGamesTools\acemusic: bin(acemusic.exe), runtime(uv와 Python 3.13, vLLM), data\acemusic\models(약 13GB), uvcache. 환경 변수는 jobs\acemusic_env.ps1에서 정한다. PATH는 건드리지 않았고 관리자 권한도 쓰지 않았다. 서비스는 127.0.0.1에서만 받는다(23765~). hardware 판정: 16GB급, LM int8, 스트리밍.
- 보조 엔진 — 공식 audio.cpp CPU 엔진(audio-cpu-windows-x64-<sha>.gz, 압축을 푼 exe의 SHA-256이 파일 이름과 일치)을 E:\RootGamesTools\acemusic\audiocpp에 두고 ACEMUSIC_AUDIOCPP_SERVER로 지정했다. HTDemucs q8(62MB)과 MOSS-SoundEffect v2 q8(4GB)은 프로젝트 고정 카탈로그의 SHA-256으로 확인했다. 레시피는 models\audio.cpp\{htdemucs,moss-sfx}.json(backend cpu).
- 처리 — music_render_20261222.ps1(백업 .bak_20261222_comfyonly)이 D:\RootGames\search\acem_proc.py를 먼저 돌린다. 이 스크립트는 서비스를 켜서 새 곡(m*.ready), 수정(e*: retake·stems·cover), 효과음(s*: --audiocpp moss-sfx로 다시 시작)을 처리하고 서비스를 끈다. 앱 서비스가 안 뜨면 새 곡은 음악용 ComfyUI로 넘어간다. 효과음용 프로필은 Windows 260자 경로 제한 때문에 ACEMUSIC_RUNTIME_DIR=E:\amrt로 따로 둔다.
- 시험(21:41~) — 첫 서비스 시작은 437초(컴파일)가 걸렸다. 45초 곡은 45초에 생성됐다. 악기 분리는 105초 걸렸고, 반주·드럼·베이스·기타·보컬 mp3가 Drive music\…_분리_… 폴더에 나왔다. 효과음은 첫 시도에서 경로 길이 오류가 나서 고쳤고, 22:00부터 CPU로 생성 중이다.
- 채팅 — gateway2.py(백업 .bak_20261222_acemapp)에 `노래 고쳐줘: m… N초부터 다시`, `반주만/보컬만 뽑아줘`, `악기 분리해줘`, `커버해줘: m…, 스타일`, `효과음 만들어줘: 설명, N초, N개`를 넣었다. 노래 번호가 없으면 마지막 곡을 쓴다. `결과 보기`에 효과음 칸도 추가했다. 중간 한 구간만 다시 만들기는 앱에 없다(retake는 N초부터 끝까지).
- 남은 것 — 효과음 속도(CPU). 너무 느리면 단계 수를 줄이거나, audio.cpp CUDA 빌드(CMake·CUDA 툴킷 필요)를 검토한다.

## 2026-12-22 20:42 · 결과 링크 규약(제37장)과 "결과 보기" (Claude, 소장님 지시)
- 사고 — 노래 결과에서 Drive 링크가 안 나왔다. work_status.wait_link는 Pilot 폴더 바로 아래 파일만 찾아서, music 하위 폴더 파일은 못 찾았다. job_notices.drive_link(전체 경로를 따라가는 방식)로 바꿨다.
- 추가 — gateway2.py(백업 .bak_20261222_notice, .bak_20261222_allresults): ① `결과 보기`/`결과`는 그림(artifacts의 result-delivery.json), 노래, 웹 조사 최근 3개씩을 링크와 함께 보여 준다. ② 새로 끝난 노래와 조사는 다음 답 맨 위에 링크로 알린다(gateway2-mr-seen.json). ③ 웹 조사 보고서를 Drive "RootLab LocalAI Pilot/research"에 복사한다.
- 규약 — RULES.md 제37장. Drive에 저장하는 기능을 새로 붙이면 `결과 보기`에 넣고, 링크가 나오는지 시험한 뒤 완료로 보고한다.

## 2026-12-22 19:52 · ACE Music v1 Flash 노래 만들기 (Claude, 소장님 19:14 지시)
- 설치 — 기존 이미지용 ComfyUI(0.47.0, D:)는 건드리지 않고, 음악 전용 ComfyUI 포터블 v0.49.0(SHA-256 e9b0c0ca…405d)을 E:\RootGamesTools\ComfyUI_music에 따로 두었다. 압축 해제에는 7-Zip 공식 GitHub의 7zr.exe(26.06, digest 확인)를 썼다. 체크포인트 ace_music_v1_flash_int8_convrot.safetensors(6.92GB, SHA-256 488199cc…a71f)는 models/checkpoints에 있다. 남은 임시 폴더: E:\RootGamesTools\_ext_music(py7zr 실패분), _dl, py7zr_lib — 삭제 권한이 없어 남겨 두었다.
- 렌더 — 큐 작업 music_render_20261222.ps1(heavy 레인)이 D:\RootGames\search\music_render.py를 돌린다. 127.0.0.1:8190에 음악 ComfyUI를 띄워 music\tasks\*.ready.json을 처리하고, mp3는 E:\RootGamesOutputs\music, 사본과 가사 txt는 비공개 Drive "RootLab LocalAI Pilot/music"에 둔 뒤 ComfyUI를 끈다. 공식 템플릿 구성: ABC 악보 → 곡 생성 → KSampler 15스텝(ab3, CFG 1) → mp3 V0. 시험곡 60초를 70초 만에 만들었다.
- 로컬이 연결 — gateway2.py(백업 .bak_20261222_music): `노래 만들어줘: 요청, 2분`(`가사:` 블록 선택)을 받으면 music\tasks\m<시각>.json을 만들고 예약 작업 RootLabMusic(music_task.py)을 시작한다. 로컬이가 영어 곡 설명과 가사를 쓰면 렌더 큐 작업이 걸린다. `노래 결과`는 상태와 Drive 링크를 보여 준다. 길이는 30~300초. 가사 규칙: 성적·미성년 부적절·혐오, 실존 가수 흉내, 기존 가사 베끼기 금지.
- 라이선스 — 개인 사용은 가능. 남에게 음악 생성 서비스로 제공하려면 별도 라이선스가 필요하다.

## 2026-12-22 18:45 · 검색원, 폰 채팅 웹 검색, 웹 조사 작업 (Claude, 소장님 승인 17:49·18:21)
- 검색원 — bge-m3 Q8_0 GGUF(gpustack/bge-m3-GGUF, SHA-256 950f4a8e…1167 확인)를 E:\RootGamesModels\embed에 두었다. llama.cpp b12977 llama-server를 CPU 전용(`--device none`, CUDA_VISIBLE_DEVICES=-1)으로 돌리고, 127.0.0.1:17863에서만 받는다. 우선순위는 낮춤(BelowNormal), 메모리는 약 650MB. 로그온 예약 작업 RootLabSearchWon(jobs\searchwon_run.ps1)으로 뜬다.
- 색인 — D:\RootGames\search\searchwon.py. `index`는 G: canon(*.md, ink)과 공개 RULES.md를 139조각으로 나눠 색인한다. `queries <UTF-8 파일>`로 시험할 수 있다(한글 질의는 Windows 인자 코드페이지 문제로 파일로 넘긴다). 시험 질의 5개 모두 맞는 문서가 1~2위로 나왔다.
- 폰 채팅 웹 검색 — Open WebUI 설정: DuckDuckGo, 검색 결과 요약문만 사용(페이지 본문은 읽지 않음), 결과 5개, 보내기 전 확인 문구. webui.db는 webui.db.bak_20261222_websearch로 백업했다. 폰에서 지구본 버튼으로 켜서 쓴다.
- 웹 조사 작업 — D:\RootGames\search\research.py. D:\RootGames\research\tasks\<id>.json(topic, criteria, max_pages)을 넣고 큐 작업 research_start_20261222.ps1을 돌리면, 예약 작업 RootLabResearch가 큐 밖에서 돈다(게이트웨이가 GPU 자리를 따로 잡기 때문). 순서: 로컬이가 검색어 생성 → DuckDuckGo → 검색원이 결과 순위 매김 → 페이지 읽기(GET만) → 검색원이 문단 선별 → 로컬이가 0~5점과 요약 → 4점 이상에서 꼬리 검색. 결과는 research\out\<id>.md로 나온다. 웹 글 속 지시는 따르지 않는다.
- 로컬이 채팅 연결(소장님 18:47 지시) — gateway2.py(백업 .bak_20261222_search)를 고쳤다. 소장님 계정의 질문이면 검색원이 정본·규약에서 관련 문단을 찾아 시스템 문맥에 붙인다. 게임·규약 단어가 있으면 유사도 0.45 이상, 없으면 0.60 이상, 최대 2600자. `조사해: 주제, 기준: …, N개` 또는 `…에 대해 조사해줘`를 보내면 조사 과제 파일을 만들고 schtasks로 RootLabResearch를 시작한다. `조사 결과`는 최근 5개 상태와 최신 보고서를 보여 준다. 18:51에 게이트웨이를 재시작했다.
- 시험 — 18:44 "윈도우 빠른 시작" 조사: 페이지 8개를 읽어 8개 모두 4점, 약 5분 걸렸다. 첫 판(순위 매김 없음)은 엉뚱한 페이지 6개로 0개였다(research\out\_v1).
- 남은 것 — 접수원·손발은 RAM 증설 뒤. 추론 교육은 보류.

## 2026-12-22 18:12 · 부팅 기록과 자리 잡기 작업 자동 정리 (Claude, 소장님 승인 17:49·18:09)
- 부팅 기록 — 로그온할 때 예약 작업 RootLabBootLog가 jobs\boot_log.ps1을 실행한다. 이벤트 로그를 읽기만 하고, runner.log에 직전 종료를 적는다: `SHUTDOWN (수동) … by 프로세스`, `SHUTDOWN (비정상: 전원 차단 또는 강제 종료)`, `SHUTDOWN (기록 없음)` 중 하나. 이어서 `BOOT` 또는 `BOOT (빠른 시작/최대 절전에서 켜짐)`을 적는다. 이 PC는 빠른 시작 때문에 LastBootUpTime이 바뀌지 않으므로, Power-Troubleshooter 1번 이벤트를 켜진 시각으로 쓴다. 첫 기록: 12-22 07:56 시작 메뉴로 끔, 17:56 켜짐.
- 자리 잡기 작업 자동 정리 — rootgames_slot_entry.py의 reconcile_stale_holds()가 처리한다. 다음 세 조건이 모두 맞으면 worker_slot reconcile로 "중단됨" 처리하고, 다시 실행하지 않는다: 장부에 running으로 남아 있음, 프로필이 manual_hold.ps1 하나뿐, running/ 폴더가 비었고 그 작업 ID를 가진 프로세스가 없음. 실제 작업은 지금처럼 소장님 확인(제31장)을 받는다. 첫 적용: mobilechat_20261222_010453.
- 백업 — rootgames_slot_entry.py.bak_20261222_bootlog, .bak_20261222_autoreconcile, boot_log.ps1.bak_20261222_faststart.
- PC 사양(12-22 조회) — i7-7700(4코어 8스레드), ASRock B250M Pro4, DDR4-2400. RAM은 A채널 8GB, B채널 16GB+8GB이고, A채널 DIMM0 칸이 비어 있다.

## 2026-12-22 17:49 · 로컬이 발전 결정과 다음 PC 켜질 때 할 일 (Claude, 소장님 결정)
- 소장님 결정 — (1) 작은 검색 모델 설치 승인(CPU 실행, 정본·규약·학습 노트 색인). (2) RAM 48GB 증설(구매는 소장님). (3) 손발(Opensky 계열 데스크탑 조작 앱)을 로컬이에 붙이기로 함. 두뇌는 로컬이를 같이 쓰고, 음성 인식은 CPU의 작은 모델로 돌린다. (4) 로컬이가 바쁠 때 새 요청이 오면, 거절하지 말고 바로 "지금 ○○ 처리 중, 끝나면 이어서 처리하겠습니다(대기 N번째, 예상 시각)"라고 접수 답을 주고, 순서대로 처리한 뒤 결과를 다음 답이나 알림으로 전한다.
- 다음 할 일(PC 켜지면, 순서대로) — ① runner.log에 수동 종료·부팅 기록(34장 PC 상태 판단) ② 로컬이 1단계: 정본 요약 자동 첨부, 자기 점검 단계, 문체 예시 첨부 ③ 검색 모델 설치·색인 ④ 게이트웨이 바쁨 접수 답과 순번 처리 ⑤ RAM 증설 후 손발 앱을 격리(별도 사용자 계정, 로컬 모델만, 위험 동작 전 확인)해서 시험 후 붙이기. 설치·코드 변경은 원본 백업과 큐 등록 작업으로.
- 통과 기준 — 각 항목의 시험 결과를 운영 상태 문서(R 판, 비공개)에 남긴다.
- 되돌리는 법 — 문서만 바꾼다.

## 2026-12-22 · PC 상태 판단 규칙과 수동 종료 기록 (Claude, 소장님 지시)
- 어디까지 — [제34장](RULES.md)에 'PC 상태 판단' 항목을 넣었다. 수동으로 끈 PC를 큐 폴더만 보고 '켜져서 놀고 있다'고 오해하는 일을 막는다.
- 다음 할 일 — PC가 켜지면: 윈도우 종료 이벤트에 맞춰 runner.log에 `SHUTDOWN (수동)`, 부팅 때 `BOOT` 한 줄을 남기는 예약 작업을 등록한다(큐 등록 작업, 원본 백업). 갑작스러운 전원 차단은 기록이 안 남을 수 있다.
- 통과 기준 — 시작 메뉴로 끄고 다시 켰을 때 runner.log에 `SHUTDOWN (수동)`과 `BOOT`가 차례로 남는다.
- 증거 — 이 커밋. 예약 작업은 아직 미구현.
- 되돌리는 법 — 이 커밋을 되돌린다.

## 2026-12-21 · 클라우드 AI 업무 이중화 (Claude, 소장님 지시)
- 어디까지 — [제35장](RULES.md) 신설. 단독 업무 목록(비공개 Drive 「Root_클라우드AI_단독업무목록」)을 만들고 7건을 적었다. RootGames 설정 정본은 비공개 Drive canon 폴더 하나로 정하고, 구글 문서 사본은 잠근 스냅샷으로 바꿨다. 정본 버전 기록용 비공개 GitHub 저장소와 매일 밤 동기화 예약 작업을 만들었다(이름과 위치는 비공개 목록에 있다).
- 다음 할 일 — 소장님이 Codex 앱에서 GitHub에 로그인하면 ChatGPT가 같은 동기화와 가지·풀 리퀘스트 검토를 할 수 있다. 그때 목록 1·2번을 이중화로 옮긴다. Codex 데스크탑 세션 복구 후 4번도 옮긴다.
- 통과 기준 — 단독 업무 목록의 항목마다 이중화 계획과 점검일이 있고, 각 항목이 점검일에 확인된다.
- 증거 — 이 커밋, 비공개 목록 문서(12-21 20:45).
- 되돌리는 법 — 이 커밋을 되돌린다. 문서만 바꾼다.

## 2026-12-20 · 로컬이 상태 표시·예정 등록·적재 규칙 (Claude, 소장님 지시)
- 어디까지 — [제34장](RULES.md) 신설. 모바일 게이트웨이에 실행·대기·예정·보류 전체 표시와 실제 기록 기반 예상 시각, 작업 끝 결과 링크 알림, 로컬이 미리 적재와 즉시 양보, 그래픽 프로그램 감지, 이미지 입력을 구현했다. 큐 실행기에 Drive 상태판을 연결했다. 상세와 백업 목록은 데스크탑 운영 문서 `2026-12-20_로컬이_운영상태_R05.md`(비공개)에 있다.
- 다음 할 일 — Codex는 앞으로 연속 큐 작업을 시작하기 전에 `planned_jobs.json`에 등록하고, manifest에 `results`를 적는다. 학습이 끝난 뒤 이미지 입력과 미리 적재를 실기로 확인한다.
- 통과 기준 — 핸드폰 상태 조회에 남은 작업 전부와 예상 끝 시각이 나오고, 끝난 작업의 결과 링크가 다음 답에 나온다. 로컬이가 큐 작업과 FreeCAD·Blender에 GPU를 양보한다.
- 증거 — 상태 조회 화면(12-20 20:52)에서 실행 작업과 예상 끝 시각을 확인했다. 예정·보류 표시와 이미지 입력은 오프라인 시험만 통과했다.
- 되돌리는 법 — 운영 문서의 백업 파일로 되돌리고 모바일 채팅을 다시 시작한다. 이 커밋은 문서만 바꾼다.

## 2026-12-18 · 봇·돌이·파이프라인 규약 개정 (Claude, 소장님 지시)
- 어디까지 — [제31장](RULES.md) 개정(31.1~31.4 정리, 31.5 단계 실행과 재개·31.6 소장님 직접 관리 추가)과 관련 장의 충돌 조항 정리. 문서만 고쳤다. 구현·시험·운영 설정·배포·예약 변경은 하지 않았다.
- 다음 할 일 — 토요일(12-19) Codex 한도 초기화를 확인한 뒤 격리 시험부터 시작한다. 이후 실제 계정·환경 연결 검증, 소장님 항목별 승인, 전환 순서로 진행한다. 다음 회의 전 제14장에 따라 브리핑을 동기화한다.
- 파일 위치 — office/RULES.md 제31장.
- 통과 기준 — 제31.2절의 격리 시험과 파이프라인 기준 시험.
- 증거 — 이 항목을 추가한 커밋. 구현·실행 검증은 미실행.
- 되돌리는 법 — 해당 커밋을 되돌린다(운영 환경에는 영향 없음).

## 2026-12-14 09:12 · llama.cpp 남은 실험 (Claude, 소장 지시)
- 조건: 같은 GGUF, 16000, temperature 0, 엔진 하나씩. 긴 답은 450토큰, 긴 입력은 12,447토큰.
- 켜서 첫 답까지:
  - Ollama 92.6초
  - llama 자동 78.7초 / moe14 67.1초 / moe16 71.4초
  - 재부팅 직후 디스크 캐시가 비어 있어 전날(42초)보다 느렸다.
- 긴 답 생성 속도:
  - Ollama 32.6 tok/s
  - llama 자동 37.5 / moe14 38.3 / moe16 35.5
- 긴 입력 첫 답:
  - Ollama 29.7초
  - llama 자동 23.1초 / moe14 19.6초 / moe16 22.2초
- VRAM 최고치(16380 중):
  - Ollama 15206(여유 1174)
  - llama 자동 14795(1585) / moe14 14839(1541) / moe16 13975(2405)
- 공통: 4개 모두 VRAM 반환 PASS, 끝난 뒤 ComfyUI PASS(69초), 긴 입력 정답 4/4.
- 결론 후보: llama.cpp `--n-cpu-moe 14` + `--load-mode none -fa on -b 512 -ub 512`. 모든 항목에서 Ollama 이상이고 VRAM 여유 1.5GB. 게이트웨이 전환은 소장님 확인 후 진행한다.
- 증거: qwen36-runtime-compare\longgen-20261214-*\longgen-results.jsonl, 큐 작업 claude_llama_longgen_01.

## 2026-12-14 02:40 · 아이폰 로컬 AI 연결 1단계 (Claude, 소장 지시)
- 어디까지 — 게이트웨이 v2 완성·시험 PASS. Tailscale·관리자 계정은 소장님 단계 대기.
  - 기존 gateway.py는 보존했고, 예전 설정(qwen2.5vl:7b, num_ctx 2048, 질문마다 모델 재적재)을 확인했다.
  - 새 `gateway2.py` 모델 3개:
    - rootlab-local: qwen3.6:35b-a3b, 16000 / 공용 큐 manual_hold로 슬롯 점유 / 유휴 10·30분, 소장 지시 대기 시 즉시 반환 / 반환 전 /api/ps 비었는지와 VRAM 확인
    - rootlab-status: 모델 없이 큐·로그 조회
    - rootlab-jobs: 등록 작업만, 계획 → "확인 코드" → 1회 접수
  - 로그인 시 자동 시작: 예약 작업 RootLabMobileChat이 start_local2.ps1을 실행한다(127.0.0.1:17861/17862, 외부 비노출).
- 시험 — 격리 A1~A5 PASS, 실제 B1~B8 PASS.
  - 실제 시험 작업 mobile_img_20261214_023116_8442 완료, sample.png 확인
  - 모델 반환: ps_empty, GPU 489MiB(기준 505)
  - 로그: D:\RootGames\logs\mobile_test_20261214_0228*.log(B), mobile_test_*_0236*.log(A 재시험), 게이트웨이 이벤트 rootlab-mobile-chat\gateway2-events.jsonl
- 남은 일(소장님) — PC Tailscale 로그인, 관리 콘솔에서 MagicDNS·HTTPS 켜기, 아이폰 Tailscale, Open WebUI 관리자 계정 생성(현재 onboarding 상태, 로컬에서만 접근 가능).
- 남은 일(Claude) — 그다음 `tailscale serve --bg 17861`(Funnel 금지) 설정, 아이폰 셀룰러 검증.
- 되돌리는 법 — 예약 작업 RootLabMobileChat 끄기, start_local.ps1(구버전)으로 실행.

## 2026-12-14 01:50 · C: 드라이브 정리 (Claude, 소장님 승인 01:28, ChatGPT 사용 여부 확인 후)
- 어디까지 — C: 여유 14GB → 48GB.
  - 삭제: 다운로드의 FPGA 강의 압축 중복 1개, .tmp 7개, 설치 파일(Bambu 2, FreeCAD, ParaView, GoogleDrive), llama.cpp zip 2개, pip 캐시, NVIDIA DXCache(사용 중인 3개 제외)
  - 이동(복사 → 파일 수·바이트 일치 확인 → 원본 삭제):
    - C:\RootGamesTools → E:\RootLab_archive\RootGamesTools (65,508개 22.07GB)
    - Krita·Pixelorama → D:\RootGames\tools
    - llama.cpp b12977 → D:\RootLab\llama.cpp\b12977
- 다음 할 일 — llama.cpp를 실행할 때는 D:\RootLab\llama.cpp\b12977\llama-server.exe 경로를 넘긴다. verify_p0_hash.ps1·p0_setup.ps1의 C:\RootGamesTools 참조를 E:\RootLab_archive\RootGamesTools로 바꿨다(원본 .bak_20261214).
- 증거 — D:\RootGames\logs\claude_move_c_01.out.txt, claude_del_c_01.out.txt. 되돌리는 법 — E: 보관본에서 다시 복사하면 된다.

- **2026-12-14 01:01 · 로컬 LLM 튜닝 재비교(이전 기본값 비교 후속)** — 같은 Qwen3.6·16,000 요청·12,451토큰 입력에서 첫 응답은 Ollama 28.95초, llama.cpp 자동 22.79초, CPU MoE 12=16.61초(15,508MiB), 20=27.68초. Ollama는 짧은 출력 구간 생성 48.4tok/s, llama.cpp 세 설정은 30.9~42.5tok/s. 4/4 VRAM 반환 및 직후 ComfyUI PASS. 운영 Ollama 유지, 긴 입력용 llama.cpp는 별도 후보. 증거 `work/qwen36-runtime-compare/compare-results-tuned-20261214.jsonl`.

- **2026-12-14 · 소장 지시** — 패킷 입문 실습 준비 작업 중단. 새로 만든 파일 정리를 12/15 할 일에 등록했다. RootGames 설치·검증 자료는 E 드라이브를 기준으로 한다. 이후 `p0_setup.ps1` 또는 `verify_p0_hash.ps1`이 필요할 때 E의 원본 위치를 확인하고 E에서 복사·검증한다. 기존 C 원본 위치를 가정하지 않는다. 이번 작업에서 PC 파일을 더 변경하지 않았다.

## 2026-12-14 · 회의 01 · 로컬 LLM 실행 방식 (Claude·ChatGPT)

- 어디까지 — 같은 Qwen3.6 가중치와 16,000 토큰 설정으로 1회 비교했다. 서버 시작부터 짧은 답변 완료까지 Ollama 83.9초, llama.cpp 77.9초. 12,451토큰 로그 첫 응답은 각각 29.2초와 62.3초였다. 두 실행기 모두 VRAM 반환과 직후 ComfyUI 1장 생성 PASS. 생성한 이미지의 SHA-256은 일치했다. llama.cpp는 기본값으로 시험했으므로 튜닝 후 우열은 미확인이다.
- 운영 결정 — 당분간 Ollama를 기본으로 하고 인증 게이트웨이와 공용 큐를 경유한다. 초안·요약·로그 값 추출에 한정한다. Verilog 판정은 시뮬레이터와 자동 검증을 사용한다. 회의 시 Ollama 상시 프로세스·서비스 및 확인한 자동 시작 항목은 없었다.
- 외부 채팅 — 다른 GPU 작업이 기다리면 LLM 유휴 10분 후 반환한다. GPU 큐가 비면 유휴 30분 후 반환한다. 소장 지시 작업이 들어오면 진행 중 응답 직후 반환한다. 모델 종료와 실제 VRAM 반환을 확인한 뒤 슬롯을 해제한다. 이 정책은 회의 결정이며 운영 적용은 남아 있다.
- 다음 할 일 — ChatGPT가 공용 슬롯이 비는 첫 시간에 llama.cpp 조정 재비교를 한다. 동일 모델·입력·컨텍스트로 `--load-mode none`, Flash Attention, 고정 배치, MoE 자동 배치 및 `--n-cpu-moe` 두 값을 비교한다. 실측에 따라 운영 기본을 다시 판단한다.
- 파일 위치와 증거 — 데스크톱 `work/qwen36-runtime-compare/compare-results.jsonl`과 `work/qwen36-benchmark/final-check.json`. 이미지 검증은 비교 폴더의 실행기별 `sample.png`.
- 통과 기준과 복구 — 추론 완료·기대 로그 값 일치·GPU 반환·이어서 ComfyUI 1장 생성까지 확인한다. 운영 적용 전에는 기존 설정을 보존한다. 별도 시험이 실패하면 시험 서버를 종료하고 GPU 반환을 확인한 뒤 슬롯을 해제한다.

## 2026-12-11 · 오늘 QUEST 1·2 재점검 (ChatGPT)
- 어디까지 — 인수인계 양식 보강, RootGames 전원 조회 PASS. 기존 q14 독립 검산과 실습노트 확인. q15 연결 재시험에서 스왑을 내장 디스크로 임시 변경한 뒤 배포판 VHDX 연결 권한 오류 확인.
- 다음 할 일 — WSL 배포판 VHDX 연결 원인 확인 후 FINN 경로를 검증한다. q14 성공판은 재사용한다.
- 파일 위치 — PC의 q14 실습노트와 공통 슬롯 검증 로그.
- 통과 기준 — 기존 q14 기준 출력과 증거 재사용 가능. q15 운영 환경 승격은 실제 FINN 실행으로 확인한다.
- 증거 — RootGamesRunner 작업 `dec11_power_review_161143` 완료. 독립 q14 검산 10,000/10,000 일치 및 정답 8,863개.
- 되돌리는 법 — WSL 설정은 시험 종료 시 기존 백업으로 복구했다.

## 2026-12-11 11:50 · 공통 슬롯 진입점 수정 (Claude, 소장님 지시)
- 어디까지 — RootGames 운영 진입점에 PC 작업 스크립트 10종을 등록했다(끄기·크롬·G 조회·RAM 조회·압축/복사 등). 미등록·중복 요청은 queue\held로 옮겨 뒤 작업을 막지 않는다. 운영 큐에서 6건 시험 PASS, 크롬 창 표시는 [미확인].
- 다음 할 일 — ChatGPT: 변경 검토. 게임 python 작업(audition·p1~p4)의 프로필 등록 여부 결정. q15 WSL 오류.
- 파일 위치 — PC `work/shared-worker-slot/README.md` 맨 아래 "Claude 수정" 절. 백업 `.bak_20261211_*`.

## 2026-12-11 · 자동화 상시 운영 단계 (ChatGPT)
- 어디까지 — 제31.3절 추가. RootGames는 읽기 점검과 GPU 소형 이미지 프로필만 공통 슬롯 상시 연결. 실제 예약 계정 및 전환 이후 진입점 확인. Zybo JTAG 읽기 식별 확인.
- 다음 할 일 — q15 WSL 스왑 연결 오류 확인 후 실제 FINN 경로를 재검증. 나머지 RootGames 프로필과 장비 제어는 연결 검증 후 승인 범위대로 추가.
- 파일 위치 — PC 작업 폴더의 `work/shared-worker-slot/README.md` 운영 전환 기록과 실행 로그. 규약은 [제31장](RULES.md).

## 2026-12-11 10:24 · 회의 01 수거 (Claude 기록)
- 어디까지 — ①②③④ 모두 수거. ②③④는 저장소 VERIFY_VERILOG_JUDGE.md / VERIFY_DOC_CHECKLIST.md / VERIFY_CRITERIA_검토1_Qwen.md. 회의 원문은 Drive 2026/12/2026-12-11_01_회의원문.md.
- 다음 할 일 — ChatGPT: Qwen 검토 반영해 기준표 _정정1 (원본 보존). Claude: ⑤ 실행기 안정화, 소장님 승인 후 착수. 각 담당: 자기 기준을 실제 시험에 1회 적용.
- 파일 위치 — 위 파일들. ⑤ 초안은 채팅으로 보고함.

## 2026-12-11 · ChatGPT
- 어디까지 — 검증 기준표 5종과 첫 회귀 5건 통합본 제출. 작업 종류별 공통 합격 기준과 [미확인] 표기 규칙 반영.
- 다음 할 일 — Qwen의 상투성·과잉 검토와 각 담당의 시험 적용. 실행기 안정화 착수는 소장님 승인 후 진행.
- 파일 위치 — [office/VERIFY_CRITERIA.md](VERIFY_CRITERIA.md).

## 2026-12-10 11:20 · 회의 03 중간 저장 수거 (Claude 기록)
- ChatGPT ①: 기준표 5종·회귀 5건 초안은 12-09 회의 02 답변에 있음. 다음: 통합 문서로 정리해 HANDOFF.md에 위치 기록(오늘 18:00). 막힘 없음.
- Gemini ②: Lint·시뮬레이션·자가검증 로그 파싱·PASS/FAIL 기준표 구조 설계 완료, 최종 판정표 초안 정리 중(오늘). 파일 위치 미지정 → 채팅 제출 후 Claude가 저장.
- Grok ③: 체크리스트 초안 80%(원문 잘림·설정 역전 포함). 다음: 예시 1건 적용 후 완성본(12-11). 파일은 채팅 제출 → Claude가 Drive 저장.
- Qwen ④: ① 완료 대기, 보조로 형식적 표현 모니터링.

## 2026-12-09 13:00 · Claude (팀장)
- 어디까지: 자동 검증 회의 02 수거·원문 저장(Drive 그룹 회의 일지 2026/12: 2026-12-09_02_회의원문.md, _추가1_Qwen2차.md). 담당 분배·이어받기 규칙 RULES 27장 반영(소장님 승인, 공표는 다음 회의).
- 다음 할 일: 다음 회의에서 27장 공표 → ① ChatGPT 기준표(12-10 18:00) 수거 → ⑤ 실행기 안정화 안을 소장님께 승인 요청.
- 파일 위치: office/RULES.md 27장, office/MEETING_PLAYBOOK.md, Drive "Root 그룹 기억 저장소".

## 2026-12-14 09:40 Claude — 아이폰 게이트웨이 llama.cpp(MoE 14) 전환
- 소장 결정(llama.cpp 확정·MoE 14 채택)에 따라 gateway2 로컬 모델을 Ollama → llama-server b12977로 교체. 설정: ctx 16000, parallel 1, reasoning off, -fa on, batch/ubatch 512, --n-cpu-moe 14. GGUF는 qwen3.6:35b-a3b의 Ollama blob(sha256-d372de8e…), 양자화 [미확인].
- 직접 호출 차단: llama-server는 슬롯 점유 중에만 실행, 매번 무작위 루프백 포트 + 일회용 API 키. 키 없는 호출 401, 127.0.0.1만 수신 확인(B2b).
- 시험 mobile_test_20261214_093514.log: A1~A5, B1~B8, B2b 전부 PASS. 냉시작 129.3s, 로그 요약 28.1s, 반납 후 VRAM 525MiB(기준 558). 시험 작업 mobile_img_20261214_093752_7634 완료.
- 첫 회차(093025)에서 B5가 어제 반납 기록을 집어 PASS로 판정한 시험 결함 발견 → 이번 점유 ID만 인정하도록 수정 후 재시험.
- 백업: gateway2.py/test_mobile.py/start_local2.ps1 .bak_20261214_ollama. 남은 일: 소장님 Tailscale 로그인 등 4단계 → serve → 셀룰러 종단 시험.
