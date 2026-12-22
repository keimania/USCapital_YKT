/* ==========================================================================
   USCapital_YKT — Application Core (Router, Renderer, Search, Popover, Theme)
   Zero-build classic JS using window.USCM namespace
   ========================================================================== */
(function () {
  'use strict';

  var USCM = window.USCM || {};
  var PARTS = USCM.PARTS || [];
  var COMPARISONS = USCM.COMPARISONS || [];
  var GLOSSARY = USCM.GLOSSARY || [];
  var CHARTS = USCM.CHARTS || {};
  var LABS = USCM.LABS || {};
  var LAB_LIST = USCM.LAB_LIST || [];

  var LS_READ = 'uscm_read_sections_v1';
  var LS_THEME = 'uscm_theme_v1';

  /* Flatten all sections for prev/next & lookup */
  var ALL_SECTIONS = [];
  var SECTION_MAP = {};
  PARTS.forEach(function (part) {
    part.sections.forEach(function (sec) {
      var entry = { part: part, sec: sec };
      ALL_SECTIONS.push(entry);
      SECTION_MAP[sec.id] = entry;
    });
  });

  /* Helpers */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmt(text) {
    var s = esc(text);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\n/g, '<br>');
    return s;
  }

  function slugify(text, idx) {
    var base = String(text || '').toLowerCase().replace(/[^a-z0-9가-힣]+/g, '-').replace(/^-|-$/g, '');
    return 'sec-' + (base ? base.slice(0, 36) : 'h') + '-' + idx;
  }

  function loadReadSet() {
    try {
      var raw = localStorage.getItem(LS_READ);
      if (raw) return new Set(JSON.parse(raw));
    } catch (e) {}
    return new Set();
  }

  function saveReadSet(set) {
    try {
      localStorage.setItem(LS_READ, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  var readSet = loadReadSet();

  /* DOM References */
  var shell = document.querySelector('.app-shell');
  var viewRoot = document.getElementById('view-root');
  var sidebar = document.getElementById('sidebar');
  var sidebarContent = document.getElementById('sidebar-content');
  var drawerBackdrop = document.getElementById('drawer-backdrop');
  var menuToggle = document.getElementById('menu-toggle');
  var sidebarClose = document.getElementById('sidebar-close');
  var tocList = document.getElementById('toc-list');
  var progressFill = document.getElementById('progress-fill');
  var progressPct = document.getElementById('progress-pct');
  var themeToggle = document.getElementById('theme-toggle');
  var searchModal = document.getElementById('search-modal');
  var searchOpen = document.getElementById('search-open');
  var searchClose = document.getElementById('search-close');
  var searchInput = document.getElementById('search-input');
  var searchResults = document.getElementById('search-results');
  var popover = document.getElementById('glossary-popover');
  var popoverClose = document.getElementById('popover-close');

  /* Theme */
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(LS_THEME); } catch (e) {}
    var initial = saved || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initial);
  }

  themeToggle.addEventListener('click', function () {
    var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', cur);
    try { localStorage.setItem(LS_THEME, cur); } catch (e) {}
  });

  /* Drawer */
  function openDrawer() {
    sidebar.classList.add('open');
    drawerBackdrop.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer() {
    sidebar.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
  menuToggle.addEventListener('click', openDrawer);
  sidebarClose.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  /* Progress & Sidebar */
  function updateProgress() {
    var total = ALL_SECTIONS.length || 1;
    var done = 0;
    ALL_SECTIONS.forEach(function (e) { if (readSet.has(e.sec.id)) done++; });
    var pct = Math.round((done / total) * 100);
    progressPct.textContent = pct + '%';
    progressFill.style.width = pct + '%';
  }

  function renderSidebar(activeNav, activeId) {
    var html = '';
    PARTS.forEach(function (part) {
      html += '<div class="sb-group"><div class="sb-group-title"><span>' + esc(part.number) + ' · ' + esc(part.title) + '</span><span class="sb-group-pages">' + esc(part.pdfPages) + '</span></div>';
      part.sections.forEach(function (sec) {
        var isActive = activeNav === 'guide' && activeId === sec.id;
        var isRead = readSet.has(sec.id);
        html += '<a href="#guide/' + esc(sec.id) + '" class="sb-link' + (isActive ? ' active' : '') + (isRead ? ' read' : '') + '">' +
          '<span class="sb-link-main"><span class="sb-num">' + esc(sec.number) + '</span><span>' + esc(sec.title) + '</span></span>' +
          '<span class="sb-dot" title="' + (isRead ? '학습 완료' : '미완료') + '"></span>' +
        '</a>';
      });
      html += '</div>';
    });

    html += '<div class="sb-group"><div class="sb-group-title"><span>특화 도구</span><span class="sb-group-pages">7 Labs</span></div>' +
      '<a href="#labs/lab-sliding" class="sb-link' + (activeNav === 'labs' ? ' active' : '') + '"><span class="sb-link-main"><span class="sb-num">★</span><span>매칭 시각화 랩 (7종)</span></span></a>' +
      '<a href="#compare" class="sb-link' + (activeNav === 'compare' ? ' active' : '') + '"><span class="sb-link-main"><span class="sb-num">⇄</span><span>한·미 제도 비교 매트릭스</span></span></a>' +
      '<a href="#glossary" class="sb-link' + (activeNav === 'glossary' ? ' active' : '') + '"><span class="sb-link-main"><span class="sb-num">Aa</span><span>한/영 용어집 (' + GLOSSARY.length + '개)</span></span></a>' +
    '</div>';

    sidebarContent.innerHTML = html;
    sidebarContent.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', closeDrawer);
    });
    updateProgress();
  }

  function updateActiveNavLinks(navName) {
    document.querySelectorAll('[data-nav]').forEach(function (el) {
      el.classList.toggle('active', el.getAttribute('data-nav') === navName);
    });
  }

  /* Declarative Block Renderer */
  function renderListItems(items) {
    return items.map(function (it) {
      if (typeof it === 'string') return '<li>' + fmt(it) + '</li>';
      var inner = '';
      if (it.title) inner += '<strong>' + fmt(it.title) + '</strong>';
      if (it.desc) inner += (it.title ? ': ' : '') + fmt(it.desc);
      if (Array.isArray(it.subitems) && it.subitems.length) {
        inner += '<ul class="sublist">' + renderListItems(it.subitems) + '</ul>';
      }
      return '<li>' + inner + '</li>';
    }).join('');
  }

  function renderBlocks(blocks, mountQueue) {
    var html = '';
    var tocItems = [];
    blocks.forEach(function (b, idx) {
      if (!b) return;
      if (b.type === 'h3') {
        var id3 = slugify(b.text, idx);
        tocItems.push({ id: id3, text: b.text, depth: 3 });
        html += '<h3 id="' + id3 + '">' + fmt(b.text) + '</h3>';
      } else if (b.type === 'h4') {
        var id4 = slugify(b.text, idx);
        tocItems.push({ id: id4, text: b.text, depth: 4 });
        html += '<h4 id="' + id4 + '">' + fmt(b.text) + '</h4>';
      } else if (b.type === 'p') {
        html += '<p>' + fmt(b.text) + '</p>';
      } else if (b.type === 'list') {
        var tag = b.ordered ? 'ol' : 'ul';
        html += '<' + tag + ' class="content-list">' + renderListItems(b.items || []) + '</' + tag + '>';
      } else if (b.type === 'table') {
        html += '<div class="table-section">' +
          (b.caption ? '<div class="table-caption">📊 ' + esc(b.caption) + '</div>' : '') +
          '<div class="table-wrap"><table class="data-table"><thead><tr>' +
            (b.headers || []).map(function (h) { return '<th>' + fmt(h) + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
            (b.rows || []).map(function (row) {
              return '<tr>' + row.map(function (cell) { return '<td>' + fmt(cell) + '</td>'; }).join('') + '</tr>';
            }).join('') +
          '</tbody></table></div>' +
        '</div>';
      } else if (b.type === 'callout') {
        var v = b.variant || 'note';
        html += '<div class="callout ' + esc(v) + '">' +
          (b.title ? '<div class="callout-title">' + esc(b.title) + '</div>' : '') +
          (Array.isArray(b.body) ? b.body.map(function (p) { return '<p>' + fmt(p) + '</p>'; }).join('') : '') +
          (Array.isArray(b.list) ? '<ul class="content-list">' + renderListItems(b.list) + '</ul>' : '') +
        '</div>';
      } else if (b.type === 'krCompare') {
        html += '<div class="kr-compare">' +
          '<div class="kr-compare-head"><span class="kr-compare-badge">US vs KR</span><span>' + esc(b.title || '한국 제도 비교') + '</span></div>' +
          '<div class="kr-compare-grid">' +
            '<div class="kr-col kr-col-us"><div class="kr-col-label">🇺🇸 미국 (US)</div><ul>' + (b.us || []).map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="kr-col kr-col-kr"><div class="kr-col-label">🇰🇷 한국 (KR)</div><ul>' + (b.kr || []).map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
          (b.takeaway ? '<div class="kr-compare-takeaway"><strong>핵심 시사점:</strong> ' + fmt(b.takeaway) + '</div>' : '') +
        '</div>';
      } else if (b.type === 'flow') {
        html += '<div class="flow-box">' +
          (b.title ? '<div class="flow-title">↳ ' + esc(b.title) + '</div>' : '') +
          '<div class="flow-steps">' +
            (b.steps || []).map(function (st) {
              return '<div class="flow-step' + (st.highlight ? ' highlight' : '') + '">' +
                (st.badge ? '<div class="flow-badge">' + esc(st.badge) + '</div>' : '') +
                '<div class="flow-step-title">' + esc(st.title) + '</div>' +
                '<div class="flow-step-detail">' + fmt(st.detail) + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</div>';
      } else if (b.type === 'chart' && CHARTS[b.chartId]) {
        var cid = 'chart-mount-' + b.chartId + '-' + idx;
        html += '<div id="' + cid + '"></div>';
        mountQueue.push({ type: 'chart', id: cid, key: b.chartId });
      } else if (b.type === 'lab' && LABS[b.labId]) {
        var lid = 'lab-mount-' + b.labId + '-' + idx;
        html += '<div id="' + lid + '"></div>';
        mountQueue.push({ type: 'lab', id: lid, key: b.labId });
      }
    });
    return { html: html, tocItems: tocItems };
  }

  function runMounts(mountQueue) {
    mountQueue.forEach(function (m) {
      var el = document.getElementById(m.id);
      if (!el) return;
      if (m.type === 'chart' && CHARTS[m.key]) CHARTS[m.key](el);
      if (m.type === 'lab' && LABS[m.key]) LABS[m.key](el);
    });
  }

  /* Inline Glossary Popover & Safe Term Highlighting */
  var AUTO_TERMS = [
    { key: 'NBBO', idx: GLOSSARY.findIndex(function (g) { return g.term === 'NBBO'; }) },
    { key: 'SIP', idx: GLOSSARY.findIndex(function (g) { return g.term === 'SIP'; }) },
    { key: 'PFOF', idx: GLOSSARY.findIndex(function (g) { return g.term === 'PFOF'; }) },
    { key: 'VWAP', idx: GLOSSARY.findIndex(function (g) { return g.term.indexOf('VWAP') >= 0; }) },
    { key: 'TWAP', idx: GLOSSARY.findIndex(function (g) { return g.term.indexOf('TWAP') >= 0; }) },
    { key: 'ISO', idx: GLOSSARY.findIndex(function (g) { return g.term === 'ISO'; }) },
    { key: 'SOR', idx: GLOSSARY.findIndex(function (g) { return g.term === 'SOR'; }) },
    { key: 'LULD', idx: GLOSSARY.findIndex(function (g) { return g.term === 'LULD'; }) },
    { key: 'MWCB', idx: GLOSSARY.findIndex(function (g) { return g.term === 'MWCB'; }) },
    { key: 'DTCC', idx: GLOSSARY.findIndex(function (g) { return g.term === 'DTCC'; }) },
    { key: 'NSCC', idx: GLOSSARY.findIndex(function (g) { return g.term === 'NSCC'; }) },
    { key: 'NOII', idx: GLOSSARY.findIndex(function (g) { return g.term === 'NOII'; }) },
    { key: 'D-Order', idx: GLOSSARY.findIndex(function (g) { return g.term === 'D-Order'; }) },
    { key: 'DMM', idx: GLOSSARY.findIndex(function (g) { return g.term === 'DMM'; }) },
    { key: 'FINRA', idx: GLOSSARY.findIndex(function (g) { return g.term === 'FINRA'; }) },
    { key: 'CAT', idx: GLOSSARY.findIndex(function (g) { return g.term.indexOf('Rule 613') >= 0; }) },
    { key: 'CQI', idx: GLOSSARY.findIndex(function (g) { return g.term === 'CQI'; }) },
    { key: 'NXT', idx: GLOSSARY.findIndex(function (g) { return g.term.indexOf('NXT') >= 0; }) }
  ].filter(function (t) { return t.idx >= 0; });

  function showPopover(termIdx, anchorEl) {
    var g = GLOSSARY[termIdx];
    if (!g) return;
    document.getElementById('popover-cat').textContent = g.cat;
    document.getElementById('popover-term').textContent = g.term;
    document.getElementById('popover-en').textContent = g.en;
    document.getElementById('popover-def').textContent = g.def;
    var krEl = document.getElementById('popover-kr');
    if (g.kr) {
      krEl.textContent = '🇰🇷 한국 대응: ' + g.kr;
      krEl.hidden = false;
    } else {
      krEl.hidden = true;
    }
    var link = document.getElementById('popover-link');
    link.href = '#glossary';
    popover.hidden = false;

    var rect = anchorEl.getBoundingClientRect();
    var top = rect.bottom + 8;
    var left = Math.min(window.innerWidth - 356, Math.max(12, rect.left));
    if (top + 220 > window.innerHeight) {
      top = Math.max(12, rect.top - 190);
    }
    popover.style.top = top + 'px';
    popover.style.left = left + 'px';
  }

  popoverClose.addEventListener('click', function () { popover.hidden = true; });
  document.addEventListener('click', function (e) {
    if (!popover.hidden && !popover.contains(e.target) && !e.target.classList.contains('term-link')) {
      popover.hidden = true;
    }
  });

  function annotateTerms(rootEl) {
    if (!rootEl || !window.TreeWalker) return;
    var used = {};
    var walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (!p || !node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (['A', 'BUTTON', 'CODE', 'KBD', 'SCRIPT', 'STYLE', 'H1', 'H2', 'H3', 'H4', 'TH', 'TEXTAREA', 'INPUT'].indexOf(tag) >= 0) {
          return NodeFilter.FILTER_REJECT;
        }
        if (p.closest && (p.closest('.lab-frame') || p.closest('.chart-card') || p.closest('.term-link'))) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
      var text = node.nodeValue;
      for (var i = 0; i < AUTO_TERMS.length; i++) {
        var t = AUTO_TERMS[i];
        if (used[t.key]) continue;
        var re = new RegExp('(^|[^A-Za-z0-9-])(' + t.key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?=[^A-Za-z0-9-]|$)');
        var m = re.exec(text);
        if (m) {
          used[t.key] = true;
          var start = m.index + m[1].length;
          var end = start + m[2].length;
          var frag = document.createDocumentFragment();
          if (start > 0) frag.appendChild(document.createTextNode(text.slice(0, start)));
          var span = document.createElement('span');
          span.className = 'term-link';
          span.setAttribute('tabindex', '0');
          span.setAttribute('role', 'button');
          span.textContent = m[2];
          (function (idx, el) {
            el.addEventListener('click', function (ev) {
              ev.stopPropagation();
              showPopover(idx, el);
            });
            el.addEventListener('keydown', function (ev) {
              if (ev.key === 'Enter' || ev.key === ' ') {
                ev.preventDefault();
                showPopover(idx, el);
              }
            });
          })(t.idx, span);
          frag.appendChild(span);
          if (end < text.length) frag.appendChild(document.createTextNode(text.slice(end)));
          if (node.parentNode) node.parentNode.replaceChild(frag, node);
          break;
        }
      }
    });
  }

  /* Scroll-Spy for Right TOC */
  var spyObserver = null;
  function setupToc(tocItems) {
    if (spyObserver) { spyObserver.disconnect(); spyObserver = null; }
    if (!tocItems.length) { tocList.innerHTML = ''; return; }
    tocList.innerHTML = tocItems.map(function (it) {
      return '<li><a href="#' + esc(it.id) + '" class="toc-link depth-' + it.depth + '" data-toc-id="' + esc(it.id) + '">' + esc(it.text) + '</a></li>';
    }).join('');
    tocList.querySelectorAll('.toc-link').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var target = document.getElementById(a.getAttribute('data-toc-id'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    if ('IntersectionObserver' in window) {
      spyObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            tocList.querySelectorAll('.toc-link').forEach(function (lnk) {
              lnk.classList.toggle('active', lnk.getAttribute('data-toc-id') === en.target.id);
            });
          }
        });
      }, { rootMargin: '-80px 0px -65% 0px' });
      tocItems.forEach(function (it) {
        var el = document.getElementById(it.id);
        if (el) spyObserver.observe(el);
      });
    }
  }

  /* Views */
  function renderOverview() {
    shell.classList.add('wide-mode');
    updateActiveNavLinks('overview');
    renderSidebar('overview', '');
    setupToc([]);

    var partCards = PARTS.map(function (p) {
      var chips = p.sections.map(function (s) {
        return '<a href="#guide/' + esc(s.id) + '" class="part-chip">' + esc(s.number) + ' ' + esc(s.title) + '</a>';
      }).join('');
      return '<div class="part-card">' +
        '<div class="part-card-top"><span class="part-badge">' + esc(p.number) + '</span><span class="part-pages">' + esc(p.pdfPages) + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.subtitle) + '</p>' +
        '<div class="part-chips">' + chips + '</div>' +
      '</div>';
    }).join('');

    var labCards = LAB_LIST.map(function (l) {
      return '<a href="#labs/' + esc(l.id) + '" class="lab-preview-card">' +
        '<span class="lab-preview-tag">' + esc(l.tag) + '</span>' +
        '<h4>' + esc(l.title) + '</h4>' +
        '<p>' + esc(l.desc) + '</p>' +
      '</a>';
    }).join('');

    viewRoot.innerHTML =
      '<section class="hero">' +
        '<div class="hero-inner">' +
          '<div class="hero-eyebrow">USCAPITAL_YKT · 2026.12.21 FINAL 전권 구조화</div>' +
          '<h1>미국 자본시장 구조<br>인터랙티브 아틀라스</h1>' +
          '<p class="hero-desc">법규 체계(Reg NMS·ATS)부터 시장참여자(SEC·거래소·ATS·DTCC), 주문 흐름(Retail PFOF·ISO·HFT), 시가·종가 경매(Nasdaq Cross·NYSE D-Order)까지 107쪽 PDF 전 내용을 누락 없이 정리하고, <strong>한국 제도 대조</strong>·<strong>7개 매칭 시각화 랩</strong>·<strong>' + GLOSSARY.length + '개 한/영 용어집</strong>을 한곳에 담았습니다.</p>' +
          '<div class="hero-actions">' +
            '<a href="#guide/p1-legal-system" class="btn btn-primary">파트 I부터 학습 시작 →</a>' +
            '<a href="#labs/lab-sliding" class="btn btn-ghost">매칭 시각화 랩 열기</a>' +
            '<a href="#compare" class="btn btn-ghost">한·미 제도 비교</a>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="kpi-grid">' +
        '<div class="kpi-card"><div class="kpi-label">원문 수록 범위</div><div class="kpi-value">4 Parts · 107p</div><div class="kpi-sub">전 섹션·표·노트·팁·개정안 포함</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">매칭 시각화 랩</div><div class="kpi-value">7 Labs</div><div class="kpi-sub">ISO·D-Order·LULD·Sliding 직접 실험</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">한·미 제도 대조</div><div class="kpi-value">' + COMPARISONS.length + ' 개 영역</div><div class="kpi-sub">KRX·NXT(2025)·KSD·자본시장법 비교</div></div>' +
        '<div class="kpi-card"><div class="kpi-label">한/영 용어집</div><div class="kpi-value">' + GLOSSARY.length + '+ Terms</div><div class="kpi-sub">본문 내 클릭 팝오버 자동 연동</div></div>' +
      '</div>' +
      '<div class="section-heading-row"><h2>📚 파트별 전체 가이드</h2><a href="#guide/p1-legal-system">전체 읽기 →</a></div>' +
      '<div class="part-grid">' + partCards + '</div>' +
      '<div class="section-heading-row"><h2>⚡ 매칭·라우팅 인터랙티브 시각화 랩</h2><a href="#labs/lab-sliding">랩 전용 화면 →</a></div>' +
      '<div class="lab-grid">' + labCards + '</div>' +
      '<div class="feature-split">' +
        '<a href="#compare" class="feature-banner"><h3>⇄ 한·미 자본시장 제도 비교 매트릭스</h3><p>법률, 감독기구, ATS·다크풀, SIP, 최선집행, 틱 크기, PFOF, 수수료, T+1 vs T+2, 가격안정화(LULD vs VI/±30%), 야간장, 경매 동시성 12개 축을 한눈에 대조합니다.</p></a>' +
        '<a href="#glossary" class="feature-banner"><h3>Aa 한/영 용어집 (검색·카테고리·알파벳)</h3><p>U.S.C., NBBO, ISO, D-Order, Parity 등 핵심 미국 시장 용어와 한국 대응 개념을 즉시 검색하고, 본문 속 점선 밑줄 용어를 클릭해 팝오버로 확인하세요.</p></a>' +
      '</div>';
  }

  function renderGuide(sectionId) {
    var idx = ALL_SECTIONS.findIndex(function (e) { return e.sec.id === sectionId; });
    if (idx < 0) idx = 0;
    var entry = ALL_SECTIONS[idx];
    var part = entry.part;
    var sec = entry.sec;

    shell.classList.remove('wide-mode');
    updateActiveNavLinks('guide');
    renderSidebar('guide', sec.id);

    var mountQueue = [];
    var built = renderBlocks(sec.blocks || [], mountQueue);
    var prev = idx > 0 ? ALL_SECTIONS[idx - 1] : null;
    var next = idx < ALL_SECTIONS.length - 1 ? ALL_SECTIONS[idx + 1] : null;
    var isRead = readSet.has(sec.id);

    viewRoot.innerHTML =
      '<div class="guide-header">' +
        '<nav class="breadcrumb" aria-label="경로">' +
          '<a href="#overview">개요</a><span>/</span><span>' + esc(part.number) + ' · ' + esc(part.title) + '</span><span>/</span><span>' + esc(sec.number) + '</span>' +
        '</nav>' +
        '<div class="guide-meta-row">' +
          '<span class="part-badge">' + esc(part.number) + '</span>' +
          '<span class="pdf-pill">PDF ' + esc(sec.pdfPage) + '</span>' +
        '</div>' +
        '<h1 class="guide-title">' + esc(sec.number) + '. ' + esc(sec.title) + '</h1>' +
        '<p class="guide-summary">' + fmt(sec.summary) + '</p>' +
        '<div class="guide-header-actions">' +
          '<button type="button" class="mark-read-btn' + (isRead ? ' done' : '') + '" id="mark-read-btn">' + (isRead ? '✓ 학습 완료됨 (클릭 시 해제)' : '○ 이 섹션 학습 완료 표시') + '</button>' +
          '<a href="#compare" style="font-size:0.83rem;font-weight:700">한·미 전체 비교 보기 →</a>' +
        '</div>' +
      '</div>' +
      '<article class="article-body" id="article-body">' + built.html + '</article>' +
      '<nav class="pager" aria-label="이전/다음 섹션">' +
        (prev ? '<a href="#guide/' + esc(prev.sec.id) + '" class="pager-link prev"><span class="pager-dir">← 이전 섹션</span><span class="pager-title">' + esc(prev.sec.number + '. ' + prev.sec.title) + '</span></a>' : '<div></div>') +
        (next ? '<a href="#guide/' + esc(next.sec.id) + '" class="pager-link next"><span class="pager-dir">다음 섹션 →</span><span class="pager-title">' + esc(next.sec.number + '. ' + next.sec.title) + '</span></a>' : '<div></div>') +
      '</nav>';

    runMounts(mountQueue);
    annotateTerms(document.getElementById('article-body'));
    setupToc(built.tocItems);

    document.getElementById('mark-read-btn').addEventListener('click', function () {
      if (readSet.has(sec.id)) readSet.delete(sec.id);
      else readSet.add(sec.id);
      saveReadSet(readSet);
      renderGuide(sec.id);
    });
  }

  function renderLabs(labId) {
    shell.classList.add('wide-mode');
    updateActiveNavLinks('labs');
    renderSidebar('labs', labId);
    setupToc([]);

    var active = LAB_LIST.find(function (l) { return l.id === labId; }) || LAB_LIST[0];
    var tabsHtml = LAB_LIST.map(function (l) {
      return '<button type="button" class="lab-tab-btn' + (l.id === active.id ? ' active' : '') + '" data-open-lab="' + esc(l.id) + '">' + esc(l.title) + '</button>';
    }).join('');

    viewRoot.innerHTML =
      '<div class="labs-page-header">' +
        '<h1>⚡ 매칭·라우팅 시각화 랩 (7종)</h1>' +
        '<p>PDF의 핵심 매칭 로직(Price Display Sliding, Retail 독성 평가, ISO 동시 격파, Speed Bump, LULD, Nasdaq Cross EP/Sliding, NYSE D-Order/Parity)을 직접 클릭·슬라이더로 조작해 보세요.</p>' +
      '</div>' +
      '<div class="lab-tabs">' + tabsHtml + '</div>' +
      '<div id="active-lab-mount"></div>' +
      '<div style="margin-top:14px;text-align:right"><a href="#guide/' + esc(active.ref) + '" class="btn btn-secondary">관련 본문 해설 보기 →</a></div>';

    var mount = document.getElementById('active-lab-mount');
    active.render(mount);

    viewRoot.querySelectorAll('[data-open-lab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        location.hash = '#labs/' + btn.getAttribute('data-open-lab');
      });
    });
  }

  function renderCompare() {
    shell.classList.add('wide-mode');
    updateActiveNavLinks('compare');
    renderSidebar('compare', '');
    setupToc([]);

    var cat = '전체';
    var cats = ['전체', '법규·규제', '시장구조', '주문·체결', '청산·결제', '가격안정·경매'];

    function draw() {
      var list = cat === '전체' ? COMPARISONS : COMPARISONS.filter(function (c) { return c.category === cat; });
      viewRoot.innerHTML =
        '<div class="labs-page-header">' +
          '<h1>⇄ 한·미 자본시장 제도 비교 매트릭스</h1>' +
          '<p>미국(SEC·FINRA·Reg NMS·DTCC)과 한국(자본시장법·KRX·NXT 넥스트레이드·KSD)의 핵심 차이를 12개 차원으로 대조했습니다.</p>' +
        '</div>' +
        '<div class="filter-bar">' +
          cats.map(function (c) {
            return '<button type="button" class="filter-chip' + (c === cat ? ' active' : '') + '" data-cmp-cat="' + esc(c) + '">' + esc(c) + '</button>';
          }).join('') +
        '</div>' +
        list.map(function (c) {
          return '<div class="compare-card">' +
            '<div class="compare-card-head"><span class="compare-card-title">' + esc(c.title) + '</span><span class="compare-cat-badge">' + esc(c.category) + '</span></div>' +
            '<div class="kr-compare-grid">' +
              '<div class="kr-col kr-col-us"><div class="kr-col-label">🇺🇸 미국 (US)</div><ul>' + c.us.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
              '<div class="kr-col kr-col-kr"><div class="kr-col-label">🇰🇷 한국 (KR)</div><ul>' + c.kr.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
            '</div>' +
            '<div class="kr-compare-takeaway" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center">' +
              '<span><strong>핵심 시사점:</strong> ' + fmt(c.takeaway) + '</span>' +
              '<a href="#guide/' + esc(c.ref) + '" style="font-size:0.79rem;font-weight:700;white-space:nowrap">관련 장 보기 →</a>' +
            '</div>' +
          '</div>';
        }).join('');

      viewRoot.querySelectorAll('[data-cmp-cat]').forEach(function (b) {
        b.addEventListener('click', function () { cat = b.getAttribute('data-cmp-cat'); draw(); });
      });
    }
    draw();
  }

  function renderGlossary() {
    shell.classList.add('wide-mode');
    updateActiveNavLinks('glossary');
    renderSidebar('glossary', '');
    setupToc([]);

    var query = '';
    var cat = '전체';
    var letter = 'ALL';
    var cats = ['전체', '법규·규제', '시장참여자·거래소', '청산·결제', '주문흐름·라우팅', '가격안정·경매', '한국 비교 용어'];
    var letters = ['ALL', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'I', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', '가'];

    function filterList() {
      var q = query.trim().toLowerCase();
      return GLOSSARY.filter(function (g) {
        if (cat !== '전체' && g.cat !== cat) return false;
        if (letter !== 'ALL') {
          if (letter === '가') {
            if (!/^[가-힣]/.test(g.term)) return false;
          } else {
            var ch = (g.en || g.term).charAt(0).toUpperCase();
            if (ch !== letter) return false;
          }
        }
        if (q) {
          var hay = (g.term + ' ' + g.en + ' ' + g.def + ' ' + (g.kr || '') + ' ' + g.cat).toLowerCase();
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      });
    }

    function drawCards() {
      var items = filterList();
      var countEl = document.getElementById('gl-count');
      var gridEl = document.getElementById('gl-grid');
      if (countEl) countEl.textContent = items.length + ' / ' + GLOSSARY.length + '개 용어';
      if (!gridEl) return;
      if (!items.length) {
        gridEl.innerHTML = '<div class="callout note" style="grid-column:1/-1"><div class="callout-title">일치하는 용어가 없습니다</div><p>검색어나 필터를 초기화해 보세요.</p></div>';
        return;
      }
      gridEl.innerHTML = items.map(function (g) {
        return '<div class="glossary-card">' +
          '<div class="glossary-card-top"><h3 class="glossary-term">' + esc(g.term) + '</h3><span class="compare-cat-badge">' + esc(g.cat) + '</span></div>' +
          '<div class="glossary-en">' + esc(g.en) + '</div>' +
          '<p class="glossary-def">' + fmt(g.def) + '</p>' +
          (g.kr ? '<div class="glossary-kr-box"><strong>🇰🇷 한국 대응:</strong> ' + esc(g.kr) + '</div>' : '') +
          (g.ref ? '<div class="glossary-ref"><a href="#guide/' + esc(g.ref) + '">본문 설명 바로가기 →</a></div>' : '') +
        '</div>';
      }).join('');
    }

    viewRoot.innerHTML =
      '<div class="labs-page-header">' +
        '<h1>Aa 한/영 용어집 (Korean / English Glossary)</h1>' +
        '<p>미국 자본시장 구조 핵심 용어와 약어, 한국 대응 제도 총 <strong>' + GLOSSARY.length + '개</strong>를 한·영 검색 및 카테고리별로 확인하세요.</p>' +
      '</div>' +
      '<div class="glossary-controls">' +
        '<div class="glossary-search-row">' +
          '<input type="search" id="gl-input" class="glossary-input" placeholder="한글 또는 영문 용어·약어·설명 검색 (예: NBBO, ISO, 내부화, D-Order, T+1)...">' +
          '<span class="glossary-count" id="gl-count"></span>' +
        '</div>' +
        '<div class="filter-bar" style="margin:0">' +
          cats.map(function (c) {
            return '<button type="button" class="filter-chip' + (c === cat ? ' active' : '') + '" data-gl-cat="' + esc(c) + '">' + esc(c) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="alpha-strip">' +
          letters.map(function (lt) {
            return '<button type="button" class="alpha-btn' + (lt === letter ? ' active' : '') + '" data-gl-lt="' + esc(lt) + '">' + (lt === 'ALL' ? '전체' : (lt === '가' ? '한글' : lt)) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="glossary-grid" id="gl-grid"></div>';

    drawCards();

    document.getElementById('gl-input').addEventListener('input', function (e) {
      query = e.target.value;
      drawCards();
    });
    viewRoot.querySelectorAll('[data-gl-cat]').forEach(function (b) {
      b.addEventListener('click', function () {
        cat = b.getAttribute('data-gl-cat');
        viewRoot.querySelectorAll('[data-gl-cat]').forEach(function (x) { x.classList.toggle('active', x === b); });
        drawCards();
      });
    });
    viewRoot.querySelectorAll('[data-gl-lt]').forEach(function (b) {
      b.addEventListener('click', function () {
        letter = b.getAttribute('data-gl-lt');
        viewRoot.querySelectorAll('[data-gl-lt]').forEach(function (x) { x.classList.toggle('active', x === b); });
        drawCards();
      });
    });
  }

  /* Global Search Index */
  var SEARCH_INDEX = [];
  ALL_SECTIONS.forEach(function (e) {
    var snippet = e.sec.summary + ' ' + (e.sec.blocks || []).map(function (b) {
      if (b.text) return b.text;
      if (b.title) return b.title;
      return '';
    }).join(' ');
    SEARCH_INDEX.push({ kind: '가이드', title: e.part.number + ' · ' + e.sec.number + ' ' + e.sec.title, snippet: snippet.slice(0, 180), href: '#guide/' + e.sec.id, hay: (e.sec.title + ' ' + snippet).toLowerCase() });
  });
  LAB_LIST.forEach(function (l) {
    SEARCH_INDEX.push({ kind: '매칭 랩', title: l.title, snippet: l.desc, href: '#labs/' + l.id, hay: (l.title + ' ' + l.desc + ' ' + l.tag).toLowerCase() });
  });
  COMPARISONS.forEach(function (c) {
    var s = c.takeaway + ' ' + c.us.join(' ') + ' ' + c.kr.join(' ');
    SEARCH_INDEX.push({ kind: '한·미 비교', title: c.title, snippet: c.takeaway, href: '#compare', hay: (c.title + ' ' + s).toLowerCase() });
  });
  GLOSSARY.forEach(function (g) {
    SEARCH_INDEX.push({ kind: '용어집', title: g.term + ' (' + g.en + ')', snippet: g.def, href: '#glossary', hay: (g.term + ' ' + g.en + ' ' + g.def + ' ' + (g.kr || '')).toLowerCase() });
  });

  var selectedIdx = 0;
  var currentMatches = [];

  function openSearch() {
    searchModal.hidden = false;
    searchInput.value = '';
    runSearch('');
    setTimeout(function () { searchInput.focus(); }, 20);
  }
  function closeSearch() {
    searchModal.hidden = true;
  }

  function runSearch(q) {
    var term = q.trim().toLowerCase();
    currentMatches = term
      ? SEARCH_INDEX.filter(function (it) { return it.hay.indexOf(term) >= 0; }).slice(0, 18)
      : SEARCH_INDEX.slice(0, 12);
    selectedIdx = 0;
    renderSearchResults();
  }

  function renderSearchResults() {
    if (!currentMatches.length) {
      searchResults.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-muted);font-size:0.88rem">검색 결과가 없습니다.</div>';
      return;
    }
    searchResults.innerHTML = currentMatches.map(function (it, i) {
      return '<a href="' + esc(it.href) + '" class="search-item' + (i === selectedIdx ? ' selected' : '') + '" data-si="' + i + '">' +
        '<div class="search-item-head"><span class="search-item-title">' + esc(it.title) + '</span><span class="search-item-kind">' + esc(it.kind) + '</span></div>' +
        '<div class="search-item-snippet">' + esc(it.snippet.replace(/\*\*|`/g, '')) + '</div>' +
      '</a>';
    }).join('');
    searchResults.querySelectorAll('.search-item').forEach(function (a) {
      a.addEventListener('click', closeSearch);
    });
  }

  searchOpen.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);
  searchModal.addEventListener('click', function (e) { if (e.target === searchModal) closeSearch(); });
  searchInput.addEventListener('input', function (e) { runSearch(e.target.value); });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentMatches.length) { selectedIdx = (selectedIdx + 1) % currentMatches.length; renderSearchResults(); }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentMatches.length) { selectedIdx = (selectedIdx - 1 + currentMatches.length) % currentMatches.length; renderSearchResults(); }
    } else if (e.key === 'Enter' && currentMatches[selectedIdx]) {
      e.preventDefault();
      location.hash = currentMatches[selectedIdx].href;
      closeSearch();
    }
  });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (searchModal.hidden) openSearch(); else closeSearch();
    } else if (e.key === 'Escape') {
      if (!searchModal.hidden) closeSearch();
      if (!popover.hidden) popover.hidden = true;
      closeDrawer();
    }
  });

  /* Hash Router */
  function route() {
    var raw = (location.hash || '#overview').replace(/^#/, '');
    if (raw.indexOf('sec-') === 0) return; // in-page anchor
    popover.hidden = true;
    var parts = raw.split('/');
    var head = parts[0] || 'overview';
    var sub = parts[1] || '';

    if (head === 'guide') {
      renderGuide(sub || 'p1-legal-system');
    } else if (head === 'labs') {
      renderLabs(sub || 'lab-sliding');
    } else if (head === 'compare') {
      renderCompare();
    } else if (head === 'glossary') {
      renderGlossary();
    } else {
      renderOverview();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  initTheme();
  window.addEventListener('hashchange', route);
  route();
})();
