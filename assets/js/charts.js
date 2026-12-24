/* ==========================================================================
   USCapital_YKT — Pure Inline SVG Interactive Charts
   Zero external dependencies (works offline, file://, GitHub Pages)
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

  /* 1. 2024 Exchange Revenue Comparison (Table 2-3 & 2-4) */
  function renderExchangeRevenue(container) {
    var mode = 'consolidated';

    var data = {
      consolidated: {
        title: '2024년 정규 거래소 4사 수익 구조 — 전사 순영업수익 (표 2-3)',
        sub: '대형 3사는 마켓 데이터·파생·SaaS 등 비거래 수익이 절대 비중, IEX는 주식 체결이 약 78%',
        series: [
          { key: 'eq', label: '주식 순거래 체결', color: 'var(--c-1)' },
          { key: 'deriv', label: '파생/선물 순체결', color: 'var(--c-2)' },
          { key: 'data', label: '마켓 데이터 (SIP 포함)', color: 'var(--c-3)' },
          { key: 'conn', label: '접속/코로케이션', color: 'var(--c-4)' },
          { key: 'list', label: '기업 상장 수수료', color: 'var(--c-5)' },
          { key: 'other', label: '비거래 특화(SaaS/FX)', color: 'var(--c-6)' }
        ],
        rows: [
          { name: 'ICE (NYSE)', total: '$9.5~10.0B', vals: [9.5, 21, 24.5, 6.5, 5.5, 22] },
          { name: 'Nasdaq, Inc.', total: '$4.2~4.5B', vals: [21, 10.5, 25.5, 9.5, 10, 17] },
          { name: 'Cboe Global', total: '$1.9~2.1B', vals: [7, 56.5, 16.5, 9.5, 0.3, 7.5] },
          { name: 'IEX', total: '$0.10~0.12B', vals: [77.5, 0, 9, 13.5, 0, 0] }
        ]
      },
      equities: {
        title: '2024년 정규 거래소 4사 수익 구조 — 주식거래소 사업부 (표 2-4)',
        sub: '주식 사업부 기준 대형 3사는 데이터·접속료(~46~65%)와 상장(~18%)이 수익 안정성을 견인',
        series: [
          { key: 'eq', label: '주식 순거래 체결', color: 'var(--c-1)' },
          { key: 'data', label: '자체 마켓 데이터 (SIP 포함)', color: 'var(--c-3)' },
          { key: 'conn', label: '접속료 및 포트', color: 'var(--c-4)' },
          { key: 'list', label: '기업 상장 유지/신규', color: 'var(--c-5)' },
          { key: 'other', label: '인덱스 및 기타', color: 'var(--c-6)' }
        ],
        rows: [
          { name: 'ICE (NYSE 주식)', total: '~$2.8B', vals: [30, 28, 22, 18, 2] },
          { name: 'Nasdaq (주식)', total: '~$2.5B', vals: [36, 29, 17, 18, 0] },
          { name: 'Cboe (주식 4개사)', total: '~$0.42B', vals: [33, 38, 27, 2, 0] },
          { name: 'IEX', total: '~$0.11B', vals: [78, 9, 13, 0, 0] }
        ]
      }
    };

    function draw() {
      var d = data[mode];
      var w = 720;
      var barH = 34;
      var gap = 22;
      var left = 138;
      var right = 92;
      var top = 16;
      var plotW = w - left - right;
      var h = top + d.rows.length * (barH + gap) + 26;

      var bars = '';
      d.rows.forEach(function (row, idx) {
        var y = top + idx * (barH + gap);
        var sum = row.vals.reduce(function (a, b) { return a + b; }, 0) || 100;
        var x = left;
        bars += '<text x="' + (left - 10) + '" y="' + (y + 21) + '" text-anchor="end" fill="var(--text)" font-size="13" font-weight="700">' + esc(row.name) + '</text>';
        bars += '<rect x="' + left + '" y="' + y + '" width="' + plotW + '" height="' + barH + '" rx="6" fill="var(--bg-subtle)" />';
        row.vals.forEach(function (v, sIdx) {
          if (v <= 0) return;
          var segW = (v / sum) * plotW;
          var color = d.series[sIdx].color;
          bars += '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(segW, 1.5).toFixed(1) + '" height="' + barH + '" fill="' + color + '"><title>' + esc(row.name + ' · ' + d.series[sIdx].label + ': 약 ' + v + '%') + '</title></rect>';
          if (segW >= 36) {
            bars += '<text x="' + (x + segW / 2).toFixed(1) + '" y="' + (y + 21) + '" text-anchor="middle" fill="#ffffff" font-size="11" font-family="var(--font-mono)" font-weight="700">' + Math.round(v) + '%</text>';
          }
          x += segW;
        });
        bars += '<text x="' + (left + plotW + 10) + '" y="' + (y + 21) + '" fill="var(--text-muted)" font-size="11.5" font-family="var(--font-mono)" font-weight="700">' + esc(row.total) + '</text>';
      });

      var axisY = top + d.rows.length * (barH + gap);
      [0, 25, 50, 75, 100].forEach(function (p) {
        var gx = left + (p / 100) * plotW;
        bars += '<line x1="' + gx + '" y1="' + top + '" x2="' + gx + '" y2="' + (axisY - gap + 8) + '" stroke="var(--border)" stroke-dasharray="3 3" opacity="0.55" />';
        bars += '<text x="' + gx + '" y="' + (axisY + 12) + '" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-mono)">' + p + '%</text>';
      });

      var legendHtml = d.series.map(function (s) {
        return '<span class="legend-item"><span class="legend-swatch" style="background:' + s.color + '"></span>' + esc(s.label) + '</span>';
      }).join('');

      container.innerHTML =
        '<div class="chart-card">' +
          '<div class="chart-head">' +
            '<div><h4 class="chart-title">' + esc(d.title) + '</h4><p class="chart-sub">' + esc(d.sub) + '</p></div>' +
            '<div class="segmented" role="tablist">' +
              '<button type="button" class="seg-btn ' + (mode === 'consolidated' ? 'active' : '') + '" data-rev-mode="consolidated">전사 순영업수익 (표 2-3)</button>' +
              '<button type="button" class="seg-btn ' + (mode === 'equities' ? 'active' : '') + '" data-rev-mode="equities">주식거래소 사업부 (표 2-4)</button>' +
            '</div>' +
          '</div>' +
          '<div class="chart-svg-wrap"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="2024년 거래소 4사 수익 구조 비교">' + bars + '</svg></div>' +
          '<div class="chart-legend">' + legendHtml + '</div>' +
        '</div>';

      container.querySelectorAll('[data-rev-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          mode = btn.getAttribute('data-rev-mode');
          draw();
        });
      });
    }

    draw();
  }

  /* 2. Market Share Breakdown (Table 2-8 + ATS Top 5 Oligopoly) */
  function renderMarketShare(container) {
    var mode = 'overall';

    function draw() {
      var w = 720;
      var body = '';
      var h = 290;
      var title = '';
      var sub = '';
      var legend = '';

      if (mode === 'overall') {
        title = '미국 주식시장 점유율 현황 — OTC 포함 (표 2-8, 2024~2025년 누적)';
        sub = '장외(OTC 내부화 + ATS) 비중이 약 46~52%로 정규거래소(Lit)와 절반씩 양분';
        var items = [
          { name: 'OTC (Internalization)', label: '35~38%', mid: 36.5, color: 'var(--c-5)' },
          { name: 'NYSE Group (Lit)', label: '18~21%', mid: 19.5, color: 'var(--c-1)' },
          { name: 'Nasdaq Group (Lit)', label: '16~18%', mid: 17.0, color: 'var(--c-2)' },
          { name: 'ATS (약 40여 개)', label: '11~14%', mid: 12.5, color: 'var(--c-3)' },
          { name: 'Cboe Group (Lit)', label: '10~13%', mid: 11.5, color: 'var(--c-4)' },
          { name: 'Independent Lit', label: '5~7%', mid: 6.0, color: 'var(--c-6)' }
        ];
        var left = 185;
        var plotW = 445;
        items.forEach(function (it, i) {
          var y = 20 + i * 40;
          var bw = (it.mid / 42) * plotW;
          body += '<text x="' + (left - 10) + '" y="' + (y + 19) + '" text-anchor="end" fill="var(--text)" font-size="12.5" font-weight="700">' + esc(it.name) + '</text>';
          body += '<rect x="' + left + '" y="' + y + '" width="' + plotW + '" height="26" rx="6" fill="var(--bg-subtle)" />';
          body += '<rect x="' + left + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="26" rx="6" fill="' + it.color + '" />';
          body += '<text x="' + (left + bw + 8).toFixed(1) + '" y="' + (y + 18) + '" fill="var(--text)" font-size="12" font-family="var(--font-mono)" font-weight="700">약 ' + esc(it.label) + '</text>';
        });
        h = 278;
        legend = '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-5)"></span>장외(OTC + ATS): 약 46~52%</span>' +
                 '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-1)"></span>정규거래소(Lit): 약 49~59% (구간 추정 합산)</span>';
      } else {
        title = 'ATS 내부 점유율 — 상위 5개 플랫폼 과점 구조 (전체 약 40여 개)';
        sub = '상위 5~6개 플랫폼이 전체 ATS 거래대금의 50% 이상을 과점 (PDF p.37~38)';
        var atsItems = [
          { name: 'UBS ATS (구 CrossFinder 통합)', label: '13~15%', mid: 14.0, color: 'var(--c-1)' },
          { name: 'IntelligentCross (AI 지연 매칭)', label: '12~14%', mid: 13.0, color: 'var(--c-2)' },
          { name: 'MS Pool / Trajectory Cross', label: '8~9%', mid: 8.5, color: 'var(--c-3)' },
          { name: 'Sigma X2 (Goldman Sachs)', label: '7~8%', mid: 7.5, color: 'var(--c-4)' },
          { name: 'JPM-X (JPMorgan)', label: '5~6%', mid: 5.5, color: 'var(--c-5)' },
          { name: '기타 35여 개 ATS 합산', label: '~48~55%', mid: 51.5, color: 'var(--c-6)' }
        ];
        var left2 = 232;
        var plotW2 = 385;
        atsItems.forEach(function (it, i) {
          var y = 20 + i * 40;
          var bw = (it.mid / 58) * plotW2;
          body += '<text x="' + (left2 - 10) + '" y="' + (y + 19) + '" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">' + esc(it.name) + '</text>';
          body += '<rect x="' + left2 + '" y="' + y + '" width="' + plotW2 + '" height="26" rx="6" fill="var(--bg-subtle)" />';
          body += '<rect x="' + left2 + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="26" rx="6" fill="' + it.color + '" />';
          body += '<text x="' + (left2 + bw + 8).toFixed(1) + '" y="' + (y + 18) + '" fill="var(--text)" font-size="12" font-family="var(--font-mono)" font-weight="700">약 ' + esc(it.label) + '</text>';
        });
        h = 278;
        legend = '<span class="legend-item">범위 수치는 ATS 거래대금 대비 비중 추정치입니다.</span>';
      }

      container.innerHTML =
        '<div class="chart-card">' +
          '<div class="chart-head">' +
            '<div><h4 class="chart-title">' + esc(title) + '</h4><p class="chart-sub">' + esc(sub) + '</p></div>' +
            '<div class="segmented">' +
              '<button type="button" class="seg-btn ' + (mode === 'overall' ? 'active' : '') + '" data-ms-mode="overall">전체 시장 (표 2-8)</button>' +
              '<button type="button" class="seg-btn ' + (mode === 'ats' ? 'active' : '') + '" data-ms-mode="ats">ATS 상위 5사</button>' +
            '</div>' +
          '</div>' +
          '<div class="chart-svg-wrap"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="미국 주식시장 점유율 차트">' + body + '</svg></div>' +
          '<div class="chart-legend">' + legend + '</div>' +
        '</div>';

      container.querySelectorAll('[data-ms-mode]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          mode = btn.getAttribute('data-ms-mode');
          draw();
        });
      });
    }

    draw();
  }

  /* 3. Opening & Closing Auction Volume Share (Part IV Table 2-1) */
  function renderAuctionShare(container) {
    var w = 700;
    var h = 235;
    var groups = [
      { label: 'Opening Auction', avg: 1.5, avgLbl: '1.0~2.0%', quad: 4.0, quadLbl: '3~5%' },
      { label: 'Closing Auction', avg: 7.5, avgLbl: '6.5~8.5%', quad: 20.0, quadLbl: '15~25%+' },
      { label: '합계 (Open + Close)', avg: 9.0, avgLbl: '8~10%', quad: 25.0, quadLbl: '20~30%' }
    ];
    var left = 165;
    var plotW = 435;
    var svg = '';

    [0, 10, 20, 30].forEach(function (p) {
      var x = left + (p / 32) * plotW;
      svg += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="195" stroke="var(--border)" stroke-dasharray="3 3" />';
      svg += '<text x="' + x + '" y="216" text-anchor="middle" fill="var(--text-muted)" font-size="11" font-family="var(--font-mono)">' + p + '%</text>';
    });

    groups.forEach(function (g, i) {
      var y = 26 + i * 58;
      var wAvg = (g.avg / 32) * plotW;
      var wQuad = (g.quad / 32) * plotW;
      svg += '<text x="' + (left - 12) + '" y="' + (y + 24) + '" text-anchor="end" fill="var(--text)" font-size="12.5" font-weight="700">' + esc(g.label) + '</text>';
      svg += '<rect x="' + left + '" y="' + y + '" width="' + wAvg.toFixed(1) + '" height="18" rx="4" fill="var(--c-1)" />';
      svg += '<text x="' + (left + wAvg + 7).toFixed(1) + '" y="' + (y + 13) + '" fill="var(--text-secondary)" font-size="11" font-family="var(--font-mono)" font-weight="600">평균 ' + esc(g.avgLbl) + '</text>';
      svg += '<rect x="' + left + '" y="' + (y + 22) + '" width="' + wQuad.toFixed(1) + '" height="18" rx="4" fill="var(--c-3)" />';
      svg += '<text x="' + (left + wQuad + 7).toFixed(1) + '" y="' + (y + 35) + '" fill="var(--text)" font-size="11" font-family="var(--font-mono)" font-weight="700">만기일 ' + esc(g.quadLbl) + '</text>';
    });

    container.innerHTML =
      '<div class="chart-card">' +
        '<div class="chart-head">' +
          '<div><h4 class="chart-title">Opening / Closing Auction 거래량 비중 (표 2-1, 2023~2025년 평균)</h4><p class="chart-sub">전체 미국 주식시장(Off-Exchange 포함) 기준. 동시만기일·지수 변경일에는 Closing만으로 25% 초과하기도 함</p></div>' +
        '</div>' +
        '<div class="chart-svg-wrap"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="시가 종가 단일가 거래량 비중 차트">' + svg + '</svg></div>' +
        '<div class="chart-legend">' +
          '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-1)"></span>평일 평균</span>' +
          '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-3)"></span>Quadruple Witching Day (동시만기일)</span>' +
        '</div>' +
      '</div>';
  }

  /* 4. 24-Hour Session Timeline (US vs Korea) */
  function renderTradingHours(container) {
    var w = 740;
    var left = 148;
    var plotW = 570;
    var tracks = [
      {
        name: 'Nasdaq (XNAS)',
        segs: [
          { s: 0, e: 4, c: 'var(--c-4)', lbl: 'Night' },
          { s: 4, e: 9.5, c: 'var(--c-3)', lbl: 'Pre' },
          { s: 9.5, e: 16, c: 'var(--c-1)', lbl: 'Regular (Cross 병행)' },
          { s: 16, e: 20, c: 'var(--c-2)', lbl: 'After' },
          { s: 21, e: 24, c: 'var(--c-4)', lbl: 'Night' }
        ]
      },
      {
        name: 'NYSE Arca (ARCX)',
        segs: [
          { s: 0, e: 4, c: 'var(--c-4)', lbl: 'Night' },
          { s: 4, e: 9.5, c: 'var(--c-3)', lbl: 'Early' },
          { s: 9.5, e: 16, c: 'var(--c-1)', lbl: 'Regular' },
          { s: 16, e: 20, c: 'var(--c-2)', lbl: 'Late' },
          { s: 21, e: 24, c: 'var(--c-4)', lbl: 'Night' }
        ]
      },
      {
        name: 'NYSE (XNYS 본장)',
        segs: [
          { s: 6.5, e: 9.5, c: 'var(--c-6)', lbl: 'UTP만' },
          { s: 9.5, e: 16, c: 'var(--c-1)', lbl: 'Core + DMM Auction' }
        ]
      },
      {
        name: '한국 KRX (KST)',
        segs: [
          { s: 8.5, e: 9, c: 'var(--c-5)', lbl: '시' },
          { s: 9, e: 15.33, c: 'var(--c-1)', lbl: '정규장 (단일가 중단)' },
          { s: 15.33, e: 15.5, c: 'var(--c-5)', lbl: '' },
          { s: 16, e: 20, c: 'var(--c-2)', lbl: 'After (26.9~)' }
        ]
      },
      {
        name: '한국 NXT (KST)',
        segs: [
          { s: 8, e: 8.83, c: 'var(--c-3)', lbl: 'Pre' },
          { s: 9, e: 15.33, c: 'var(--c-2)', lbl: 'Main (단일가 중 정지)' },
          { s: 15.5, e: 20, c: 'var(--c-2)', lbl: '종가·After' }
        ]
      }
    ];

    var svg = '';
    for (var hr = 0; hr <= 24; hr += 3) {
      var x = left + (hr / 24) * plotW;
      svg += '<line x1="' + x + '" y1="14" x2="' + x + '" y2="' + (18 + tracks.length * 42) + '" stroke="var(--border)" stroke-dasharray="2 3" />';
      svg += '<text x="' + x + '" y="' + (34 + tracks.length * 42) + '" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-family="var(--font-mono)">' + (hr < 10 ? '0' : '') + hr + ':00</text>';
    }

    tracks.forEach(function (t, i) {
      var y = 20 + i * 42;
      svg += '<text x="' + (left - 10) + '" y="' + (y + 18) + '" text-anchor="end" fill="var(--text)" font-size="12" font-weight="700">' + esc(t.name) + '</text>';
      svg += '<rect x="' + left + '" y="' + y + '" width="' + plotW + '" height="26" rx="5" fill="var(--bg-subtle)" />';
      t.segs.forEach(function (sg) {
        var sx = left + (sg.s / 24) * plotW;
        var sw = ((sg.e - sg.s) / 24) * plotW;
        svg += '<rect x="' + sx.toFixed(1) + '" y="' + y + '" width="' + Math.max(sw, 2).toFixed(1) + '" height="26" rx="4" fill="' + sg.c + '" />';
        if (sg.lbl && sw >= 38) {
          svg += '<text x="' + (sx + sw / 2).toFixed(1) + '" y="' + (y + 17) + '" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">' + esc(sg.lbl) + '</text>';
        }
      });
    });

    var h = 48 + tracks.length * 42;
    container.innerHTML =
      '<div class="chart-card">' +
        '<div class="chart-head">' +
          '<div><h4 class="chart-title">24시간 거래 세션 비교: 미국(ET) vs. 한국(KST)</h4><p class="chart-sub">미국: 2026.12.6~ 정규거래소 21:00~04:00 Overnight 개시 / 한국: 2026.9.14~ KRX 시간외단일가 폐지 및 16:00~20:00 애프터마켓 개시 반영 (각 현지 시각 기준)</p></div>' +
        '</div>' +
        '<div class="chart-svg-wrap"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="미국 및 한국 거래시간 타임라인">' + svg + '</svg></div>' +
        '<div class="chart-legend">' +
          '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-1)"></span>정규장</span>' +
          '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-3)"></span>프리/Early</span>' +
          '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-2)"></span>애프터/Late/NXT Main</span>' +
          '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-4)"></span>Overnight (21:00~04:00 ET, 20:00~21:00 휴장)</span>' +
          '<span class="legend-item"><span class="legend-swatch" style="background:var(--c-5)"></span>KRX 단일가</span>' +
        '</div>' +
      '</div>';
  }

  window.USCM.CHARTS = {
    'exchange-revenue': renderExchangeRevenue,
    'market-share': renderMarketShare,
    'auction-share': renderAuctionShare,
    'trading-hours': renderTradingHours
  };
})();
