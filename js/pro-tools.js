// =========================================================================
// v2.5.0 PRO TOOLS MODULE
// Features: Global Search (Ctrl+K), Print/PDF & Anki TSV, Vietnamese TTS,
// SVG Score Trend & Topic Heatmap, Exam Challenge Code (#challenge=),
// Pomodoro Timer, Recent Viewed Strip, Error-Type Tagging Widget,
// High-Yield Pinboard, Exam Auto-Recovery, Image Occlusion Editor,
// Copy AI Context Prompt, Daily Quota Telemetry.
// =========================================================================

// -------------------------------------------------------------------------
// 1. GLOBAL CROSS-COURSE SEARCH (Ctrl + K) — 21 Courses / 4,855+ Questions
// -------------------------------------------------------------------------
let globalSearchModalOpen = false;
let globalSearchDebounceTimer = null;

function openGlobalSearchModal(prefillQuery) {
  const modal = document.getElementById('globalSearchModal');
  const inp = document.getElementById('globalSearchInput');
  if (!modal) return;
  globalSearchModalOpen = true;
  modal.classList.remove('hidden');
  if (inp) {
    if (typeof prefillQuery === 'string') inp.value = prefillQuery;
    setTimeout(() => { inp.focus(); inp.select(); }, 30);
  }
  renderGlobalSearchResults();
}

function closeGlobalSearchModal() {
  const modal = document.getElementById('globalSearchModal');
  globalSearchModalOpen = false;
  if (modal) modal.classList.add('hidden');
}

function debouncedGlobalSearch() {
  if (globalSearchDebounceTimer) clearTimeout(globalSearchDebounceTimer);
  globalSearchDebounceTimer = setTimeout(renderGlobalSearchResults, 120);
}

function renderGlobalSearchResults() {
  const listEl = document.getElementById('globalSearchResultsList');
  const metaEl = document.getElementById('globalSearchMetaCount');
  if (!listEl) return;
  const kw = ((document.getElementById('globalSearchInput') || {}).value || '').trim().toLowerCase();
  const yrFilter = (document.getElementById('globalSearchYearFilter') || {}).value || 'all';
  const typeFilter = (document.getElementById('globalSearchTypeFilter') || {}).value || 'all';

  if (typeof COURSE_BANKS_DATA === 'undefined') return;
  const courses = Object.values(COURSE_BANKS_DATA);

  if (!kw && typeFilter === 'all' && yrFilter === 'all') {
    if (metaEl) metaEl.textContent = 'Nhập từ khóa để tìm xuyên ' + courses.length + ' học phần';
    listEl.innerHTML = '<div class="p-6 text-center space-y-2 text-xs text-slate-500">' +
      '<div class="text-2xl">🔍</div>' +
      '<div class="font-bold text-slate-700">Tìm nhanh xuyên toàn bộ ' + courses.length + ' học phần ĐHYHN (Y1–Y5)</div>' +
      '<div>Thử gõ: <button type="button" onclick="openGlobalSearchModal(\'Biotin\')" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-teal-50 font-semibold text-teal-800">Biotin</button> ' +
      '<button type="button" onclick="openGlobalSearchModal(\'phản vệ\')" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-teal-50 font-semibold text-teal-800">phản vệ</button> ' +
      '<button type="button" onclick="openGlobalSearchModal(\'dịch não tủy\')" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-teal-50 font-semibold text-teal-800">dịch não tủy</button> ' +
      '<button type="button" onclick="openGlobalSearchModal(\'ΔG\')" class="px-2 py-0.5 rounded bg-slate-100 hover:bg-teal-50 font-semibold text-teal-800">ΔG</button></div>' +
    '</div>';
    return;
  }

  const hits = [];
  const maxHits = 60;
  let totalMatches = 0;

  for (let ci = 0; ci < courses.length; ci++) {
    const c = courses[ci];
    if (yrFilter !== 'all' && c.year !== yrFilter) continue;
    if (typeof hydrateCourseData === 'function') hydrateCourseData(c);
    const qs = c.questions || [];
    for (let qi = 0; qi < qs.length; qi++) {
      const q = qs[qi];
      if (typeFilter === 'trap' && !q.is_trap) continue;
      if (typeFilter === 'stem' && !q.stem_id) continue;
      if (typeFilter === 'calc' && !isCalculationQuestion(q)) continue;
      if (kw) {
        const hay = ((q.q || '') + ' ' + (q.ans || '') + ' ' + (q.topic || '') + ' ' + (q.exp || '').slice(0, 420) + ' ' + (q.options || []).join(' ')).toLowerCase();
        if (!hay.includes(kw)) continue;
      }
      totalMatches++;
      if (hits.length < maxHits) {
        hits.push({ course: c, q: q });
      }
    }
  }

  if (metaEl) {
    metaEl.textContent = totalMatches > maxHits
      ? ('Hiển thị ' + maxHits + ' / ' + totalMatches + ' kết quả khớp')
      : (totalMatches + ' kết quả khớp');
  }

  if (hits.length === 0) {
    listEl.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy câu hỏi nào khớp với "' + escapeHtml(kw) + '".</div>';
    return;
  }

  listEl.innerHTML = hits.map(item => {
    const c = item.course;
    const q = item.q;
    const qPreview = String(q.q || '').length > 165 ? String(q.q || '').slice(0, 165) + '…' : String(q.q || '');
    const ansPreview = String(q.ans || (q.options && q.options[q.correct_idx]) || '');
    return '<button type="button" onclick="jumpToGlobalSearchResult(\'' + escapeHtml(c.id) + '\', \'' + escapeHtml(q.id) + '\')" class="w-full text-left p-3 rounded-xl border border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40 transition space-y-1">' +
      '<div class="flex items-center gap-1.5 flex-wrap text-[11px]">' +
        '<span class="px-1.5 py-0.5 rounded bg-slate-900 text-white font-bold font-mono">' + escapeHtml(c.year) + '</span>' +
        '<span class="px-2 py-0.5 rounded bg-teal-50 text-teal-800 border border-teal-200 font-bold">' + escapeHtml(c.icon || '📘') + ' ' + escapeHtml(c.shortName || c.subjectName) + '</span>' +
        '<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-mono font-semibold">#' + q.num + '</span>' +
        '<span class="text-slate-500 truncate">' + escapeHtml(q.topic) + '</span>' +
        (q.is_trap ? '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">⚠️ Bẫy</span>' : '') +
      '</div>' +
      '<div class="text-xs sm:text-[13px] font-bold text-slate-900 leading-snug">' + escapeHtml(qPreview) + '</div>' +
      '<div class="text-[11px] text-emerald-800 font-semibold truncate">✓ ' + escapeHtml(ansPreview) + '</div>' +
    '</button>';
  }).join('');
}

function jumpToGlobalSearchResult(courseId, qId) {
  closeGlobalSearchModal();
  if (courseId && courseId !== activeCourseId && typeof switchActiveCourse === 'function') {
    switchActiveCourse(courseId, false);
  }
  const fp = document.getElementById('studyFilterPart');
  const ft = document.getElementById('studyFilterTopic');
  const fs = document.getElementById('studyFilterStatus');
  const fi = document.getElementById('studySearchInput');
  if (fp) fp.value = 'all';
  if (ft) ft.value = 'all';
  if (fs) fs.value = 'all';
  if (fi) fi.value = '';
  if (typeof switchTab === 'function') switchTab('study');
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  setTimeout(() => {
    if (typeof ensureStudyQuestionRendered === 'function') ensureStudyQuestionRendered(qId);
    const el = document.getElementById('card-' + qId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('card-jump-highlight');
      void el.offsetWidth;
      el.classList.add('card-jump-highlight');
      recordRecentViewedQuestion(qId);
    }
  }, 60);
}

// -------------------------------------------------------------------------
// 5. DAILY QUOTA & EXAM COUNTDOWN TELEMETRY
// -------------------------------------------------------------------------
function updateDailyQuotaTelemetryUI() {
  const pill = document.getElementById('telemetryDailyQuotaPill');
  if (!pill) return;
  const info = getDailyQuotaInfo();
  const countdownTxt = info.daysLeft !== null
    ? (info.daysLeft > 0 ? (' • Còn ' + info.daysLeft + ' ngày') : (info.daysLeft === 0 ? ' • Hôm nay thi!' : ''))
    : '';
  const doneCls = info.doneToday >= info.targetToday
    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
    : 'bg-teal-50/70 border-teal-200 text-teal-900';
  pill.className = 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold ' + doneCls;
  pill.title = 'Chỉ tiêu hôm nay: ' + info.doneToday + '/' + info.targetToday + ' câu (' + info.pct + '%) • Còn ' + info.unanswered + ' câu chưa làm, ' + info.dueSrs + ' SRS đến hạn';
  pill.innerHTML = '<span>🎯 Hôm nay:</span><span class="font-mono">' + info.doneToday + '/' + info.targetToday + '</span>' +
    '<span class="w-10 h-1.5 rounded-full bg-white/80 overflow-hidden inline-block border border-teal-200/70"><span class="block h-full bg-teal-600" style="width:' + info.pct + '%"></span></span>' +
    '<span class="hidden lg:inline font-semibold opacity-85">' + escapeHtml(countdownTxt) + '</span>';
}

// -------------------------------------------------------------------------
// 6. PRINT / SAVE-AS-PDF SHEET & ANKI .TSV EXPORTER
// -------------------------------------------------------------------------
function getExportScopeQuestions(scope) {
  if (scope === 'filtered' && typeof getFilteredStudyQuestions === 'function') {
    return getFilteredStudyQuestions();
  }
  if (scope === 'wrong') {
    return QUESTIONS_BANK.filter(q => userProgress.answers.hasOwnProperty(q.id) && userProgress.answers[q.id] !== q.correct_idx);
  }
  if (scope === 'bookmarked') {
    return QUESTIONS_BANK.filter(q => !!userProgress.bookmarks[q.id]);
  }
  if (scope === 'pinned') {
    return QUESTIONS_BANK.filter(q => userProgress.pinnedHighYield && userProgress.pinnedHighYield[q.id]);
  }
  if (scope === 'exam' && examState && Array.isArray(examState.questions) && examState.questions.length > 0) {
    return examState.questions;
  }
  return QUESTIONS_BANK.slice();
}

function openPrintExportModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  const filtCount = typeof getFilteredStudyQuestions === 'function' ? getFilteredStudyQuestions().length : QUESTIONS_BANK.length;
  const wrongCount = QUESTIONS_BANK.filter(q => userProgress.answers.hasOwnProperty(q.id) && userProgress.answers[q.id] !== q.correct_idx).length;
  const bmCount = QUESTIONS_BANK.filter(q => !!userProgress.bookmarks[q.id]).length;
  const pinCount = QUESTIONS_BANK.filter(q => userProgress.pinnedHighYield && userProgress.pinnedHighYield[q.id]).length;
  const hasExam = examState && Array.isArray(examState.questions) && examState.questions.length > 0;

  titleEl.textContent = '🖨️ In / Xuất PDF & Xuất Thẻ Anki (.tsv)';
  bodyEl.innerHTML = '<div class="space-y-4 text-xs">' +
    '<div class="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-950">' +
      'Xuất trực tiếp bộ câu hỏi chuẩn định dạng giấy A4 (dùng <strong>Lưu thành PDF / Save as PDF</strong> của trình duyệt) hoặc tải file <strong>.tsv</strong> nhập thẳng vào ứng dụng <strong>Anki</strong>.' +
    '</div>' +
    '<div>' +
      '<label for="printExportScopeSelect" class="block font-bold text-slate-700 mb-1">1. Chọn phạm vi câu hỏi:</label>' +
      '<select id="printExportScopeSelect" class="app-select w-full px-3 py-2 text-xs font-semibold">' +
        '<option value="filtered">Bộ lọc Ôn tập hiện tại (' + filtCount + ' câu)</option>' +
        '<option value="wrong">Các câu làm sai trong môn này (' + wrongCount + ' câu)</option>' +
        '<option value="bookmarked">Các câu đã đánh dấu ⭐ (' + bmCount + ' câu)</option>' +
        '<option value="pinned">Các câu đã ghim Sổ tay Trước giờ thi 📌 (' + pinCount + ' câu)</option>' +
        (hasExam ? '<option value="exam">Đề thi thử gần nhất (' + examState.questions.length + ' câu)</option>' : '') +
        '<option value="all">Toàn bộ môn đang mở (' + QUESTIONS_BANK.length + ' câu)</option>' +
      '</select>' +
    '</div>' +
    '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">' +
      '<button type="button" onclick="executePrintQuestionsSheet(\'blank\')" class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-teal-50 hover:border-teal-300 text-left space-y-1 transition">' +
        '<div class="font-extrabold text-slate-900">📄 Bản Đề Trắng (PDF)</div>' +
        '<div class="text-[11px] text-slate-500">Chỉ in đề &amp; phương án, kèm bảng đáp án ở trang cuối để tự làm giấy.</div>' +
      '</button>' +
      '<button type="button" onclick="executePrintQuestionsSheet(\'full\')" class="p-3.5 rounded-xl border border-teal-200 bg-teal-50/60 hover:bg-teal-100/70 text-left space-y-1 transition">' +
        '<div class="font-extrabold text-teal-950">📖 Bản Đầy đủ + Giải thích</div>' +
        '<div class="text-[11px] text-teal-800">In trọn vẹn câu hỏi, đáp án chuẩn, giải thích chi tiết &amp; lưu ý bẫy.</div>' +
      '</button>' +
      '<button type="button" onclick="exportQuestionsToAnkiTsv()" class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/60 hover:bg-indigo-100/70 text-left space-y-1 transition">' +
        '<div class="font-extrabold text-indigo-950">🃏 Xuất Anki (.tsv)</div>' +
        '<div class="text-[11px] text-indigo-800">File TSV chuẩn UTF-8 (Front / Back / Tags) nhập 1 chạm vào Anki.</div>' +
      '</button>' +
    '</div>' +
  '</div>';
  footerEl.innerHTML = '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700">Đóng</button>';
  modal.classList.remove('hidden');
}

