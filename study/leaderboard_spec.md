# RootLab AI·공학 대회·리더보드 주간 추적 지침

이 문서는 `study/leaderboard.html` 자동 갱신 에이전트(Antigravity Cloud Automation 등)가 따르는 공개 기술 추적 규격입니다.

## 1. 추적 중점 분야 7종 (필수 분야 태그)
1. **`드론·자율비행`**: 자율비행·드론 레이싱·군집·GPS 없는 환경 탐사 (AI Grand Prix, A2RL Drone Championship, ISRO Robotics Challenge, IROS/RoboCup)
2. **`생명과학AI`**: 유전체 변이·조절 기능(AlphaGenome, Borzoi, Enformer, Evo 등) → 단백질·복합체·RNA 구조·결합(AlphaFold, Boltz, Chai, CASP) → 약물·항체 생성·후보 검증(Isomorphic Labs, Insilico Medicine, Recursion, Xaira, Chai Discovery, TDC). SOTA·독립 재현·습식/전임상/임상 결과 구분 및 단계 간 연결 설명
3. **`의료영상`**: 치과 CBCT·구강영상, 흉부영상 (Grand Challenge, ODIN 등)
4. **`추론·로봇`**: 범용 추론·로봇·자율주행·AI 컴퓨팅 (ARC Prize, embodied AI 대회, MLPerf)
5. **`보안·방어`**: 방어 보안·자동 취약점 탐지/패치·RF/카운터드론 탐지 (DARPA AIxCC, CyberSecEval, Cybench, SWE-Sec, 무선/RF 신호 분류 벤치마크; 공격·악용 도구 제외, 탐지·패치·방어 중심)
6. **`칩·AI하드웨어`**: FPGA·ASIC·엣지 NPU·저비트 양자화(W1/W2/FP4)·온디바이스 추론 (MLPerf Tiny/Edge/Inference, ISFPGA/FCCM/DAC 경연, OpenLane/Tiny Tapeout/RISC-V NPU, 로컬 LLM 양자화·추론 실측 벤치마크)
7. **`허깅페이스`**: Hugging Face **모델(Models) · 데이터셋(Datasets) · 앱(Spaces)** 중 ① 주간 트렌딩·다운로드/좋아요 상위 화제작 ② **RootLab 맞춤 추천**(로컬 LLM·소형 추론·저비트 양자화/GGUF/FP4, 엣지/TinyML/FPGA, 드론·로봇 VLA·정밀 계측, 생명과학·의료영상, 방어 보안·RF, 코딩/소프트웨어, 게임 3D/월드모델, 음악·오디오 도구)

## 2. 조사·검증 규칙
- 공식 주최 측 자료, 원 논문, 공식 프로젝트 발표(허깅페이스는 공식 모델/데이터셋 카드 및 Space 원문)를 최우선으로 확인하고 원문 링크를 반드시 포함한다.
- 발표일과 실제 대회일·실험일을 구분한다.
- 과제·평가지표·이전 대비 차이·우승 방법/논문·코드 공개 여부·필요 데이터/하드웨어·현장 일반화 가능성·드론/의료/보안/하드웨어 시사점을 간결히 적는다.
- 허깅페이스 항목은 **유형(`Model` / `Dataset` / `Space`)**, **선정 사유(`상위·화제작` / `RootLab 맞춤 추천`)**, **라이선스·규모(파라미터/용량)·로컬 실행 가능성(VRAM·하드웨어 요구)**을 명시하며, 단순 리포스트·얇은 API 래퍼·홍보성 스페이스는 제외한다.
- 비교 불가능한 벤치마크를 단순 순위화하지 않으며, **`[공개 리더보드/회사 발표]`**와 **`[독립 재현/현장·임상 검증]`**을 구분한다.
- 단순 순위 변동·홍보성 발표는 제외한다.
- `study/leaderboard.html` 기존 항목과 중복되지 않게 확인한다.
- 지난 보고 이후 의미 있는 변화가 없으면 파일을 수정하거나 커밋하지 않고 `"이번 주 의미 있는 변화 없음"`만 짧게 보고하고 종료한다.

## 3. HTML 반영 규칙 (`study/leaderboard.html` & `study/index.html`)
- `study/leaderboard.html`의 `<!-- LEADERBOARD_ENTRIES_START -->` 바로 아래(최신순)에 아래 형식의 `<article>` 카드를 삽입한다.
- 기존 헤더·스타일·스크립트·기존 카드는 훼손하지 않는다.
- `study/index.html`의 `<span id="lbcount">N건 보고</span>` 숫자를 새 총 건수로 갱신한다.
- **공개 저장소 안전선:** 개인·가족·재무·환자·이메일·비밀번호·토큰·내부 IP 정보는 절대 기록하지 않는다.
- 커밋 메시지: `study: AI·공학 리더보드 주간 보고 YYYY-MM-DD (N건)` 으로 `main`에 커밋·푸시한다.

### 카드 템플릿
```html
<article class="card study-entry" id="lb-YYYYMMDD-1" data-tags="분야태그 세부태그">
  <h2>대회/연구 제목</h2>
  <div class="tagrow"><button type="button" class="keyword" data-key="분야태그">#분야태그</button></div>
  <p class="meta">보고일 YYYY.MM.DD · 발표일 YYYY.MM.DD / 대회·실험일 YYYY.MM.DD · [독립 검증 또는 공식 발표]</p>
  <h3>핵심 변화 및 지표</h3>
  <p>과제, 평가지표, 이전 결과 대비 변화, 우승 방법 요약.</p>
  <h3>코드·하드웨어 및 연구 시사점</h3>
  <p>코드 공개 여부, 필요 데이터/하드웨어, 현장 일반화 가능성, RootLab 연구 시사점.</p>
  <p>원문: <a href="https://..." target="_blank" rel="noopener">공식 출처 제목</a></p>
</article>
```
