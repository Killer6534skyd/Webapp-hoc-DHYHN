// =========================================================================
// STUDY ADVANCED ENGINE
// Features: #1 Split-Pane Clinical Case View, #2 Single-Question Stepper,
// #3 Variant Cross-Link, #4 Multi-Select & Saved Filter Presets,
// #13 Zero-Server SVG QR Code Sync, #15 Cohort/Source Quick Filter Chips,
// #16 Free-Recall Typed Answer Check, #17 Progressive Case Reveal,
// #18 True/False 4-Statement Drill Generator, #19 Medical Abbreviation
// Dictionary & Tooltips, #20 Survival / Marathon Streak Challenge,
// #21 Hands-Free Audio Quiz (5s Recall Pause), #22 Curated Study Pack Share
// =========================================================================

const STUDY_ADV_PREFS_KEY = 'hmu_study_adv_prefs_v1';
const SAVED_FILTER_PRESETS_KEY = 'hmu_saved_filter_presets_v1';
const SURVIVAL_BEST_KEY = 'hmu_survival_best_streaks_v1';

let studyAdvPrefs = {
  splitCaseView: false,
  singleQuestionMode: false,
  freeRecallMode: false,
  progressiveCaseMode: false,
  abbrTooltipsEnabled: true,
  ttsHandsFreeQuiz: false
};

let studySingleIdx = 0;
let studyCohortFilter = 'all';
let studyMultiFilterState = { active: false, parts: [], topics: [] };
let studyFreeRecallChecked = {}; // qId -> { typed, score, matched, revealed }
let studyProgressiveUnlocked = {}; // qId -> true
let courseVariantIndexCache = { courseId: null, count: 0, map: {} };

function loadStudyAdvPrefs() {
  try {
    const raw = localStorage.getItem(STUDY_ADV_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        studyAdvPrefs = Object.assign({}, studyAdvPrefs, parsed);
      }
    }
  } catch (e) {}
  syncStudyAdvButtonsUI();
}

function saveStudyAdvPrefs() {
  try {
    localStorage.setItem(STUDY_ADV_PREFS_KEY, JSON.stringify(studyAdvPrefs));
  } catch (e) {}
}

function syncStudyAdvButtonsUI() {
  const map = [
    ['btnToggleSplitCase', !!studyAdvPrefs.splitCaseView, '🪟 Chia đôi Case: BẬT', '🪟 Chia đôi Case'],
    ['btnToggleSingleMode', !!studyAdvPrefs.singleQuestionMode, '🎯 Từng câu: BẬT', '🎯 Từng câu'],
    ['btnToggleFreeRecall', !!studyAdvPrefs.freeRecallMode, '⌨️ Tự gõ: BẬT', '⌨️ Tự gõ'],
    ['btnToggleProgCase', !!studyAdvPrefs.progressiveCaseMode, '🔒 Mở Case từng bước: BẬT', '🔒 Mở Case từng bước'],
    ['btnToggleAbbrTip', !!studyAdvPrefs.abbrTooltipsEnabled, '📖 Viết tắt: BẬT', '📖 Viết tắt']
  ];
  map.forEach(([id, on, onLabel, offLabel]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = on ? onLabel : offLabel;
    el.className = on
      ? 'px-2.5 py-1.5 rounded-lg border border-teal-700 bg-teal-700 text-white text-xs font-bold shadow-xs transition'
      : 'px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition';
  });
}

// -------------------------------------------------------------------------
// #1. SPLIT-PANE CLINICAL CASE VIEW & #2. SINGLE-QUESTION STEPPER MODE
// -------------------------------------------------------------------------
function toggleSplitCaseView() {
  studyAdvPrefs.splitCaseView = !studyAdvPrefs.splitCaseView;
  saveStudyAdvPrefs();
  syncStudyAdvButtonsUI();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyAdvPrefs.splitCaseView
    ? '🪟 Đã BẬT Chia đôi màn hình cho Case lâm sàng dài (Bệnh sử trái • Câu hỏi phải)'
    : '📄 Đã TẮT Chia đôi Case lâm sàng');
}

function toggleSingleQuestionMode() {
  studyAdvPrefs.singleQuestionMode = !studyAdvPrefs.singleQuestionMode;
  studySingleIdx = 0;
  saveStudyAdvPrefs();
  syncStudyAdvButtonsUI();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyAdvPrefs.singleQuestionMode
    ? '🎯 Đã BẬT Chế độ Từng câu tập trung (1 câu/màn hình • Phím ←/→ hoặc J/K)'
    : '📜 Đã chuyển về Danh sách cuộn dọc');
}

function stepStudyQuestion(delta) {
  if (!Array.isArray(studyFilteredListCache) || studyFilteredListCache.length === 0) return;
  const maxIdx = studyFilteredListCache.length - 1;
  studySingleIdx = Math.max(0, Math.min(maxIdx, studySingleIdx + delta));
  const curQ = studyFilteredListCache[studySingleIdx];
  if (curQ && typeof activeStudyQuestionId !== 'undefined') activeStudyQuestionId = curQ.id;
  renderSingleStudyQuestionView();
  if (typeof renderStudyTopNavigator === 'function') renderStudyTopNavigator();
  const c = document.getElementById('studyQuestionsContainer');
  if (c && typeof c.scrollIntoView === 'function') c.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function jumpSingleModeToQuestionId(qId) {
  if (!Array.isArray(studyFilteredListCache)) return false;
  const idx = studyFilteredListCache.findIndex(q => q.id === qId);
  if (idx === -1) return false;
  studySingleIdx = idx;
  renderSingleStudyQuestionView();
  return true;
}

function renderSingleStudyQuestionView() {
  const container = document.getElementById('studyQuestionsContainer');
  if (!container || !Array.isArray(studyFilteredListCache) || studyFilteredListCache.length === 0) return;
  if (studySingleIdx >= studyFilteredListCache.length) studySingleIdx = studyFilteredListCache.length - 1;
  if (studySingleIdx < 0) studySingleIdx = 0;
  const q = studyFilteredListCache[studySingleIdx];
  const total = studyFilteredListCache.length;
  const pct = Math.round(((studySingleIdx + 1) / total) * 100);
  if (typeof activeStudyQuestionId !== 'undefined') activeStudyQuestionId = q.id;

  const navBarHtml =
    '<div class="app-card p-3 flex flex-wrap items-center justify-between gap-2">' +
      '<button type="button" onclick="stepStudyQuestion(-1)" ' + (studySingleIdx === 0 ? 'disabled ' : '') + 'class="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 disabled:opacity-40 transition">← Câu trước</button>' +
      '<div class="flex-1 min-w-[160px] text-center space-y-1">' +
        '<div class="text-xs font-extrabold text-slate-800">Câu <span class="text-teal-700 font-mono">' + (studySingleIdx + 1) + '</span> / <span class="font-mono">' + total + '</span> <span class="text-slate-400">(Mã #' + q.num + ')</span></div>' +
        '<div class="w-full max-w-xs mx-auto h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full bg-teal-600 rounded-full transition-all" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '<button type="button" onclick="stepStudyQuestion(1)" ' + (studySingleIdx >= total - 1 ? 'disabled ' : '') + 'class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold disabled:opacity-40 transition">Câu tiếp →</button>' +
    '</div>';

  container.innerHTML = navBarHtml + renderStudyQuestionCard(q) + navBarHtml;
}

// -------------------------------------------------------------------------
// #3. VARIANT CROSS-LINK ("BIẾN THỂ / TRÙNG KIẾN THỨC LIÊN QUAN")
// -------------------------------------------------------------------------
function normalizeViTokens(text) {
  const stop = new Set(['benh','nhan','tuoi','sau','day','nao','cua','cac','cho','voi','khi','trong','mot','nhung','la','va','bi','co','khong','duoc','nhu','the','thuong','nhat','chan','doan','dieu','tri','phu','hop','trieu','chung','lam','sang','cau','case','tru','ngoai','theo','gio','ngay','thang','nam','roi','loan','hoi','chung']);
  const clean = String(text || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s]/g, ' ');
  const parts = clean.split(/\s+/).filter(w => w.length >= 3 && !stop.has(w));
  return new Set(parts);
}

function buildCourseVariantIndex() {
  const list = Array.isArray(QUESTIONS_BANK) ? QUESTIONS_BANK : [];
  if (courseVariantIndexCache.courseId === activeCourseId && courseVariantIndexCache.count === list.length) {
    return courseVariantIndexCache.map;
  }
  const byTopic = {};
  const tokenMap = {};
  list.forEach(q => {
    const t = String(q.topic || 'other').toLowerCase().replace(/^rl\s+/, 'rối loạn ');
    if (!byTopic[t]) byTopic[t] = [];
    byTopic[t].push(q);
    tokenMap[q.id] = normalizeViTokens(q.q + ' ' + (q.ans || ''));
  });

  const variantMap = {};
  Object.values(byTopic).forEach(group => {
    if (group.length < 2 || group.length > 260) return;
    for (let i = 0; i < group.length; i++) {
      const qa = group[i];
      const ta = tokenMap[qa.id];
      if (!ta || ta.size < 3) continue;
      for (let j = i + 1; j < group.length; j++) {
        const qb = group[j];
        if (qa.stem_id && qb.stem_id && qa.stem_id === qb.stem_id) continue;
        const tb = tokenMap[qb.id];
        if (!tb || tb.size < 3) continue;
        let inter = 0;
        ta.forEach(w => { if (tb.has(w)) inter++; });
        if (inter < 3) continue;
        const union = ta.size + tb.size - inter;
        const score = inter / union;
        if (score >= 0.36) {
          if (!variantMap[qa.id]) variantMap[qa.id] = [];
          if (!variantMap[qb.id]) variantMap[qb.id] = [];
          variantMap[qa.id].push({ id: qb.id, score: Math.round(score * 100) });
          variantMap[qb.id].push({ id: qa.id, score: Math.round(score * 100) });
        }
      }
    }
  });
  Object.keys(variantMap).forEach(k => {
    variantMap[k].sort((a, b) => b.score - a.score);
    variantMap[k] = variantMap[k].slice(0, 5);
  });
  courseVariantIndexCache = { courseId: activeCourseId, count: list.length, map: variantMap };
  return variantMap;
}