function executePrintQuestionsSheet(mode) {
  const scopeEl = document.getElementById('printExportScopeSelect');
  const scope = scopeEl ? scopeEl.value : 'filtered';
  const list = getExportScopeQuestions(scope);
  if (!list || list.length === 0) {
    showToast('⚠️ Không có câu hỏi nào trong phạm vi đã chọn!');
    return;
  }
  const sheet = document.getElementById('printSheetContainer');
  if (!sheet) return;
  const courseTitle = (activeCourseObj && activeCourseObj.subjectName) || 'Ôn tập Y khoa ĐHYHN';
  const modeTitle = mode === 'blank' ? 'ĐỀ LUYỆN TẬP TỰ GIẢI (KÈM BẢNG ĐÁP ÁN CUỐI TRANG)' : 'TÀI LIỆU ÔN TẬP KÈM ĐÁP ÁN & GIẢI THÍCH CHI TIẾT';

  let lastStem = '';
  const bodyHtml = list.map((q, idx) => {
    let stemHtml = '';
    if (q.stem_id && q.stem_id !== lastStem && q.stem_vignette) {
      lastStem = q.stem_id;
      stemHtml = '<div style="border:1px solid #94a3b8;padding:6pt 8pt;margin:6pt 0;background:#f8fafc;font-size:10pt;"><strong>📋 Tình huống thân chung (' + escapeHtml(q.stem_title || q.stem_id) + '):</strong><br/>' + escapeHtml(q.stem_vignette).replace(/\n/g, '<br/>') + '</div>';
    }
    const opts = (q.options || []).map((o, oi) => {
      const mark = (mode === 'full' && oi === q.correct_idx) ? '<strong>[✓] ' + escapeHtml(o) + '</strong>' : escapeHtml(o);
      return '<div style="margin:2pt 0 2pt 12pt;">' + mark + '</div>';
    }).join('');
    const fullExp = mode === 'full'
      ? '<div style="margin-top:4pt;padding:5pt 8pt;background:#f0fdfa;border-left:3px solid #0f766e;font-size:9.5pt;">' +
          '<div><strong>→ Đáp án:</strong> ' + escapeHtml(q.ans || (q.options && q.options[q.correct_idx]) || '') + '</div>' +
          (q.is_trap && q.trap_note ? '<div style="color:#92400e;margin-top:2pt;"><strong>⚠️ Bẫy / Hiệu đính:</strong> ' + escapeHtml(q.trap_note) + '</div>' : '') +
          '<div style="margin-top:2pt;">' + escapeHtml(q.exp || '').replace(/\n/g, '<br/>') + '</div>' +
        '</div>'
      : '';
    return stemHtml + '<div class="print-question-block">' +
      '<div><strong>Câu ' + (idx + 1) + '</strong> <span style="font-size:9pt;color:#475569;">(#' + q.num + ' • ' + escapeHtml(q.part) + ' • ' + escapeHtml(q.topic) + ')</span>: ' + escapeHtml(q.q) + '</div>' +
      opts + fullExp +
    '</div>';
  }).join('');

  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const keyPage = mode === 'blank'
    ? '<div class="print-answer-key-page">' +
        '<h2 style="font-size:13pt;font-weight:800;margin-bottom:8pt;">BẢNG ĐÁP ÁN CHUẨN (' + list.length + ' CÂU)</h2>' +
        '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:4pt;font-size:9.5pt;">' +
          list.map((q, idx) => '<div style="border:1px solid #cbd5e1;padding:3pt 5pt;"><strong>' + (idx + 1) + '.</strong> ' + (letters[q.correct_idx] || (q.correct_idx + 1)) + (q.is_trap ? ' ⚠️' : '') + '</div>').join('') +
        '</div>' +
      '</div>'
    : '';

  sheet.innerHTML =
    '<div style="border-bottom:2px solid #0f172a;padding-bottom:8pt;margin-bottom:10pt;">' +
      '<div style="font-size:14pt;font-weight:800;">' + escapeHtml(courseTitle) + '</div>' +
      '<div style="font-size:10pt;color:#334155;">' + modeTitle + ' • ' + list.length + ' câu • Xuất lúc ' + escapeHtml(new Date().toLocaleString('vi-VN')) + '</div>' +
    '</div>' + bodyHtml + keyPage;

  closeCustomDataModal();
  setTimeout(() => {
    if (typeof window.print === 'function') window.print();
  }, 120);
}

function buildAnkiTsvString(list) {
  const cleanCell = str => String(str || '').replace(/\t/g, ' ').replace(/\r?\n/g, '<br>').trim();
  const cidTag = String(activeCourseId || 'dhyhn').replace(/\s+/g, '_');
  const lines = list.map(q => {
    const stemPart = q.stem_vignette ? ('<i>[Case: ' + cleanCell(q.stem_vignette) + ']</i><br><br>') : '';
    const optsPart = (q.options || []).map(o => cleanCell(o)).join('<br>');
    const front = stemPart + '<b>' + cleanCell(q.q) + '</b><br><br>' + optsPart;
    const ans = cleanCell(q.ans || (q.options && q.options[q.correct_idx]) || '');
    const trap = (q.is_trap && q.trap_note) ? ('<br><br><b>⚠️ Lưu ý bẫy:</b> ' + cleanCell(q.trap_note)) : '';
    const back = '<b>✓ ' + ans + '</b><br><br>' + cleanCell(q.exp) + trap;
    const topicTag = String(q.topic || 'Chung').replace(/[^\p{L}\p{N}_-]+/gu, '_');
    const tags = ['HMU', cidTag, topicTag, q.is_trap ? 'CauBay' : ''].filter(Boolean).join(' ');
    return front + '\t' + back + '\t' + tags;
  });
  return '\uFEFF' + lines.join('\n');
}

function exportQuestionsToAnkiTsv() {
  const scopeEl = document.getElementById('printExportScopeSelect');
  const scope = scopeEl ? scopeEl.value : 'filtered';
  const list = getExportScopeQuestions(scope);
  if (!list || list.length === 0) {
    showToast('⚠️ Không có câu hỏi nào để xuất Anki!');
    return;
  }
  const tsv = buildAnkiTsvString(list);
  try {
    const blob = new Blob([tsv], { type: 'text/tab-separated-values;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'anki-' + (activeCourseId || 'dhyhn') + '-' + list.length + 'cau.tsv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    closeCustomDataModal();
    showToast('🃏 Đã xuất ' + list.length + ' thẻ Anki (.tsv) thành công!');
  } catch (e) {
    showToast('❌ Không thể xuất tệp Anki.');
  }
}

// -------------------------------------------------------------------------
// 7. VIETNAMESE TEXT-TO-SPEECH (TTS) STUDY AUDIO PLAYER
// -------------------------------------------------------------------------
let ttsState = { active: false, playlistMode: false, currentQId: null, queue: [], queueIdx: 0, rate: 1.05 };

function stripSpeechText(raw) {
  return String(raw || '')
    .replace(/<\/?[a-z][^>]*>/gi, ' ')
    .replace(/[📖🔍🛠️📌⚠️✓✗→•]/g, ' ')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function pickVietnameseVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  return voices.find(v => /^vi(-|_|$)/i.test(v.lang)) || voices.find(v => /vietnam/i.test(v.name)) || null;
}

function speakQuestionObj(q, onDone) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
    showToast('⚠️ Trình duyệt hiện tại chưa hỗ trợ đọc giọng nói (Web Speech API).');
    stopTtsPlayback();
    return;
  }
  window.speechSynthesis.cancel();
  if (typeof clearTtsHandsFreeTimer === 'function') clearTtsHandsFreeTimer();

  const ansText = q.ans || (q.options && q.options[q.correct_idx]) || '';
  const briefExp = extractBriefExplanation(q.exp);
  const viVoice = pickVietnameseVoice();
  const isHandsFree = !!(typeof studyAdvPrefs !== 'undefined' && studyAdvPrefs && studyAdvPrefs.ttsHandsFreeQuiz);

  ttsState.active = true;
  ttsState.currentQId = q.id;
  ttsState.phaseNote = isHandsFree ? 'Đang đọc đề...' : '';
  renderTtsStatusBar();

  if (isHandsFree) {
    const stemUtter = new SpeechSynthesisUtterance('Câu số ' + q.num + '. ' + stripSpeechText(q.q));
    stemUtter.lang = 'vi-VN';
    stemUtter.rate = ttsState.rate || 1.05;
    if (viVoice) stemUtter.voice = viVoice;
    stemUtter.onend = function () {
      if (!ttsState.active) return;
      ttsState.phaseNote = '⏳ Tự nhẩm 5 giây...';
      renderTtsStatusBar();
      ttsHandsFreeTimer = setTimeout(function () {
        if (!ttsState.active) return;
        ttsState.phaseNote = 'Đọc đáp án...';
        renderTtsStatusBar();
        const ansUtter = new SpeechSynthesisUtterance('Đáp án chuẩn: ' + stripSpeechText(ansText) + '. Giải thích: ' + stripSpeechText(briefExp));
        ansUtter.lang = 'vi-VN';
        ansUtter.rate = ttsState.rate || 1.05;
        if (viVoice) ansUtter.voice = viVoice;
        ansUtter.onend = function () {
          if (typeof onDone === 'function') onDone();
        };
        ansUtter.onerror = function () { stopTtsPlayback(); };
        window.speechSynthesis.speak(ansUtter);
      }, 5000);
    };
    stemUtter.onerror = function () { stopTtsPlayback(); };
    window.speechSynthesis.speak(stemUtter);
    return;
  }

  const fullSpeech = 'Câu số ' + q.num + '. ' + stripSpeechText(q.q) + '. Đáp án chuẩn: ' + stripSpeechText(ansText) + '. Giải thích: ' + stripSpeechText(briefExp);
  const utter = new SpeechSynthesisUtterance(fullSpeech);
  utter.lang = 'vi-VN';
  utter.rate = ttsState.rate || 1.05;
  if (viVoice) utter.voice = viVoice;
  utter.onend = function () {
    if (typeof onDone === 'function') onDone();
  };
  utter.onerror = function () {
    stopTtsPlayback();
  };
  window.speechSynthesis.speak(utter);
}

function toggleTtsForQuestion(qId) {
  if (ttsState.active && ttsState.currentQId === qId && !ttsState.playlistMode) {
    stopTtsPlayback();
    return;
  }
  const q = QUESTIONS_BANK.find(x => x.id === qId);
  if (!q) return;
  ttsState.playlistMode = false;
  ttsState.queue = [q];
  ttsState.queueIdx = 0;
  speakQuestionObj(q, function () { stopTtsPlayback(); });
}

function toggleTtsPlaylist() {
  if (ttsState.active && ttsState.playlistMode) {
    stopTtsPlayback();
    return;
  }
  const list = typeof getFilteredStudyQuestions === 'function' ? getFilteredStudyQuestions() : QUESTIONS_BANK;
  if (!list || list.length === 0) {
    showToast('⚠️ Không có câu hỏi nào trong danh sách để nghe!');
    return;
  }
  ttsState.playlistMode = true;
  ttsState.queue = list.slice(0, 100);
  ttsState.queueIdx = 0;
  playNextTtsQueueItem();
}

function playNextTtsQueueItem() {
  if (!ttsState.playlistMode || ttsState.queueIdx >= ttsState.queue.length) {
    stopTtsPlayback();
    return;
  }
  const q = ttsState.queue[ttsState.queueIdx];
  speakQuestionObj(q, function () {
    if (!ttsState.playlistMode) return;
    ttsState.queueIdx++;
    playNextTtsQueueItem();
  });
}

