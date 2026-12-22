/* ==========================================================================
   USCapital_YKT — 7 Interactive Matching & Routing Visualization Labs
   100% vanilla JS, classic script, works offline / file:// / GitHub Pages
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

  /* ------------------------------------------------------------------------
     Lab 1: Price Display Sliding (Nasdaq Price to Comply)
     ------------------------------------------------------------------------ */
  function renderSlidingLab(el) {
    var step = 1;
    var states = {
      1: {
        badge: 'STEP 1 · 초기 슬라이딩',
        nbo: '$100.00 (타 거래소 NYSE)',
        working: '$100.00',
        display: '$99.99',
        sip: 'NBB $99.99 × NBO $100.00',
        status: 'warn',
        msg: '전국 NBO가 $100.00일 때 자사(Nasdaq)에 **Post-Only 매수 $100.00** 주문이 유입되었습니다. 그대로 $100.00으로 공개하면 Locked Market(Rule 610(e)) 위반이므로 **실제 매칭가(Working)는 $100.00으로 유지**하고 **외부 공개가(Display)만 $99.99로 1틱 밀어서(Slide-Down)** SIP에 전송합니다.'
      },
      2: {
        badge: 'STEP 2-A · 자사 $100.00 매도 유입',
        nbo: '$100.00 (타 거래소 NYSE)',
        working: '$100.00 → 즉시 체결!',
        display: '체결 후 소멸',
        sip: '체결 테이프: $100.00 (Nasdaq)',
        status: 'ok',
        msg: '외부에는 $99.99로 보이지만, 자사(Nasdaq) 내부 매칭 엔진은 Working Price를 **$100.00**으로 관리하고 있습니다. 자사에 **$100.00 매도 주문**이 들어오면 Slid 상태였던 Post-Only 매수 $100.00 주문과 **즉시 $100.00에 체결**됩니다.'
      },
      3: {
        badge: 'STEP 2-B · 원상복구 (Unsliding)',
        nbo: '$100.01 (상승 갱신)',
        working: '$100.00',
        display: '$100.00 (재게시)',
        sip: 'NBB $100.00 × NBO $100.01',
        status: 'accent',
        msg: '타 거래소 NBO가 **$100.01**로 올라가며 잠김(Lock) 위험이 해소되자, Nasdaq 엔진은 Slide-Down 처리했던 매수 주문의 외부 공개가를 **다시 $100.00으로 원상복구(Unsliding / Re-pricing)**하여 SIP에 수정 전송합니다.'
      }
    };

    function draw() {
      var st = states[step];
      el.innerHTML =
        '<div class="lab-frame">' +
          '<div class="lab-frame-head">' +
            '<div class="lab-frame-title"><span class="lab-pill">LAB 1</span>Price Display Sliding 시뮬레이터 (Nasdaq Price to Comply)</div>' +
            '<span class="status-chip ' + (st.status === 'ok' ? 'allow' : 'cond') + '">' + esc(st.badge) + '</span>' +
          '</div>' +
          '<div class="lab-frame-body">' +
            '<p class="lab-desc">Rule 610(e)(Locked/Crossed 방지)와 Rule 611을 준수하기 위해 실제 매칭가(Working/Ranked)와 외부 공개가(Display)를 이원화하는 과정을 단계별로 확인하세요.</p>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn ' + (step === 1 ? 'active' : '') + '" data-sl-step="1">1. 초기 슬라이딩 ($100→$99.99)</button>' +
              '<button type="button" class="lab-btn ' + (step === 2 ? 'active' : '') + '" data-sl-step="2">2-A. 자사 $100 매도 유입</button>' +
              '<button type="button" class="lab-btn ' + (step === 3 ? 'active' : '') + '" data-sl-step="3">2-B. NBO $100.01 원상복구</button>' +
            '</div>' +
            '<div class="lab-panel-grid cols-3">' +
              '<div class="lab-panel"><div class="lab-panel-label">타 시장 NBO</div><div class="lab-big-val">' + esc(st.nbo.split(' ')[0]) + '</div><div class="lab-small">' + esc(st.nbo.slice(st.nbo.indexOf(' ') + 1)) + '</div></div>' +
              '<div class="lab-panel accent"><div class="lab-panel-label">내부 Working/Ranked 가격</div><div class="lab-big-val">' + esc(st.working) + '</div><div class="lab-small">매칭 엔진 내부 실제 우선순위</div></div>' +
              '<div class="lab-panel ' + (step === 1 ? 'warn' : (step === 2 ? 'ok' : 'accent')) + '"><div class="lab-panel-label">SIP Display 공개 가격</div><div class="lab-big-val">' + esc(st.display) + '</div><div class="lab-small">' + esc(st.sip) + '</div></div>' +
            '</div>' +
            '<div class="lab-note ' + (st.status === 'ok' ? 'ok' : (st.status === 'warn' ? 'warn' : '')) + '">' + st.msg.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') + '</div>' +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-sl-step]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          step = Number(btn.getAttribute('data-sl-step'));
          draw();
        });
      });
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     Lab 2: Retail Flow Toxicity Scoring & Spread Sharing Visualizer
     ------------------------------------------------------------------------ */
  function renderRetailLab(el) {
    var scenario = 'clean';
    var execPrice = 50.025; // exact PDF example

    function draw() {
      var isClean = scenario === 'clean';
      var nbb = 50.00;
      var nbo = 50.04;
      var mid = 50.02;
      var pi = +(nbo - execPrice).toFixed(4);
      var edge = +(execPrice - mid).toFixed(4);
      var pfof = +(Math.min(Math.max(edge * 0.30, 0), edge)).toFixed(4);
      // Match exact PDF example at 50.025: pi=0.015, edge=0.005, pfof=0.0015, net=0.0035
      var net = +(edge - pfof).toFixed(4);
      var total = 0.02; // half-spread NBO - mid
      var piPct = Math.max(0, Math.min(100, (pi / total) * 100));
      var pfofPct = Math.max(0, Math.min(100, (pfof / total) * 100));
      var netPct = Math.max(0, 100 - piPct - pfofPct);
      var effSpread = +(2 * (execPrice - mid)).toFixed(4);

      var toxScore = isClean ? 18 : 89;
      var toxColor = isClean ? 'var(--ok)' : 'var(--danger)';

      el.innerHTML =
        '<div class="lab-frame">' +
          '<div class="lab-frame-head">' +
            '<div class="lab-frame-title"><span class="lab-pill">LAB 2</span>Retail Flow 독성 평가 &amp; Spread Sharing 분배기</div>' +
            '<span class="status-chip ' + (isClean ? 'allow' : 'deny') + '">' + (isClean ? 'Clean Flow → 내부화' : 'Toxic Flow → 외부화') + '</span>' +
          '</div>' +
          '<div class="lab-frame-body">' +
            '<p class="lab-desc">NBBO가 <strong>$50.00 × $50.04</strong>(스프레드 4¢, 중간가 $50.02)일 때 Wholesaler의 독성 평가와 Spread Sharing 수익 분배(PDF p.47~50 예시)를 실험해 보세요.</p>' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn ' + (isClean ? 'active' : '') + '" data-rt-sc="clean">조건 A: Clean Flow (100주 · 선물 무관)</button>' +
              '<button type="button" class="lab-btn ' + (!isClean ? 'active' : '') + '" data-rt-sc="toxic">조건 B: Toxic Flow (5,000주 · E-mini 급등)</button>' +
            '</div>' +
            '<div class="lab-panel" style="margin-bottom:14px">' +
              '<div class="slider-head"><span>독성 평가 점수 (Toxicity Score)</span><span style="font-family:var(--font-mono);color:' + toxColor + '">' + toxScore + ' / 100 (' + (isClean ? '안전 · 즉시 내부화' : '위험 · 역선택 회피') + ')</span></div>' +
              '<div class="venue-bar-track"><div class="venue-bar-fill" style="width:' + toxScore + '%;background:' + toxColor + '"></div></div>' +
              '<div class="lab-small">' + (isClean ? '주문 크기: 100주(Odd/Round 소액) · CME E-mini 선물 모멘텀: 중립/하락 → 자체 장부 1:1 흡수' : '주문 크기: 5,000주 이상 대형 · CME E-mini 선물 급등 동조 → 정보성/알고리즘 파편 의심 → 거부 또는 Lit 거래소 라우팅') + '</div>' +
            '</div>' +
            (isClean ?
              '<div class="slider-row">' +
                '<div class="slider-head"><span>체결 가격 슬라이더 (기본값: PDF 예시 $50.025)</span><span style="font-family:var(--font-mono);color:var(--accent)">$' + execPrice.toFixed(3) + '</span></div>' +
                '<input type="range" id="rt-price-slider" min="50.020" max="50.039" step="0.001" value="' + execPrice.toFixed(3) + '">' +
                '<div class="slider-ticks"><span>$50.020 (중간가)</span><span>$50.025 (PDF 예시)</span><span>$50.030</span><span>$50.039 (NBO 직전)</span></div>' +
              '</div>' +
              '<div class="lab-panel-label">반쪽 스프레드($0.020) 분배 구조 (주당 기준)</div>' +
              '<div class="stack-bar">' +
                '<div class="stack-seg" style="width:' + piPct.toFixed(1) + '%;background:var(--c-2)">' + (piPct > 14 ? '고객 ' + pi.toFixed(3) : '') + '</div>' +
                '<div class="stack-seg" style="width:' + pfofPct.toFixed(1) + '%;background:var(--c-3)">' + (pfofPct > 12 ? 'PFOF' : '') + '</div>' +
                '<div class="stack-seg" style="width:' + netPct.toFixed(1) + '%;background:var(--c-1)">' + (netPct > 14 ? '순마진 ' + net.toFixed(4) : '') + '</div>' +
              '</div>' +
              '<div class="lab-panel-grid cols-3">' +
                '<div class="lab-panel ok"><div class="lab-panel-label">고객 가격 개선 (PI)</div><div class="lab-big-val">$' + pi.toFixed(4) + '</div><div class="lab-small">NBO($50.04) 대비 절감액 · 유효 스프레드: $' + effSpread.toFixed(4) + '</div></div>' +
                '<div class="lab-panel warn"><div class="lab-panel-label">브로커 PFOF (마진의 30%)</div><div class="lab-big-val">$' + pfof.toFixed(4) + '</div><div class="lab-small">Zero Commission 원천 · Rule 606 분기 공시</div></div>' +
                '<div class="lab-panel accent"><div class="lab-panel-label">Wholesaler 순마진</div><div class="lab-big-val">$' + net.toFixed(4) + '</div><div class="lab-small">이론 중간가($50.02) 대비 엣지 $' + edge.toFixed(4) + '</div></div>' +
              '</div>' +
              '<div class="lab-note ok"><strong>체결 후 3단계 처리:</strong> ① <strong>FINRA TRF</strong> 보고(법정 10초, 실제 <strong>1~2ms</strong>, Venue Code <code>D</code>) → ② <strong>SIP 배포</strong>: <code>$' + execPrice.toFixed(3) + ' (거래소: D)</code> → ③ 별도 경로로 <strong>NSCC</strong> 청산/결제(T+1).</div>'
              :
              '<div class="lab-panel-grid">' +
                '<div class="lab-panel danger"><div class="lab-panel-label">Wholesaler 조치</div><div class="lab-big-val">주문 거부 / Lit 라우팅</div><div class="lab-small">선물 급등과 맞물린 대량 매수는 정보성 주문 가능성이 높아 내부화 시 역선택 손실 위험 급증</div></div>' +
                '<div class="lab-panel warn"><div class="lab-panel-label">시장 미시구조 영향</div><div class="lab-big-val">Lit 호가장 독성 오염</div><div class="lab-small">Clean Flow는 내부화되고 Toxic Flow만 Lit 거래소로 유출되면 Lit MM이 스프레드를 방어적으로 확대하고 호가 깊이를 축소</div></div>' +
              '</div>' +
              '<div class="lab-note danger"><strong>한국 비교:</strong> 한국은 Wholesaler 내부화·PFOF가 불허되므로 모든 개인 주문이 KRX/NXT 장내 오더북에서 단일 경합합니다.</div>'
            ) +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-rt-sc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          scenario = btn.getAttribute('data-rt-sc');
          draw();
        });
      });
      var slider = el.querySelector('#rt-price-slider');
      if (slider) {
        slider.addEventListener('change', function () {
          execPrice = parseFloat(slider.value);
          draw();
        });
        slider.addEventListener('input', function () {
          execPrice = parseFloat(slider.value);
          var lbl = slider.parentNode.querySelector('.slider-head span:last-child');
          if (lbl) lbl.textContent = '$' + execPrice.toFixed(3);
        });
      }
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     Lab 3: SOR Waterfall + ISO Simultaneous Sweep (3,000주) + Maker Score
     ------------------------------------------------------------------------ */
  function renderSorIsoLab(el) {
    var tab = 'taker';
    var takerMode = 'iso-ioc';
    var makerCase = 'same';

    function draw() {
      var body = '';
      if (tab === 'taker') {
        var isNormal = takerMode === 'normal';
        var isDisplay = takerMode === 'display-iso';
        body =
          '<p class="lab-desc">투자자가 <strong>$100.02 한도 총 3,000주</strong> 즉시 매수할 때, 3개 거래소 오더북 상황에 따른 일반 주문 vs. ISO 동시 격파(PDF p.56)를 비교합니다.</p>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn ' + (takerMode === 'normal' ? 'active' : '') + '" data-tk="normal">일반 주문 (Rule 611 병목)</button>' +
            '<button type="button" class="lab-btn ' + (takerMode === 'iso-ioc' ? 'active' : '') + '" data-tk="iso-ioc">ISO IOC (동시 격파 · 3,000주)</button>' +
            '<button type="button" class="lab-btn ' + (takerMode === 'display-iso' ? 'active' : '') + '" data-tk="display-iso">Display ISO (Locked 우회 게시)</button>' +
          '</div>' +
          '<div class="lab-panel-grid cols-3">' +
            '<div class="lab-panel"><div class="lab-panel-label">Nasdaq (XNAS · Maker-Taker)</div>' +
              '<div class="book-row ' + (isNormal ? 'hit' : 'hit') + '"><span>$100.01</span><span>500주 ' + (isNormal ? '→ 1차 체결' : '→ 동시 격파') + '</span></div>' +
              '<div class="book-row ' + (isNormal ? 'blocked' : 'hit') + '"><span>$100.02</span><span>1,000주 ' + (isNormal ? '⛔ 병목/대기' : '→ 즉시 체결') + '</span></div>' +
            '</div>' +
            '<div class="lab-panel"><div class="lab-panel-label">NYSE (XNYS · Maker-Taker)</div>' +
              '<div class="book-row hit"><span>$100.01</span><span>300주 ' + (isNormal ? '→ 라우팅 대기' : '→ ISO 동시') + '</span></div>' +
              '<div class="book-row ' + (isNormal ? 'blocked' : 'hit') + '"><span>$100.02</span><span>2,000주 ' + (isNormal ? '⛔ 후퇴 위험' : '→ 1,000주 체결') + '</span></div>' +
            '</div>' +
            '<div class="lab-panel"><div class="lab-panel-label">Cboe BZX (BATS · Maker-Taker)</div>' +
              '<div class="book-row hit"><span>$100.01</span><span>200주 ' + (isNormal ? '→ 라우팅 대기' : '→ ISO 동시') + '</span></div>' +
              '<div class="book-row"><span>$100.02</span><span>0주</span></div>' +
            '</div>' +
          '</div>' +
          (isNormal ?
            '<div class="lab-note danger"><strong>일반 주문 병목:</strong> Nasdaq에서 $100.01 500주 체결 후 남은 수량을 바로 $100.02에 체결하면 NYSE($100.01, 300주) 및 Cboe($100.01, 200주) <strong>Trade-through 위반</strong>이 됩니다. 엔진이 체결을 멈추고 라우팅/리프라이싱하는 사이 MM이 호가를 뒤로 물릴 수 있습니다.</div>'
            :
            (isDisplay ?
              '<div class="lab-note warn"><strong>Display ISO (ISO Day / Post-Only ISO):</strong> 타 거래소 동일 가격대($100.01) 보호호가를 소진시키는 ISO를 쏘는 동시에, 대상 거래소에는 <strong>$100.02 지정가를 Locked/Crossed 규제(Rule 610(e)) 없이 즉시 최우선 큐로 Display 게시</strong>합니다.</div>'
              :
              '<div class="lab-note ok"><strong>ISO IOC 동시 격파 (Latency Floor / Pacing 동기화):</strong> SOR이 데이터센터별 물리 지연을 계산해 정확히 같은 시각 도달하도록 분할 발송합니다. Nasdaq(500+1,000주), NYSE(300+1,000주), Cboe(200주) = <strong>총 3,000주 즉시 체결 완료!</strong> (Trade-through 책임은 발주 증권사 100% 귀속, FINRA CAT 마이크로초 대조 검증).</div>'
            )
          ) +
          '<div class="lab-panel" style="margin-top:12px"><div class="lab-panel-label">참고: Taker Lit Sweep 비용 우선순위 (Dark-First 잔량 발생 시)</div><div class="lab-small"><strong>1순위 인버티드 거래소</strong> (BX/BYX/EDGA · Taker 리베이트 수취) → <strong>2순위 플랫 피 거래소</strong> (IEX · 저가 고정 $0.0009) → <strong>3순위 메이커-테이커</strong> (Nasdaq/NYSE · 법정 최고 Take Fee ~$0.0030)</div></div>';
      } else {
        var cases = {
          same: {
            note: '자방 NBBO와 동일 가격: **큐 포지션(대기 수량)**이 결정적입니다. 인버티드 거래소는 수수료를 내야 해서 대기열이 짧고 Taker 유입 확률이 높아 Routing Score가 높게 산출될 수 있습니다.',
            venues: [
              { name: 'Nasdaq BX (Inverted)', queue: 20, fill: 88, adv: 18, fee: 22, color: 'var(--c-2)' },
              { name: 'IEX (Flat-Fee)', queue: 45, fill: 68, adv: 10, fee: 12, color: 'var(--c-3)' },
              { name: 'Nasdaq (Maker-Taker)', queue: 92, fill: 42, adv: 25, fee: -18, color: 'var(--c-1)' }
            ]
          },
          better: {
            note: '자방 NBBO보다 우선 가격(새 단독 NBBO 형성): **큐 포지션을 고려할 필요 없음**! 신규 호가 유입속도·수수료·기회비용만으로 최적 거래소를 선정합니다.',
            venues: [
              { name: 'Nasdaq BX (Inverted)', queue: 0, fill: 94, adv: 20, fee: 22, color: 'var(--c-2)' },
              { name: 'IEX (Flat-Fee)', queue: 0, fill: 78, adv: 8, fee: 10, color: 'var(--c-3)' },
              { name: 'Nasdaq (Maker-Taker)', queue: 0, fill: 75, adv: 16, fee: -18, color: 'var(--c-1)' }
            ]
          },
          worse: {
            note: '자방 NBBO보다 열위 가격: 단기 체결 확률이 낮으므로 **나중에 체결될 때 리베이트를 가장 많이 주는 거래소(Maker-Taker)**에 거치하는 전략을 주로 사용합니다.',
            venues: [
              { name: 'Nasdaq (Maker-Taker)', queue: 65, fill: 28, adv: 8, fee: -26, color: 'var(--c-1)' },
              { name: 'IEX (Flat-Fee)', queue: 30, fill: 18, adv: 6, fee: 9, color: 'var(--c-3)' },
              { name: 'Nasdaq BX (Inverted)', queue: 10, fill: 22, adv: 10, fee: 20, color: 'var(--c-2)' }
            ]
          }
        };
        var c = cases[makerCase];
        var rowsHtml = c.venues.map(function (v) {
          var score = Math.round(v.fill - v.adv - v.fee);
          return '<div class="lab-panel">' +
            '<div class="lab-panel-label">' + esc(v.name) + '</div>' +
            '<div class="lab-big-val">Score: ' + score + '</div>' +
            '<div class="venue-bar-track"><div class="venue-bar-fill" style="width:' + Math.max(8, Math.min(100, score)) + '%;background:' + v.color + '"></div></div>' +
            '<div class="lab-small">대기열: ' + (v.queue === 0 ? '없음(단독)' : v.queue + '%') + ' · 체결확률: ' + v.fill + ' · 역선택: −' + v.adv + ' · 비용(리베이트 음수): ' + (v.fee > 0 ? '−' + v.fee : '+' + Math.abs(v.fee)) + '</div>' +
          '</div>';
        }).join('');

        body =
          '<p class="lab-desc">공식: <code>Routing Score = Fill Probability − Adverse Selection Risk − Execution Cost</code> (개념 예시 지표)</p>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn ' + (makerCase === 'same' ? 'active' : '') + '" data-mk="same">자방 NBBO와 동일 가격</button>' +
            '<button type="button" class="lab-btn ' + (makerCase === 'better' ? 'active' : '') + '" data-mk="better">자방 NBBO보다 우선 가격</button>' +
            '<button type="button" class="lab-btn ' + (makerCase === 'worse' ? 'active' : '') + '" data-mk="worse">자방 NBBO보다 열위 가격</button>' +
          '</div>' +
          '<div class="lab-panel-grid cols-3">' + rowsHtml + '</div>' +
          '<div class="lab-note">' + c.note.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>') + '</div>';
      }

      el.innerHTML =
        '<div class="lab-frame">' +
          '<div class="lab-frame-head">' +
            '<div class="lab-frame-title"><span class="lab-pill">LAB 3</span>SOR Waterfall · ISO 동시 격파 · Maker Routing Score</div>' +
          '</div>' +
          '<div class="lab-frame-body">' +
            '<div class="lab-subtabs">' +
              '<button type="button" class="lab-btn ' + (tab === 'taker' ? 'active' : '') + '" data-sor-tab="taker">Taker: 일반 vs. ISO 동시 격파</button>' +
              '<button type="button" class="lab-btn ' + (tab === 'maker' ? 'active' : '') + '" data-sor-tab="maker">Maker: Routing Score 비교</button>' +
            '</div>' +
            body +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-sor-tab]').forEach(function (b) {
        b.addEventListener('click', function () { tab = b.getAttribute('data-sor-tab'); draw(); });
      });
      el.querySelectorAll('[data-tk]').forEach(function (b) {
        b.addEventListener('click', function () { takerMode = b.getAttribute('data-tk'); draw(); });
      });
      el.querySelectorAll('[data-mk]').forEach(function (b) {
        b.addEventListener('click', function () { makerCase = b.getAttribute('data-mk'); draw(); });
      });
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     Lab 4: SIP vs Direct Feed Latency Arbitrage & Defense
     ------------------------------------------------------------------------ */
  function renderLatencyLab(el) {
    var mode = 'attack';
    var data = {
      attack: {
        title: '공격: SIP vs. Direct Feed 지연시간 차익거래 (Sniping Stale Quotes)',
        lanes: [
          { name: 'HFT FPGA (Direct ITCH + 마이크로웨이브)', time: '~수 μs', pct: 22, color: 'var(--c-5)', desc: 'Nasdaq $100→$101 감지 → NYSE에 즉시 ISO 발송' },
          { name: '공적 SIP (17개 거래소 취합·배포)', time: '~수백 μs ~ 수 ms', pct: 95, color: 'var(--c-6)', desc: '일반 브로커·기관은 아직 $100.00을 시장가로 인식' }
        ],
        outcome: 'danger',
        note: '<strong>결과:</strong> HFT가 SIP 시차로 NYSE(Mahwah)에 남아 있던 느린 참여자의 <strong>$100.00 매도 호가(Stale Quote)</strong>를 먼저 낚아채고 Nasdaq에 $101.00으로 되팔아 무위험 차익을 확정합니다.'
      },
      iex: {
        title: '방어 1: IEX 350μs Speed Bump (38마일 광섬유 코일) + CQI',
        lanes: [
          { name: 'HFT 공격 주문 (인입구 350μs 지연 통과)', time: '350μs 대기', pct: 86, color: 'var(--c-5)', desc: '물리적 코일을 지나는 동안 매칭엔진 도달 지연' },
          { name: 'IEX 내부 CQI + Midpoint Peg 재조정', time: '< 50μs 내부 처리', pct: 26, color: 'var(--c-2)', desc: '호가 붕괴 감지 즉시 Midpoint Peg 주문을 1틱 뒤로 피신!' }
        ],
        outcome: 'ok',
        note: '<strong>결과:</strong> HFT 주문이 350μs 코일을 통과해 도착했을 때 이미 기관 Midpoint Peg 주문이 안전한 가격으로 피신 완료되어 <strong>역선택(Adverse Selection) 공격을 무력화</strong>합니다.'
      },
      ic: {
        title: '방어 2: IntelligentCross 랜덤 주기 지연 매칭 (AI Scheduling)',
        lanes: [
          { name: 'MM 취소 호가 (도달 즉시 처리!)', time: '즉시 취소 완료', pct: 32, color: 'var(--c-2)', desc: '취소 패킷은 지연 없이 매칭엔진에서 바로 실행' },
          { name: 'HFT 공격 주문 (랜덤 배치 주기 대기)', time: '수 ms 랜덤 대기', pct: 82, color: 'var(--c-3)', desc: '체결이 다음 랜덤 주기 시점에 실행되므로 취소 선처리' }
        ],
        outcome: 'ok',
        note: '<strong>결과:</strong> 가격 급변 시 HFT 주문이 MM 취소보다 조금 먼저 도착해도 <strong>랜덤 배치 주기 전에 취소 호가가 먼저 처리</strong>되어 MM 역선택 손실을 차단합니다.'
      }
    };

    function draw() {
      var d = data[mode];
      var lanesHtml = d.lanes.map(function (l) {
        return '<div class="race-lane">' +
          '<div class="race-lane-head"><span>' + esc(l.name) + '</span><span style="font-family:var(--font-mono);color:var(--accent)">' + esc(l.time) + '</span></div>' +
          '<div class="race-bar"><div class="race-progress" style="width:' + l.pct + '%;background:' + l.color + '"></div></div>' +
          '<div class="lab-small">' + esc(l.desc) + '</div>' +
        '</div>';
      }).join('');

      el.innerHTML =
        '<div class="lab-frame">' +
          '<div class="lab-frame-head">' +
            '<div class="lab-frame-title"><span class="lab-pill">LAB 4</span>SIP vs. Direct Feed 지연시간 차익거래 &amp; 방어 메커니즘</div>' +
          '</div>' +
          '<div class="lab-frame-body">' +
            '<div class="lab-controls">' +
              '<button type="button" class="lab-btn ' + (mode === 'attack' ? 'active' : '') + '" data-lt="attack">공격: Latency Arbitrage</button>' +
              '<button type="button" class="lab-btn ' + (mode === 'iex' ? 'active' : '') + '" data-lt="iex">방어 1: IEX Speed Bump + CQI</button>' +
              '<button type="button" class="lab-btn ' + (mode === 'ic' ? 'active' : '') + '" data-lt="ic">방어 2: IntelligentCross 랜덤 배치</button>' +
            '</div>' +
            '<div class="lab-panel-label" style="margin-bottom:8px">' + esc(d.title) + '</div>' +
            '<div class="race-track">' + lanesHtml + '</div>' +
            '<div class="lab-note ' + d.outcome + '">' + d.note + '</div>' +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-lt]').forEach(function (b) {
        b.addEventListener('click', function () { mode = b.getAttribute('data-lt'); draw(); });
      });
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     Lab 5: LULD Dynamic Band & 15s Limit State -> 5m Pause Simulator
     ------------------------------------------------------------------------ */
  function renderLuldLab(el) {
    var sc = 'recover';
    var scenarios = {
      recover: {
        label: '시나리오 1: 15초 내 정상 복귀',
        pts: '20,115 95,112 165,98 220,56 290,56 350,82 430,96 540,104 650,100',
        status: 'allow',
        badge: 'Trading Pause 미발동',
        primary: '연속매매 정상 지속',
        away: '연속매매 정상 지속',
        note: 'NBB가 상한 밴드($105.00)에 도달해 <strong>Limit State</strong>가 시작되었으나, <strong>15초 이내(9초 시점)</strong>에 매도 호가가 유입되어 밴드 내부로 복귀했습니다. Pause 없이 정상 거래가 이어집니다.'
      },
      pause: {
        label: '시나리오 2: 15초 지속 → 5분 Pause',
        pts: '20,115 95,110 155,56 260,56 390,56 510,56 600,48 660,50',
        status: 'deny',
        badge: '5분 Trading Pause 발동',
        primary: 'Reopening Auction 호가 접수 (5분)',
        away: '거래 전면 중단 (취소만 허용)',
        note: 'Limit State가 <strong>15초 연속 지속</strong>되어 주상장거래소가 전 시장에 <strong>5분간 Trading Pause</strong>를 선언했습니다. 상장거래소 재개 단일가 체결가($106.50) 확정 및 신규 LULD 밴드 공표 후 전 시장 재개됩니다.'
      },
      extend: {
        label: '시나리오 3: Collar 이탈 → 5분 연장',
        pts: '20,118 90,115 140,164 250,164 380,164 510,164 620,175 660,172',
        status: 'deny',
        badge: 'Pause 5분 추가 연장 (총 10분)',
        primary: 'Auction Collar 이탈 → 5분 연장',
        away: '연장 기간 동안 계속 거래 중단',
        note: '5분 경과 시점의 잠정 재개 가격이 <strong>Auction Collar</strong>를 벗어나거나 불균형이 해소되지 않으면 상장거래소가 <strong>5분 단위로 정지 및 경매를 추가 연장(Extension)</strong>합니다.'
      },
      close: {
        label: '시나리오 4: 15:57 발동 → 종가 병합',
        pts: '20,112 100,108 180,56 280,56 440,56 560,56 650,42',
        status: 'cond',
        badge: '16:02 종가 경매 병합 종료',
        primary: 'Closing Auction과 병합 → 16:02 단일가',
        away: '정규장 재개 없이 애프터마켓 전환',
        note: '장 마감 10분 전(<strong>15:50~16:00 ET</strong>) 구간인 15:57에 LULD Pause가 발동하면 별도 장중 재개 없이 <strong>종가 경매와 병합</strong>되어 <strong>16:02</strong>까지 연장 체결 후 공식 종가를 확정합니다.'
      }
    };

    function draw() {
      var s = scenarios[sc];
      el.innerHTML =
        '<div class="lab-frame">' +
          '<div class="lab-frame-head">' +
            '<div class="lab-frame-title"><span class="lab-pill">LAB 5</span>LULD 동적 가격밴드 · 15초 Limit State · 5분 Pause 시뮬레이터</div>' +
            '<span class="status-chip ' + s.status + '">' + esc(s.badge) + '</span>' +
          '</div>' +
          '<div class="lab-frame-body">' +
            '<p class="lab-desc">직전 5분 적격 체결 평균 기준가 <strong>$100.00</strong> · 상한 밴드(Upper) <strong>$105.00</strong> · 하한 밴드(Lower) <strong>$95.00</strong> (Tier 1 예시 5%).</p>' +
            '<div class="lab-controls">' +
              Object.keys(scenarios).map(function (k) {
                return '<button type="button" class="lab-btn ' + (sc === k ? 'active' : '') + '" data-lu="' + k + '">' + esc(scenarios[k].label) + '</button>';
              }).join('') +
            '</div>' +
            '<div class="chart-svg-wrap" style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:10px;padding:10px;margin-bottom:12px">' +
              '<svg viewBox="0 0 680 205" role="img" aria-label="LULD 가격 밴드 시뮬레이션">' +
                '<rect x="20" y="56" width="640" height="108" fill="var(--accent-soft)" opacity="0.5" />' +
                '<line x1="20" y1="56" x2="660" y2="56" stroke="var(--danger)" stroke-width="2" stroke-dasharray="6 4" />' +
                '<text x="24" y="49" fill="var(--danger)" font-size="11" font-family="var(--font-mono)" font-weight="700">Upper Band $105.00 (Limit-Up)</text>' +
                '<line x1="20" y1="110" x2="660" y2="110" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3 3" />' +
                '<text x="24" y="105" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-mono)">Reference Price $100.00</text>' +
                '<line x1="20" y1="164" x2="660" y2="164" stroke="var(--danger)" stroke-width="2" stroke-dasharray="6 4" />' +
                '<text x="24" y="180" fill="var(--danger)" font-size="11" font-family="var(--font-mono)" font-weight="700">Lower Band $95.00 (Limit-Down)</text>' +
                '<polyline fill="none" stroke="var(--c-1)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + s.pts + '" />' +
              '</svg>' +
            '</div>' +
            '<div class="lab-panel-grid">' +
              '<div class="lab-panel"><div class="lab-panel-label">주상장 거래소 (Primary Listing)</div><div class="lab-small"><strong>' + esc(s.primary) + '</strong></div></div>' +
              '<div class="lab-panel"><div class="lab-panel-label">비상장 정규거래소 &amp; ATS</div><div class="lab-small"><strong>' + esc(s.away) + '</strong></div></div>' +
            '</div>' +
            '<div class="lab-note ' + (s.status === 'allow' ? 'ok' : (s.status === 'deny' ? 'danger' : 'warn')) + '">' + s.note + '</div>' +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-lu]').forEach(function (b) {
        b.addEventListener('click', function () { sc = b.getAttribute('data-lu'); draw(); });
      });
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     Lab 6: Nasdaq Cross (EP 4-Step + IO, Late LOO/LOC Sliding, Timeline)
     ------------------------------------------------------------------------ */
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
      { t: '04:00 ~', open: '사전 호가 접수 (NOII 미공개)', close: '사전 호가 접수 (NOII 미공개)', m: ['허용', 'allow'], l: ['허용', 'allow'], io: ['허용', 'allow'] },
      { t: '15:50 (Open 09:25)', open: 'NOII 송출 개시 (정정/취소 허용)', close: 'NOII 송출 + 정정/취소 Lock-in', m: ['신규만', 'cond'], l: ['신규만', 'cond'], io: ['신규만', 'cond'] },
      { t: '15:55 (Open 09:28)', open: 'MOO 차단 + Late LOO Sliding', close: 'MOC 차단 + Late LOC Sliding', m: ['전면금지', 'deny'], l: ['Sliding 신규', 'cond'], io: ['신규만', 'cond'] },
      { t: '15:58 (Open 09:29:30)', open: 'LOO 차단 + OIO 반대방향만', close: 'LOC 차단 + CIO 반대방향만', m: ['전면금지', 'deny'], l: ['전면금지', 'deny'], io: ['상쇄 방향만', 'cond'] },
      { t: '16:00 (Open 09:30)', open: 'Opening Cross (NOOP)', close: 'Closing Cross (NOCP)', m: ['일괄 체결', 'allow'], l: ['일괄 체결', 'allow'], io: ['불균형 상쇄', 'allow'] }
    ];

    function draw() {
      var body = '';
      if (tab === 'ep') {
        var epMsgs = {
          1: '<strong>Step 1 (최대 체결 가능 수량):</strong> 후보 가격 중 <code>$100.00</code>이 체결 가능 수량 <strong>90,000주</strong>로 최대치입니다.',
          2: '<strong>Step 2 (불균형 최소화):</strong> 체결 후 남는 불균형은 매도 우위(Sell Imbalance) <strong>20,000주</strong>입니다.',
          3: '<strong>Step 3~4 (방향/Benchmark):</strong> 복수 후보가 있을 경우 매수 우위는 높은 가격, 매도 우위는 낮은 가격 → 그래도 복수면 Benchmark(Opening: Prev Close / Closing: Last Sale) 최단 거리 선택 → 최종 <strong>EP = $100.00</strong>.',
          4: '<strong>Step 5 (IO 체결 — PDF p.83 예시):</strong> EP 결정에 참여하지 않았던 매수 IO 중 지정가 <code>≥ $100.00</code>만 선별해 가격-시간 우선순위로 정렬 → <strong>Sell Imbalance 20,000주 범위 내 체결</strong>(잔량은 자동 취소).'
        };
        body =
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn ' + (epStep === 1 ? 'active' : '') + '" data-ep="1">Step 1: 최대 체결</button>' +
            '<button type="button" class="lab-btn ' + (epStep === 2 ? 'active' : '') + '" data-ep="2">Step 2: 불균형 최소</button>' +
            '<button type="button" class="lab-btn ' + (epStep === 3 ? 'active' : '') + '" data-ep="3">Step 3~4: EP 확정</button>' +
            '<button type="button" class="lab-btn ' + (epStep === 4 ? 'active' : '') + '" data-ep="4">Step 5: IO 상쇄 (20,000주)</button>' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>후보 가격</th><th>누적 매수</th><th>누적 매도</th><th>체결 가능 수량</th><th>잔여 불균형</th></tr></thead><tbody>' +
            epRows.map(function (r) {
              var hi = r.p === '$100.00';
              return '<tr style="' + (hi ? 'background:var(--ok-bg);font-weight:700' : '') + '"><td>' + r.p + (hi && epStep >= 3 ? ' ★ EP' : '') + '</td><td>' + fmtNum(r.cumBuy) + '</td><td>' + fmtNum(r.cumSell) + '</td><td>' + fmtNum(r.match) + '</td><td>' + r.imb + (hi && epStep === 4 ? ' → IO 20,000 상쇄=0' : '') + '</td></tr>';
            }).join('') +
          '</tbody></table></div>' +
          '<div class="lab-note ' + (epStep >= 3 ? 'ok' : '') + '">' + epMsgs[epStep] + '</div>';
      } else if (tab === 'slide') {
        var cap = Math.max(slideAsk, slideRef);
        var floor = Math.min(slideBid, slideRef);
        var resultPrice = slideSide === 'buy' ? Math.min(slidePrice, cap) : Math.max(slidePrice, floor);
        var wasSlid = Math.abs(resultPrice - slidePrice) > 0.0001;
        body =
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn ' + (slideMode === 'open' ? 'active' : '') + '" data-sm="open">Opening Late LOO (Prev Close)</button>' +
            '<button type="button" class="lab-btn ' + (slideMode === 'close' ? 'active' : '') + '" data-sm="close">Closing Late LOC (Last Sale)</button>' +
            '<button type="button" class="lab-btn ' + (slideSide === 'buy' ? 'active' : '') + '" data-ss="buy">매수 (Buy)</button>' +
            '<button type="button" class="lab-btn ' + (slideSide === 'sell' ? 'active' : '') + '" data-ss="sell">매도 (Sell)</button>' +
          '</div>' +
          '<div class="input-grid">' +
            '<div class="field-group"><label>주문 가격 ($)</label><input type="number" step="0.05" id="nc-ord" value="' + slidePrice.toFixed(2) + '"></div>' +
            '<div class="field-group"><label>Best Bid ($)</label><input type="number" step="0.05" id="nc-bid" value="' + slideBid.toFixed(2) + '"></div>' +
            '<div class="field-group"><label>Best Offer ($)</label><input type="number" step="0.05" id="nc-ask" value="' + slideAsk.toFixed(2) + '"></div>' +
            '<div class="field-group"><label>' + (slideMode === 'open' ? 'Previous Close ($)' : 'Last Sale Price ($)') + '</label><input type="number" step="0.05" id="nc-ref" value="' + slideRef.toFixed(2) + '"></div>' +
          '</div>' +
          '<div class="lab-panel-grid cols-3">' +
            '<div class="lab-panel"><div class="lab-panel-label">' + (slideSide === 'buy' ? '상한 Reference (Max[BO,Ref])' : '하한 Reference (Min[BB,Ref])') + '</div><div class="lab-big-val">$' + (slideSide === 'buy' ? cap : floor).toFixed(2) + '</div></div>' +
            '<div class="lab-panel"><div class="lab-panel-label">입력 원 주문가</div><div class="lab-big-val">$' + slidePrice.toFixed(2) + '</div></div>' +
            '<div class="lab-panel ' + (wasSlid ? 'warn' : 'ok') + '"><div class="lab-panel-label">최종 인정 가격</div><div class="lab-big-val">$' + resultPrice.toFixed(2) + '</div><div class="lab-small">' + (wasSlid ? '강제 재조정(Price Sliding) 적용' : '범위 이내 → 원 가격 유지') + '</div></div>' +
          '</div>';
      } else {
        var slot = timeSlots[timeIdx];
        body =
          '<div class="lab-controls">' +
            timeSlots.map(function (s, idx) {
              return '<button type="button" class="lab-btn ' + (timeIdx === idx ? 'active' : '') + '" data-ts="' + idx + '">' + esc(s.t) + '</button>';
            }).join('') +
          '</div>' +
          '<div class="lab-panel-grid cols-3">' +
            '<div class="lab-panel"><div class="lab-panel-label">MOC / MOO</div><div style="margin-top:6px"><span class="status-chip ' + slot.m[1] + '">' + esc(slot.m[0]) + '</span></div></div>' +
            '<div class="lab-panel"><div class="lab-panel-label">LOC / LOO</div><div style="margin-top:6px"><span class="status-chip ' + slot.l[1] + '">' + esc(slot.l[0]) + '</span></div></div>' +
            '<div class="lab-panel"><div class="lab-panel-label">CIO / OIO (Imbalance Only)</div><div style="margin-top:6px"><span class="status-chip ' + slot.io[1] + '">' + esc(slot.io[0]) + '</span></div></div>' +
          '</div>' +
          '<div class="lab-note"><strong>Closing:</strong> ' + esc(slot.close) + ' &nbsp;|&nbsp; <strong>Opening:</strong> ' + esc(slot.open) + '</div>';
      }

      el.innerHTML =
        '<div class="lab-frame">' +
          '<div class="lab-frame-head">' +
            '<div class="lab-frame-title"><span class="lab-pill">LAB 6</span>Nasdaq Cross EP 4단계 · Late Sliding · 컷오프 매트릭스</div>' +
          '</div>' +
          '<div class="lab-frame-body">' +
            '<div class="lab-subtabs">' +
              '<button type="button" class="lab-btn ' + (tab === 'ep' ? 'active' : '') + '" data-nc-tab="ep">EP 4단계 &amp; IO 체결</button>' +
              '<button type="button" class="lab-btn ' + (tab === 'slide' ? 'active' : '') + '" data-nc-tab="slide">Late LOO/LOC Sliding 계산기</button>' +
              '<button type="button" class="lab-btn ' + (tab === 'time' ? 'active' : '') + '" data-nc-tab="time">시간대별 컷오프 매트릭스</button>' +
            '</div>' +
            body +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-nc-tab]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-nc-tab'); draw(); }); });
      el.querySelectorAll('[data-ep]').forEach(function (b) { b.addEventListener('click', function () { epStep = Number(b.getAttribute('data-ep')); draw(); }); });
      el.querySelectorAll('[data-sm]').forEach(function (b) { b.addEventListener('click', function () { slideMode = b.getAttribute('data-sm'); draw(); }); });
      el.querySelectorAll('[data-ss]').forEach(function (b) { b.addEventListener('click', function () { slideSide = b.getAttribute('data-ss'); draw(); }); });
      el.querySelectorAll('[data-ts]').forEach(function (b) { b.addEventListener('click', function () { timeIdx = Number(b.getAttribute('data-ts')); draw(); }); });

      var bindNum = function (id, setter) {
        var inp = el.querySelector(id);
        if (inp) {
          inp.addEventListener('change', function () {
            var v = parseFloat(inp.value);
            if (!isNaN(v)) { setter(v); draw(); }
          });
        }
      };
      bindNum('#nc-ord', function (v) { slidePrice = v; });
      bindNum('#nc-bid', function (v) { slideBid = v; });
      bindNum('#nc-ask', function (v) { slideAsk = v; });
      bindNum('#nc-ref', function (v) { slideRef = v; });
    }
    draw();
  }

  /* ------------------------------------------------------------------------
     Lab 7: NYSE D-Order Stealth + Parity (1/N) Allocation + US vs KR Track
     ------------------------------------------------------------------------ */
  function renderNyseAuctionLab(el) {
    var tab = 'dorder';
    var simPrice = 100.00;
    var imbSide = 'sell'; // sell 60,000 | buy 40,000
    var phase = 'stealth'; // stealth | lockin | final
    var totalShares = 4000;
    var includeDmm = true;

    function draw() {
      var body = '';
      if (tab === 'dorder') {
        var active = 0;
        var zoneText = '';
        var zoneCls = '';
        if (phase === 'stealth') {
          if (simPrice > 100.50) {
            active = 0;
            zoneText = '재량 상한($100.50) 초과 → 체결 풀 및 OIB 집계에서 완전 제외';
            zoneCls = 'danger';
          } else if (simPrice <= 99.50) {
            active = 100000;
            zoneText = '기본 지정가($99.50) 이하 → 일반 매수 LOC처럼 100,000주 전량 무조건 참여';
            zoneCls = 'ok';
          } else if (imbSide === 'sell') {
            active = 60000;
            zoneText = '재량 범위($99.50 < P ≤ $100.50) + Sell Imbalance 60,000주 → 초과 물량 60,000주만 스텔스 동원해 불균형 0으로 해소!';
            zoneCls = 'warn';
          } else {
            active = 0;
            zoneText = '재량 범위 내이나 이미 Buy Imbalance(매수 초과) 상태 → 가격을 더 올리지 않도록 0주 취급!';
            zoneCls = 'accent';
          }
        } else if (phase === 'lockin') {
          active = simPrice <= 100.50 ? 100000 : 0;
          zoneText = '15:59:50 Lock-in! 취소/정정 Reject → 한도 $100.50짜리 확정 지정가(Firm Limit Buy 100,000주)로 승격되어 OIB에 투명 공개(Unmasked)!';
          zoneCls = 'warn';
        } else {
          active = simPrice <= 100.50 ? 100000 : 0;
          zoneText = simPrice <= 100.50
            ? '최종 체결가 $' + simPrice.toFixed(2) + ' ≤ 한도($100.50) → 전량(또는 Parity 배분 수량) 체결 완료!'
            : '최종 체결가 $' + simPrice.toFixed(2) + ' > 한도($100.50) → 미체결 처리 및 즉시 자동 취소(Killed)!';
          zoneCls = simPrice <= 100.50 ? 'ok' : 'danger';
        }

        var markerPct = Math.max(0, Math.min(100, ((simPrice - 98.50) / 3.00) * 100));
        body =
          '<p class="lab-desc">PDF p.93~94 예시: <strong>매수 D-Order 100,000주</strong> (기본 지정가 Floor <strong>$99.50</strong> / 재량 한도 Cap <strong>$100.50</strong>).</p>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn ' + (phase === 'stealth' ? 'active' : '') + '" data-ph="stealth">15:50~15:59:50 (OIB 스텔스)</button>' +
            '<button type="button" class="lab-btn ' + (phase === 'lockin' ? 'active' : '') + '" data-ph="lockin">15:59:50~16:00 (Firm 승격)</button>' +
            '<button type="button" class="lab-btn ' + (phase === 'final' ? 'active' : '') + '" data-ph="final">16:00:00 (최종 체결)</button>' +
            '<button type="button" class="lab-btn ' + (imbSide === 'sell' ? 'active' : '') + '" data-im="sell">매도 초과 60,000주</button>' +
            '<button type="button" class="lab-btn ' + (imbSide === 'buy' ? 'active' : '') + '" data-im="buy">매수 초과 40,000주</button>' +
          '</div>' +
          '<div class="slider-row">' +
            '<div class="slider-head"><span>시뮬레이션 가격 (P)</span><span style="font-family:var(--font-mono);color:var(--accent)">$' + simPrice.toFixed(2) + '</span></div>' +
            '<input type="range" id="ny-price" min="98.50" max="101.50" step="0.10" value="' + simPrice.toFixed(2) + '">' +
            '<div class="ruler-bar">' +
              '<div class="ruler-zone" style="width:33.3%;background:var(--ok-bg);color:var(--ok)">≤ $99.50 전량</div>' +
              '<div class="ruler-zone" style="width:33.3%;background:var(--warn-bg);color:var(--warn)">재량 $99.50~$100.50</div>' +
              '<div class="ruler-zone" style="width:33.4%;background:var(--danger-bg);color:var(--danger)">&gt; $100.50 제외</div>' +
              '<div class="ruler-marker" style="left:' + markerPct.toFixed(1) + '%"></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-panel-grid">' +
            '<div class="lab-panel ' + zoneCls + '"><div class="lab-panel-label">동원 / 참여 수량</div><div class="lab-big-val">' + fmtNum(active) + ' 주</div></div>' +
            '<div class="lab-panel"><div class="lab-panel-label">현재 시장 불균형</div><div class="lab-big-val">' + (imbSide === 'sell' ? 'Sell 60,000주' : 'Buy 40,000주') + '</div></div>' +
          '</div>' +
          '<div class="lab-note ' + (zoneCls === 'ok' ? 'ok' : (zoneCls === 'danger' ? 'danger' : (zoneCls === 'warn' ? 'warn' : ''))) + '">' + esc(zoneText) + '</div>';
      } else if (tab === 'parity') {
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
            for (var k = 0; k < rem; k++) {
              alloc[activeIdx[k]] += 1;
            }
            logs.push('Round ' + round + ': 잔여 ' + rem + '주를 1주씩 순차 배분 완료.');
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

        body =
          '<p class="lab-desc">NYSE는 체결 가격대에서 시간 우선이 아닌 참여 단위별 <strong>1/N Parity 배분</strong>(PDF p.95~96)을 적용합니다. 잉여 물량은 미체결 잔량이 있는 단위에 재분배됩니다.</p>' +
          '<div class="lab-controls">' +
            '<button type="button" class="lab-btn ' + (includeDmm ? 'active' : '') + '" data-dm="on">Manual Open (DMM 포함 · 1/4)</button>' +
            '<button type="button" class="lab-btn ' + (!includeDmm ? 'active' : '') + '" data-dm="off">Direct Open (DMM 제외 · 1/3)</button>' +
            '<label style="font-size:0.82rem;font-weight:700;display:inline-flex;align-items:center;gap:6px">총 체결 수량: <input type="number" id="par-total" step="200" min="400" max="8000" value="' + totalShares + '" style="width:92px;min-height:36px;padding:4px 8px;border:1px solid var(--border-strong);border-radius:7px;background:var(--bg-elevated);font-family:var(--font-mono)"></label>' +
          '</div>' +
          '<div class="table-wrap"><table class="data-table"><thead><tr><th>배분 단위</th><th>주문 수량</th><th>최종 체결 수량</th><th>충족률</th></tr></thead><tbody>' +
            units.map(function (u, i) {
              var pct = Math.round((alloc[i] / u.demand) * 100);
              return '<tr><td>' + esc(u.name) + '</td><td>' + fmtNum(u.demand) + '주</td><td><strong>' + fmtNum(alloc[i]) + '주</strong></td><td>' + pct + '%</td></tr>';
            }).join('') +
          '</tbody></table></div>' +
          '<div class="lab-note">' + logs.map(esc).join('<br>') + '</div>';
      } else {
        body =
          '<p class="lab-desc">시가·종가 단일가 경매 진행 중 타 거래소와 ATS의 접속체결 지속 여부를 한·미 비교합니다(PDF p.76~77).</p>' +
          '<div class="lab-panel-grid">' +
            '<div class="lab-panel accent"><div class="lab-panel-label">미국 시장 (US · Closing 16:00 전후)</div>' +
              '<div class="book-row hit"><span>상장거래소 경매</span><span>MOC/LOC/D-Order 단일가</span></div>' +
              '<div class="book-row hit"><span>상장거래소 접속북</span><span>✅ 16:00까지 지속 체결</span></div>' +
              '<div class="book-row hit"><span>타 거래소·ATS</span><span>✅ 중단 없이 연속 체결</span></div>' +
              '<div class="book-row blocked"><span>MWCB/LULD Halt</span><span>⛔ 전 시장 접속체결 중단</span></div>' +
            '</div>' +
            '<div class="lab-panel danger"><div class="lab-panel-label">한국 시장 (KR · 동시호가 15:20~15:30)</div>' +
              '<div class="book-row hit"><span>KRX 종가 단일가</span><span>동시호가 접수 및 단일가</span></div>' +
              '<div class="book-row blocked"><span>KRX 접속북</span><span>⛔ 전면 중단</span></div>' +
              '<div class="book-row blocked"><span>NXT (ATS)</span><span>⛔ 동시 중단</span></div>' +
              '<div class="book-row blocked"><span>CB / VI 발동</span><span>⛔ 정지 / 2분 단일가</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="lab-note"><strong>왜 미국은 병행할까?</strong> 15:50 불균형(NOII/OIB) 정보 공개 이후 실시간 접속매매에서 반대 포지션을 선매집하고 경매에 IO/CO를 던지는 차익거래 유동성을 끌어들이며, 다중 경쟁 시장으로의 유동성 이탈을 차단하기 위함입니다.</div>';
      }

      el.innerHTML =
        '<div class="lab-frame">' +
          '<div class="lab-frame-head">' +
            '<div class="lab-frame-title"><span class="lab-pill">LAB 7</span>NYSE D-Order 스텔스 · Parity(1/N) · 한·미 경매 동시성</div>' +
          '</div>' +
          '<div class="lab-frame-body">' +
            '<div class="lab-subtabs">' +
              '<button type="button" class="lab-btn ' + (tab === 'dorder' ? 'active' : '') + '" data-ny-tab="dorder">D-Order 3구간 스텔스</button>' +
              '<button type="button" class="lab-btn ' + (tab === 'parity' ? 'active' : '') + '" data-ny-tab="parity">Parity (1/N) 배분</button>' +
              '<button type="button" class="lab-btn ' + (tab === 'conc' ? 'active' : '') + '" data-ny-tab="conc">한·미 경매 동시성 비교</button>' +
            '</div>' +
            body +
          '</div>' +
        '</div>';

      el.querySelectorAll('[data-ny-tab]').forEach(function (b) { b.addEventListener('click', function () { tab = b.getAttribute('data-ny-tab'); draw(); }); });
      el.querySelectorAll('[data-ph]').forEach(function (b) { b.addEventListener('click', function () { phase = b.getAttribute('data-ph'); draw(); }); });
      el.querySelectorAll('[data-im]').forEach(function (b) { b.addEventListener('click', function () { imbSide = b.getAttribute('data-im'); draw(); }); });
      el.querySelectorAll('[data-dm]').forEach(function (b) { b.addEventListener('click', function () { includeDmm = b.getAttribute('data-dm') === 'on'; draw(); }); });
      var ps = el.querySelector('#ny-price');
      if (ps) {
        ps.addEventListener('change', function () { simPrice = parseFloat(ps.value); draw(); });
        ps.addEventListener('input', function () {
          simPrice = parseFloat(ps.value);
          var lbl = ps.parentNode.querySelector('.slider-head span:last-child');
          if (lbl) lbl.textContent = '$' + simPrice.toFixed(2);
          var mk = ps.parentNode.querySelector('.ruler-marker');
          if (mk) mk.style.left = Math.max(0, Math.min(100, ((simPrice - 98.50) / 3.00) * 100)).toFixed(1) + '%';
        });
      }
      var pt = el.querySelector('#par-total');
      if (pt) pt.addEventListener('change', function () {
        var v = parseInt(pt.value, 10);
        if (!isNaN(v) && v > 0) { totalShares = Math.min(8000, Math.max(400, v)); draw(); }
      });
    }
    draw();
  }

  window.USCM.LAB_LIST = [
    { id: 'lab-sliding', tag: 'LAB 1 · RULE 611', title: 'Price Display Sliding', desc: 'Working 가격과 SIP Display 가격 이원화(초기 슬라이딩·체결·원상복구) 단계별 시뮬레이터', ref: 'p1-reg-nms', render: renderSlidingLab },
    { id: 'lab-retail', tag: 'LAB 2 · RETAIL', title: 'Retail 독성 평가 & Spread Sharing', desc: 'Clean/Toxic Flow 분기, $50.025 가격개선·PFOF·도매상 순마진 슬라이더', ref: 'p3-retail', render: renderRetailLab },
    { id: 'lab-sor-iso', tag: 'LAB 3 · SOR/ISO', title: 'ISO 동시 격파 & Maker Score', desc: '3,000주 3거래소 동시 격파, Display ISO, 그리고 Maker Routing Score 비교', ref: 'p3-institutional', render: renderSorIsoLab },
    { id: 'lab-latency', tag: 'LAB 4 · HFT', title: 'SIP vs. Direct Feed & Speed Bump', desc: '지연시간 차익거래 공격과 IEX 350μs 코일·IntelligentCross 랜덤 배치 방어 비교', ref: 'p3-hft', render: renderLatencyLab },
    { id: 'lab-luld', tag: 'LAB 5 · LULD', title: 'LULD 밴드 · 15초 · 5분 Pause', desc: '정상 복귀, 5분 Pause, Collar 연장, 15:57 종가 병합 4가지 시나리오', ref: 'p4-stabilization', render: renderLuldLab },
    { id: 'lab-nasdaq-cross', tag: 'LAB 6 · NASDAQ', title: 'Nasdaq Cross EP · Sliding · 컷오프', desc: 'EP 4단계 결정·IO 20,000주 상쇄, Late LOO/LOC Sliding 계산기, 컷오프 매트릭스', ref: 'p4-nasdaq-auction', render: renderNasdaqCrossLab },
    { id: 'lab-nyse-auction', tag: 'LAB 7 · NYSE', title: 'NYSE D-Order · Parity · 동시성', desc: 'D-Order 3구간 스텔스 슬라이더, Parity 1/N 배분, 한·미 경매 동시성 타임라인', ref: 'p4-nyse-auction', render: renderNyseAuctionLab }
  ];

  window.USCM.LABS = {};
  window.USCM.LAB_LIST.forEach(function (item) {
    window.USCM.LABS[item.id] = item.render;
  });
})();
