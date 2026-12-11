# ② Verilog 테스트벤치 자동 판정 틀 (Gemini 제출, 2026-12-11 회의 01)

> 담당 Gemini / 보조 ChatGPT. Claude가 채팅에서 수거해 옮김. 코드 안의 비교·논리 연산자(`!==`, `==`, `&&`, `;`)는 수거 과정에서 깨져서 Claude가 원래 형태로 되살렸다. 아직 실제 테스트벤치에서 돌려 보지 않음 [미확인].

## 1) 판정 흐름
1. **Lint**: `verilator --lint-only -Wall top.v` → 종료 코드 0, `%Error`/`%Warning` 0건.
2. **시뮬레이션**: `iverilog -g2012 -o sim.out top.v tb_top.v && timeout 10s vvp sim.out > sim.log` → 타임아웃(124) 없이 `$finish`까지 감.
3. **로그 파싱**: `grep -E "^\[TB_RESULT\]" sim.log` → MISMATCH·ERROR·X/Z 0건, 요약 줄 있음.
4. **판정**: 세 단계를 모두 통과하고 요약 줄이 PASS일 때만 PASS. 그 밖에는 모두 FAIL.

## 2) 자가검증 템플릿 (SystemVerilog)
```systemverilog
module tb_dut;
  int err_cnt = 0, total_cnt = 0;
  logic signed [15:0] got, exp;

  task automatic check(input string tag, input logic signed [15:0] g, e);
    total_cnt++;
    if (g !== e) begin // X/Z까지 포함하는 4-state 엄격 비교
      $display("[MISMATCH] %s | got=%0d (0x%0h) exp=%0d (0x%0h)", tag, g, g, e, e);
      err_cnt++;
    end
  endtask

  initial begin
    // ... 입력 넣고 #10 기다림 ...
    check("CASE_0", got, exp);
    if (err_cnt == 0 && total_cnt > 0)
      $display("[TB_RESULT] PASS total=%0d err=0", total_cnt);
    else
      $display("[TB_RESULT] FAIL total=%0d err=%0d", total_cnt, err_cnt);
    $finish;
  end
endmodule
```

## 3) 로그 판정 규칙
**PASS** (모두 만족해야 함)
- Lint와 시뮬레이션 프로세스의 종료 코드가 0 (타임아웃·크래시 없음)
- `[MISMATCH]`, `Fatal`, `Error` 0건
- 로그 끝에 `^\[TB_RESULT\] PASS total=[1-9][0-9]* err=0$`가 정확히 1줄

**FAIL** (하나라도 있으면 바로 FAIL)
- `[TB_RESULT] FAIL`이 찍힘, err≠0, total=0
- `$stop`·무한루프·타임아웃으로 중간에 멈춰 요약 줄이 없음
- 출력에 x/z가 섞여 `!==` 비교에서 불일치

## 4) 회귀 사례: q14 부호 확장
- 원인: 11비트 부호 있는 값 -109(`11'h793`)를 16비트로 늘릴 때 부호 확장(`{{5{x[10]}}, x}`) 대신 0 확장(`{5'd0, x}`)을 하면 `16'h0793` = +1939가 됨.
- 잡는 과정: 기대값 `-16'sd109` → `check("Q14_SIGN_EXT", got, -16'sd109)`에서 `[MISMATCH] ... got=1939 exp=-109` → `[TB_RESULT] FAIL total=1 err=1` → 자동 FAIL.

## 5) 중간 저장
- 어디까지 — 최종본 제출 (흐름·템플릿·로그 규칙·q14 회귀)
- 다음 할 일 — 실제 테스트벤치 파일에 적용해 검증
- 파일 위치 — 이 파일