function setTtsRate(rateVal) {
  ttsState.rate = Math.max(0.7, Math.min(1.8, parseFloat(rateVal) || 1.0));
  showToast('🔊 Tốc độ đọc: ' + ttsState.rate.toFixed(2) + 'x');
}

function stopTtsPlayback() {
  if (typeof clearTtsHandsFreeTimer === 'function') clearTtsHandsFreeTimer();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  ttsState.active = false;
  ttsState.playlistMode = false;
  ttsState.currentQId = null;
  ttsState.phaseNote = '';
  ttsState.queue = [];
  ttsState.queueIdx = 0;
  renderTtsStatusBar();
}

function renderTtsStatusBar() {
  const bar = document.getElementById('studyTtsPlayerBar');
  if (!bar) return;
  if (!ttsState.active) {
    bar.classList.add('hidden');
    return;
  }
  const q = QUESTIONS_BANK.find(x => x.id === ttsState.currentQId);
  const hfOn = !!(typeof studyAdvPrefs !== 'undefined' && studyAdvPrefs && studyAdvPrefs.ttsHandsFreeQuiz);
  bar.classList.remove('hidden');
  bar.innerHTML =
    '<div class="flex items-center gap-2 min-w-0">' +
      '<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-teal-600 text-white text-xs animate-pulse">🔊</span>' +
      '<span class="text-xs font-bold text-teal-950 truncate">Đang đọc: ' + (q ? ('Câu #' + q.num + ' — ' + escapeHtml(q.topic)) : '...') + (ttsState.playlistMode ? (' (' + (ttsState.queueIdx + 1) + '/' + ttsState.queue.length + ')') : '') + (ttsState.phaseNote ? (' • ' + ttsState.phaseNote) : '') + '</span>' +
    '</div>' +
    '<div class="flex items-center gap-1.5 shrink-0 flex-wrap">' +
      '<button type="button" onclick="toggleTtsHandsFreeMode()" class="px-2 py-1 rounded-lg border text-[11px] font-bold transition ' + (hfOn ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100') + '" title="Đọc đề → nghỉ 5s tự nhẩm → đọc đáp án → tự qua câu">' + (hfOn ? '🎧 Tự nhẩm 5s: BẬT' : '🎧 Tự nhẩm 5s') + '</button>' +
      '<select onchange="setTtsRate(this.value)" class="app-select px-2 py-1 text-[11px] font-mono font-bold">' +
        [0.9, 1.05, 1.25, 1.45].map(r => '<option value="' + r + '"' + (Math.abs(ttsState.rate - r) < 0.05 ? ' selected' : '') + '>' + r + 'x</option>').join('') +
      '</select>' +
      (ttsState.playlistMode ? '<button type="button" onclick="ttsState.queueIdx++; playNextTtsQueueItem();" class="px-2 py-1 rounded-lg bg-white border border-teal-300 text-teal-800 text-[11px] font-bold">⏭️ Câu tiếp</button>' : '') +
      '<button type="button" onclick="stopTtsPlayback()" class="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold">⏹️ Dừng</button>' +
    '</div>';
}

// -------------------------------------------------------------------------
// 10. PURE SVG SCORE TREND CHART & TOPIC MASTERY HEATMAP
// -------------------------------------------------------------------------
function renderAnalyticsVisualCharts() {
  const host = document.getElementById('anaVisualChartsContainer');
  if (!host) return;

  // A. Topic Mastery Heatmap
  const topics = Array.from(new Set(QUESTIONS_BANK.map(q => q.topic)));
  const heatTilesHtml = topics.map(tp => {
    const qs = QUESTIONS_BANK.filter(q => q.topic === tp);
    let done = 0, corr = 0;
    qs.forEach(q => {
      if (userProgress.answers.hasOwnProperty(q.id)) {
        done++;
        if (userProgress.answers[q.id] === q.correct_idx) corr++;
      }
    });
    const acc = done > 0 ? Math.round((corr / done) * 100) : null;
    let tileCls = 'bg-slate-100 border-slate-200 text-slate-600';
    if (acc !== null) {
      if (acc >= 85) tileCls = 'bg-emerald-100 border-emerald-300 text-emerald-950';
      else if (acc >= 70) tileCls = 'bg-teal-100 border-teal-300 text-teal-950';
      else if (acc >= 50) tileCls = 'bg-amber-100 border-amber-300 text-amber-950';
      else tileCls = 'bg-rose-100 border-rose-300 text-rose-950';
    }
    return '<button type="button" onclick="jumpToTopicStudy(\'' + escapeHtml(tp).replace(/'/g, "\\'") + '\')" title="' + escapeHtml(tp) + ': ' + done + '/' + qs.length + ' câu" class="p-2.5 rounded-xl border text-left transition hover:scale-[1.01] ' + tileCls + '">' +
      '<div class="text-[11px] font-bold truncate">' + escapeHtml(tp) + '</div>' +
      '<div class="flex items-center justify-between mt-1 text-[10px] font-mono">' +
        '<span>' + done + '/' + qs.length + 'c</span>' +
        '<span class="font-extrabold">' + (acc !== null ? (acc + '%') : 'Chưa làm') + '</span>' +
      '</div>' +
    '</button>';
  }).join('');

  // B. Pure SVG Score Trend Chart (up to last 15 sessions, oldest -> newest)
  const sessions = (userProgress.sessions || []).slice(0, 15).reverse();
  const targetScore = Math.min(10, Math.max(4, Number(userProgress.profile && userProgress.profile.targetScore) || 8.5));
  let svgHtml = '';
  if (sessions.length === 0) {
    svgHtml = '<div class="h-44 rounded-xl border border-dashed border-slate-200 bg-slate-50 flex items-center justify-center text-xs text-slate-500 text-center p-4">Hoàn thành ít nhất 1 bài Thi thử hoặc Lưu Session để vẽ biểu đồ xu hướng điểm số.</div>';
  } else {
    const W = 520, H = 180, padL = 34, padR = 18, padT = 18, padB = 26;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yFor = val => padT + plotH - (Math.min(10, Math.max(0, Number(val) || 0)) / 10) * plotH;
    const xFor = i => sessions.length === 1 ? (padL + plotW / 2) : (padL + (i / (sessions.length - 1)) * plotW);

    const pts = sessions.map((s, i) => ({ x: xFor(i), y: yFor(parseFloat(s.score10) || 0), score: parseFloat(s.score10) || 0, label: '#' + (i + 1) }));
    const polyPoints = pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ');
    const areaPath = 'M ' + pts[0].x.toFixed(1) + ',' + (padT + plotH) + ' L ' + pts.map(p => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' L ') + ' L ' + pts[pts.length - 1].x.toFixed(1) + ',' + (padT + plotH) + ' Z';
    const targetY = yFor(targetScore).toFixed(1);

    const gridLines = [0, 2.5, 5, 7.5, 10].map(v => {
      const yy = yFor(v).toFixed(1);
      return '<line x1="' + padL + '" y1="' + yy + '" x2="' + (W - padR) + '" y2="' + yy + '" stroke="#e2e8f0" stroke-width="1" />' +
        '<text x="' + (padL - 6) + '" y="' + (Number(yy) + 3) + '" text-anchor="end" font-size="9" fill="#64748b" font-family="monospace">' + v + '</text>';
    }).join('');

    const dots = pts.map(p =>
      '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" fill="#0f766e" stroke="#ffffff" stroke-width="1.8" />' +
      '<text x="' + p.x.toFixed(1) + '" y="' + (p.y - 7).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a" font-family="monospace">' + p.score.toFixed(1) + '</text>' +
      '<text x="' + p.x.toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="8.5" fill="#64748b" font-family="monospace">' + p.label + '</text>'
    ).join('');

    svgHtml = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="w-full h-44 select-none" role="img" aria-label="Biểu đồ xu hướng điểm số hệ 10">' +
      gridLines +
      '<line x1="' + padL + '" y1="' + targetY + '" x2="' + (W - padR) + '" y2="' + targetY + '" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 3" />' +
      '<text x="' + (W - padR) + '" y="' + (Number(targetY) - 4) + '" text-anchor="end" font-size="9" font-weight="700" fill="#b45309">Mục tiêu ' + targetScore + '</text>' +
      (pts.length > 1 ? '<path d="' + areaPath + '" fill="rgba(15,118,110,0.11)" />' : '') +
      (pts.length > 1 ? '<polyline fill="none" stroke="#0f766e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" points="' + polyPoints + '" />' : '') +
      dots +
    '</svg>';
  }

  host.innerHTML =
    '<div class="grid grid-cols-1 lg:grid-cols-12 gap-4">' +
      '<div class="lg:col-span-6 p-4 rounded-2xl border border-slate-200 bg-white space-y-2.5">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<h4 class="text-xs sm:text-sm font-extrabold text-slate-900">📈 Xu hướng Điểm số (15 phiên gần nhất)</h4>' +
          '<span class="text-[10px] font-semibold text-amber-700">--- Đường mục tiêu</span>' +
        '</div>' +
        svgHtml +
      '</div>' +
      '<div class="lg:col-span-6 p-4 rounded-2xl border border-slate-200 bg-white space-y-2.5">' +
        '<div class="flex items-center justify-between gap-2 flex-wrap">' +
          '<h4 class="text-xs sm:text-sm font-extrabold text-slate-900">🗺️ Bản đồ Nhiệt Chuyên đề (Chạm để ôn ngay)</h4>' +
          '<div class="flex items-center gap-1 text-[10px] font-semibold">' +
            '<span class="px-1.5 py-0.5 rounded bg-rose-100 text-rose-900">&lt;50%</span>' +
            '<span class="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900">50–69%</span>' +
            '<span class="px-1.5 py-0.5 rounded bg-teal-100 text-teal-900">70–84%</span>' +
            '<span class="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-900">≥85%</span>' +
          '</div>' +
        '</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-0.5">' + heatTilesHtml + '</div>' +
      '</div>' +
    '</div>';
}

// -------------------------------------------------------------------------
// 12. SERVERLESS GROUP EXAM CHALLENGE CODE (#challenge=...)
// -------------------------------------------------------------------------
function encodeExamChallengePayload(obj) {
  const json = JSON.stringify(obj);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return 'HMU-' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeExamChallengePayload(rawCode) {
  let clean = String(rawCode || '').trim();
  const hashIdx = clean.indexOf('#challenge=');
  if (hashIdx !== -1) clean = clean.slice(hashIdx + '#challenge='.length);
  if (clean.startsWith('HMU-')) clean = clean.slice(4);
  clean = clean.replace(/-/g, '+').replace(/_/g, '/');
  while (clean.length % 4 !== 0) clean += '=';
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const json = new TextDecoder().decode(bytes);
  return JSON.parse(json);
}

function openShareExamChallengeModal() {
  let qs = (examState && Array.isArray(examState.questions) && examState.questions.length > 0) ? examState.questions : [];
  let mins = examState && examState.durationSec ? Math.round(examState.durationSec / 60) : (parseInt((document.getElementById('examTimeMinutes') || {}).value, 10) || 30);
  let title = (examState && examState.title) || ('Đề thi nhóm ' + ((activeCourseObj && activeCourseObj.shortName) || activeCourseId));

  if (qs.length === 0) {
    const stdCount = (activeCourseObj && activeCourseObj.defaultExamCount) || 37;
    qs = typeof buildExamPoolPreservingClusters === 'function'
      ? buildExamPoolPreservingClusters(QUESTIONS_BANK, stdCount, true)
      : QUESTIONS_BANK.slice(0, stdCount);
    title = 'Đề Nhóm ' + ((activeCourseObj && activeCourseObj.shortName) || '') + ' (' + qs.length + ' câu)';
  }

  const refs = qs.slice(0, 120).map(q => q._sourceCourseId ? (q._sourceCourseId + ':' + (q._origId || q.id)) : q.id);
  const payload = { v: 1, c: activeCourseId, t: title.slice(0, 80), m: mins, q: refs };
  const code = encodeExamChallengePayload(payload);
  const baseUrl = (typeof location !== 'undefined' && location.href) ? location.href.split('#')[0] : '';
  const shareUrl = baseUrl ? (baseUrl + '#challenge=' + code) : code;

  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = '🤝 Chia sẻ Mã Đề Thi Nhóm (' + refs.length + ' câu • ' + mins + ' phút)';
  bodyEl.innerHTML = '<div class="space-y-3 text-xs">' +
    '<div class="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-950">' +
      'Gửi <strong>Link</strong> hoặc <strong>Mã Đề</strong> bên dưới cho bạn học cùng lớp. Khi dán vào web, mọi người sẽ làm <strong>cùng 1 bộ câu hỏi theo đúng thứ tự &amp; thời gian</strong> mà không cần máy chủ!' +
    '</div>' +
    '<div><label class="block font-bold text-slate-700 mb-1">🔗 Link chia sẻ trực tiếp:</label>' +
      '<input id="shareChallengeUrlInp" type="text" readonly value="' + escapeHtml(shareUrl) + '" class="app-input w-full px-3 py-2 text-[11px] font-mono select-all" />' +
    '</div>' +
    '<div><label class="block font-bold text-slate-700 mb-1">🔑 Mã Đề ngắn:</label>' +
      '<textarea id="shareChallengeCodeBox" rows="3" readonly class="app-input w-full p-2.5 text-[11px] font-mono break-all select-all">' + escapeHtml(code) + '</textarea>' +
    '</div>' +
  '</div>';
  footerEl.innerHTML =
    '<button type="button" onclick="openQrShareModal(\'📱 Quét QR Làm Đề Thi Nhóm\', document.getElementById(\'shareChallengeUrlInp\').value, \'Quét bằng Camera điện thoại để mở ngay bộ đề thi nhóm.\')" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">📱 Mã QR</button>' +
    '<button type="button" onclick="copyTextWithToast(document.getElementById(\'shareChallengeUrlInp\').value, \'🤝 Đã sao chép Link Đề Thi Nhóm!\')" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">📋 Copy Link</button>' +
    '<button type="button" onclick="copyTextWithToast(document.getElementById(\'shareChallengeCodeBox\').value, \'🔑 Đã sao chép Mã Đề Nhóm!\')" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold">🔑 Copy Mã</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Đóng</button>';
  modal.classList.remove('hidden');
}

function openImportExamChallengeModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = '📥 Nhập Mã / Link Đề Thi Nhóm';
  bodyEl.innerHTML = '<div class="space-y-3 text-xs">' +
    '<p class="text-slate-600">Dán Mã Đề (bắt đầu bằng <code>HMU-...</code>) hoặc Link có <code>#challenge=...</code> bạn nhận được từ bạn học:</p>' +
    '<textarea id="importChallengeCodeInput" rows="4" placeholder="Dán mã HMU-... hoặc link #challenge=... vào đây..." class="app-input w-full p-3 text-xs font-mono"></textarea>' +
  '</div>';
  footerEl.innerHTML =
    '<button type="button" onclick="closeCustomDataModal()" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Hủy</button>' +
    '<button type="button" onclick="launchExamFromChallengeCode(document.getElementById(\'importChallengeCodeInput\').value)" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">🚀 Mở &amp; Bắt đầu Đề Nhóm</button>';
  modal.classList.remove('hidden');
}

function launchExamFromChallengeCode(rawCode) {
  try {
    const data = decodeExamChallengePayload(rawCode);
    if (!data || !Array.isArray(data.q) || data.q.length === 0) throw new Error('Invalid challenge');
    if (data.c && COURSE_BANKS_DATA[data.c] && data.c !== activeCourseId && typeof switchActiveCourse === 'function') {
      switchActiveCourse(data.c, false);
    }
    const pool = [];
    data.q.forEach((ref, idx) => {
      if (typeof ref === 'string' && ref.includes(':')) {
        const parts = ref.split(':');
        const cObj = COURSE_BANKS_DATA[parts[0]];
        if (cObj) {
          if (typeof hydrateCourseData === 'function') hydrateCourseData(cObj);
          const found = (cObj.questions || []).find(x => x.id === parts[1]);
          if (found) {
            pool.push(Object.assign({}, found, {
              id: cObj.id + '__' + found.id,
              _origId: found.id,
              _sourceCourseId: cObj.id,
              _sourceCourseName: cObj.shortName || cObj.subjectName
            }));
          }
        }
      } else {
        const found = QUESTIONS_BANK.find(x => x.id === ref);
        if (found) pool.push(found);
      }
    });
    if (pool.length === 0) {
      showToast('⚠️ Không tìm thấy câu hỏi phù hợp trong Mã Đề này.');
      return;
    }
    closeCustomDataModal();
    if (typeof switchTab === 'function') switchTab('exam');
    if (typeof startExamSession === 'function') {
      startExamSession(pool, '🤝 ' + (data.t || 'Đề Thi Nhóm'), Number(data.m) || 30);
    }
    showToast('🤝 Đã tải Đề Thi Nhóm (' + pool.length + ' câu) — Chúc bạn làm bài tốt!');
  } catch (e) {
    showToast('❌ Mã Đề Nhóm không hợp lệ hoặc bị thiếu ký tự!');
  }
}

function checkUrlHashForExamChallenge() {
  if (typeof location === 'undefined' || !location.hash) return;
  if (location.hash.startsWith('#challenge=')) {
    const code = location.hash.slice('#challenge='.length);
    if (code) {
      setTimeout(() => launchExamFromChallengeCode(code), 120);
    }
  }
}

// -------------------------------------------------------------------------
// 13. MEDICAL POMODORO TIMER (25/5 & 50/10 + WEB AUDIO CHIME)
// -------------------------------------------------------------------------
const POMODORO_STATS_KEY = 'hmu_pomodoro_daily_v1';
let pomodoroState = {
  running: false,
  phase: 'focus', // 'focus' | 'break'
  focusMin: 25,
  breakMin: 5,
  remainingSec: 25 * 60,
  timerId: null
};

function getPomodoroCompletedToday() {
  try {
    const raw = localStorage.getItem(POMODORO_STATS_KEY);
    const map = raw ? JSON.parse(raw) : {};
    return Number(map[getLocalDateKey()]) || 0;
  } catch (e) { return 0; }
}

function incrementPomodoroCompletedToday() {
  try {
    const today = getLocalDateKey();
    const raw = localStorage.getItem(POMODORO_STATS_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[today] = (Number(map[today]) || 0) + 1;
    localStorage.setItem(POMODORO_STATS_KEY, JSON.stringify(map));
    if (typeof recordStudyActivityDate === 'function') recordStudyActivityDate();
  } catch (e) {}
}

function playPomodoroChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.16);
      osc.stop(ctx.currentTime + i * 0.16 + 0.36);
    });
  } catch (e) {}
}