function getVariantMatchesForQuestion(qId) {
  const map = buildCourseVariantIndex();
  return map[qId] || [];
}

function openVariantCompareModal(qId) {
  const q = QUESTIONS_BANK.find(x => x.id === qId);
  if (!q) return;
  const matches = getVariantMatchesForQuestion(qId);
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = '🔁 Đối chiếu Câu hỏi Biến thể liên quan — Câu #' + q.num + ' (' + matches.length + ' câu)';
  const renderMiniCard = (item, badge) =>
    '<div class="p-3.5 rounded-xl border border-slate-200 bg-white space-y-2 text-xs">' +
      '<div class="flex items-center justify-between gap-2 flex-wrap">' +
        '<span class="px-2 py-0.5 rounded bg-slate-900 text-white font-mono font-bold">#' + item.num + '</span>' +
        '<span class="font-semibold text-teal-800">' + escapeHtml(item.part) + ' • ' + escapeHtml(item.topic) + '</span>' +
        badge +
      '</div>' +
      '<div class="font-bold text-slate-900 leading-relaxed">' + escapeHtml(item.q) + '</div>' +
      '<div class="space-y-1">' +
        (item.options || []).map((o, i) =>
          '<div class="px-2.5 py-1 rounded-lg border ' + (i === item.correct_idx ? 'bg-emerald-50 border-emerald-400 text-emerald-950 font-bold' : 'bg-slate-50 border-slate-200 text-slate-600') + '">' + escapeHtml(o) + '</div>'
        ).join('') +
      '</div>' +
      (item.id !== q.id ? '<div class="pt-1 flex justify-end"><button type="button" onclick="closeCustomDataModal(); jumpFromQuestionNavigator(\'study\', \'' + escapeHtml(item.id) + '\')" class="text-teal-700 font-bold hover:underline">Mở câu #' + item.num + ' →</button></div>' : '') +
    '</div>';

  const variantCards = matches.map(m => {
    const vq = QUESTIONS_BANK.find(x => x.id === m.id);
    if (!vq) return '';
    return renderMiniCard(vq, '<span class="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 border border-indigo-200 text-[10.5px] font-bold">Trùng ~' + m.score + '%</span>');
  }).join('');

  bodyEl.innerHTML = '<div class="space-y-3">' +
    '<div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">📌 Câu đang xem</div>' +
    renderMiniCard(q, '<span class="px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-[10.5px] font-bold">Câu gốc</span>') +
    '<div class="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 pt-1">🔁 Các câu biến thể / cùng kiến thức ở phần khác</div>' +
    (variantCards || '<div class="p-4 text-center text-xs text-slate-500">Chưa tìm thấy biến thể liên quan.</div>') +
  '</div>';

  footerEl.innerHTML = '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Đóng</button>';
  modal.classList.remove('hidden');
}

// -------------------------------------------------------------------------
// #4. MULTI-SELECT & SAVED FILTER PRESETS
// -------------------------------------------------------------------------
function getSavedFilterPresets() {
  try {
    const raw = localStorage.getItem(SAVED_FILTER_PRESETS_KEY);
    const all = raw ? JSON.parse(raw) : {};
    return Array.isArray(all[activeCourseId]) ? all[activeCourseId] : [];
  } catch (e) {
    return [];
  }
}

function saveFilterPresetsForCourse(list) {
  try {
    const raw = localStorage.getItem(SAVED_FILTER_PRESETS_KEY);
    const all = raw ? JSON.parse(raw) : {};
    all[activeCourseId] = list;
    localStorage.setItem(SAVED_FILTER_PRESETS_KEY, JSON.stringify(all));
  } catch (e) {}
}

function openMultiFilterModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  const parts = Array.from(new Set(QUESTIONS_BANK.map(q => q.part))).filter(Boolean);
  const topics = Array.from(new Set(QUESTIONS_BANK.map(q => q.topic))).filter(Boolean);
  const presets = getSavedFilterPresets();

  titleEl.textContent = '🎛️ Lọc Đa Điều kiện (Ghép nhiều Phần / Chủ đề) & Lưu Bộ lọc Nhanh';
  const presetsHtml = presets.length > 0
    ? '<div class="flex flex-wrap gap-1.5">' + presets.map((pr, idx) =>
        '<div class="inline-flex items-center rounded-xl border border-teal-200 bg-teal-50/70 overflow-hidden text-xs">' +
          '<button type="button" onclick="applySavedFilterPreset(' + idx + ')" class="px-2.5 py-1 font-bold text-teal-900 hover:bg-teal-100">⚡ ' + escapeHtml(pr.name) + '</button>' +
          '<button type="button" onclick="deleteSavedFilterPreset(' + idx + ')" class="px-1.5 py-1 text-rose-600 hover:bg-rose-100 font-bold" title="Xóa bộ lọc này">✕</button>' +
        '</div>'
      ).join('') + '</div>'
    : '<div class="text-xs text-slate-500">Chưa có bộ lọc đã lưu cho môn này.</div>';

  bodyEl.innerHTML = '<div class="space-y-4 text-xs">' +
    '<div class="space-y-1.5">' +
      '<div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">⚡ Bộ lọc đã lưu của môn này</div>' +
      presetsHtml +
    '</div>' +
    '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' +
      '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">' +
        '<div class="font-extrabold text-slate-800">📑 Chọn nhiều Phần tài liệu (để trống = tất cả)</div>' +
        '<div class="space-y-1.5 max-h-56 overflow-y-auto pr-1">' +
          parts.map(p => {
            const cnt = QUESTIONS_BANK.filter(q => q.part === p).length;
            const chk = studyMultiFilterState.parts.includes(p) ? 'checked' : '';
            return '<label class="flex items-center justify-between gap-2 p-1.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:border-teal-300">' +
              '<span class="flex items-center gap-2"><input type="checkbox" class="multi-filter-part-chk rounded text-teal-700" value="' + escapeHtml(p) + '" ' + chk + ' /><span class="font-semibold text-slate-800">' + escapeHtml(p) + '</span></span>' +
              '<span class="font-mono text-[11px] text-slate-500">' + cnt + ' câu</span>' +
            '</label>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">' +
        '<div class="font-extrabold text-slate-800">🏷️ Chọn nhiều Chủ đề (để trống = tất cả)</div>' +
        '<div class="space-y-1.5 max-h-56 overflow-y-auto pr-1">' +
          topics.map(t => {
            const cnt = QUESTIONS_BANK.filter(q => q.topic === t).length;
            const chk = studyMultiFilterState.topics.includes(t) ? 'checked' : '';
            return '<label class="flex items-center justify-between gap-2 p-1.5 rounded-lg bg-white border border-slate-200 cursor-pointer hover:border-teal-300">' +
              '<span class="flex items-center gap-2"><input type="checkbox" class="multi-filter-topic-chk rounded text-teal-700" value="' + escapeHtml(t) + '" ' + chk + ' /><span class="font-semibold text-slate-800">' + escapeHtml(t) + '</span></span>' +
              '<span class="font-mono text-[11px] text-slate-500">' + cnt + ' câu</span>' +
            '</label>';
          }).join('') +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="p-3 rounded-xl border border-teal-200 bg-teal-50/50 flex flex-wrap items-center gap-2">' +
      '<input id="multiFilterPresetNameInput" type="text" placeholder="Đặt tên để lưu thành nút 1 chạm (VD: Ôn gấp Đợt 2+3 K120)..." class="app-input flex-1 min-w-[200px] px-3 py-1.5 text-xs" />' +
      '<button type="button" onclick="saveCurrentMultiFilterPreset()" class="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs">💾 Lưu Preset</button>' +
    '</div>' +
  '</div>';

  footerEl.innerHTML =
    '<button type="button" onclick="clearMultiFilterState()" class="px-3 py-1.5 rounded-xl border border-rose-200 bg-rose-50 text-rose-700 text-xs font-bold">✕ Xóa lọc nâng cao</button>' +
    '<button type="button" onclick="applyMultiFilterFromModal()" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">✅ Áp dụng bộ lọc</button>';
  modal.classList.remove('hidden');
}

function readMultiFilterCheckboxes() {
  const parts = Array.from(document.querySelectorAll('.multi-filter-part-chk:checked')).map(el => el.value);
  const topics = Array.from(document.querySelectorAll('.multi-filter-topic-chk:checked')).map(el => el.value);
  return { parts, topics };
}

function applyMultiFilterFromModal() {
  const { parts, topics } = readMultiFilterCheckboxes();
  studyMultiFilterState = { active: (parts.length > 0 || topics.length > 0), parts, topics };
  closeCustomDataModal();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyMultiFilterState.active
    ? ('🎛️ Đang lọc nâng cao (' + parts.length + ' Phần • ' + topics.length + ' Chủ đề)')
    : 'Đã tắt bộ lọc đa điều kiện.');
}

function clearMultiFilterState() {
  studyMultiFilterState = { active: false, parts: [], topics: [] };
  closeCustomDataModal();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast('Đã xóa bộ lọc đa điều kiện.');
}

