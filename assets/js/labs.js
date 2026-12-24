/* ==========================================================================
   USCapital_YKT — 8 Interactive Matching & Trading-Rule Visualization Labs
   MarketAtlas 2-column .labbox design (Controls Left / Live Canvas Right)
   100% vanilla JS, zero external dependencies (works offline & GitHub Pages)
   ========================================================================== */
window.USCM = window.USCM || {};

(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtNum(n) {
    return Number(n).toLocaleString('en-US');
  }

  function boldify(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  /* ========================================================================
     LAB 8 (NEW STAR LAB): LULD · MWCB(CB) × Closing Auction 충돌·특수 트랙
     Reflects 2026.12.23_3 PDF revisions & error corrections (p.73~75, 87~88, 101~102)
     ======================================================================== */
  function renderCloseHaltLab(el) {
    var venue = 'compare';   // 'nasdaq' | 'nyse' | 'compare'
    var evt = 'luld';        // 'luld' | 'halt' | 'mwcb12' | 'mwcb3'
    var trig = '15:57';      // '15:24' | '15:30' | '15:48' | '15:52' | '15:57'
    var cond = 'normal';     // 'normal' | 'collar' | 'shortage'

    var timeMins = { '15:24': 15 * 60 + 24, '15:30': 15 * 60 + 30, '15:48': 15 * 60 + 48, '15:52': 15 * 60 + 52, '15:57': 15 * 60 + 57 };

    function evaluate() {
      var m = timeMins[trig];
      var isAfter1525 = m >= 15 * 60 + 25;
      var isAfter1550 = m >= 15 * 60 + 50;
      var isAfter1555 = m >= 15 * 60 + 55;

      // MWCB Level 3
      if (evt === 'mwcb3') {
        return {
          nasdaqTrack: '당일 잔여 거래 전면 중단',
          nyseTrack: '당일 잔여 거래 전면 중단',
          execTime: '종가 경매 미실시 (당일 종료)',
          collarRule: 'S&P 500 −20% 도달 즉시 정규장 종료',
          lateLoc: '접수 및 종가 경매 없음',
          extendGhost: false,
          reopenSkipped: true,
          stages: [
            { hit: true, title: 'MWCB Level 3 (−20%) 발동 (' + trig + ' ET)', body: '정규장(`09:30~16:00`) 중 시각과 무관하게 발동되며 당일 잔여 거래시간 전체 동안 전 시장 거래가 중단됩니다.' },
            { hit: false, title: 'Closing Cross / Closing Auction', body: '당일 재개 및 정규 종가 경매 없이 시장이 종료됩니다.' }
          ],
          alertType: 'notice',
          summary: 'MWCB Level 3(−20%)는 15:25 이후에도 발동 가능하며, 발동 즉시 당일 모든 거래가 종료됩니다.'
        };
      }

      // MWCB Level 1 / 2
      if (evt === 'mwcb12') {
        if (isAfter1525) {
          return {
            nasdaqTrack: 'MWCB 1·2 미발동 (정상 연속매매)',
            nyseTrack: 'MWCB 1·2 미발동 (정상 연속매매)',
            execTime: '16:00:00 정상 종가 경매',
            collarRule: '15:25 이후 MWCB 1·2단계 미발동 → 개별 LULD 및 종가 경매로 관리',
            lateLoc: '평소 Closing 규칙 그대로 적용',
            extendGhost: false,
            reopenSkipped: false,
            stages: [
              { hit: true, title: '15:25 이후 MWCB Level 1·2 미발동 원칙', body: '선택 시각(`' + trig + '`)은 `15:25` 이후이므로 S&P 500이 −7% 또는 −13% 하락해도 MWCB 1·2단계는 발동하지 않습니다(Level 3 −20%만 발동 가능).' },
              { hit: true, title: '이유: 종가 경매 및 마감 델타 헤징 마비 방지', body: '장 마감 직전 15분 전 시장 정지 시 패시브 ETF·파생상품 마감 헤징이 연쇄 마비될 위험이 크므로 개별 종목 LULD와 종가 경매에 가격 발견을 맡깁니다.' }
            ],
            alertType: 'note',
            summary: '15:25 이후에는 MWCB 1·2단계가 발동되지 않으며 정상 Closing Cross / Closing Auction으로 진행됩니다.'
          };
        }
        // 15:24 MWCB Level 1/2
        return {
          nasdaqTrack: 'MWCB Halt Cross (Rule 4121)',
          nyseTrack: 'MWCB Reopening → (15:50 미재개 시) 16:00 Closing',
          execTime: cond === 'normal' ? '15:39 재개 → 16:00 정상 종가' : '15:39 → 15:44 → 15:49 (5분 연장)',
          collarRule: 'Nasdaq Rule 4121: 불균형 쪽 Collar 5%($3 이하 $0.15)씩 확대 / NYSE: 15:50 이후 Reopening 중단',
          lateLoc: '15:39 재개 시 정상 Closing 진행 / 15:50 초과 연장 시 특이 Case 주의',
          extendGhost: false,
          reopenSkipped: false,
          stages: [
            { hit: true, title: '15:24 MWCB Level 1/2 발동 → 15분 전 시장 정지', body: '전 시장 접속체결 중단. `15:39:00`에 주상장거래소에서 첫 재개 판단을 수행합니다.' },
            { hit: cond !== 'normal', title: 'Nasdaq Rule 4121: 5분 단위 연장 & Collar 5% 확대', body: '재개 시 불균형이 있으면 Display Only Period를 **5분 단위 연장**하며 불균형 쪽 Collar를 기준가의 **5%(주가 `$3` 이하 `$0.15`)**씩 넓힙니다.' },
            { hit: cond !== 'normal', title: '특이 Case: MWCB 재개가 15:50 이후까지 지속된다면?', body: '**Nasdaq**: MWCB 정지 종목은 **Hybrid Closing Cross(Rule 4754(b)(7)) 적용 대상이 아니며**, `Rule 4121`에도 `15:50` 기한이 명시되어 있지 않습니다(발생 가능성은 희박하나 규정 미명시 특이 케이스). **NYSE**: `15:50` 이후에는 Reopening Auction을 실시하지 않고 정지 유지 상태로 `16:00` Closing Auction을 진행합니다.' }
          ],
          alertType: 'notice',
          summary: '15:24 MWCB 발동 시 15:39 재개 판단 후 불균형이 지속되면 Rule 4121로 5분 연장됩니다. Nasdaq에서 MWCB는 Hybrid Closing Cross 대상이 아니라는 점이 LULD·일반 Halt와의 결정적 차이입니다.'
        };
      }

      // LULD or General Regulatory Halt BEFORE 15:50 (15:24 / 15:30 -> normal reopen before 15:50)
      if (trig === '15:24' || trig === '15:30') {
        var reopenStr = trig === '15:24' ? '15:29' : '15:35';
        return {
          nasdaqTrack: evt === 'luld' ? '장중 LULD Halt Cross (' + reopenStr + ' 재개)' : '장중 일반 Trading Halt Cross',
          nyseTrack: '장중 Reopening Auction (' + reopenStr + ' 재개)',
          execTime: reopenStr + ' 장중 재개 → 16:00 정상 종가',
          collarRule: '재개 시 Collar 이탈 시 5분 단위 연장(Display Only Period), 15:50 이전 재개되면 정상 Closing',
          lateLoc: '15:50 이전 거래 재개 완료 → 정상 Closing 규칙 적용',
          extendGhost: false,
          reopenSkipped: false,
          stages: [
            { hit: true, title: trig + ' 정지 발동 → 5분 정지 후 ' + reopenStr + ' 재개 경매', body: '15:50 이전이므로 상장거래소가 독점적으로 Reopening Auction(Halt Cross)을 진행해 장중 연속매매로 복귀합니다.' },
            { hit: true, title: '재개 후 LULD 신규 밴드 공표 → 정상 16:00 종가 경매', body: '공식 재개 체결가를 새 기준가로 LULD 밴드를 재설정하고, 15:50부터 평소와 동일하게 Closing Cross / Closing Auction이 진행됩니다.' }
          ],
          alertType: 'note',
          summary: trig + ' 발동 건은 15:50 이전에 장중 재개가 완료되므로 특수 종가 트랙을 타지 않고 정상 16:00 Closing으로 이어집니다.'
        };
      }

      // 15:48 (started before 15:50, still halted past 15:50) or 15:52 or 15:57
      var isLuld = evt === 'luld';
      var lateLocStatus = !isAfter1550
        ? '15:50 이전 시작 → Late LOC 접수 불가 (Reject)'
        : (!isAfter1555
          ? '15:50~15:55 시작 → First Reference Price 존재 시 접수 (Nasdaq BBO 미참조)'
          : '15:55 이후 시작 → First 또는 Second Reference Price 존재 시 접수 (Nasdaq BBO 미참조)');

      var nasdaqPriceNote = '';
      if (cond === 'normal') {
        nasdaqPriceNote = isLuld
          ? '최근 Auction Collar 또는 정지 시점 LULD 밴드 + 임계치(**Benchmark Price 범위**) 안에서 균형가 체결.'
          : '마지막 공표 Auction Collar ± `max($1, 최초 Ref × 비율)`(`$1` 이하는 `$0.50`)의 **Threshold Price 범위** 안에서 체결.';
      } else if (cond === 'collar') {
        nasdaqPriceNote = isLuld
          ? 'Benchmark 범위 이탈 & 불균형 존재 → **Benchmark 경계 가격**으로 체결 (불균형 없으면 가장 가까운 공표 밴드 가격). **연장하지 않음!**'
          : 'Threshold 범위 이탈 & 불균형 존재 → **상/하한 Threshold Price**로 체결 (불균형 없으면 Auction Reference Price). **연장하지 않음!**';
      } else {
        nasdaqPriceNote = '체결 가능 수량 부족 → **Cross 미실행, Nasdaq 마지막 체결가**를 공식 종가로 확정.';
      }

      var nysePriceNote = cond === 'shortage'
        ? 'Direct Close 요건 미충족 또는 DMM 판단 시 **DMM Manual Close**로 전환되어 수십 초~1~2분 지연 체결 가능(단, LULD 만료 시각 16:02 때문이 아닌 DMM Manual Close 절차!).'
        : '평상시 Closing Collar 대신 **Reopening Auction에서 가장 최근에 넓혀진 Auction Collar** 적용 후 `16:00` Closing Auction 체결.';

      return {
        nasdaqTrack: isLuld ? 'LULD Closing Cross (Rule 4754(b)(6))' : 'Hybrid Closing Cross (Rule 4754(b)(7))',
        nyseTrack: 'Reopening 생략 → 정지 유지 16:00 Closing',
        execTime: venue === 'nasdaq'
          ? '16:00:00 정각 (연장 없음!)'
          : (venue === 'nyse'
            ? (cond === 'shortage' ? '16:00 (DMM Manual Close 지연 가능)' : '16:00 (만료 16:02 연장 없음!)')
            : '양사 모두 16:00 실행 (LULD 만료 연장 없음)'),
        collarRule: isLuld
          ? 'Nasdaq: Benchmark Price 범위 / NYSE: 최근 넓혀진 Reopening Collar'
          : 'Nasdaq: Threshold Price (±max($1, Ref×비율)) / NYSE: 최근 넓혀진 Reopening Collar',
        lateLoc: lateLocStatus,
        extendGhost: trig === '15:57',
        reopenSkipped: true,
        stages: [
          {
            hit: true,
            title: '1단계: 장중 Reopening Auction 생략 (15:50~16:00 정지 유지)',
            body: (trig === '15:48'
              ? '`15:48`에 정지가 시작되어 `15:50`까지 재개되지 못한 상태입니다.'
              : '`' + trig + '`에 정지가 발동되었습니다' + (trig === '15:57' ? '(원래 5분 만료 시각은 `16:02`이나 **16:02까지 연장하지 않음!**)' : '') + '.') +
              ' 장중 연속매매 재개 없이 **정지 상태 그대로 `16:00` 종가 경매**로 진입합니다.'
          },
          {
            hit: venue !== 'nyse',
            title: '2단계 [Nasdaq XNAS]: ' + (isLuld ? 'LULD Closing Cross (Rule 4754(b)(6))' : 'Hybrid Closing Cross (Rule 4754(b)(7))'),
            body: nasdaqPriceNote + ' 체결 우선순위는 **`가격 → 표시(Display) → 시간`** 순. **Late LOC**: ' + lateLocStatus + ' (주문자 옵션별 Sliding 또는 거부).'
          },
          {
            hit: venue !== 'nasdaq',
            title: '3단계 [NYSE XNYS]: Reopening 호가 취소 & 평소 Closing 규칙 유지',
            body: '**Reopening Auction용 호가는 전면 취소**되며, **MOC / LOC / Closing D-Order의 입력·취소는 평소 Closing Auction 규칙을 그대로 따릅니다.** ' + nysePriceNote
          }
        ],
        alertType: trig === '15:57' ? 'notice' : 'note',
        summary: trig === '15:57'
          ? '[기존 오류 교정 핵심] 15:57에 LULD Pause가 걸려도 16:02까지 종가 경매를 연장하지 않습니다! Nasdaq은 16:00 정각 LULD Closing Cross로, NYSE도 만료시각 연장 없이 16:00 Closing Auction으로(DMM Manual Close 지연만 별도 예외) 종가를 결정합니다.'
          : '15:50~16:00 정지 종목은 장중 Reopening 없이 정지 상태로 16:00 종가 경매 특수 절차를 따릅니다.'
      };
    }

    function drawTimelineSvg(res) {
      // Scale: 15:20 (920) -> 16:05 (965), total 45 mins across x=32..648
      var minStart = 920;
      var minSpan = 45;
      var xOf = function (mins) { return 32 + ((mins - minStart) / minSpan) * 616; };
      var m = timeMins[trig];
      var tx = xOf(m);
      var x1525 = xOf(925);
      var x1550 = xOf(950);
      var x1555 = xOf(955);
      var x1600 = xOf(960);
      var x1602 = xOf(962);

      var haltEnd = evt === 'mwcb3' ? xOf(965) : (evt === 'mwcb12' && m < 925 ? xOf(m + 15) : (m >= 948 ? x1600 : xOf(m + 5)));
      var svg = '';

      // Background zones
      svg += '<rect x="32" y="24" width="' + (x1525 - 32).toFixed(1) + '" height="84" fill="var(--tint)" opacity="0.55" rx="4" />';
      svg += '<rect x="' + x1550.toFixed(1) + '" y="24" width="' + (x1600 - x1550).toFixed(1) + '" height="84" fill="var(--warn-bg)" opacity="0.92" rx="4" />';
      svg += '<rect x="' + x1600.toFixed(1) + '" y="24" width="' + (648 - x1600).toFixed(1) + '" height="84" fill="var(--soft)" opacity="0.7" rx="4" />';

      // Key vertical rules
      [
        [920, '15:20', 0, false],
        [925, '15:25 MWCB마감', 16, false],
        [939, '15:39', 0, false],
        [950, '15:50 Reopen마감', 0, true],
        [955, '15:55', 0, false],
        [960, '16:00 종가', -6, true],
        [962, '16:02', 14, false]
      ].forEach(function (pt) {
        var px = xOf(pt[0]);
        var strong = pt[3];
        svg += '<line x1="' + px.toFixed(1) + '" y1="22" x2="' + px.toFixed(1) + '" y2="112" stroke="' + (strong ? 'var(--navy)' : 'var(--line)') + '" stroke-width="' + (strong ? '1.8' : '1') + '" stroke-dasharray="' + (strong ? '' : '3 3') + '" />';
        svg += '<text x="' + (px + pt[2]).toFixed(1) + '" y="129" text-anchor="middle" fill="' + (strong ? 'var(--navy)' : 'var(--muted)') + '" font-size="' + (strong ? '10' : '9') + '" font-weight="' + (strong ? '700' : '500') + '">' + pt[1] + '</text>';
      });

      // Zone labels (clean upper lane at y=36)
      svg += '<text x="' + ((32 + x1525) / 2).toFixed(1) + '" y="36" text-anchor="middle" fill="var(--blue)" font-size="9" font-weight="700">MWCB 1·2</text>';
      svg += '<text x="' + ((x1550 + x1600) / 2).toFixed(1) + '" y="36" text-anchor="middle" fill="var(--warn-ink)" font-size="9.5" font-weight="700">15:50~16:00 특수 트랙 구간</text>';

      // Event bar (lowered to y=60 so narrow-bar label at y=53 has clear separation below y=36)
      if (!(evt === 'mwcb12' && m >= 925)) {
        var bw = Math.max(8, haltEnd - tx);
        svg += '<rect x="' + tx.toFixed(1) + '" y="60" width="' + bw.toFixed(1) + '" height="24" rx="6" fill="' + (evt === 'mwcb3' ? '#c92a2a' : 'var(--blue)') + '" />';
        var barLabel = evt === 'mwcb3' ? '당일 종료' : (res.reopenSkipped ? '정지 유지' : '정지');
        if (bw >= 56) {
          svg += '<text x="' + (tx + bw / 2).toFixed(1) + '" y="76" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">' + barLabel + '</text>';
        } else {
          svg += '<text x="' + (tx + bw / 2).toFixed(1) + '" y="53" text-anchor="middle" fill="var(--blue)" font-size="9" font-weight="700">' + barLabel + '</text>';
        }
      } else {
        svg += '<circle cx="' + tx.toFixed(1) + '" cy="72" r="6" fill="#098677" />';
        svg += '<text x="' + (tx + 10).toFixed(1) + '" y="76" fill="#098677" font-size="10" font-weight="700">MWCB 1·2 미발동 (정상 매매)</text>';
      }

      // Ghost crossed-out extension if 15:57 LULD/Halt
      if (res.extendGhost) {
        svg += '<rect x="' + x1600.toFixed(1) + '" y="60" width="' + (x1602 - x1600 + 22).toFixed(1) + '" height="24" rx="5" fill="var(--danger-bg)" stroke="#dc2626" stroke-dasharray="3 2" />';
        svg += '<line x1="' + x1600.toFixed(1) + '" y1="60" x2="' + (x1602 + 22).toFixed(1) + '" y2="84" stroke="#dc2626" stroke-width="2" />';
        svg += '<text x="' + (x1602 + 12).toFixed(1) + '" y="100" text-anchor="middle" fill="var(--danger-ink)" font-size="9.5" font-weight="700">✗ 16:02 연장 안 함</text>';
      }

      // Execution pin at 16:00 (unless mwcb3)
      if (evt !== 'mwcb3') {
        svg += '<circle cx="' + x1600.toFixed(1) + '" cy="72" r="7" fill="#098677" stroke="var(--surface)" stroke-width="2" />';
        svg += '<text x="' + x1600.toFixed(1) + '" y="16" text-anchor="middle" fill="#098677" font-size="10.5" font-weight="800">★ 16:00 종가 경매</text>';
      }

      // Trigger pin
      svg += '<circle cx="' + tx.toFixed(1) + '" cy="72" r="5" fill="#cc5a12" stroke="var(--surface)" stroke-width="1.5" />';
      svg += '<text x="' + Math.min(tx, x1600 - 36).toFixed(1) + '" y="100" text-anchor="middle" fill="#cc5a12" font-size="9.5" font-weight="700">발동 ' + trig + '</text>';

      return '<div class="chart-svg-wrap" style="border:1px solid var(--line);border-radius:12px;padding:10px 8px 6px;background:var(--surface);margin-bottom:14px">' +
        '<svg viewBox="0 0 680 146" role="img" aria-label="LULD·MWCB와 Closing Auction 타임라인">' + svg + '</svg>' +
      '</div>';
    }

    function draw() {
      var res = evaluate();
      var compareTable =
        '<div class="tablebox" style="margin-top:16px"><table><thead><tr><th>정지 사유 (15:50~16:00)</th><th>Nasdaq (XNAS)</th><th>NYSE (XNYS)</th></tr></thead><tbody>' +
          '<tr class="' + (evt === 'luld' ? 'win' : '') + '"><td>LULD Trading Pause</td><td><strong>LULD Closing Cross</strong> (Rule 4754(b)(6)) · Benchmark 범위 · <strong>16:00 정각(연장 없음)</strong></td><td>15:50 이후 Reopening 중단 · Reopening 호가 취소 · <strong>16:00 Closing(만료 연장 없음)</strong> · 평소 MOC/LOC/D-Order 유지 · 최근 넓혀진 Collar · DMM Manual Close 지연만 가능</td></tr>' +
          '<tr class="' + (evt === 'halt' ? 'win' : '') + '"><td>일반 규제적 Trading Halt</td><td><strong>Hybrid Closing Cross</strong> (Rule 4754(b)(7)) · Threshold 범위(±max($1, Ref×비율)) · <strong>16:00 정각(연장 없음)</strong></td><td>동일: 15:50 이후 Reopening 중단 → 정지 유지 상태로 16:00 Closing Auction 진행</td></tr>' +
          '<tr class="' + (evt === 'mwcb12' ? 'win' : '') + '"><td>MWCB Level 1·2 (15:25 이전 발동)</td><td>15:39 재개 판단 → <strong>Rule 4121</strong> 5분 연장(Collar 5% 확대). <strong>Hybrid Closing 대상 제외</strong>, 15:50 초과 시 규정 미명시</td><td>15:25 이전 발동·15분 정지 → 15:50까지 미재개 시 Reopening 중단 후 16:00 Closing Auction 진행</td></tr>' +
        '</tbody></table></div>';

      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 08 · 2026.12.23 개정 핵심</div>' +
            '<h2>LULD · MWCB × Closing Auction</h2>' +
            '<section><b>거래소 선택</b><div class="options">' +
              '<button type="button" aria-pressed="' + (venue === 'compare') + '" data-ch-v="compare">양사 비교</button>' +
              '<button type="button" aria-pressed="' + (venue === 'nasdaq') + '" data-ch-v="nasdaq">Nasdaq</button>' +
              '<button type="button" aria-pressed="' + (venue === 'nyse') + '" data-ch-v="nyse">NYSE</button>' +
            '</div></section>' +
            '<section><b>정지 사유 (Event)</b><div class="options" style="flex-wrap:wrap">' +
              '<button type="button" aria-pressed="' + (evt === 'luld') + '" data-ch-e="luld">LULD Pause</button>' +
              '<button type="button" aria-pressed="' + (evt === 'halt') + '" data-ch-e="halt">규제 Halt</button>' +
              '<button type="button" aria-pressed="' + (evt === 'mwcb12') + '" data-ch-e="mwcb12">MWCB 1·2</button>' +
              '<button type="button" aria-pressed="' + (evt === 'mwcb3') + '" data-ch-e="mwcb3">MWCB 3</button>' +
            '</div></section>' +
            '<section><b>발동 시각 (ET)</b><div class="options" style="flex-wrap:wrap">' +
              ['15:24', '15:30', '15:48', '15:52', '15:57'].map(function (t) {
                return '<button type="button" aria-pressed="' + (trig === t) + '" data-ch-t="' + t + '">' + t + '</button>';
              }).join('') +
            '</div></section>' +
            '<section><b>체결·수급 조건</b><div class="options" style="flex-wrap:wrap">' +
              '<button type="button" aria-pressed="' + (cond === 'normal') + '" data-ch-c="normal">범위 내 수렴</button>' +
              '<button type="button" aria-pressed="' + (cond === 'collar') + '" data-ch-c="collar">Collar 이탈</button>' +
              '<button type="button" aria-pressed="' + (cond === 'shortage') + '" data-ch-c="shortage">수량부족/DMM</button>' +
            '</div></section>' +
            '<div class="notice" style="margin-top:6px"><b>2026.12.23 오류 교정 요약</b><p>기존 "15:57 LULD → 16:02 연장 / NYSE MOC·LOC 제한 일부 해제" 서술은 오류였습니다. 실제 양 거래소는 <strong>만료 시각(16:02)까지 종가 경매를 연장하지 않습니다.</strong></p></div>' +
          '</div>' +
          '<div class="result">' +
            '<div class="split"><h3>' + esc(evt === 'luld' ? 'LULD Trading Pause' : evt === 'halt' ? '일반 규제적 Halt' : evt === 'mwcb12' ? 'MWCB Level 1·2' : 'MWCB Level 3') + ' (' + trig + ' ET 발동)</h3><small>' + (venue === 'compare' ? 'Nasdaq(XNAS) vs NYSE(XNYS)' : venue === 'nasdaq' ? 'Nasdaq(XNAS)' : 'NYSE(XNYS)') + '</small></div>' +
            drawTimelineSvg(res) +
            '<div class="stats">' +
              '<div><small>적용 트랙</small><strong>' + esc(venue === 'nyse' ? res.nyseTrack : res.nasdaqTrack) + '</strong></div>' +
              '<div><small>종가 체결 시각</small><strong>' + esc(res.execTime) + '</strong></div>' +
              '<div><small>Late LOC / 호가 규칙</small><strong style="font-size:13.5px;line-height:1.35">' + esc(res.lateLoc) + '</strong></div>' +
            '</div>' +
            res.stages.map(function (st) {
              return '<div class="stage ' + (st.hit ? 'hit' : '') + '"><b>' + esc(st.title) + '</b>' + boldify(st.body) + '</div>';
            }).join('') +
            '<div class="' + res.alertType + '">' + boldify(res.summary) + '</div>' +
            (venue === 'compare' ? compareTable : '') +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-ch-v]').forEach(function (b) { b.addEventListener('click', function () { venue = b.getAttribute('data-ch-v'); draw(); }); });
      el.querySelectorAll('[data-ch-e]').forEach(function (b) { b.addEventListener('click', function () { evt = b.getAttribute('data-ch-e'); draw(); }); });
      el.querySelectorAll('[data-ch-t]').forEach(function (b) { b.addEventListener('click', function () { trig = b.getAttribute('data-ch-t'); draw(); }); });
      el.querySelectorAll('[data-ch-c]').forEach(function (b) { b.addEventListener('click', function () { cond = b.getAttribute('data-ch-c'); draw(); }); });

      // On narrow mobile screens, keep the 15:50~16:02 action region scrolled into view
      var svgWrap = el.querySelector('.chart-svg-wrap');
      if (svgWrap && svgWrap.scrollWidth > svgWrap.clientWidth && timeMins[trig] >= 15 * 60 + 48) {
        svgWrap.scrollLeft = svgWrap.scrollWidth - svgWrap.clientWidth;
      }
    }
    draw();
  }

  /* ========================================================================
     LAB 1: Price Display Sliding (Nasdaq Price to Comply)
     ======================================================================== */
  function renderSlidingLab(el) {
    var step = 1;
    var states = {
      1: {
        badge: 'STEP 1 · 초기 슬라이딩',
        nbo: '$100.00 (타 거래소 NYSE)',
        working: '$100.00',
        display: '$99.99',
        sip: 'NBB $99.99 × NBO $100.00',
        cls: 'notice',
        msg: '전국 NBO가 `$100.00`일 때 자사(Nasdaq)에 **Post-Only 매수 `$100.00`** 주문이 유입되었습니다. 그대로 `$100.00`으로 공개하면 Locked Market(Rule 610(e)) 위반이므로 **실제 매칭가(Working)는 `$100.00`으로 유지**하고 **외부 공개가(Display)만 `$99.99`로 1틱 밀어(Slide-Down)** SIP에 전송합니다.'
      },
      2: {
        badge: 'STEP 2-A · 자사 $100.00 매도 유입',
        nbo: '$100.00 (타 거래소 NYSE)',
        working: '$100.00 → 즉시 체결!',
        display: '체결 후 소멸',
        sip: '체결 테이프: $100.00 (Nasdaq)',
        cls: 'note',
        msg: '외부에는 `$99.99`로 보이지만 자사(Nasdaq) 내부 매칭 엔진은 Working Price를 **`$100.00`**으로 관리합니다. 자사에 **`$100.00` 매도 주문**이 들어오면 Slid 상태였던 Post-Only 매수 `$100.00` 주문과 **즉시 `$100.00`에 체결**됩니다.'
      },
      3: {
        badge: 'STEP 2-B · 원상복구 (Unsliding)',
        nbo: '$100.01 (상승 갱신)',
        working: '$100.00',
        display: '$100.00 (재게시)',
        sip: 'NBB $100.00 × NBO $100.01',
        cls: 'note',
        msg: '타 거래소 NBO가 **`$100.01`**로 올라가 잠김(Lock) 위험이 해소되자, Nasdaq 엔진은 Slide-Down 처리했던 매수 주문의 외부 공개가를 **다시 `$100.00`으로 원상복구(Unsliding / Re-pricing)**해 SIP에 수정 전송합니다.'
      }
    };

    function draw() {
      var st = states[step];
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 01 · RULE 610(e) &amp; 611</div>' +
            '<h2>Price Display Sliding</h2>' +
            '<section><b>시나리오 단계 선택</b><div class="options" style="flex-direction:column;gap:8px">' +
              '<button type="button" aria-pressed="' + (step === 1) + '" data-sl-step="1">1. 초기 슬라이딩 ($100→$99.99)</button>' +
              '<button type="button" aria-pressed="' + (step === 2) + '" data-sl-step="2">2-A. 자사 $100.00 매도 유입</button>' +
              '<button type="button" aria-pressed="' + (step === 3) + '" data-sl-step="3">2-B. NBO $100.01 원상복구</button>' +
            '</div></section>' +
            '<div class="hint">NYSE <code>ALO Sliding</code>, Nasdaq <code>Price to Comply</code>, Cboe <code>Hide Not Slide</code>가 동일한 Working/Display 이원화 원리로 작동합니다.</div>' +
          '</div>' +
          '<div class="result">' +
            '<div class="split"><h3>Nasdaq Price to Comply 상태</h3><small>' + esc(st.badge) + '</small></div>' +
            '<div class="stats">' +
              '<div><small>타 시장 NBO</small><strong>' + esc(st.nbo.split(' ')[0]) + '</strong><small>' + esc(st.nbo.slice(st.nbo.indexOf(' ') + 1)) + '</small></div>' +
              '<div><small>내부 Working 가격</small><strong>' + esc(st.working) + '</strong><small>실제 매칭 우선순위</small></div>' +
              '<div><small>SIP Display 가격</small><strong>' + esc(st.display) + '</strong><small>' + esc(st.sip) + '</small></div>' +
            '</div>' +
            '<div class="stage ' + (step === 1 ? 'hit' : '') + '"><b>Step 1 · 초기 슬라이딩</b>Post-Only 매수 $100.00 유입 시 SIP 표시가만 $99.99로 1틱 후퇴</div>' +
            '<div class="stage ' + (step === 2 ? 'hit' : '') + '"><b>Step 2-A · 자사 매도 체결</b>자사 $100.00 매도 유입 시 내부 Working Price($100.00)로 즉시 체결</div>' +
            '<div class="stage ' + (step === 3 ? 'hit' : '') + '"><b>Step 2-B · 원상복구</b>NBO가 $100.01로 상승하면 SIP 표시가를 $100.00으로 자동 복구</div>' +
            '<div class="' + st.cls + '">' + boldify(st.msg) + '</div>' +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-sl-step]').forEach(function (btn) {
        btn.addEventListener('click', function () { step = Number(btn.getAttribute('data-sl-step')); draw(); });
      });
    }
    draw();
  }

  /* ========================================================================
     LAB 2: Retail Flow Toxicity Scoring & Spread Sharing Visualizer
     ======================================================================== */
  function renderRetailLab(el) {
    var scenario = 'clean';
    var execPrice = 50.025;

    function calcMarkup() {
      var isClean = scenario === 'clean';
      var nbo = 50.04;
      var mid = 50.02;
      var pi = +(nbo - execPrice).toFixed(4);
      var edge = +(execPrice - mid).toFixed(4);
      var pfof = +(Math.min(Math.max(edge * 0.30, 0), edge)).toFixed(4);
      var net = +(edge - pfof).toFixed(4);
      var effSpread = +(2 * (execPrice - mid)).toFixed(4);
      var total = 0.02;
      var piPct = Math.max(0, Math.min(100, (pi / total) * 100));
      var pfofPct = Math.max(0, Math.min(100, (pfof / total) * 100));
      var netPct = Math.max(0, 100 - piPct - pfofPct);
      var toxScore = isClean ? 18 : 89;

      if (!isClean) {
        return '<div class="split"><h3>독성 평가 결과: Toxic Flow → 외부화</h3><small>Toxicity Score 89 / 100</small></div>' +
          '<div class="chart"><div class="barrow"><span>독성 점수</span><div class="track"><u style="width:89%;background:#bf4b52"></u></div><span>89 / 100</span></div></div>' +
          '<div class="stage hit"><b>Wholesaler 조치: 주문 거부 또는 Lit 거래소 라우팅</b>5,000주 이상 대형 주문 + CME E-mini 선물 급등 동조 → 정보성/알고리즘 파편으로 판별해 역선택 손실 회피.</div>' +
          '<div class="stage hit"><b>Lit 거래소 호가장의 독성 오염 딜레마</b>Clean Flow(35~38%)는 장외 내부화되고 Toxic Flow가 Lit 오더북으로 유입되면 Lit MM이 스프레드를 방어적으로 벌리고 호가 깊이를 축소합니다.</div>' +
          '<div class="notice"><b>한국 제도 비교</b><p>한국은 Wholesaler 내부화와 PFOF가 불허되므로 모든 개인 주문이 KRX·NXT 공개 호가장에서 투명하게 단일 경합합니다.</p></div>';
      }

      return '<div class="split"><h3>Spread Sharing 분배 (NBBO $50.00 × $50.04)</h3><small>Toxicity Score ' + toxScore + ' / 100 · 안전</small></div>' +
        '<div class="chart">' +
          '<div class="barrow"><span>고객 절감(PI)</span><div class="track"><u style="width:' + piPct.toFixed(1) + '%;background:#098677"></u></div><span>$' + pi.toFixed(4) + '</span></div>' +
          '<div class="barrow"><span>브로커 PFOF</span><div class="track"><u style="width:' + pfofPct.toFixed(1) + '%;background:#cc5a12"></u></div><span>$' + pfof.toFixed(4) + '</span></div>' +
          '<div class="barrow"><span>도매상 순마진</span><div class="track"><u style="width:' + netPct.toFixed(1) + '%;background:#2459de"></u></div><span>$' + net.toFixed(4) + '</span></div>' +
        '</div>' +
        '<div class="stats">' +
          '<div><small>고객 가격개선 (PI)</small><strong>$' + pi.toFixed(4) + '</strong><small>유효 스프레드 $' + effSpread.toFixed(4) + '</small></div>' +
          '<div><small>브로커 PFOF</small><strong>$' + pfof.toFixed(4) + '</strong><small>Zero Commission 원천</small></div>' +
          '<div><small>Wholesaler 순마진</small><strong>$' + net.toFixed(4) + '</strong><small>중간가 대비 엣지 $' + edge.toFixed(4) + '</small></div>' +
        '</div>' +
        '<div class="note"><strong>체결 후 3단계 처리:</strong> ① <strong>FINRA TRF</strong> 보고(법정 10초, 실제 1~2ms, Venue Code <code>D</code>) → ② <strong>SIP 배포</strong>: <code>$' + execPrice.toFixed(3) + ' (거래소: D)</code> → ③ 별도 경로로 <strong>NSCC</strong> 청산/결제(T+1).</div>';
    }

    function draw() {
      var isClean = scenario === 'clean';
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 02 · RETAIL FLOW</div>' +
            '<h2>독성 평가 &amp; Spread Sharing</h2>' +
            '<section><b>주문 성격 선택</b><div class="options">' +
              '<button type="button" aria-pressed="' + isClean + '" data-rt-sc="clean">Clean (100주)</button>' +
              '<button type="button" aria-pressed="' + (!isClean) + '" data-rt-sc="toxic">Toxic (5,000주+선물)</button>' +
            '</div></section>' +
            (isClean ?
              '<label><b><span>체결 가격 (PDF 예시 $50.025)</span><output id="rt-val">$' + execPrice.toFixed(3) + '</output></b>' +
              '<input type="range" id="rt-price-slider" min="50.020" max="50.039" step="0.001" value="' + execPrice.toFixed(3) + '">' +
              '<div class="between"><small>$50.020 중간가</small><small>$50.039 NBO직전</small></div></label>' : '') +
            '<div class="hint">NBBO 매수 $50.00 × 매도 $50.04 (스프레드 4센트, 이론 중간가 $50.02) 기준의 반쪽 스프레드($0.020) 분배 모형입니다.</div>' +
          '</div>' +
          '<div class="result" id="rt-res">' + calcMarkup() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-rt-sc]').forEach(function (btn) {
        btn.addEventListener('click', function () { scenario = btn.getAttribute('data-rt-sc'); draw(); });
      });
      var slider = el.querySelector('#rt-price-slider');
      if (slider) {
        slider.addEventListener('input', function () {
          execPrice = parseFloat(slider.value);
          var out = el.querySelector('#rt-val');
          if (out) out.textContent = '$' + execPrice.toFixed(3);
          var resEl = el.querySelector('#rt-res');
          if (resEl) resEl.innerHTML = calcMarkup();
        });
      }
    }
    draw();
  }

  /* ========================================================================
     LAB 3: SOR Waterfall + ISO Simultaneous Sweep (3,000주) + Maker Score
     ======================================================================== */
  function renderSorIsoLab(el) {
    var tab = 'taker';
    var takerMode = 'iso-ioc';
    var qty = 3000;
    var makerCase = 'same';

    function calcTaker() {
      var isNormal = takerMode === 'normal';
      var isDisplay = takerMode === 'display-iso';
      // Allocate qty across Nasdaq(500@100.01, 1000@100.02), NYSE(300@100.01, 2000@100.02), Cboe(200@100.01)
      var rem = qty;
      var n1 = Math.min(rem, 500); rem -= n1;
      var y1 = isNormal ? 0 : Math.min(rem, 300); if (!isNormal) rem -= y1;
      var c1 = isNormal ? 0 : Math.min(rem, 200); if (!isNormal) rem -= c1;
      var n2 = isNormal ? 0 : Math.min(rem, 1000); if (!isNormal) rem -= n2;
      var y2 = isNormal ? 0 : Math.min(rem, 2000); if (!isNormal) rem -= y2;
      var filled = n1 + y1 + c1 + n2 + y2;
      var left = qty - filled;
      var cost = (n1 + y1 + c1) * 100.01 + (n2 + y2) * 100.02;
      var avg = filled > 0 ? cost / filled : 0;

      return '<div class="split"><h3>' + (isNormal ? '일반 주문 (Rule 611 병목)' : isDisplay ? 'Display ISO (Locked 우회 게시)' : 'ISO IOC 동시 격파 (Latency Pacing)') + '</h3><small>목표 매수 ' + fmtNum(qty) + '주 @ $100.02 한도</small></div>' +
        '<div class="chart">' +
          '<div class="barrow"><span>Nasdaq<small>1,500주 대기</small></span><div class="track"><i style="width:65%"></i><u style="width:' + (((n1 + n2) / 2300) * 100).toFixed(1) + '%"></u></div><span>' + fmtNum(n1 + n2) + '주 체결</span></div>' +
          '<div class="barrow"><span>NYSE<small>2,300주 대기</small></span><div class="track"><i style="width:100%"></i><u style="width:' + (((y1 + y2) / 2300) * 100).toFixed(1) + '%"></u></div><span>' + fmtNum(y1 + y2) + '주 체결</span></div>' +
          '<div class="barrow"><span>Cboe BZX<small>200주 대기</small></span><div class="track"><i style="width:9%"></i><u style="width:' + ((c1 / 2300) * 100).toFixed(1) + '%"></u></div><span>' + fmtNum(c1) + '주 체결</span></div>' +
        '</div>' +
        '<div class="stats">' +
          '<div><small>즉시 체결 수량</small><strong>' + fmtNum(filled) + '주</strong></div>' +
          '<div><small>미체결 / 대기</small><strong>' + fmtNum(left) + '주</strong></div>' +
          '<div><small>평균 체결가</small><strong>' + (filled ? '$' + avg.toFixed(4) : '—') + '</strong></div>' +
        '</div>' +
        '<div class="' + (isNormal ? 'notice' : 'note') + '">' +
          (isNormal
            ? '<b>일반 주문 병목:</b> Nasdaq에서 $100.01 500주 체결 후 남은 수량을 바로 $100.02에 체결하면 NYSE($100.01 300주)·Cboe($100.01 200주) <strong>Trade-through 위반</strong>이 됩니다. 라우팅/리프라이싱 대기 중 타 거래소 호가가 도망갈 위험이 큽니다.'
            : isDisplay
              ? '<b>Display ISO (ISO Day / Post-Only ISO):</b> 타 거래소 동일 가격대($100.01) 보호호가를 소진시키는 ISO를 쏘는 동시에 대상 거래소에 <strong>$100.02 지정가를 Rule 610(e) 잠김 규제 없이 최우선 큐로 즉시 게시</strong>합니다.'
              : '<b>ISO IOC 동시 격파:</b> SOR이 데이터센터별 물리 지연을 계산(Latency Floor / Pacing)해 세 거래소에 동시 도달하도록 분할 발송합니다. Trade-through 책임은 발주 증권사 100% 귀속(FINRA CAT 마이크로초 대조 검증).') +
        '</div>' +
        '<div class="hint"><strong>Lit Sweep 비용 순위:</strong> 1순위 인버티드(Taker 리베이트 수취) → 2순위 플랫 피(IEX $0.0009) → 3순위 메이커-테이커(Take Fee ~$0.0030)</div>';
    }

    function calcMaker() {
      var cases = {
        same: {
          note: '자방 NBBO와 동일 가격: **큐 포지션(대기 수량)**이 핵심입니다. 인버티드 거래소는 Maker 수수료 때문에 대기열이 얇고 Taker 유입 확률이 높아 Routing Score가 높게 산출됩니다.',
          venues: [
            { name: 'Nasdaq BX (Inverted)', queue: 20, fill: 88, adv: 18, fee: 22 },
            { name: 'IEX (Flat-Fee)', queue: 45, fill: 68, adv: 10, fee: 12 },
            { name: 'Nasdaq (Maker-Taker)', queue: 92, fill: 42, adv: 25, fee: -18 }
          ]
        },
        better: {
          note: '자방 NBBO보다 우선 가격(새 단독 NBBO 형성): **큐 포지션 고려 불필요**. 신규 호가 유입속도·수수료·기회비용으로 최적 거래소를 선택합니다.',
          venues: [
            { name: 'Nasdaq BX (Inverted)', queue: 0, fill: 94, adv: 20, fee: 22 },
            { name: 'IEX (Flat-Fee)', queue: 0, fill: 78, adv: 8, fee: 10 },
            { name: 'Nasdaq (Maker-Taker)', queue: 0, fill: 75, adv: 16, fee: -18 }
          ]
        },
        worse: {
          note: '자방 NBBO보다 열위 가격: 단기 체결 가능성이 낮으므로 **체결 시 리베이트를 가장 많이 주는 Maker-Taker 거래소**에 거치하는 전략을 주로 사용합니다.',
          venues: [
            { name: 'Nasdaq (Maker-Taker)', queue: 65, fill: 28, adv: 8, fee: -26 },
            { name: 'IEX (Flat-Fee)', queue: 30, fill: 18, adv: 6, fee: 9 },
            { name: 'Nasdaq BX (Inverted)', queue: 10, fill: 22, adv: 10, fee: 20 }
          ]
        }
      };
      var c = cases[makerCase];
      var bestScore = Math.max.apply(null, c.venues.map(function (v) { return Math.round(v.fill - v.adv - v.fee); }));
      return '<div class="split"><h3>Maker Routing Score 거래소 비교</h3><small>Score = 체결확률 − 역선택 − 비용</small></div>' +
        '<div class="tablebox"><table><thead><tr><th>거래소 유형</th><th>대기열</th><th>체결확률</th><th>역선택</th><th>수수료/리베이트</th><th>Score</th></tr></thead><tbody>' +
          c.venues.map(function (v) {
            var sc = Math.round(v.fill - v.adv - v.fee);
            return '<tr class="' + (sc === bestScore ? 'win' : '') + '"><td>' + esc(v.name) + '</td><td>' + (v.queue === 0 ? '단독 NBBO' : v.queue + '%') + '</td><td>+' + v.fill + '</td><td>−' + v.adv + '</td><td>' + (v.fee > 0 ? '비용 −' + v.fee : '리베이트 +' + Math.abs(v.fee)) + '</td><td>' + sc + (sc === bestScore ? ' ★' : '') + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="note">' + boldify(c.note) + '</div>';
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 03 · SOR &amp; ISO</div>' +
            '<h2>ISO 동시 격파 &amp; Maker Score</h2>' +
            '<section><b>주문 유형</b><div class="options">' +
              '<button type="button" aria-pressed="' + (tab === 'taker') + '" data-sor-tab="taker">Taker (ISO)</button>' +
              '<button type="button" aria-pressed="' + (tab === 'maker') + '" data-sor-tab="maker">Maker Score</button>' +
            '</div></section>' +
            (tab === 'taker' ?
              '<section><b>실행 방식</b><div class="options" style="flex-direction:column;gap:7px">' +
                '<button type="button" aria-pressed="' + (takerMode === 'normal') + '" data-tk="normal">일반 주문 (Rule 611 병목)</button>' +
                '<button type="button" aria-pressed="' + (takerMode === 'iso-ioc') + '" data-tk="iso-ioc">ISO IOC (동시 격파)</button>' +
                '<button type="button" aria-pressed="' + (takerMode === 'display-iso') + '" data-tk="display-iso">Display ISO (Locked 우회)</button>' +
              '</div></section>' +
              '<label><b><span>매수 목표 수량</span><output id="iso-qv">' + fmtNum(qty) + '주</output></b>' +
              '<input type="range" id="iso-qty" min="500" max="4000" step="100" value="' + qty + '">' +
              '<div class="between"><small>500주</small><small>3,000주 (PDF 예시)</small><small>4,000주</small></div></label>'
              :
              '<section><b>제출 가격 위치</b><div class="options" style="flex-direction:column;gap:7px">' +
                '<button type="button" aria-pressed="' + (makerCase === 'same') + '" data-mk="same">자방 NBBO와 동일 가격</button>' +
                '<button type="button" aria-pressed="' + (makerCase === 'better') + '" data-mk="better">자방 NBBO보다 우선 가격</button>' +
                '<button type="button" aria-pressed="' + (makerCase === 'worse') + '" data-mk="worse">자방 NBBO보다 열위 가격</button>' +
              '</div></section>'
            ) +
          '</div>' +
          '<div class="result" id="sor-res">' + (tab === 'taker' ? calcTaker() : calcMaker()) + '</div>' +
        '</div>';

      el.querySelectorAll('[data-sor-tab]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-sor-tab'); draw(); }); });
      el.querySelectorAll('[data-tk]').forEach(function (b) { b.addEventListener('click', function () { takerMode = b.getAttribute('data-tk'); draw(); }); });
      el.querySelectorAll('[data-mk]').forEach(function (b) { b.addEventListener('click', function () { makerCase = b.getAttribute('data-mk'); draw(); }); });
      var qInp = el.querySelector('#iso-qty');
      if (qInp) {
        qInp.addEventListener('input', function () {
          qty = parseInt(qInp.value, 10);
          var qv = el.querySelector('#iso-qv');
          if (qv) qv.textContent = fmtNum(qty) + '주';
          var rEl = el.querySelector('#sor-res');
          if (rEl) rEl.innerHTML = calcTaker();
        });
      }
    }
    draw();
  }

  /* ========================================================================
     LAB 4: SIP vs. Direct Feed Latency Arbitrage & Defense
     ======================================================================== */
  function renderLatencyLab(el) {
    var mode = 'attack';
    var data = {
      attack: {
        title: '공격: SIP vs. Direct Feed 지연시간 차익거래',
        sub: 'Carteret(Nasdaq) → Mahwah(NYSE) 마이크로웨이브',
        lanes: [
          { name: 'HFT FPGA', sub: 'Direct ITCH + 마이크로웨이브', time: '~수 μs', pct: 22, color: '#bf4b52' },
          { name: '공적 SIP', sub: '17개 거래소 취합·배포', time: '수백 μs~ms', pct: 95, color: '#8a99ad' }
        ],
        cls: 'notice',
        note: '<strong>결과:</strong> HFT가 SIP 시차로 NYSE(Mahwah)에 남아 있던 느린 참여자의 <strong>$100.00 매도 호가(Stale Quote)</strong>를 먼저 낚아채고 Nasdaq에 $101.00에 되팔아 무위험 차익을 확정합니다.'
      },
      iex: {
        title: '방어 1: IEX 350μs Speed Bump + CQI',
        sub: '38마일 광섬유 코일 인입구 물리 지연',
        lanes: [
          { name: 'IEX CQI 재조정', sub: 'Midpoint Peg 1틱 피신', time: '< 50μs', pct: 24, color: '#098677' },
          { name: 'HFT 공격 주문', sub: '350μs 코일 통과 대기', time: '350μs', pct: 86, color: '#bf4b52' }
        ],
        cls: 'note',
        note: '<strong>결과:</strong> HFT 주문이 350μs 코일을 통과해 도착했을 때 이미 기관 Midpoint Peg 주문이 안전한 가격으로 피신 완료되어 <strong>역선택 공격을 무력화</strong>합니다.'
      },
      ic: {
        title: '방어 2: IntelligentCross 랜덤 주기 지연 매칭',
        sub: '취소 즉시 처리 + AI 랜덤 배치 주기',
        lanes: [
          { name: 'MM 취소 호가', sub: '도달 즉시 매칭엔진 취소', time: '즉시 처리', pct: 28, color: '#098677' },
          { name: 'HFT 공격 주문', sub: '다음 랜덤 주기까지 대기', time: '수 ms 랜덤', pct: 82, color: '#cc5a12' }
        ],
        cls: 'note',
        note: '<strong>결과:</strong> 가격 급변 시 HFT 주문이 MM 취소보다 조금 먼저 도착해도 <strong>체결 실행 전 취소 호가가 먼저 처리</strong>되어 MM 역선택 손실을 차단합니다.'
      }
    };

    function draw() {
      var d = data[mode];
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 04 · HFT &amp; SPEED BUMP</div>' +
            '<h2>지연시간 차익 &amp; 방어</h2>' +
            '<section><b>시나리오 선택</b><div class="options" style="flex-direction:column;gap:8px">' +
              '<button type="button" aria-pressed="' + (mode === 'attack') + '" data-lt="attack">공격: Latency Arbitrage</button>' +
              '<button type="button" aria-pressed="' + (mode === 'iex') + '" data-lt="iex">방어 1: IEX Speed Bump + CQI</button>' +
              '<button type="button" aria-pressed="' + (mode === 'ic') + '" data-lt="ic">방어 2: IntelligentCross 랜덤 배치</button>' +
            '</div></section>' +
            '<div class="hint">시카고 CME 선물 ↔ 뉴저지 현물(1,200km) 간 마이크로웨이브 편도 지연은 약 4.0~4.1ms입니다.</div>' +
          '</div>' +
          '<div class="result">' +
            '<div class="split"><h3>' + esc(d.title) + '</h3><small>' + esc(d.sub) + '</small></div>' +
            '<div class="chart">' +
              d.lanes.map(function (l) {
                return '<div class="barrow"><span>' + esc(l.name) + '<small>' + esc(l.sub) + '</small></span><div class="track"><u style="width:' + l.pct + '%;background:' + l.color + '"></u></div><span>' + esc(l.time) + '</span></div>';
              }).join('') +
            '</div>' +
            '<div class="' + d.cls + '">' + d.note + '</div>' +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-lt]').forEach(function (b) {
        b.addEventListener('click', function () { mode = b.getAttribute('data-lt'); draw(); });
      });
    }
    draw();
  }

  /* ========================================================================
     LAB 5: LULD Dynamic Band & 15s Limit State -> 5m Pause (2026.12.23 Corrected!)
     ======================================================================== */
  function renderLuldLab(el) {
    var sc = 'recover';
    var scenarios = {
      recover: {
        label: '15초 내 정상 복귀',
        pts: '20,115 95,112 165,98 220,56 290,56 350,82 430,96 540,104 650,100',
        badge: 'Trading Pause 미발동',
        primary: '연속매매 정상 지속',
        away: '연속매매 정상 지속',
        cls: 'note',
        note: 'NBB가 상한 밴드($105.00)에 도달해 <strong>Limit State</strong>에 진입했으나 <strong>15초 이내(9초 시점)</strong>에 반대 호가 유입으로 밴드 안쪽 복귀 → Pause 없이 정상 거래 지속.'
      },
      pause: {
        label: '15초 지속 → 5분 Pause',
        pts: '20,115 95,110 155,56 260,56 390,56 510,56 600,48 660,50',
        badge: '5분 Trading Pause 발동',
        primary: 'Reopening Auction (5분)',
        away: '거래 전면 중단 (취소만 허용)',
        cls: 'notice',
        note: 'Limit State가 <strong>15초 연속 지속</strong>되어 주상장거래소가 전 시장에 <strong>5분간 Trading Pause</strong> 선언. 공식 재개 체결가($106.50) 확정 및 신규 LULD 밴드 SIP 공표 후 전 시장 재개.'
      },
      extend: {
        label: 'Collar 이탈 → 5분 연장',
        pts: '20,118 90,115 140,164 250,164 380,164 510,164 620,175 660,172',
        badge: 'Display Only 5분 연장',
        primary: 'Auction Collar 이탈 → 5분 연장',
        away: '연장 기간 동안 계속 거래 중단',
        cls: 'notice',
        note: '5분 경과 시점의 잠정 재개 가격이 <strong>Auction Collar</strong>를 벗어나거나 불균형이 해소되지 않으면 상장거래소가 <strong>5분 단위로 Display Only Period를 연장하며 Collar를 확대</strong>합니다.'
      },
      close: {
        label: '15:57 발동 → 16:00 종가 경매 [개정]',
        pts: '20,112 100,108 180,56 310,56 460,56 590,56 650,52',
        badge: '16:00 종가 경매 직행 (연장 없음)',
        primary: '장중 재개 생략 → 16:00 Closing 진행',
        away: '정지 유지 후 애프터마켓 전환',
        cls: 'notice',
        note: '<strong>[2026.12.23 개정 정정]</strong> 15:50~16:00 구간(예: 15:57)에 LULD Pause가 발동해도 <strong>16:02까지 연장하지 않습니다!</strong> 장중 재개 없이 정지 상태에서 <strong>16:00 주상장거래소 종가 경매</strong>(Nasdaq <code>Rule 4754(b)(6)</code> / NYSE 16:00 Closing)로 공식 종가를 결정합니다.'
      }
    };

    function draw() {
      var s = scenarios[sc];
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 05 · LULD BAND</div>' +
            '<h2>LULD 동적 밴드 &amp; Pause</h2>' +
            '<section><b>시나리오 선택</b><div class="options" style="flex-direction:column;gap:8px">' +
              Object.keys(scenarios).map(function (k) {
                return '<button type="button" aria-pressed="' + (sc === k) + '" data-lu="' + k + '">' + esc(scenarios[k].label) + '</button>';
              }).join('') +
            '</div></section>' +
            '<div class="hint">직전 5분 적격 체결 평균 기준가 <strong>$100.00</strong> · 상한 <strong>$105.00</strong> · 하한 <strong>$95.00</strong> (Tier 1 5% 예시).</div>' +
          '</div>' +
          '<div class="result">' +
            '<div class="split"><h3>LULD 가격 경로 시뮬레이션</h3><small>' + esc(s.badge) + '</small></div>' +
            '<div class="chart-svg-wrap" style="border:1px solid var(--line);border-radius:12px;padding:8px;background:var(--soft);margin-bottom:14px">' +
              '<svg viewBox="0 0 680 198" role="img" aria-label="LULD 가격 밴드 시뮬레이션">' +
                '<rect x="20" y="56" width="640" height="108" fill="var(--tint)" opacity="0.55" />' +
                '<line x1="20" y1="56" x2="660" y2="56" stroke="#bf4b52" stroke-width="2" stroke-dasharray="6 4" />' +
                '<text x="24" y="48" fill="#bf4b52" font-size="11" font-weight="700">Upper Band $105.00 (Limit-Up)</text>' +
                '<line x1="20" y1="110" x2="660" y2="110" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3" />' +
                '<text x="24" y="105" fill="var(--muted)" font-size="10.5">Reference Price $100.00</text>' +
                '<line x1="20" y1="164" x2="660" y2="164" stroke="#bf4b52" stroke-width="2" stroke-dasharray="6 4" />' +
                '<text x="24" y="180" fill="#bf4b52" font-size="11" font-weight="700">Lower Band $95.00 (Limit-Down)</text>' +
                '<polyline fill="none" stroke="var(--blue)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + s.pts + '" />' +
              '</svg>' +
            '</div>' +
            '<div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">' +
              '<div><small>주상장 거래소 (Primary)</small><strong style="font-size:15px">' + esc(s.primary) + '</strong></div>' +
              '<div><small>비상장 정규거래소 &amp; ATS</small><strong style="font-size:15px">' + esc(s.away) + '</strong></div>' +
            '</div>' +
            '<div class="' + s.cls + '">' + s.note + '</div>' +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-lu]').forEach(function (b) {
        b.addEventListener('click', function () { sc = b.getAttribute('data-lu'); draw(); });
      });
    }
    draw();
  }

  /* ========================================================================
     LAB 6: Nasdaq Cross (EP 4-Step + IO, Late LOO/LOC Sliding, Cutoff Matrix)
     ======================================================================== */
  function renderNasdaqCrossLab(el) {
    var tab = 'ep';
    var epStep = 1;
    var slideMode = 'close';
    var slideSide = 'buy';
    var slidePrice = 101.20;
    var slideBid = 99.90;
    var slideAsk = 100.10;
    var slideRef = 100.00;
    var timeIdx = 2;

    var epRows = [
      { p: '$100.10', cumBuy: 50000, cumSell: 145000, match: 50000, imb: 'S 95,000' },
      { p: '$100.05', cumBuy: 70000, cumSell: 125000, match: 70000, imb: 'S 55,000' },
      { p: '$100.00', cumBuy: 90000, cumSell: 110000, match: 90000, imb: 'S 20,000' },
      { p: '$99.95', cumBuy: 105000, cumSell: 80000, match: 80000, imb: 'B 25,000' },
      { p: '$99.90', cumBuy: 120000, cumSell: 55000, match: 55000, imb: 'B 65,000' }
    ];

    var timeSlots = [
      { t: '04:00~', open: '사전 호가 접수 (NOII 미공개)', close: '사전 호가 접수 (NOII 미공개)', m: '허용', l: '허용', io: '허용' },
      { t: '15:50', open: '09:25 NOII 송출 개시 (정정/취소 허용)', close: 'NOII 송출 + 정정/취소 Lock-in', m: '신규만', l: '신규만', io: '신규만' },
      { t: '15:55', open: '09:28 MOO 차단 + Late LOO Sliding', close: 'MOC 차단 + Late LOC Sliding', m: '전면금지', l: 'Sliding 신규', io: '신규만' },
      { t: '15:58', open: '09:29:30 LOO 차단 + OIO 반대만', close: 'LOC 차단 + CIO 반대방향만', m: '전면금지', l: '전면금지', io: '상쇄 방향만' },
      { t: '16:00', open: '09:30 Opening Cross (NOOP)', close: '16:00 Closing Cross (NOCP)', m: '일괄 체결', l: '일괄 체결', io: '불균형 상쇄' }
    ];

    function draw() {
      var leftCtrl = '';
      var rightRes = '';

      if (tab === 'ep') {
        var epMsgs = {
          1: '<strong>Step 1 (최대 체결 가능 수량):</strong> 후보 가격 중 <code>$100.00</code>이 체결 가능 수량 <strong>90,000주</strong>로 최대치입니다.',
          2: '<strong>Step 2 (불균형 최소화):</strong> 체결 후 남는 불균형은 매도 우위(Sell Imbalance) <strong>20,000주</strong>입니다.',
          3: '<strong>Step 3~4 (방향 / Benchmark 최단거리):</strong> 매수 우위는 높은 가격, 매도 우위는 낮은 가격 → 여전히 복수면 Benchmark(Opening: Prev Close / Closing: Last Sale) 최단 거리 → <strong>EP = $100.00</strong>.',
          4: '<strong>Step 5 (IO 체결 — PDF p.83 예시):</strong> EP 결정에 미참여했던 매수 IO 중 지정가 <code>≥ $100.00</code>만 선별해 가격-시간순 정렬 → <strong>Sell Imbalance 20,000주 범위 내 체결</strong>(잔량 자동 취소).'
        };
        leftCtrl = '<section><b>결정 단계 선택</b><div class="options" style="flex-direction:column;gap:7px">' +
          '<button type="button" aria-pressed="' + (epStep === 1) + '" data-ep="1">Step 1: 최대 체결 수량</button>' +
          '<button type="button" aria-pressed="' + (epStep === 2) + '" data-ep="2">Step 2: 불균형 최소화</button>' +
          '<button type="button" aria-pressed="' + (epStep === 3) + '" data-ep="3">Step 3~4: EP 확정</button>' +
          '<button type="button" aria-pressed="' + (epStep === 4) + '" data-ep="4">Step 5: IO 20,000주 상쇄</button>' +
        '</div></section>';
        rightRes =
          '<div class="split"><h3>EP 4단계 결정 &amp; IO 처리</h3><small>단조 누적 오더북 예시</small></div>' +
          '<div class="tablebox"><table><thead><tr><th>후보가</th><th>누적 매수</th><th>누적 매도</th><th>체결 가능</th><th>불균형</th></tr></thead><tbody>' +
            epRows.map(function (r) {
              var hi = r.p === '$100.00';
              return '<tr class="' + (hi ? 'win' : '') + '"><td>' + r.p + (hi && epStep >= 3 ? ' ★' : '') + '</td><td>' + fmtNum(r.cumBuy) + '</td><td>' + fmtNum(r.cumSell) + '</td><td>' + fmtNum(r.match) + '</td><td>' + r.imb + (hi && epStep === 4 ? ' → IO상쇄 0' : '') + '</td></tr>';
            }).join('') +
          '</tbody></table></div>' +
          '<div class="note">' + epMsgs[epStep] + '</div>';
      } else if (tab === 'slide') {
        var cap = Math.max(slideAsk, slideRef);
        var floor = Math.min(slideBid, slideRef);
        var resultPrice = slideSide === 'buy' ? Math.min(slidePrice, cap) : Math.max(slidePrice, floor);
        var wasSlid = Math.abs(resultPrice - slidePrice) > 0.0001;

        leftCtrl =
          '<section><b>세션 / 방향</b><div class="options">' +
            '<button type="button" aria-pressed="' + (slideMode === 'open') + '" data-sm="open">Late LOO</button>' +
            '<button type="button" aria-pressed="' + (slideMode === 'close') + '" data-sm="close">Late LOC</button>' +
            '<button type="button" aria-pressed="' + (slideSide === 'buy') + '" data-ss="buy">매수</button>' +
            '<button type="button" aria-pressed="' + (slideSide === 'sell') + '" data-ss="sell">매도</button>' +
          '</div></section>' +
          '<div class="input-grid">' +
            '<div class="field-group"><label>주문 가격 ($)</label><input type="number" step="0.05" id="nc-ord" value="' + slidePrice.toFixed(2) + '"></div>' +
            '<div class="field-group"><label>Best Bid ($)</label><input type="number" step="0.05" id="nc-bid" value="' + slideBid.toFixed(2) + '"></div>' +
            '<div class="field-group"><label>Best Offer ($)</label><input type="number" step="0.05" id="nc-ask" value="' + slideAsk.toFixed(2) + '"></div>' +
            '<div class="field-group"><label>' + (slideMode === 'open' ? 'Prev Close ($)' : 'Last Sale ($)') + '</label><input type="number" step="0.05" id="nc-ref" value="' + slideRef.toFixed(2) + '"></div>' +
          '</div>';
        rightRes =
          '<div class="split"><h3>Late LOO / LOC Price Sliding 결과</h3><small>' + (wasSlid ? '강제 재조정 적용' : '원 가격 유지') + '</small></div>' +
          '<div class="stats">' +
            '<div><small>' + (slideSide === 'buy' ? '상한 Max[BO,Ref]' : '하한 Min[BB,Ref]') + '</small><strong>$' + (slideSide === 'buy' ? cap : floor).toFixed(2) + '</strong></div>' +
            '<div><small>원 주문 가격</small><strong>$' + slidePrice.toFixed(2) + '</strong></div>' +
            '<div><small>최종 인정 가격</small><strong>$' + resultPrice.toFixed(2) + '</strong></div>' +
          '</div>' +
          '<div class="' + (wasSlid ? 'notice' : 'note') + '">' +
            (wasSlid
              ? '공격적 주문가($' + slidePrice.toFixed(2) + ')가 기준 Reference Price를 넘어 <strong>$' + resultPrice.toFixed(2) + '으로 강제 재조정(Price Sliding)</strong>되었습니다.'
              : '주문가가 Reference Price 범위 이내이므로 원 주문 가격($' + resultPrice.toFixed(2) + ')을 그대로 유지합니다.') +
          '</div>';
      } else {
        var slot = timeSlots[timeIdx];
        leftCtrl = '<section><b>시각 구간 (Closing 기준)</b><div class="options" style="flex-wrap:wrap">' +
          timeSlots.map(function (s, idx) {
            return '<button type="button" aria-pressed="' + (timeIdx === idx) + '" data-ts="' + idx + '">' + esc(s.t) + '</button>';
          }).join('') +
        '</div></section>';
        rightRes =
          '<div class="split"><h3>Nasdaq 컷오프 상태 (' + esc(slot.t) + ')</h3><small>단계적 락다운</small></div>' +
          '<div class="stats">' +
            '<div><small>MOC / MOO</small><strong>' + esc(slot.m) + '</strong></div>' +
            '<div><small>LOC / LOO</small><strong>' + esc(slot.l) + '</strong></div>' +
            '<div><small>CIO / OIO</small><strong>' + esc(slot.io) + '</strong></div>' +
          '</div>' +
          '<div class="stage hit"><b>Closing Cross</b>' + esc(slot.close) + '</div>' +
          '<div class="stage"><b>Opening Cross</b>' + esc(slot.open) + '</div>';
      }

      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 06 · NASDAQ (XNAS)</div>' +
            '<h2>Nasdaq Cross 시뮬레이터</h2>' +
            '<section><b>도구 선택</b><div class="options">' +
              '<button type="button" aria-pressed="' + (tab === 'ep') + '" data-nc-tab="ep">EP·IO</button>' +
              '<button type="button" aria-pressed="' + (tab === 'slide') + '" data-nc-tab="slide">Sliding</button>' +
              '<button type="button" aria-pressed="' + (tab === 'time') + '" data-nc-tab="time">컷오프</button>' +
            '</div></section>' +
            leftCtrl +
          '</div>' +
          '<div class="result">' + rightRes + '</div>' +
        '</div>';

      el.querySelectorAll('[data-nc-tab]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-nc-tab'); draw(); }); });
      el.querySelectorAll('[data-ep]').forEach(function (b) { b.addEventListener('click', function () { epStep = Number(b.getAttribute('data-ep')); draw(); }); });
      el.querySelectorAll('[data-sm]').forEach(function (b) { b.addEventListener('click', function () { slideMode = b.getAttribute('data-sm'); draw(); }); });
      el.querySelectorAll('[data-ss]').forEach(function (b) { b.addEventListener('click', function () { slideSide = b.getAttribute('data-ss'); draw(); }); });
      el.querySelectorAll('[data-ts]').forEach(function (b) { b.addEventListener('click', function () { timeIdx = Number(b.getAttribute('data-ts')); draw(); }); });

      var bindNum = function (id, setter) {
        var inp = el.querySelector(id);
        if (inp) inp.addEventListener('change', function () { var v = parseFloat(inp.value); if (!isNaN(v)) { setter(v); draw(); } });
      };
      bindNum('#nc-ord', function (v) { slidePrice = v; });
      bindNum('#nc-bid', function (v) { slideBid = v; });
      bindNum('#nc-ask', function (v) { slideAsk = v; });
      bindNum('#nc-ref', function (v) { slideRef = v; });
    }
    draw();
  }

  /* ========================================================================
     LAB 7: NYSE D-Order Stealth + Parity (1/N) Allocation + US vs KR Track
     ======================================================================== */
  function renderNyseAuctionLab(el) {
    var tab = 'dorder';
    var simPrice = 100.00;
    var imbSide = 'sell';
    var phase = 'stealth';
    var totalShares = 4000;
    var includeDmm = true;

    function calcDorder() {
      var active = 0;
      var zoneText = '';
      var cls = 'note';
      if (phase === 'stealth') {
        if (simPrice > 100.50) {
          active = 0;
          zoneText = '재량 상한($100.50) 초과 → 체결 풀 및 OIB 집계에서 완전 제외(0주).';
          cls = 'notice';
        } else if (simPrice <= 99.50) {
          active = 100000;
          zoneText = '기본 지정가($99.50) 이하 → 일반 매수 LOC처럼 100,000주 전량 무조건 참여.';
        } else if (imbSide === 'sell') {
          active = 60000;
          zoneText = '재량 범위($99.50 < P ≤ $100.50) + 매도 초과 60,000주 → 초과 물량 60,000주만 스텔스 동원해 Imbalance = 0 해소!';
        } else {
          active = 0;
          zoneText = '재량 범위 내이나 이미 매수 초과(Buy Imbalance) → 가격을 더 밀어 올리지 않도록 0주 취급!';
          cls = 'notice';
        }
      } else if (phase === 'lockin') {
        active = simPrice <= 100.50 ? 100000 : 0;
        zoneText = '15:59:50 Lock-in! 취소/정정 Reject → 한도 $100.50짜리 확정 지정가(Firm Limit Buy 100,000주)로 승격되어 OIB에 투명 공개(Unmasked)!';
        cls = 'notice';
      } else {
        active = simPrice <= 100.50 ? 100000 : 0;
        zoneText = simPrice <= 100.50
          ? '최종 체결가 $' + simPrice.toFixed(2) + ' ≤ 한도($100.50) → 전량(또는 Parity 배분 수량) 체결 완료!'
          : '최종 체결가 $' + simPrice.toFixed(2) + ' > 한도($100.50) → 미체결 처리 및 즉시 자동 취소(Killed)!';
        cls = simPrice <= 100.50 ? 'note' : 'notice';
      }
      var markerPct = Math.max(0, Math.min(100, ((simPrice - 98.50) / 3.00) * 100));
      return '<div class="split"><h3>D-Order 3구간 스텔스 시뮬레이션</h3><small>Buy 100,000주 · Floor $99.50 · Cap $100.50</small></div>' +
        '<div class="marketLine"><i style="left:' + markerPct.toFixed(1) + '%" data-price="$' + simPrice.toFixed(2) + '"></i></div>' +
        '<div class="between scale"><span class="buy">$98.50 ~ $99.50 전량</span><span>재량 구간 $99.50~$100.50</span><span class="sell">&gt;$100.50 제외</span></div>' +
        '<div class="stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">' +
          '<div><small>동원 / 참여 수량</small><strong>' + fmtNum(active) + '주</strong></div>' +
          '<div><small>현재 시장 불균형</small><strong>' + (imbSide === 'sell' ? 'Sell 60,000주' : 'Buy 40,000주') + '</strong></div>' +
        '</div>' +
        '<div class="' + cls + '">' + esc(zoneText) + '</div>';
    }

    function calcParity() {
      var units = [
        { name: 'Book Participant (전자 호가장 전체)', demand: 2500 },
        { name: 'Floor Broker A (D-Order)', demand: 600 },
        { name: 'Floor Broker B (D-Order)', demand: 1800 }
      ];
      if (includeDmm) units.push({ name: 'DMM Interest (Manual Open만)', demand: 1500 });

      var alloc = units.map(function () { return 0; });
      var rem = totalShares;
      var round = 0;
      var logs = [];
      while (rem > 0 && round < 10) {
        var activeIdx = [];
        units.forEach(function (u, i) { if (alloc[i] < u.demand) activeIdx.push(i); });
        if (!activeIdx.length) break;
        round++;
        var share = Math.floor(rem / activeIdx.length);
        if (share === 0) {
          for (var k = 0; k < rem; k++) alloc[activeIdx[k]] += 1;
          logs.push('Round ' + round + ': 잔여 ' + rem + '주를 1주씩 순차 배분 완료');
          rem = 0;
          break;
        }
        var given = 0;
        activeIdx.forEach(function (i) {
          var add = Math.min(share, units[i].demand - alloc[i]);
          alloc[i] += add;
          given += add;
        });
        rem -= given;
        logs.push('Round ' + round + ': ' + activeIdx.length + '개 단위에 1/' + activeIdx.length + ' 균등 배분(' + fmtNum(share) + '주 목표) → ' + fmtNum(given) + '주 체결, 잉여 ' + fmtNum(rem) + '주');
      }
      return '<div class="split"><h3>체결 가격대 Parity (1/N) 배분</h3><small>총 체결 수량 ' + fmtNum(totalShares) + '주</small></div>' +
        '<div class="tablebox"><table><thead><tr><th>배분 단위</th><th>주문 수량</th><th>최종 체결</th><th>충족률</th></tr></thead><tbody>' +
          units.map(function (u, i) {
            var pct = Math.round((alloc[i] / u.demand) * 100);
            return '<tr class="' + (pct === 100 ? 'win' : '') + '"><td>' + esc(u.name) + '</td><td>' + fmtNum(u.demand) + '주</td><td>' + fmtNum(alloc[i]) + '주</td><td>' + pct + '%</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="note">' + logs.map(esc).join('<br>') + '</div>';
    }

    function calcConc() {
      return '<div class="split"><h3>한·미 시가·종가 경매 동시성 대조</h3><small>접속체결 병행 vs 전면 중단</small></div>' +
        '<div class="twocol">' +
          '<div><b>🇺🇸 미국 (Closing 16:00 전후)</b><p>• 상장거래소 경매 접수 + 상장거래소 접속북 16:00까지 지속<br>• 타 정규거래소·ATS도 중단 없이 연속 체결<br>• 단, MWCB·LULD·규제적 Halt 시 전 시장 중단</p></div>' +
          '<div><b>🇰🇷 한국 (동시호가 15:20~15:30)</b><p>• KRX 종가 단일가 접수 중 KRX 접속북 전면 중단<br>• 대체거래소 NXT(ATS) 거래도 동시 중단<br>• CB(14:50 이후 1·2단계 미발동·양 시장 연동)/VI 2분 단일가 적용, 장후 16:00~20:00 KRX·NXT 애프터마켓(접속매매) 전환</p></div>' +
        '</div>' +
        '<div class="note"><strong>왜 미국은 병행할까?</strong> 15:50 불균형(NOII/OIB) 정보 공개 이후 실시간 접속매매에서 선매집하고 경매에 IO/CO를 던지는 차익거래 유동성을 유도하며, 다중 경쟁 시장으로의 유동성 이탈을 차단하기 위함입니다.</div>';
    }

    function draw() {
      var leftCtrl = '';
      if (tab === 'dorder') {
        leftCtrl =
          '<section><b>시간 구간 (State)</b><div class="options" style="flex-direction:column;gap:6px">' +
            '<button type="button" aria-pressed="' + (phase === 'stealth') + '" data-ph="stealth">15:50~15:59:50 (스텔스)</button>' +
            '<button type="button" aria-pressed="' + (phase === 'lockin') + '" data-ph="lockin">15:59:50~16:00 (Firm 승격)</button>' +
            '<button type="button" aria-pressed="' + (phase === 'final') + '" data-ph="final">16:00:00 (최종 체결)</button>' +
          '</div></section>' +
          '<section><b>시장 불균형 방향</b><div class="options">' +
            '<button type="button" aria-pressed="' + (imbSide === 'sell') + '" data-im="sell">매도 초과 60k</button>' +
            '<button type="button" aria-pressed="' + (imbSide === 'buy') + '" data-im="buy">매수 초과 40k</button>' +
          '</div></section>' +
          '<label><b><span>시뮬레이션 가격 (P)</span><output id="ny-pv">$' + simPrice.toFixed(2) + '</output></b>' +
          '<input type="range" id="ny-price" min="98.50" max="101.50" step="0.10" value="' + simPrice.toFixed(2) + '"></label>';
      } else if (tab === 'parity') {
        leftCtrl =
          '<section><b>DMM 참여 여부</b><div class="options">' +
            '<button type="button" aria-pressed="' + includeDmm + '" data-dm="on">Manual (1/4)</button>' +
            '<button type="button" aria-pressed="' + (!includeDmm) + '" data-dm="off">Direct (1/3)</button>' +
          '</div></section>' +
          '<label><b><span>총 체결 수량</span><output id="par-qv">' + fmtNum(totalShares) + '주</output></b>' +
          '<input type="range" id="par-total" min="400" max="6400" step="200" value="' + totalShares + '"></label>';
      } else {
        leftCtrl = '<div class="hint">미국은 2026년 12월 정규거래소 23시간 거래 시대와 다중 시장 경쟁 구조에 맞춰 경매와 접속체결을 병행합니다.</div>';
      }

      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 07 · NYSE (XNYS)</div>' +
            '<h2>NYSE 하이브리드 옥션</h2>' +
            '<section><b>도구 선택</b><div class="options">' +
              '<button type="button" aria-pressed="' + (tab === 'dorder') + '" data-ny-tab="dorder">D-Order</button>' +
              '<button type="button" aria-pressed="' + (tab === 'parity') + '" data-ny-tab="parity">Parity 1/N</button>' +
              '<button type="button" aria-pressed="' + (tab === 'conc') + '" data-ny-tab="conc">한·미 동시성</button>' +
            '</div></section>' +
            leftCtrl +
          '</div>' +
          '<div class="result" id="ny-res">' + (tab === 'dorder' ? calcDorder() : tab === 'parity' ? calcParity() : calcConc()) + '</div>' +
        '</div>';

      el.querySelectorAll('[data-ny-tab]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-ny-tab'); draw(); }); });
      el.querySelectorAll('[data-ph]').forEach(function (b) { b.addEventListener('click', function () { phase = b.getAttribute('data-ph'); draw(); }); });
      el.querySelectorAll('[data-im]').forEach(function (b) { b.addEventListener('click', function () { imbSide = b.getAttribute('data-im'); draw(); }); });
      el.querySelectorAll('[data-dm]').forEach(function (b) { b.addEventListener('click', function () { includeDmm = b.getAttribute('data-dm') === 'on'; draw(); }); });

      var ps = el.querySelector('#ny-price');
      if (ps) {
        ps.addEventListener('input', function () {
          simPrice = parseFloat(ps.value);
          var pv = el.querySelector('#ny-pv');
          if (pv) pv.textContent = '$' + simPrice.toFixed(2);
          var r = el.querySelector('#ny-res');
          if (r) r.innerHTML = calcDorder();
        });
      }
      var pt = el.querySelector('#par-total');
      if (pt) {
        pt.addEventListener('input', function () {
          totalShares = parseInt(pt.value, 10);
          var qv = el.querySelector('#par-qv');
          if (qv) qv.textContent = fmtNum(totalShares) + '주';
          var r = el.querySelector('#ny-res');
          if (r) r.innerHTML = calcParity();
        });
      }
    }
    draw();
  }

  window.USCM.LAB_LIST = [
    { id: 'lab-close-halt', tag: 'LAB 8 · NEW 개정', title: 'LULD·MWCB × Closing 충돌', desc: '15:50~16:00 정지 시 Nasdaq 특수 트랙(Rule 4754) vs NYSE 16:00 Closing & 오류 교정 시각화', ref: 'p4-nasdaq-auction', render: renderCloseHaltLab },
    { id: 'lab-sliding', tag: 'LAB 1 · RULE 611', title: 'Price Display Sliding', desc: 'Working 가격과 SIP Display 가격 이원화(초기 슬라이딩·체결·원상복구) 단계별 시뮬레이터', ref: 'p1-reg-nms', render: renderSlidingLab },
    { id: 'lab-retail', tag: 'LAB 2 · RETAIL', title: 'Retail 독성 평가 & Spread Sharing', desc: 'Clean/Toxic Flow 분기, $50.025 가격개선·PFOF·도매상 순마진 실시간 슬라이더', ref: 'p3-retail', render: renderRetailLab },
    { id: 'lab-sor-iso', tag: 'LAB 3 · SOR/ISO', title: 'ISO 동시 격파 & Maker Score', desc: '3,000주 3거래소 동시 격파, Display ISO, 그리고 Maker Routing Score 비교', ref: 'p3-institutional', render: renderSorIsoLab },
    { id: 'lab-latency', tag: 'LAB 4 · HFT', title: 'SIP vs. Direct Feed & Speed Bump', desc: '지연시간 차익거래 공격과 IEX 350μs 코일·IntelligentCross 랜덤 배치 방어 비교', ref: 'p3-hft', render: renderLatencyLab },
    { id: 'lab-luld', tag: 'LAB 5 · LULD', title: 'LULD 밴드 · 15초 · 5분 Pause', desc: '정상 복귀, 5분 Pause, Collar 연장, 15:57 발동→16:00 종가 경매 직행(개정) 시나리오', ref: 'p4-stabilization', render: renderLuldLab },
    { id: 'lab-nasdaq-cross', tag: 'LAB 6 · NASDAQ', title: 'Nasdaq Cross EP · Sliding · 컷오프', desc: 'EP 4단계 결정·IO 20,000주 상쇄, Late LOO/LOC Sliding 계산기, 컷오프 매트릭스', ref: 'p4-nasdaq-auction', render: renderNasdaqCrossLab },
    { id: 'lab-nyse-auction', tag: 'LAB 7 · NYSE', title: 'NYSE D-Order · Parity · 동시성', desc: 'D-Order 3구간 스텔스 슬라이더, Parity 1/N 배분, 한·미 경매 동시성 비교', ref: 'p4-nyse-auction', render: renderNyseAuctionLab }
  ];

  window.USCM.LABS = {};
  window.USCM.LAB_LIST.forEach(function (item) {
    window.USCM.LABS[item.id] = item.render;
  });
})();