function renderPomodoroUI() {
  const timeEl = document.getElementById('pomodoroTimerText');
  const phaseEl = document.getElementById('pomodoroPhaseBadge');
  const btnEl = document.getElementById('pomodoroToggleBtn');
  const cntEl = document.getElementById('pomodoroTodayCount');
  if (timeEl) timeEl.textContent = formatTime(pomodoroState.remainingSec);
  if (phaseEl) {
    phaseEl.textContent = pomodoroState.phase === 'focus' ? '🍅 Tập trung' : '☕ Nghỉ ngắn';
    phaseEl.className = pomodoroState.phase === 'focus'
      ? 'text-[10px] font-bold text-rose-700'
      : 'text-[10px] font-bold text-emerald-700';
  }
  if (btnEl) btnEl.textContent = pomodoroState.running ? '⏸️' : '▶️';
  if (cntEl) cntEl.textContent = '🍅 ' + getPomodoroCompletedToday();
}

function setPomodoroPreset(presetKey) {
  if (pomodoroState.timerId) clearInterval(pomodoroState.timerId);
  pomodoroState.running = false;
  pomodoroState.phase = 'focus';
  if (presetKey === '50_10') {
    pomodoroState.focusMin = 50;
    pomodoroState.breakMin = 10;
  } else {
    pomodoroState.focusMin = 25;
    pomodoroState.breakMin = 5;
  }
  pomodoroState.remainingSec = pomodoroState.focusMin * 60;
  renderPomodoroUI();
}

function togglePomodoroRunning() {
  if (pomodoroState.running) {
    if (pomodoroState.timerId) clearInterval(pomodoroState.timerId);
    pomodoroState.running = false;
    renderPomodoroUI();
    return;
  }
  pomodoroState.running = true;
  renderPomodoroUI();
  pomodoroState.timerId = setInterval(() => {
    if (!pomodoroState.running) return;
    pomodoroState.remainingSec--;
    if (pomodoroState.remainingSec <= 0) {
      playPomodoroChime();
      if (pomodoroState.phase === 'focus') {
        incrementPomodoroCompletedToday();
        pomodoroState.phase = 'break';
        pomodoroState.remainingSec = pomodoroState.breakMin * 60;
        showToast('🍅 Hoàn thành 1 phiên Pomodoro! Nghỉ thư giãn ' + pomodoroState.breakMin + ' phút nhé.');
        if (typeof sendStudyBrowserNotification === 'function') sendStudyBrowserNotification('🍅 Hết phiên Pomodoro!', 'Nghỉ thư giãn ' + pomodoroState.breakMin + ' phút rồi tiếp tục ôn nhé.');
      } else {
        pomodoroState.phase = 'focus';
        pomodoroState.remainingSec = pomodoroState.focusMin * 60;
        showToast('🔔 Hết giờ nghỉ! Bắt đầu chu kỳ tập trung mới.');
        if (typeof sendStudyBrowserNotification === 'function') sendStudyBrowserNotification('🔔 Hết giờ nghỉ Pomodoro!', 'Bắt đầu chu kỳ tập trung ' + pomodoroState.focusMin + ' phút mới.');
      }
    }
    renderPomodoroUI();
  }, 1000);
}

function resetPomodoroTimer() {
  if (pomodoroState.timerId) clearInterval(pomodoroState.timerId);
  pomodoroState.running = false;
  pomodoroState.phase = 'focus';
  pomodoroState.remainingSec = pomodoroState.focusMin * 60;
  renderPomodoroUI();
}

// -------------------------------------------------------------------------
// 14. RECENT VIEWED QUESTIONS STRIP
// -------------------------------------------------------------------------
function renderRecentViewedStrip() {
  const strip = document.getElementById('studyRecentViewedStrip');
  if (!strip) return;
  const valid = recentViewedQuestions
    .map(id => QUESTIONS_BANK.find(q => q.id === id))
    .filter(Boolean);
  if (valid.length === 0) {
    strip.classList.add('hidden');
    return;
  }
  strip.classList.remove('hidden');
  strip.innerHTML =
    '<span class="text-[11px] font-bold text-slate-500 whitespace-nowrap shrink-0">🕘 Vừa xem:</span>' +
    valid.map(q => {
      const hasAns = userProgress.answers.hasOwnProperty(q.id);
      const ok = hasAns && userProgress.answers[q.id] === q.correct_idx;
      const dot = hasAns ? (ok ? 'text-emerald-600' : 'text-rose-600') : 'text-slate-400';
      return '<button type="button" onclick="jumpToRecentQuestion(\'' + q.id + '\')" title="' + escapeHtml(q.q.slice(0, 90)) + '" class="px-2 py-0.5 rounded-md border border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50 text-[11px] font-mono font-bold text-slate-700 whitespace-nowrap shrink-0 transition"><span class="' + dot + '">●</span> #' + q.num + '</button>';
    }).join('');
}

function jumpToRecentQuestion(qId) {
  if (typeof ensureStudyQuestionRendered === 'function') ensureStudyQuestionRendered(qId);
  let el = document.getElementById('card-' + qId);
  if (!el) {
    const fs = document.getElementById('studyFilterStatus');
    const fi = document.getElementById('studySearchInput');
    if (fs) fs.value = 'all';
    if (fi) fi.value = '';
    if (typeof applyStudyFilters === 'function') applyStudyFilters();
    if (typeof ensureStudyQuestionRendered === 'function') ensureStudyQuestionRendered(qId);
    el = document.getElementById('card-' + qId);
  }
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('card-jump-highlight');
    void el.offsetWidth;
    el.classList.add('card-jump-highlight');
  }
}

// -------------------------------------------------------------------------
// 15. ERROR-TYPE TAGGING ("SỔ TAY MẮC BẪY")
// -------------------------------------------------------------------------
function renderErrorTagPillsHtml(qId) {
  const curTag = (userProgress.errorTags && userProgress.errorTags[qId]) || '';
  return '<div class="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-rose-200/70">' +
    '<span class="text-[11px] font-bold text-rose-800">🏷️ Lý do sai:</span>' +
    Object.keys(ERROR_TYPE_META).map(key => {
      const m = ERROR_TYPE_META[key];
      const active = curTag === key;
      const cls = active
        ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
        : 'bg-white text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50';
      return '<button type="button" onclick="setQuestionErrorTag(\'' + qId + '\', \'' + key + '\')" title="' + escapeHtml(m.desc) + '" class="px-2 py-0.5 rounded-full border text-[11px] font-semibold transition ' + cls + '">' + m.icon + ' ' + escapeHtml(m.label) + '</button>';
    }).join('') +
  '</div>';
}