function saveCurrentMultiFilterPreset() {
  const nameInp = document.getElementById('multiFilterPresetNameInput');
  const name = (nameInp ? nameInp.value : '').trim();
  const { parts, topics } = readMultiFilterCheckboxes();
  if (!name) {
    showToast('⚠️ Vui lòng đặt tên cho bộ lọc trước khi lưu!');
    return;
  }
  if (parts.length === 0 && topics.length === 0) {
    showToast('⚠️ Hãy chọn ít nhất 1 Phần hoặc 1 Chủ đề!');
    return;
  }
  const list = getSavedFilterPresets();
  list.unshift({ name, parts, topics });
  saveFilterPresetsForCourse(list.slice(0, 12));
  showToast('💾 Đã lưu bộ lọc nhanh: ' + name);
  openMultiFilterModal();
}

function applySavedFilterPreset(idx) {
  const list = getSavedFilterPresets();
  const pr = list[idx];
  if (!pr) return;
  studyMultiFilterState = { active: true, parts: pr.parts || [], topics: pr.topics || [] };
  closeCustomDataModal();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast('⚡ Đã áp dụng bộ lọc: ' + pr.name);
}

function deleteSavedFilterPreset(idx) {
  const list = getSavedFilterPresets();
  list.splice(idx, 1);
  saveFilterPresetsForCourse(list);
  openMultiFilterModal();
}

// -------------------------------------------------------------------------
// #15. COHORT / SOURCE QUICK FILTER CHIPS (K117, K118, K120, K121, K123, K124, EC, 37HMU, ISSR, ALC)
// -------------------------------------------------------------------------
const COHORT_TAG_PATTERNS = [
  { key: 'K124', label: 'K124', re: /\bK124\b/i },
  { key: 'K123', label: 'K123', re: /\bK123\b/i },
  { key: 'K121', label: 'K121', re: /\bK121\b/i },
  { key: 'K120', label: 'K120', re: /\bK120\b/i },
  { key: 'K119', label: 'K119', re: /\bK119\b/i },
  { key: 'K118', label: 'K118', re: /\bK118\b/i },
  { key: 'K117', label: 'K117', re: /\bK117\b/i },
  { key: '37HMU', label: '37HMU', re: /37HMU/i },
  { key: 'EC', label: 'EC', re: /\bEC\b|English Club|2627|2526/i },
  { key: 'ISSR', label: 'ISSR', re: /\bISSR\b/i },
  { key: 'ALC', label: 'ALC', re: /\bALC\b/i },
  { key: 'PHAN_HIEU', label: 'Phân hiệu', re: /Phân hiệu|ĐMPH/i }
];

function questionMatchesCohortTag(q, tagKey) {
  if (!tagKey || tagKey === 'all') return true;
  const def = COHORT_TAG_PATTERNS.find(x => x.key === tagKey);
  if (!def) return true;
  const partName = (activeCourseObj && activeCourseObj.partNames && activeCourseObj.partNames[q.part]) || '';
  const hay = (q.q || '') + ' ' + (q.ref || '') + ' ' + (q.part || '') + ' ' + partName;
  return def.re.test(hay);
}

function setStudyCohortFilter(tagKey) {
  studyCohortFilter = (studyCohortFilter === tagKey) ? 'all' : tagKey;
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
}

function renderStudyCohortChipsHtml() {
  if (!Array.isArray(QUESTIONS_BANK) || QUESTIONS_BANK.length === 0) return '';
  const found = [];
  COHORT_TAG_PATTERNS.forEach(def => {
    const cnt = QUESTIONS_BANK.filter(q => questionMatchesCohortTag(q, def.key)).length;
    if (cnt > 0 && cnt < QUESTIONS_BANK.length) {
      found.push({ key: def.key, label: def.label, cnt });
    }
  });
  if (found.length === 0 && !studyMultiFilterState.active) return '';
  let html = '';
  if (studyMultiFilterState.active) {
    html += '<button type="button" onclick="clearMultiFilterState()" class="px-2.5 py-1 rounded-full border border-indigo-600 bg-indigo-600 text-white text-[11px] font-bold whitespace-nowrap shrink-0">🎛️ Lọc nâng cao ✕</button>';
  }
  found.forEach(f => {
    const act = studyCohortFilter === f.key;
    html += '<button type="button" onclick="setStudyCohortFilter(\'' + f.key + '\')" class="px-2.5 py-1 rounded-full border text-[11px] font-bold whitespace-nowrap shrink-0 transition ' + (act ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-teal-400') + '">🏷️ ' + f.label + ' (' + f.cnt + ')</button>';
  });
  return html;
}

// -------------------------------------------------------------------------
// #16. FREE-RECALL TYPED ANSWER CHECK
// -------------------------------------------------------------------------
function toggleFreeRecallMode() {
  studyAdvPrefs.freeRecallMode = !studyAdvPrefs.freeRecallMode;
  studyFreeRecallChecked = {};
  saveStudyAdvPrefs();
  syncStudyAdvButtonsUI();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyAdvPrefs.freeRecallMode
    ? '⌨️ Đã BẬT Tự gõ đáp án (Free-Recall): Gõ câu trả lời của bạn trước khi xem A/B/C/D!'
    : '📚 Đã TẮT chế độ Tự gõ đáp án');
}

function checkFreeRecallAnswer(qId) {
  const inp = document.getElementById('freeRecallInput-' + qId);
  const q = QUESTIONS_BANK.find(x => x.id === qId);
  if (!inp || !q) return;
  const typed = String(inp.value || '').trim();
  const targetAns = String(q.ans || (q.options && q.options[q.correct_idx]) || '').replace(/^[A-E]\.\s*/i, '');
  const tTyped = normalizeViTokens(typed);
  const tAns = normalizeViTokens(targetAns);
  let score = 0;
  if (typed.length > 0 && tAns.size > 0) {
    let hit = 0;
    tAns.forEach(w => {
      if (tTyped.has(w)) hit++;
      else {
        for (const tw of tTyped) {
          if (tw.length >= 3 && (w.includes(tw) || tw.includes(w))) { hit += 0.7; break; }
        }
      }
    });
    score = Math.min(100, Math.round((hit / tAns.size) * 100));
  } else if (typed.length > 0 && targetAns.toLowerCase().includes(typed.toLowerCase())) {
    score = 85;
  }
  studyFreeRecallChecked[qId] = { typed, score, revealed: true };
  if (typeof rerenderSingleStudyCard === 'function') rerenderSingleStudyCard(qId);
}

function revealFreeRecallOptionsOnly(qId) {
  studyFreeRecallChecked[qId] = { typed: '', score: -1, revealed: true };
  if (typeof rerenderSingleStudyCard === 'function') rerenderSingleStudyCard(qId);
}

function renderFreeRecallBlockHtml(q, hasAnswered) {
  if (!studyAdvPrefs.freeRecallMode || hasAnswered) return '';
  const state = studyFreeRecallChecked[q.id];
  if (state && state.revealed) {
    if (state.score < 0) return '';
    const colorCls = state.score >= 60
      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
      : (state.score >= 30 ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-rose-50 border-rose-300 text-rose-900');
    const verdict = state.score >= 60 ? '🎯 Khớp rất tốt với từ khóa đáp án!' : (state.score >= 30 ? '🟡 Gần đúng — hãy chọn phương án chính xác bên dưới!' : '🔴 Chưa khớp từ khóa — xem kỹ A/B/C/D bên dưới.');
    return '<div class="p-2.5 rounded-xl border text-xs flex flex-wrap items-center justify-between gap-2 ' + colorCls + '">' +
      '<span>⌨️ Bạn đã gõ: <strong>“' + escapeHtml(state.typed) + '”</strong> • ' + verdict + '</span>' +
      '<span class="font-mono font-extrabold">Khớp ~' + state.score + '%</span>' +
    '</div>';
  }
  return '<div class="p-3.5 rounded-xl border-2 border-dashed border-indigo-300 bg-indigo-50/50 space-y-2.5">' +
    '<div class="text-xs font-extrabold text-indigo-950">⌨️ Chế độ Tự gõ Đáp án (Free-Recall OSCE) — Hãy tự suy luận trước khi xem A/B/C/D:</div>' +
    '<div class="flex flex-wrap items-center gap-2">' +
      '<input id="freeRecallInput-' + escapeHtml(q.id) + '" type="text" onkeydown="if(event.key===\'Enter\'){event.preventDefault(); checkFreeRecallAnswer(\'' + escapeHtml(q.id) + '\');}" placeholder="Nhập nhanh chẩn đoán, tên thuốc hoặc từ khóa đáp án..." class="app-input flex-1 min-w-[200px] px-3 py-2 text-xs sm:text-sm" />' +
      '<button type="button" onclick="checkFreeRecallAnswer(\'' + escapeHtml(q.id) + '\')" class="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition">✓ Kiểm tra &amp; Mở A/B/C/D</button>' +
      '<button type="button" onclick="revealFreeRecallOptionsOnly(\'' + escapeHtml(q.id) + '\')" class="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-600 text-xs font-semibold transition">Bỏ qua</button>' +
    '</div>' +
  '</div>';
}

// -------------------------------------------------------------------------
// #17. PROGRESSIVE CASE REVEAL ("MỞ KHÓA CASE TỪNG BƯỚC")
// -------------------------------------------------------------------------
function toggleProgressiveCaseMode() {
  studyAdvPrefs.progressiveCaseMode = !studyAdvPrefs.progressiveCaseMode;
  studyProgressiveUnlocked = {};
  saveStudyAdvPrefs();
  syncStudyAdvButtonsUI();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyAdvPrefs.progressiveCaseMode
    ? '🔒 Đã BẬT Mở khóa Case từng bước: Trả lời ý trước để mở ý tiếp theo trong cùng Case!'
    : '🔓 Đã TẮT Mở khóa Case từng bước');
}

