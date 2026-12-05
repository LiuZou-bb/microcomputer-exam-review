/**
 * 《微机原理与接口技术（第3版）》期末复习系统 —— 核心渲染与交互引擎
 * 纯原生 ES5/ES6，零外部依赖，兼容 file:// 双击离线运行与本地 HTTP 服务器
 */
(function (global, doc) {
  'use strict';

  var DATA = global.MICRO_REVIEW_DATA || {
    schemaVersion: '1.0.0',
    progressStorageKey: 'micro_review_v1_progress',
    meta: {},
    chapters: [],
    pptMcqBank: { items: [], stats: {} },
    bigQuestions: []
  };
  var SVGS = global.MICRO_SVGS || {};
  var STORAGE_KEY = DATA.progressStorageKey || 'micro_review_v1_progress';

  /* ==================== 本地进度状态管理 ==================== */
  function createDefaultState() {
    return {
      schemaVersion: '1.0.0',
      updatedAt: new Date().toISOString(),
      masteredCards: [],
      chapterQuizzes: {},
      pptMcq: { answers: {}, wrongIds: [], bookmarkedIds: [] },
      bigQuestions: { masteredIds: [], preferredVariant: {} },
      uiPrefs: { theme: 'light', showReciteMask: false }
    };
  }

  function loadProgress() {
    var def = createDefaultState();
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      return {
        schemaVersion: '1.0.0',
        updatedAt: parsed.updatedAt || def.updatedAt,
        masteredCards: Array.isArray(parsed.masteredCards) ? parsed.masteredCards : [],
        chapterQuizzes: parsed.chapterQuizzes && typeof parsed.chapterQuizzes === 'object' ? parsed.chapterQuizzes : {},
        pptMcq: {
          answers: parsed.pptMcq && parsed.pptMcq.answers ? parsed.pptMcq.answers : {},
          wrongIds: parsed.pptMcq && Array.isArray(parsed.pptMcq.wrongIds) ? parsed.pptMcq.wrongIds : [],
          bookmarkedIds: parsed.pptMcq && Array.isArray(parsed.pptMcq.bookmarkedIds) ? parsed.pptMcq.bookmarkedIds : []
        },
        bigQuestions: {
          masteredIds: parsed.bigQuestions && Array.isArray(parsed.bigQuestions.masteredIds) ? parsed.bigQuestions.masteredIds : [],
          preferredVariant: parsed.bigQuestions && parsed.bigQuestions.preferredVariant ? parsed.bigQuestions.preferredVariant : {}
        },
        uiPrefs: {
          theme: parsed.uiPrefs && parsed.uiPrefs.theme === 'dark' ? 'dark' : 'light',
          showReciteMask: Boolean(parsed.uiPrefs && parsed.uiPrefs.showReciteMask)
        }
      };
    } catch (err) {
      return def;
    }
  }

  var state = loadProgress();
  var mcqFilter = { chapter: '全部', status: 'all' };
  var bqMaskMode = {}; // { 'bq-01': 'normal' | 'hide-code' | 'hide-comment' }

  function saveProgress() {
    state.updatedAt = new Date().toISOString();
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      // 隐私模式或存储受限时静默降级，不阻断页面交互
    }
  }

  /* ==================== 安全转义与轻量排版工具 ==================== */
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** 安全渲染行内 `code` 与 **bold**，严防 XSS */
  function formatInline(str) {
    var safe = escapeHtml(str);
    safe = safe.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    safe = safe.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return safe;
  }

  /* 词法着色所用的关键字集合（统一大写存储，汇编大小写不敏感） */
  function makeWordSet(list) {
    var set = {};
    list.split('|').forEach(function (w) { set[w] = true; });
    return set;
  }
  var ASM_DIRS = makeWordSet('SEGMENT|ENDS|ASSUME|PROC|ENDP|END|DB|DW|DD|EQU|ORG|OFFSET|PTR|WORD|BYTE|DWORD|DUP|FAR|NEAR');
  var ASM_KWS = makeWordSet('MOV|ADD|ADC|SUB|SBB|INC|DEC|CMP|MUL|DIV|AND|OR|XOR|NOT|TEST|SHL|SHR|SAL|SAR|ROL|ROR|' +
    'PUSH|POP|XCHG|LEA|IN|OUT|JMP|JE|JNE|JZ|JNZ|JA|JAE|JB|JBE|JNB|JNA|JG|JGE|JL|JLE|JC|JNC|LOOP|LOOPZ|LOOPNZ|' +
    'CALL|RET|INT|IRET|CLI|STI|CLD|STD|HLT|NOP|MOVSB|MOVSW|REP|' +
    'LOOPNE|LOOPE|PUSHF|POPF|IMUL|IDIV|NEG|INTO|CBW|CWD|JNBE|JNAE|JNLE|JNL|JNGE|JNG|JS|JNS|JO|JNO|JP|JPE|JNP|JPO');
  var ASM_REGS = makeWordSet('AX|BX|CX|DX|AH|AL|BH|BL|CH|CL|DH|DL|SI|DI|BP|SP|CS|DS|SS|ES|IP|FLAGS');
  var C_KWS = makeWordSet('int|unsigned|char|void|for|while|if|else|return|short|long');

  /** 将单个 token 转义后按需包裹着色 span（span 只包在已转义文本之外，绝不嵌入实体内部） */
  function wrapToken(text, cls) {
    var safe = escapeHtml(text);
    return cls ? '<span class="' + cls + '">' + safe + '</span>' : safe;
  }

  /**
   * 汇编/C 代码轻量语法着色：对原始代码做单遍词法扫描，
   * 依次识别 注释 / 字符串或字符字面量 / 标识符 / 数字 / 其他字符，
   * 每个 token 单独 escapeHtml 后再包 span，杜绝正则误命中 HTML 实体或标签。
   */
  function highlightCodeLine(code, lang) {
    var src = String(code === null || code === undefined ? '' : code);
    if (!src.trim()) return '&nbsp;';
    var isC = lang === 'c';
    var re = isC
      ? /(\/\/.*$|\/\*[\s\S]*?(?:\*\/|$))|('(?:[^'\\]|\\.)*'?|"(?:[^"\\]|\\.)*"?)|([A-Za-z_]\w*)|(\d\w*)|(\s+|[\s\S])/g
      : /(;.*$)|('[^']*'?|"[^"]*"?)|([A-Za-z_@?$.][\w@?$.]*)|(\d\w*)|(\s+|[\s\S])/g;
    var out = '';
    var m;
    while ((m = re.exec(src)) !== null) {
      if (m[0] === '') { re.lastIndex++; continue; }
      if (m[1] !== undefined) {
        out += wrapToken(m[1], 'tok-cmt');
      } else if (m[2] !== undefined) {
        out += wrapToken(m[2], 'tok-str');
      } else if (m[3] !== undefined) {
        var word = m[3];
        var cls = '';
        if (isC) {
          if (C_KWS[word]) cls = 'tok-kw';
        } else {
          var up = word.toUpperCase();
          if (ASM_DIRS[up]) cls = 'tok-dir';
          else if (ASM_KWS[up]) cls = 'tok-kw';
          else if (ASM_REGS[up]) cls = 'tok-reg';
        }
        out += wrapToken(word, cls);
      } else if (m[4] !== undefined) {
        var numOk = isC
          ? /^(0[xX][0-9a-fA-F]+|\d+)[uUlL]*$/.test(m[4])
          : /^[0-9][0-9A-Fa-f]*[HhBbDdOoQq]?$/.test(m[4]);
        out += wrapToken(m[4], numOk ? 'tok-num' : '');
      } else {
        out += escapeHtml(m[5]);
      }
    }
    return out;
  }

  function getPriorityClass(prio) {
    if (prio === '重中之重') return 'prio-top';
    if (prio === '核心必背') return 'prio-core';
    if (prio === '防漏补充') return 'prio-extra';
    return 'prio-high';
  }

  function renderDiagram(diagramId, fallbackTitle) {
    if (!diagramId || !SVGS[diagramId]) return '';
    var caption = fallbackTitle || '';
    if (!caption && Array.isArray(DATA.svgRegistry)) {
      for (var i = 0; i < DATA.svgRegistry.length; i++) {
        if (DATA.svgRegistry[i].id === diagramId) {
          caption = DATA.svgRegistry[i].title;
          break;
        }
      }
    }
    return '<div class="diagram-box">' + SVGS[diagramId] +
      (caption ? '<div class="diagram-caption">图示：' + escapeHtml(caption) + '</div>' : '') +
      '</div>';
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = doc.getElementById('toast-bar');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 2200);
  }

  /* ==================== 统计计算与总览/导航渲染 ==================== */
  function getAllCards() {
    var list = [];
    var chs = DATA.chapters || [];
    for (var i = 0; i < chs.length; i++) {
      var cards = chs[i].cards || [];
      for (var j = 0; j < cards.length; j++) list.push(cards[j]);
    }
    return list;
  }

  function computeStats() {
    var cards = getAllCards();
    var cardIds = {};
    for (var i = 0; i < cards.length; i++) cardIds[cards[i].id] = true;
    var masteredCardsCount = state.masteredCards.filter(function (id) { return cardIds[id]; }).length;

    var mcqItems = (DATA.pptMcqBank && DATA.pptMcqBank.items) || [];
    var mcqDone = 0;
    var mcqCorrect = 0;
    for (var k = 0; k < mcqItems.length; k++) {
      var ans = state.pptMcq.answers[mcqItems[k].id];
      if (ans !== undefined && ans !== '') {
        mcqDone++;
        if (ans === mcqItems[k].answer) mcqCorrect++;
      }
    }

    var bqs = DATA.bigQuestions || [];
    var bqIds = {};
    for (var b = 0; b < bqs.length; b++) bqIds[bqs[b].id] = true;
    var masteredBqCount = state.bigQuestions.masteredIds.filter(function (id) { return bqIds[id]; }).length;

    var totalUnits = cards.length + mcqItems.length + bqs.length;
    var doneUnits = masteredCardsCount + mcqCorrect + masteredBqCount;
    var pct = totalUnits > 0 ? Math.round((doneUnits / totalUnits) * 100) : 0;

    return {
      totalCards: cards.length,
      masteredCards: masteredCardsCount,
      totalMcq: mcqItems.length,
      mcqDone: mcqDone,
      mcqCorrect: mcqCorrect,
      totalBq: bqs.length,
      masteredBq: masteredBqCount,
      overallPct: pct
    };
  }

  function renderSidebarNav() {
    var ul = doc.getElementById('nav-list-main');
    if (!ul) return;
    var html = '<li><a href="#sec-overview" class="nav-link active" data-target="sec-overview">' +
      '<span class="nav-link-main"><span>复习总览与勘误</span><span class="nav-link-sub">进度仪表盘 · 必看勘误</span></span>' +
      '</a></li>';

    var chs = DATA.chapters || [];
    for (var i = 0; i < chs.length; i++) {
      var ch = chs[i];
      var total = (ch.cards || []).length;
      var done = (ch.cards || []).filter(function (c) { return state.masteredCards.indexOf(c.id) >= 0; }).length;
      var badgeCls = total > 0 && done === total ? 'nav-count-badge badge-done' : 'nav-count-badge';
      html += '<li><a href="#' + escapeHtml(ch.id) + '" class="nav-link" data-target="' + escapeHtml(ch.id) + '">' +
        '<span class="nav-link-main">' +
          '<span>' + escapeHtml(ch.label) + ' · ' + escapeHtml(ch.title) + '</span>' +
          '<span class="nav-link-sub">' + escapeHtml(ch.importance || '') + '</span>' +
        '</span>' +
        '<span class="' + badgeCls + '" id="nav-cnt-' + escapeHtml(ch.id) + '">' + done + '/' + total + '</span>' +
      '</a></li>';
    }
    ul.innerHTML = html;

    var mcqCount = (DATA.pptMcqBank && DATA.pptMcqBank.items) ? DATA.pptMcqBank.items.length : 0;
    var bqCount = (DATA.bigQuestions || []).length;
    var mcqBadge = doc.getElementById('nav-badge-mcq');
    var bqBadge = doc.getElementById('nav-badge-bq');
    if (mcqBadge) mcqBadge.textContent = mcqCount + '题';
    if (bqBadge) bqBadge.textContent = bqCount + '题';
  }

  function renderOverview() {
    var box = doc.getElementById('overview-container');
    if (!box) return;
    var meta = DATA.meta || {};
    var st = computeStats();
    var errata = Array.isArray(meta.errataHighlights) ? meta.errataHighlights : [];

    var errataHtml = errata.length ? renderReviewSupport('教材勘误与复习提示',
      '<ul class="errata-list">' +
        errata.map(function (item) { return '<li>' + formatInline(item) + '</li>'; }).join('') +
      '</ul>'
    ) : '';

    box.innerHTML =
      '<div class="hero-card">' +
        '<h2 class="hero-title">' + escapeHtml(meta.courseTitle || '微机原理与接口技术（第3版）期末复习系统') + '</h2>' +
        '<p class="hero-meta">' + escapeHtml(meta.textbook || '') + (meta.pdfOffsetRule ? ' ｜ ' + escapeHtml(meta.pdfOffsetRule) : '') + '</p>' +
        '<div class="stats-grid">' +
          '<div class="stat-box"><div class="stat-value" id="stat-overall-pct">' + st.overallPct + '%</div><div class="stat-label">综合掌握度</div></div>' +
          '<div class="stat-box"><div class="stat-value" id="stat-cards-cnt">' + st.masteredCards + ' / ' + st.totalCards + '</div><div class="stat-label">核心考点卡片</div></div>' +
          '<div class="stat-box"><div class="stat-value" id="stat-mcq-cnt">' + st.mcqCorrect + ' / ' + st.totalMcq + '</div><div class="stat-label">PPT 专练答对</div></div>' +
          '<div class="stat-box"><div class="stat-value" id="stat-bq-cnt">' + st.masteredBq + ' / ' + st.totalBq + '</div><div class="stat-label">底部大题掌握</div></div>' +
        '</div>' +
      '</div>' + errataHtml;

    var footerMeta = doc.getElementById('footer-meta-text');
    if (footerMeta && meta.textbook) {
      footerMeta.textContent = meta.courseTitle + ' · ' + meta.textbook + ' · 核实日期：' + (meta.lastVerifiedDate || '');
    }
  }

  function updateProgressUI() {
    var st = computeStats();
    var hpText = doc.getElementById('header-progress-text');
    var hpFill = doc.getElementById('header-progress-fill');
    if (hpText) hpText.textContent = st.overallPct + '%';
    if (hpFill) hpFill.style.width = st.overallPct + '%';

    var s1 = doc.getElementById('stat-overall-pct');
    var s2 = doc.getElementById('stat-cards-cnt');
    var s3 = doc.getElementById('stat-mcq-cnt');
    var s4 = doc.getElementById('stat-bq-cnt');
    if (s1) s1.textContent = st.overallPct + '%';
    if (s2) s2.textContent = st.masteredCards + ' / ' + st.totalCards;
    if (s3) s3.textContent = st.mcqCorrect + ' / ' + st.totalMcq;
    if (s4) s4.textContent = st.masteredBq + ' / ' + st.totalBq;

    var chs = DATA.chapters || [];
    for (var i = 0; i < chs.length; i++) {
      var ch = chs[i];
      var total = (ch.cards || []).length;
      var done = (ch.cards || []).filter(function (c) { return state.masteredCards.indexOf(c.id) >= 0; }).length;
      var el = doc.getElementById('nav-cnt-' + ch.id);
      if (el) {
        el.textContent = done + '/' + total;
        el.className = total > 0 && done === total ? 'nav-count-badge badge-done' : 'nav-count-badge';
      }
    }
  }

  /* ==================== 知识卡片与章节渲染 ==================== */
  function renderAnnotatedCode(block, extraClass) {
    var lang = block.language || 'asm';
    var lines = Array.isArray(block.lines) ? block.lines : [];
    var rows = '';
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      rows += '<tr class="code-line-row' + (ln.highlight ? ' is-highlight' : '') + '">' +
        '<td class="code-col-num">' + (i + 1) + '</td>' +
        '<td class="code-col-src">' + highlightCodeLine(ln.code, lang) + '</td>' +
        '<td class="code-col-cmt">' + formatInline(ln.comment || '') + '</td>' +
      '</tr>';
    }
    return '<div class="code-block-card ' + (extraClass || '') + '">' +
      '<div class="code-block-header">' +
        '<span>' + escapeHtml(block.title || block.label || '代码示例') + '</span>' +
        '<span class="code-lang-badge">' + escapeHtml(lang.toUpperCase()) + '</span>' +
      '</div>' +
      (block.note ? '<div class="code-note-bar">说明：' + formatInline(block.note) + '</div>' : '') +
      '<div class="table-scroll"><table class="code-lines-table"><tbody>' + rows + '</tbody></table></div>' +
    '</div>';
  }

  function renderReviewSupport(label, html) {
    if (!html) return '';
    return '<details class="review-support"><summary>' + escapeHtml(label) + '</summary>' +
      '<div class="review-support-content">' + html + '</div></details>';
  }

  function renderRecitePoints(points) {
    if (!points || !points.length) return '';
    return '<ul class="recite-points">' + points.map(function (point) {
      return '<li><span class="recite-mask">' + formatInline(point) + '</span></li>';
    }).join('') + '</ul>';
  }

  function renderReciteBlock(label, html) {
    return '<div class="recite-block"><h4 class="recite-block-title">' + escapeHtml(label) + '</h4>' + html + '</div>';
  }

  function renderKnowledgeCard(card) {
    var isMastered = state.masteredCards.indexOf(card.id) >= 0;
    var parts = [];
    var reciteHtml = renderRecitePoints(card.recitePoints);

    if (card.sourceRef) {
      parts.push('<div class="card-source-ref">出处溯源：' + escapeHtml(card.sourceRef) + '</div>');
    }
    if (card.summary) {
      parts.push('<p class="review-context">' + formatInline(card.summary) + '</p>');
    }
    if (Array.isArray(card.principle) && card.principle.length) {
      parts.push('<div class="block-heading">底层原理深度解析</div><ul class="principle-list">' +
        card.principle.map(function (p) { return '<li>' + formatInline(p) + '</li>'; }).join('') +
      '</ul>');
    }
    if (Array.isArray(card.verbatimQuotes) && card.verbatimQuotes.length) {
      card.verbatimQuotes.forEach(function (q) {
        reciteHtml += '<div class="verbatim-box">' +
          '<div class="verbatim-label">' + escapeHtml(q.label || '必背原文') + '</div>' +
          '<div class="verbatim-text recite-mask">' + formatInline(q.text || '') + '</div>' +
          (q.ref ? '<div class="verbatim-ref">—— ' + escapeHtml(q.ref) + '</div>' : '') +
        '</div>';
      });
    }
    if (card.diagramId) {
      var diagram = renderDiagram(card.diagramId, card.title);
      if (card.reciteDiagram) reciteHtml += diagram;
      else parts.push(diagram);
    }
    if (Array.isArray(card.formulas) && card.formulas.length) {
      parts.push('<div class="block-heading">核心公式与参数定义</div>');
      card.formulas.forEach(function (f) {
        var symHtml = Array.isArray(f.symbols) && f.symbols.length
          ? '<ul class="formula-symbols">' + f.symbols.map(function (s) {
              return '<li><code class="inline-code">' + escapeHtml(s.symbol) + '</code>：' + formatInline(s.meaning) + '</li>';
            }).join('') + '</ul>' : '';
        parts.push('<div class="formula-card">' +
          '<div class="formula-name">' + escapeHtml(f.name) + '</div>' +
          '<div class="formula-expr recite-mask">' + escapeHtml(f.expression) + '</div>' +
          symHtml +
          (f.note ? '<div class="formula-note">提示：' + formatInline(f.note) + '</div>' : '') +
        '</div>');
      });
    }
    if (Array.isArray(card.tables) && card.tables.length) {
      card.tables.forEach(function (tb) {
        var th = (tb.headers || []).map(function (h) { return '<th>' + formatInline(h) + '</th>'; }).join('');
        var trs = (tb.rows || []).map(function (r) {
          return '<tr>' + r.map(function (cell) { return '<td>' + formatInline(cell) + '</td>'; }).join('') + '</tr>';
        }).join('');
        parts.push('<div class="table-wrap">' +
          (tb.title ? '<div class="table-title">' + escapeHtml(tb.title) + '</div>' : '') +
          '<div class="table-scroll"><table class="data-table"><thead><tr>' + th + '</tr></thead><tbody>' + trs + '</tbody></table></div>' +
          (tb.caption ? '<div class="table-caption">' + formatInline(tb.caption) + '</div>' : '') +
        '</div>');
      });
    }
    if (Array.isArray(card.workedExamples) && card.workedExamples.length) {
      parts.push('<div class="block-heading">经典例题分步演算</div>');
      card.workedExamples.forEach(function (ex) {
        parts.push('<div class="example-box">' +
          '<div class="example-title">' + escapeHtml(ex.title) + (ex.sourceRef ? '（' + escapeHtml(ex.sourceRef) + '）' : '') + '</div>' +
          '<div class="example-problem"><strong>题目：</strong>' + formatInline(ex.problem) + '</div>' +
          '<ol class="example-steps">' + (ex.steps || []).map(function (s) { return '<li>' + formatInline(s) + '</li>'; }).join('') + '</ol>' +
          '<div class="example-answer recite-mask">答案：' + formatInline(ex.answer) + '</div>' +
          (ex.hexWarning ? '<div class="hex-warning">避坑提醒：' + formatInline(ex.hexWarning) + '</div>' : '') +
        '</div>');
      });
    }
    if (Array.isArray(card.codeBlocks) && card.codeBlocks.length) {
      parts.push('<div class="block-heading">核心汇编代码与逐句解释</div>');
      card.codeBlocks.forEach(function (cb) { parts.push(renderAnnotatedCode(cb)); });
    }
    var hasTips = Array.isArray(card.memoryTips) && card.memoryTips.length;
    var hasPit = Array.isArray(card.pitfalls) && card.pitfalls.length;
    if (hasTips || hasPit) {
      parts.push('<div class="tips-grid">' +
        (hasTips ? '<div class="tip-box"><h5>记忆口诀与速记技巧</h5><ul>' + card.memoryTips.map(function (t) { return '<li>' + formatInline(t) + '</li>'; }).join('') + '</ul></div>' : '') +
        (hasPit ? '<div class="pitfall-box"><h5>高频易错点与勘误</h5><ul>' + card.pitfalls.map(function (p) { return '<li>' + formatInline(p) + '</li>'; }).join('') + '</ul></div>' : '') +
      '</div>');
    }

    return '<article id="card-' + escapeHtml(card.id) + '" class="knowledge-card' + (isMastered ? ' is-mastered' : '') + '" data-card-id="' + escapeHtml(card.id) + '">' +
      '<div class="card-header">' +
        '<div class="card-title-group">' +
          '<span class="card-id-tag">' + escapeHtml(card.id.toUpperCase()) + '</span>' +
          '<h3 class="card-title-text">' + escapeHtml(card.title) + '</h3>' +
          '<span class="priority-badge ' + getPriorityClass(card.priority) + '">' + escapeHtml(card.priority || '核心必背') + '</span>' +
        '</div>' +
        '<div class="card-header-right">' +
          '<button type="button" class="master-check-btn' + (isMastered ? ' active' : '') + '" data-action="toggle-master-card" data-id="' + escapeHtml(card.id) + '">' + (isMastered ? '✓ 已掌握' : '标记掌握') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="card-body">' +
        renderReciteBlock('必背与必会', reciteHtml) +
        renderReviewSupport('辅助理解与记忆', parts.join('')) +
      '</div>' +
    '</article>';
  }

  /** 填空答案归一化：去空白、统一大写；十六进制带 H 后缀时去掉前导 0（至少保留一位，0FAH ≡ FAH，00H → 0H） */
  function normalizeFill(val) {
    var s = String(val === null || val === undefined ? '' : val).trim().toUpperCase().replace(/\s+/g, '');
    if (/^0+[0-9A-F]+H$/.test(s)) {
      s = s.replace(/^0+(?=[0-9A-F]+H$)/, '');
    }
    return s;
  }

  function renderChapterQuizItem(chId, q, idx) {
    var chRec = state.chapterQuizzes[chId] || { answers: {} };
    var userAns = chRec.answers ? chRec.answers[q.id] : undefined;
    var answered = userAns !== undefined && userAns !== '';
    var isCorrect = false;
    if (answered) {
      isCorrect = q.type === 'fill'
        ? normalizeFill(userAns) === normalizeFill(q.answer)
        : String(userAns) === String(q.answer);
    }

    var bodyHtml = '';
    if (q.type === 'fill') {
      bodyHtml = '<form class="fill-row" data-ch="' + escapeHtml(chId) + '" data-qid="' + escapeHtml(q.id) + '">' +
        '<input type="text" class="fill-input" id="input-' + escapeHtml(q.id) + '" value="' + escapeHtml(userAns || '') + '" aria-labelledby="question-' + escapeHtml(q.id) + '" placeholder="输入答案（不区分大小写）">' +
        '<button type="submit" class="btn-primary">核对答案</button>' +
      '</form>';
    } else {
      var opts = Array.isArray(q.options) && q.options.length ? q.options : (q.type === 'judge' ? ['对', '错'] : []);
      bodyHtml = '<div class="quiz-options">' + opts.map(function (opt) {
        var optKey = q.type === 'judge' ? opt : opt.trim().charAt(0).toUpperCase();
        var cls = 'quiz-opt-btn';
        if (answered) {
          if (optKey === String(q.answer)) cls += ' opt-correct';
          else if (optKey === String(userAns)) cls += ' opt-wrong';
        }
        return '<button type="button" class="' + cls + '" data-action="answer-ch-quiz" data-ch="' + escapeHtml(chId) + '" data-qid="' + escapeHtml(q.id) + '" data-val="' + escapeHtml(optKey) + '">' + formatInline(opt) + '</button>';
      }).join('') + '</div>';
    }

    var cardCls = 'quiz-card' + (answered ? (isCorrect ? ' status-correct' : ' status-wrong') : '');
    var analysisHtml = answered
      ? '<div class="quiz-analysis"><strong>' + (isCorrect ? '回答正确！' : '回答有误，正确答案：' + escapeHtml(q.answer)) + '</strong><br>' + formatInline(q.analysis || '') + '</div>'
      : '';

    return '<div class="' + cardCls + '" id="quiz-' + escapeHtml(q.id) + '">' +
      '<div class="quiz-q-header"><span class="card-id-tag">自测 ' + (idx + 1) + '</span><span class="nav-count-badge">' + (q.type === 'fill' ? '填空计算' : (q.type === 'judge' ? '判断' : '单选')) + '</span></div>' +
      '<div class="quiz-q-text" id="question-' + escapeHtml(q.id) + '">' + formatInline(q.question) + '</div>' +
      bodyHtml + analysisHtml +
    '</div>';
  }

  function renderChapters() {
    var container = doc.getElementById('chapters-container');
    if (!container) return;
    var chs = DATA.chapters || [];
    if (!chs.length) {
      container.innerHTML = '<div class="empty-state">核心章节数据待加载（当前为框架占位模式，等待导入第 1~8 章完整教学数据）。</div>';
      return;
    }

    container.innerHTML = chs.map(function (ch) {
      var goalsHtml = Array.isArray(ch.learningGoals) && ch.learningGoals.length
        ? '<ul class="chapter-goals">' + ch.learningGoals.map(function (g) { return '<li>' + formatInline(g) + '</li>'; }).join('') + '</ul>'
        : '';

      var bqLinksHtml = Array.isArray(ch.relatedBigQuestionIds) && ch.relatedBigQuestionIds.length
        ? '<div class="chapter-bq-links"><span>本章关联底部大题：</span>' + ch.relatedBigQuestionIds.map(function (bqId) {
            return '<a class="bq-jump-btn" href="#' + escapeHtml(bqId) + '">↓ 跳转大题 ' + escapeHtml(bqId.toUpperCase()) + '</a>';
          }).join('') + '</div>'
        : '';

      var cardsHtml = (ch.cards || []).map(renderKnowledgeCard).join('');
      var quizzesHtml = Array.isArray(ch.quizzes) && ch.quizzes.length
        ? '<div class="quiz-section-box" id="ch-quiz-box-' + escapeHtml(ch.id) + '">' +
            '<h3 class="block-heading" style="margin-top:0;">' + escapeHtml(ch.label) + '随堂自测（即时判分与解析）</h3>' +
            ch.quizzes.map(function (q, idx) { return renderChapterQuizItem(ch.id, q, idx); }).join('') +
          '</div>'
        : '';

      return '<section id="' + escapeHtml(ch.id) + '" class="chapter-block" data-chapter-id="' + escapeHtml(ch.id) + '">' +
        '<div class="chapter-header">' +
          '<div class="chapter-header-top">' +
            '<h2 class="chapter-title">' + escapeHtml(ch.label) + '：' + escapeHtml(ch.title) +
              '<span class="priority-badge ' + getPriorityClass(ch.importance) + '">' + escapeHtml(ch.importance || '核心必背') + '</span>' +
            '</h2>' +
          '</div>' +
          bqLinksHtml +
          renderReviewSupport('本章复习目标与教材页码',
            (ch.pageMapping ? '<div class="chapter-meta">教材与课件页码映射：' + escapeHtml(ch.pageMapping) + '</div>' : '') + goalsHtml) +
        '</div>' +
        cardsHtml + quizzesHtml +
      '</section>';
    }).join('');
  }

  /* ==================== 独立 PPT 选择题专练区渲染 ==================== */
  function renderPptMcqSection() {
    var container = doc.getElementById('ppt-mcq-container');
    if (!container) return;
    var bank = DATA.pptMcqBank || { items: [] };
    var allItems = Array.isArray(bank.items) ? bank.items : [];

    var chaptersSet = ['全部'];
    allItems.forEach(function (it) {
      if (it.chapter && chaptersSet.indexOf(it.chapter) < 0) chaptersSet.push(it.chapter);
    });

    var filtered = allItems.filter(function (it) {
      if (mcqFilter.chapter !== '全部' && it.chapter !== mcqFilter.chapter) return false;
      var ans = state.pptMcq.answers[it.id];
      if (mcqFilter.status === 'unanswered' && ans) return false;
      if (mcqFilter.status === 'wrong' && state.pptMcq.wrongIds.indexOf(it.id) < 0) return false;
      if (mcqFilter.status === 'bookmarked' && state.pptMcq.bookmarkedIds.indexOf(it.id) < 0) return false;
      return true;
    });

    var doneCnt = 0, rightCnt = 0, wrongCnt = 0, bookmarkedCnt = 0;
    allItems.forEach(function (it) {
      var a = state.pptMcq.answers[it.id];
      if (a) { doneCnt++; if (a === it.answer) rightCnt++; }
      if (state.pptMcq.wrongIds.indexOf(it.id) >= 0) wrongCnt++;
      if (state.pptMcq.bookmarkedIds.indexOf(it.id) >= 0) bookmarkedCnt++;
    });
    var acc = doneCnt > 0 ? Math.round((rightCnt / doneCnt) * 100) : 0;

    var banner = '<div class="section-banner">' +
      '<h2 class="chapter-title" style="margin-bottom:6px;">' + escapeHtml(bank.title || 'PPT 选择题专练') + '</h2>' +
      '<p style="margin:0;color:var(--text-secondary);font-size:14px;">' + escapeHtml(bank.description || '') + '</p>' +
    '</div>';

    var toolbar = '<div class="mcq-toolbar">' +
      '<div class="filter-row"><span class="filter-label">按章筛选：</span>' +
        chaptersSet.map(function (c) {
          return '<button type="button" class="filter-chip' + (mcqFilter.chapter === c ? ' active' : '') + '" data-action="mcq-filter-ch" data-val="' + escapeHtml(c) + '">' + escapeHtml(c) + '</button>';
        }).join('') +
      '</div>' +
      '<div class="filter-row"><span class="filter-label">答题状态：</span>' +
        '<button type="button" class="filter-chip' + (mcqFilter.status === 'all' ? ' active' : '') + '" data-action="mcq-filter-status" data-val="all">全部题目</button>' +
        '<button type="button" class="filter-chip' + (mcqFilter.status === 'unanswered' ? ' active' : '') + '" data-action="mcq-filter-status" data-val="unanswered">未做</button>' +
        '<button type="button" class="filter-chip' + (mcqFilter.status === 'wrong' ? ' active' : '') + '" data-action="mcq-filter-status" data-val="wrong">错题本 (' + wrongCnt + ')</button>' +
        '<button type="button" class="filter-chip' + (mcqFilter.status === 'bookmarked' ? ' active' : '') + '" data-action="mcq-filter-status" data-val="bookmarked">已收藏 (' + bookmarkedCnt + ')</button>' +
      '</div>' +
      '<div class="mcq-stats-bar">' +
        '<span>总题数：<strong>' + allItems.length + '</strong> ｜ 已做：<strong>' + doneCnt + '</strong> ｜ 正确率：<strong>' + acc + '%</strong> ｜ 错题：<strong>' + state.pptMcq.wrongIds.length + '</strong> ｜ 当前显示：<strong>' + filtered.length + '</strong> 题</span>' +
        '<button type="button" class="btn-secondary" data-action="reset-mcq">一键重做 PPT 题库</button>' +
      '</div>' +
    '</div>';

    var listHtml = !allItems.length
      ? '<div class="empty-state">暂无课件选择题。</div>'
      : (!filtered.length
          ? '<div class="empty-state">当前筛选条件下暂无题目，请切换筛选条件查看。</div>'
          : filtered.map(renderPptMcqItem).join(''));

    container.innerHTML = banner + toolbar + listHtml;
  }

  function renderPptMcqItem(it) {
    var userAns = state.pptMcq.answers[it.id];
    var answered = Boolean(userAns);
    var isRight = answered && userAns === it.answer;
    var isBm = state.pptMcq.bookmarkedIds.indexOf(it.id) >= 0;

    var optsHtml = (it.options || []).map(function (opt) {
      var val = opt.trim().charAt(0).toUpperCase();
      var cls = 'quiz-opt-btn';
      if (answered) {
        if (val === it.answer) cls += ' opt-correct';
        else if (val === userAns) cls += ' opt-wrong';
      }
      return '<button type="button" class="' + cls + '" data-action="answer-ppt-mcq" data-id="' + escapeHtml(it.id) + '" data-val="' + escapeHtml(val) + '">' + formatInline(opt) + '</button>';
    }).join('');

    var analysisHtml = answered ? (
      '<div class="quiz-analysis">' +
        '<strong>' + (isRight ? '回答正确！' : '回答错误，正确答案：' + escapeHtml(it.answer)) + '</strong>' +
        (it.examNote ? ' <span class="priority-badge prio-core">' + escapeHtml(it.examNote) + '</span>' : '') +
        '<div style="margin-top:5px;">' + formatInline(it.analysis || '') + '</div>' +
      '</div>'
    ) : '';

    return '<article class="quiz-card' + (answered ? (isRight ? ' status-correct' : ' status-wrong') : '') + '" id="mcq-' + escapeHtml(it.id) + '">' +
      '<div class="quiz-q-header">' +
        '<div class="card-title-group">' +
          '<span class="card-id-tag">' + escapeHtml(it.id.toUpperCase()) + '</span>' +
          '<span class="nav-count-badge">' + escapeHtml(it.chapter || '') + '</span>' +
          '<span style="font-size:12px;color:var(--text-muted);">' + escapeHtml(it.slideRef || '') + '</span>' +
        '</div>' +
        '<button type="button" class="bookmark-btn' + (isBm ? ' active' : '') + '" data-action="toggle-mcq-bookmark" data-id="' + escapeHtml(it.id) + '">' + (isBm ? '★ 已收藏' : '☆ 收藏') + '</button>' +
      '</div>' +
      '<div class="quiz-q-text">' + formatInline(it.question) + '</div>' +
      '<div class="quiz-options">' + optsHtml + '</div>' +
      analysisHtml +
    '</article>';
  }

  /* ==================== 页面最底部：大题与程序设计题专区 ==================== */
  function renderBigQuestionCard(bq, idx) {
    var isMastered = state.bigQuestions.masteredIds.indexOf(bq.id) >= 0;
    var variants = Array.isArray(bq.codeVariants) ? bq.codeVariants : [];
    var activeVarId = state.bigQuestions.preferredVariant[bq.id] || (variants[0] ? variants[0].variantId : '');
    var activeVar = variants[0] || null;
    for (var i = 0; i < variants.length; i++) {
      if (variants[i].variantId === activeVarId) { activeVar = variants[i]; break; }
    }
    var mask = bqMaskMode[bq.id] || 'code-only';
    var maskCls = { 'code-only': 'code-only', 'hide-code': 'mask-code', 'hide-comment': 'mask-comment' }[mask] || '';

    var calcHtml = Array.isArray(bq.calculations) && bq.calculations.length ? (
      '<div class="block-heading">关键数值 / 控制字逐位推导</div>' +
      bq.calculations.map(function (c) {
        return '<div class="example-box">' +
          '<div class="example-title">' + escapeHtml(c.title) + '</div>' +
          '<ol class="example-steps">' + (c.steps || []).map(function (s) { return '<li>' + formatInline(s) + '</li>'; }).join('') + '</ol>' +
          '<div class="example-answer recite-mask">推导结果：' + formatInline(c.result) + '</div>' +
        '</div>';
      }).join('')
    ) : '';

    var diagram = renderDiagram(bq.diagramId, bq.title);
    var requiredDiagram = bq.extraDiagramId ? renderDiagram(bq.extraDiagramId, '例 8.1 必会时序图') : '';

    var codeAreaHtml = variants.length ? (
      '<div class="block-heading">代码与默写</div>' +
      '<div class="variant-tabs-bar">' +
        '<div class="variant-tabs">' +
          variants.map(function (v) {
            return '<button type="button" class="btn-secondary' + (activeVar && v.variantId === activeVar.variantId ? ' active' : '') + '" data-action="switch-bq-variant" data-bq="' + escapeHtml(bq.id) + '" data-var="' + escapeHtml(v.variantId) + '">' + escapeHtml(v.label) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="mask-mode-bar">' +
          '<button type="button" class="filter-chip' + (mask === 'code-only' ? ' active' : '') + '" data-action="set-bq-mask" data-bq="' + escapeHtml(bq.id) + '" data-mode="code-only">仅代码</button>' +
          '<button type="button" class="filter-chip' + (mask === 'normal' ? ' active' : '') + '" data-action="set-bq-mask" data-bq="' + escapeHtml(bq.id) + '" data-mode="normal">显示注释</button>' +
          '<button type="button" class="filter-chip' + (mask === 'hide-code' ? ' active' : '') + '" data-action="set-bq-mask" data-bq="' + escapeHtml(bq.id) + '" data-mode="hide-code">隐代码默写</button>' +
          '<button type="button" class="filter-chip' + (mask === 'hide-comment' ? ' active' : '') + '" data-action="set-bq-mask" data-bq="' + escapeHtml(bq.id) + '" data-mode="hide-comment">隐注释自述</button>' +
        '</div>' +
      '</div>' +
      (mask.startsWith('hide-') ? '<p class="code-mask-hint">点击代码行逐行核对。</p>' : '') +
      (activeVar ? renderAnnotatedCode(activeVar, maskCls) : '')
    ) : '';

    var supportHtml = '<div class="card-source-ref">出处：' + escapeHtml(bq.sourceRef || '') + '</div>' +
      (bq.ideaSteps && bq.ideaSteps.length ? '<div class="block-heading">解题思路</div><ol class="example-steps">' + bq.ideaSteps.map(function (s) { return '<li>' + formatInline(s) + '</li>'; }).join('') + '</ol>' : '') +
      diagram + calcHtml +
      '<div class="tips-grid">' +
        (bq.memorizeTips && bq.memorizeTips.length ? '<div class="tip-box"><h5>默写口诀</h5><ul>' + bq.memorizeTips.map(function (m) { return '<li>' + formatInline(m) + '</li>'; }).join('') + '</ul></div>' : '') +
        (bq.pitfalls && bq.pitfalls.length ? '<div class="pitfall-box"><h5>易错提醒</h5><ul>' + bq.pitfalls.map(function (p) { return '<li>' + formatInline(p) + '</li>'; }).join('') + '</ul></div>' : '') +
      '</div>';

    return '<article id="' + escapeHtml(bq.id) + '" class="bq-card' + (isMastered ? ' is-mastered' : '') + '" data-bq-id="' + escapeHtml(bq.id) + '">' +
      '<div class="card-header">' +
        '<div class="card-title-group">' +
          '<span class="card-id-tag">大题 ' + (idx + 1) + '</span>' +
          '<span class="nav-count-badge">' + escapeHtml(bq.tag || '') + '</span>' +
          '<h3 class="card-title-text">' + escapeHtml(bq.title) + '</h3>' +
          '<span class="priority-badge ' + getPriorityClass(bq.priority) + '">' + escapeHtml(bq.priority || '重中之重') + '</span>' +
        '</div>' +
        '<div class="card-header-right">' +
          '<button type="button" class="master-check-btn' + (isMastered ? ' active' : '') + '" data-action="toggle-master-bq" data-id="' + escapeHtml(bq.id) + '">' + (isMastered ? '✓ 已掌握' : '标记掌握') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="bq-body">' +
        '<p class="bq-prompt"><strong>原题要求：</strong>' + formatInline(bq.problemStatement || '') + '</p>' +
        renderReciteBlock('必背与必会', renderRecitePoints(bq.recitePoints) + requiredDiagram) +
        codeAreaHtml + renderReviewSupport('解题步骤、推导与记忆辅助', supportHtml) +
      '</div>' +
    '</article>';
  }

  function renderBigQuestionsSection() {
    var container = doc.getElementById('big-questions-container');
    if (!container) return;
    var bqs = DATA.bigQuestions || [];
    var banner = '<div class="section-banner section-banner-bq">' +
      '<h2 class="chapter-title" style="margin-bottom:6px;">页面底部专区：大题与程序设计题冲刺（' + bqs.length + ' 题）</h2>' +
      '<p class="review-context">题干、必会要点和默写代码直接显示，推导与记忆辅助可按题展开。</p>' +
    '</div>';

    if (!bqs.length) {
      container.innerHTML = banner + '<div class="empty-state">暂无大题。</div>';
      return;
    }
    container.innerHTML = banner + bqs.map(renderBigQuestionCard).join('');
  }

  /* ==================== 全局实时全文检索 ==================== */
  function extractSnippet(text, kw) {
    var raw = String(text || '');
    var idx = raw.toLowerCase().indexOf(kw.toLowerCase());
    if (idx < 0) return escapeHtml(raw.slice(0, 72));
    var start = Math.max(0, idx - 24);
    var end = Math.min(raw.length, idx + kw.length + 46);
    var slice = (start > 0 ? '…' : '') + raw.slice(start, end) + (end < raw.length ? '…' : '');
    // 在原始文本上按关键词切分，再逐段转义，避免高亮命中已转义的 HTML 实体
    var lowSlice = slice.toLowerCase();
    var kwLow = kw.toLowerCase();
    var out = '';
    var pos = 0;
    var hit;
    while (kwLow && (hit = lowSlice.indexOf(kwLow, pos)) >= 0) {
      out += escapeHtml(slice.slice(pos, hit)) + '<span class="search-hl">' + escapeHtml(slice.slice(hit, hit + kw.length)) + '</span>';
      pos = hit + kw.length;
    }
    return out + escapeHtml(slice.slice(pos));
  }

  function runGlobalSearch(query) {
    var panel = doc.getElementById('search-results-panel');
    var clearBtn = doc.getElementById('btn-clear-search');
    var kw = String(query || '').trim();
    if (clearBtn) clearBtn.hidden = !kw;
    if (!panel) return;
    if (!kw) {
      panel.hidden = true;
      panel.innerHTML = '';
      return;
    }

    var kwLow = kw.toLowerCase();
    var hits = [];

    // 1. 检索知识卡片
    (DATA.chapters || []).forEach(function (ch) {
      (ch.cards || []).forEach(function (card) {
        var core = [card.id, card.title, (card.recitePoints || []).join(' '),
          (card.verbatimQuotes || []).map(function (q) { return q.text; }).join(' ')].join(' ');
        var support = [card.summary, (card.principle || []).join(' '),
          (card.pitfalls || []).join(' '), (card.memoryTips || []).join(' ')].join(' ');
        var coreMatch = core.toLowerCase().indexOf(kwLow) >= 0;
        var blob = coreMatch ? core : support;
        if (blob.toLowerCase().indexOf(kwLow) >= 0) {
          hits.push({
            kind: '知识卡片 · ' + ch.label,
            title: card.id.toUpperCase() + ' ' + card.title,
            snippet: extractSnippet(blob, kw),
            targetId: 'card-' + card.id,
            openSupport: !coreMatch
          });
        }
      });
    });

    // 2. 检索 PPT 题库
    ((DATA.pptMcqBank && DATA.pptMcqBank.items) || []).forEach(function (it) {
      var blob = [it.id, it.chapter, it.question, (it.options || []).join(' '), it.analysis].join(' ');
      if (blob.toLowerCase().indexOf(kwLow) >= 0) {
        hits.push({
          kind: 'PPT 专练 · ' + (it.chapter || ''),
          title: it.id.toUpperCase() + ' ' + it.question.slice(0, 46),
          snippet: extractSnippet(blob, kw),
          targetId: 'mcq-' + it.id,
          resetMcqFilter: true
        });
      }
    });

    // 3. 检索底部大题
    (DATA.bigQuestions || []).forEach(function (bq) {
      var core = [bq.id, bq.tag, bq.title, bq.problemStatement, (bq.recitePoints || []).join(' ')].join(' ');
      var support = [(bq.ideaSteps || []).join(' '), (bq.pitfalls || []).join(' '),
        (bq.memorizeTips || []).join(' ')].join(' ');
      var coreMatch = core.toLowerCase().indexOf(kwLow) >= 0;
      var blob = coreMatch ? core : support;
      if (blob.toLowerCase().indexOf(kwLow) >= 0) {
        hits.push({
          kind: '底部大题 · ' + (bq.tag || ''),
          title: bq.title,
          snippet: extractSnippet(blob, kw),
          targetId: bq.id,
          openSupport: !coreMatch
        });
      }
    });

    panel.hidden = false;
    if (!hits.length) {
      panel.innerHTML = '<div class="search-panel-header"><span>未找到与 “' + escapeHtml(kw) + '” 匹配的内容</span></div>' +
        '<p style="margin:0;font-size:13.5px;color:var(--text-muted);">建议换用简短关键词，例如：8086、物理地址、74LS373、8259A、补码、DMA、PUSH、ICW1。</p>';
      return;
    }

    panel.innerHTML = '<div class="search-panel-header">' +
      '<span>搜索 “' + escapeHtml(kw) + '” 共命中 ' + hits.length + ' 项（点击一键定位展开）</span>' +
      '<button type="button" class="btn-secondary" data-action="close-search" style="height:28px;padding:0 10px;">收起</button>' +
    '</div><div class="search-result-list">' +
      hits.slice(0, 40).map(function (h) {
        return '<button type="button" class="search-result-item" data-action="jump-search" data-target="' + escapeHtml(h.targetId) + '" data-reset-mcq="' + (h.resetMcqFilter ? '1' : '0') + '" data-open-support="' + (h.openSupport ? '1' : '0') + '">' +
          '<div class="search-item-meta">' + escapeHtml(h.kind) + '</div>' +
          '<div class="search-item-title">' + escapeHtml(h.title) + '</div>' +
          '<div class="search-item-snippet">' + h.snippet + '</div>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  /* ==================== 事件交互统一处理 ==================== */
  function toggleArrayItem(arr, val) {
    var i = arr.indexOf(val);
    if (i >= 0) { arr.splice(i, 1); return false; }
    arr.push(val);
    return true;
  }

  function findChapterQuiz(chId, qid) {
    var chs = DATA.chapters || [];
    for (var i = 0; i < chs.length; i++) {
      if (chs[i].id === chId) {
        var qs = chs[i].quizzes || [];
        for (var j = 0; j < qs.length; j++) {
          if (qs[j].id === qid) return { ch: chs[i], q: qs[j], idx: j };
        }
      }
    }
    return null;
  }

  function handleChapterQuizAnswer(chId, qid, val) {
    var found = findChapterQuiz(chId, qid);
    if (!found) return;
    if (!state.chapterQuizzes[chId]) state.chapterQuizzes[chId] = { answers: {}, score: 0, total: (found.ch.quizzes || []).length };
    state.chapterQuizzes[chId].answers[qid] = val;

    var score = 0;
    (found.ch.quizzes || []).forEach(function (q) {
      var a = state.chapterQuizzes[chId].answers[q.id];
      if (!a) return;
      var ok = q.type === 'fill' ? normalizeFill(a) === normalizeFill(q.answer) : String(a) === String(q.answer);
      if (ok) score++;
    });
    state.chapterQuizzes[chId].score = score;
    state.chapterQuizzes[chId].total = (found.ch.quizzes || []).length;
    saveProgress();

    var qNode = doc.getElementById('quiz-' + qid);
    if (qNode) {
      var wrap = doc.createElement('div');
      wrap.innerHTML = renderChapterQuizItem(chId, found.q, found.idx);
      qNode.parentNode.replaceChild(wrap.firstChild, qNode);
    }
  }

  function handleMainClick(e) {
    // 1. 背诵遮罩单条点击显露/隐藏
    var reciteEl = e.target.closest('.recite-mask');
    if (reciteEl && doc.body.classList.contains('recite-mode-on')) {
      var revealed = reciteEl.classList.toggle('is-revealed');
      reciteEl.setAttribute('aria-pressed', String(revealed));
      return;
    }

    // 2. 默写模式下点击代码行显露单行
    var codeRow = e.target.closest('.code-line-row');
    if (codeRow) {
      var codeCard = codeRow.closest('.code-block-card');
      if (codeCard && (codeCard.classList.contains('mask-code') || codeCard.classList.contains('mask-comment'))) {
        codeRow.classList.toggle('revealed-line');
        return;
      }
    }

    var actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    var act = actionEl.getAttribute('data-action');

    if (act === 'toggle-master-card') {
      e.stopPropagation();
      var cid = actionEl.getAttribute('data-id');
      var added = toggleArrayItem(state.masteredCards, cid);
      saveProgress();
      var cardEl = doc.getElementById('card-' + cid);
      if (cardEl) cardEl.classList.toggle('is-mastered', added);
      actionEl.classList.toggle('active', added);
      actionEl.textContent = added ? '✓ 已掌握' : '标记掌握';
      updateProgressUI();
      showToast(added ? '已标记为掌握' : '已取消掌握标记');
      return;
    }

    if (act === 'toggle-master-bq') {
      e.stopPropagation();
      var bid = actionEl.getAttribute('data-id');
      var bAdded = toggleArrayItem(state.bigQuestions.masteredIds, bid);
      saveProgress();
      var bqEl = doc.getElementById(bid);
      if (bqEl) bqEl.classList.toggle('is-mastered', bAdded);
      actionEl.classList.toggle('active', bAdded);
      actionEl.textContent = bAdded ? '✓ 已掌握' : '标记掌握';
      updateProgressUI();
      showToast(bAdded ? '大题已标记掌握！' : '已取消大题掌握标记');
      return;
    }

    if (act === 'answer-ch-quiz') {
      handleChapterQuizAnswer(actionEl.getAttribute('data-ch'), actionEl.getAttribute('data-qid'), actionEl.getAttribute('data-val'));
      return;
    }

    if (act === 'mcq-filter-ch') { mcqFilter.chapter = actionEl.getAttribute('data-val'); renderPptMcqSection(); return; }
    if (act === 'mcq-filter-status') { mcqFilter.status = actionEl.getAttribute('data-val'); renderPptMcqSection(); return; }

    if (act === 'answer-ppt-mcq') {
      var mid = actionEl.getAttribute('data-id');
      var mval = actionEl.getAttribute('data-val');
      var items = (DATA.pptMcqBank && DATA.pptMcqBank.items) || [];
      var target = null;
      for (var i = 0; i < items.length; i++) { if (items[i].id === mid) { target = items[i]; break; } }
      if (!target) return;
      state.pptMcq.answers[mid] = mval;
      var wIdx = state.pptMcq.wrongIds.indexOf(mid);
      if (mval !== target.answer && wIdx < 0) state.pptMcq.wrongIds.push(mid);
      if (mval === target.answer && wIdx >= 0) state.pptMcq.wrongIds.splice(wIdx, 1);
      saveProgress();
      renderPptMcqSection();
      updateProgressUI();
      return;
    }

    if (act === 'toggle-mcq-bookmark') {
      var bmId = actionEl.getAttribute('data-id');
      var bmOn = toggleArrayItem(state.pptMcq.bookmarkedIds, bmId);
      saveProgress();
      renderPptMcqSection();
      showToast(bmOn ? '已加入收藏本' : '已取消收藏');
      return;
    }

    if (act === 'reset-mcq') {
      if (!global.confirm('确定清空 PPT 专练区的作答记录与错题本吗？（收藏列表将保留）')) return;
      state.pptMcq.answers = {};
      state.pptMcq.wrongIds = [];
      saveProgress();
      renderPptMcqSection();
      updateProgressUI();
      showToast('已重置 PPT 选择题作答记录');
      return;
    }

    if (act === 'switch-bq-variant' || act === 'set-bq-mask') {
      var bqId = actionEl.dataset.bq;
      if (act === 'switch-bq-variant') {
        state.bigQuestions.preferredVariant[bqId] = actionEl.dataset.var;
        saveProgress();
      } else {
        bqMaskMode[bqId] = actionEl.dataset.mode;
      }
      var idx = DATA.bigQuestions.findIndex(function (bq) { return bq.id === bqId; });
      var oldCard = actionEl.closest('.bq-card');
      var wasOpen = oldCard.querySelector('.review-support').open;
      oldCard.outerHTML = renderBigQuestionCard(DATA.bigQuestions[idx], idx);
      var updatedCard = doc.getElementById(bqId);
      updatedCard.querySelector('.review-support').open = wasOpen;
      updateReciteControls(updatedCard, state.uiPrefs.showReciteMask);
      var activeControl = updatedCard.querySelector('[data-action="' + act + '"].active');
      if (activeControl) activeControl.focus({ preventScroll: true });
    }

  }

  /* ==================== 全局控件与启动入口 ==================== */
  function applyTheme(theme) {
    doc.documentElement.setAttribute('data-theme', theme);
    var icon = doc.getElementById('theme-icon');
    if (icon) icon.textContent = theme === 'dark' ? '☀' : '☾';
  }

  function applyReciteMode(on) {
    doc.body.classList.toggle('recite-mode-on', on);
    var btn = doc.getElementById('btn-recite-toggle');
    if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    updateReciteControls(doc, on);
  }

  function updateReciteControls(root, on) {
    root.querySelectorAll('.recite-mask').forEach(function (el) {
      if (on) {
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
        el.setAttribute('aria-pressed', String(el.classList.contains('is-revealed')));
      } else {
        el.removeAttribute('tabindex');
        el.removeAttribute('role');
        el.removeAttribute('aria-pressed');
        el.classList.remove('is-revealed');
      }
    });
  }

  function bindGlobalControls() {
    var mainEl = doc.getElementById('main-content');
    mainEl.addEventListener('click', handleMainClick);
    mainEl.addEventListener('submit', function (e) {
      var form = e.target;
      if (!form.matches('.fill-row')) return;
      e.preventDefault();
      var qid = form.dataset.qid;
      var input = doc.getElementById('input-' + qid);
      var answer = input.value.trim();
      if (!answer) { showToast('请先输入答案再核对'); input.focus(); return; }
      handleChapterQuizAnswer(form.dataset.ch, qid, answer);
      doc.getElementById('input-' + qid).focus({ preventScroll: true });
    });
    mainEl.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.recite-mask[role="button"]')) {
        e.preventDefault();
        e.target.click();
      }
    });

    var searchInp = doc.getElementById('global-search-input');
    var clearBtn = doc.getElementById('btn-clear-search');
    var searchPanel = doc.getElementById('search-results-panel');
    var searchBox = searchInp.closest('.header-search');
    searchInp.addEventListener('input', function () { runGlobalSearch(searchInp.value); });
    searchInp.addEventListener('focus', function () { runGlobalSearch(searchInp.value); });
    clearBtn.addEventListener('click', function () {
      searchInp.value = '';
      runGlobalSearch('');
      searchInp.focus();
    });
    searchBox.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape' || searchPanel.hidden) return;
      e.preventDefault();
      searchInp.focus();
      searchPanel.hidden = true;
    });
    searchPanel.addEventListener('click', function (e) {
      var button = e.target.closest('[data-action]');
      if (!button) return;
      if (button.dataset.action === 'close-search') {
        searchInp.focus();
        searchPanel.hidden = true;
        return;
      }
      if (button.dataset.resetMcq === '1') {
        mcqFilter = { chapter: '全部', status: 'all' };
        renderPptMcqSection();
      }
      var target = doc.getElementById(button.dataset.target);
      if (!target) return;
      searchPanel.hidden = true;
      if (button.dataset.openSupport === '1') {
        var details = target.querySelector('.review-support');
        if (details) details.open = true;
      }
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    doc.addEventListener('pointerdown', function (e) {
      if (!searchBox.contains(e.target)) searchPanel.hidden = true;
    });

    var themeBtn = doc.getElementById('btn-theme-toggle');
    if (themeBtn) themeBtn.addEventListener('click', function () {
      state.uiPrefs.theme = state.uiPrefs.theme === 'dark' ? 'light' : 'dark';
      applyTheme(state.uiPrefs.theme);
      saveProgress();
    });

    var reciteBtn = doc.getElementById('btn-recite-toggle');
    if (reciteBtn) reciteBtn.addEventListener('click', function () {
      state.uiPrefs.showReciteMask = !state.uiPrefs.showReciteMask;
      applyReciteMode(state.uiPrefs.showReciteMask);
      saveProgress();
      showToast(state.uiPrefs.showReciteMask ? '已开启背诵遮罩：点击任意遮罩块显露答案' : '已关闭背诵遮罩');
    });

    var expandBtn = doc.getElementById('btn-expand-all');
    var collapseBtn = doc.getElementById('btn-collapse-all');
    if (expandBtn) expandBtn.addEventListener('click', function () {
      doc.querySelectorAll('.review-support').forEach(function (el) { el.open = true; });
      showToast('已展开辅助内容');
    });
    if (collapseBtn) collapseBtn.addEventListener('click', function () {
      doc.querySelectorAll('.review-support').forEach(function (el) { el.open = false; });
      showToast('已收起辅助内容');
    });

    var exportBtn = doc.getElementById('btn-export-progress');
    if (exportBtn) exportBtn.addEventListener('click', function () {
      try {
        var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = doc.createElement('a');
        a.href = url;
        a.download = 'micro-review-progress.json';
        a.click();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        showToast('学习进度已导出为 JSON');
      } catch (err) { showToast('当前环境不支持文件导出'); }
    });

    var resetBtn = doc.getElementById('btn-reset-progress');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      if (!global.confirm('确定要清空所有学习进度、自测答案与错题记录吗？')) return;
      var keepTheme = state.uiPrefs.theme;
      state = createDefaultState();
      state.uiPrefs.theme = keepTheme;
      saveProgress();
      initRender();
      showToast('已重置全部学习进度');
    });

    // 移动端抽屉菜单
    var sidebar = doc.getElementById('sidebar');
    var backdrop = doc.getElementById('sidebar-backdrop');
    var menuBtn = doc.getElementById('btn-menu-toggle');
    var closeBtn = doc.getElementById('btn-sidebar-close');
    var drawerViewport = global.matchMedia('(max-width: 1024px)');
    sidebar.inert = drawerViewport.matches;
    function setDrawer(open) {
      if (sidebar.classList.contains('is-open') === open) return;
      sidebar.classList.toggle('is-open', open);
      sidebar.inert = drawerViewport.matches && !open;
      backdrop.hidden = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      if (drawerViewport.matches) (open ? closeBtn : menuBtn).focus({ preventScroll: true });
    }
    if (menuBtn) menuBtn.addEventListener('click', function () { setDrawer(!sidebar.classList.contains('is-open')); });
    if (closeBtn) closeBtn.addEventListener('click', function () { setDrawer(false); });
    if (backdrop) backdrop.addEventListener('click', function () { setDrawer(false); });
    if (sidebar) sidebar.addEventListener('click', function (e) {
      if (e.target.closest('.nav-link, #btn-expand-all, #btn-collapse-all')) setDrawer(false);
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !e.defaultPrevented) setDrawer(false);
    });
    drawerViewport.addEventListener('change', function (e) {
      if (!e.matches) setDrawer(false);
      sidebar.inert = e.matches && !sidebar.classList.contains('is-open');
    });

    // 滚动监听：返回顶部按钮与当前导航高亮
    var backTop = doc.getElementById('btn-back-top');
    if (backTop) backTop.addEventListener('click', function () { global.scrollTo({ top: 0, behavior: 'smooth' }); });
    global.addEventListener('scroll', function () {
      if (backTop) backTop.hidden = global.scrollY < 320;
      var links = doc.querySelectorAll('.sidebar .nav-link');
      var activeId = 'sec-overview';
      links.forEach(function (lnk) {
        var tid = lnk.getAttribute('data-target');
        var sec = tid ? doc.getElementById(tid) : null;
        if (sec && sec.getBoundingClientRect().top <= 130) activeId = tid;
      });
      links.forEach(function (lnk) {
        lnk.classList.toggle('active', lnk.getAttribute('data-target') === activeId);
      });
    }, { passive: true });
  }

  function initRender() {
    applyTheme(state.uiPrefs.theme);
    renderSidebarNav();
    renderOverview();
    renderChapters();
    renderPptMcqSection();
    renderBigQuestionsSection();
    applyReciteMode(state.uiPrefs.showReciteMask);
    updateProgressUI();
  }

  doc.addEventListener('DOMContentLoaded', function () {
    initRender();
    bindGlobalControls();
    if (/^#bq-bq-\d+$/.test(global.location.hash)) {
      global.location.hash = global.location.hash.replace('#bq-bq-', '#bq-');
    }
  });
})(window, document);