function renderErrorTagsProfileWidget() {
  const host = document.getElementById('userErrorTagsSummaryContainer');
  if (!host) return;
  const counts = { misread: 0, number: 0, mechanism: 0, distractor: 0 };
  const tagsMap = userProgress.errorTags || {};
  let total = 0;
  QUESTIONS_BANK.forEach(q => {
    const t = tagsMap[q.id];
    if (t && counts.hasOwnProperty(t)) {
      counts[t]++;
      total++;
    }
  });

  if (total === 0) {
    host.innerHTML = '<div class="text-xs text-slate-500 p-3 rounded-xl bg-slate-50 border border-dashed border-slate-200">Chưa có câu sai nào được gắn nhãn nguyên nhân. Khi trả lời sai ở Ôn tập hoặc xem lại Thi thử, hãy chọn nhãn <strong>👀 Đọc sót từ khóa</strong>, <strong>🔢 Nhầm số liệu</strong>, <strong>🧬 Hổng cơ chế</strong> hoặc <strong>🤔 Phân vân 2 đáp án</strong> để hệ thống phân tích thói quen mất điểm của bạn!</div>';
    return;
  }

  const carelessPct = Math.round(((counts.misread + counts.distractor) / total) * 100);
  const knowledgePct = 100 - carelessPct;

  host.innerHTML =
    '<div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950">' +
      'Trong <strong>' + total + ' câu sai</strong> đã phân loại: <strong>' + carelessPct + '%</strong> do bất cẩn đọc đề / phân vân bẫy và <strong>' + knowledgePct + '%</strong> do hổng cơ chế / nhớ nhầm số liệu.' +
    '</div>' +
    '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">' +
      Object.keys(ERROR_TYPE_META).map(key => {
        const m = ERROR_TYPE_META[key];
        const cnt = counts[key];
        const pct = Math.round((cnt / total) * 100);
        return '<div class="p-3 rounded-xl border border-slate-200 bg-white space-y-1.5">' +
          '<div class="flex items-center justify-between gap-1 text-xs font-extrabold text-slate-900"><span>' + m.icon + ' ' + escapeHtml(m.label) + '</span><span class="font-mono text-rose-700">' + cnt + '</span></div>' +
          '<div class="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-rose-500 rounded-full" style="width:' + pct + '%"></div></div>' +
          '<div class="flex items-center justify-between text-[10px] text-slate-500"><span>' + pct + '% tổng lỗi</span>' +
            (cnt > 0 ? '<button type="button" onclick="jumpToErrorTagStudy(\'' + key + '\')" class="text-teal-700 font-bold hover:underline">Luyện lại →</button>' : '') +
          '</div>' +
        '</div>';
      }).join('') +
    '</div>';
}

function jumpToErrorTagStudy(tagKey) {
  const fs = document.getElementById('studyFilterStatus');
  if (fs) fs.value = 'err_' + tagKey;
  if (typeof switchTab === 'function') switchTab('study');
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
}

// -------------------------------------------------------------------------
// 17. HIGH-YIELD PRE-EXAM PINBOARD ("SỔ TAY 10 PHÚT TRƯỚC THI")
// -------------------------------------------------------------------------
function openHighYieldPinboardModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  const pinnedQs = QUESTIONS_BANK.filter(q => userProgress.pinnedHighYield && userProgress.pinnedHighYield[q.id]);
  const hlItems = [];
  QUESTIONS_BANK.forEach(q => {
    const hls = (userProgress.inlineHighlights && userProgress.inlineHighlights[q.id]) || [];
    const cmts = (userProgress.inlineComments && userProgress.inlineComments[q.id]) || [];
    hls.forEach(h => hlItems.push({ q, type: 'hl', text: h.quote }));
    cmts.forEach(c => hlItems.push({ q, type: 'cmt', text: c.quote, note: c.note }));
  });

  titleEl.textContent = '📌 Sổ tay Tóm tắt 10 Phút Trước Giờ Thi (' + pinnedQs.length + ' câu ghim • ' + hlItems.length + ' ghi chú)';
  if (pinnedQs.length === 0 && hlItems.length === 0) {
    bodyEl.innerHTML = '<div class="p-6 text-center space-y-2 text-xs text-slate-500">' +
      '<div class="text-3xl">📌</div>' +
      '<div class="font-bold text-slate-800">Chưa có mục nào được ghim trong môn này</div>' +
      '<div>Nhấn nút <strong>📌 Ghim</strong> trên câu hỏi quan trọng hoặc bôi màu / thêm Comment để gom vào bản tóm tắt đọc lướt trước giờ thi!</div>' +
    '</div>';
  } else {
    const pinHtml = pinnedQs.length > 0
      ? '<div class="space-y-2"><div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">📌 Câu hỏi High-Yield đã ghim (' + pinnedQs.length + ')</div>' +
          pinnedQs.map(q =>
            '<div class="p-3 rounded-xl border border-teal-200 bg-teal-50/40 space-y-1">' +
              '<div class="flex items-center justify-between gap-2 text-[11px]">' +
                '<span class="font-mono font-bold text-slate-700">#' + q.num + ' • ' + escapeHtml(q.topic) + '</span>' +
                '<div class="flex items-center gap-1.5">' +
                  '<button type="button" onclick="closeCustomDataModal(); jumpToRecentQuestion(\'' + q.id + '\')" class="text-teal-700 font-bold hover:underline">Mở câu →</button>' +
                  '<button type="button" onclick="toggleHighYieldPin(\'' + q.id + '\'); openHighYieldPinboardModal();" class="text-rose-600 font-semibold hover:underline">Bỏ ghim</button>' +
                '</div>' +
              '</div>' +
              '<div class="text-xs font-bold text-slate-900">' + escapeHtml(q.q) + '</div>' +
              '<div class="text-xs font-extrabold text-emerald-800">→ ' + escapeHtml(q.ans || (q.options && q.options[q.correct_idx]) || '') + '</div>' +
              (q.is_trap && q.trap_note ? '<div class="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2 py-1">⚠️ ' + escapeHtml(q.trap_note) + '</div>' : '<div class="text-[11px] text-slate-600">' + escapeHtml(extractBriefExplanation(q.exp)) + '</div>') +
            '</div>'
          ).join('') +
        '</div>'
      : '';

    const noteHtml = hlItems.length > 0
      ? '<div class="space-y-2 pt-2"><div class="text-[11px] font-extrabold uppercase tracking-wider text-amber-800">🖍️ Highlight &amp; Comment đã đánh dấu (' + hlItems.length + ')</div>' +
          hlItems.map(it =>
            '<div class="p-2.5 rounded-xl border border-amber-200 bg-amber-50/40 text-xs space-y-0.5">' +
              '<div class="flex items-center justify-between text-[10px] text-slate-500"><span>Câu #' + it.q.num + ' • ' + escapeHtml(it.q.topic) + '</span><button type="button" onclick="closeCustomDataModal(); jumpToRecentQuestion(\'' + it.q.id + '\')" class="text-teal-700 font-bold hover:underline">Xem →</button></div>' +
              '<div class="italic text-slate-800">“' + escapeHtml(it.text) + '”</div>' +
              (it.note ? '<div class="font-semibold text-teal-900">💬 ' + escapeHtml(it.note) + '</div>' : '') +
            '</div>'
          ).join('') +
        '</div>'
      : '';

    bodyEl.innerHTML = '<div class="space-y-3">' + pinHtml + noteHtml + '</div>';
  }

  footerEl.innerHTML =
    '<button type="button" onclick="copyHighYieldPinboardMarkdown()" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">📋 Copy Markdown</button>' +
    '<button type="button" onclick="closeCustomDataModal(); openPrintExportModal(); const s=document.getElementById(\'printExportScopeSelect\'); if(s) s.value=\'pinned\';" class="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold">🖨️ In / PDF</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Đóng</button>';
  modal.classList.remove('hidden');
}

function copyHighYieldPinboardMarkdown() {
  const pinnedQs = QUESTIONS_BANK.filter(q => userProgress.pinnedHighYield && userProgress.pinnedHighYield[q.id]);
  const lines = ['# 📌 SỔ TAY TÓM TẮT TRƯỚC GIỜ THI — ' + ((activeCourseObj && activeCourseObj.subjectName) || activeCourseId), ''];
  pinnedQs.forEach(q => {
    lines.push('- **Câu #' + q.num + ' (' + q.topic + '):** ' + q.q);
    lines.push('  - ✅ **Đáp án:** ' + (q.ans || (q.options && q.options[q.correct_idx]) || ''));
    if (q.is_trap && q.trap_note) lines.push('  - ⚠️ **Bẫy:** ' + q.trap_note);
    else lines.push('  - 💡 **Cốt lõi:** ' + extractBriefExplanation(q.exp));
  });
  copyTextWithToast(lines.join('\n'), '📋 Đã sao chép Sổ tay Tóm tắt (Markdown)!');
}

// -------------------------------------------------------------------------
// 18. EXAM AUTO-RECOVERY (hmu_exam_draft_recovery_v1)
// -------------------------------------------------------------------------
const EXAM_RECOVERY_KEY = 'hmu_exam_draft_recovery_v1';

function saveExamRecoveryDraft() {
  if (!examState || !examState.active || examState.submitted || !Array.isArray(examState.questions) || examState.questions.length === 0) return;
  try {
    const refs = examState.questions.map(q => q._sourceCourseId ? (q._sourceCourseId + ':' + (q._origId || q.id)) : q.id);
    const payload = {
      courseId: activeCourseId,
      title: examState.title,
      questionRefs: refs,
      currentIndex: examState.currentIndex,
      userAnswers: examState.userAnswers || {},
      flagged: examState.flagged || {},
      hintsShown: examState.hintsShown || {},
      eliminated: examState.eliminated || {},
      confidence: examState.confidence || {},
      questionTimeSec: examState.questionTimeSec || {},
      optionOrders: examState.optionOrders || {},
      shuffleOptions: !!examState.shuffleOptions,
      allowHints: !!examState.allowHints,
      isCrossCourse: !!examState.isCrossCourse,
      durationSec: examState.durationSec,
      remainingSec: examState.remainingSec,
      elapsedSec: examState.elapsedSec,
      savedAt: Date.now()
    };
    localStorage.setItem(EXAM_RECOVERY_KEY, JSON.stringify(payload));
  } catch (e) {}
}

function clearExamRecoveryDraft() {
  try { localStorage.removeItem(EXAM_RECOVERY_KEY); } catch (e) {}
  renderExamRecoveryBanner();
}

function getExamRecoveryDraft() {
  try {
    const raw = localStorage.getItem(EXAM_RECOVERY_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.questionRefs) || parsed.questionRefs.length === 0) return null;
    // Expire after 24 hours
    if (parsed.savedAt && (Date.now() - Number(parsed.savedAt)) > 24 * 60 * 60 * 1000) {
      localStorage.removeItem(EXAM_RECOVERY_KEY);
      return null;
    }
    return parsed;
  } catch (e) { return null; }
}

function renderExamRecoveryBanner() {
  const banner = document.getElementById('examRecoveryDraftBanner');
  if (!banner) return;
  const draft = getExamRecoveryDraft();
  if (!draft || (examState && examState.active)) {
    banner.classList.add('hidden');
    return;
  }
  const doneCnt = Object.keys(draft.userAnswers || {}).length;
  const savedTime = draft.savedAt ? new Date(draft.savedAt).toLocaleTimeString('vi-VN') : '';
  banner.classList.remove('hidden');
  banner.innerHTML =
    '<div class="flex flex-wrap items-center justify-between gap-2.5">' +
      '<div class="space-y-0.5 text-xs">' +
        '<div class="font-extrabold text-amber-950">💾 Phát hiện bài thi đang làm dở lúc ' + escapeHtml(savedTime) + '</div>' +
        '<div class="text-amber-900"><strong>' + escapeHtml(draft.title) + '</strong> • Đã trả lời <strong>' + doneCnt + '/' + draft.questionRefs.length + '</strong> câu • Còn <strong>' + formatTime(draft.remainingSec) + '</strong></div>' +
      '</div>' +
      '<div class="flex items-center gap-2 shrink-0">' +
        '<button type="button" onclick="restoreExamFromRecoveryDraft()" class="px-3.5 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold shadow-xs transition">♻️ Khôi phục bài thi</button>' +
        '<button type="button" onclick="clearExamRecoveryDraft()" class="px-2.5 py-1.5 rounded-xl border border-amber-300 bg-white hover:bg-amber-100 text-amber-900 text-xs font-semibold transition">🗑️ Xóa nháp</button>' +
      '</div>' +
    '</div>';
}