function isProgressiveCaseQuestionLocked(q) {
  if (!studyAdvPrefs.progressiveCaseMode) return false;
  if (!q || !q.stem_id || !(q.stem_idx > 1)) return false;
  if (studyProgressiveUnlocked[q.id]) return false;
  const isRecallMasked = !!(typeof studyDisplayPrefs !== 'undefined' && studyDisplayPrefs && studyDisplayPrefs.activeRecallMask);
  const ansMap = isRecallMasked ? activeRecallSessionAnswers : ((userProgress && userProgress.answers) || {});
  if (ansMap.hasOwnProperty(q.id)) return false;
  const prevQ = QUESTIONS_BANK.find(x => x.stem_id === q.stem_id && x.stem_idx === q.stem_idx - 1);
  if (!prevQ) return false;
  return !ansMap.hasOwnProperty(prevQ.id);
}

function unlockProgressiveCaseQuestion(qId) {
  studyProgressiveUnlocked[qId] = true;
  if (typeof rerenderSingleStudyCard === 'function') rerenderSingleStudyCard(qId);
}

// -------------------------------------------------------------------------
// #18. TRUE / FALSE 4-STATEMENT DRILL GENERATOR ("LUYỆN ĐÚNG / SAI")
// -------------------------------------------------------------------------
let tfDrillState = { items: [], idx: 0, score: 0, answered: {} };

function openTrueFalseDrillModal() {
  const pool = (Array.isArray(studyFilteredListCache) && studyFilteredListCache.length > 0) ? studyFilteredListCache : QUESTIONS_BANK;
  const eligible = pool.filter(q => Array.isArray(q.options) && q.options.length >= 4 && !/cả\s*[a-d]|tất cả/i.test((q.options || []).join(' ')));
  if (eligible.length === 0) {
    showToast('⚠️ Không đủ câu hỏi phù hợp để tạo bộ luyện Đúng/Sai!');
    return;
  }
  const pickedQs = shuffleArray(eligible).slice(0, 8);
  const statements = [];
  pickedQs.forEach(q => {
    const rightIdx = q.correct_idx;
    const wrongIdxs = q.options.map((_, i) => i).filter(i => i !== rightIdx);
    const chosenWrong = wrongIdxs[Math.floor(Math.random() * wrongIdxs.length)];
    // Push 1 True statement + 1 False statement per question = 16 balanced T/F items!
    statements.push({
      qNum: q.num, topic: q.topic, stem: q.q,
      statement: String(q.options[rightIdx] || '').replace(/^[A-E]\.\s*/i, ''),
      isTrue: true,
      correctText: q.ans || q.options[rightIdx],
      exp: extractBriefExplanation(q.exp)
    });
    statements.push({
      qNum: q.num, topic: q.topic, stem: q.q,
      statement: String(q.options[chosenWrong] || '').replace(/^[A-E]\.\s*/i, ''),
      isTrue: false,
      correctText: q.ans || q.options[rightIdx],
      exp: extractBriefExplanation(q.exp)
    });
  });
  tfDrillState = { items: shuffleArray(statements), idx: 0, score: 0, answered: {} };
  renderTrueFalseDrillModal();
}

function answerTrueFalseDrill(userBool) {
  const cur = tfDrillState.items[tfDrillState.idx];
  if (!cur || tfDrillState.answered.hasOwnProperty(tfDrillState.idx)) return;
  const ok = userBool === cur.isTrue;
  if (ok) tfDrillState.score++;
  tfDrillState.answered[tfDrillState.idx] = { choice: userBool, ok };
  renderTrueFalseDrillModal();
}

function stepTrueFalseDrill(delta) {
  const next = tfDrillState.idx + delta;
  if (next >= 0 && next < tfDrillState.items.length) {
    tfDrillState.idx = next;
    renderTrueFalseDrillModal();
  }
}

function renderTrueFalseDrillModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  const total = tfDrillState.items.length;
  const doneCnt = Object.keys(tfDrillState.answered).length;
  const cur = tfDrillState.items[tfDrillState.idx];
  const ans = tfDrillState.answered[tfDrillState.idx];

  titleEl.textContent = '⚖️ Luyện Phản xạ Đúng / Sai (' + doneCnt + '/' + total + ' • Đúng: ' + tfDrillState.score + ')';
  bodyEl.innerHTML = '<div class="space-y-4">' +
    '<div class="flex items-center justify-between text-xs text-slate-500">' +
      '<span class="font-bold text-teal-800">Phát biểu ' + (tfDrillState.idx + 1) + ' / ' + total + ' (Trích từ Câu #' + cur.qNum + ' • ' + escapeHtml(cur.topic) + ')</span>' +
      '<span class="font-mono font-bold">Điểm: ' + tfDrillState.score + '/' + doneCnt + '</span>' +
    '</div>' +
    '<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">' +
      '<div class="text-xs font-semibold text-slate-500">Ngữ cảnh câu hỏi gốc:</div>' +
      '<div class="text-sm font-bold text-slate-900 leading-relaxed">' + escapeHtml(cur.stem) + '</div>' +
      '<div class="p-3.5 rounded-xl bg-white border-2 border-teal-200 text-sm sm:text-base font-extrabold text-teal-950">👉 Nhận định: “' + escapeHtml(cur.statement) + '”</div>' +
    '</div>' +
    '<div class="grid grid-cols-2 gap-3">' +
      '<button type="button" onclick="answerTrueFalseDrill(true)" ' + (ans ? 'disabled ' : '') + 'class="py-3 rounded-xl font-extrabold text-sm border-2 transition ' + (ans ? (cur.isTrue ? 'bg-emerald-600 text-white border-emerald-600' : (ans.choice === true ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-100 text-slate-400 border-slate-200')) : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-300') + '">✅ ĐÚNG</button>' +
      '<button type="button" onclick="answerTrueFalseDrill(false)" ' + (ans ? 'disabled ' : '') + 'class="py-3 rounded-xl font-extrabold text-sm border-2 transition ' + (ans ? (!cur.isTrue ? 'bg-emerald-600 text-white border-emerald-600' : (ans.choice === false ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-100 text-slate-400 border-slate-200')) : 'bg-rose-50 hover:bg-rose-100 text-rose-900 border-rose-300') + '">❌ SAI</button>' +
    '</div>' +
    (ans ? '<div class="p-3.5 rounded-xl border text-xs space-y-1.5 ' + (ans.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950') + '">' +
      '<div class="font-extrabold">' + (ans.ok ? '🎉 Chính xác!' : '❌ Chưa chính xác!') + ' Nhận định trên là <u>' + (cur.isTrue ? 'ĐÚNG' : 'SAI') + '</u>.</div>' +
      '<div><strong>Đáp án chuẩn của câu gốc:</strong> ' + escapeHtml(cur.correctText) + '</div>' +
      (cur.exp ? '<div class="text-slate-700">' + escapeHtml(cur.exp) + '</div>' : '') +
    '</div>' : '') +
  '</div>';

  footerEl.innerHTML =
    '<button type="button" onclick="stepTrueFalseDrill(-1)" ' + (tfDrillState.idx === 0 ? 'disabled ' : '') + 'class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold disabled:opacity-40">← Trước</button>' +
    '<button type="button" onclick="openTrueFalseDrillModal()" class="px-3 py-1.5 rounded-xl border border-teal-200 bg-teal-50 text-teal-900 text-xs font-bold">🔄 Tạo bộ mới</button>' +
    (tfDrillState.idx < total - 1
      ? '<button type="button" onclick="stepTrueFalseDrill(1)" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Phát biểu tiếp →</button>'
      : '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">Hoàn thành</button>');
  modal.classList.remove('hidden');
}

// -------------------------------------------------------------------------
// #19. MEDICAL ABBREVIATION DICTIONARY & INLINE TOOLTIPS (75+ HMU TERMS)
// -------------------------------------------------------------------------
const MEDICAL_ABBR_DICT = {
  'TBMMN': 'Tai biến mạch máu não (Stroke / CVA)',
  'SSRI': 'Selective Serotonin Reuptake Inhibitor — Thuốc ức chế tái hấp thu chọn lọc Serotonin (Fluoxetine, Sertraline...)',
  'SSRIs': 'Selective Serotonin Reuptake Inhibitors — Nhóm thuốc ức chế tái hấp thu chọn lọc Serotonin',
  'SNRI': 'Serotonin-Norepinephrine Reuptake Inhibitor — Ức chế tái hấp thu Serotonin & Noradrenalin (Venlafaxine, Duloxetine)',
  'TCA': 'Tricyclic Antidepressants — Thuốc chống trầm cảm 3 vòng (Amitriptyline, Clomipramine) / Chu trình Acid Citric (Krebs)',
  'MAOI': 'Monoamine Oxidase Inhibitor — Thuốc ức chế enzym MAO (nguy cơ Hội chứng Serotonin khi phối hợp SSRI)',
  'TTPL': 'Tâm thần phân liệt (Schizophrenia — F20 theo ICD-10)',
  'RLCXLC': 'Rối loạn cảm xúc lưỡng cực (Bipolar Affective Disorder — F31)',
  'PTSD': 'Post-Traumatic Stress Disorder — Rối loạn stress sau sang chấn (F43.1)',
  'OCD': 'Obsessive-Compulsive Disorder — Rối loạn ám ảnh cưỡng chế (F42)',
  'GAD': 'Generalized Anxiety Disorder — Rối loạn lo âu lan tỏa (F41.1)',
  'ADHD': 'Attention-Deficit/Hyperactivity Disorder — Rối loạn tăng động giảm chú ý (F90)',
  'ASD': 'Autism Spectrum Disorder — Rối loạn phổ tự kỷ (DSM-5)',
  'ODD': 'Oppositional Defiant Disorder — Rối loạn bướng bỉnh chống đối',
  'CD': 'Conduct Disorder — Rối loạn cư xử (F91)',
  'PPD': 'Postpartum Depression — Trầm cảm sau sinh',
  'NSSI': 'Non-Suicidal Self-Injury — Tự làm hại bản thân không có ý định tự sát',
  'CBT': 'Cognitive Behavioral Therapy — Liệu pháp nhận thức hành vi',
  'ECT': 'Electroconvulsive Therapy — Sốc điện trị liệu',
  'ICD-10': 'International Classification of Diseases 10th Revision — Phân loại Bệnh Quốc tế lần thứ 10 (WHO)',
  'DSM-5': 'Diagnostic and Statistical Manual of Mental Disorders, 5th Edition (Hiệp hội Tâm thần Hoa Kỳ)',
  'BMI': 'Body Mass Index — Chỉ số khối cơ thể = Cân nặng (kg) / Chiều cao² (m²)',
  'WHR': 'Waist-to-Hip Ratio — Tỷ số vòng eo / vòng mông (Nam ≥ 0,90; Nữ ≥ 0,85: béo bụng)',
  'COPD': 'Chronic Obstructive Pulmonary Disease — Bệnh phổi tắc nghẽn mạn tính',
  'ARDS': 'Acute Respiratory Distress Syndrome — Hội chứng suy hô hấp cấp tiến triển',
  'GCS': 'Glasgow Coma Scale — Thang điểm hôn mê Glasgow (E4 + V5 + M6 = 3–15 điểm)',
  'CURB-65': 'Thang điểm đánh giá mức độ nặng Viêm phổi mắc phải cộng đồng (Confusion, Urea, RR, BP, Age ≥ 65)',
  'NIHSS': 'National Institutes of Health Stroke Scale — Thang điểm đánh giá mức độ nặng đột quỵ (0–42đ)',
  'ABG': 'Arterial Blood Gas — Khí máu động mạch (pH, PaCO₂, PaO₂, HCO₃⁻)',
  'DNT': 'Dịch não tủy (Cerebrospinal Fluid — CSF)',
  'CSF': 'Cerebrospinal Fluid — Dịch não tủy',
  'eGFR': 'Estimated Glomerular Filtration Rate — Mức lọc cầu thận ước tính (mL/phút/1,73m²)',
  'CrCl': 'Creatinine Clearance — Độ thanh thải Creatinin (Cockcroft-Gault)',
  'HBV': 'Hepatitis B Virus — Virus viêm gan B',
  'HCV': 'Hepatitis C Virus — Virus viêm gan C',
  'HIV': 'Human Immunodeficiency Virus — Virus gây suy giảm miễn dịch ở người',
  'AIDS': 'Acquired Immunodeficiency Syndrome — Hội chứng suy giảm miễn dịch mắc phải',
  'PPI': 'Proton Pump Inhibitor — Thuốc ức chế bơm proton (Omeprazole, Esomeprazole...; ngừng 2 tuần trước test HP)',
  'HP': 'Helicobacter pylori — Vi khuẩn gây viêm loét dạ dày - tá tràng',
  'NSAID': 'Non-Steroidal Anti-Inflammatory Drug — Thuốc kháng viêm không steroid',
  'NSAIDs': 'Non-Steroidal Anti-Inflammatory Drugs — Nhóm thuốc kháng viêm không steroid',
  'ACEi': 'Angiotensin-Converting Enzyme Inhibitor — Thuốc ức chế men chuyển',
  'ARB': 'Angiotensin II Receptor Blocker — Thuốc chẹn thụ thể Angiotensin II',
  'CTM': 'Công thức máu (Complete Blood Count — CBC)',
  'CBC': 'Complete Blood Count — Tổng phân tích tế bào máu ngoại vi',
  'INR': 'International Normalized Ratio — Chỉ số chuẩn hóa quốc tế đánh giá đông máu ngoại sinh',
  'aPTT': 'Activated Partial Thromboplastin Time — Thời gian Thromboplastin từng phần hoạt hóa (đường nội sinh)',
  'AST': 'Aspartate Aminotransferase (SGOT) — Enzym gan/cơ tim',
  'ALT': 'Alanine Aminotransferase (SGPT) — Enzym đặc hiệu tổn thương tế bào gan',
  'ALP': 'Alkaline Phosphatase — Phosphatase kiềm (tăng trong tắc mật, bệnh xương)',
  'GGT': 'Gamma-Glutamyl Transferase — Tăng trong tắc mật & tổn thương gan do rượu',
  'CRP': 'C-Reactive Protein — Protein phản ứng C (chỉ điểm viêm cấp)',
  'PCT': 'Procalcitonin — Chỉ điểm nhiễm khuẩn nặng / nhiễm khuẩn huyết',
  'ESR': 'Erythrocyte Sedimentation Rate — Tốc độ máu lắng (VS)',
  'HbA1c': 'Hemoglobin A1c — Đánh giá đường huyết trung bình 2–3 tháng (≥ 6,5% chẩn đoán ĐTĐ)',
  'OGTT': 'Oral Glucose Tolerance Test — Nghiệm pháp dung nạp Glucose đường uống',
  'VLCFA': 'Very Long-Chain Fatty Acids — Acid béo chuỗi rất dài (oxy hóa β tại Peroxisome; ứ đọng trong HC Zellweger)',
  'ATP': 'Adenosine Triphosphate — Đồng tiền năng lượng của tế bào',
  'NADH': 'Nicotinamide Adenine Dinucleotide (dạng khử) — Tạo ~2,5 ATP qua chuỗi hô hấp tế bào',
  'FADH2': 'Flavin Adenine Dinucleotide (dạng khử) — Tạo ~1,5 ATP qua chuỗi hô hấp tế bào',
  'DNA': 'Deoxyribonucleic Acid — Vật chất di truyền mang gen',
  'RNA': 'Ribonucleic Acid — Acid ribonucleic (mRNA, tRNA, rRNA)',
  'PCR': 'Polymerase Chain Reaction — Phản ứng chuỗi polymerase khuếch đại đoạn DNA',
  'ELISA': 'Enzyme-Linked Immunosorbent Assay — Miễn dịch gắn enzym',
  'TNM': 'Tumor – Node – Metastasis — Hệ thống phân giai đoạn ung thư',
  'FIGO': 'International Federation of Gynecology and Obstetrics — Phân giai đoạn ung thư phụ khoa',
  'FDA': 'Food and Drug Administration — Cục Quản lý Thực phẩm và Dược phẩm Hoa Kỳ',
  'WHO': 'World Health Organization — Tổ chức Y tế Thế giới',
  'IQR': 'Interquartile Range — Khoảng tứ phân vị (Q3 − Q1, dùng cho biến phân bố không chuẩn)',
  'ANOVA': 'Analysis of Variance — Phân tích phương sai so sánh trung bình ≥ 3 nhóm',
  'SD': 'Standard Deviation — Độ lệch chuẩn',
  'SE': 'Standard Error — Sai số chuẩn của trung bình (semean trong Stata)',
  'CI': 'Confidence Interval — Khoảng tin cậy (thường 95% CI)',
  'OR': 'Odds Ratio — Tỷ suất chênh (thường dùng trong nghiên cứu Bệnh–Chứng)',
  'RR': 'Relative Risk — Nguy cơ tương đối (nghiên cứu Thuần tập / Can thiệp)',
  'RHZE': 'Phác đồ tấn công Lao: Rifampicin (R), Isoniazid (H), Pyrazinamide (Z), Ethambutol (E)'
};

const MEDICAL_ABBR_REGEX = new RegExp(
  '\\b(' + Object.keys(MEDICAL_ABBR_DICT).sort((a, b) => b.length - a.length).map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b',
  'g'
);

function toggleMedicalAbbrTooltips() {
  studyAdvPrefs.abbrTooltipsEnabled = !studyAdvPrefs.abbrTooltipsEnabled;
  saveStudyAdvPrefs();
  syncStudyAdvButtonsUI();
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyAdvPrefs.abbrTooltipsEnabled
    ? '📖 Đã BẬT giải thích viết tắt y khoa tự động (rê chuột hoặc nhấn vào chữ gạch chân chấm)'
    : '📖 Đã TẮT giải thích viết tắt tự động');
}

function injectMedicalAbbrTooltipsIntoHtml(htmlStr) {
  if (!studyAdvPrefs.abbrTooltipsEnabled || !htmlStr) return htmlStr;
  // Only replace inside text nodes (outside HTML tags)
  return String(htmlStr).replace(/(<[^>]+>)|([^<]+)/g, function (m, tag, txt) {
    if (tag) return tag;
    return txt.replace(MEDICAL_ABBR_REGEX, function (abbr) {
      const def = MEDICAL_ABBR_DICT[abbr];
      if (!def) return abbr;
      return '<abbr class="med-abbr-tip" title="' + escapeHtml(abbr + ': ' + def) + '" onclick="event.stopPropagation(); showToast(\'📖 ' + escapeHtml(abbr + ': ' + def).replace(/'/g, '\\\'') + '\')">' + abbr + '</abbr>';
    });
  });
}

function openMedicalAbbrDictionaryModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = '📖 Từ điển Viết tắt & Thuật ngữ Y khoa ĐHYHN (' + Object.keys(MEDICAL_ABBR_DICT).length + ' mục)';
  bodyEl.innerHTML = '<div class="space-y-3">' +
    '<input id="medAbbrSearchInput" type="search" oninput="filterMedAbbrDictionaryList()" placeholder="Tìm nhanh: SSRI, TBMMN, VLCFA, RHZE, IQR, ANOVA, CURB-65..." class="app-input w-full px-3 py-2 text-xs sm:text-sm" />' +
    '<div id="medAbbrDictList" class="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[55vh] overflow-y-auto pr-1"></div>' +
  '</div>';
  footerEl.innerHTML =
    '<button type="button" onclick="toggleMedicalAbbrTooltips()" class="px-3 py-1.5 rounded-xl border border-teal-200 bg-teal-50 text-teal-900 text-xs font-bold">' + (studyAdvPrefs.abbrTooltipsEnabled ? '✅ Gạch chân tự động: BẬT' : '⬜ Gạch chân tự động: TẮT') + '</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold">Đóng</button>';
  modal.classList.remove('hidden');
  filterMedAbbrDictionaryList();
}

function filterMedAbbrDictionaryList() {
  const box = document.getElementById('medAbbrDictList');
  const inp = document.getElementById('medAbbrSearchInput');
  if (!box) return;
  const kw = (inp ? inp.value : '').trim().toLowerCase();
  const entries = Object.entries(MEDICAL_ABBR_DICT).filter(([k, v]) => !kw || k.toLowerCase().includes(kw) || v.toLowerCase().includes(kw));
  box.innerHTML = entries.map(([k, v]) =>
    '<div class="p-2.5 rounded-xl border border-slate-200 bg-white space-y-0.5 text-xs">' +
      '<div class="font-mono font-extrabold text-teal-800">' + escapeHtml(k) + '</div>' +
      '<div class="text-slate-600 leading-snug">' + escapeHtml(v) + '</div>' +
    '</div>'
  ).join('') || '<div class="col-span-full p-4 text-center text-xs text-slate-500">Không tìm thấy thuật ngữ phù hợp.</div>';
}

// -------------------------------------------------------------------------
// #20. SURVIVAL / MARATHON STREAK CHALLENGE (3 LIVES ♥♥♥ + TIMER)
// -------------------------------------------------------------------------
let survivalState = {
  active: false, lives: 3, streak: 0, answered: 0, secLimit: 30, secLeft: 30,
  timerId: null, pool: [], idx: 0, lastResult: null
};

function getSurvivalBestStreak(courseId) {
  try {
    const raw = localStorage.getItem(SURVIVAL_BEST_KEY);
    const map = raw ? JSON.parse(raw) : {};
    return Number(map[courseId || activeCourseId] || 0);
  } catch (e) {
    return 0;
  }
}

function saveSurvivalBestStreak(courseId, val) {
  try {
    const raw = localStorage.getItem(SURVIVAL_BEST_KEY);
    const map = raw ? JSON.parse(raw) : {};
    const key = courseId || activeCourseId;
    if (val > Number(map[key] || 0)) {
      map[key] = val;
      localStorage.setItem(SURVIVAL_BEST_KEY, JSON.stringify(map));
    }
  } catch (e) {}
}

function stopSurvivalTimer() {
  if (survivalState.timerId) {
    clearInterval(survivalState.timerId);
    survivalState.timerId = null;
  }
}

function openSurvivalChallengeModal() {
  stopSurvivalTimer();
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  const best = getSurvivalBestStreak(activeCourseId);
  titleEl.textContent = '🔥 Chế độ Sinh tồn / Marathon Streak — ' + ((activeCourseObj && activeCourseObj.shortName) || activeCourseId);
  bodyEl.innerHTML = '<div class="p-4 text-center space-y-4">' +
    '<div class="text-4xl">🔥♥♥♥</div>' +
    '<h4 class="text-base font-extrabold text-slate-900">Thử thách Phản xạ Y khoa — Giữ chuỗi đúng dài nhất!</h4>' +
    '<p class="text-xs text-slate-600 max-w-md mx-auto">Bạn có <strong>3 mạng (♥♥♥)</strong>. Mỗi câu trả lời sai hoặc hết giờ sẽ mất 1 mạng. Trả lời đúng liên tiếp để lập kỷ lục mới cho học phần này!</p>' +
    '<div class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-extrabold">🏆 Kỷ lục hiện tại của môn này: <span class="font-mono text-base">' + best + '</span> câu liên tiếp</div>' +
    '<div class="flex flex-wrap items-center justify-center gap-2 pt-1">' +
      '<button type="button" onclick="startSurvivalChallenge(30)" class="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-xs transition">⚡ Siêu tốc (30 giây/câu)</button>' +
      '<button type="button" onclick="startSurvivalChallenge(45)" class="px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold shadow-xs transition">🎯 Tiêu chuẩn (45 giây/câu)</button>' +
      '<button type="button" onclick="startSurvivalChallenge(0)" class="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition">♾️ Marathon (Không giới hạn giờ)</button>' +
    '</div>' +
  '</div>';
  footerEl.innerHTML = '<button type="button" onclick="stopSurvivalTimer(); closeCustomDataModal()" class="px-4 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700">Đóng</button>';
  modal.classList.remove('hidden');
}

function startSurvivalChallenge(secLimit) {
  stopSurvivalTimer();
  const pool = shuffleArray((Array.isArray(studyFilteredListCache) && studyFilteredListCache.length >= 5) ? studyFilteredListCache : QUESTIONS_BANK);
  if (pool.length === 0) {
    showToast('⚠️ Không có câu hỏi để bắt đầu Sinh tồn!');
    return;
  }
  survivalState = {
    active: true, lives: 3, streak: 0, answered: 0, secLimit: secLimit, secLeft: secLimit,
    timerId: null, pool: pool, idx: 0, lastResult: null
  };
  renderSurvivalQuestionModal();
  startSurvivalQuestionTimer();
}

function startSurvivalQuestionTimer() {
  stopSurvivalTimer();
  if (!survivalState.active || !survivalState.secLimit || survivalState.lastResult) return;
  survivalState.secLeft = survivalState.secLimit;
  survivalState.timerId = setInterval(() => {
    survivalState.secLeft--;
    const tEl = document.getElementById('survivalTimerBadge');
    if (tEl) tEl.textContent = '⏱ ' + survivalState.secLeft + 's';
    if (survivalState.secLeft <= 0) {
      stopSurvivalTimer();
      answerSurvivalQuestion(-1);
    }
  }, 1000);
}

function answerSurvivalQuestion(optIdx) {
  if (!survivalState.active || survivalState.lastResult) return;
  stopSurvivalTimer();
  const q = survivalState.pool[survivalState.idx];
  const ok = optIdx === q.correct_idx;
  survivalState.answered++;
  if (ok) {
    survivalState.streak++;
    saveSurvivalBestStreak(activeCourseId, survivalState.streak);
  } else {
    survivalState.lives--;
  }
  survivalState.lastResult = { ok, chosen: optIdx, timeout: optIdx === -1 };
  if (survivalState.lives <= 0) {
    survivalState.active = false;
  }
  renderSurvivalQuestionModal();
}

function nextSurvivalQuestion() {
  if (survivalState.lives <= 0) {
    openSurvivalChallengeModal();
    return;
  }
  survivalState.idx++;
  if (survivalState.idx >= survivalState.pool.length) {
    survivalState.pool = shuffleArray(QUESTIONS_BANK);
    survivalState.idx = 0;
  }
  survivalState.lastResult = null;
  renderSurvivalQuestionModal();
  startSurvivalQuestionTimer();
}

function renderSurvivalQuestionModal() {
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!bodyEl || !footerEl) return;
  const q = survivalState.pool[survivalState.idx];
  const best = getSurvivalBestStreak(activeCourseId);
  const hearts = '❤️'.repeat(Math.max(0, survivalState.lives)) + '🖤'.repeat(Math.max(0, 3 - survivalState.lives));
  const res = survivalState.lastResult;

  bodyEl.innerHTML = '<div class="space-y-3.5">' +
    '<div class="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-900 text-white text-xs">' +
      '<span class="font-extrabold tracking-wide">' + hearts + '</span>' +
      '<span class="font-mono font-extrabold text-amber-300">🔥 Chuỗi: ' + survivalState.streak + ' (Kỷ lục: ' + best + ')</span>' +
      (survivalState.secLimit > 0 ? '<span id="survivalTimerBadge" class="px-2 py-0.5 rounded bg-rose-500/30 border border-rose-400/50 font-mono font-bold">⏱ ' + survivalState.secLeft + 's</span>' : '<span class="text-teal-300 font-bold">♾️ Marathon</span>') +
    '</div>' +
    (q.stem_vignette ? '<div class="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-800 leading-relaxed"><strong>📋 Tình huống:</strong> ' + escapeHtml(q.stem_vignette) + '</div>' : '') +
    '<div class="text-sm sm:text-base font-extrabold text-slate-900 leading-relaxed">#' + q.num + ' • ' + escapeHtml(q.q) + '</div>' +
    '<div class="space-y-2">' +
      (q.options || []).map((opt, idx) => {
        let cls = 'border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/40 text-slate-800';
        if (res) {
          if (idx === q.correct_idx) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold';
          else if (idx === res.chosen) cls = 'border-rose-500 bg-rose-50 text-rose-900 line-through';
          else cls = 'border-slate-200 bg-slate-50 text-slate-400';
        }
        return '<button type="button" onclick="answerSurvivalQuestion(' + idx + ')" ' + (res ? 'disabled ' : '') + 'class="w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition ' + cls + '">' + escapeHtml(opt) + '</button>';
      }).join('') +
    '</div>' +
    (res ? '<div class="p-3 rounded-xl border text-xs space-y-1 ' + (res.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-950') + '">' +
      '<div class="font-extrabold">' + (res.ok ? '🔥 Đúng! +1 Chuỗi liên tiếp!' : (res.timeout ? '⏰ Hết giờ! Mất 1 mạng.' : '💥 Sai mất rồi! Mất 1 mạng.')) + (survivalState.lives <= 0 ? ' — HẾT MẠNG! Tổng chuỗi đạt được: ' + survivalState.streak + ' câu.' : '') + '</div>' +
      '<div><strong>Đáp án chuẩn:</strong> ' + escapeHtml(q.ans || q.options[q.correct_idx]) + '</div>' +
      '<div class="text-slate-700">' + escapeHtml(extractBriefExplanation(q.exp)) + '</div>' +
    '</div>' : '') +
  '</div>';

  footerEl.innerHTML =
    '<button type="button" onclick="stopSurvivalTimer(); closeCustomDataModal()" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Thoát</button>' +
    (res
      ? (survivalState.lives > 0
        ? '<button type="button" onclick="nextSurvivalQuestion()" class="px-4 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">Câu tiếp theo →</button>'
        : '<button type="button" onclick="openSurvivalChallengeModal()" class="px-4 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold">🔁 Chơi lại Sinh tồn</button>')
      : '');
}

// -------------------------------------------------------------------------
// #21. HANDS-FREE AUDIO QUIZ (TTS + 5-SECOND SILENT RECALL COUNTDOWN)
// -------------------------------------------------------------------------
let ttsHandsFreeTimer = null;

function toggleTtsHandsFreeMode() {
  studyAdvPrefs.ttsHandsFreeQuiz = !studyAdvPrefs.ttsHandsFreeQuiz;
  saveStudyAdvPrefs();
  if (typeof renderTtsStatusBar === 'function') renderTtsStatusBar();
  showToast(studyAdvPrefs.ttsHandsFreeQuiz
    ? '🎧 Đã BẬT Nghe Tự động Tai nghe: Đọc đề → Đếm ngược 5s tự nhẩm → Đọc đáp án → Tự qua câu!'
    : '🔊 Đã tắt chế độ đếm ngược 5s tự nhẩm');
}

function clearTtsHandsFreeTimer() {
  if (ttsHandsFreeTimer) {
    clearTimeout(ttsHandsFreeTimer);
    ttsHandsFreeTimer = null;
  }
}

// -------------------------------------------------------------------------
// #13. ZERO-SERVER PURE-JS SVG QR CODE GENERATOR (ISO 18004 Byte Mode, EC-L)
// -------------------------------------------------------------------------
const QR_GF_EXP = new Uint8Array(512);
const QR_GF_LOG = new Uint8Array(256);
(function initQrGalois() {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    QR_GF_EXP[i] = x;
    QR_GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) QR_GF_EXP[i] = QR_GF_EXP[i - 255];
})();

function qrPolyMul(a, b) {
  const out = new Uint8Array(a.length + b.length - 1);
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < b.length; j++) {
      if (a[i] && b[j]) out[i + j] ^= QR_GF_EXP[QR_GF_LOG[a[i]] + QR_GF_LOG[b[j]]];
    }
  }
  return out;
}

