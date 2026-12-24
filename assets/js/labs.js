/* ==========================================================================
   USCapital_YKT — 12 Harmonized, Beginner-Friendly Matching & Trading Labs
   Logical Progression: LAB 01 (Order Book Basics) -> LAB 12 (Closing Halt)
   Harmonizes MarketAtlas's interactive matching sims + USCapital_YKT depth
   100% vanilla JS, zero external dependencies (online + air-gapped offline)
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

  function sh(n) {
    return fmtNum(n) + '주';
  }

  function money(n, d) {
    var dec = d == null ? 2 : d;
    if (n == null || isNaN(n)) return '—';
    return (n < 0 ? '−$' : '$') + Math.abs(n).toFixed(dec);
  }

  function boldify(s) {
    return esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function guideBox(what, tryTip) {
    return '<div class="lab-guide">' +
      '<div><strong>쉽게 이해하기:</strong> ' + boldify(what) + '</div>' +
      (tryTip ? '<div class="lab-guide-try">해볼 거리: ' + boldify(tryTip) + '</div>' : '') +
    '</div>';
  }

  function termStrip(pairs) {
    if (!pairs || !pairs.length) return '';
    return '<div class="lab-terms">' +
      pairs.map(function (p) {
        return '<span class="lab-term-chip"><b>' + esc(p[0]) + '</b>' + esc(p[1]) + '</span>';
      }).join('') +
    '</div>';
  }

  function scaleLine(pct, txt, leftLbl, rightLbl) {
    var clamped = Math.max(7, Math.min(93, pct));
    return '<div class="marketLine"><i data-price="' + esc(txt) + '" style="left:' + clamped.toFixed(1) + '%"></i></div>' +
      '<div class="between scale"><span class="buy">' + esc(leftLbl) + '</span><span class="sell">' + esc(rightLbl) + '</span></div>';
  }

  function barRows(rows, max) {
    var m = max || 1;
    return '<div class="chart">' + rows.map(function (r) {
      var name = r[0], total = r[1], fill = r[2], sub = r[3] || '', rightTxt = r[4] || (fmtNum(fill) + ' / ' + fmtNum(total));
      return '<div class="barrow">' +
        '<span>' + esc(name) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
        '<div class="track"><i style="width:' + Math.min(100, (total / m) * 100).toFixed(1) + '%"></i><u style="width:' + Math.min(100, (fill / m) * 100).toFixed(1) + '%"></u></div>' +
        '<span>' + esc(rightTxt) + '</span>' +
      '</div>';
    }).join('') + '</div>';
  }

  /* ========================================================================
     LAB 01 (NEW): 연속매매 기초 — 가격·시간 우선 체결 (Order Book)
     ======================================================================== */
  function renderOrderBookLab(el) {
    var side = 0;   // 0: 매수, 1: 매도
    var qty = 900;
    var limit = 0;  // 0: 시장가(즉시체결), 1: 지정가 IOC, 2: 지정가 대기
    var step = 4;   // 1..4

    function calcResult() {
      var isSell = side === 1;
      var d = isSell ? -1 : 1;
      var bestCents = 10000 + d; // Buy hits $100.01 asks; Sell hits $99.99 bids
      var limitCents = bestCents + d; // $100.02 for buy, $99.98 for sell
      var book = [
        { name: '주문 A', cents: bestCents, size: 200, time: '09:30:00' },
        { name: '주문 B', cents: bestCents, size: 300, time: '09:30:01' },
        { name: '주문 C', cents: bestCents + d, size: 500, time: '09:30:02' },
        { name: '주문 D', cents: bestCents + 2 * d, size: 400, time: '09:30:03' }
      ];

      var left = qty, value = 0;
      var rows = book.map(function (b, idx) {
        var priceOk = limit === 0 || (d * (b.cents - limitCents) <= 0);
        var fill = (idx < step && priceOk) ? Math.min(left, b.size) : 0;
        left -= fill;
        value += fill * b.cents;
        return { name: b.name, cents: b.cents, size: b.size, fill: fill, time: b.time, priceOk: priceOk };
      });

      var filled = qty - left;
      var avg = filled > 0 ? (value / 100 / filled) : null;
      var done = step === 4 || left === 0 || (limit > 0 && step >= 3);
      var orderDesc = (isSell ? '매도 ' : '매수 ') + sh(qty) + ' · ' +
        (limit === 0 ? '시장가 (가격 제한 없음)' : (limit === 1 ? '지정가 ' + money(limitCents / 100) + ' (남으면 즉시 취소)' : '지정가 ' + money(limitCents / 100) + ' (남으면 호가창 대기)'));

      var explain = '';
      if (left === 0) {
        explain = '요청한 ' + sh(qty) + '가 모두 체결되었습니다! 주문 A와 주문 B는 가격이 ' + money(bestCents / 100) + '로 똑같지만, **1초 먼저 들어온 A가 먼저** 체결된 뒤 B로 넘어갔습니다.';
      } else if (!done) {
        explain = '현재 ' + step + '번째 대기 호가까지만 확인한 상태입니다. 왼쪽의 **다음 단계** 버튼을 눌러 다음 가격대 호가가 어떻게 채워지는지 이어서 보세요.';
      } else if (limit === 2) {
        explain = '설정한 지정가(' + money(limitCents / 100) + ')까지 체결할 수 있는 물량 ' + sh(filled) + '를 먼저 체결했고, 남은 **' + sh(left) + '**는 더 불리한 가격(' + money((bestCents + 2 * d) / 100) + ')으로 가지 않고 호가창에 **대기(Maker)**합니다.';
      } else if (limit === 1) {
        explain = '지정가(' + money(limitCents / 100) + ') 범위 안에서 ' + sh(filled) + '만 즉시 체결하고, 남은 **' + sh(left) + '**는 IOC 조건에 따라 **자동 취소**되었습니다.';
      } else {
        explain = '호가창에 남아 있던 상대 물량(총 1,400주)을 모두 사들인 뒤 ' + sh(left) + '가 남았습니다.';
      }

      return guideBox(
        '주식시장의 가장 기본 규칙은 **가격 우선 → 시간 우선**입니다. 매수 주문은 가장 싼 매도 호가부터, 같은 가격이면 먼저 접수된 주문(A → B)부터 차례대로 체결됩니다.',
        '주문 조건을 "지정가 대기"로 바꾸고 수량을 1,200주로 올려 보세요. 왜 주문 D는 건드리지 않고 호가창에 남는지 바로 보입니다.'
      ) +
        '<div class="split"><h3>' + (isSell ? '호가창의 매수 대기 주문' : '호가창의 매도 대기 주문') + '</h3><small>진한 파란 막대가 이번에 체결된 수량</small></div>' +
        '<div class="hint">내 주문: <strong>' + esc(orderDesc) + '</strong></div>' +
        barRows(rows.map(function (r) {
          return [r.name + ' · ' + money(r.cents / 100), r.size, r.fill, r.time + (r.priceOk ? '' : ' (한도 초과)'), fmtNum(r.fill) + ' / ' + fmtNum(r.size) + '주'];
        }), 500) +
        '<div class="stats">' +
          '<div><small>누적 체결</small><strong>' + sh(filled) + '</strong></div>' +
          '<div><small>' + (limit === 2 ? '호가창 대기 잔량' : '미체결·취소 잔량') + '</small><strong>' + sh(left) + '</strong></div>' +
          '<div><small>평균 체결가</small><strong>' + money(avg, 4) + '</strong></div>' +
        '</div>' +
        '<div class="note">' + boldify(explain) + '</div>' +
        termStrip([
          ['시장가', '가격을 따지지 않고 지금 대기 중인 유리한 호가부터 즉시 체결'],
          ['지정가 IOC', '내가 정한 가격까지만 즉시 체결하고 못 산 수량은 바로 취소'],
          ['지정가 대기', '못 산 수량을 취소하지 않고 호가창에 걸어두고 상대방 대기(Maker)']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 01 · 연속매매 기초</div>' +
            '<h2>가격·시간 우선 체결</h2>' +
            '<p class="lab-sub">단일 거래소 호가창에서 내 주문이 어떤 순서로 체결되는지 단계별로 체험합니다.</p>' +
            '<section><b>주문 방향</b><div class="options">' +
              '<button type="button" aria-pressed="' + (side === 0) + '" data-ob-s="0">매수 (사기)</button>' +
              '<button type="button" aria-pressed="' + (side === 1) + '" data-ob-s="1">매도 (팔기)</button>' +
            '</div></section>' +
            '<label><b><span>주문 수량</span><output id="ob-qv">' + sh(qty) + '</output></b>' +
              '<input type="range" id="ob-q" min="100" max="1800" step="100" value="' + qty + '">' +
              '<span class="ctrl-help">호가창 총 대기 수량은 1,400주입니다.</span>' +
            '</label>' +
            '<section><b>주문 조건</b><div class="options" style="flex-direction:column;gap:6px">' +
              '<button type="button" aria-pressed="' + (limit === 0) + '" data-ob-l="0">시장가 (끝까지 즉시 체결)</button>' +
              '<button type="button" aria-pressed="' + (limit === 1) + '" data-ob-l="1">지정가 IOC (한도까지만 사고 잔량 취소)</button>' +
              '<button type="button" aria-pressed="' + (limit === 2) + '" data-ob-l="2">지정가 대기 (한도까지만 사고 호가창 대기)</button>' +
            '</div></section>' +
            '<div class="lab-ctrl-actions">' +
              '<button type="button" class="btn small primary" id="ob-step">' + (step === 4 ? '1단계부터 보기 →' : '다음 단계 (' + (step + 1) + '/4)') + '</button>' +
              '<button type="button" class="btn small" id="ob-reset">초기화</button>' +
            '</div>' +
          '</div>' +
          '<div class="result" id="ob-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-ob-s]').forEach(function (b) { b.addEventListener('click', function () { side = parseInt(b.getAttribute('data-ob-s'), 10); draw(); }); });
      el.querySelectorAll('[data-ob-l]').forEach(function (b) { b.addEventListener('click', function () { limit = parseInt(b.getAttribute('data-ob-l'), 10); draw(); }); });
      el.querySelector('#ob-step').addEventListener('click', function () { step = step === 4 ? 1 : step + 1; draw(); });
      el.querySelector('#ob-reset').addEventListener('click', function () { side = 0; qty = 900; limit = 0; step = 4; draw(); });
      var sl = el.querySelector('#ob-q');
      sl.addEventListener('input', function () {
        qty = parseInt(sl.value, 10);
        el.querySelector('#ob-qv').textContent = sh(qty);
        el.querySelector('#ob-res').innerHTML = calcResult();
      });
    }
    draw();
  }

  /* ========================================================================
     LAB 02 (NEW): 전국 최우선호가 — 동가일 때 NBBO 대표 시장 (Rule 600)
     ======================================================================== */
  function renderNbboTieLab(el) {
    var nasdaqQty = 200;
    var firstVenue = 0; // 0: Nasdaq 먼저, 1: NYSE 먼저

    function calcResult() {
      var names = ['Nasdaq', 'NYSE', 'Cboe BZX'];
      var qs = [nasdaqQty, 300, 100];
      var order = firstVenue === 1 ? [1, 0, 2] : [0, 1, 2];
      // Rule 600 NBBO tie-break: Price -> Largest displayed size -> Earliest timestamp
      var winner = order.reduce(function (best, cur) {
        return qs[cur] > qs[best] ? cur : best;
      }, order[0]);
      var sum = qs[0] + qs[1] + qs[2];

      var reason = qs[0] === qs[1]
        ? 'Nasdaq과 NYSE 모두 최다 수량 **300주**로 같기 때문에, **더 먼저 도착한 ' + names[winner] + '**가 공식 NBBO 대표 시장이 됩니다.'
        : '**' + names[winner] + '**의 표시 수량(' + sh(qs[winner]) + ')이 가장 많습니다. 도착 순서를 바꿔도 수량이 더 많은 시장이 대표로 선정됩니다.';

      return guideBox(
        '미국은 16개 넘는 거래소가 동시에 같은 주식을 거래합니다. 여러 거래소가 똑같이 `$100.00`에 매수 호가를 냈을 때, 공식 시세(SIP)는 **① 가격 → ② 표시 수량이 큰 곳 → ③ 먼저 도착한 곳** 순으로 대표 시장을 정합니다.',
        'Nasdaq 수량을 **300주**로 맞춘 뒤 "먼저 도착한 호가"를 Nasdaq과 NYSE로 번갈아 눌러 보세요. 수량이 같아질 때만 도착 순서가 승부를 가릅니다.'
      ) +
        '<div class="split"><h3>세 거래소가 모두 $100.00 매수 제시</h3><small>진한 막대가 공식 NBBO 대표 시장</small></div>' +
        barRows(names.map(function (k, i) {
          return [k, qs[i], winner === i ? qs[i] : 0, '도착 ' + (order.indexOf(i) + 1) + '순위', sh(qs[i])];
        }), 500) +
        '<div class="tablebox"><table><thead><tr><th>도착 순서</th><th>거래소</th><th>매수 가격</th><th>표시 수량</th><th>NBBO 선정</th></tr></thead><tbody>' +
          order.map(function (idx, rank) {
            var isW = idx === winner;
            return '<tr class="' + (isW ? 'win' : '') + '"><td>' + (rank + 1) + '순위</td><td>' + names[idx] + '</td><td>$100.00</td><td>' + sh(qs[idx]) + '</td><td>' + (isW ? '★ 공식 대표' : '일반 참여') + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="stats">' +
          '<div><small>공식 NBBO 대표 시장</small><strong>' + names[winner] + '</strong></div>' +
          '<div><small>대표 시장 수량</small><strong>' + sh(qs[winner]) + '</strong></div>' +
          '<div><small>3개 시장 단순 합산</small><strong>' + sh(sum) + '</strong></div>' +
        '</div>' +
        '<div class="note">' + boldify(reason) + ' 주의할 점: 화면의 대표 수량(' + sh(qs[winner]) + ')과 실제 3개 거래소에 깔린 전체 물량(' + sh(sum) + ')은 다르므로, 증권사 라우터(SOR)는 개별 거래소 시세를 모두 합쳐서 판단합니다.</div>' +
        termStrip([
          ['NBBO', '미국 전체 거래소 중 가장 비싼 매수호가(NBB)와 가장 싼 매도호가(NBO)'],
          ['SIP', '각 거래소 호가를 모아 미국 공식 시세(NBBO)를 방송하는 통합 시세망'],
          ['대표 수량 vs 합산 수량', '공식 대표 시장 1곳의 수량과, 같은 가격에 깔린 전체 거래소 수량 합계']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 02 · 전국 최우선호가 (NBBO)</div>' +
            '<h2>동가일 때 NBBO 대표 시장</h2>' +
            '<p class="lab-sub">세 거래소가 같은 가격을 냈을 때 미국 공식 시세(SIP)가 대표를 고르는 기준을 확인합니다.</p>' +
            '<label><b><span>Nasdaq 매수 수량</span><output id="tie-qv">' + sh(nasdaqQty) + '</output></b>' +
              '<input type="range" id="tie-q" min="100" max="500" step="100" value="' + nasdaqQty + '">' +
              '<span class="ctrl-help">NYSE는 300주, Cboe BZX는 100주로 고정되어 있습니다.</span>' +
            '</label>' +
            '<section><b>먼저 도착한 호가</b><div class="options">' +
              '<button type="button" aria-pressed="' + (firstVenue === 0) + '" data-tie-f="0">Nasdaq 먼저</button>' +
              '<button type="button" aria-pressed="' + (firstVenue === 1) + '" data-tie-f="1">NYSE 먼저</button>' +
            '</div><span class="ctrl-help">최대 수량이 동률(300주 vs 300주)일 때 우선순위를 가릅니다.</span></section>' +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="tie-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="tie-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-tie-f]').forEach(function (b) { b.addEventListener('click', function () { firstVenue = parseInt(b.getAttribute('data-tie-f'), 10); draw(); }); });
      el.querySelector('#tie-reset').addEventListener('click', function () { nasdaqQty = 200; firstVenue = 0; draw(); });
      var sl = el.querySelector('#tie-q');
      sl.addEventListener('input', function () {
        nasdaqQty = parseInt(sl.value, 10);
        el.querySelector('#tie-qv').textContent = sh(nasdaqQty);
        el.querySelector('#tie-res').innerHTML = calcResult();
      });
    }
    draw();
  }

  /* ========================================================================
     LAB 03: 호가 가격 조정 — 표시 가격과 내부 가격 (Price Display Sliding)
     ======================================================================== */
  function renderSlidingLab(el) {
    var evt = 0;    // 0: 매도 주문 유입, 1: 타 시장 매도호가 상승
    var sellQty = 300;
    var step = 3;   // 1..3

    function calcResult() {
      var isFinal = step === 3;
      var extAsk = (evt === 1 && isFinal) ? 100.01 : 100.00;
      var filled = (evt === 0 && isFinal) ? Math.min(500, sellQty) : 0;
      var remain = 500 - filled;
      var displayTxt = step === 1 ? '게시 보류' : (filled === 500 ? '전량 체결' : (evt === 1 && isFinal ? '$100.00 (원상복구)' : '$99.99 (1센트 숨김)'));
      var workTxt = filled === 500 ? '전량 체결' : '$100.00 유지';

      var stages = [
        [
          '1단계 · 타 거래소 호가와 충돌 (Locked Market 위험)',
          '현재 NYSE에 **$100.00 매도**가 떠 있습니다. 내가 Nasdaq에 **$100.00 매수(Post-Only)**를 그대로 공개하면 "사는 가격 = 파는 가격"으로 시장이 잠겨버려 규정(Rule 610(e)) 위반이 됩니다.'
        ],
        [
          '2단계 · 겉으로 보이는 가격만 1센트 낮춤 (Display Sliding)',
          '주문을 취소하지 않고 **실제 체결 가격(Working)은 `$100.00`** 그대로 두되, 외부 시세창에 보이는 **표시 가격(Display)만 `$99.99`**로 1센트 낮춰 게시합니다.'
        ],
        evt === 0
          ? [
              '3단계 · Nasdaq 안으로 $100.00 매도 유입 → 숨겨둔 가격으로 즉시 체결!',
              'Nasdaq에 $100.00 매도 ' + sh(sellQty) + '가 들어오면, 겉으로는 $99.99로 보이던 내 주문이 **내부 가격 $100.00**으로 바로 맞물려 **' + sh(filled) + ' 체결**됩니다.'
            ]
          : [
              '3단계 · 타 거래소(NYSE) 매도호가가 $100.01로 상승 → 원래 가격 공개!',
              '더 이상 충돌할 매도 호가가 없어지자, Nasdaq 엔진이 자동으로 표시 가격을 **$99.99 → $100.00**으로 원상복구해 최우선 매수 호가로 공개합니다.'
            ]
      ];

      return guideBox(
        '미국에서는 다른 거래소의 매도 가격과 똑같은 가격으로 매수 호가를 걸어 **시장을 잠그는 것(Locked Market)**을 금지합니다. 그래서 거래소는 **겉으로 보이는 가격만 1센트 낮추고, 실제 체결은 원래 가격으로** 해 주는 영리한 장치를 씁니다.',
        '"다음 사건"을 "매도 유입"과 "외부 호가 상승"으로 바꿔 보고, "1단계부터 보기"로 순서대로 눌러 보세요.'
      ) +
        '<div class="split"><h3>Nasdaq Post-Only 매수 500주 ($100.00 지정)</h3><small>Rule 610(e) 잠김 시장 방지</small></div>' +
        '<div class="stats">' +
          '<div><small>타 시장(NYSE) 매도</small><strong>' + money(extAsk) + '</strong></div>' +
          '<div><small>실제 체결가 (Working)</small><strong>' + esc(workTxt) + '</strong></div>' +
          '<div><small>시세창 표시가 (Display)</small><strong>' + esc(displayTxt) + '</strong></div>' +
        '</div>' +
        stages.map(function (st, i) {
          var active = i < step;
          return '<div class="stage ' + (active ? 'hit' : '') + '"><b>' + esc(st[0]) + '</b>' + (active ? boldify(st[1]) : '왼쪽의 "다음 단계" 버튼을 누르면 이 단계가 실행됩니다.') + '</div>';
        }).join('') +
        '<div class="note">' + (filled > 0
          ? '결과: 숨겨둔 내부 가격($100.00) 덕분에 <strong>' + sh(filled) + ' 체결</strong> 완료! 내 매수 잔량은 ' + sh(remain) + (sellQty > 500 ? ', 상대 매도 잔량은 ' + sh(sellQty - 500) : '') + '입니다.'
          : (evt === 1 && isFinal
            ? '결과: 외부 충돌이 풀리자마자 추가 주문 없이 자동으로 $100.00 최우선 매수 호가로 복귀했습니다.'
            : '현재 체결 수량은 0주입니다. 3단계까지 진행해 실제 체결 또는 원상복구를 확인해 보세요.')) +
        '</div>' +
        termStrip([
          ['Locked Market (잠김 시장)', 'A거래소 매수 $100 = B거래소 매도 $100처럼 가격이 딱 맞물려 엉킨 상태'],
          ['Post-Only', '즉시 체결하지 않고 무조건 호가창 대기(Maker)로만 들어가려는 주문 조건'],
          ['Working vs Display', '거래소 안에서 실제로 체결되는 가격(Working)과 밖에 보이는 가격(Display)']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 03 · 호가 가격 조정 (SLIDING)</div>' +
            '<h2>표시 가격과 내부 가격</h2>' +
            '<p class="lab-sub">왜 호가창에는 $99.99로 보이는데 실제 체결은 $100.00에 이루어지는지 3단계로 살펴봅니다.</p>' +
            '<section><b>3단계에서 일어날 사건</b><div class="options">' +
              '<button type="button" aria-pressed="' + (evt === 0) + '" data-sl-e="0">매도 주문 유입</button>' +
              '<button type="button" aria-pressed="' + (evt === 1) + '" data-sl-e="1">외부 호가 상승</button>' +
            '</div></section>' +
            (evt === 0
              ? '<label><b><span>유입될 $100.00 매도 수량</span><output id="sl-qv">' + sh(sellQty) + '</output></b>' +
                  '<input type="range" id="sl-q" min="100" max="900" step="100" value="' + sellQty + '">' +
                  '<span class="ctrl-help">내 매수 주문은 총 500주입니다.</span>' +
                '</label>'
              : '<div class="hint">외부(NYSE)의 $100.00 매도 물량이 소진되어 최우선 매도가 $100.01로 올라가는 상황입니다.</div>') +
            '<div class="lab-ctrl-actions">' +
              '<button type="button" class="btn small primary" id="sl-step">' + (step === 3 ? '1단계부터 보기 →' : '다음 단계 (' + (step + 1) + '/3)') + '</button>' +
              '<button type="button" class="btn small" id="sl-reset">초기화</button>' +
            '</div>' +
          '</div>' +
          '<div class="result" id="sl-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-sl-e]').forEach(function (b) { b.addEventListener('click', function () { evt = parseInt(b.getAttribute('data-sl-e'), 10); draw(); }); });
      el.querySelector('#sl-step').addEventListener('click', function () { step = step === 3 ? 1 : step + 1; draw(); });
      el.querySelector('#sl-reset').addEventListener('click', function () { evt = 0; sellQty = 300; step = 3; draw(); });
      var sl = el.querySelector('#sl-q');
      if (sl) {
        sl.addEventListener('input', function () {
          sellQty = parseInt(sl.value, 10);
          el.querySelector('#sl-qv').textContent = sh(sellQty);
          el.querySelector('#sl-res').innerHTML = calcResult();
        });
      }
    }
    draw();
  }

  /* ========================================================================
     LAB 04: 개인 주문 내부화 — 가격 개선 · PFOF · 독성 판별 (Retail Flow)
     ======================================================================== */
  function renderRetailLab(el) {
    var flow = 'clean'; // 'clean' | 'toxic'
    var qty = 100;
    var execMilli = 25;   // $50.025 (20..40 -> $50.020..$50.040)
    var hedgeMilli = 20;  // $50.020 (10..50 -> $50.010..$50.050)
    var pfofPerShare = 0.0015;

    function calcResult() {
      var execPx = 50 + execMilli / 1000;
      var hedgePx = 50 + hedgeMilli / 1000;
      var priceImpPerShare = 50.04 - execPx;
      var customerSave = priceImpPerShare * qty;
      var pfofTotal = pfofPerShare * qty;
      var spreadPerShare = execPx - hedgePx;
      var netProfit = (spreadPerShare - pfofPerShare) * qty;

      if (flow === 'toxic') {
        return guideBox(
          '미국 개인 투자자의 수수료가 "0원"인 비밀은 **도매 시장조성자(Wholesaler)**가 개인 주문을 거래소 대신 자기 돈으로 직접 체결(내부화)해 주고, 증권사에 **주문 전달 대가(PFOF)**를 주기 때문입니다.',
          '지금은 "정보 우위·대량 주문(Toxic)" 상태입니다. 왼쪽에서 "일반 개인 소액(Clean)"으로 바꿔 고객 절감액과 도매상 수익을 비교해 보세요.'
        ) +
          '<div class="split"><h3>독성 주문 감지 → 내부화 거부 (외부 거래소 전송)</h3><small>역선택 방어 모드</small></div>' +
          scaleLine(100, '$50.040+', '매수 $50.00', '매도 $50.04') +
          '<div class="stage hit"><b>1단계 · 위험 신호 탐지 (수 마이크로초)</b>5,000주 이상의 대량 주문이거나, 선물 지수가 급등하는 순간 같은 방향으로 들어온 주문은 "곧 가격이 오를 정보"를 가진 <strong>독성 주문(Toxic Flow)</strong>으로 분류됩니다.</div>' +
          '<div class="stage hit"><b>2단계 · 도매상 직접 체결 포기 → 외부 거래소(Lit)로 전달</b>도매상이 직접 팔아 주면 직후 주가가 급등해 큰 손실(역선택)을 입으므로, 자기 장부로 받지 않고 Nasdaq·NYSE 등 정규 거래소로 그대로 넘깁니다.</div>' +
          '<div class="notice"><strong>결과:</strong> 가격 개선($0.015 절감) 없이 공개 매도호가($50.04) 이상에서 체결되며, 거래소 Taker 수수료 부담이 발생합니다. 한국은 이런 장외 내부화·PFOF가 금지되어 모든 개인 주문이 KRX·NXT 호가창에서 경합합니다.</div>' +
          termStrip([
            ['독성 주문 (Toxic Flow)', '체결 직후 가격이 한쪽으로 크게 튈 가능성이 높은 정보성 주문'],
            ['역선택 위험', '정보가 빠른 상대방에게 싼 값에 팔아 주었다가 직후 손해를 보는 위험'],
            ['외부화 (Externalization)', '도매상이 직접 받지 않고 외부 정규 거래소로 주문을 떠넘기는 것']
          ]);
      }

      return guideBox(
        '미국 개인 투자자의 수수료가 "0원"인 비밀은 **도매 시장조성자(Wholesaler)**가 거래소 대신 직접 상대방이 되어 주기 때문입니다. 고객은 공개 매도가(`$50.04`)보다 싸게 사고, 브로커는 PFOF를 받고, 도매상은 차익을 남깁니다.',
        '"고객 체결가"와 "도매상 재매입가" 슬라이더를 움직여, 가격이 조금만 달라져도 고객 절감액과 도매상 손익이 어떻게 바뀌는지 확인해 보세요.'
      ) +
        '<div class="split"><h3>일반 개인 주문 내부화 (NBBO $50.00 ~ $50.04)</h3><small>중간가 $50.020 기준</small></div>' +
        scaleLine(((execMilli - 0) / 40) * 100, money(execPx, 3), '매수 $50.00', '매도 $50.04') +
        '<div class="stats">' +
          '<div><small>고객 절감액 (가격 개선)</small><strong>' + money(customerSave, 2) + '</strong></div>' +
          '<div><small>증권사 PFOF 수취</small><strong>' + money(pfofTotal, 2) + '</strong></div>' +
          '<div><small>도매상 순손익</small><strong style="color:' + (netProfit >= 0 ? 'var(--kr-ink)' : 'var(--danger-ink)') + '">' + money(netProfit, 2) + '</strong></div>' +
        '</div>' +
        '<div class="tablebox"><table><thead><tr><th>분배 항목</th><th>주당 금액</th><th>' + sh(qty) + ' 합계</th></tr></thead><tbody>' +
          '<tr class="win"><td>고객 가격 개선 ($50.04 − 체결가)</td><td>' + money(priceImpPerShare, 4) + '</td><td>' + money(customerSave, 2) + '</td></tr>' +
          '<tr><td>도매상 재고 차익 (체결가 − 재매입가)</td><td>' + money(spreadPerShare, 4) + '</td><td>' + money(spreadPerShare * qty, 2) + '</td></tr>' +
          '<tr><td>브로커 지급 대가 (PFOF, 고정 가정)</td><td>−$0.0015</td><td>−' + money(pfofTotal, 2) + '</td></tr>' +
        '</tbody></table></div>' +
        '<div class="note">공개 매도호가($50.04)보다 <strong>주당 ' + money(priceImpPerShare, 4) + ' 싸게</strong> 사서 고객은 ' + money(customerSave, 2) + '를 아꼈습니다. 도매상은 재고를 ' + money(hedgePx, 3) + '에 되사고 브로커에 PFOF를 준 뒤 <strong>' + money(Math.abs(netProfit), 2) + ' ' + (netProfit >= 0 ? '순이익' : '순손실') + '</strong>을 냈습니다.</div>' +
        termStrip([
          ['내부화 (Internalization)', '주문을 거래소에 보내지 않고 도매상이 자기 계좌로 직접 체결'],
          ['가격 개선', '공개된 최우선 호가($50.04)보다 더 유리한 가격에 체결되어 아낀 돈'],
          ['PFOF', '리테일 증권사가 주문을 넘겨준 대가로 도매상에게 받는 소액 리베이트']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 04 · 개인 주문 내부화 (RETAIL)</div>' +
            '<h2>내부화와 가격 개선 · PFOF</h2>' +
            '<p class="lab-sub">미국 개인 투자자가 수수료 0원에 더 싸게 사는 구조와 도매상의 손익 계산을 실험합니다.</p>' +
            '<section><b>주문 성격 (독성 판별)</b><div class="options">' +
              '<button type="button" aria-pressed="' + (flow === 'clean') + '" data-rt-f="clean">일반 개인 (Clean)</button>' +
              '<button type="button" aria-pressed="' + (flow === 'toxic') + '" data-rt-f="toxic">정보·대량 (Toxic)</button>' +
            '</div></section>' +
            (flow === 'clean'
              ? '<label><b><span>매수 수량</span><output id="rt-qv">' + sh(qty) + '</output></b>' +
                  '<input type="range" id="rt-q" min="100" max="1000" step="100" value="' + qty + '">' +
                '</label>' +
                '<label><b><span>고객 체결가</span><output id="rt-ev">' + money(50 + execMilli / 1000, 3) + '</output></b>' +
                  '<input type="range" id="rt-e" min="20" max="40" step="1" value="' + execMilli + '">' +
                  '<span class="ctrl-help">$50.020(중간가)에 가까울수록 고객 절감액이 커집니다.</span>' +
                '</label>' +
                '<label><b><span>도매상 재매입가 (헤지)</span><output id="rt-hv">' + money(50 + hedgeMilli / 1000, 3) + '</output></b>' +
                  '<input type="range" id="rt-h" min="10" max="50" step="1" value="' + hedgeMilli + '">' +
                  '<span class="ctrl-help">도매상이 판 주식을 시장에서 되사 오는 평균 단가입니다.</span>' +
                '</label>'
              : '<div class="hint">독성 주문은 내부화되지 않고 정규 거래소로 외부 라우팅됩니다.</div>') +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="rt-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="rt-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-rt-f]').forEach(function (b) { b.addEventListener('click', function () { flow = b.getAttribute('data-rt-f'); draw(); }); });
      el.querySelector('#rt-reset').addEventListener('click', function () { flow = 'clean'; qty = 100; execMilli = 25; hedgeMilli = 20; draw(); });
      var bindRange = function (id, outId, cb) {
        var inp = el.querySelector(id);
        if (!inp) return;
        inp.addEventListener('input', function () {
          cb(parseInt(inp.value, 10));
          el.querySelector(outId).textContent = id === '#rt-q' ? sh(qty) : money(50 + parseInt(inp.value, 10) / 1000, 3);
          el.querySelector('#rt-res').innerHTML = calcResult();
        });
      };
      bindRange('#rt-q', '#rt-qv', function (v) { qty = v; });
      bindRange('#rt-e', '#rt-ev', function (v) { execMilli = v; });
      bindRange('#rt-h', '#rt-hv', function (v) { hedgeMilli = v; });
    }
    draw();
  }

  /* ========================================================================
     LAB 05 (NEW): 다크풀 중간가 매칭 — 중간가와 최소 체결 수량 (Midpoint Peg)
     ======================================================================== */
  function renderMidpointLab(el) {
    var avail = 600;
    var minQty = 500;
    var buyLimit = 1; // 0: $50.00, 1: $50.01

    function calcResult() {
      var limitOk = buyLimit === 1;
      var minOk = avail >= minQty;
      var fill = (limitOk && minOk) ? Math.min(1000, avail) : 0;
      var remain = 1000 - fill;
      var saved = fill * 0.005;

      var msg = '';
      if (!limitOk) {
        msg = '내 매수 한도가 `$50.00`인데 현재 중간가는 **`$50.005`**여서 한도를 넘습니다. 그래서 체결되지 않고 대기합니다.';
      } else if (!minOk) {
        msg = '상대 매도 물량(' + sh(avail) + ')이 내가 정한 **최소 체결 수량(' + sh(minQty) + ')**보다 적습니다! 소량 정찰 주문(Ping Order)에 내 대량 주문이 들키지 않도록 일부러 체결을 거절했습니다.';
      } else {
        msg = '공개 매도호가(`$50.01`)보다 주당 **0.5센트($0.005) 싼 `$50.005`**에 **' + sh(fill) + '**를 조용히 체결해 총 **' + money(saved, 2) + '**를 아꼈습니다! 남은 ' + sh(remain) + '는 다른 다크풀이나 정규 거래소로 이어서 보냅니다.';
      }

      return guideBox(
        '기관투자자가 큰 물량을 공개 호가창에 그대로 올리면 가격이 금세 올라가 손해를 봅니다. 그래서 호가가 보이지 않는 **다크풀(Dark Pool)**에서 매수·매도 1호가의 딱 절반 가격(**중간가 `$50.005`**)으로 조용히 거래합니다.',
        '"매도 대기 수량"을 400주로 낮춰 보세요. 최소 체결 수량(500주)을 못 채우면 왜 체결을 안 하는지 바로 이해할 수 있습니다.'
      ) +
        '<div class="split"><h3>다크풀 비표시 중간가 매수 1,000주</h3><small>공개 시세 $50.00 ~ $50.01</small></div>' +
        scaleLine(50, '$50.005 (중간가)', '매수 $50.00', '매도 $50.01') +
        barRows([
          ['내 매수 주문', 1000, fill, '최소 ' + sh(minQty) + ' 이상만', fmtNum(fill) + ' / 1,000주'],
          ['상대 매도 잔량', avail, fill, '다크풀 숨은 물량', fmtNum(fill) + ' / ' + fmtNum(avail) + '주']
        ], 1200) +
        '<div class="stats">' +
          '<div><small>중간가 체결</small><strong>' + sh(fill) + '</strong></div>' +
          '<div><small>남은 매수 잔량</small><strong>' + sh(remain) + '</strong></div>' +
          '<div><small>스프레드 절감액</small><strong>' + money(saved, 2) + '</strong></div>' +
        '</div>' +
        '<div class="note">' + boldify(msg) + '</div>' +
        termStrip([
          ['다크풀 (Dark Pool)', '호가창에 주문 수량과 가격을 미리 공개하지 않는 비공개 대체거래소'],
          ['중간가 주문 (Midpoint Peg)', '현재 매수·매도 최우선 호가의 딱 중간($50.005)으로 자동 체결되는 주문'],
          ['최소 체결 수량 (MinQty)', '초단타(HFT)의 100주짜리 정찰 주문을 막기 위해 걸어두는 최소 거래량 조건']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 05 · 다크풀 중간가 매칭</div>' +
            '<h2>중간가와 최소 체결 수량</h2>' +
            '<p class="lab-sub">기관이 호가창에 티 내지 않고 0.5센트 싸게 사고, 정찰 주문을 막는 원리를 체험합니다.</p>' +
            '<label><b><span>상대 매도 대기 수량</span><output id="mid-av">' + sh(avail) + '</output></b>' +
              '<input type="range" id="mid-a" min="100" max="1200" step="100" value="' + avail + '">' +
              '<span class="ctrl-help">다크풀 안에 숨어 있는 매도 주문의 크기입니다.</span>' +
            '</label>' +
            '<label><b><span>최소 체결 수량 (MinQty)</span><output id="mid-mv">' + sh(minQty) + '</output></b>' +
              '<input type="range" id="mid-m" min="100" max="1000" step="100" value="' + minQty + '">' +
              '<span class="ctrl-help">이 수량보다 작은 상대방 주문과는 거래하지 않습니다.</span>' +
            '</label>' +
            '<section><b>내 매수 한도 가격</b><div class="options">' +
              '<button type="button" aria-pressed="' + (buyLimit === 0) + '" data-mid-l="0">$50.00 이하만</button>' +
              '<button type="button" aria-pressed="' + (buyLimit === 1) + '" data-mid-l="1">$50.01 이하만</button>' +
            '</div></section>' +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="mid-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="mid-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-mid-l]').forEach(function (b) { b.addEventListener('click', function () { buyLimit = parseInt(b.getAttribute('data-mid-l'), 10); draw(); }); });
      el.querySelector('#mid-reset').addEventListener('click', function () { avail = 600; minQty = 500; buyLimit = 1; draw(); });
      el.querySelector('#mid-a').addEventListener('input', function (e) {
        avail = parseInt(e.target.value, 10);
        el.querySelector('#mid-av').textContent = sh(avail);
        el.querySelector('#mid-res').innerHTML = calcResult();
      });
      el.querySelector('#mid-m').addEventListener('input', function (e) {
        minQty = parseInt(e.target.value, 10);
        el.querySelector('#mid-mv').textContent = sh(minQty);
        el.querySelector('#mid-res').innerHTML = calcResult();
      });
    }
    draw();
  }

  /* ========================================================================
     LAB 06: 다중 시장 동시 주문 — SOR · ISO 분할 체결 (ISO Sweep & Maker Score)
     ======================================================================== */
  function renderSorIsoLab(el) {
    var tab = 'sweep'; // 'sweep' | 'display' | 'maker'
    var qty = 3000;
    var pxCap = 1;     // 0: $100.01, 1: $100.02
    var mode = 1;      // 0: 한 시장만(일반 주문), 1: ISO 분할 동시 주문

    function calcSweep() {
      var book = [
        { v: 'Nasdaq', p: 100.01, size: 500 },
        { v: 'NYSE', p: 100.01, size: 300 },
        { v: 'Cboe BZX', p: 100.01, size: 200 },
        { v: 'Nasdaq', p: 100.02, size: 1000 },
        { v: 'NYSE', p: 100.02, size: 2000 }
      ];
      var rem = qty, filled = 0, value = 0;
      var detail = { Nasdaq: { p1: 0, p2: 0, max: 1500 }, NYSE: { p1: 0, p2: 0, max: 2300 }, 'Cboe BZX': { p1: 0, p2: 0, max: 200 } };

      book.forEach(function (b, idx) {
        var allowed = mode === 1 ? (pxCap === 1 || b.p === 100.01) : (idx === 0);
        var take = allowed ? Math.min(rem, b.size) : 0;
        if (b.p === 100.01) detail[b.v].p1 += take;
        else detail[b.v].p2 += take;
        rem -= take;
        filled += take;
        value += take * b.p;
      });

      var avg = filled > 0 ? value / filled : null;
      var msg = '';
      if (mode === 0) {
        msg = '일반 주문으로 **한 시장(Nasdaq)에만** 보내면, 다른 거래소(NYSE·Cboe)에 더 싼 `$100.01` 매도가 남아 있기 때문에 규정(Rule 611)상 Nasdaq의 `$100.02` 물량을 건드리지 못하고 **500주만 체결 후 잔량(' + sh(rem) + ')이 막히거나 취소**됩니다.';
      } else if (pxCap === 0) {
        msg = '매수 한도를 `$100.01`로 제한했으므로 3개 시장의 `$100.01` 물량(500+300+200 = 1,000주)까지만 체결되었습니다.';
      } else if (rem === 0) {
        msg = '세 거래소에 **ISO 분할 주문을 동시에** 발사해 `$100.01`(1,000주)과 `$100.02` 물량을 한 번에 쓸어 담아 요청한 **' + sh(qty) + '를 전량 체결**(총 ' + money(value, 0) + ')했습니다!';
      } else {
        msg = '세 거래소에 깔린 총 매도 물량(4,000주)을 전부 사들였고, 초과 요청분 ' + sh(rem) + '가 남았습니다.';
      }

      return guideBox(
        '여러 거래소에 물량이 흩어져 있을 때, 다른 거래소의 더 싼 가격을 건너뛰고 비싸게 사는 것은 금지(Trade-through 금지)입니다. 그래서 증권사 라우터(SOR)가 **세 거래소에 동시에 쪼개 보내는 특수 주문(ISO)**을 씁니다.',
        '"전송 방식"을 **"한 시장만"**과 **"ISO 동시 분할"**로 번갈아 눌러 보세요. 왜 한 시장에만 보내면 500주에서 멈추는지 한눈에 보입니다.'
      ) +
        '<div class="split"><h3>거래소별 체결 수량</h3><small>총 대기 물량 4,000주 ($100.01~02)</small></div>' +
        barRows(['Nasdaq', 'NYSE', 'Cboe BZX'].map(function (v) {
          var d = detail[v];
          return [v, d.max, d.p1 + d.p2, '', sh(d.p1 + d.p2)];
        }), 2300) +
        '<div class="tablebox"><table><thead><tr><th>거래소</th><th>$100.01 체결</th><th>$100.02 체결</th><th>합계</th></tr></thead><tbody>' +
          ['Nasdaq', 'NYSE', 'Cboe BZX'].map(function (v) {
            var d = detail[v];
            return '<tr class="' + ((d.p1 + d.p2) > 0 ? 'win' : '') + '"><td>' + v + '</td><td>' + sh(d.p1) + '</td><td>' + sh(d.p2) + '</td><td>' + sh(d.p1 + d.p2) + '</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="stats">' +
          '<div><small>총 체결 수량</small><strong>' + sh(filled) + '</strong></div>' +
          '<div><small>미체결·취소 잔량</small><strong>' + sh(rem) + '</strong></div>' +
          '<div><small>평균 체결가</small><strong>' + money(avg, 4) + '</strong></div>' +
        '</div>' +
        '<div class="note">' + boldify(msg) + '</div>' +
        termStrip([
          ['SOR (스마트 라우터)', '여러 거래소 시세와 수수료를 보고 주문을 자동 분배하는 프로그램'],
          ['ISO (동시 격파 주문)', '"타 거래소 더 싼 호가도 내가 동시에 사들이고 있다"고 선언하는 특수 주문'],
          ['Trade-through 금지', '다른 거래소에 더 싼 매도가 있는데 무시하고 비싸게 사는 것을 막는 규정']
        ]);
    }

    function calcDisplayIso() {
      return guideBox(
        '타 거래소의 `$100.01` 매도를 막 사들이는 순간, 내 지정가 매수 주문을 **남들보다 0.001초라도 빨리 `$100.01` 맨 앞줄에 세우고 싶을 때** 쓰는 고급 주문이 **Display ISO**입니다.',
        '아래 2단계 시퀀스를 따라가며 왜 일반 주문은 1센트 뒤로 밀리고(LAB 03), Display ISO는 곧바로 1등 자리에 서는지 비교해 보세요.'
      ) +
        '<div class="split"><h3>Display ISO — 1등 대기열 즉시 선점</h3><small>규정 면책 + 최우선 게시</small></div>' +
        '<div class="stage hit"><b>1단계 · 동시 발사 (NYSE 소진 + Nasdaq 게시)</b>' + boldify('NYSE의 `$100.01` 매도 300주를 지우는 ISO 주문과 동시에, Nasdaq에 `$100.01` 매수 **Display ISO** 주문을 보냅니다.') + '</div>' +
        '<div class="stage hit"><b>2단계 · 1센트 밀림 없이 곧바로 1등 대기열 등록</b>' + boldify('일반 주문이라면 SIP에 NYSE 매도가 사라졌다고 뜰 때까지 `$100.00`으로 밀렸겠지만(Sliding), Display ISO는 "내가 NYSE 물량을 방금 치웠다"고 선언해 곧바로 `$100.01` 1등으로 올라갑니다.') + '</div>' +
        '<div class="notice"><strong>주의 (책임 전가):</strong> 만약 실제로 NYSE 물량을 소진하지 않고 Display ISO만 보냈다면, 미국 통합감시시스템(CAT)의 마이크로초 기록에 적발되어 거액의 과징금을 받습니다.</div>';
    }

    function calcMakerScore() {
      var rows = [
        { v: 'Nasdaq BX (Inverted)', q: '100주 (매우 짧음)', fee: '수수료 −$0.0015 부담', prob: '88% (매우 높음)', score: 86, win: true },
        { v: 'IEX (Flat-Fee)', q: '400주 (중간)', fee: '수수료 −$0.0009 부담', prob: '64% (중간)', score: 72, win: false },
        { v: 'Nasdaq XNAS (Maker-Taker)', q: '4,200주 (매우 김)', fee: '리베이트 +$0.0025 환급', prob: '22% (낮음)', score: 54, win: false }
      ];
      return guideBox(
        '지정가 주문(Maker)을 걸어둘 때 미국 거래소마다 **수수료와 리베이트가 정반대**입니다. 리베이트를 주는 곳(Nasdaq)은 줄이 길어 체결이 느리고, 반대로 돈을 받는 곳(BX)은 줄이 짧아 체결이 빠릅니다.',
        '거래소별 대기열 길이와 리베이트 트레이드오프를 아래 표에서 비교해 보세요.'
      ) +
        '<div class="split"><h3>지정가(Maker) 주문은 어느 거래소에 걸까?</h3><small>체결 확률 − 역선택 위험 − 수수료</small></div>' +
        '<div class="tablebox"><table><thead><tr><th>거래소 (수수료 유형)</th><th>내 앞 대기열</th><th>수수료/리베이트</th><th>체결 확률</th><th>종합 점수</th></tr></thead><tbody>' +
          rows.map(function (r) {
            return '<tr class="' + (r.win ? 'win' : '') + '"><td>' + r.v + '</td><td>' + r.q + '</td><td>' + r.fee + '</td><td>' + r.prob + '</td><td>' + r.score + '점</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="note"><strong>쉽게 이해하기:</strong> 빨리 체결하는 게 급하면 수수료를 조금 내더라도 줄이 짧은 <strong>Inverted 거래소(BX)</strong>가 유리하고, 급하지 않고 리베이트를 챙기고 싶으면 <strong>Maker-Taker 거래소(XNAS)</strong>에 걸어둡니다.</div>';
    }

    function draw() {
      var leftCtrls = '';
      if (tab === 'sweep') {
        leftCtrls =
          '<label><b><span>매수 수량</span><output id="sor-qv">' + sh(qty) + '</output></b>' +
            '<input type="range" id="sor-q" min="100" max="4500" step="100" value="' + qty + '">' +
            '<span class="ctrl-help">3개 거래소의 매도 물량 합계는 4,000주입니다.</span>' +
          '</label>' +
          '<section><b>매수 한도 가격</b><div class="options">' +
            '<button type="button" aria-pressed="' + (pxCap === 0) + '" data-sor-p="0">$100.01까지</button>' +
            '<button type="button" aria-pressed="' + (pxCap === 1) + '" data-sor-p="1">$100.02까지</button>' +
          '</div></section>' +
          '<section><b>전송 방식</b><div class="options">' +
            '<button type="button" aria-pressed="' + (mode === 0) + '" data-sor-m="0">한 시장만 (일반)</button>' +
            '<button type="button" aria-pressed="' + (mode === 1) + '" data-sor-m="1">ISO 동시 분할</button>' +
          '</div></section>';
      } else {
        leftCtrls = '<div class="hint">위 탭을 바꿔 <strong>ISO 동시 분할</strong>, <strong>1등 대기열 선점(Display ISO)</strong>, <strong>지정가 거래소 선택</strong>을 비교해 보세요.</div>';
      }

      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 06 · 다중 시장 동시 주문 (SOR · ISO)</div>' +
            '<h2>세 거래소 동시 주문과 라우팅</h2>' +
            '<p class="lab-sub">여러 거래소에 흩어진 물량을 한 번에 사들이는 ISO와 지정가 거래소 선택 원리를 체험합니다.</p>' +
            '<section><b>실습 주제</b><div class="options" style="flex-direction:column;gap:6px">' +
              '<button type="button" aria-pressed="' + (tab === 'sweep') + '" data-sor-t="sweep">① 세 거래소 동시 주문 (ISO Sweep)</button>' +
              '<button type="button" aria-pressed="' + (tab === 'display') + '" data-sor-t="display">② 1등 대기열 선점 (Display ISO)</button>' +
              '<button type="button" aria-pressed="' + (tab === 'maker') + '" data-sor-t="maker">③ 지정가 거래소 고르기 (Maker Score)</button>' +
            '</div></section>' +
            leftCtrls +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="sor-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="sor-res">' + (tab === 'sweep' ? calcSweep() : tab === 'display' ? calcDisplayIso() : calcMakerScore()) + '</div>' +
        '</div>';

      el.querySelectorAll('[data-sor-t]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-sor-t'); draw(); }); });
      el.querySelectorAll('[data-sor-p]').forEach(function (b) { b.addEventListener('click', function () { pxCap = parseInt(b.getAttribute('data-sor-p'), 10); draw(); }); });
      el.querySelectorAll('[data-sor-m]').forEach(function (b) { b.addEventListener('click', function () { mode = parseInt(b.getAttribute('data-sor-m'), 10); draw(); }); });
      el.querySelector('#sor-reset').addEventListener('click', function () { tab = 'sweep'; qty = 3000; pxCap = 1; mode = 1; draw(); });
      var sl = el.querySelector('#sor-q');
      if (sl) {
        sl.addEventListener('input', function () {
          qty = parseInt(sl.value, 10);
          el.querySelector('#sor-qv').textContent = sh(qty);
          el.querySelector('#sor-res').innerHTML = calcSweep();
        });
      }
    }
    draw();
  }

  /* ========================================================================
     LAB 07: 초단타 속도 경쟁과 방어 — SIP 지연 vs 감속 코일 (Latency & Speed Bump)
     ======================================================================== */
  function renderLatencyLab(el) {
    var mode = 'attack'; // 'attack' | 'iex' | 'ic'

    function calcResult() {
      var data = {
        attack: {
          title: '일반 거래소 — 0.0004초 속도차로 "옛날 가격" 낚아채기',
          badge: '방어 없음 (공격 성공)',
          alert: 'notice',
          summary: '초단타(HFT)는 비싼 직통선(Direct Feed)으로 주가가 오른 사실을 **0.00001초** 만에 알지만, 무료 공식 시세(SIP)를 쓰는 기관은 **0.0005초** 뒤에 알게 됩니다. 그 찰나에 초단타가 기관의 옛날 싼 매도 호가를 먼저 낚아채 갑니다.',
          bars: [
            ['초단타 직통선 (Direct)', 500, 15, '가장 빠름', '15 μs (도달)'],
            ['공식 시세망 (SIP)', 500, 480, '약간 느림', '480 μs (지연)'],
            ['기관의 취소 주문', 500, 500, '이미 체결 후 도착', '500 μs (실패)']
          ],
          steps: [
            [true, '0.000015초 · 초단타가 주가 상승 신호 포착', '타 거래소 직통 피드에서 매수 폭증을 확인하고, 아직 가격이 안 바뀐 기관의 싼 매도 호가를 향해 즉시 매수 주문을 발사합니다.'],
            [true, '0.000480초 · 기관이 공식 시세(SIP)를 보고 뒤늦게 취소 발송', '기관이 가격 변동을 확인하고 "방금 낸 매도 호가 취소할게요!"를 보냈지만, 이미 0.0004초 전에 초단타가 낚아채 간 뒤입니다.']
          ]
        },
        iex: {
          title: 'IEX 거래소 — 38마일 광섬유 코일(감속 구간)로 방어',
          badge: '350μs 물리 감속 + 호가 붕괴 예측(CQI)',
          alert: 'note',
          summary: 'IEX는 모든 외부 주문이 **38마일(약 61km)로 감아 둔 광케이블 코일**을 통과하도록 해 정확히 **350μs(0.00035초)** 늦춥니다. 공격 주문이 코일을 통과하는 동안 거래소 내부에서 기관의 숨은 가격을 안전하게 피신시킵니다.',
          bars: [
            ['초단타 공격 (코일 통과)', 500, 365, '350μs 강제 감속', '365 μs'],
            ['IEX 내부 위험 감지(CQI)', 500, 60, '코일 안 거침', '60 μs (선제 대피)'],
            ['기관 호가 자동 보호', 500, 90, '체결 전 가격 이동', '90 μs (방어 성공)']
          ],
          steps: [
            [true, '초단타 주문이 38마일 코일 안에서 350μs 동안 묶임', '아무리 빠른 초단타도 빛의 속도 한계 때문에 61km 케이블을 통과하는 350μs를 건너뛸 수 없습니다.'],
            [true, '그 사이 IEX 엔진이 호가 붕괴(CQI) 감지 → 기관 호가 안전 대피', '공격이 도착했을 때는 이미 기관 주문 가격이 새 시세로 피신한 뒤여서, 시간차 공격이 원천 차단됩니다.']
          ]
        },
        ic: {
          title: 'IntelligentCross — AI 랜덤 짧은 대기(배치 매칭)로 방어',
          badge: '취소는 즉시 · 체결은 랜덤 묶음',
          alert: 'note',
          summary: '매칭을 실시간으로 바로 하지 않고 **아주 짧은 랜덤 간격(수백 μs)**으로 모아서 한꺼번에 처리하되, **취소 주문만큼은 기다리지 않고 즉시 실행**해 줍니다. 그래서 조금 늦게 도착한 기관의 취소도 체결 전에 무사히 처리됩니다.',
          bars: [
            ['초단타 공격 주문', 500, 380, '랜덤 매칭 시점까지 대기', '대기 중'],
            ['기관의 취소 주문', 500, 120, '대기 없이 즉시 취소!', '120 μs (우선 처리)'],
            ['실제 체결 시점', 500, 420, '취소 완료 후 매칭', '공격 불발']
          ],
          steps: [
            [true, '공격 주문이 도착해도 바로 체결하지 않고 대기열에 잠깐 보관', '매칭 시점이 매번 랜덤하게 바뀌므로 초단타가 정확한 타이밍을 맞출 수 없습니다.'],
            [true, '취소 주문은 즉시 통과 → 기관 호가가 먼저 빠져나감', '시장조성자와 기관이 안심하고 큰 물량을 걸 수 있어 ATS 상위권 점유율을 확보했습니다.']
          ]
        }
      }[mode];

      return guideBox(
        '1초의 100만분의 1(1 마이크로초, `μs`)을 다투는 미국 시장에서는 **공식 시세(SIP)보다 빠른 유료 직통선(Direct Feed)**을 쓰는 초단타(HFT)가 느린 주문을 노립니다. 이를 막기 위해 IEX 같은 거래소가 독특한 감속 장치를 만들었습니다.',
        '왼쪽의 3가지 모드(방어 없음 / IEX 38마일 코일 / AI 랜덤 배치)를 차례로 눌러 막대 길이가 어떻게 역전되는지 비교해 보세요.'
      ) +
        '<div class="split"><h3>' + esc(data.title) + '</h3><small>' + esc(data.badge) + '</small></div>' +
        barRows(data.bars, 500) +
        data.steps.map(function (st) {
          return '<div class="stage hit"><b>' + esc(st[1]) + '</b>' + boldify(st[2]) + '</div>';
        }).join('') +
        '<div class="' + data.alert + '">' + boldify(data.summary) + '</div>' +
        termStrip([
          ['Direct Feed', '거래소가 유료로 판매하는 초고속 직통 시세 (SIP보다 수백 μs 빠름)'],
          ['Speed Bump', '모든 외부 주문에 인위적인 시간 지연(350μs)을 주는 IEX의 방어 장치'],
          ['CQI', '주가가 곧 무너질(급변할) 신호를 거래소가 실시간 예측하는 지표']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 07 · 속도 경쟁과 방어 (HFT)</div>' +
            '<h2>SIP 지연 vs 감속 코일 방어</h2>' +
            '<p class="lab-sub">초단타의 "시간차 공격"이 일어나는 이유와 거래소들이 이를 막는 2가지 아이디어를 비교합니다.</p>' +
            '<section><b>시나리오 선택</b><div class="options" style="flex-direction:column;gap:6px">' +
              '<button type="button" aria-pressed="' + (mode === 'attack') + '" data-lt-m="attack">① 일반 거래소 (속도차 공격 발생)</button>' +
              '<button type="button" aria-pressed="' + (mode === 'iex') + '" data-lt-m="iex">② IEX 38마일 코일 (350μs 물리 감속)</button>' +
              '<button type="button" aria-pressed="' + (mode === 'ic') + '" data-lt-m="ic">③ IntelligentCross (취소 즉시·랜덤 배치)</button>' +
            '</div></section>' +
            '<div class="hint">1,000 μs(마이크로초) = 0.001초입니다. 눈 한 번 깜빡이는 시간(약 0.1초)의 100분의 1보다 짧은 세계입니다.</div>' +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="lt-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="lt-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-lt-m]').forEach(function (b) { b.addEventListener('click', function () { mode = b.getAttribute('data-lt-m'); draw(); }); });
      el.querySelector('#lt-reset').addEventListener('click', function () { mode = 'attack'; draw(); });
    }
    draw();
  }

  /* ========================================================================
     LAB 08: 주가 급변동 제동 — LULD 15초 타이머와 5분 정지 (LULD Pause)
     ======================================================================== */
  function renderLuldLab(el) {
    var sec = 15;       // 0..15초
    var reopenPx = 105; // $101..$109
    var lateMode = false; // true: 15:57 마감 직전 발동

    function calcResult() {
      var hit = sec === 15;
      var inCollar = reopenPx >= 99 && reopenPx <= 107;

      if (lateMode) {
        return guideBox(
          '미국 주식에는 한국 같은 "하루 ±30% 상·하한가"가 없습니다. 대신 최근 5분 평균 주가에서 ±5%(등) 범위를 벗어나 **15초 동안 버티면 5분간 전 시장 거래를 정지(LULD Pause)**시킵니다.',
          '지금은 15:57(장 마감 3분 전) 발동 예시입니다. 왼쪽에서 "정규장 중간(10:00)"으로 바꿔 15초 타이머와 재개 예상가 슬라이더도 직접 움직여 보세요.'
        ) +
          '<div class="split"><h3>15:57 발동 → 16:00 종가 경매로 직행 (2026.12.23 개정)</h3><small>16:02까지 연장하지 않음!</small></div>' +
          '<div class="hint">기준가 <strong>$100</strong> · 상한 밴드 <strong>$105</strong> · 발동 시각 <strong>15:57:00 ET</strong></div>' +
          barRows([['제한 상태 지속', 15, 15, '15초 도달', '15 / 15초']], 15) +
          '<div class="stage hit"><b>15:57:00 · LULD 5분 거래정지 발동 (원래 만료는 16:02)</b>' + boldify('마감 10분 전(`15:50~16:00`) 구간에서 정지가 걸렸습니다.') + '</div>' +
          '<div class="stage hit"><b>16:00:00 · 장중 재개 생략 → 종가 경매로 바로 공식 종가 확정</b>' + boldify('원래 5분 만료(16:02)까지 기다려 주지 않습니다! Nasdaq은 **LULD Closing Cross(16:00 정각)**, NYSE도 **Reopening 생략 후 16:00 Closing**으로 처리합니다.') + '</div>' +
          '<div class="notice"><strong>핵심 정정:</strong> 과거 잘못 알려진 "15:57 발동 시 16:02까지 연장"은 오류입니다. 더 자세한 거래소별 비교는 <strong>LAB 12 (장 마감 직전 거래정지와 종가)</strong>에서 직접 테스트할 수 있습니다.</div>' +
          termStrip([
            ['LULD 밴드', '직전 5분 평균 체결가 기준으로 실시간 움직이는 허용 가격 범위'],
            ['15초 완충 (Limit State)', '밴드 끝에 닿자마자 멈추지 않고 15초 안에 되돌아오면 거래 유지'],
            ['15:50~16:00 예외', '장 마감 10분 전 정지는 장중 재개 없이 16:00 종가 경매로 직행']
          ]);
      }

      var stages = [
        [true, '10:00:00 · 매수 호가가 상한선($105)에 도달', '최근 5분 평균 주가($100)보다 5% 높은 $105에 부딪혀 **제한 상태(Limit State)** 카운트다운이 시작됩니다.'],
        [
          hit,
          hit ? '10:00:15 · 15초 초과 → 전 시장 5분 매매정지(Pause)!' : '10:00:' + String(sec).padStart(2, '0') + ' · 15초 안에 안쪽으로 복귀 (정지 없음)',
          hit ? '미국 모든 거래소와 ATS에서 체결이 즉시 멈추고, 주상장 거래소만 재개 경매 호가를 받습니다.' : '15초가 다 지나기 전에 매도 물량이 들어와 가격이 안정되었으므로 거래가 끊기지 않고 계속됩니다.'
        ],
        [
          hit,
          '10:05:15 · 5분 뒤 재개 경매 검토 (허용 울타리 $99 ~ $107)',
          !hit ? '거래가 멈추지 않았으므로 재개 경매가 필요 없습니다.' : (inCollar
            ? '재개 예상가 **' + money(reopenPx, 0) + '**가 허용 범위($99~$107) 안쪽이므로 단일가 체결 후 정상 거래를 재개하고 새 LULD 밴드를 다시 계산합니다.'
            : '재개 예상가 **' + money(reopenPx, 0) + '**가 허용 범위($99~$107)를 벗어났습니다! 급등락을 막기 위해 거래 정지를 **5분 더 연장**하고 울타리를 넓혀 다시 수렴을 시도합니다.')
        ]
      ];

      return guideBox(
        '미국에는 한국 같은 "하루 ±30% 상·하한가" 대신, 주가가 최근 5분 평균 대비 일정 폭(예: ±5%)을 벗어나 **15초간 버티면 5분간 거래를 멈추는 LULD 장치**가 작동합니다.',
        '"지속 시간"을 10초와 15초로 바꿔 보고, 15초 정지 상태에서 "재개 예상가"를 $108 이상으로 올려 5분 추가 연장이 걸리는 순간을 확인해 보세요.'
      ) +
        '<div class="split"><h3>정규장 중 LULD 작동 흐름 (10:00 ET 기준)</h3><small>한국 VI(2분 단일가)에 대응</small></div>' +
        '<div class="hint">하한 <strong>$95</strong> · 직전 5분 기준가 <strong>$100</strong> · 상한 <strong>$105</strong> (실습 재개 허용범위 $99~$107)</div>' +
        barRows([['15초 카운트다운', 15, sec, hit ? '정지 발동!' : '완충 중', sec + ' / 15초']], 15) +
        stages.map(function (st) {
          return '<div class="stage ' + (st[0] ? 'hit' : '') + '"><b>' + esc(st[1]) + '</b>' + boldify(st[2]) + '</div>';
        }).join('') +
        '<div class="' + (hit && !inCollar ? 'notice' : 'note') + '">' +
          (!hit
            ? '15초를 채우지 않고 <strong>' + sec + '초 만에 복귀</strong>해 거래정지 없이 연속매매가 유지됩니다.'
            : (inCollar
              ? '5분 냉각 후 재개 예상가 <strong>' + money(reopenPx, 0) + '</strong>가 안전 울타리($99~$107) 안쪽이므로 거래가 정상 재개됩니다.'
              : '재개 예상가 <strong>' + money(reopenPx, 0) + '</strong>가 안전 울타리($99~$107)를 벗어나 <strong>5분 추가 연장</strong>됩니다!')) +
        '</div>' +
        termStrip([
          ['LULD 밴드', '직전 5분 평균가 ±5~10%로 실시간 이동하는 가격 안전선'],
          ['5분 Trading Pause', '15초 연속 밴드 끝에 머물면 전 시장 체결을 5분 멈추는 냉각 조치'],
          ['Auction Collar', '재개 경매 가격이 너무 튀지 않도록 막는 안전 울타리 (이탈 시 5분 연장)']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 08 · 주가 급변동 제동 (LULD)</div>' +
            '<h2>LULD 15초 타이머와 5분 정지</h2>' +
            '<p class="lab-sub">상·하한가가 없는 미국 시장이 급등락을 15초 완충과 5분 정지로 식히는 과정을 조작해 봅니다.</p>' +
            '<section><b>발동 시각대</b><div class="options">' +
              '<button type="button" aria-pressed="' + (!lateMode) + '" data-lu-m="mid">정규장 중간 (10:00)</button>' +
              '<button type="button" aria-pressed="' + lateMode + '" data-lu-m="late">마감 직전 (15:57)</button>' +
            '</div></section>' +
            (!lateMode
              ? '<label><b><span>상한선($105) 지속 시간</span><output id="lu-sv">' + sec + '초</output></b>' +
                  '<input type="range" id="lu-s" min="0" max="15" step="1" value="' + sec + '">' +
                  '<span class="ctrl-help">15초가 채워지면 5분 거래정지가 발동합니다.</span>' +
                '</label>' +
                '<label><b><span>5분 뒤 재개 예상 가격</span><output id="lu-pv">' + money(reopenPx, 0) + '</output></b>' +
                  '<input type="range" id="lu-p" min="101" max="109" step="1" value="' + reopenPx + '">' +
                  '<span class="ctrl-help">$107을 넘으면 안전 울타리(Collar)를 벗어나 5분 연장됩니다.</span>' +
                '</label>'
              : '<div class="hint">15:50~16:00 사이 정지 시에는 5분 만료(16:02)까지 연장하지 않고 16:00 종가 경매로 직행합니다.</div>') +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="lu-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="lu-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-lu-m]').forEach(function (b) { b.addEventListener('click', function () { lateMode = b.getAttribute('data-lu-m') === 'late'; draw(); }); });
      el.querySelector('#lu-reset').addEventListener('click', function () { sec = 15; reopenPx = 105; lateMode = false; draw(); });
      var ss = el.querySelector('#lu-s');
      if (ss) {
        ss.addEventListener('input', function () {
          sec = parseInt(ss.value, 10);
          el.querySelector('#lu-sv').textContent = sec + '초';
          el.querySelector('#lu-res').innerHTML = calcResult();
        });
      }
      var sp = el.querySelector('#lu-p');
      if (sp) {
        sp.addEventListener('input', function () {
          reopenPx = parseInt(sp.value, 10);
          el.querySelector('#lu-pv').textContent = money(reopenPx, 0);
          el.querySelector('#lu-res').innerHTML = calcResult();
        });
      }
    }
    draw();
  }

  /* ========================================================================
     LAB 09: 단일가 경매 원리 — 균형가(EP) 결정 & 불균형 상쇄 (Nasdaq Cross)
     ======================================================================== */
  function renderNasdaqCrossLab(el) {
    var tab = 'ep';      // 'ep' | 'cutoff'
    var mktSide = 0;     // 0: 매수 시장가, 1: 매도 시장가
    var mktQty = 300;
    var offsetQty = 100; // 상쇄 주문(IO) 수량
    var refIdx = 1;      // 0: $99.99, 1: $100.00, 2: $100.01
    var step = 3;        // 1: 누적표만, 2: 균형가 결정, 3: IO 상쇄까지

    function calcEp() {
      var baseBuy = [400, 400, 300];   // at $99.99, $100.00, $100.01 (buy higher is willing to buy at lower too)
      var baseSell = [300, 400, 400];  // at $99.99, $100.00, $100.01 (sell lower is willing to sell at higher too)
      var rows = [0, 1, 2].map(function (i) {
        var b = baseBuy.slice(i).reduce(function (a, c) { return a + c; }, 0) + (mktSide === 0 ? mktQty : 0);
        var a = baseSell.slice(0, i + 1).reduce(function (acc, c) { return acc + c; }, 0) + (mktSide === 1 ? mktQty : 0);
        return { p: 9999 + i, b: b, a: a, f: Math.min(a, b), imb: b - a };
      });
      var maxVol = Math.max.apply(null, rows.map(function (r) { return Math.max(r.b, r.a); })) || 1;

      // 4-step EP rule
      var maxFill = Math.max.apply(null, rows.map(function (r) { return r.f; }));
      var best = rows.filter(function (r) { return r.f === maxFill; });
      var why = '1순위 기준: **체결 가능 수량(' + sh(maxFill) + ')이 가장 많은 가격**이 선택되었습니다.';
      if (best.length > 1) {
        var minImb = Math.min.apply(null, best.map(function (r) { return Math.abs(r.imb); }));
        best = best.filter(function (r) { return Math.abs(r.imb) === minImb; });
        why = '2순위 기준: 최대 체결량이 같아 **남는 불균형 수량이 가장 작은 가격**을 골랐습니다.';
      }
      if (best.length > 1) {
        var allBuy = best.every(function (r) { return r.imb > 0; });
        var allSell = best.every(function (r) { return r.imb < 0; });
        if (allBuy || allSell) {
          best = [best[allBuy ? best.length - 1 : 0]];
          why = '3순위 기준: 체결량과 불균형 크기가 모두 같아, **' + (allBuy ? '매수 초과이므로 더 높은 가격' : '매도 초과이므로 더 낮은 가격') + '**을 골랐습니다.';
        } else {
          var refP = 9999 + refIdx;
          best.sort(function (x, y) { return Math.abs(x.p - refP) - Math.abs(y.p - refP) || y.p - x.p; });
          why = '4순위 기준: 체결량·불균형 크기가 같고 방향이 반대여서 **기준가(' + money(refP / 100) + ')에 가장 가까운 가격**을 골랐습니다.';
        }
      }
      var w = best[0];
      var added = Math.min(offsetQty, Math.abs(w.imb));
      var winIdx = step >= 2 ? rows.indexOf(w) : -1;

      var explain = step === 1
        ? '1단계: 각 가격에서 살 사람(매수 누적)과 팔 사람(매도 누적) 중 **적은 쪽 수량**이 그 가격의 최대 체결 수량입니다.'
        : (step === 2
          ? why + ' (상쇄 전용 주문 IO는 이 가격 결정에 참여하지 않습니다.)'
          : why + ' ' + (w.imb !== 0
            ? '이후 ' + (w.imb > 0 ? '매수' : '매도') + ' 초과분 ' + sh(Math.abs(w.imb)) + ' 중 반대 방향 상쇄 주문(IO) **' + sh(added) + '**를 추가로 체결해 불균형을 줄였습니다.'
            : '매수·매도 수량이 딱 맞아 추가 상쇄가 필요 없습니다.'));

      var barCell = function (q, color) {
        return fmtNum(q) + '<div class="micro"><i style="width:' + ((q / maxVol) * 100).toFixed(1) + '%;background:' + color + '"></i></div>';
      };

      return guideBox(
        '시가·종가를 정하는 **단일가 경매(Cross)**는 주문을 한꺼번에 모은 뒤 **① 가장 많이 체결되는 가격 → ② 남는 물량(불균형)이 적은 가격 → ③ 기준가에 가까운 가격** 순으로 딱 하나의 가격을 뽑습니다.',
        '추가 시장가 매수를 **400주**로 맞춘 뒤 "동률 기준가"를 바꿔 보세요. 동률이 생길 때 기준가가 어떻게 최종 단일가를 결정하는지 바로 보입니다.'
      ) +
        '<div class="split"><h3>가격별 누적 수량과 균형가(EP) 결정</h3><small>지정가 원장: 매수 400/400/300 · 매도 300/400/400주</small></div>' +
        '<div class="tablebox num-table"><table><thead><tr><th>후보 가격</th><th>매수 누적</th><th>매도 누적</th><th>체결 수량</th><th>불균형 (매수−매도)</th></tr></thead><tbody>' +
          rows.map(function (r, idx) {
            return '<tr class="' + (idx === winIdx ? 'win' : '') + '"><td>' + money(r.p / 100) + (idx === winIdx ? ' ★' : '') + '</td><td>' + barCell(r.b, 'var(--blue)') + '</td><td>' + barCell(r.a, '#d1434b') + '</td><td>' + fmtNum(r.f) + '주</td><td>' + (r.imb > 0 ? '+' : '') + fmtNum(r.imb) + '주</td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="stats">' +
          '<div><small>최종 단일가 (EP)</small><strong>' + (step >= 2 ? money(w.p / 100) : '계산 전') + '</strong></div>' +
          '<div><small>총 체결 수량</small><strong>' + (step === 1 ? '—' : sh(w.f + (step === 3 ? added : 0))) + '</strong></div>' +
          '<div><small>남은 불균형</small><strong>' + (step === 1 ? '—' : sh(Math.abs(w.imb) - (step === 3 ? added : 0))) + '</strong></div>' +
        '</div>' +
        '<div class="note">' + boldify(explain) + '</div>' +
        termStrip([
          ['균형가 (EP)', '경매에서 가장 많은 주식이 체결되는 단일 가격'],
          ['불균형 (Imbalance)', '그 가격에서 사려는 수량과 팔려는 수량의 차이'],
          ['상쇄 주문 (IO/CO)', '가격 결정에는 끼지 않고, 정해진 가격의 남는 물량만 받아주는 보조 주문']
        ]);
    }

    function calcCutoff() {
      return guideBox(
        'Nasdaq은 장 시작(09:30)과 장 마감(16:00) 직전에 주문을 갑자기 취소해 가격을 흔드는 **허수 주문(Spoofing)**을 막기 위해, 시간대별로 취소와 신규 입력을 단계적으로 잠급니다.',
        '특히 마감 10분 전(15:50)부터 취소 금지, 5분 전(15:55)부터 시장가(MOC) 금지 및 늦은 지정가 가격 제한(LAB 10)이 걸리는 흐름을 확인해 보세요.'
      ) +
        '<div class="split"><h3>Nasdaq 개장·마감 컷오프(잠금) 시간표</h3><small>미국 동부시간(ET)</small></div>' +
        '<div class="tablebox"><table><thead><tr><th>종가 경매 시각</th><th>시장가 (MOC)</th><th>지정가 (LOC)</th><th>상쇄 주문 (CIO)</th><th>핵심 변화</th></tr></thead><tbody>' +
          '<tr><td>04:00 ~ 15:50</td><td>신규·정정·취소</td><td>신규·정정·취소</td><td>신규·정정·취소</td><td>자유 접수 (불균형 비공개)</td></tr>' +
          '<tr class="win"><td>15:50 ~ 15:55</td><td>신규만 (취소 금지)</td><td>신규만 (취소 금지)</td><td>신규만 (취소 금지)</td><td><strong>불균형(NOII) 1초마다 공개 + 취소 잠금</strong></td></tr>' +
          '<tr><td>15:55 ~ 15:58</td><td>전면 금지</td><td>신규만 (가격 자동 조정)</td><td>신규만 (취소 금지)</td><td><strong>MOC 마감 + Late LOC 가격 제한</strong></td></tr>' +
          '<tr><td>15:58 ~ 16:00</td><td>전면 금지</td><td>전면 금지</td><td>불균형 반대만 신규</td><td>최종 락다운 (상쇄 주문만 허용)</td></tr>' +
          '<tr class="win"><td>16:00:00 정각</td><td colspan="3"><strong>Closing Cross 단일가 일괄 체결 (공식 종가 확정)</strong></td><td>정상 시 연장 없음</td></tr>' +
        '</tbody></table></div>';
    }

    function draw() {
      var leftCtrls = '';
      if (tab === 'ep') {
        leftCtrls =
          '<section><b>추가 시장가 주문 방향</b><div class="options">' +
            '<button type="button" aria-pressed="' + (mktSide === 0) + '" data-nc-s="0">매수 추가</button>' +
            '<button type="button" aria-pressed="' + (mktSide === 1) + '" data-nc-s="1">매도 추가</button>' +
          '</div></section>' +
          '<label><b><span>추가 시장가 수량</span><output id="nc-mv">' + sh(mktQty) + '</output></b>' +
            '<input type="range" id="nc-m" min="0" max="1400" step="100" value="' + mktQty + '">' +
          '</label>' +
          '<label><b><span>상쇄 주문(IO) 수량</span><output id="nc-ov">' + sh(offsetQty) + '</output></b>' +
            '<input type="range" id="nc-o" min="0" max="1000" step="100" value="' + offsetQty + '">' +
            '<span class="ctrl-help">가격이 정해진 뒤 남는 불균형만 반대쪽에서 받아줍니다.</span>' +
          '</label>' +
          '<section><b>동률일 때 기준가</b><div class="options">' +
            '<button type="button" aria-pressed="' + (refIdx === 0) + '" data-nc-r="0">$99.99</button>' +
            '<button type="button" aria-pressed="' + (refIdx === 1) + '" data-nc-r="1">$100.00</button>' +
            '<button type="button" aria-pressed="' + (refIdx === 2) + '" data-nc-r="2">$100.01</button>' +
          '</div></section>' +
          '<div class="lab-ctrl-actions">' +
            '<button type="button" class="btn small primary" id="nc-step">' + (step === 3 ? '1단계부터 보기 →' : '다음 단계 (' + (step + 1) + '/3)') + '</button>' +
            '<button type="button" class="btn small" id="nc-reset">초기화</button>' +
          '</div>';
      } else {
        leftCtrls = '<div class="hint">시가 경매(Opening Cross)도 똑같은 구조로 09:25 NOII 공개 → 09:28 1차 잠금 → 09:29:30 최종 잠금 → 09:30 체결 순으로 진행됩니다.</div>';
      }

      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 09 · 단일가 경매 원리 (NASDAQ)</div>' +
            '<h2>균형가(EP)와 불균형 상쇄</h2>' +
            '<p class="lab-sub">시가·종가 단일가가 4단계 규칙으로 결정되고 상쇄 주문(IO)이 불균형을 줄이는 과정을 실험합니다.</p>' +
            '<section><b>실습 모드</b><div class="options">' +
              '<button type="button" aria-pressed="' + (tab === 'ep') + '" data-nc-t="ep">균형가 계산기</button>' +
              '<button type="button" aria-pressed="' + (tab === 'cutoff') + '" data-nc-t="cutoff">마감 시간표</button>' +
            '</div></section>' +
            leftCtrls +
          '</div>' +
          '<div class="result" id="nc-res">' + (tab === 'ep' ? calcEp() : calcCutoff()) + '</div>' +
        '</div>';

      el.querySelectorAll('[data-nc-t]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-nc-t'); draw(); }); });
      el.querySelectorAll('[data-nc-s]').forEach(function (b) { b.addEventListener('click', function () { mktSide = parseInt(b.getAttribute('data-nc-s'), 10); draw(); }); });
      el.querySelectorAll('[data-nc-r]').forEach(function (b) { b.addEventListener('click', function () { refIdx = parseInt(b.getAttribute('data-nc-r'), 10); draw(); }); });
      var stBtn = el.querySelector('#nc-step');
      if (stBtn) stBtn.addEventListener('click', function () { step = step === 3 ? 1 : step + 1; draw(); });
      var rsBtn = el.querySelector('#nc-reset');
      if (rsBtn) rsBtn.addEventListener('click', function () { mktSide = 0; mktQty = 300; offsetQty = 100; refIdx = 1; step = 3; draw(); });

      var sm = el.querySelector('#nc-m');
      if (sm) {
        sm.addEventListener('input', function () {
          mktQty = parseInt(sm.value, 10);
          el.querySelector('#nc-mv').textContent = sh(mktQty);
          el.querySelector('#nc-res').innerHTML = calcEp();
        });
      }
      var so = el.querySelector('#nc-o');
      if (so) {
        so.addEventListener('input', function () {
          offsetQty = parseInt(so.value, 10);
          el.querySelector('#nc-ov').textContent = sh(offsetQty);
          el.querySelector('#nc-res').innerHTML = calcEp();
        });
      }
    }
    draw();
  }

  /* ========================================================================
     LAB 10 (NEW): 마감 직전 늦은 지정가 — Late LOO · LOC 가격 제한
     ======================================================================== */
  function renderLateLimitLab(el) {
    var isClose = 1;   // 0: 개장 LOO (09:29), 1: 종가 LOC (15:56)
    var isSell = 0;    // 0: 매수, 1: 매도
    var ref2 = 10015;  // $99.90..$100.30 (cents)
    var price = 10025; // $99.80..$100.50 (cents)
    var rejectOpt = 0; // 0: 자동 가격 조정(Sliding), 1: 거절(Reject)

    function calcResult() {
      var ref1 = 10010; // $100.10
      var l1 = isClose ? '15:50 1차 기준가' : '전일 공식 종가';
      var l2 = isClose ? '15:55 2차 기준가' : '09:28 기준가';
      var cap = isSell ? Math.min(ref1, ref2) : Math.max(ref1, ref2);
      var excess = isSell ? price < cap : price > cap;
      var accepted = (excess && rejectOpt === 1) ? null : (excess ? cap : price);

      return guideBox(
        '개장 2분 전(`09:28~`)이나 마감 5분 전(`15:55~`)에 너무 공격적인 가격으로 지정가 주문을 넣으면 시가·종가가 급격히 튈 수 있습니다. Nasdaq은 이런 **늦은 지정가(Late LOO·LOC)**가 기준 가격을 넘기면 **자동으로 기준가까지 눌러서(Sliding) 접수**하거나 거절합니다.',
        '"신청 지정가"를 기준가 밖으로 밀어 본 뒤, "제한 초과 시 처리"를 **가격 자동 조정**과 **주문 거절**로 바꿔 차이를 확인해 보세요.'
      ) +
        '<div class="split"><h3>' + (isClose ? '15:56 · 늦은 종가 지정가 (Late LOC)' : '09:29 · 늦은 개장 지정가 (Late LOO)') + '</h3><small>' + (isSell ? '매도 지정가' : '매수 지정가') + '</small></div>' +
        '<div class="hint">' + l1 + ': <strong>' + money(ref1 / 100) + '</strong> &nbsp;·&nbsp; ' + l2 + ': <strong>' + money(ref2 / 100) + '</strong></div>' +
        scaleLine(((cap - 9980) / 70) * 100, money(cap / 100) + (isSell ? ' 하한' : ' 상한'), '$99.80', '$100.50') +
        '<div class="stage hit"><b>1단계 · 허용 한계선 계산</b>' + boldify(isSell ? '매도 주문이므로 두 기준가 중 **더 낮은 값(' + money(cap / 100) + ')**이 하한선이 됩니다.' : '매수 주문이므로 두 기준가 중 **더 높은 값(' + money(cap / 100) + ')**이 상한선이 됩니다.') + '</div>' +
        '<div class="stage hit"><b>2단계 · 내 신청 가격과 비교</b>' + boldify('신청가 `' + money(price / 100) + '` ' + (excess ? (isSell ? '< ' : '> ') : (isSell ? '≥ ' : '≤ ')) + '`' + money(cap / 100) + '` → ' + (excess ? '**허용 한계를 벗어났습니다!**' : '허용 범위 안쪽입니다.')) + '</div>' +
        '<div class="stage hit"><b>3단계 · 거래소 최종 접수 처리</b>' + boldify(accepted === null
          ? '주문자가 "가격을 바꾸지 말라"고 설정했으므로 **주문이 거절(Reject)**됩니다.'
          : (excess
            ? '거래소가 가격을 **`' + money(accepted / 100) + '`**로 자동 조정(Sliding)해 경매 장부에 접수합니다.'
            : '신청가 `' + money(accepted / 100) + '` 그대로 경매 장부에 접수합니다.')) + '</div>' +
        '<div class="stats">' +
          '<div><small>내가 낸 신청가</small><strong>' + money(price / 100) + '</strong></div>' +
          '<div><small>' + (isSell ? '매도 허용 하한' : '매수 허용 상한') + '</small><strong>' + money(cap / 100) + '</strong></div>' +
          '<div><small>최종 접수 가격</small><strong>' + (accepted === null ? '거절됨' : money(accepted / 100)) + '</strong></div>' +
        '</div>' +
        '<div class="note">' + (accepted === null
          ? '주문이 거절되어 경매에 참여하지 못합니다.'
          : '접수되었다고 무조건 체결되는 것은 아니며, 최종 ' + (isClose ? '종가' : '시가') + '가 <strong>' + money(accepted / 100) + (isSell ? ' 이상' : ' 이하') + '</strong>로 결정되어야 체결됩니다.') +
        '</div>' +
        termStrip([
          ['LOO / LOC', '시가(Open)·종가(Close) 단일가 경매에만 참여하는 지정가 주문'],
          ['Late Price Sliding', '마감 직전 과격한 가격 주문을 기준가 한도로 자동 눌러 주는 보호장치']
        ]);
    }

    function draw() {
      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 10 · 마감 직전 늦은 지정가</div>' +
            '<h2>늦은 LOO · LOC 가격 제한</h2>' +
            '<p class="lab-sub">개장·마감 직전에 들어온 지정가 주문이 시세를 흔들지 못하도록 가격을 자동 조정하는 원리를 실험합니다.</p>' +
            '<section><b>경매 종류</b><div class="options">' +
              '<button type="button" aria-pressed="' + (isClose === 0) + '" data-ll-c="0">개장 (09:29 LOO)</button>' +
              '<button type="button" aria-pressed="' + (isClose === 1) + '" data-ll-c="1">종가 (15:56 LOC)</button>' +
            '</div></section>' +
            '<section><b>주문 방향</b><div class="options">' +
              '<button type="button" aria-pressed="' + (isSell === 0) + '" data-ll-s="0">매수</button>' +
              '<button type="button" aria-pressed="' + (isSell === 1) + '" data-ll-s="1">매도</button>' +
            '</div></section>' +
            '<label><b><span>두 번째 기준가</span><output id="ll-rv">' + money(ref2 / 100) + '</output></b>' +
              '<input type="range" id="ll-r" min="9990" max="10030" step="5" value="' + ref2 + '">' +
              '<span class="ctrl-help">첫 번째 기준가는 $100.10으로 고정되어 있습니다.</span>' +
            '</label>' +
            '<label><b><span>내가 신청한 지정가</span><output id="ll-pv">' + money(price / 100) + '</output></b>' +
              '<input type="range" id="ll-p" min="9980" max="10050" step="5" value="' + price + '">' +
            '</label>' +
            '<section><b>제한을 넘을 때 처리</b><div class="options">' +
              '<button type="button" aria-pressed="' + (rejectOpt === 0) + '" data-ll-a="0">자동 가격 조정</button>' +
              '<button type="button" aria-pressed="' + (rejectOpt === 1) + '" data-ll-a="1">주문 거절</button>' +
            '</div></section>' +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="ll-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="ll-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-ll-c]').forEach(function (b) { b.addEventListener('click', function () { isClose = parseInt(b.getAttribute('data-ll-c'), 10); draw(); }); });
      el.querySelectorAll('[data-ll-s]').forEach(function (b) { b.addEventListener('click', function () { isSell = parseInt(b.getAttribute('data-ll-s'), 10); draw(); }); });
      el.querySelectorAll('[data-ll-a]').forEach(function (b) { b.addEventListener('click', function () { rejectOpt = parseInt(b.getAttribute('data-ll-a'), 10); draw(); }); });
      el.querySelector('#ll-reset').addEventListener('click', function () { isClose = 1; isSell = 0; ref2 = 10015; price = 10025; rejectOpt = 0; draw(); });
      el.querySelector('#ll-r').addEventListener('input', function (e) {
        ref2 = parseInt(e.target.value, 10);
        el.querySelector('#ll-rv').textContent = money(ref2 / 100);
        el.querySelector('#ll-res').innerHTML = calcResult();
      });
      el.querySelector('#ll-p').addEventListener('input', function (e) {
        price = parseInt(e.target.value, 10);
        el.querySelector('#ll-pv').textContent = money(price / 100);
        el.querySelector('#ll-res').innerHTML = calcResult();
      });
    }
    draw();
  }

  /* ========================================================================
     LAB 11: NYSE 재량 주문과 균등 배분 — D-Order · Parity(1/N) · 한·미 비교
     ======================================================================== */
  function renderNyseAuctionLab(el) {
    var tab = 'dorder'; // 'dorder' | 'parity' | 'conc'
    // D-Order controls
    var priceCents = 10000; // $99.00..$101.00
    var imbSide = 0;        // 0: 매도 초과, 1: 매수 초과
    var imbQty = 60000;
    var dMode = 0;          // 0: 스텔스 상쇄 모형(15:50~15:59:50), 1: 마감 직전 전량 반영(15:59:50~)
    // Parity controls
    var parQty = 480;
    var brokerACap = 60;
    var byTime = 0;         // 0: NYSE 균등 재배분(1/N), 1: 한국식 도착 순서(시간 우선)

    function calcDorder() {
      var p = priceCents;
      var activeQty = p > 10050 ? 0 : (p <= 9950 || dMode === 1 ? 100000 : (imbSide === 1 ? 0 : Math.min(imbQty, 100000)));
      var before = imbQty * (imbSide === 1 ? 1 : -1);
      var after = before + activeQty;
      var imbTxt = function (n) { return n === 0 ? '균형 (0주)' : (n > 0 ? '매수 초과 ' : '매도 초과 ') + sh(Math.abs(n)); };

      var explain = '';
      if (p > 10050) {
        explain = '경매 후보가(' + money(p / 100) + ')가 재량 상한(`$100.50`)보다 비싸서 **0주(참여 포기)**로 처리됩니다.';
      } else if (p <= 9950) {
        explain = '후보가(' + money(p / 100) + ')가 기본 지정가(`$99.50`) 이하로 충분히 싸므로, 불균형과 상관없이 **100,000주 전량**이 매수에 참여합니다.';
      } else if (dMode === 1) {
        explain = '마감 10초 전(`15:59:50`)이 지나면 스텔스 모드가 풀리고 **$100.50 확정 지정가 100,000주 전량**이 공개 장부에 반영됩니다. 기존 매도 초과가 매수 초과로 뒤집힐 수도 있습니다.';
      } else {
        explain = imbSide === 0
          ? '스텔스 재량 구간(`$99.50 < P ≤ $100.50`)에서는 시장에 티 내지 않고 **매도 초과(' + sh(imbQty) + ')를 딱 메울 만큼만(' + sh(activeQty) + ')** 조용히 동원합니다.'
          : '이미 매수 초과 상태이므로 스텔스 구간에서는 매수 쪽에 기름을 붓지 않고 **0주(잠복 유지)**합니다.';
      }

      return guideBox(
        'NYSE 객장 브로커만 쓸 수 있는 **D-Order(재량 주문)**는 "기본가(`$99.50`)까지는 무조건 사고, `$100.50`까지는 눈치 봐서 살게"라고 두 개의 가격을 거는 특수 주문입니다.',
        '후보가 슬라이더를 `$99.40 → $100.00 → $100.60`으로 옮겨 보고, "스텔스 구간"과 "마감 10초 전 확정"의 차이를 비교해 보세요.'
      ) +
        '<div class="split"><h3>매수 D-Order 100,000주 (기본가 $99.50 / 상한 $100.50)</h3><small>' + (dMode === 0 ? '15:50~15:59:50 스텔스 구간' : '15:59:50~ 마감 확정 구간') + '</small></div>' +
        scaleLine((p - 9900) / 2, money(p / 100), '$99.00', '$101.00') +
        '<div class="hint">기본 지정가 <strong>$99.50</strong> 이하: 전량 참여 &nbsp;·&nbsp; 재량 구간 <strong>$99.50~$100.50</strong> &nbsp;·&nbsp; 상한 <strong>$100.50</strong> 초과: 0주</div>' +
        barRows([['실제 매수 참여 수량', 100000, activeQty, '', sh(activeQty)]], 100000) +
        '<div class="tablebox"><table><thead><tr><th>단계</th><th>수량 / 상태</th></tr></thead><tbody>' +
          '<tr><td>D-Order 투입 전 시장 불균형</td><td>' + imbTxt(before) + '</td></tr>' +
          '<tr class="win"><td>이번에 반영된 D-Order 매수</td><td>+' + sh(activeQty) + '</td></tr>' +
          '<tr><td>반영 후 시장 불균형</td><td>' + imbTxt(after) + '</td></tr>' +
        '</tbody></table></div>' +
        '<div class="note">' + boldify(explain) + '</div>' +
        termStrip([
          ['D-Order', 'NYSE 객장 브로커가 기본 가격 + 재량 가격 한도를 함께 거는 종가·시가 특수 주문'],
          ['OIB 스텔스 구간', '마감 10초 전까지 불균형을 메울 만큼만 조용히 반영되는 구간']
        ]);
    }

    function calcParity() {
      var names = ['전자 주문장 (Book)', '객장 브로커 A', '객장 브로커 B', '지정 마켓메이커 (DMM)'];
      var caps = [600, brokerACap, 300, 450];
      var left = parQty;
      var values = [0, 0, 0, 0];
      var rounds = [];

      if (byTime === 1) {
        caps.forEach(function (c, i) {
          values[i] = Math.min(left, c);
          left -= values[i];
        });
        rounds.push(values.slice());
      } else {
        while (left > 0) {
          var pool = [];
          caps.forEach(function (c, i) { if (c - values[i] > 0) pool.push(i); });
          if (!pool.length) break;
          var unit = Math.floor(left / pool.length);
          var extra = left % pool.length;
          var rd = [0, 0, 0, 0];
          pool.forEach(function (idx, j) {
            var add = Math.min(caps[idx] - values[idx], unit + (j < extra ? 1 : 0));
            values[idx] += add;
            left -= add;
            rd[idx] = add;
          });
          rounds.push(rd);
        }
      }

      var totalFilled = parQty - left;
      return guideBox(
        '같은 가격에 주문이 몰려 일부만 체결될 때, **한국(KRX)과 Nasdaq은 먼저 온 순서(시간 우선)**로 주지만, **NYSE는 전자 주문장 전체·객장 브로커 각사·DMM을 동등한 1개 단위로 묶어 1/N 균등 배분(Parity)**합니다.',
        '"배분 방식"을 **NYSE 균등 재배분(1/N)**과 **도착 순서(시간 우선)**로 바꿔 보세요. 브로커 B와 DMM이 받는 수량이 극적으로 달라집니다!'
      ) +
        '<div class="split"><h3>같은 체결가에서 수량 나눠 갖기</h3><small>배분할 총 체결량 ' + sh(parQty) + '</small></div>' +
        barRows(names.map(function (n, i) { return [n, caps[i], values[i], '주문 ' + sh(caps[i]), sh(values[i]) + ' / ' + sh(caps[i])]; }), 600) +
        '<div class="tablebox"><table><thead><tr><th>참여 단위</th>' +
          rounds.map(function (_, i) { return '<th>' + (byTime === 1 ? '순차 배분' : (i + 1) + '차 (1/N)') + '</th>'; }).join('') +
          '<th>최종 체결</th></tr></thead><tbody>' +
          names.map(function (n, i) {
            return '<tr class="' + (values[i] === caps[i] ? 'win' : '') + '"><td>' + n + '</td>' +
              rounds.map(function (rd) { return '<td>' + fmtNum(rd[i]) + '주</td>'; }).join('') +
              '<td><strong>' + sh(values[i]) + '</strong></td></tr>';
          }).join('') +
        '</tbody></table></div>' +
        '<div class="note">' + (byTime === 1
          ? '<strong>도착 순서(시간 우선):</strong> 맨 먼저 도착한 전자 주문장(600주)이 <strong>' + sh(values[0]) + '</strong>를 먼저 싹 채운 뒤에야 다음 참여자로 넘어갑니다.'
          : '<strong>NYSE 균등 재배분(Parity):</strong> 4개 단위에 1/4씩 먼저 공평하게 나누고, 주문량이 적은 브로커 A(' + sh(brokerACap) + ')가 다 차고 남는 수량은 나머지 3개 단위가 다시 1/3씩 나눠 가집니다. 그래서 기관들이 객장 브로커의 D-Order를 선호합니다!') +
        '</div>' +
        termStrip([
          ['Parity (1/N 배분)', '시간 순서 대신 참여 단위별로 똑같이 나눠 갖는 NYSE 고유 배분 규칙'],
          ['DMM', 'NYSE 객장에서 특정 종목의 유동성과 시가·종가 경매를 책임지는 지정 시장조성자']
        ]);
    }

    function calcConc() {
      return guideBox(
        '한국은 시가·종가 동시호가(단일가) 시간 동안 모든 실시간 거래를 딱 멈추지만, 미국은 **경매 주문을 모으는 동안에도 16:00 정각까지 실시간 거래(접속체결)를 계속 돌립니다.**',
        '아래 양국 비교 카드에서 왜 미국이 실시간 거래를 멈추지 않는지 핵심 이유를 확인해 보세요.'
      ) +
        '<div class="split"><h3>한·미 시가·종가 경매 동시성 대조</h3><small>접속체결 병행 vs 전면 중단</small></div>' +
        '<div class="twocol">' +
          '<div><b>🇺🇸 미국 (15:50~16:00 종가 경매)</b><p>• 상장 거래소가 종가 주문을 모으는 동안에도 <strong>16:00까지 실시간 거래 계속 진행</strong><br>• 다른 정규 거래소와 ATS도 전혀 멈추지 않음<br>• 단, MWCB·LULD·규제적 거래정지 시에만 전 시장 중단</p></div>' +
          '<div><b>🇰🇷 한국 (15:20~15:30 동시호가)</b><p>• KRX 종가 동시호가 중 <strong>KRX 실시간 거래 전면 중단</strong><br>• 대체거래소 <strong>NXT(ATS) 거래도 동시 중단</strong><br>• CB(14:50 이후 1·2단계 미발동·양 시장 연동)/VI 2분 단일가 적용, 장후 16:00~20:00 KRX·NXT 애프터마켓(실시간) 전환</p></div>' +
        '</div>' +
        '<div class="note"><strong>왜 미국은 안 멈출까요?</strong> 15:50에 "종가에 매수가 10만 주 몰렸다"고 공개되면, 시장조성자가 실시간 거래에서 주식을 미리 사 두고 종가 경매에 팔아 줄 수 있어 종가 가격 왜곡을 부드럽게 줄여 줍니다.</div>';
    }

    function draw() {
      var leftCtrls = '';
      if (tab === 'dorder') {
        leftCtrls =
          '<label><b><span>경매 후보 가격</span><output id="ny-pv">' + money(priceCents / 100) + '</output></b>' +
            '<input type="range" id="ny-p" min="9900" max="10100" step="10" value="' + priceCents + '">' +
            '<span class="ctrl-help">기본가 $99.50 / 재량 상한 $100.50 기준</span>' +
          '</label>' +
          '<section><b>기존 시장 불균형 방향</b><div class="options">' +
            '<button type="button" aria-pressed="' + (imbSide === 0) + '" data-ny-i="0">매도 초과</button>' +
            '<button type="button" aria-pressed="' + (imbSide === 1) + '" data-ny-i="1">매수 초과</button>' +
          '</div></section>' +
          '<label><b><span>기존 불균형 수량</span><output id="ny-iv">' + sh(imbQty) + '</output></b>' +
            '<input type="range" id="ny-iq" min="10000" max="150000" step="10000" value="' + imbQty + '">' +
          '</label>' +
          '<section><b>시점 / 반영 모형</b><div class="options">' +
            '<button type="button" aria-pressed="' + (dMode === 0) + '" data-ny-m="0">스텔스 상쇄</button>' +
            '<button type="button" aria-pressed="' + (dMode === 1) + '" data-ny-m="1">마감 전량 확정</button>' +
          '</div></section>';
      } else if (tab === 'parity') {
        leftCtrls =
          '<section><b>체결량 배분 방식</b><div class="options">' +
            '<button type="button" aria-pressed="' + (byTime === 0) + '" data-ny-bt="0">NYSE 균등(1/N)</button>' +
            '<button type="button" aria-pressed="' + (byTime === 1) + '" data-ny-bt="1">한국식 도착순서</button>' +
          '</div></section>' +
          '<label><b><span>배분할 총 체결 수량</span><output id="par-qv">' + sh(parQty) + '</output></b>' +
            '<input type="range" id="par-q" min="120" max="1200" step="120" value="' + parQty + '">' +
          '</label>' +
          '<label><b><span>객장 브로커 A 주문량</span><output id="par-cv">' + sh(brokerACap) + '</output></b>' +
            '<input type="range" id="par-c" min="30" max="300" step="30" value="' + brokerACap + '">' +
            '<span class="ctrl-help">브로커 A가 다 채우고 남는 몫이 다른 단위로 재분배됩니다.</span>' +
          '</label>';
      } else {
        leftCtrls = '<div class="hint">한국(KRX·NXT)과 미국(Nasdaq·NYSE)의 단일가 경매 철학 차이를 한눈에 대조합니다.</div>';
      }

      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 11 · NYSE 하이브리드 경매</div>' +
            '<h2>D-Order · 균등 배분 · 한·미 비교</h2>' +
            '<p class="lab-sub">NYSE 고유의 재량 주문(D-Order)과 1/N 균등 배분(Parity)이 시간 우선 방식과 어떻게 다른지 체험합니다.</p>' +
            '<section><b>도구 선택</b><div class="options" style="flex-direction:column;gap:6px">' +
              '<button type="button" aria-pressed="' + (tab === 'dorder') + '" data-ny-t="dorder">① D-Order 재량 가격 범위</button>' +
              '<button type="button" aria-pressed="' + (tab === 'parity') + '" data-ny-t="parity">② 체결량 배분 (NYSE 1/N vs 시간 우선)</button>' +
              '<button type="button" aria-pressed="' + (tab === 'conc') + '" data-ny-t="conc">③ 한·미 경매 동시성 비교</button>' +
            '</div></section>' +
            leftCtrls +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="ny-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="ny-res">' + (tab === 'dorder' ? calcDorder() : tab === 'parity' ? calcParity() : calcConc()) + '</div>' +
        '</div>';

      el.querySelectorAll('[data-ny-t]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-ny-t'); draw(); }); });
      el.querySelectorAll('[data-ny-i]').forEach(function (b) { b.addEventListener('click', function () { imbSide = parseInt(b.getAttribute('data-ny-i'), 10); draw(); }); });
      el.querySelectorAll('[data-ny-m]').forEach(function (b) { b.addEventListener('click', function () { dMode = parseInt(b.getAttribute('data-ny-m'), 10); draw(); }); });
      el.querySelectorAll('[data-ny-bt]').forEach(function (b) { b.addEventListener('click', function () { byTime = parseInt(b.getAttribute('data-ny-bt'), 10); draw(); }); });
      el.querySelector('#ny-reset').addEventListener('click', function () {
        priceCents = 10000; imbSide = 0; imbQty = 60000; dMode = 0; parQty = 480; brokerACap = 60; byTime = 0; draw();
      });

      var pSl = el.querySelector('#ny-p');
      if (pSl) pSl.addEventListener('input', function () { priceCents = parseInt(pSl.value, 10); el.querySelector('#ny-pv').textContent = money(priceCents / 100); el.querySelector('#ny-res').innerHTML = calcDorder(); });
      var iqSl = el.querySelector('#ny-iq');
      if (iqSl) iqSl.addEventListener('input', function () { imbQty = parseInt(iqSl.value, 10); el.querySelector('#ny-iv').textContent = sh(imbQty); el.querySelector('#ny-res').innerHTML = calcDorder(); });
      var pqSl = el.querySelector('#par-q');
      if (pqSl) pqSl.addEventListener('input', function () { parQty = parseInt(pqSl.value, 10); el.querySelector('#par-qv').textContent = sh(parQty); el.querySelector('#ny-res').innerHTML = calcParity(); });
      var pcSl = el.querySelector('#par-c');
      if (pcSl) pcSl.addEventListener('input', function () { brokerACap = parseInt(pcSl.value, 10); el.querySelector('#par-cv').textContent = sh(brokerACap); el.querySelector('#ny-res').innerHTML = calcParity(); });
    }
    draw();
  }

  /* ========================================================================
     LAB 12 (CAPSTONE · 2026.12.23 개정): 장 마감 직전 거래정지와 종가
     LULD · MWCB(CB) × Closing Auction 충돌 + 주문 표시 기간(Display Only) + 적격 매도
     ======================================================================== */
  function renderCloseHaltLab(el) {
    var venue = 'compare';   // 'compare' | 'nasdaq' | 'nyse'
    var evt = 'luld';        // 'luld' | 'halt' | 'mwcb12' | 'mwcb3'
    var trig = '15:57';      // '15:24' | '15:30' | '15:48' | '15:52' | '15:57'
    var cond = 'normal';     // 'normal' | 'collar' | 'shortage'
    var displayOpen = true;  // For 규제 Halt Hybrid Closing Cross (주문 표시 기간 개시 여부)
    var sellMatch = 400;     // 예시 적격 매도 수량 (적격 매수 600주 대비)

    var timeMins = { '15:24': 924, '15:30': 930, '15:48': 948, '15:52': 952, '15:57': 957 };

    function evaluate() {
      var m = timeMins[trig];
      var isAfter1525 = m >= 925;
      var isAfter1550 = m >= 950;
      var isAfter1555 = m >= 955;

      if (evt === 'mwcb3') {
        return {
          nasdaqTrack: '당일 거래 전면 종료',
          nyseTrack: '당일 거래 전면 종료',
          execTime: '종가 경매 미실시 (조기 폐장)',
          lateLoc: '종가 경매 없음',
          extendGhost: false,
          reopenSkipped: true,
          showBars: false,
          stages: [
            { hit: true, title: '1단계 · 전 시장 서킷브레이커 3단계(−20%) 발동 (' + trig + ')', body: 'S&P 500 지수가 전일 대비 **20% 이상 급락**하면 시각과 무관하게 즉시 당일 장이 종료됩니다.' },
            { hit: false, title: '2단계 · 종가 경매 없음', body: '장 마감 경매나 당일 거래 재개 없이 모든 시장이 문을 닫습니다.' }
          ],
          alertType: 'notice',
          summary: 'MWCB 3단계(−20%)는 15:25 이후에도 발동할 수 있으며, 발동 즉시 당일 모든 거래가 종료됩니다.'
        };
      }

      if (evt === 'mwcb12') {
        if (isAfter1525) {
          return {
            nasdaqTrack: '서킷브레이커 미발동 (정상 매매)',
            nyseTrack: '서킷브레이커 미발동 (정상 매매)',
            execTime: '16:00:00 정상 종가 경매',
            lateLoc: '평소 종가 규칙 그대로 적용',
            extendGhost: false,
            reopenSkipped: false,
            showBars: false,
            stages: [
              { hit: true, title: '1단계 · 15:25 이후에는 MWCB 1·2단계가 걸리지 않습니다', body: '선택하신 `' + trig + '`은 `15:25` 이후이므로 S&P 500이 −7%나 −13% 빠져도 전 시장 서킷브레이커(1·2단계)는 발동하지 않습니다.' },
              { hit: true, title: '2단계 · 왜 15:25 이후엔 안 걸까요?', body: '마감 직전 15분 동안 전 시장이 멈추면 종가 경매와 ETF·파생 헤징이 한꺼번에 마비되기 때문입니다. 대신 개별 종목 LULD와 종가 경매가 가격을 관리합니다.' }
            ],
            alertType: 'note',
            summary: '15:25 이후에는 MWCB 1·2단계가 발동되지 않으며 정상 16:00 종가 경매로 진행됩니다.'
          };
        }
        return {
          nasdaqTrack: 'MWCB 재개 경매 (Rule 4121)',
          nyseTrack: '재개 경매 → (15:50 미재개 시) 16:00 종가',
          execTime: cond === 'normal' ? '15:39 재개 → 16:00 정상 종가' : '15:39 → 15:44 → 15:49 (5분 연장)',
          lateLoc: '15:39 재개 시 정상 / 15:50 초과 시 별도 확인',
          extendGhost: false,
          reopenSkipped: false,
          showBars: false,
          stages: [
            { hit: true, title: '1단계 · 15:24 서킷브레이커 발동 → 15분 전 시장 중단', body: '모든 거래가 15분간 멈추고 `15:39:00`에 주상장 거래소에서 첫 거래 재개 여부를 판단합니다.' },
            { hit: cond !== 'normal', title: '2단계 · 불균형이 남으면 5분씩 연장 (Nasdaq Rule 4121)', body: '재개 시 수급이 안 맞으면 주문 표시 기간(Display Only Period)을 **5분씩 연장**하며 안전 울타리(Collar)를 불균형 쪽으로 **5%($3 이하 $0.15)**씩 넓힙니다.' },
            { hit: cond !== 'normal', title: '3단계 · 특이 사례: 15:50 넘어서까지 계속 연장된다면?', body: '**Nasdaq**: MWCB 정지 종목은 **Hybrid Closing Cross 대상이 아니며**, `Rule 4121`에도 `15:50` 마감선이 명시돼 있지 않아(규정 미명시 특이 사례) 거래소 별도 공지를 확인해야 합니다. **NYSE**: `15:50` 이후에는 재개 경매를 멈추고 정지 상태로 `16:00` 종가 경매에 들어갑니다.' }
          ],
          alertType: 'notice',
          summary: '15:24 MWCB 발동 후 15:39 재개가 계속 미뤄질 때, Nasdaq에서는 Hybrid Closing Cross를 그대로 대입할 수 없다는 점이 핵심 차이입니다.'
        };
      }

      if (trig === '15:24' || trig === '15:30') {
        var reopenStr = trig === '15:24' ? '15:29' : '15:35';
        return {
          nasdaqTrack: evt === 'luld' ? '장중 LULD 재개 경매 (' + reopenStr + ')' : '장중 일반 재개 경매',
          nyseTrack: '장중 재개 경매 (' + reopenStr + ')',
          execTime: reopenStr + ' 장중 재개 → 16:00 정상 종가',
          lateLoc: '15:50 전 재개 완료 → 평소 종가 규칙 적용',
          extendGhost: false,
          reopenSkipped: false,
          showBars: false,
          stages: [
            { hit: true, title: '1단계 · ' + trig + ' 정지 → 5분 뒤 ' + reopenStr + ' 장중 재개', body: '마감 10분 전(`15:50`)보다 이른 시각이므로 상장 거래소가 장중 재개 경매(Reopening Auction)를 열어 실시간 매매로 복귀시킵니다.' },
            { hit: true, title: '2단계 · 정상 16:00 종가 경매 진행', body: '장중 거래가 재개되었으므로 15:50부터 평소와 똑같이 정상 종가 경매를 진행합니다.' }
          ],
          alertType: 'note',
          summary: trig + ' 발동 건은 15:50 이전에 장중 재개가 끝나므로 특수 종가 트랙을 타지 않습니다.'
        };
      }

      // 15:48 / 15:52 / 15:57 (Overlaps with 15:50~16:00 closing window)
      var isLuld = evt === 'luld';
      var hybridBlocked = !isLuld && !displayOpen;
      var lateLocStatus = !isAfter1550
        ? '15:50 전 정지 시작 → 늦은 LOC 접수 불가 (거절)'
        : (!isAfter1555
          ? '15:50~15:55 시작 → 1차 기준가 있으면 접수 (BBO 미참조)'
          : '15:55 이후 시작 → 1차·2차 기준가 있으면 접수 (BBO 미참조)');

      var nasdaqPriceNote = hybridBlocked
        ? '주문 표시 기간(Display Only Period)이 아직 **개시되지 않아** Hybrid Closing Cross 요건을 충족하지 못하므로 **정지 상태가 계속 유지**됩니다.'
        : (cond === 'normal'
          ? (isLuld
            ? '정지 시점 LULD 밴드 + 임계치(**Benchmark 가격 범위**) 안에서 단일가 체결합니다.'
            : '마지막 공표 Collar ± `max($1, 최초 기준가 × 비율)`(`$1` 이하는 `$0.50`)인 **Threshold 가격 범위** 안에서 체결합니다.')
          : (cond === 'collar'
            ? (isLuld
              ? '허용 범위를 벗어나고 불균형이 있으면 **Benchmark 경계 가격**으로 확정합니다(불균형 없으면 가장 가까운 공표 밴드가). **16:00을 넘겨 연장하지 않습니다!**'
              : '허용 범위를 벗어나고 불균형이 있으면 **Threshold 상·하한가**로 확정합니다(불균형 없으면 기준가). **연장하지 않습니다!**')
            : '체결할 수 있는 상대 물량이 부족하면 크로스를 건너뛰고 **Nasdaq 마지막 체결가**를 공식 종가로 확정합니다.'));

      var nysePriceNote = cond === 'shortage'
        ? '자동 종가(Direct Close) 조건이 안 맞으면 **DMM 수동 마감(Manual Close)**으로 전환되어 수십 초~1~2분 지연될 수 있습니다(LULD 만료 16:02 때문이 아닌 DMM 수동 절차!).'
        : '평소 Closing Collar 대신 **재개 경매에서 가장 최근에 넓혀 놓은 Collar**를 적용해 `16:00` 종가 경매를 체결합니다.';

      return {
        nasdaqTrack: isLuld ? 'LULD Closing Cross (Rule 4754(b)(6))' : (hybridBlocked ? '정지 계속 (표시 기간 미개시)' : 'Hybrid Closing Cross (Rule 4754(b)(7))'),
        nyseTrack: '장중 재개 생략 → 16:00 종가 경매 직행',
        execTime: hybridBlocked && venue === 'nasdaq'
          ? '경매 체결 없음 (정지 유지)'
          : (venue === 'nasdaq'
            ? '16:00:00 정각 (연장 없음!)'
            : (venue === 'nyse'
              ? (cond === 'shortage' ? '16:00 (DMM 수동 지연 가능)' : '16:00 (16:02 연장 없음!)')
              : '양사 모두 16:00 실행 (16:02 연장 없음)')),
        lateLoc: lateLocStatus,
        extendGhost: trig === '15:57',
        reopenSkipped: true,
        showBars: !hybridBlocked,
        stages: [
          {
            hit: true,
            title: '1단계 · 장중 재개 경매 생략 (15:50~16:00 정지 유지)',
            body: (trig === '15:48'
              ? '`15:48`에 멈춘 뒤 `15:50`까지 풀리지 못한 상태입니다.'
              : '`' + trig + '`에 거래가 멈췄습니다' + (trig === '15:57' ? '(원래 5분 만료는 `16:02`이지만 **16:02까지 종가 경매를 미루지 않습니다!**)' : '') + '.') +
              ' 장중 거래를 다시 열지 않고 정지 상태 그대로 `16:00` 종가 경매 절차로 넘어갑니다.'
          },
          {
            hit: venue !== 'nyse',
            title: '2단계 [Nasdaq] · ' + (isLuld ? 'LULD Closing Cross' : (hybridBlocked ? 'Hybrid 요건 미충족 (표시 기간 미개시)' : 'Hybrid Closing Cross')),
            body: nasdaqPriceNote + (hybridBlocked ? '' : ' 우선순위는 **`가격 → 표시 → 시간`** 순이며, **늦은 LOC**: ' + lateLocStatus + '.')
          },
          {
            hit: venue !== 'nasdaq',
            title: '3단계 [NYSE] · 재개 호가 취소 & 평소 종가 주문 규칙 유지',
            body: '**재개 경매용으로 들어온 호가는 전면 취소**되고, **MOC / LOC / Closing D-Order의 입력·취소는 평소 종가 경매 규칙 그대로** 따릅니다. ' + nysePriceNote
          }
        ],
        alertType: trig === '15:57' || hybridBlocked ? 'notice' : 'note',
        summary: hybridBlocked
          ? '일반 규제적 거래정지(Halt)가 Nasdaq Hybrid Closing Cross로 넘어가려면 주문 표시 기간(Display Only Period) 개시 등 자격 요건이 필요합니다. 왼쪽에서 "개시됨"으로 바꿔 비교해 보세요.'
          : (trig === '15:57'
            ? '[2026.12.23 오류 교정 핵심] 15:57에 LULD 정지가 걸려도 16:02까지 종가 경매를 연장하지 않습니다! Nasdaq은 16:00 정각 LULD Closing Cross로, NYSE도 만료 연장 없이 16:00 종가 경매(DMM 수동 지연만 예외)로 종가를 결정합니다.'
            : '15:50~16:00 정지 종목은 장중 재개 없이 정지 상태에서 16:00 종가 경매 특수 절차로 공식 종가를 확정합니다.')
      };
    }

    function drawTimelineSvg(res) {
      var minStart = 920, minSpan = 45;
      var xOf = function (mins) { return 32 + ((mins - minStart) / minSpan) * 616; };
      var m = timeMins[trig];
      var tx = xOf(m), x1525 = xOf(925), x1550 = xOf(950), x1600 = xOf(960), x1602 = xOf(962);
      var haltEnd = evt === 'mwcb3' ? xOf(965) : (evt === 'mwcb12' && m < 925 ? xOf(m + 15) : (m >= 948 ? x1600 : xOf(m + 5)));
      var svg = '';

      svg += '<rect x="32" y="24" width="' + (x1525 - 32).toFixed(1) + '" height="84" fill="var(--tint)" opacity="0.55" rx="4" />';
      svg += '<rect x="' + x1550.toFixed(1) + '" y="24" width="' + (x1600 - x1550).toFixed(1) + '" height="84" fill="var(--warn-bg)" opacity="0.92" rx="4" />';
      svg += '<rect x="' + x1600.toFixed(1) + '" y="24" width="' + (648 - x1600).toFixed(1) + '" height="84" fill="var(--soft)" opacity="0.7" rx="4" />';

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

      svg += '<text x="' + ((32 + x1525) / 2).toFixed(1) + '" y="36" text-anchor="middle" fill="var(--blue)" font-size="9" font-weight="700">MWCB 1·2</text>';
      svg += '<text x="' + ((x1550 + x1600) / 2).toFixed(1) + '" y="36" text-anchor="middle" fill="var(--warn-ink)" font-size="9.5" font-weight="700">15:50~16:00 특수 트랙 구간</text>';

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

      if (res.extendGhost) {
        svg += '<rect x="' + x1600.toFixed(1) + '" y="60" width="' + (x1602 - x1600 + 22).toFixed(1) + '" height="24" rx="5" fill="var(--danger-bg)" stroke="#dc2626" stroke-dasharray="3 2" />';
        svg += '<line x1="' + x1600.toFixed(1) + '" y1="60" x2="' + (x1602 + 22).toFixed(1) + '" y2="84" stroke="#dc2626" stroke-width="2" />';
        svg += '<text x="' + (x1602 + 12).toFixed(1) + '" y="100" text-anchor="middle" fill="var(--danger-ink)" font-size="9.5" font-weight="700">✗ 16:02 연장 안 함</text>';
      }

      if (evt !== 'mwcb3') {
        svg += '<circle cx="' + x1600.toFixed(1) + '" cy="72" r="7" fill="#098677" stroke="var(--surface)" stroke-width="2" />';
        svg += '<text x="' + x1600.toFixed(1) + '" y="16" text-anchor="middle" fill="#098677" font-size="10.5" font-weight="800">★ 16:00 종가 경매</text>';
      }

      svg += '<circle cx="' + tx.toFixed(1) + '" cy="72" r="5" fill="#cc5a12" stroke="var(--surface)" stroke-width="1.5" />';
      svg += '<text x="' + Math.min(tx, x1600 - 36).toFixed(1) + '" y="100" text-anchor="middle" fill="#cc5a12" font-size="9.5" font-weight="700">발동 ' + trig + '</text>';

      return '<div class="chart-svg-wrap" style="border:1px solid var(--line);border-radius:12px;padding:10px 8px 6px;background:var(--surface);margin-bottom:14px">' +
        '<svg viewBox="0 0 680 146" role="img" aria-label="LULD·MWCB와 Closing Auction 타임라인">' + svg + '</svg>' +
      '</div>';
    }

    function calcResult() {
      var res = evaluate();
      var matched = Math.min(600, sellMatch);
      var matchBars = res.showBars
        ? '<div style="margin:14px 0 6px"><div class="split"><strong>종가 경매 예시 매칭 (적격 매수 600주 vs 매도 ' + sh(sellMatch) + ')</strong><small>체결 ' + sh(matched) + '</small></div>' +
          barRows([['적격 매수', 600, matched, '', sh(matched) + ' / 600주'], ['적격 매도', sellMatch, matched, '', sh(matched) + ' / ' + sh(sellMatch)]], 1000) + '</div>'
        : '';

      var compareTable =
        '<div class="tablebox" style="margin-top:16px"><table><thead><tr><th>정지 사유 (15:50~16:00)</th><th>Nasdaq (XNAS)</th><th>NYSE (XNYS)</th></tr></thead><tbody>' +
          '<tr class="' + (evt === 'luld' ? 'win' : '') + '"><td>LULD 급변동 정지</td><td><strong>LULD Closing Cross</strong> (Rule 4754(b)(6)) · Benchmark 범위 · <strong>16:00 정각(연장 없음)</strong></td><td>15:50 이후 재개 중단 · 재개 호가 취소 · <strong>16:00 종가(16:02 연장 없음)</strong> · 평소 MOC/LOC/D-Order 유지 · 최근 넓혀진 Collar · DMM 수동 지연만 가능</td></tr>' +
          '<tr class="' + (evt === 'halt' ? 'win' : '') + '"><td>일반 규제 정지 (Halt)</td><td><strong>Hybrid Closing Cross</strong> (Rule 4754(b)(7), 표시 기간 개시 필요) · Threshold 범위 · <strong>16:00 정각</strong></td><td>동일: 15:50 이후 재개 중단 → 정지 유지 상태로 <strong>16:00 종가 경매</strong> 진행</td></tr>' +
          '<tr class="' + (evt === 'mwcb12' ? 'win' : '') + '"><td>MWCB 1·2단계</td><td>15:25 이후 미발동. 15:24 발동 → 15:39 재개·5분 연장(Rule 4121). <strong>Hybrid 대상 제외</strong></td><td>15:25 이후 미발동. 15:50까지 미재개 시 정지 유지 상태로 16:00 종가 경매</td></tr>' +
          '<tr class="' + (evt === 'mwcb3' ? 'win' : '') + '"><td>MWCB 3단계 (−20%)</td><td>시각 무관 당일 장 즉시 종료 (종가 경매 없음)</td><td>시각 무관 당일 장 즉시 종료 (종가 경매 없음)</td></tr>' +
        '</tbody></table></div>';

      return guideBox(
        '장 마감 10분 전(`15:50~16:00`)에 주가가 급변해 거래가 멈추면, 장중 거래를 다시 열지 않고 **정지 상태에서 16:00 종가 경매로 종가를 확정**합니다. 특히 `15:57`에 5분 정지가 걸려도 `16:02`까지 미루지 않습니다.',
        '"정지 사유"를 **LULD → 규제 Halt → MWCB 1·2**로 바꿔 보고, 발동 시각을 **15:24 / 15:52 / 15:57**로 옮기며 타임라인 변화를 살펴보세요.'
      ) +
        '<div class="split"><h3>' + esc(evt === 'luld' ? 'LULD 개별 종목 정지' : evt === 'halt' ? '일반 규제 정지 (Halt)' : evt === 'mwcb12' ? '전 시장 서킷브레이커 1·2단계' : '전 시장 서킷브레이커 3단계') + ' (' + trig + ' ET)</h3><small>' + (venue === 'compare' ? 'Nasdaq vs NYSE' : venue === 'nasdaq' ? 'Nasdaq' : 'NYSE') + '</small></div>' +
        drawTimelineSvg(res) +
        '<div class="stats">' +
          '<div><small>적용 경매 방식</small><strong>' + esc(venue === 'nyse' ? res.nyseTrack : res.nasdaqTrack) + '</strong></div>' +
          '<div><small>종가 확정 시각</small><strong>' + esc(res.execTime) + '</strong></div>' +
          '<div><small>늦은 LOC / 호가 규칙</small><strong style="font-size:13px;line-height:1.35">' + esc(res.lateLoc) + '</strong></div>' +
        '</div>' +
        matchBars +
        res.stages.map(function (st) {
          return '<div class="stage ' + (st.hit ? 'hit' : '') + '"><b>' + esc(st.title) + '</b>' + boldify(st.body) + '</div>';
        }).join('') +
        '<div class="' + res.alertType + '">' + boldify(res.summary) + '</div>' +
        (venue === 'compare' ? compareTable : '') +
        termStrip([
          ['LULD Closing Cross', '15:50~16:00 LULD 정지 종목을 16:00 정각에 처리하는 Nasdaq 특수 경매'],
          ['Hybrid Closing Cross', '일반 규제 정지(MWCB 제외) 종목의 Nasdaq 특수 종가 경매 (표시 기간 개시 필요)'],
          ['DMM Manual Close', 'NYSE 지정 마켓메이커가 16:00 직후 수동으로 종가를 확정하는 절차']
        ]);
    }

    function draw() {
      var showHybridCtrl = evt === 'halt' && timeMins[trig] >= 948;
      var showMatchSlider = (evt === 'luld' || (evt === 'halt' && displayOpen)) && timeMins[trig] >= 948;

      el.innerHTML =
        '<div class="labbox">' +
          '<div class="controls">' +
            '<div class="eyebrow">LAB 12 · 2026.12.23 개정 핵심</div>' +
            '<h2>마감 직전 거래정지와 종가</h2>' +
            '<p class="lab-sub">15:50~16:00 사이 거래가 멈췄을 때 Nasdaq과 NYSE가 16:00 종가를 확정하는 특수 절차를 비교합니다.</p>' +
            '<section><b>거래소 보기</b><div class="options">' +
              '<button type="button" aria-pressed="' + (venue === 'compare') + '" data-ch-v="compare">양사 비교</button>' +
              '<button type="button" aria-pressed="' + (venue === 'nasdaq') + '" data-ch-v="nasdaq">Nasdaq</button>' +
              '<button type="button" aria-pressed="' + (venue === 'nyse') + '" data-ch-v="nyse">NYSE</button>' +
            '</div></section>' +
            '<section><b>거래정지 사유</b><div class="options">' +
              '<button type="button" aria-pressed="' + (evt === 'luld') + '" data-ch-e="luld">LULD 정지</button>' +
              '<button type="button" aria-pressed="' + (evt === 'halt') + '" data-ch-e="halt">규제 Halt</button>' +
              '<button type="button" aria-pressed="' + (evt === 'mwcb12') + '" data-ch-e="mwcb12">MWCB 1·2</button>' +
              '<button type="button" aria-pressed="' + (evt === 'mwcb3') + '" data-ch-e="mwcb3">MWCB 3</button>' +
            '</div></section>' +
            '<section><b>정지 발동 시각 (미 동부시간)</b><div class="options">' +
              ['15:24', '15:30', '15:48', '15:52', '15:57'].map(function (t) {
                return '<button type="button" aria-pressed="' + (trig === t) + '" data-ch-t="' + t + '">' + t + '</button>';
              }).join('') +
            '</div></section>' +
            (showHybridCtrl
              ? '<section><b>Nasdaq 주문 표시 기간 (Display Only)</b><div class="options">' +
                  '<button type="button" aria-pressed="' + (!displayOpen) + '" data-ch-d="0">미개시</button>' +
                  '<button type="button" aria-pressed="' + displayOpen + '" data-ch-d="1">개시됨</button>' +
                '</div><span class="ctrl-help">개시되어야 Hybrid Closing Cross 자격이 생깁니다.</span></section>'
              : '') +
            '<section><b>가격·수급 상황</b><div class="options">' +
              '<button type="button" aria-pressed="' + (cond === 'normal') + '" data-ch-c="normal">범위 내 수렴</button>' +
              '<button type="button" aria-pressed="' + (cond === 'collar') + '" data-ch-c="collar">범위 이탈</button>' +
              '<button type="button" aria-pressed="' + (cond === 'shortage') + '" data-ch-c="shortage">물량부족/DMM</button>' +
            '</div></section>' +
            (showMatchSlider
              ? '<label><b><span>예시 적격 매도 수량</span><output id="ch-sv">' + sh(sellMatch) + '</output></b>' +
                  '<input type="range" id="ch-s" min="0" max="1000" step="100" value="' + sellMatch + '">' +
                  '<span class="ctrl-help">적격 매수 600주와 비교해 종가 경매 예시 체결량을 봅니다.</span>' +
                '</label>'
              : '') +
            '<div class="lab-ctrl-actions"><button type="button" class="btn small" id="ch-reset">초기화</button></div>' +
          '</div>' +
          '<div class="result" id="ch-res">' + calcResult() + '</div>' +
        '</div>';

      el.querySelectorAll('[data-ch-v]').forEach(function (b) { b.addEventListener('click', function () { venue = b.getAttribute('data-ch-v'); draw(); }); });
      el.querySelectorAll('[data-ch-e]').forEach(function (b) { b.addEventListener('click', function () { evt = b.getAttribute('data-ch-e'); draw(); }); });
      el.querySelectorAll('[data-ch-t]').forEach(function (b) { b.addEventListener('click', function () { trig = b.getAttribute('data-ch-t'); draw(); }); });
      el.querySelectorAll('[data-ch-c]').forEach(function (b) { b.addEventListener('click', function () { cond = b.getAttribute('data-ch-c'); draw(); }); });
      el.querySelectorAll('[data-ch-d]').forEach(function (b) { b.addEventListener('click', function () { displayOpen = b.getAttribute('data-ch-d') === '1'; draw(); }); });
      el.querySelector('#ch-reset').addEventListener('click', function () {
        venue = 'compare'; evt = 'luld'; trig = '15:57'; cond = 'normal'; displayOpen = true; sellMatch = 400; draw();
      });

      var sl = el.querySelector('#ch-s');
      if (sl) {
        sl.addEventListener('input', function () {
          sellMatch = parseInt(sl.value, 10);
          el.querySelector('#ch-sv').textContent = sh(sellMatch);
          el.querySelector('#ch-res').innerHTML = calcResult();
        });
      }

      var svgWrap = el.querySelector('.chart-svg-wrap');
      if (svgWrap && svgWrap.scrollWidth > svgWrap.clientWidth && timeMins[trig] >= 948) {
        svgWrap.scrollLeft = svgWrap.scrollWidth - svgWrap.clientWidth;
      }
    }
    draw();
  }

  /* ========================================================================
     Strict Pedagogical Progression: LAB 01 (Basics) -> LAB 12 (Capstone)
     ======================================================================== */
  window.USCM.LAB_LIST = [
    { id: 'lab-orderbook', num: '01', stage: '기초 · 호가와 가격', tag: 'LAB 01 · 연속매매 기초', title: '가격·시간 우선 체결', desc: '단일 호가창에서 시장가·지정가 IOC·지정가 대기 주문이 가격과 시간 순서대로 체결되는 기본 원리', ref: 'p2-exchanges', render: renderOrderBookLab },
    { id: 'lab-nbbo-tie', num: '02', stage: '기초 · 호가와 가격', tag: 'LAB 02 · 전국 최우선호가', title: '동가일 때 NBBO 대표 시장', desc: '세 거래소가 같은 $100.00을 제시할 때 수량·도착 순서로 공식 대표 시장을 고르는 규칙', ref: 'p3-sip-sor', render: renderNbboTieLab },
    { id: 'lab-sliding', num: '03', stage: '기초 · 호가와 가격', tag: 'LAB 03 · 호가 가격 조정', title: '표시 가격과 내부 가격', desc: '잠김 시장(Locked Market)을 피하기 위해 시세창 가격만 1센트 낮추고 실제 체결가는 유지하는 원리', ref: 'p1-reg-nms', render: renderSlidingLab },
    { id: 'lab-retail', num: '04', stage: '주문 흐름 · 라우팅', tag: 'LAB 04 · 개인 주문 내부화', title: '내부화와 가격 개선 · PFOF', desc: '수수료 0원 개인 주문의 가격 개선, PFOF 분배, 도매상 손익과 독성 주문(Toxic) 분기 체험', ref: 'p3-retail', render: renderRetailLab },
    { id: 'lab-midpoint', num: '05', stage: '주문 흐름 · 라우팅', tag: 'LAB 05 · 다크풀 중간가', title: '중간가와 최소 체결 수량', desc: '다크풀에서 공개 호가의 절반($50.005)으로 조용히 거래하고 소량 정찰 주문을 막는 원리', ref: 'p3-institutional', render: renderMidpointLab },
    { id: 'lab-sor-iso', num: '06', stage: '주문 흐름 · 라우팅', tag: 'LAB 06 · 다중 시장 라우팅', title: '세 거래소 동시 주문 (ISO)', desc: '한 시장 주문의 병목 vs ISO 동시 분할 격파, Display ISO 선점, 지정가 거래소 선택 비교', ref: 'p3-institutional', render: renderSorIsoLab },
    { id: 'lab-latency', num: '07', stage: '주문 흐름 · 라우팅', tag: 'LAB 07 · 속도 경쟁과 방어', title: 'SIP 지연 vs 감속 코일 방어', desc: '초단타(HFT)의 시간차 공격 원리와 IEX 38마일 코일·AI 랜덤 배치 방어 메커니즘', ref: 'p3-hft', render: renderLatencyLab },
    { id: 'lab-luld', num: '08', stage: '가격안정 · 단일가 경매', tag: 'LAB 08 · 주가 급변동 제동', title: 'LULD 15초 타이머와 5분 정지', desc: '상·하한가 없는 미국 시장의 15초 완충, 5분 정지, 안전 울타리(Collar) 연장, 15:57 예외 체험', ref: 'p4-stabilization', render: renderLuldLab },
    { id: 'lab-nasdaq-cross', num: '09', stage: '가격안정 · 단일가 경매', tag: 'LAB 09 · 단일가 경매 원리', title: '균형가(EP)와 불균형 상쇄', desc: '시가·종가 단일가가 4단계 규칙으로 결정되고 상쇄 주문(IO)이 불균형을 메우는 과정 + 컷오프 시간표', ref: 'p4-nasdaq-auction', render: renderNasdaqCrossLab },
    { id: 'lab-late-limit', num: '10', stage: '가격안정 · 단일가 경매', tag: 'LAB 10 · 늦은 지정가 제한', title: '늦은 LOO · LOC 가격 제한', desc: '개장·마감 직전에 들어온 공격적 지정가 주문을 기준가 한도로 자동 조정하거나 거절하는 장치', ref: 'p4-nasdaq-auction', render: renderLateLimitLab },
    { id: 'lab-nyse-auction', num: '11', stage: '가격안정 · 단일가 경매', tag: 'LAB 11 · NYSE 하이브리드', title: 'D-Order · 균등 배분 · 한·미 비교', desc: 'NYSE 재량 주문 3구간 스텔스, 1/N 균등 배분 vs 한국식 시간 우선 비교, 한·미 경매 동시성 대조', ref: 'p4-nyse-auction', render: renderNyseAuctionLab },
    { id: 'lab-close-halt', num: '12', stage: '가격안정 · 단일가 경매', tag: 'LAB 12 · 2026.12.23 개정', title: '마감 직전 거래정지와 종가', desc: '15:50~16:00 정지 시 Nasdaq 특수 트랙(LULD/Hybrid/표시기간) vs NYSE 16:00 종가 & 오류 교정 시각화', ref: 'p4-nasdaq-auction', render: renderCloseHaltLab }
  ];

  window.USCM.LABS = {};
  window.USCM.LAB_LIST.forEach(function (item) {
    window.USCM.LABS[item.id] = item.render;
  });
})();