function restoreExamFromRecoveryDraft() {
  const draft = getExamRecoveryDraft();
  if (!draft) {
    showToast('⚠️ Không tìm thấy bản nháp bài thi!');
    return;
  }
  if (draft.courseId && COURSE_BANKS_DATA[draft.courseId] && draft.courseId !== activeCourseId && typeof switchActiveCourse === 'function') {
    switchActiveCourse(draft.courseId, false);
  }
  const pool = [];
  draft.questionRefs.forEach(ref => {
    if (typeof ref === 'string' && ref.includes(':')) {
      const parts = ref.split(':');
      const cObj = COURSE_BANKS_DATA[parts[0]];
      if (cObj) {
        if (typeof hydrateCourseData === 'function') hydrateCourseData(cObj);
        const found = (cObj.questions || []).find(x => x.id === parts[1]);
        if (found) {
          pool.push(Object.assign({}, found, {
            id: cObj.id + '__' + found.id,
            _origId: found.id,
            _sourceCourseId: cObj.id,
            _sourceCourseName: cObj.shortName || cObj.subjectName
          }));
        }
      }
    } else {
      const found = QUESTIONS_BANK.find(x => x.id === ref);
      if (found) pool.push(found);
    }
  });
  if (pool.length === 0) {
    clearExamRecoveryDraft();
    showToast('⚠️ Không thể khôi phục câu hỏi từ bản nháp.');
    return;
  }
  if (examState.timerId) clearInterval(examState.timerId);
  examState = {
    active: true,
    paused: false,
    submitted: false,
    title: draft.title || 'Bài thi đã khôi phục',
    questions: pool,
    currentIndex: Math.min(pool.length - 1, Math.max(0, Number(draft.currentIndex) || 0)),
    userAnswers: draft.userAnswers || {},
    flagged: draft.flagged || {},
    hintsShown: draft.hintsShown || {},
    eliminated: draft.eliminated || {},
    confidence: draft.confidence || {},
    questionTimeSec: draft.questionTimeSec || {},
    optionOrders: draft.optionOrders || {},
    shuffleOptions: !!draft.shuffleOptions,
    allowHints: !!draft.allowHints,
    isCrossCourse: !!draft.isCrossCourse,
    durationSec: Number(draft.durationSec) || 1800,
    remainingSec: Math.max(10, Number(draft.remainingSec) || 600),
    elapsedSec: Number(draft.elapsedSec) || 0,
    timerId: null,
    reviewFilter: 'all'
  };
  if (typeof switchTab === 'function') switchTab('exam');
  document.getElementById('examSetupPanel').classList.add('hidden');
  document.getElementById('examResultPanel').classList.add('hidden');
  document.getElementById('examActivePanel').classList.remove('hidden');
  document.getElementById('examPausedOverlay').classList.add('hidden');
  document.getElementById('examQuestionCard').classList.remove('hidden');
  document.getElementById('examHeaderTitle').textContent = examState.title;
  document.getElementById('examTotalCountLabel').textContent = String(pool.length);
  renderExamActiveQuestion();
  renderExamPalette();
  startExamCountdown();
  showToast('♻️ Đã khôi phục bài thi đúng tại Câu ' + (examState.currentIndex + 1) + '!');
}

// -------------------------------------------------------------------------
// 19. IMAGE OCCLUSION LITE (EDITOR & INTERACTIVE REVEAL)
// -------------------------------------------------------------------------
let occEditorState = { mediaIdx: -1, masks: [], drawing: false, startX: 0, startY: 0 };

function openImageOcclusionEditor(mediaIdx) {
  if (!Array.isArray(qmDraftMedia) || !qmDraftMedia[mediaIdx] || qmDraftMedia[mediaIdx].type !== 'image') return;
  const item = qmDraftMedia[mediaIdx];
  occEditorState = {
    mediaIdx: mediaIdx,
    masks: Array.isArray(item.occlusions) ? JSON.parse(JSON.stringify(item.occlusions)) : [],
    drawing: false,
    startX: 0,
    startY: 0
  };
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = '🧩 Che nhãn trực tiếp trên Hình ảnh (Image Occlusion)';
  bodyEl.innerHTML = '<div class="space-y-3 text-xs">' +
    '<div class="p-2.5 rounded-xl bg-teal-50 border border-teal-200 text-teal-950">' +
      '<strong>Cách dùng:</strong> Nhấn giữ chuột và kéo trên hình ảnh để tạo ô che nhãn cấu trúc giải phẫu / tổn thương X-quang / ECG. Bấm vào ô đã vẽ để xóa.' +
    '</div>' +
    '<div class="flex justify-center bg-slate-100 rounded-xl p-2 border border-slate-200 overflow-hidden">' +
      '<div id="occEditorStage" class="img-occlusion-stage cursor-crosshair">' +
        '<img id="occEditorImg" src="' + escapeHtml(item.embedUrl || item.url) + '" draggable="false" class="max-h-[52vh] w-auto block rounded select-none pointer-events-none" />' +
        '<div id="occEditorMasksLayer" class="absolute inset-0"></div>' +
        '<div id="occEditorPreviewRect" class="hidden absolute border-2 border-dashed border-amber-400 bg-amber-400/25 pointer-events-none rounded"></div>' +
      '</div>' +
    '</div>' +
    '<div class="flex items-center justify-between gap-2">' +
      '<span id="occEditorCountLabel" class="font-bold text-slate-700">Đã tạo ' + occEditorState.masks.length + ' ô che</span>' +
      '<button type="button" onclick="occEditorState.masks=[]; renderOccEditorMasks();" class="px-2.5 py-1 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 font-semibold">🗑️ Xóa tất cả ô</button>' +
    '</div>' +
  '</div>';

  footerEl.innerHTML =
    '<button type="button" onclick="closeCustomDataModal()" class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Hủy</button>' +
    '<button type="button" onclick="saveImageOcclusionEditor()" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">💾 Lưu các ô che</button>';

  modal.classList.remove('hidden');
  bindOccEditorPointerEvents();
  renderOccEditorMasks();
}

function bindOccEditorPointerEvents() {
  const stage = document.getElementById('occEditorStage');
  const preview = document.getElementById('occEditorPreviewRect');
  if (!stage || !preview) return;
  const getPct = ev => {
    const rect = stage.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((ev.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((ev.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };
  stage.onpointerdown = function (ev) {
    if (ev.target && ev.target.dataset && ev.target.dataset.occDeleteIdx !== undefined) return;
    const p = getPct(ev);
    occEditorState.drawing = true;
    occEditorState.startX = p.x;
    occEditorState.startY = p.y;
    preview.classList.remove('hidden');
    preview.style.left = p.x + '%';
    preview.style.top = p.y + '%';
    preview.style.width = '0%';
    preview.style.height = '0%';
  };
  stage.onpointermove = function (ev) {
    if (!occEditorState.drawing) return;
    const p = getPct(ev);
    const x = Math.min(occEditorState.startX, p.x);
    const y = Math.min(occEditorState.startY, p.y);
    const w = Math.abs(p.x - occEditorState.startX);
    const h = Math.abs(p.y - occEditorState.startY);
    preview.style.left = x + '%';
    preview.style.top = y + '%';
    preview.style.width = w + '%';
    preview.style.height = h + '%';
  };
  stage.onpointerup = function (ev) {
    if (!occEditorState.drawing) return;
    occEditorState.drawing = false;
    preview.classList.add('hidden');
    const p = getPct(ev);
    const x = Math.min(occEditorState.startX, p.x);
    const y = Math.min(occEditorState.startY, p.y);
    const w = Math.abs(p.x - occEditorState.startX);
    const h = Math.abs(p.y - occEditorState.startY);
    if (w >= 3 && h >= 3) {
      occEditorState.masks.push({
        id: 'occ_' + Date.now() + '_' + occEditorState.masks.length,
        x: Number(x.toFixed(1)),
        y: Number(y.toFixed(1)),
        w: Number(w.toFixed(1)),
        h: Number(h.toFixed(1)),
        label: '#' + (occEditorState.masks.length + 1)
      });
      renderOccEditorMasks();
    }
  };
}

function renderOccEditorMasks() {
  const layer = document.getElementById('occEditorMasksLayer');
  const lbl = document.getElementById('occEditorCountLabel');
  if (lbl) lbl.textContent = 'Đã tạo ' + occEditorState.masks.length + ' ô che (nhấn vào ô để xóa)';
  if (!layer) return;
  layer.innerHTML = occEditorState.masks.map((m, i) =>
    '<button type="button" data-occ-delete-idx="' + i + '" onclick="event.stopPropagation(); occEditorState.masks.splice(' + i + ', 1); renderOccEditorMasks();" title="Nhấn để xóa ô che này" style="left:' + m.x + '%;top:' + m.y + '%;width:' + m.w + '%;height:' + m.h + '%;" class="img-occlusion-mask">✕ #' + (i + 1) + '</button>'
  ).join('');
}

function saveImageOcclusionEditor() {
  if (occEditorState.mediaIdx >= 0 && qmDraftMedia[occEditorState.mediaIdx]) {
    qmDraftMedia[occEditorState.mediaIdx].occlusions = occEditorState.masks.slice();
    if (typeof renderQmDraftMediaList === 'function') renderQmDraftMediaList();
    showToast('🧩 Đã lưu ' + occEditorState.masks.length + ' ô che nhãn cho hình ảnh!');
  }
  closeCustomDataModal();
}

function toggleImageOcclusionMask(el, e) {
  if (e) e.stopPropagation();
  if (el) el.classList.toggle('is-revealed');
}

function toggleAllOcclusionsInStage(stageId, revealAll, e) {
  if (e) e.stopPropagation();
  const stage = document.getElementById(stageId);
  if (!stage) return;
  stage.querySelectorAll('.img-occlusion-mask').forEach(el => {
    el.classList.toggle('is-revealed', !!revealAll);
  });
}

// -------------------------------------------------------------------------
// 20. 1-CLICK COPY AI TUTOR CONTEXT PROMPT
// -------------------------------------------------------------------------
function copyTextWithToast(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopyText(text, successMsg));
  } else {
    fallbackCopyText(text, successMsg);
  }
}

function fallbackCopyText(text, successMsg) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(successMsg);
  } catch (e) {
    showToast('⚠️ Không thể tự động sao chép — vui lòng sao chép thủ công.');
  }
}

function copyQuestionAiPrompt(qId) {
  let q = QUESTIONS_BANK.find(x => x.id === qId);
  if (!q && examState && Array.isArray(examState.questions)) {
    q = examState.questions.find(x => x.id === qId);
  }
  if (!q) return;
  const courseName = q._sourceCourseName || (activeCourseObj && activeCourseObj.subjectName) || 'Y khoa ĐHYHN';
  const year = (activeCourseObj && activeCourseObj.year) || '';
  const optsText = (q.options || []).map(o => '  ' + o).join('\n');
  const ansText = q.ans || (q.options && q.options[q.correct_idx]) || '';
  const prompt = [
    'Bạn là giảng viên Y khoa Đại học Y Hà Nội (ĐHYHN). Hãy giảng sâu và giúp tôi hiểu tận gốc câu hỏi trắc nghiệm sau theo chuẩn Giáo trình ĐHYHN & Hướng dẫn Bộ Y tế:',
    '',
    '- Học phần: ' + courseName + (year ? ' (' + year + ')' : ''),
    '- Chủ đề: ' + (q.topic || '') + ' (' + (q.part || '') + ', #' + q.num + ')',
    q.stem_vignette ? ('- Tình huống lâm sàng chung:\n  ' + q.stem_vignette) : '',
    '- Câu hỏi: ' + q.q,
    '- Các phương án:\n' + optsText,
    '- Đáp án chuẩn hiện tại: ' + ansText,
    q.is_trap && q.trap_note ? ('- Lưu ý câu bẫy/hiệu đính: ' + q.trap_note) : '',
    q.exp ? ('- Giải thích hiện có:\n' + q.exp) : '',
    '',
    'Hãy giúp tôi:',
    '1. Giải thích sâu cơ chế bệnh sinh / hóa sinh / sinh lý phía sau đáp án đúng.',
    '2. Phân tích rõ từng phương án nhiễu vì sao sai và khi nào phương án đó sẽ trở thành đáp án đúng.',
    '3. Đưa ra 1 mẹo nhớ ngắn gọn (high-yield) và 1 câu hỏi biến thể tương tự để tôi tự kiểm tra.'
  ].filter(Boolean).join('\n');

  copyTextWithToast(prompt, '🤖 Đã copy Prompt Hỏi AI kèm đầy đủ ngữ cảnh câu #' + q.num + '!');
}

// -------------------------------------------------------------------------
// 22. QUESTION NAVIGATOR (TOP PALETTE + FLOATING BUTTON + POPUP MODAL — G)
// -------------------------------------------------------------------------
const STUDY_TOPNAV_COLLAPSED_KEY = 'hmu_study_topnav_collapsed_v1';
let activeStudyQuestionId = null;
let studyTopNavInlineFilter = 'all';
let examReviewTopNavInlineFilter = 'all';
let questionNavModalState = {
  open: false,
  mode: 'study',
  filter: 'all',
  viewMode: 'grid',
  studyScope: 'filtered'
};

function isStudyTopNavCollapsed() {
  try {
    return localStorage.getItem(STUDY_TOPNAV_COLLAPSED_KEY) === '1';
  } catch (e) {
    return false;
  }
}

function toggleStudyTopNavCollapsed() {
  const next = !isStudyTopNavCollapsed();
  try {
    localStorage.setItem(STUDY_TOPNAV_COLLAPSED_KEY, next ? '1' : '0');
  } catch (e) {}
  applyStudyTopNavCollapseUI();
}