function qrRsEncode(data, ecLen) {
  let gen = new Uint8Array([1]);
  for (let i = 0; i < ecLen; i++) gen = qrPolyMul(gen, new Uint8Array([1, QR_GF_EXP[i]]));
  const rem = new Uint8Array(data.length + ecLen);
  rem.set(data);
  for (let i = 0; i < data.length; i++) {
    const coef = rem[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        rem[i + j] ^= QR_GF_EXP[QR_GF_LOG[gen[j]] + QR_GF_LOG[coef]];
      }
    }
  }
  return rem.slice(data.length);
}

// Versions 1..10 EC Level L: [totalCodewords, ecPerBlock, numBlocks, alignCenters]
const QR_VER_TABLE = [
  null,
  [26, 7, 1, []],
  [44, 10, 1, [6, 18]],
  [70, 15, 1, [6, 22]],
  [100, 20, 1, [6, 26]],
  [134, 26, 1, [6, 30]],
  [172, 18, 2, [6, 34]],
  [196, 20, 2, [6, 22, 38]],
  [242, 24, 2, [6, 24, 42]],
  [292, 30, 2, [6, 26, 46]],
  [346, 18, 4, [6, 28, 50]]
];

function encodeQrMatrix(text) {
  const bytes = Array.from(new TextEncoder().encode(String(text || '')));
  let ver = 1;
  for (; ver <= 10; ver++) {
    const [tot, ec, blks] = QR_VER_TABLE[ver];
    const cap = tot - ec * blks;
    const hdrBits = 4 + (ver < 10 ? 8 : 16);
    if (Math.ceil((hdrBits + bytes.length * 8) / 8) <= cap) break;
  }
  if (ver > 10) return null;

  const [totCw, ecPerBlk, numBlks, align] = QR_VER_TABLE[ver];
  const dataCap = totCw - ecPerBlk * numBlks;
  const bits = [];
  const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, ver < 10 ? 8 : 16);
  bytes.forEach(b => pushBits(b, 8));
  for (let i = 0; i < 4 && bits.length < dataCap * 8; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);
  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    dataCw.push(b);
  }
  const padBytes = [0xec, 0x11];
  let pi = 0;
  while (dataCw.length < dataCap) dataCw.push(padBytes[pi++ % 2]);

  // Split blocks & interleave
  const shortBlkLen = Math.floor(dataCap / numBlks);
  const longBlks = dataCap % numBlks;
  const dataBlks = [], ecBlks = [];
  let off = 0;
  for (let b = 0; b < numBlks; b++) {
    const len = shortBlkLen + (b >= numBlks - longBlks ? 1 : 0);
    const slice = new Uint8Array(dataCw.slice(off, off + len));
    off += len;
    dataBlks.push(slice);
    ecBlks.push(qrRsEncode(slice, ecPerBlk));
  }
  const finalCw = [];
  const maxD = Math.max(...dataBlks.map(b => b.length));
  for (let i = 0; i < maxD; i++) dataBlks.forEach(b => { if (i < b.length) finalCw.push(b[i]); });
  for (let i = 0; i < ecPerBlk; i++) ecBlks.forEach(b => finalCw.push(b[i]));

  const size = ver * 4 + 17;
  const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
  const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

  const setMod = (r, c, v, fn) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    grid[r][c] = v ? 1 : 0;
    if (fn) isFunc[r][c] = 1;
  };
  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const r = r0 + dr, c = c0 + dc;
        if (r < 0 || c < 0 || r >= size || c >= size) continue;
        const on = (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) &&
          (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setMod(r, c, on, true);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    setMod(6, i, i % 2 === 0, true);
    setMod(i, 6, i % 2 === 0, true);
  }
  if (align.length >= 2) {
    for (const r of align) {
      for (const c of align) {
        if (isFunc[r][c]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            setMod(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1, true);
          }
        }
      }
    }
  }
  // Reserve format & version info
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) { setMod(8, i, 0, true); setMod(i, 8, 0, true); }
    if (i < 8) { setMod(8, size - 1 - i, 0, true); setMod(size - 1 - i, 8, 0, true); }
  }
  setMod(size - 8, 8, 1, true);
  if (ver >= 7) {
    let rem = ver;
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >> 11) * 0x1f25);
    const vBits = (ver << 12) | rem;
    for (let i = 0; i < 18; i++) {
      const bit = (vBits >> i) & 1;
      const a = size - 11 + (i % 3), b = Math.floor(i / 3);
      setMod(a, b, bit, true);
      setMod(b, a, bit, true);
    }
  }

  // Place data bits (mask 0: (r + c) % 2 === 0)
  const bitStream = [];
  finalCw.forEach(cw => { for (let i = 7; i >= 0; i--) bitStream.push((cw >> i) & 1); });
  let bi = 0, dir = -1;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step++) {
      const r = dir === -1 ? (size - 1 - step) : step;
      for (let j = 0; j < 2; j++) {
        const c = right - j;
        if (!isFunc[r][c]) {
          let bit = bi < bitStream.length ? bitStream[bi++] : 0;
          if ((r + c) % 2 === 0) bit ^= 1; // Mask pattern 0
          grid[r][c] = bit;
        }
      }
    }
    dir *= -1;
  }

  // Write Format info for EC Level L (01) + Mask 0 (000) -> 0b01000 -> BCH = 0x77c4
  const fmt = 0x77c4;
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> i) & 1;
    if (i < 6) grid[i][8] = bit;
    else if (i < 8) grid[i + 1][8] = bit;
    else grid[size - 15 + i][8] = bit;
    if (i < 8) grid[8][size - 1 - i] = bit;
    else if (i < 9) grid[8][15 - i] = bit;
    else grid[8][14 - i] = bit;
  }
  return grid;
}

