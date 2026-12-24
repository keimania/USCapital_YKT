/* ==========================================================================
   USCapital_YKT · Market Atlas Application Core (2026.12.23)
   Air-gapped zero-dependency SPA: Home, Reading, 8 Labs, Compare, Glossary,
   Global Search, Bookmarks, Inline Term Popover, Light/Dark Theme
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

  var LS_READ = 'uscm_read_sections_v2';
  var LS_SAVED = 'uscm_saved_sections_v2';
  var LS_LAST = 'uscm_last_section_v2';
  var LS_THEME = 'uscm_theme_v2';

  /* Flatten all sections for lookup, prev/next, and search */
  var ALL_SECTIONS = [];
  var SECTION_MAP = {};
  PARTS.forEach(function (part, pIdx) {
    part.pIdx = pIdx;
    part.sections.forEach(function (sec) {
      var entry = { part: part, pIdx: pIdx, sec: sec };
      ALL_SECTIONS.push(entry);
      SECTION_MAP[sec.id] = entry;
    });
  });

  /* Storage helpers (safe in strict sandbox / file://) */
  function loadList(key) {
    try {
      var raw = localStorage.getItem(key);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) return arr;
      }
    } catch (e) {}
    return [];
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function loadStr(key) {
    try { return localStorage.getItem(key) || ''; } catch (e) { return ''; }
  }
  function saveStr(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  }

  var readSet = new Set(loadList(LS_READ));
  var savedIds = loadList(LS_SAVED).filter(function (id) { return !!SECTION_MAP[id]; });
  var lastSectionId = SECTION_MAP[loadStr(LS_LAST)] ? loadStr(LS_LAST) : '';

  /* String & Formatting Helpers */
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
    return 'sec-' + (base ? base.slice(0, 34) : 'h') + '-' + idx;
  }

  /* Crisp Inline SVG Icons */
  function icon(name, size) {
    var s = size || 18;
    var paths = {
      right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
      next: '<path d="M9 6l6 6-6 6"/>',
      x: '<path d="M18 6L6 18M6 6l12 12"/>',
      mark: '<path d="M6 4h12v17l-6-4-6 4V4z"/>',
      book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22.5V5.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/>',
      scale: '<path d="M12 3v18M5 7h14M3 13l2.5-6L8 13a2.7 2.7 0 0 1-5 0zM16 13l2.5-6L21 13a2.7 2.7 0 0 1-5 0z"/>',
      users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a3.5 3.5 0 0 1 0 6.74"/>',
      flow: '<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M7.5 6h9M6.5 8l4.5 7.5M17.5 8L13 15.5"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
      download: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
      lab: '<path d="M9 3h6M10 3v6l-5.2 8.7A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-3.3L14 9V3"/>'
    };
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || '') + '</svg>';
  }

  var PART_ICONS = ['scale', 'users', 'flow', 'clock'];

  /* DOM References */
  var mainEl = document.getElementById('main');
  var dialogEl = document.getElementById('app-dialog');
  var marksBtn = document.getElementById('marks');
  var markCountEl = document.getElementById('mark-count');
  var themeToggle = document.getElementById('theme-toggle');
  var popover = document.getElementById('glossary-popover');
  var popoverClose = document.getElementById('popover-close');
  var isOfflineBundle = window.USCM_OFFLINE === true;

  function setPageTitle(base) {
    document.title = base + (isOfflineBundle ? ' (폐쇄망 오프라인)' : '');
  }

  /* Offline footer visibility */
  if (isOfflineBundle) {
    var dlLink = document.getElementById('footer-offline-dl');
    var offBadge = document.getElementById('footer-offline-badge');
    if (dlLink) dlLink.hidden = true;
    if (offBadge) offBadge.hidden = false;
  }

  /* Theme (Light default to match MarketAtlas, toggleable to Dark) */
  function initTheme() {
    var saved = loadStr(LS_THEME);
    var initial = saved === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', initial);
  }
  themeToggle.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    saveStr(LS_THEME, next);
  });

  function updateMarksBadge() {
    var n = savedIds.length;
    marksBtn.classList.toggle('chosen', n > 0);
    markCountEl.textContent = String(n);
    markCountEl.hidden = n === 0;
  }

  function updateActiveNav(navKey) {
    document.querySelectorAll('nav a[data-nav]').forEach(function (a) {
      var active = a.getAttribute('data-nav') === navKey;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  /* Custom Lightweight Geometric Hero Vector Artwork (Zero External Assets) */
  function heroSvgArt() {
    return (
      '<svg viewBox="0 0 420 275" role="img" aria-label="미국 자본시장 호가창·경매·라우팅 개념 일러스트">' +
        '<defs>' +
          '<linearGradient id="h-card" x1="0" y1="0" x2="1" y2="1">' +
            '<stop offset="0%" stop-color="var(--surface)" stop-opacity="0.98"/>' +
            '<stop offset="100%" stop-color="var(--soft)" stop-opacity="0.94"/>' +
          '</linearGradient>' +
        '</defs>' +
        '<!-- Soft ambient rings -->' +
        '<circle cx="328" cy="64" r="68" fill="var(--blue)" opacity="0.09"/>' +
        '<circle cx="96" cy="222" r="54" fill="#098677" opacity="0.08"/>' +
        '<!-- Main Order Book / Cross Window -->' +
        '<rect x="26" y="18" width="368" height="238" rx="18" fill="url(#h-card)" stroke="var(--line)" stroke-width="1.5"/>' +
        '<rect x="26" y="18" width="368" height="36" rx="18" fill="var(--tint)" opacity="0.65"/>' +
        '<rect x="26" y="38" width="368" height="16" fill="var(--tint)" opacity="0.65"/>' +
        '<circle cx="46" cy="36" r="4.5" fill="#cc5a12" opacity="0.8"/>' +
        '<circle cx="60" cy="36" r="4.5" fill="#098677" opacity="0.8"/>' +
        '<circle cx="74" cy="36" r="4.5" fill="var(--blue)" opacity="0.8"/>' +
        '<text x="92" y="40" font-size="11" font-weight="700" fill="var(--navy)" font-family="var(--font-mono)">NBBO · LULD · 16:00 CLOSING CROSS</text>' +
        '<!-- Venue Liquidity Bars -->' +
        '<text x="44" y="76" font-size="10.5" font-weight="700" fill="var(--muted)">MULTI-VENUE ROUTING &amp; AUCTION</text>' +
        '<rect x="44" y="88" width="166" height="16" rx="4" fill="var(--soft)"/>' +
        '<rect x="44" y="88" width="128" height="16" rx="4" fill="var(--blue)"/>' +
        '<text x="220" y="100" font-size="10.5" font-weight="700" fill="var(--navy)" font-family="var(--font-mono)">XNAS Cross</text>' +
        '<rect x="44" y="112" width="166" height="16" rx="4" fill="var(--soft)"/>' +
        '<rect x="44" y="112" width="104" height="16" rx="4" fill="#098677"/>' +
        '<text x="220" y="124" font-size="10.5" font-weight="700" fill="var(--navy)" font-family="var(--font-mono)">XNYS D-Order</text>' +
        '<rect x="44" y="136" width="166" height="16" rx="4" fill="var(--soft)"/>' +
        '<rect x="44" y="136" width="84" height="16" rx="4" fill="#7649ce"/>' +
        '<text x="220" y="148" font-size="10.5" font-weight="700" fill="var(--navy)" font-family="var(--font-mono)">ATS / Dark</text>' +
        '<!-- 15:50 -> 16:00 Timeline Callout -->' +
        '<rect x="44" y="170" width="332" height="68" rx="11" fill="var(--warn-bg)" stroke="#cc5a12" stroke-opacity="0.35"/>' +
        '<text x="58" y="190" font-size="10.5" font-weight="800" fill="var(--warn-ink)">2026.12.23 개정 · 15:50~16:00 LULD/Halt 특수 트랙</text>' +
        '<line x1="60" y1="210" x2="358" y2="210" stroke="var(--line)" stroke-width="2"/>' +
        '<rect x="148" y="202" width="114" height="16" rx="8" fill="var(--blue)"/>' +
        '<text x="205" y="213" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">정지 유지 (Reopen 생략)</text>' +
        '<circle cx="262" cy="210" r="6" fill="#098677" stroke="var(--surface)" stroke-width="2"/>' +
        '<text x="262" y="230" text-anchor="middle" font-size="9.5" font-weight="800" fill="#098677">16:00 확정</text>' +
        '<text x="330" y="214" text-anchor="middle" font-size="9" font-weight="700" fill="var(--danger-ink)">✗ 16:02연장없음</text>' +
      '</svg>'
    );
  }

  /* ========================================================================
     TOC Accordion Builder (Shared by Reading Sidebar & Full TOC Modal)
     ======================================================================== */
  function buildTocHtml(activeSecId, openAll) {
    return PARTS.map(function (part, pIdx) {
      var containsActive = part.sections.some(function (s) { return s.id === activeSecId; });
      return '<details class="p' + pIdx + '"' + (openAll || containsActive ? ' open' : '') + '>' +
        '<summary>' + esc(part.number) + ' &nbsp; ' + esc(part.title) + '</summary>' +
        part.sections.map(function (sec) {
          var isAct = sec.id === activeSecId;
          var isDone = readSet.has(sec.id);
          return '<a class="toc' + (isAct ? ' active' : '') + '" href="#guide/' + esc(sec.id) + '">' +
            '<small>' + esc(sec.number) + '</small>' +
            '<span>' + esc(sec.title) + '</span>' +
            (openAll ? '<small>' + esc(sec.pdfPage) + '</small>' : (isDone ? '<span class="toc-done" title="학습 완료"></span>' : '')) +
          '</a>';
        }).join('') +
      '</details>';
    }).join('');
  }

  /* ========================================================================
     Declarative Article Block Renderer (100% of Part 1–4 Content)
     ======================================================================== */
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
    var headings = [];
    blocks.forEach(function (b, idx) {
      if (!b) return;
      if (b.type === 'h3') {
        var id3 = slugify(b.text, idx);
        headings.push({ id: id3, text: b.text });
        html += '<h3 id="' + id3 + '">' + fmt(b.text) + '</h3>';
      } else if (b.type === 'h4') {
        var id4 = slugify(b.text, idx);
        html += '<h4 id="' + id4 + '">' + fmt(b.text) + '</h4>';
      } else if (b.type === 'p') {
        html += '<p>' + fmt(b.text) + '</p>';
      } else if (b.type === 'list') {
        var tag = b.ordered ? 'ol' : 'ul';
        html += '<' + tag + ' class="content-list">' + renderListItems(b.items || []) + '</' + tag + '>';
      } else if (b.type === 'table') {
        html += '<div class="table-section">' +
          (b.caption ? '<div class="table-caption">' + esc(b.caption) + '</div>' : '') +
          '<div class="tablebox"><table><thead><tr>' +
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
          '<div class="kr-compare-head"><span class="kr-compare-title">' + esc(b.title || '한국 제도 비교') + '</span><span class="kr-compare-badge">US vs KR</span></div>' +
          '<div class="twocol">' +
            '<div><span class="col-label">미국 (US)</span><ul>' + (b.us || []).map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div><span class="col-label">한국 (KR)</span><ul>' + (b.kr || []).map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
          (b.takeaway ? '<div class="kr-takeaway"><span><strong>핵심 시사점:</strong> ' + fmt(b.takeaway) + '</span></div>' : '') +
        '</div>';
      } else if (b.type === 'flow') {
        html += '<div class="flow-box">' +
          (b.title ? '<div class="flow-title">' + esc(b.title) + '</div>' : '') +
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
    return { html: html, headings: headings };
  }

  function runMounts(mountQueue) {
    mountQueue.forEach(function (m) {
      var el = document.getElementById(m.id);
      if (!el) return;
      if (m.type === 'chart' && CHARTS[m.key]) CHARTS[m.key](el);
      if (m.type === 'lab' && LABS[m.key]) LABS[m.key](el);
    });
  }

  /* ========================================================================
     Inline Glossary Popover & Safe First-Occurrence Term Annotator
     ======================================================================== */
  var AUTO_TERMS = [
    'NBBO', 'SIP', 'PFOF', 'VWAP', 'TWAP', 'ISO', 'SOR', 'LULD', 'MWCB',
    'DTCC', 'NSCC', 'NOII', 'D-Order', 'DMM', 'FINRA', 'CQI',
    'LULD Closing Cross', 'Hybrid Closing Cross', 'Display Only Period'
  ].map(function (key) {
    var idx = GLOSSARY.findIndex(function (g) {
      return g.term === key || g.term.indexOf(key) === 0;
    });
    return { key: key, idx: idx };
  }).filter(function (t) { return t.idx >= 0; });

  function showPopover(termIdx, anchorEl) {
    var g = GLOSSARY[termIdx];
    if (!g) return;
    document.getElementById('popover-cat').textContent = g.cat;
    document.getElementById('popover-term').textContent = g.term;
    document.getElementById('popover-en').textContent = g.en;
    document.getElementById('popover-def').textContent = g.def;
    var krEl = document.getElementById('popover-kr');
    if (g.kr) {
      krEl.textContent = '한국 대응: ' + g.kr;
      krEl.hidden = false;
    } else {
      krEl.hidden = true;
    }
    popover.hidden = false;

    var rect = anchorEl.getBoundingClientRect();
    var top = rect.bottom + 8;
    var left = Math.min(window.innerWidth - 364, Math.max(12, rect.left));
    if (top + 230 > window.innerHeight) top = Math.max(12, rect.top - 210);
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
        if (p.closest && (p.closest('.labbox') || p.closest('.chart-card') || p.closest('.term-link'))) {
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
            el.addEventListener('click', function (ev) { ev.stopPropagation(); showPopover(idx, el); });
            el.addEventListener('keydown', function (ev) {
              if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); showPopover(idx, el); }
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

  /* ========================================================================
     VIEW 1: HOME (Overview)
     ======================================================================== */
  function renderHome() {
    updateActiveNav('overview');
    setPageTitle('미국 자본시장 구조 · Market Atlas');

    var readCount = 0;
    ALL_SECTIONS.forEach(function (e) { if (readSet.has(e.sec.id)) readCount++; });
    var startHref = lastSectionId ? ('#guide/' + lastSectionId) : '#guide/p1-legal-system';
    var startLabel = lastSectionId ? '이어서 읽기' : '본문 해설 읽기';

    var partCardsHtml = PARTS.map(function (p, i) {
      var firstSec = p.sections[0] ? p.sections[0].id : 'p1-legal-system';
      var topics = p.sections.slice(0, 3).map(function (s) {
        return '<span class="card-topic">' + esc(s.title.split('(')[0].trim()) + '</span>';
      }).join('');
      return '<a class="card p' + i + '" href="#guide/' + esc(firstSec) + '">' +
        '<div class="flex"><span class="symbol">' + icon(PART_ICONS[i], 24) + '</span><span class="eyebrow">' + esc(p.number) + '</span></div>' +
        '<h3>' + esc(p.title) + '</h3>' +
        '<p>' + esc(p.subtitle) + '</p>' +
        '<div class="card-topics">' + topics + '</div>' +
        '<div class="split"><small>' + p.sections.length + '개 장 · 원문 ' + esc(p.pdfPages) + '</small>' + icon('right', 18) + '</div>' +
      '</a>';
    }).join('');

    var labCardsHtml = LAB_LIST.map(function (l) {
      return '<a class="lab-mini-card' + (l.id === 'lab-close-halt' ? ' featured' : '') + '" href="#labs/' + esc(l.id) + '">' +
        '<span class="lab-mini-tag">' + esc(l.tag) + '</span>' +
        '<h4>' + esc(l.title) + '</h4>' +
        '<p>' + esc(l.desc) + '</p>' +
      '</a>';
    }).join('');

    var offlineBtnHtml = isOfflineBundle
      ? '<button type="button" class="btn" data-op="refs">폐쇄망 오프라인 모드 안내</button>'
      : '<a class="btn" href="USCapital_YKT_Offline.html" download="USCapital_YKT_Offline.html">' + icon('download', 17) + ' 폐쇄망 단일 HTML</a>';

    mainEl.innerHTML =
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<div class="eyebrow">US CAPITAL MARKET STRUCTURE · 2026.12.23 개정 (108쪽)</div>' +
          '<h1>미국 자본시장 구조<br>인터랙티브 아틀라스</h1>' +
          '<p>연방 법규(Reg NMS·ATS)와 시장참여자(SEC·거래소·DTCC)부터 Order Flow(PFOF·ISO·HFT), 시가·종가 경매 및 <strong>LULD·MWCB × Closing Auction 특수 트랙</strong>까지 108쪽 원문 전체를 빠짐없이 구조화했습니다.</p>' +
          '<div class="flex">' +
            '<a class="btn primary" href="' + esc(startHref) + '">' + startLabel + ' ' + icon('right', 18) + '</a>' +
            '<a class="btn" href="#labs/lab-close-halt">' + icon('lab', 17) + ' LULD·CB × Closing 랩</a>' +
            offlineBtnHtml +
          '</div>' +
          '<div class="hero-metrics">' +
            '<span><strong>4 Parts · 19장</strong> (전 108쪽 완역)</span>' +
            '<span><strong>' + LAB_LIST.length + '종</strong> 매칭 시각화 랩</span>' +
            '<span><strong>' + COMPARISONS.length + '개 축</strong> 한·미 비교</span>' +
            '<span><strong>' + GLOSSARY.length + '개</strong> 한/영 용어집</span>' +
            (readCount > 0 ? '<span>학습 진도 <strong>' + readCount + '/' + ALL_SECTIONS.length + '</strong></span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="hero-art">' + heroSvgArt() + '</div>' +
      '</section>' +

      '<div class="revision-banner">' +
        '<div class="revision-banner-text">' +
          '<span class="rev-pill">2026.12.23 정정</span>' +
          '<strong>LULD · MWCB와 Closing Auction 중복 처리 오류 교정 반영:</strong> <code>15:57</code> LULD Pause 발동 시 <code>16:02</code>까지 연장하지 않고, Nasdaq은 <strong>LULD/Hybrid Closing Cross (16:00 정각)</strong>, NYSE는 <strong>Reopening 생략 → 16:00 Closing Auction</strong>(DMM Manual Close 지연만 예외)으로 확정합니다.' +
        '</div>' +
        '<a class="btn small primary" href="#labs/lab-close-halt">충돌 시각화 바로 체험 →</a>' +
      '</div>' +

      '<div class="split section"><h2>파트별 전체 해설</h2><button type="button" class="more" data-op="toc">전체 목차 ' + icon('next', 15) + '</button></div>' +
      '<div class="grid">' + partCardsHtml + '</div>' +

      '<div class="split section"><h2>빠른 인터랙티브 체험</h2><a class="more" href="#labs/lab-orderbook">' + LAB_LIST.length + '종 매칭 랩 모두 보기 ' + icon('next', 15) + '</a></div>' +
      '<div class="demo" id="home-demo"></div>' +

      '<div class="split section"><h2>매칭·경매 시각화 랩 (' + LAB_LIST.length + '종 · 기초 → 심화)</h2><a class="more" href="#labs/lab-orderbook">LAB 01부터 시작 ' + icon('next', 15) + '</a></div>' +
      '<div class="lab-cards-grid">' + labCardsHtml + '</div>' +

      '<div class="home-split-banners">' +
        '<a href="#compare" class="home-banner">' +
          '<div class="eyebrow">US vs KOREA</div>' +
          '<h3>한·미 자본시장 제도 12개 축 비교</h3>' +
          '<p>법률 체계, 감독기구, ATS·NXT(30%룰 유예), 통합시세·K-SOR, 최선집행, 중간가 호가(KRX·NXT), PFOF, Maker-Taker 수수료 차등 경쟁, T+1 2028 로드맵, CB·VI, KRX 애프터마켓(2026.9)·23시간 야간장, 경매 동시성 12개 축을 2026년 12월 기준으로 대조합니다.</p>' +
          '<span class="banner-cta">한·미 비교 매트릭스 열기 →</span>' +
        '</a>' +
        '<a href="#glossary" class="home-banner">' +
          '<div class="eyebrow">BILINGUAL GLOSSARY</div>' +
          '<h3>한/영 용어집 (' + GLOSSARY.length + '개 핵심 용어)</h3>' +
          '<p>NBBO, ISO, D-Order, LULD Closing Cross, Hybrid Closing Cross, Rule 4121 등 핵심 용어와 한국 대응 개념을 즉시 검색하고, 본문 속 점선 밑줄 용어를 클릭해 팝오버로 확인하세요.</p>' +
          '<span class="banner-cta">한/영 용어집 검색하기 →</span>' +
        '</a>' +
      '</div>';

    mountHomeDemo(document.getElementById('home-demo'));
  }

  /* Homepage Interactive Mini-Demo (Tab 1: 15:57 LULD × Closing / Tab 2: 3,000주 ISO Sweep) */
  function mountHomeDemo(el) {
    if (!el) return;
    var mode = 'close'; // 'close' | 'iso'
    var trig = '15:57'; // '15:24' | '15:52' | '15:57'
    var isoQty = 3000;

    function drawMiniIso(qty) {
      var levels = [
        { v: 'Nasdaq', p: 100.01, q: 500 }, { v: 'NYSE', p: 100.01, q: 300 }, { v: 'Cboe', p: 100.01, q: 200 },
        { v: 'Nasdaq', p: 100.02, q: 1000 }, { v: 'NYSE', p: 100.02, q: 1000 },
        { v: 'Cboe', p: 100.03, q: 1500 }
      ];
      var rem = qty, filled = 0, cost = 0;
      var byV = { Nasdaq: { q: 1500, f: 0 }, NYSE: { q: 1300, f: 0 }, Cboe: { q: 1700, f: 0 } };
      levels.forEach(function (lv) {
        var take = Math.min(rem, lv.q);
        byV[lv.v].f += take;
        filled += take;
        cost += take * lv.p;
        rem -= take;
      });
      var avg = filled ? (cost / filled).toFixed(4) : '0.0000';
      return '<div class="chart">' +
        ['Nasdaq', 'NYSE', 'Cboe'].map(function (k) {
          var o = byV[k];
          return '<div class="barrow"><span>' + k + '</span><span class="track"><i style="width:' + Math.round((o.q / 1700) * 100) + '%"></i><u style="width:' + Math.round((o.f / 1700) * 100) + '%"></u></span><span>' + o.f.toLocaleString() + '주</span></div>';
        }).join('') +
      '</div>' +
      '<div class="split mini-foot"><small>체결 ' + filled.toLocaleString() + '주 · 잔량 ' + rem.toLocaleString() + '주</small><b>평균 $' + avg + '</b></div>';
    }

    function draw() {
      var leftHtml = '';
      var rightHtml = '';

      if (mode === 'close') {
        var info = {
          '15:24': { badge: 'MWCB Level 1 (-7%)', nasdaq: '15:39 재개 판단 → 불균형 시 Rule 4121 5분 연장(Collar 5% 확대). Hybrid 대상 제외!', nyse: '15:39 Reopening 진행 → 15:50 이후 미재개 시 정지 유지 16:00 Closing', time: '15:39 재개 시도' },
          '15:52': { badge: 'LULD Pause (15:50~15:55)', nasdaq: 'LULD Closing Cross (Rule 4754(b)(6)) · 16:00 정각 실행 · First Ref 있으면 Late LOC 접수', nyse: '15:50 이후 Reopening 생략 · Reopening 호가 취소 · 16:00 Closing (최근 Reopening Collar)', time: '16:00:00 정각' },
          '15:57': { badge: 'LULD Pause (원래 만료 16:02)', nasdaq: '16:02 연장 안 함! 16:00 정각 LULD Closing Cross 실행 (Benchmark 범위 내 확정)', nyse: '16:02 연장 안 함! 정지 유지 16:00 Closing (DMM Manual Close 지연만 별도 예외)', time: '16:00 (✗ 16:02 연장 없음)' }
        }[trig];

        leftHtml =
          '<div class="eyebrow">2026.12.23 개정 핵심</div>' +
          '<h3>15:57에 LULD Pause가 걸리면 종가 경매는 언제?</h3>' +
          '<p>발동 시각을 눌러 Nasdaq(XNAS)과 NYSE(XNYS)의 16:00 종가 경매 특수 트랙 차이를 바로 확인해 보세요.</p>' +
          '<a class="btn primary" href="#labs/lab-close-halt">전체 충돌 시뮬레이터 열기 ' + icon('right', 17) + '</a>';

        rightHtml =
          '<div class="split"><b>정지 발동 시각 선택</b><b>' + esc(info.time) + '</b></div>' +
          '<div class="mini-pill-row">' +
            '<button type="button" aria-pressed="' + (trig === '15:24') + '" data-demo-t="15:24">15:24 MWCB</button>' +
            '<button type="button" aria-pressed="' + (trig === '15:52') + '" data-demo-t="15:52">15:52 LULD</button>' +
            '<button type="button" aria-pressed="' + (trig === '15:57') + '" data-demo-t="15:57">15:57 LULD ★</button>' +
          '</div>' +
          '<div class="stage hit"><b>Nasdaq (XNAS) — ' + esc(info.badge) + '</b>' + esc(info.nasdaq) + '</div>' +
          '<div class="stage hit"><b>NYSE (XNYS)</b>' + esc(info.nyse) + '</div>';
      } else {
        leftHtml =
          '<div class="eyebrow">ORDER ROUTING · ISO</div>' +
          '<h3>3,000주를 한 번에 사려면?</h3>' +
          '<p>매수 수량 슬라이더를 움직여 3개 거래소(Nasdaq·NYSE·Cboe)의 보호호가를 ISO로 동시 격파하는 과정을 살펴보세요.</p>' +
          '<a class="btn primary" href="#labs/lab-sor-iso">ISO · SOR 랩 열기 ' + icon('right', 17) + '</a>';

        rightHtml =
          '<label class="split" for="mini-iso-q"><b>ISO 매수 수량</b><b id="mini-iso-v">' + isoQty.toLocaleString() + '주</b></label>' +
          '<input type="range" id="mini-iso-q" min="500" max="4500" step="100" value="' + isoQty + '">' +
          '<div id="mini-iso-res">' + drawMiniIso(isoQty) + '</div>';
      }

      el.innerHTML =
        '<section>' +
          '<div class="demo-tabs">' +
            '<button type="button" aria-pressed="' + (mode === 'close') + '" data-demo-m="close">15:57 LULD × Closing</button>' +
            '<button type="button" aria-pressed="' + (mode === 'iso') + '" data-demo-m="iso">3,000주 ISO 동시 격파</button>' +
          '</div>' +
          leftHtml +
        '</section>' +
        '<div class="mini">' + rightHtml + '</div>';

      el.querySelectorAll('[data-demo-m]').forEach(function (b) {
        b.addEventListener('click', function () { mode = b.getAttribute('data-demo-m'); draw(); });
      });
      el.querySelectorAll('[data-demo-t]').forEach(function (b) {
        b.addEventListener('click', function () { trig = b.getAttribute('data-demo-t'); draw(); });
      });
      var sl = el.querySelector('#mini-iso-q');
      if (sl) {
        sl.addEventListener('input', function () {
          isoQty = parseInt(sl.value, 10);
          var v = el.querySelector('#mini-iso-v');
          var r = el.querySelector('#mini-iso-res');
          if (v) v.textContent = isoQty.toLocaleString() + '주';
          if (r) r.innerHTML = drawMiniIso(isoQty);
        });
      }
    }
    draw();
  }

  /* ========================================================================
     VIEW 2: READING GUIDE (#guide/<sectionId>)
     ======================================================================== */
  function renderGuide(sectionId) {
    var idx = ALL_SECTIONS.findIndex(function (e) { return e.sec.id === sectionId; });
    if (idx < 0) idx = 0;
    var entry = ALL_SECTIONS[idx];
    var part = entry.part;
    var sec = entry.sec;

    lastSectionId = sec.id;
    saveStr(LS_LAST, sec.id);
    updateActiveNav('guide');
    setPageTitle(sec.title + ' · Market Atlas');

    var mountQueue = [];
    var built = renderBlocks(sec.blocks || [], mountQueue);
    var prev = idx > 0 ? ALL_SECTIONS[idx - 1] : null;
    var next = idx < ALL_SECTIONS.length - 1 ? ALL_SECTIONS[idx + 1] : null;
    var isRead = readSet.has(sec.id);
    var isSaved = savedIds.indexOf(sec.id) >= 0;

    var doneCount = 0;
    ALL_SECTIONS.forEach(function (e) { if (readSet.has(e.sec.id)) doneCount++; });
    var pct = Math.round((doneCount / (ALL_SECTIONS.length || 1)) * 100);

    var jumpBarHtml = built.headings.length > 1
      ? '<div class="section-jump-bar" aria-label="이 장의 소제목">' +
          built.headings.map(function (h) {
            return '<a href="#' + esc(h.id) + '" data-jump="' + esc(h.id) + '">' + esc(h.text) + '</a>';
          }).join('') +
        '</div>'
      : '';

    var relatedTerms = GLOSSARY.filter(function (g) { return g.ref === sec.id; }).slice(0, 12);
    var relTermsHtml = relatedTerms.length
      ? '<h3 style="margin-top:34px">이 장의 핵심 용어</h3><div class="flex" style="margin-top:10px">' +
          relatedTerms.map(function (g) {
            var gIdx = GLOSSARY.indexOf(g);
            return '<button type="button" class="tag" data-op="term" data-v="' + gIdx + '">' + esc(g.term) + '</button>';
          }).join('') +
        '</div>'
      : '';

    mainEl.innerHTML =
      '<div class="breadcrumb split">' +
        '<a href="#overview">홈 &nbsp;/&nbsp; ' + esc(part.number) + ' · ' + esc(part.title) + '</a>' +
        '<button type="button" class="more" data-op="toc" data-v="' + esc(sec.id) + '">전체 목차 ' + icon('next', 15) + '</button>' +
      '</div>' +
      '<div class="layout">' +
        '<aside class="toc-aside" aria-label="문서 목차">' +
          '<h3>본문 해설</h3>' +
          '<div class="progress-box">' +
            '<div class="split"><span>학습 진도</span><span>' + pct + '% (' + doneCount + '/' + ALL_SECTIONS.length + ')</span></div>' +
            '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
          '</div>' +
          buildTocHtml(sec.id, false) +
        '</aside>' +
        '<article class="p' + entry.pIdx + '">' +
          '<div class="article-top split">' +
            '<div class="flex"><div class="eyebrow">' + esc(part.number) + '</div><span class="pdf-pill">원문 ' + esc(sec.pdfPage) + '</span></div>' +
            '<div class="flex">' +
              '<button type="button" class="btn small' + (isRead ? ' done' : '') + '" id="mark-read-btn">' + (isRead ? '✓ 학습 완료' : '○ 완료 표시') + '</button>' +
              '<button type="button" class="plain' + (isSaved ? ' chosen' : '') + '" data-op="save" data-v="' + esc(sec.id) + '" aria-label="북마크 저장" title="' + (isSaved ? '북마크 해제' : '북마크 저장') + '">' + icon('mark', 20) + '</button>' +
            '</div>' +
          '</div>' +
          '<h1>' + esc(sec.number) + '. ' + esc(sec.title) + '</h1>' +
          '<p class="intro">' + fmt(sec.summary) + '</p>' +
          jumpBarHtml +
          '<div class="article-body" id="article-body">' + built.html + '</div>' +
          relTermsHtml +
          '<nav class="pagination" aria-label="이전/다음 장">' +
            (prev
              ? '<a href="#guide/' + esc(prev.sec.id) + '"><small>← 이전 장</small>' + esc(prev.sec.number + '. ' + prev.sec.title) + '</a>'
              : '<a href="#overview"><small>← 홈</small>미국 자본시장 구조 개요</a>') +
            (next
              ? '<a href="#guide/' + esc(next.sec.id) + '"><small>다음 장 →</small>' + esc(next.sec.number + '. ' + next.sec.title) + '</a>'
              : '<a href="#labs/lab-orderbook"><small>실습으로 →</small>매칭·경매 시각화 랩 (' + LAB_LIST.length + '종)</a>') +
          '</nav>' +
        '</article>' +
      '</div>';

    runMounts(mountQueue);
    annotateTerms(document.getElementById('article-body'));

    // Smooth jump within page
    mainEl.querySelectorAll('[data-jump]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        ev.preventDefault();
        var t = document.getElementById(a.getAttribute('data-jump'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.getElementById('mark-read-btn').addEventListener('click', function () {
      if (readSet.has(sec.id)) readSet.delete(sec.id);
      else readSet.add(sec.id);
      saveJson(LS_READ, Array.from(readSet));
      renderGuide(sec.id);
    });
  }

  /* ========================================================================
     VIEW 3: MATCHING & RULE VISUALIZATION LABS (#labs/<labId>)
     ======================================================================== */
  function renderLabs(labId) {
    updateActiveNav('labs');
    var activeIdx = LAB_LIST.findIndex(function (l) { return l.id === labId; });
    if (activeIdx < 0) activeIdx = 0;
    var active = LAB_LIST[activeIdx];
    var prevLab = activeIdx > 0 ? LAB_LIST[activeIdx - 1] : null;
    var nextLab = activeIdx < LAB_LIST.length - 1 ? LAB_LIST[activeIdx + 1] : null;
    setPageTitle('LAB ' + active.num + ' · ' + active.title + ' · 매칭 랩 · Market Atlas');

    var menuHtml = LAB_LIST.map(function (l) {
      return '<a href="#labs/' + esc(l.id) + '" class="' + (l.id === active.id ? 'active' : '') + '">' +
        '<span class="lab-pill-num">' + esc(l.num) + '</span>' + esc(l.title) +
      '</a>';
    }).join('');

    mainEl.innerHTML =
      '<div class="head">' +
        '<div class="eyebrow">INTERACTIVE MATCHING &amp; TRADING RULE LABS · 01 → ' + LAB_LIST.length + '</div>' +
        '<h1>매칭 · 경매 시각화 랩 (' + LAB_LIST.length + '종)</h1>' +
        '<p>미국 주식시장을 처음 접해도 쉽게 따라 할 수 있도록 <strong>LAB 01(연속매매 기초)</strong>부터 <strong>LAB 12(마감 직전 거래정지와 종가)</strong>까지 단계별로 구성했습니다. 버튼과 슬라이더를 직접 움직이며 체결 원리를 확인해 보세요.</p>' +
      '</div>' +
      '<div class="menu" role="navigation" aria-label="시각화 랩 선택">' + menuHtml + '</div>' +
      '<div id="active-lab-mount"></div>' +
      '<div class="split" style="margin-top:16px;flex-wrap:wrap">' +
        '<small><strong>' + esc(active.stage) + '</strong> · ' + esc(active.desc) + '</small>' +
        '<a href="#guide/' + esc(active.ref) + '" class="btn small">관련 본문 해설 보기 ' + icon('right', 15) + '</a>' +
      '</div>' +
      '<nav class="pagination" aria-label="이전/다음 실습">' +
        (prevLab
          ? '<a href="#labs/' + esc(prevLab.id) + '"><small>← 이전 실습 (LAB ' + esc(prevLab.num) + ')</small>' + esc(prevLab.title) + '</a>'
          : '<a href="#overview"><small>← 홈</small>미국 자본시장 구조 개요</a>') +
        (nextLab
          ? '<a href="#labs/' + esc(nextLab.id) + '"><small>다음 실습 (LAB ' + esc(nextLab.num) + ') →</small>' + esc(nextLab.title) + '</a>'
          : '<a href="#compare"><small>다음 단계 →</small>한·미 자본시장 제도 비교 (12개 축)</a>') +
      '</nav>';

    var mount = document.getElementById('active-lab-mount');
    if (mount && active.render) active.render(mount);
  }

  /* ========================================================================
     VIEW 4: US vs KR COMPARISON MATRIX (#compare)
     ======================================================================== */
  function renderCompare() {
    updateActiveNav('compare');
    setPageTitle('한·미 제도 비교 · Market Atlas');

    var cat = '전체';
    var query = '';
    var cats = ['전체', '법규·규제', '시장구조', '주문·체결', '청산·결제', '가격안정·경매'];

    mainEl.innerHTML =
      '<div class="head">' +
        '<div class="eyebrow">U.S. &amp; KOREA MARKET STRUCTURE</div>' +
        '<h1>한·미 자본시장 제도 비교 (' + COMPARISONS.length + '개 축)</h1>' +
        '<p>미국(SEC·FINRA·Reg NMS·DTCC·XNAS/XNYS)과 한국(자본시장법·KRX·NXT 넥스트레이드·KSD)의 핵심 차이를 대조했습니다.</p>' +
      '</div>' +
      '<div class="flex finder"><input type="search" id="cmp-q" aria-label="비교 주제 검색" placeholder="주제 검색 · 예: LULD, 최선집행, T+1, PFOF, Closing, NXT"></div>' +
      '<div class="menu" id="cmp-cats">' +
        cats.map(function (c) { return '<button type="button" data-cmp-cat="' + esc(c) + '" class="' + (c === cat ? 'active' : '') + '">' + esc(c) + '</button>'; }).join('') +
      '</div>' +
      '<small id="cmp-count"></small>' +
      '<div id="cmp-list"></div>';

    function drawList() {
      var q = query.trim().toLowerCase();
      var list = COMPARISONS.filter(function (c) {
        if (cat !== '전체' && c.category !== cat) return false;
        if (q) {
          var hay = (c.title + ' ' + c.category + ' ' + c.takeaway + ' ' + c.us.join(' ') + ' ' + c.kr.join(' ')).toLowerCase();
          if (hay.indexOf(q) < 0) return false;
        }
        return true;
      });
      document.getElementById('cmp-count').textContent = list.length + '개 비교 항목';
      var listEl = document.getElementById('cmp-list');
      if (!list.length) {
        listEl.innerHTML = '<div class="empty">일치하는 비교 항목이 없습니다. 다른 키워드를 입력해 보세요.</div>';
        return;
      }
      listEl.innerHTML = list.map(function (c) {
        return '<div class="comparison">' +
          '<div class="split"><h3>' + esc(c.title) + '</h3><a href="#guide/' + esc(c.ref) + '" class="more">관련 해설 ' + icon('next', 15) + '</a></div>' +
          '<div class="twocol">' +
            '<div><span class="col-label">미국 (US)</span><ul>' + c.us.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
            '<div><span class="col-label">한국 (KR)</span><ul>' + c.kr.map(function (x) { return '<li>' + fmt(x) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
          '<div class="kr-takeaway"><span><strong>핵심 시사점:</strong> ' + fmt(c.takeaway) + '</span><span class="kr-compare-badge">' + esc(c.category) + '</span></div>' +
        '</div>';
      }).join('');
    }

    document.getElementById('cmp-q').addEventListener('input', function (e) { query = e.target.value; drawList(); });
    document.querySelectorAll('[data-cmp-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cat = btn.getAttribute('data-cmp-cat');
        document.querySelectorAll('[data-cmp-cat]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        drawList();
      });
    });
    drawList();
  }

  /* ========================================================================
     VIEW 5: BILINGUAL GLOSSARY (#glossary)
     ======================================================================== */
  function renderGlossary() {
    updateActiveNav('glossary');
    setPageTitle('한/영 용어집 · Market Atlas');

    var query = '';
    var cat = '전체';
    var sortBy = 'default';
    var letter = 'ALL';
    var cats = ['전체', '법규·규제', '시장참여자·거래소', '청산·결제', '주문흐름·라우팅', '가격안정·경매', '한국 비교 용어'];
    var letters = ['ALL', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', '가'];

    mainEl.innerHTML =
      '<div class="head">' +
        '<div class="eyebrow">BILINGUAL GLOSSARY · KR / EN</div>' +
        '<h1>한/영 용어집 (' + GLOSSARY.length + '개)</h1>' +
        '<p>미국 자본시장 구조 핵심 용어·약어와 한국 대응 제도를 한국어·영문으로 검색하고 카드를 클릭해 상세 설명을 확인하세요.</p>' +
      '</div>' +
      '<div class="flex finder">' +
        '<input type="search" id="gl-q" aria-label="용어 검색" placeholder="용어 검색 · NBBO, LULD Closing Cross, ISO, D-Order, 내부화, Rule 4121">' +
        '<select id="gl-sort" aria-label="정렬 기준">' +
          '<option value="default">본문순</option>' +
          '<option value="ko">가나다순</option>' +
          '<option value="en">영문순</option>' +
        '</select>' +
      '</div>' +
      '<div class="menu">' +
        cats.map(function (c) { return '<button type="button" data-gl-cat="' + esc(c) + '" class="' + (c === cat ? 'active' : '') + '">' + esc(c) + '</button>'; }).join('') +
      '</div>' +
      '<div class="alpha-strip">' +
        letters.map(function (lt) { return '<button type="button" class="alpha-btn' + (lt === letter ? ' active' : '') + '" data-gl-lt="' + esc(lt) + '">' + (lt === 'ALL' ? '전체' : (lt === '가' ? '한글' : lt)) + '</button>'; }).join('') +
      '</div>' +
      '<small id="gl-count"></small>' +
      '<div class="glossary" id="gl-grid"></div>';

    function drawCards() {
      var q = query.trim().toLowerCase();
      var indexed = GLOSSARY.map(function (g, i) { return { g: g, i: i }; }).filter(function (item) {
        var g = item.g;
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

      if (sortBy === 'ko') {
        indexed.sort(function (a, b) { return a.g.term.localeCompare(b.g.term, 'ko'); });
      } else if (sortBy === 'en') {
        indexed.sort(function (a, b) { return (a.g.en || a.g.term).localeCompare(b.g.en || b.g.term, 'en'); });
      }

      document.getElementById('gl-count').textContent = indexed.length + ' / ' + GLOSSARY.length + '개 용어';
      var gridEl = document.getElementById('gl-grid');
      if (!indexed.length) {
        gridEl.innerHTML = '<div class="empty">일치하는 용어가 없습니다. 검색어나 필터를 초기화해 보세요.</div>';
        return;
      }
      gridEl.innerHTML = indexed.map(function (item) {
        var g = item.g;
        return '<button type="button" class="entry" data-op="term" data-v="' + item.i + '">' +
          '<div class="entry-top"><b>' + esc(g.term) + '</b><span class="entry-cat">' + esc(g.cat) + '</span></div>' +
          '<span class="entry-en">' + esc(g.en) + '</span>' +
          '<p>' + esc(g.def) + '</p>' +
          (g.kr ? '<div class="entry-kr"><strong>한국 대응:</strong> ' + esc(g.kr) + '</div>' : '') +
        '</button>';
      }).join('');
    }

    document.getElementById('gl-q').addEventListener('input', function (e) { query = e.target.value; drawCards(); });
    document.getElementById('gl-sort').addEventListener('change', function (e) { sortBy = e.target.value; drawCards(); });
    document.querySelectorAll('[data-gl-cat]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cat = btn.getAttribute('data-gl-cat');
        document.querySelectorAll('[data-gl-cat]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        drawCards();
      });
    });
    document.querySelectorAll('[data-gl-lt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        letter = btn.getAttribute('data-gl-lt');
        document.querySelectorAll('[data-gl-lt]').forEach(function (x) { x.classList.toggle('active', x === btn); });
        drawCards();
      });
    });
    drawCards();
  }

  /* ========================================================================
     NATIVE <dialog> MODALS (Search, Bookmarks, Full TOC, Term, Source/Offline)
     ======================================================================== */
  function openModal(title, bodyHtml) {
    dialogEl.innerHTML =
      '<div class="dialoghead split">' +
        '<h2 id="dialog-title">' + esc(title) + '</h2>' +
        '<button type="button" class="plain" data-op="close" aria-label="닫기">' + icon('x', 20) + '</button>' +
      '</div>' +
      '<div class="dbody">' + bodyHtml + '</div>';
    if (!dialogEl.open) dialogEl.showModal();
    dialogEl.scrollTop = 0;
  }

  /* Build full-text search index */
  var SEARCH_INDEX = [];
  ALL_SECTIONS.forEach(function (e) {
    var bodyText = (e.sec.blocks || []).map(function (b) {
      var parts = [];
      if (b.text) parts.push(b.text);
      if (b.title) parts.push(b.title);
      if (b.caption) parts.push(b.caption);
      if (Array.isArray(b.body)) parts.push(b.body.join(' '));
      if (Array.isArray(b.rows)) b.rows.forEach(function (r) { parts.push(r.join(' ')); });
      return parts.join(' ');
    }).join(' ');
    SEARCH_INDEX.push({
      kind: '본문 해설',
      title: e.part.number + ' · ' + e.sec.number + '. ' + e.sec.title,
      sub: '원문 ' + e.sec.pdfPage + ' — ' + e.sec.summary.slice(0, 90),
      href: '#guide/' + e.sec.id,
      hay: (e.sec.title + ' ' + e.sec.summary + ' ' + bodyText).toLowerCase()
    });
  });
  LAB_LIST.forEach(function (l) {
    SEARCH_INDEX.push({
      kind: '매칭 랩',
      title: l.title,
      sub: l.tag + ' — ' + l.desc,
      href: '#labs/' + l.id,
      hay: (l.title + ' ' + l.tag + ' ' + l.desc).toLowerCase()
    });
  });
  COMPARISONS.forEach(function (c) {
    SEARCH_INDEX.push({
      kind: '한·미 비교',
      title: c.title,
      sub: c.takeaway.slice(0, 100),
      href: '#compare',
      hay: (c.title + ' ' + c.category + ' ' + c.takeaway + ' ' + c.us.join(' ') + ' ' + c.kr.join(' ')).toLowerCase()
    });
  });
  GLOSSARY.forEach(function (g, i) {
    SEARCH_INDEX.push({
      kind: '용어집',
      title: g.term + ' (' + g.en + ')',
      sub: g.def.slice(0, 100),
      termIdx: i,
      hay: (g.term + ' ' + g.en + ' ' + g.def + ' ' + (g.kr || '')).toLowerCase()
    });
  });

  function openSearchModal() {
    openModal('통합 검색', '<input type="search" id="global-q" aria-label="통합 검색" placeholder="본문, 12종 매칭 랩, 한·미 비교, 120개 용어 통합 검색..." autocomplete="off"><div id="search-hits"></div>');
    var input = document.getElementById('global-q');
    var hitsEl = document.getElementById('search-hits');
    var suggestions = ['LULD Closing Cross', '15:57', 'Rule 4121', 'Hybrid Closing', 'NBBO', 'ISO', 'D-Order', 'PFOF', 'T+1'];

    function run() {
      var q = input.value.trim().toLowerCase();
      if (!q) {
        hitsEl.innerHTML = '<h3>추천 검색어</h3><div class="flex">' +
          suggestions.map(function (t) {
            return '<button type="button" class="tag" data-op="suggest" data-v="' + esc(t) + '">' + esc(t) + '</button>';
          }).join('') +
        '</div>';
        return;
      }
      var groups = { '매칭 랩': [], '본문 해설': [], '한·미 비교': [], '용어집': [] };
      SEARCH_INDEX.forEach(function (it) {
        if (it.hay.indexOf(q) >= 0 && groups[it.kind].length < 8) {
          groups[it.kind].push(it);
        }
      });
      var html = '';
      Object.keys(groups).forEach(function (k) {
        var arr = groups[k];
        if (!arr.length) return;
        html += '<h3>' + esc(k) + ' · ' + arr.length + '</h3>' + arr.map(function (it) {
          if (typeof it.termIdx === 'number') {
            return '<button type="button" class="row" data-op="term" data-v="' + it.termIdx + '"><span>' + esc(it.title) + '<small>' + esc(it.sub) + '</small></span>' + icon('next', 16) + '</button>';
          }
          return '<a class="row" href="' + esc(it.href) + '"><span>' + esc(it.title) + '<small>' + esc(it.sub) + '</small></span>' + icon('next', 16) + '</a>';
        }).join('');
      });
      hitsEl.innerHTML = html || '<div class="empty" style="margin-top:16px">일치하는 검색 결과가 없습니다.</div>';
    }

    input.addEventListener('input', run);
    run();
    setTimeout(function () { input.focus(); }, 20);
  }

  function openTermModal(idx) {
    var g = GLOSSARY[idx];
    if (!g) return;
    var refEntry = g.ref ? SECTION_MAP[g.ref] : null;
    openModal('한/영 용어집',
      '<div class="definition">' +
        '<span class="kr-compare-badge">' + esc(g.cat) + '</span>' +
        '<h2 style="margin-top:8px">' + esc(g.term) + '</h2>' +
        '<b>' + esc(g.en) + '</b>' +
        '<p>' + fmt(g.def) + '</p>' +
        (g.kr ? '<div class="callout tip" style="margin:12px 0"><div class="callout-title">한국 제도 대응</div><p>' + esc(g.kr) + '</p></div>' : '') +
      '</div>' +
      (refEntry ? '<a class="row" href="#guide/' + esc(refEntry.sec.id) + '"><span>' + esc(refEntry.part.number + ' · ' + refEntry.sec.number + '. ' + refEntry.sec.title) + '<small>관련 본문 해설 · 원문 ' + esc(refEntry.sec.pdfPage) + '</small></span>' + icon('next', 16) + '</a>' : '') +
      '<div class="flex" style="margin-top:16px"><a class="btn small" href="#glossary">용어집 전체 보기</a></div>'
    );
  }

  function openBookmarksModal() {
    if (!savedIds.length) {
      openModal('북마크', '<div class="empty">저장된 북마크가 없습니다. 본문 해설 상단의 북마크 아이콘을 눌러 다시 읽을 장을 저장해 보세요.</div>');
      return;
    }
    var html = savedIds.map(function (id) {
      var e = SECTION_MAP[id];
      if (!e) return '';
      return '<div class="split bookmark">' +
        '<a class="row" href="#guide/' + esc(id) + '"><span>' + esc(e.sec.number + '. ' + e.sec.title) + '<small>' + esc(e.part.number + ' · 원문 ' + e.sec.pdfPage) + '</small></span>' + icon('next', 16) + '</a>' +
        '<button type="button" class="plain" data-op="remove" data-v="' + esc(id) + '" aria-label="북마크 해제">' + icon('x', 17) + '</button>' +
      '</div>';
    }).join('');
    openModal('북마크 (' + savedIds.length + ')', html);
  }

  function openSourcesModal() {
    openModal('자료 기준 및 폐쇄망 사용 안내',
      '<h3>원문 기준 (2026.12.23 개정)</h3>' +
      '<p>『미국 자본시장 구조_20261223_3.pdf』 앞부분 6쪽과 본문 102쪽(총 108쪽) 전체를 누락 없이 구조화했습니다. 2026년 12월 23일자 개정판에서 정정된 <strong>LULD · MWCB × Closing Auction 중복 처리 규칙</strong>(Nasdaq LULD Closing Cross <code>Rule 4754(b)(6)</code>, Hybrid Closing Cross <code>Rule 4754(b)(7)</code>, MWCB <code>Rule 4121</code>, NYSE 15:50 이후 Reopening 중단 및 16:00 Closing 진행)과 <strong>기초~심화 12종 매칭·경매 실습 랩</strong>을 반영했습니다.</p>' +
      '<h3>폐쇄망(오프라인) 완벽 지원</h3>' +
      '<p>본 웹페이지는 외부 CDN·웹폰트·외부 스크립트를 단 하나도 호출하지 않습니다(Zero External Network Requests). 온라인 GitHub Pages 버전과 완전히 동일한 모든 데이터·차트·12종 인터랙티브 랩이 단일 HTML 파일(<code>USCapital_YKT_Offline.html</code>)로 패키징되어 있어, 인터넷이 차단된 사내 폐쇄망 PC에서도 브라우저로 파일을 더블클릭해 즉시 열람할 수 있습니다.</p>' +
      (isOfflineBundle
        ? '<div class="callout tip"><div class="callout-title">현재 폐쇄망 오프라인 단일 파일로 실행 중입니다</div><p>외부 네트워크 연결 없이 모든 본문·차트·12종 시뮬레이터·검색·용어집이 정상 동작합니다.</p></div>'
        : '<div class="flex" style="margin-bottom:16px"><a class="btn primary small" href="USCapital_YKT_Offline.html" download="USCapital_YKT_Offline.html">' + icon('download', 16) + ' USCapital_YKT_Offline.html 다운로드</a></div>') +
      '<h3>유의 사항</h3>' +
      '<p>미국 시각은 동부시간(ET), 한국 시각은 한국 표준시(KST) 기준입니다. 미국 본문은 원문(2026.12.23)을 충실히 유지하며(SEC Rule 611/610(e) 폐지안 심의 중 표기 포함), 한국 비교 영역은 2026년 12월 기준 최신 제도(KRX 2025.12~2026.2 한시 Maker-Taker 차등 수수료, KRX 2026.9.14 애프터마켓 개시·시간외단일가 폐지, KRX·NXT 중간가 호가, NXT 30%룰 비조치의견서 유예, 2028년 T+1 전환 로드맵, 2025.3.31 공매도 재개·NSDS 등)로 현행화했습니다.</p>'
    );
  }

  /* Global Delegated Interactions */
  document.addEventListener('click', function (e) {
    if (e.target === dialogEl) {
      var r = dialogEl.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialogEl.close();
      return;
    }
    var link = e.target.closest('a[href^="#"]');
    if (link && !link.hasAttribute('data-jump')) {
      if (dialogEl.open) dialogEl.close();
      if (link.hash === location.hash) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
      return;
    }
    var btn = e.target.closest('[data-op]');
    if (!btn) return;
    var op = btn.getAttribute('data-op');
    var v = btn.getAttribute('data-v') || '';

    if (op === 'close') { dialogEl.close(); }
    else if (op === 'search') { openSearchModal(); }
    else if (op === 'saved') { openBookmarksModal(); }
    else if (op === 'refs') { openSourcesModal(); }
    else if (op === 'toc') { openModal('전체 목차 (4 Parts · 19장 · 108쪽)', buildTocHtml(v || lastSectionId, true)); }
    else if (op === 'up') { window.scrollTo({ top: 0, behavior: 'smooth' }); }
    else if (op === 'term') { openTermModal(parseInt(v, 10)); }
    else if (op === 'suggest') {
      var gq = document.getElementById('global-q');
      if (gq) { gq.value = v; gq.dispatchEvent(new Event('input')); gq.focus(); }
    } else if (op === 'save' || op === 'remove') {
      if (!SECTION_MAP[v]) return;
      var i = savedIds.indexOf(v);
      if (i >= 0) savedIds.splice(i, 1);
      else savedIds.unshift(v);
      saveJson(LS_SAVED, savedIds);
      updateMarksBadge();
      if (op === 'remove') openBookmarksModal();
      else {
        btn.classList.toggle('chosen', savedIds.indexOf(v) >= 0);
        btn.title = savedIds.indexOf(v) >= 0 ? '북마크 해제' : '북마크 저장';
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialogEl.open) dialogEl.close();
      else openSearchModal();
      return;
    }
    if (e.key === 'Escape') {
      if (dialogEl.open) dialogEl.close();
      if (!popover.hidden) popover.hidden = true;
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === '/' && !dialogEl.open) {
      e.preventDefault();
      openSearchModal();
    }
  });

  /* Hash Router */
  function route() {
    if (dialogEl.open) dialogEl.close();
    popover.hidden = true;
    var raw = (location.hash || '#overview').replace(/^#/, '');
    if (raw.indexOf('sec-') === 0) return;

    var parts = raw.split('/');
    var head = parts[0] || 'overview';
    var sub = parts[1] || '';

    if (head === 'guide') {
      renderGuide(sub || 'p1-legal-system');
    } else if (head === 'labs') {
      renderLabs(sub || 'lab-orderbook');
    } else if (head === 'compare') {
      renderCompare();
    } else if (head === 'glossary') {
      renderGlossary();
    } else {
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    mainEl.focus({ preventScroll: true });
  }

  initTheme();
  updateMarksBadge();
  window.addEventListener('hashchange', route);
  route();
})();