function applyStudyTopNavCollapseUI() {
  const body = document.getElementById('studyTopNavBody');
  const btn = document.getElementById('btnToggleStudyTopNav');
  const collapsed = isStudyTopNavCollapsed();
  if (body) body.classList.toggle('hidden', collapsed);
  if (btn) {
    btn.textContent = collapsed ? 'Mở rộng ▾' : 'Thu gọn ▴';
    btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  }
}

function detectActiveQuestionNavMode() {
  if (currentTab === 'exam' && examState) {
    if (examState.active && !examState.submitted) return 'exam_active';
    if (examState.submitted && Array.isArray(examState.questions) && examState.questions.length > 0) return 'exam_review';
  }
  return 'study';
}

function getQuestionNavItems(mode, studyScope) {
  if (mode === 'exam_active' || mode === 'exam_review') {
    const qs = (examState && Array.isArray(examState.questions)) ? examState.questions : [];
    return qs.map((q, idx) => {
      const hasAns = !!(examState.userAnswers && examState.userAnswers.hasOwnProperty(q.id));
      const chosen = hasAns ? examState.userAnswers[q.id] : null;
      const isCorrect = mode === 'exam_review' && hasAns && chosen === q.correct_idx;
      const isWrong = mode === 'exam_review' && hasAns && chosen !== q.correct_idx;
      const isMarked = !!(examState.flagged && examState.flagged[q.id]);
      return {
        q: q,
        target: idx,
        displayNum: idx + 1,
        origNum: q.num,
        answered: hasAns,
        correct: isCorrect,
        wrong: isWrong,
        marked: isMarked,
        isCurrent: mode === 'exam_active' && idx === examState.currentIndex
      };
    });
  }

  const useAll = studyScope === 'all';
  const sourceList = useAll
    ? (Array.isArray(QUESTIONS_BANK) ? QUESTIONS_BANK : [])
    : (Array.isArray(studyFilteredListCache) ? studyFilteredListCache : (Array.isArray(QUESTIONS_BANK) ? QUESTIONS_BANK : []));
  const isRecallMasked = !!(typeof studyDisplayPrefs !== 'undefined' && studyDisplayPrefs && studyDisplayPrefs.activeRecallMask);
  const ansMap = isRecallMasked
    ? (typeof activeRecallSessionAnswers !== 'undefined' ? activeRecallSessionAnswers : {})
    : ((userProgress && userProgress.answers) || {});
  const bmMap = (userProgress && userProgress.bookmarks) || {};

  return sourceList.map(q => {
    const hasAns = ansMap.hasOwnProperty(q.id);
    const chosen = hasAns ? ansMap[q.id] : null;
    return {
      q: q,
      target: q.id,
      displayNum: q.num,
      origNum: q.num,
      answered: hasAns,
      correct: hasAns && chosen === q.correct_idx,
      wrong: hasAns && chosen !== q.correct_idx,
      marked: !!bmMap[q.id],
      isCurrent: activeStudyQuestionId === q.id
    };
  });
}

function getQuestionNavCounts(items) {
  let answered = 0, unanswered = 0, correct = 0, wrong = 0, marked = 0;
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it.answered) answered++;
    else unanswered++;
    if (it.correct) correct++;
    if (it.wrong) wrong++;
    if (it.marked) marked++;
  }
  return { total: items.length, answered, unanswered, correct, wrong, marked };
}

function matchesQuestionNavFilter(item, filter) {
  if (filter === 'answered') return item.answered;
  if (filter === 'unanswered') return !item.answered;
  if (filter === 'correct') return item.correct;
  if (filter === 'wrong') return item.wrong;
  if (filter === 'marked') return item.marked;
  return true;
}

function buildQuestionNavChipHtml(item, mode) {
  let cls = 'qnav-chip ';
  if (item.correct) cls += 'qnav-correct';
  else if (item.wrong) cls += 'qnav-wrong';
  else if (item.answered) cls += 'qnav-answered';
  else cls += 'qnav-unanswered';
  if (item.marked) cls += ' qnav-marked';
  if (item.isCurrent) cls += ' qnav-current';

  const statusLabel = item.correct
    ? 'Đã làm • Đúng'
    : (item.wrong ? 'Đã làm • Sai' : (item.answered ? 'Đã làm' : 'Chưa làm'));
  const markLabel = item.marked ? (mode === 'study' ? ' • ⭐ Đánh dấu' : ' • 🚩 Đặt cờ') : '';
  const topicText = (item.q && item.q.topic) ? (' • ' + item.q.topic) : '';
  const titleAttr = escapeHtml('Câu ' + item.displayNum + ' (' + statusLabel + markLabel + ')' + topicText);
  const badgeHtml = item.marked
    ? '<span class="qnav-mark-badge" aria-hidden="true">' + (mode === 'study' ? '★' : '⚑') + '</span>'
    : '';
  const targetArg = (mode === 'study')
    ? ('\'' + escapeHtml(String(item.target)) + '\'')
    : String(item.target);

  return '<button type="button" onclick="jumpFromQuestionNavigator(\'' + mode + '\', ' + targetArg + ')" class="' + cls + '" title="' + titleAttr + '">' +
    item.displayNum + badgeHtml +
  '</button>';
}

function setStudyTopNavInlineFilter(filterKey) {
  studyTopNavInlineFilter = (studyTopNavInlineFilter === filterKey && filterKey !== 'all') ? 'all' : filterKey;
  if (isStudyTopNavCollapsed()) {
    try { localStorage.setItem(STUDY_TOPNAV_COLLAPSED_KEY, '0'); } catch (e) {}
  }
  renderStudyTopNavigator();
}

function renderStudyTopNavigator() {
  const card = document.getElementById('studyQuestionNavigatorCard');
  const pillsEl = document.getElementById('studyTopNavStatsPills');
  const gridEl = document.getElementById('studyInlinePaletteGrid');
  const countLabel = document.getElementById('studyTopNavCountLabel');
  const recallBadge = document.getElementById('studyTopNavRecallBadge');
  if (!card || !pillsEl || !gridEl) return;

  if (!Array.isArray(QUESTIONS_BANK) || QUESTIONS_BANK.length === 0) {
    card.classList.add('hidden');
    updateFloatingQuestionNavButton();
    return;
  }
  card.classList.remove('hidden');

  const isRecallMasked = !!(typeof studyDisplayPrefs !== 'undefined' && studyDisplayPrefs && studyDisplayPrefs.activeRecallMask);
  if (recallBadge) recallBadge.classList.toggle('hidden', !isRecallMasked);

  const items = getQuestionNavItems('study', 'filtered');
  const counts = getQuestionNavCounts(items);
  if (countLabel) {
    countLabel.textContent = '(' + counts.total + ' câu trong danh sách hiện tại)';
  }

  const pills = [
    { key: 'all', label: 'Tất cả', val: counts.total, cls: '' },
    { key: 'answered', label: 'Đã làm', val: counts.answered, cls: 'text-teal-800 border-teal-200 bg-teal-50/70' },
    { key: 'unanswered', label: 'Chưa làm', val: counts.unanswered, cls: 'text-slate-700 border-slate-200 bg-slate-50' },
    { key: 'correct', label: '✓ Đúng', val: counts.correct, cls: 'text-emerald-800 border-emerald-200 bg-emerald-50/80' },
    { key: 'wrong', label: '✗ Sai', val: counts.wrong, cls: 'text-rose-800 border-rose-200 bg-rose-50/80' },
    { key: 'marked', label: '⭐ Đánh dấu', val: counts.marked, cls: 'text-amber-900 border-amber-300 bg-amber-50/80' }
  ];

  pillsEl.innerHTML = pills.map(p => {
    const activeCls = studyTopNavInlineFilter === p.key ? 'is-active' : p.cls;
    return '<button type="button" onclick="setStudyTopNavInlineFilter(\'' + p.key + '\')" class="qnav-pill-btn ' + activeCls + '">' +
      '<span>' + p.label + '</span>' +
      '<span class="font-mono font-extrabold">' + p.val + '</span>' +
    '</button>';
  }).join('');

  const visibleItems = items.filter(it => matchesQuestionNavFilter(it, studyTopNavInlineFilter));
  if (visibleItems.length === 0) {
    gridEl.innerHTML = '<div class="col-span-full py-3 text-center text-xs text-slate-500">Không có câu hỏi nào thuộc nhóm trạng thái này trong bộ lọc hiện tại.</div>';
  } else {
    gridEl.innerHTML = visibleItems.map(it => buildQuestionNavChipHtml(it, 'study')).join('');
  }

  applyStudyTopNavCollapseUI();
  updateFloatingQuestionNavButton();
  refreshQuestionNavigatorIfOpen();
}

function setExamReviewTopNavInlineFilter(filterKey) {
  examReviewTopNavInlineFilter = (examReviewTopNavInlineFilter === filterKey && filterKey !== 'all') ? 'all' : filterKey;
  renderExamReviewTopNavigator();
}

function renderExamReviewTopNavigator() {
  const pillsEl = document.getElementById('examReviewTopNavPills');
  const gridEl = document.getElementById('examReviewPaletteGrid');
  if (!pillsEl || !gridEl) return;

  const items = getQuestionNavItems('exam_review');
  const counts = getQuestionNavCounts(items);

  const pills = [
    { key: 'all', label: 'Tất cả', val: counts.total, cls: '' },
    { key: 'answered', label: 'Đã làm', val: counts.answered, cls: 'text-teal-800 border-teal-200 bg-teal-50/70' },
    { key: 'unanswered', label: 'Chưa làm', val: counts.unanswered, cls: 'text-slate-700 border-slate-200 bg-slate-50' },
    { key: 'correct', label: '✓ Đúng', val: counts.correct, cls: 'text-emerald-800 border-emerald-200 bg-emerald-50/80' },
    { key: 'wrong', label: '✗ Sai', val: counts.wrong, cls: 'text-rose-800 border-rose-200 bg-rose-50/80' },
    { key: 'marked', label: '🚩 Đặt cờ', val: counts.marked, cls: 'text-amber-900 border-amber-300 bg-amber-50/80' }
  ];

  pillsEl.innerHTML = pills.map(p => {
    const activeCls = examReviewTopNavInlineFilter === p.key ? 'is-active' : p.cls;
    return '<button type="button" onclick="setExamReviewTopNavInlineFilter(\'' + p.key + '\')" class="qnav-pill-btn ' + activeCls + '">' +
      '<span>' + p.label + '</span>' +
      '<span class="font-mono font-extrabold">' + p.val + '</span>' +
    '</button>';
  }).join('');

  const visibleItems = items.filter(it => matchesQuestionNavFilter(it, examReviewTopNavInlineFilter));
  if (visibleItems.length === 0) {
    gridEl.innerHTML = '<div class="col-span-full py-3 text-center text-xs text-slate-500">Không có câu hỏi nào thuộc nhóm trạng thái này.</div>';
  } else {
    gridEl.innerHTML = visibleItems.map(it => buildQuestionNavChipHtml(it, 'exam_review')).join('');
  }
}

function openQuestionNavigatorModal(forcedMode, presetFilter) {
  const modal = document.getElementById('questionNavigatorModal');
  if (!modal) return;
  const mode = forcedMode || detectActiveQuestionNavMode();
  questionNavModalState.mode = mode;
  questionNavModalState.open = true;
  if (presetFilter) questionNavModalState.filter = presetFilter;
  else if (mode === 'exam_active' && (questionNavModalState.filter === 'correct' || questionNavModalState.filter === 'wrong')) {
    questionNavModalState.filter = 'all';
  }
  const searchEl = document.getElementById('questionNavSearchInput');
  if (searchEl) searchEl.value = '';
  modal.classList.remove('hidden');
  renderQuestionNavigatorModal();
}

function closeQuestionNavigatorModal() {
  const modal = document.getElementById('questionNavigatorModal');
  if (modal) modal.classList.add('hidden');
  questionNavModalState.open = false;
}

function refreshQuestionNavigatorIfOpen() {
  if (questionNavModalState.open) {
    renderQuestionNavigatorModal();
  }
}

function setQuestionNavFilter(filter) {
  questionNavModalState.filter = filter || 'all';
  renderQuestionNavigatorModal();
}

function setQuestionNavViewMode(viewMode) {
  questionNavModalState.viewMode = viewMode === 'list' ? 'list' : 'grid';
  renderQuestionNavigatorModal();
}

function setQuestionNavStudyScope(scope) {
  questionNavModalState.studyScope = scope === 'all' ? 'all' : 'filtered';
  renderQuestionNavigatorModal();
}