function generateQrCodeSvg(text, pxSize) {
  const mat = encodeQrMatrix(text);
  const sz = pxSize || 200;
  if (!mat) {
    return '<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">Liên kết quá dài để tạo mã QR (tối đa ~270 ký tự). Hãy dùng nút Sao chép Link bên dưới!</div>';
  }
  const n = mat.length;
  const q = 3;
  const view = n + q * 2;
  let paths = '';
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (mat[r][c] === 1) {
        paths += 'M' + (c + q) + ',' + (r + q) + 'h1v1h-1z';
      }
    }
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" width="' + sz + '" height="' + sz + '" viewBox="0 0 ' + view + ' ' + view + '" shape-rendering="crispEdges" class="rounded-xl border border-slate-200 bg-white mx-auto shadow-xs">' +
    '<rect width="100%" height="100%" fill="#ffffff"/>' +
    '<path d="' + paths + '" fill="#0f172a"/>' +
  '</svg>';
}

function openQrShareModal(title, shareUrl, subtitle) {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = title || '📱 Quét Mã QR Chuyển nhanh sang Điện thoại';
  bodyEl.innerHTML = '<div class="p-3 text-center space-y-3">' +
    generateQrCodeSvg(shareUrl, 220) +
    '<div class="text-xs font-semibold text-slate-700">' + escapeHtml(subtitle || 'Mở Camera điện thoại để quét mã QR và truy cập trực tiếp (không cần cài app hay server).') + '</div>' +
    '<input type="text" readonly value="' + escapeHtml(shareUrl) + '" onclick="this.select()" class="app-input w-full px-3 py-2 text-[11px] font-mono text-center" />' +
  '</div>';
  footerEl.innerHTML =
    '<button type="button" onclick="copyTextWithToast(\'' + escapeHtml(shareUrl).replace(/'/g, '\\\'') + '\', \'📋 Đã sao chép đường link!\')" class="px-3.5 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold">📋 Sao chép Link</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Đóng</button>';
  modal.classList.remove('hidden');
}