function renderQuestionNavigatorModal() {
  const mode = questionNavModalState.mode || detectActiveQuestionNavMode();
  const modeBadge = document.getElementById('questionNavModeBadge');
  const progBadge = document.getElementById('questionNavProgressBadge');
  const titleEl = document.getElementById('questionNavModalTitle');
  const tabsEl = document.getElementById('questionNavFilterTabs');
  const bodyEl = document.getElementById('questionNavModalBody');
  const legendEl = document.getElementById('questionNavLegend');
  const scopeWrap = document.getElementById('questionNavScopeWrap');
  const scopeFilteredBtn = document.getElementById('questionNavScopeFilteredBtn');
  const scopeAllBtn = document.getElementById('questionNavScopeAllBtn');
  const gridBtn = document.getElementById('questionNavViewGridBtn');
  const listBtn = document.getElementById('questionNavViewListBtn');
  const nextUnansBtn = document.getElementById('btnQuestionNavNextUnanswered');
  const searchEl = document.getElementById('questionNavSearchInput');
  if (!tabsEl || !bodyEl) return;

  const isStudy = mode === 'study';
  const isExamActive = mode === 'exam_active';
  const isExamReview = mode === 'exam_review';

  if (scopeWrap) scopeWrap.classList.toggle('hidden', !isStudy);
  if (isStudy && scopeFilteredBtn && scopeAllBtn) {
    const filteredCnt = Array.isArray(studyFilteredListCache) ? studyFilteredListCache.length : 0;
    const allCnt = Array.isArray(QUESTIONS_BANK) ? QUESTIONS_BANK.length : 0;
    scopeFilteredBtn.textContent = 'Bộ lọc (' + filteredCnt + ')';
    scopeAllBtn.textContent = 'Toàn môn (' + allCnt + ')';
    const isAllScope = questionNavModalState.studyScope === 'all';
    scopeFilteredBtn.className = 'px-2.5 py-1 rounded-lg transition ' + (!isAllScope ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100');
    scopeAllBtn.className = 'px-2.5 py-1 rounded-lg transition ' + (isAllScope ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100');
  }

  if (gridBtn && listBtn) {
    const isList = questionNavModalState.viewMode === 'list';
    gridBtn.className = 'px-2.5 py-1 rounded-lg transition ' + (!isList ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100');
    listBtn.className = 'px-2.5 py-1 rounded-lg transition ' + (isList ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100');
  }

  const items = getQuestionNavItems(mode, questionNavModalState.studyScope);
  const counts = getQuestionNavCounts(items);

  if (modeBadge) {
    modeBadge.textContent = isExamActive ? 'Thi thử đang làm' : (isExamReview ? 'Xem lại bài thi' : 'Ôn tập & Giải đáp');
  }
  if (progBadge) {
    progBadge.textContent = isExamActive
      ? (counts.answered + '/' + counts.total + ' đã chọn')
      : (counts.answered + '/' + counts.total + ' đã làm • ' + counts.correct + ' đúng • ' + counts.wrong + ' sai');
  }
  if (titleEl) {
    titleEl.textContent = isExamActive
      ? ('Danh sách Câu hỏi Bài thi (' + counts.total + ' câu)')
      : (isExamReview ? ('Bảng Xem lại Kết quả Bài thi (' + counts.total + ' câu)') : ('Danh sách & Chọn nhanh Câu hỏi — ' + ((activeCourseObj && activeCourseObj.shortName) || 'Học phần')));
  }

  const filterDefs = isExamActive
    ? [
        { key: 'all', label: 'Tất cả', val: counts.total },
        { key: 'answered', label: 'Đã làm', val: counts.answered },
        { key: 'unanswered', label: 'Chưa làm', val: counts.unanswered },
        { key: 'marked', label: '🚩 Đặt cờ', val: counts.marked }
      ]
    : [
        { key: 'all', label: 'Tất cả', val: counts.total },
        { key: 'answered', label: 'Đã làm', val: counts.answered },
        { key: 'unanswered', label: 'Chưa làm', val: counts.unanswered },
        { key: 'correct', label: '✓ Đúng', val: counts.correct },
        { key: 'wrong', label: '✗ Sai', val: counts.wrong },
        { key: 'marked', label: isStudy ? '⭐ Đánh dấu' : '🚩 Đặt cờ', val: counts.marked }
      ];

  tabsEl.innerHTML = filterDefs.map(f => {
    const isAct = questionNavModalState.filter === f.key;
    return '<button type="button" onclick="setQuestionNavFilter(\'' + f.key + '\')" class="qnav-pill-btn ' + (isAct ? 'is-active' : '') + '">' +
      '<span>' + f.label + '</span>' +
      '<span class="font-mono font-extrabold">' + f.val + '</span>' +
    '</button>';
  }).join('');

  if (legendEl) {
    if (isExamActive) {
      legendEl.innerHTML =
        '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-teal-600 inline-block"></span> Đã làm</span>' +
        '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-slate-100 border border-slate-300 inline-block"></span> Chưa làm</span>' +
        '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-amber-100 border border-amber-400 inline-block"></span> 🚩 Đặt cờ</span>';
    } else {
      legendEl.innerHTML =
        '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span> Đúng</span>' +
        '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-rose-500 inline-block"></span> Sai</span>' +
        '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-slate-100 border border-slate-300 inline-block"></span> Chưa làm</span>' +
        '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-amber-100 border border-amber-400 inline-block"></span> ' + (isStudy ? '⭐ Đánh dấu' : '🚩 Đặt cờ') + '</span>';
    }
  }

  if (nextUnansBtn) {
    nextUnansBtn.classList.toggle('hidden', counts.unanswered === 0);
  }

  const rawQuery = (searchEl ? searchEl.value : '').trim().toLowerCase();
  const numQuery = rawQuery.replace(/^#/, '');
  const isPureNum = /^\d+$/.test(numQuery);

  const matched = items.filter(it => {
    if (!matchesQuestionNavFilter(it, questionNavModalState.filter)) return false;
    if (!rawQuery) return true;
    if (isPureNum) {
      return String(it.displayNum) === numQuery || String(it.origNum) === numQuery || String(it.displayNum).includes(numQuery);
    }
    const hay = ((it.q && it.q.q) || '') + ' ' + ((it.q && it.q.topic) || '') + ' ' + ((it.q && it.q.part) || '');
    return hay.toLowerCase().includes(rawQuery);
  });

  if (matched.length === 0) {
    bodyEl.innerHTML = '<div class="p-8 text-center space-y-2 text-xs text-slate-500">' +
      '<div class="text-3xl">🧭</div>' +
      '<div class="font-bold text-slate-800">Không tìm thấy câu hỏi phù hợp</div>' +
      '<div>Hãy thử đổi trạng thái lọc hoặc xóa từ khóa tìm kiếm.</div>' +
    '</div>';
    return;
  }

  if (questionNavModalState.viewMode === 'list') {
    bodyEl.innerHTML = '<div class="space-y-2">' + matched.map(it => {
      const targetArg = isStudy ? ('\'' + escapeHtml(String(it.target)) + '\'') : String(it.target);
      const statusBadge = it.correct
        ? '<span class="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10.5px] font-bold">✓ Đúng</span>'
        : (it.wrong
          ? '<span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[10.5px] font-bold">✗ Sai</span>'
          : (it.answered
            ? '<span class="px-2 py-0.5 rounded-md bg-teal-100 text-teal-800 text-[10.5px] font-bold">✓ Đã làm</span>'
            : '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10.5px] font-semibold">○ Chưa làm</span>'));
      const markBadge = it.marked
        ? '<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 border border-amber-300 text-[10.5px] font-bold">' + (isStudy ? '⭐ Đánh dấu' : '🚩 Đặt cờ') + '</span>'
        : '';
      const qText = (it.q && it.q.q) ? String(it.q.q) : '';
      const snippet = qText.length > 165 ? (qText.slice(0, 165) + '…') : qText;
      return '<button type="button" onclick="jumpFromQuestionNavigator(\'' + mode + '\', ' + targetArg + ')" class="qnav-list-item ' + (it.isCurrent ? 'is-current' : '') + '">' +
        '<div class="flex items-center justify-between gap-2 flex-wrap mb-1">' +
          '<div class="flex items-center gap-1.5 flex-wrap">' +
            '<span class="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[11px] font-bold">#' + it.displayNum + '</span>' +
            statusBadge + markBadge +
            (it.q && it.q.topic ? '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10.5px] font-semibold">' + escapeHtml(it.q.topic) + '</span>' : '') +
          '</div>' +
          '<span class="text-[11px] font-bold text-teal-700 shrink-0">Mở câu →</span>' +
        '</div>' +
        '<div class="text-xs sm:text-[13px] font-semibold text-slate-800 leading-snug">' + escapeHtml(snippet) + '</div>' +
      '</button>';
    }).join('') + '</div>';
  } else {
    bodyEl.innerHTML = '<div class="qnav-modal-grid">' + matched.map(it => buildQuestionNavChipHtml(it, mode)).join('') + '</div>';
  }
}

function jumpFromQuestionNavigator(mode, target) {
  closeQuestionNavigatorModal();

  if (mode === 'exam_active') {
    if (!examState || !examState.active) return;
    if (examState.paused) {
      showToast('⏸️ Bài thi đang tạm dừng — nhấn Tiếp tục để chuyển câu.');
      return;
    }
    const idx = Number(target);
    if (!Number.isNaN(idx) && idx >= 0 && idx < examState.questions.length) {
      jumpToExamQuestion(idx);
      const card = document.getElementById('examQuestionCard');
      if (card && typeof card.scrollIntoView === 'function') {
        card.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    return;
  }

  if (mode === 'exam_review') {
    const idx = Number(target);
    let el = document.getElementById('exam-review-q-' + idx);
    if (!el && typeof filterExamReview === 'function') {
      filterExamReview('all');
      el = document.getElementById('exam-review-q-' + idx);
    }
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.remove('qnav-jump-flash');
      void el.offsetWidth;
      el.classList.add('qnav-jump-flash');
      setTimeout(() => el.classList.remove('qnav-jump-flash'), 1250);
    }
    return;
  }

  // Study mode jump (works with progressive rendering & even out-of-filter questions)
  const qId = String(target);
  activeStudyQuestionId = qId;
  if (currentTab !== 'study' && typeof switchTab === 'function') {
    switchTab('study', true);
  }
  const inCache = Array.isArray(studyFilteredListCache) && studyFilteredListCache.some(q => q.id === qId);
  if (!inCache) {
    const fp = document.getElementById('studyFilterPart');
    const ft = document.getElementById('studyFilterTopic');
    const fs = document.getElementById('studyFilterStatus');
    const si = document.getElementById('studySearchInput');
    if (fp) fp.value = 'all';
    if (ft) ft.value = 'all';
    if (fs) fs.value = 'all';
    if (si) si.value = '';
    studyTopNavInlineFilter = 'all';
    if (typeof applyStudyFilters === 'function') applyStudyFilters();
  }
  if (typeof studyAdvPrefs !== 'undefined' && studyAdvPrefs && studyAdvPrefs.singleQuestionMode && typeof jumpSingleModeToQuestionId === 'function') {
    jumpSingleModeToQuestionId(qId);
  } else if (typeof ensureStudyQuestionRendered === 'function') {
    ensureStudyQuestionRendered(qId);
  }
  const cardEl = document.getElementById('card-' + qId);
  if (cardEl) {
    cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    cardEl.classList.remove('qnav-jump-flash');
    void cardEl.offsetWidth;
    cardEl.classList.add('qnav-jump-flash');
    setTimeout(() => cardEl.classList.remove('qnav-jump-flash'), 1250);
  }
  if (typeof recordRecentViewedQuestion === 'function') {
    recordRecentViewedQuestion(qId);
  }
  renderStudyTopNavigator();
}

function jumpToNextUnansweredFromNavigator() {
  const mode = questionNavModalState.mode || detectActiveQuestionNavMode();
  const items = getQuestionNavItems(mode, questionNavModalState.studyScope);
  const firstUnans = items.find(it => !it.answered);
  if (!firstUnans) {
    showToast('🎉 Bạn đã làm hết tất cả câu hỏi trong danh sách này!');
    return;
  }
  jumpFromQuestionNavigator(mode, firstUnans.target);
}

function updateFloatingQuestionNavButton() {
  const btn = document.getElementById('floatingQuestionNavBtn');
  const badge = document.getElementById('floatingQuestionNavBadge');
  if (!btn || !badge) return;

  if (currentTab === 'study' && Array.isArray(QUESTIONS_BANK) && QUESTIONS_BANK.length > 0) {
    const items = getQuestionNavItems('study', 'filtered');
    const counts = getQuestionNavCounts(items);
    badge.textContent = counts.answered + '/' + counts.total;
    btn.classList.remove('hidden');
    return;
  }

  if (currentTab === 'exam' && examState && (examState.active || examState.submitted) && Array.isArray(examState.questions) && examState.questions.length > 0) {
    const mode = examState.active && !examState.submitted ? 'exam_active' : 'exam_review';
    const items = getQuestionNavItems(mode);
    const counts = getQuestionNavCounts(items);
    badge.textContent = mode === 'exam_active'
      ? (counts.answered + '/' + counts.total)
      : (counts.correct + '/' + counts.total + ' ✓');
    btn.classList.remove('hidden');
    return;
  }

  btn.classList.add('hidden');
}