// -------------------------------------------------------------------------
// #22. SHAREABLE CURATED STUDY PACK ("GÓI CÂU HỎI TUYỂN CHỌN")
// -------------------------------------------------------------------------
function openCuratedStudyPackModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  const bmCount = QUESTIONS_BANK.filter(q => userProgress.bookmarks && userProgress.bookmarks[q.id]).length;
  const pinCount = QUESTIONS_BANK.filter(q => userProgress.pinnedHighYield && userProgress.pinnedHighYield[q.id]).length;
  const wrongCount = QUESTIONS_BANK.filter(q => userProgress.answers && userProgress.answers.hasOwnProperty(q.id) && userProgress.answers[q.id] !== q.correct_idx).length;
  const filtCount = Array.isArray(studyFilteredListCache) ? studyFilteredListCache.length : 0;

  titleEl.textContent = '📦 Tạo & Chia sẻ Gói Câu hỏi Tuyển chọn (Curated Study Pack)';
  bodyEl.innerHTML = '<div class="space-y-4 text-xs">' +
    '<div class="p-3 rounded-xl bg-teal-50/70 border border-teal-200 text-teal-950 leading-relaxed">' +
      'Đóng gói các câu hỏi tâm đắc (kèm mã QR &amp; link ngắn <code>#pack=...</code> hoặc file <code>.json</code>) để chia sẻ cho bạn học cùng tổ thực hành mở ôn đúng bộ câu đó trong 1 chạm!' +
    '</div>' +
    '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      '<div>' +
        '<label class="block font-bold text-slate-700 mb-1">Chọn nguồn câu hỏi đóng gói:</label>' +
        '<select id="studyPackSourceSelect" class="app-select w-full px-3 py-2 text-xs font-semibold">' +
          '<option value="bookmarked">⭐ Các câu đã đánh dấu sao (' + bmCount + ' câu)</option>' +
          '<option value="pinned">📌 Các câu đã ghim Sổ tay (' + pinCount + ' câu)</option>' +
          '<option value="wrong">✗ Các câu từng làm sai (' + wrongCount + ' câu)</option>' +
          '<option value="filtered">🔍 Danh sách đang lọc hiện tại (' + Math.min(40, filtCount) + '/' + filtCount + ' câu)</option>' +
        '</select>' +
      '</div>' +
      '<div>' +
        '<label class="block font-bold text-slate-700 mb-1">Tên gói ôn tập:</label>' +
        '<input id="studyPackTitleInput" type="text" value="Gói ôn trọng tâm ' + escapeHtml((activeCourseObj && activeCourseObj.shortName) || '') + '" class="app-input w-full px-3 py-2 text-xs" />' +
      '</div>' +
    '</div>' +
    '<div class="flex flex-wrap items-center gap-2">' +
      '<button type="button" onclick="generateCuratedStudyPackShare(false)" class="px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs">🔗 Tạo Link &amp; Mã QR</button>' +
      '<button type="button" onclick="generateCuratedStudyPackShare(true)" class="px-3.5 py-2 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 font-bold text-xs">⬇️ Xuất File Gói (.json)</button>' +
    '</div>' +
    '<div id="studyPackShareResultBox" class="hidden p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2.5 text-center"></div>' +
    '<div class="pt-2 border-t border-slate-200 space-y-2">' +
      '<div class="font-extrabold text-slate-800">📥 Mở Gói Câu hỏi từ bạn học (Dán Link #pack=... hoặc mã PACK-...):</div>' +
      '<div class="flex flex-wrap items-center gap-2">' +
        '<input id="studyPackImportCodeInput" type="text" placeholder="Dán link #pack=... hoặc mã gói vào đây..." class="app-input flex-1 min-w-[200px] px-3 py-2 text-xs font-mono" />' +
        '<button type="button" onclick="importCuratedStudyPackFromInput()" class="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs">Mở gói ôn ngay</button>' +
      '</div>' +
    '</div>' +
  '</div>';

  footerEl.innerHTML = '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Đóng</button>';
  modal.classList.remove('hidden');
}

function collectStudyPackQuestions(src) {
  if (src === 'bookmarked') return QUESTIONS_BANK.filter(q => userProgress.bookmarks && userProgress.bookmarks[q.id]);
  if (src === 'pinned') return QUESTIONS_BANK.filter(q => userProgress.pinnedHighYield && userProgress.pinnedHighYield[q.id]);
  if (src === 'wrong') return QUESTIONS_BANK.filter(q => userProgress.answers && userProgress.answers.hasOwnProperty(q.id) && userProgress.answers[q.id] !== q.correct_idx);
  return (Array.isArray(studyFilteredListCache) ? studyFilteredListCache : []).slice(0, 40);
}

function generateCuratedStudyPackShare(asJsonDownload) {
  const srcEl = document.getElementById('studyPackSourceSelect');
  const titleEl = document.getElementById('studyPackTitleInput');
  const qs = collectStudyPackQuestions(srcEl ? srcEl.value : 'bookmarked');
  if (qs.length === 0) {
    showToast('⚠️ Nhóm nguồn bạn chọn hiện đang trống (0 câu)!');
    return;
  }
  const title = (titleEl ? titleEl.value : '').trim() || 'Gói ôn ĐHYHN';
  if (asJsonDownload) {
    const payload = {
      format: 'HMU_CURATED_STUDY_PACK_V1',
      title, courseId: activeCourseId,
      createdAt: new Date().toLocaleString('vi-VN'),
      questionNums: qs.map(q => q.num),
      notes: qs.reduce((acc, q) => {
        if (userProgress.inlineComments && userProgress.inlineComments[q.id]) acc[q.id] = userProgress.inlineComments[q.id];
        return acc;
      }, {})
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'HMU-StudyPack-' + activeCourseId + '-' + qs.length + 'cau.json';
    a.click();
    showToast('⬇️ Đã xuất file Gói câu hỏi (' + qs.length + ' câu)!');
    return;
  }

  // Compact link encoding: courseId|numsCSV|title
  const compactNums = qs.slice(0, 40).map(q => q.num).join(',');
  const raw = activeCourseId + '|' + compactNums + '|' + title.slice(0, 40);
  const b64 = btoa(unescape(encodeURIComponent(raw))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const baseUrl = (typeof location !== 'undefined' && location.origin && location.origin !== 'null')
    ? (location.origin + location.pathname)
    : 'https://tewnpuck.vercel.app/';
  const fullUrl = baseUrl + '#pack=' + b64;
  const box = document.getElementById('studyPackShareResultBox');
  if (box) {
    box.classList.remove('hidden');
    box.innerHTML =
      generateQrCodeSvg(fullUrl, 190) +
      '<div class="text-[11px] font-bold text-slate-700">📦 Gói gồm ' + Math.min(40, qs.length) + ' câu — Quét QR bằng điện thoại hoặc copy link gửi nhóm!</div>' +
      '<div class="flex items-center gap-1.5">' +
        '<input type="text" readonly value="' + escapeHtml(fullUrl) + '" onclick="this.select()" class="app-input flex-1 px-2.5 py-1.5 text-[11px] font-mono" />' +
        '<button type="button" onclick="copyTextWithToast(\'' + escapeHtml(fullUrl).replace(/'/g, '\\\'') + '\', \'📋 Đã copy Link Gói câu hỏi!\')" class="px-3 py-1.5 rounded-lg bg-teal-700 text-white text-xs font-bold shrink-0">📋 Copy</button>' +
      '</div>';
  }
}

function importCuratedStudyPackFromCode(rawStr) {
  let code = String(rawStr || '').trim();
  const idx = code.indexOf('#pack=');
  if (idx !== -1) code = code.slice(idx + 6);
  code = code.replace(/^PACK-/i, '').replace(/-/g, '+').replace(/_/g, '/');
  try {
    const decoded = decodeURIComponent(escape(atob(code)));
    const [cid, numsCsv, packTitle] = decoded.split('|');
    const nums = (numsCsv || '').split(',').map(x => parseInt(x, 10)).filter(n => !Number.isNaN(n));
    if (!cid || nums.length === 0) throw new Error('invalid');
    if (cid !== activeCourseId && typeof switchActiveCourse === 'function') {
      switchActiveCourse(cid, true);
    }
    const numSet = new Set(nums);
    const matched = QUESTIONS_BANK.filter(q => numSet.has(q.num));
    if (matched.length === 0) {
      showToast('⚠️ Không tìm thấy câu hỏi tương ứng trong học phần này.');
      return;
    }
    closeCustomDataModal();
    // Bookmark or launch directly into Study Search / Exam
    const searchEl = document.getElementById('studySearchInput');
    if (searchEl) searchEl.value = '';
    matched.forEach(q => { userProgress.bookmarks[q.id] = true; });
    saveProgress();
    const fs = document.getElementById('studyFilterStatus');
    if (fs) fs.value = 'bookmarked';
    if (typeof switchTab === 'function') switchTab('study');
    if (typeof applyStudyFilters === 'function') applyStudyFilters();
    showToast('📦 Đã mở Gói “' + (packTitle || 'Tuyển chọn') + '” (' + matched.length + ' câu đã được đánh dấu ⭐ để ôn ngay)!');
  } catch (e) {
    showToast('❌ Mã Gói câu hỏi không hợp lệ!');
  }
}

function importCuratedStudyPackFromInput() {
  const inp = document.getElementById('studyPackImportCodeInput');
  if (inp) importCuratedStudyPackFromCode(inp.value);
}

function checkUrlHashForStudyPack() {
  try {
    if (typeof location !== 'undefined' && location.hash && location.hash.startsWith('#pack=')) {
      const hash = location.hash;
      history.replaceState(null, '', location.pathname + location.search);
      importCuratedStudyPackFromCode(hash);
    }
  } catch (e) {}
}
