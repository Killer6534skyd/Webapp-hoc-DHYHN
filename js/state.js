
let activeCourseObj = COURSE_BANKS_DATA[activeCourseId];
hydrateCourseData(activeCourseObj);
const QUESTIONS_BANK = (activeCourseObj.questions || []).map(cloneQuestionFast);

const DEFAULT_SUBJECT_CONFIG = {
  subjectName: activeCourseObj.subjectName,
  subtitle: activeCourseObj.subtitle,
  icon: activeCourseObj.icon,
  year: activeCourseObj.year,
  storageNamespace: activeCourseObj.storageNamespace
};
let activeSubjectConfig = Object.assign({}, DEFAULT_SUBJECT_CONFIG);

let ORIGINAL_BANK_SNAPSHOT = (activeCourseObj.questions || []).map(cloneQuestionFast);
let BUILTIN_STEM_CLUSTERS = JSON.parse(JSON.stringify(activeCourseObj.clusters || {}));

let STORAGE_KEY = activeSubjectConfig.storageNamespace + '_progress';
let PROFILES_REGISTRY_KEY = activeSubjectConfig.storageNamespace + '_profiles';
let CLOUD_VAULT_KEY = activeSubjectConfig.storageNamespace + '_cloud_vault';
const EDIT_HISTORY_TTL_MS = 7 * 24 * 60 * 60 * 1000; // Lưu tối đa 7 ngày
let userProgress = {
  answers: {},
  bookmarks: {},
  flashcards: {},
  srsMap: {},
  errorTags: {},
  pinnedHighYield: {},
  sessions: [],
  profile: {
    name: 'Sinh viên Y khoa ĐHYHN',
    studentId: 'K119 - Bác sĩ Đa khoa',
    targetScore: 8.5,
    examDate: '2026-11-15',
    dailyTargetOverride: 0,
    goalNote: 'Nắm vững triệu chứng, cận lâm sàng và phác đồ Bộ Y tế cho 11 chủ đề Truyền nhiễm.'
  },
  customQuestions: [],
  editedQuestions: {},
  questionEditHistory: {},
  inlineComments: {},
  inlineHighlights: {},
  stemGroups: {},
  questionStemMap: {},
  unlinkedStemQuestions: {},
  stemPenaltyConfig: {
    enabled: true,
    wrongDeductionFactor: 0.5,
    clusterExtraPenalty: 0.25
  },
  cloudSync: {
    provider: 'local',
    email: '',
    displayName: '',
    autoSync: true,
    lastSyncAt: '',
    syncLogs: []
  }
};
let profilesRegistry = {
  activeProfileId: 'prof_default',
  profiles: {}
};
const tabScrollPositions = { study: 0, exam: 0, flashcard: 0, analytics: 0, user: 0, manage: 0, guide: 0 };
const tabInnerScrollPositions = { study: {}, exam: {}, flashcard: {}, analytics: {}, user: {}, manage: {}, guide: {} };
let isRestoringTabScroll = false;
let pendingSelectionInfo = null;
let activeComposerState = { qId: null, commentId: null, quote: '', color: 'hl-yellow', manualMode: false };
let activeViewerState = { qId: null, commentId: null, overlapHlId: null };
let activeHighlightState = { qId: null, hlId: null };
let qmDraftMedia = [];

let currentTab = 'study';
let showAllExplanations = false;
let studyHintOpen = {};
let studyExpOpen = {};
let studyFullExpExpanded = {};
let studyStemOptionsRevealed = {};
let studyOptionOrderCache = {};
let recentViewedQuestions = [];
let activeRecallSessionAnswers = {};
let globalSessionSeconds = 0;
let globalTimerInterval = null;
let fcList = [];
let fcCurrentIndex = 0;
let fcIsFlipped = false;
let fcHintVisible = false;
let fcBackFullExpanded = false;
let fcClozeMode = false;
let examState = {
  active: false, paused: false, submitted: false, title: '', questions: [],
  currentIndex: 0, userAnswers: {}, flagged: {}, hintsShown: {}, eliminated: {},
  confidence: {}, questionTimeSec: {}, optionOrders: {}, shuffleOptions: false,
  allowHints: true, isCrossCourse: false,
  durationSec: 1800, remainingSec: 1800, elapsedSec: 0, timerId: null, reviewFilter: 'all'
};
let modalCallback = null;
let toastTimeout = null;

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      userProgress.answers = parsed.answers || {};
      userProgress.bookmarks = parsed.bookmarks || {};
      userProgress.flashcards = parsed.flashcards || {};
      userProgress.srsMap = (parsed.srsMap && typeof parsed.srsMap === 'object') ? parsed.srsMap : {};
      userProgress.errorTags = (parsed.errorTags && typeof parsed.errorTags === 'object') ? parsed.errorTags : {};
      userProgress.pinnedHighYield = (parsed.pinnedHighYield && typeof parsed.pinnedHighYield === 'object') ? parsed.pinnedHighYield : {};
      userProgress.sessions = Array.isArray(parsed.sessions) ? parsed.sessions : [];
      if (parsed.profile && typeof parsed.profile === 'object') {
        userProgress.profile = Object.assign({}, userProgress.profile, parsed.profile);
      }
      userProgress.customQuestions = Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [];
      userProgress.editedQuestions = (parsed.editedQuestions && typeof parsed.editedQuestions === 'object') ? parsed.editedQuestions : {};
      userProgress.inlineComments = (parsed.inlineComments && typeof parsed.inlineComments === 'object') ? parsed.inlineComments : {};
      userProgress.inlineHighlights = (parsed.inlineHighlights && typeof parsed.inlineHighlights === 'object') ? parsed.inlineHighlights : {};
      userProgress.stemGroups = (parsed.stemGroups && typeof parsed.stemGroups === 'object') ? parsed.stemGroups : {};
      userProgress.questionStemMap = (parsed.questionStemMap && typeof parsed.questionStemMap === 'object') ? parsed.questionStemMap : {};
      userProgress.unlinkedStemQuestions = (parsed.unlinkedStemQuestions && typeof parsed.unlinkedStemQuestions === 'object') ? parsed.unlinkedStemQuestions : {};
      userProgress.questionEditHistory = (parsed.questionEditHistory && typeof parsed.questionEditHistory === 'object') ? parsed.questionEditHistory : {};
      if (parsed.stemPenaltyConfig && typeof parsed.stemPenaltyConfig === 'object') {
        userProgress.stemPenaltyConfig = Object.assign({}, userProgress.stemPenaltyConfig, parsed.stemPenaltyConfig);
      }
      if (parsed.cloudSync && typeof parsed.cloudSync === 'object') {
        userProgress.cloudSync = Object.assign({}, userProgress.cloudSync, parsed.cloudSync);
      }
    }
  } catch (e) {}
  pruneExpiredEditHistory(false);
  initProfilesRegistryAfterLoad();
  syncQuestionsBankWithCustomizations();
}

function ensureStemGroupsInitialized() {
  if (!userProgress.stemGroups) userProgress.stemGroups = {};
  if (!userProgress.questionStemMap) userProgress.questionStemMap = {};
  if (!userProgress.unlinkedStemQuestions) userProgress.unlinkedStemQuestions = {};
  Object.keys(BUILTIN_STEM_CLUSTERS).forEach(cid => {
    const b = BUILTIN_STEM_CLUSTERS[cid];
    if (!userProgress.stemGroups[cid]) {
      userProgress.stemGroups[cid] = {
        id: b.id,
        title: b.title,
        vignette: b.vignette
      };
    }
    b.qIds.forEach(qid => {
      if (!userProgress.unlinkedStemQuestions[qid] && !userProgress.questionStemMap[qid]) {
        userProgress.questionStemMap[qid] = cid;
      }
    });
  });
}

function syncQuestionsBankWithCustomizations() {
  ensureStemGroupsInitialized();
  QUESTIONS_BANK.length = 0;
  ORIGINAL_BANK_SNAPSHOT.forEach(orig => {
    let item = Object.assign({}, orig);
    if (userProgress.editedQuestions && userProgress.editedQuestions[orig.id]) {
      item = Object.assign(item, userProgress.editedQuestions[orig.id], { is_edited: true });
    }
    QUESTIONS_BANK.push(item);
  });
  if (Array.isArray(userProgress.customQuestions)) {
    userProgress.customQuestions.forEach((cq, idx) => {
      const item = Object.assign({}, cq, {
        num: ORIGINAL_BANK_SNAPSHOT.length + idx + 1,
        is_custom: true
      });
      QUESTIONS_BANK.push(item);
    });
  }
  // Attach shared-stem metadata and media array
  const stemCounts = {};
  QUESTIONS_BANK.forEach(q => {
    if (!Array.isArray(q.media)) q.media = [];
    const mappedStemId = userProgress.unlinkedStemQuestions[q.id]
      ? ''
      : (userProgress.questionStemMap[q.id] || q.stem_id || '');
    if (mappedStemId && userProgress.stemGroups[mappedStemId]) {
      q.stem_id = mappedStemId;
      q.stem_title = userProgress.stemGroups[mappedStemId].title || mappedStemId;
      q.stem_vignette = userProgress.stemGroups[mappedStemId].vignette || '';
      if (!stemCounts[mappedStemId]) stemCounts[mappedStemId] = [];
      stemCounts[mappedStemId].push(q.id);
    } else {
      q.stem_id = '';
      q.stem_title = '';
      q.stem_vignette = '';
    }
  });
  // Only mark as active shared-stem if at least 1 question is linked to a valid stem group
  QUESTIONS_BANK.forEach(q => {
    if (q.stem_id && stemCounts[q.stem_id]) {
      q.stem_siblings = stemCounts[q.stem_id];
      q.stem_index = stemCounts[q.stem_id].indexOf(q.id) + 1;
      q.stem_total = stemCounts[q.stem_id].length;
    } else {
      q.stem_siblings = [];
      q.stem_index = 0;
      q.stem_total = 0;
    }
  });
  const hdrBadge = document.getElementById('headerTotalQuestionsBadge');
  if (hdrBadge) hdrBadge.textContent = QUESTIONS_BANK.length + ' câu';
  populateStemIdDatalist();
}

function populateStemIdDatalist() {
  const dl = document.getElementById('qmStemIdDatalist');
  if (!dl || !userProgress.stemGroups) return;
  dl.innerHTML = Object.keys(userProgress.stemGroups).map(sid => {
    const g = userProgress.stemGroups[sid];
    return '<option value="' + escapeHtml(sid) + '">' + escapeHtml(g.title || sid) + '</option>';
  }).join('');
}

function saveProgress() {
  pruneExpiredEditHistory(false);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userProgress));
    syncCurrentProgressIntoActiveProfileRegistry();
  } catch (e) {}
}

function pruneExpiredEditHistory(showNotification) {
  if (!userProgress.questionEditHistory || typeof userProgress.questionEditHistory !== 'object') {
    userProgress.questionEditHistory = {};
    return 0;
  }
  const now = Date.now();
  let removedCount = 0;
  Object.keys(userProgress.questionEditHistory).forEach(qId => {
    const list = userProgress.questionEditHistory[qId];
    if (!Array.isArray(list)) {
      delete userProgress.questionEditHistory[qId];
      return;
    }
    const valid = list.filter(entry => {
      const ts = entry && entry.timestampMs ? Number(entry.timestampMs) : now;
      const keep = (now - ts) <= EDIT_HISTORY_TTL_MS;
      if (!keep) removedCount++;
      return keep;
    });
    if (valid.length > 0) userProgress.questionEditHistory[qId] = valid;
    else delete userProgress.questionEditHistory[qId];
  });
  if (showNotification) {
    if (currentTab === 'manage') renderManageQuestionsList();
    showToast(removedCount > 0 ? ('Đã dọn dẹp ' + removedCount + ' bản ghi lịch sử chỉnh sửa quá hạn 7 ngày!') : 'Tất cả bản ghi lịch sử chỉnh sửa đều còn trong thời hạn 7 ngày!');
  }
  return removedCount;
}

function formatRemainingTtl7Days(timestampMs) {
  const elapsed = Math.max(0, Date.now() - (Number(timestampMs) || Date.now()));
  const remainMs = Math.max(0, EDIT_HISTORY_TTL_MS - elapsed);
  const totalHours = Math.floor(remainMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  if (days > 0) return 'Còn ' + days + ' ngày ' + hours + 'h';
  const mins = Math.max(1, Math.floor((remainMs % (1000 * 60 * 60)) / (1000 * 60)));
  return 'Còn ' + hours + 'h ' + mins + 'p';
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function showToast(msg) {
  const toast = document.getElementById('appToast');
  const text = document.getElementById('toastText');
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.remove('hidden');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.classList.add('hidden'); }, 2800);
}

function openAppModal(title, message, onConfirm) {
  const modal = document.getElementById('appModal');
  const tEl = document.getElementById('modalTitle');
  const mEl = document.getElementById('modalMessage');
  const btn = document.getElementById('modalConfirmBtn');
  if (!modal || !tEl || !mEl || !btn) return;
  tEl.textContent = title;
  mEl.textContent = message;
  modalCallback = onConfirm;
  btn.onclick = function () {
    const cb = modalCallback;
    closeAppModal();
    if (typeof cb === 'function') cb();
  };
  modal.classList.remove('hidden');
}

function closeAppModal() {
  const modal = document.getElementById('appModal');
  if (modal) modal.classList.add('hidden');
  modalCallback = null;
}

function startGlobalSessionClock() {
  if (globalTimerInterval) clearInterval(globalTimerInterval);
  globalTimerInterval = setInterval(() => {
    globalSessionSeconds++;
    const el = document.getElementById('sessionTimerDisplay');
    if (el) el.textContent = formatTime(globalSessionSeconds);
  }, 1000);
}

function updateTopStats() {
  const total = QUESTIONS_BANK.length;
  let done = 0, correct = 0, wrong = 0;
  for (const q of QUESTIONS_BANK) {
    if (userProgress.answers.hasOwnProperty(q.id)) {
      done++;
      if (userProgress.answers[q.id] === q.correct_idx) correct++;
      else wrong++;
    }
  }
  const acc = done > 0 ? Math.round((correct / done) * 100) : 0;
  const bCount = Object.keys(userProgress.bookmarks).filter(k => userProgress.bookmarks[k]).length;
  document.getElementById('statTotalDone').textContent = done + '/' + total;
  document.getElementById('statTotalCorrect').textContent = String(correct);
  document.getElementById('statTotalWrong').textContent = String(wrong);
  document.getElementById('statAccuracyPct').textContent = acc + '%';
  document.getElementById('statBookmarked').textContent = String(bCount);
  let cmtCount = 0;
  if (userProgress.inlineComments) {
    Object.keys(userProgress.inlineComments).forEach(k => {
      if (Array.isArray(userProgress.inlineComments[k])) cmtCount += userProgress.inlineComments[k].length;
    });
  }
  const cmtEl = document.getElementById('statInlineComments');
  if (cmtEl) cmtEl.textContent = String(cmtCount);

  let hlCount = 0;
  if (userProgress.inlineHighlights) {
    Object.keys(userProgress.inlineHighlights).forEach(k => {
      if (Array.isArray(userProgress.inlineHighlights[k])) hlCount += userProgress.inlineHighlights[k].length;
    });
  }
  const hlEl = document.getElementById('statInlineHighlights');
  if (hlEl) hlEl.textContent = String(hlCount);

  // Calculate stem-adjusted score for answered questions in Study mode
  const answeredPool = QUESTIONS_BANK.filter(q => userProgress.answers.hasOwnProperty(q.id));
  const calc = calculateScoreWithStemPenalty(answeredPool, userProgress.answers);
  const adjEl = document.getElementById('statStemAdjustedScore');
  const penEl = document.getElementById('statStemPenaltyInfo');
  if (adjEl) adjEl.textContent = calc.adjustedScore10 + '/10';
  if (penEl) {
    penEl.textContent = calc.penaltyScore10 > 0
      ? '(-' + calc.penaltyScore10.toFixed(2) + 'đ do sai ' + calc.stemWrongCount + ' câu thân chung)'
      : '(Không bị trừ)';
  }
  syncExamStemPenaltyInputsUI();
}

function calculateScoreWithStemPenalty(questionsPool, answersMap) {
  const total = questionsPool.length;
  if (total === 0) {
    return {
      total: 0, correct: 0, wrong: 0,
      stemTotal: 0, stemCorrect: 0, stemWrongCount: 0, penalizedClustersCount: 0,
      rawUnits: 0, penaltyUnits: 0, netUnits: 0,
      rawScore10: '0.00', penaltyScore10: 0, adjustedScore10: '0.00'
    };
  }
  const cfg = userProgress.stemPenaltyConfig || { enabled: true, wrongDeductionFactor: 0.5, clusterExtraPenalty: 0.25 };
  const wrongFactor = cfg.enabled ? Math.max(0, parseFloat(cfg.wrongDeductionFactor) || 0) : 0;
  const clusterFine = cfg.enabled ? Math.max(0, parseFloat(cfg.clusterExtraPenalty) || 0) : 0;

  let correct = 0, wrong = 0;
  let stemTotal = 0, stemCorrect = 0, stemWrongCount = 0;
  const clusterWrongMap = {};

  questionsPool.forEach(q => {
    const hasAns = answersMap && answersMap.hasOwnProperty(q.id) && answersMap[q.id] !== null && answersMap[q.id] !== undefined;
    const isCorr = hasAns && answersMap[q.id] === q.correct_idx;
    const isStem = !!(q.stem_id && q.stem_total > 1);
    if (isStem) stemTotal++;

    if (isCorr) {
      correct++;
      if (isStem) stemCorrect++;
    } else if (hasAns) {
      wrong++;
      if (isStem) {
        stemWrongCount++;
        clusterWrongMap[q.stem_id] = (clusterWrongMap[q.stem_id] || 0) + 1;
      }
    } else {
      // Unanswered in a submitted exam counts as wrong; if it's a stem question in exam submission, check if we count unanswered or only wrong selections
      wrong++;
      if (isStem && examState && examState.submitted && questionsPool === examState.questions) {
        stemWrongCount++;
        clusterWrongMap[q.stem_id] = (clusterWrongMap[q.stem_id] || 0) + 1;
      }
    }
  });

  let penalizedClustersCount = 0;
  Object.keys(clusterWrongMap).forEach(cid => {
    if (clusterWrongMap[cid] >= 2) penalizedClustersCount++;
  });

  const rawUnits = correct; // Correct answers in stem questions still earn +1 normal point
  const penaltyUnits = (stemWrongCount * wrongFactor) + (penalizedClustersCount * clusterFine);
  const netUnits = Math.max(0, rawUnits - penaltyUnits);

  const rawScore10Num = (rawUnits / total) * 10;
  const penaltyScore10Num = (penaltyUnits / total) * 10;
  const adjustedScore10Num = Math.max(0, rawScore10Num - penaltyScore10Num);

  return {
    total: total,
    correct: correct,
    wrong: wrong,
    stemTotal: stemTotal,
    stemCorrect: stemCorrect,
    stemWrongCount: stemWrongCount,
    penalizedClustersCount: penalizedClustersCount,
    rawUnits: rawUnits,
    penaltyUnits: penaltyUnits,
    netUnits: netUnits,
    rawScore10: rawScore10Num.toFixed(2),
    penaltyScore10: penaltyScore10Num,
    adjustedScore10: adjustedScore10Num.toFixed(2)
  };
}

function syncExamStemPenaltyInputsUI() {
  const cfg = userProgress.stemPenaltyConfig || { enabled: true, wrongDeductionFactor: 0.5, clusterExtraPenalty: 0.25 };
  const chk = document.getElementById('examStemPenaltyEnable');
  const wf = document.getElementById('examStemWrongFactor');
  const cf = document.getElementById('examStemClusterFine');
  if (chk) chk.checked = !!cfg.enabled;
  if (wf) wf.value = cfg.wrongDeductionFactor;
  if (cf) cf.value = cfg.clusterExtraPenalty;
}

function syncStemPenaltyFromExamInputs() {
  const chk = document.getElementById('examStemPenaltyEnable');
  const wf = document.getElementById('examStemWrongFactor');
  const cf = document.getElementById('examStemClusterFine');
  userProgress.stemPenaltyConfig = {
    enabled: chk ? !!chk.checked : true,
    wrongDeductionFactor: wf ? Math.max(0, parseFloat(wf.value) || 0) : 0.5,
    clusterExtraPenalty: cf ? Math.max(0, parseFloat(cf.value) || 0) : 0.25
  };
  saveProgress();
  updateTopStats();
  if (currentTab === 'study') applyStudyFilters();
  showToast('Đã cập nhật mức điểm trừ & phạt câu hỏi thân chung!');
}

function openStemPenaltySettingsModal() {
  const cfg = userProgress.stemPenaltyConfig || { enabled: true, wrongDeductionFactor: 0.5, clusterExtraPenalty: 0.25 };
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = '⚖️ Cấu hình Điểm trừ & Mức phạt Câu hỏi Thân chung (Case lâm sàng)';
  bodyEl.innerHTML = '<div class="space-y-4">' +
    '<div class="p-3.5 rounded-xl bg-cyan-50 border border-cyan-200 text-xs text-cyan-950 leading-relaxed">' +
      '<strong>Nguyên tắc tính điểm Câu hỏi thân chung:</strong><br/>' +
      '• Khi trả lời <strong>ĐÚNG</strong> câu hỏi thuộc chùm thân chung: Vẫn được tính điểm đầy đủ như bình thường (<strong>+1.0 đơn vị câu</strong>).<br/>' +
      '• Khi trả lời <strong>SAI</strong> câu hỏi trong chùm thân chung: Sẽ bị trừ điểm theo hệ số điểm trừ bên dưới, kèm mức phạt bổ sung nếu sai từ 2 câu trở lên trong cùng 1 bệnh án thân chung.' +
    '</div>' +
    '<label class="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 cursor-pointer">' +
      '<input type="checkbox" id="modalStemPenaltyEnabled" ' + (cfg.enabled ? 'checked' : '') + ' class="w-4 h-4 rounded text-teal-700" />' +
      '<span>Bật chế độ trừ điểm khi làm sai câu hỏi thân chung</span>' +
    '</label>' +
    '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' +
      '<div class="p-3 rounded-xl border border-rose-200 bg-rose-50/50 space-y-1.5">' +
        '<label class="block text-xs font-bold text-rose-950">Mức điểm trừ cho mỗi câu thân chung làm SAI (Hệ số so với 1 câu):</label>' +
        '<input type="number" id="modalStemWrongFactor" step="0.05" min="0" max="5" value="' + cfg.wrongDeductionFactor + '" class="w-full rounded-lg border border-rose-300 bg-white px-3 py-2 text-sm font-bold text-rose-900" />' +
        '<div class="flex flex-wrap gap-1 pt-1">' +
          '<button type="button" onclick="document.getElementById(\'modalStemWrongFactor\').value=\'0.25\'" class="px-2 py-0.5 rounded bg-white border border-rose-200 text-[11px] font-semibold text-rose-800 hover:bg-rose-100">-25% (0.25)</button>' +
          '<button type="button" onclick="document.getElementById(\'modalStemWrongFactor\').value=\'0.5\'" class="px-2 py-0.5 rounded bg-white border border-rose-200 text-[11px] font-semibold text-rose-800 hover:bg-rose-100">-50% (0.5)</button>' +
          '<button type="button" onclick="document.getElementById(\'modalStemWrongFactor\').value=\'1.0\'" class="px-2 py-0.5 rounded bg-white border border-rose-200 text-[11px] font-semibold text-rose-800 hover:bg-rose-100">-100% (1.0)</button>' +
        '</div>' +
      '</div>' +
      '<div class="p-3 rounded-xl border border-amber-200 bg-amber-50/50 space-y-1.5">' +
        '<label class="block text-xs font-bold text-amber-950">Mức phạt bổ sung khi sai ≥ 2 câu trong cùng 1 chùm Case:</label>' +
        '<input type="number" id="modalStemClusterFine" step="0.05" min="0" max="5" value="' + cfg.clusterExtraPenalty + '" class="w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-sm font-bold text-amber-900" />' +
        '<div class="flex flex-wrap gap-1 pt-1">' +
          '<button type="button" onclick="document.getElementById(\'modalStemClusterFine\').value=\'0\'" class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[11px] font-semibold text-amber-800 hover:bg-amber-100">Không phạt thêm (0)</button>' +
          '<button type="button" onclick="document.getElementById(\'modalStemClusterFine\').value=\'0.25\'" class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[11px] font-semibold text-amber-800 hover:bg-amber-100">Phạt 0.25 câu</button>' +
          '<button type="button" onclick="document.getElementById(\'modalStemClusterFine\').value=\'0.5\'" class="px-2 py-0.5 rounded bg-white border border-amber-200 text-[11px] font-semibold text-amber-800 hover:bg-amber-100">Phạt 0.5 câu</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';

  footerEl.innerHTML = '<button type="button" onclick="saveStemPenaltySettingsFromModal()" class="px-4 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">💾 Lưu cấu hình điểm trừ</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700">Đóng</button>';
  modal.classList.remove('hidden');
}

function saveStemPenaltySettingsFromModal() {
  const en = document.getElementById('modalStemPenaltyEnabled');
  const wf = document.getElementById('modalStemWrongFactor');
  const cf = document.getElementById('modalStemClusterFine');
  userProgress.stemPenaltyConfig = {
    enabled: en ? !!en.checked : true,
    wrongDeductionFactor: wf ? Math.max(0, parseFloat(wf.value) || 0) : 0.5,
    clusterExtraPenalty: cf ? Math.max(0, parseFloat(cf.value) || 0) : 0.25
  };
  saveProgress();
  updateTopStats();
  if (currentTab === 'study') applyStudyFilters();
  closeCustomDataModal();
  showToast('Đã lưu cài đặt mức điểm trừ & phạt câu hỏi thân chung!');
}

function saveCurrentTabScrollState() {
  if (!currentTab || isRestoringTabScroll) return;
  const curView = document.getElementById('view-' + currentTab);
  if (curView && !curView.classList.contains('hidden')) {
    tabScrollPositions[currentTab] = window.scrollY || document.documentElement.scrollTop || 0;
    if (!tabInnerScrollPositions[currentTab]) tabInnerScrollPositions[currentTab] = {};
    curView.querySelectorAll('[id]').forEach(el => {
      if (el.scrollTop > 0 || tabInnerScrollPositions[currentTab][el.id] !== undefined) {
        tabInnerScrollPositions[currentTab][el.id] = el.scrollTop;
      }
    });
    try {
      sessionStorage.setItem('hmu_tab_scroll_positions_v1', JSON.stringify(tabScrollPositions));
    } catch (e) {}
  }
}

function restoreTabScrollState(tabName) {
  const targetY = Number(tabScrollPositions[tabName]) || 0;
  const innerMap = tabInnerScrollPositions[tabName] || {};
  const applyScroll = function () {
    window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
    Object.keys(innerMap).forEach(elId => {
      const el = document.getElementById(elId);
      if (el) el.scrollTop = innerMap[elId];
    });
  };
  applyScroll();
  requestAnimationFrame(() => {
    applyScroll();
    setTimeout(() => {
      applyScroll();
      isRestoringTabScroll = false;
    }, 35);
  });
}

window.addEventListener('scroll', function () {
  const y = window.scrollY || document.documentElement.scrollTop || 0;
  if (!isRestoringTabScroll && currentTab) {
    tabScrollPositions[currentTab] = y;
  }
  const btt = document.getElementById('backToTopBtn');
  if (btt) {
    if (y > 400) btt.classList.remove('hidden');
    else btt.classList.add('hidden');
  }
}, { passive: true });

function switchTab(tabName, skipScrollRestore) {
  saveCurrentTabScrollState();
  isRestoringTabScroll = true;
  currentTab = tabName;
  closeDocCommentViewer();
  closeDocHighlightViewer();
  closeDocCommentComposer();
  if (typeof closeMobileNavDrawer === 'function') closeMobileNavDrawer();
  ['study', 'exam', 'flashcard', 'analytics', 'user', 'manage', 'guide'].forEach(t => {
    const view = document.getElementById('view-' + t);
    const btn = document.getElementById('tabBtn-' + t);
    if (view) {
      if (t === tabName) view.classList.remove('hidden');
      else view.classList.add('hidden');
    }
    if (btn) {
      btn.classList.toggle('is-active', t === tabName);
      btn.setAttribute('aria-current', t === tabName ? 'page' : 'false');
    }
  });
  // Sync mobile bottom navigation active highlight
  const mobileMoreTabs = ['user', 'manage', 'guide'];
  document.querySelectorAll('#mobileBottomNav .mobile-nav-item[data-mobile-tab]').forEach(el => {
    const key = el.getAttribute('data-mobile-tab');
    const isActive = (key === tabName) || (key === 'more' && mobileMoreTabs.includes(tabName));
    el.classList.toggle('is-active', isActive);
  });
  if (tabName === 'study') applyStudyFilters();
  else if (tabName === 'flashcard') applyFlashcardFilters();
  else if (tabName === 'analytics') renderAnalyticsDashboard();
  else if (tabName === 'user') renderUserProfileAndAdvisor();
  else if (tabName === 'manage') renderManageQuestionsList();
  if (typeof updateFloatingQuestionNavButton === 'function') updateFloatingQuestionNavButton();

  if (skipScrollRestore) {
    isRestoringTabScroll = false;
  } else {
    restoreTabScrollState(tabName);
  }
}

// =========================================================================
// v2.3.0 UI SHELL HELPERS (Theme, Adaptive Sidebar, Mobile Drawer, Stats)
// =========================================================================
const UI_THEME_STORAGE_KEY = 'hmu_ui_theme_v1';
const SIDEBAR_COLLAPSED_STORAGE_KEY = 'hmu_sidebar_collapsed_v1';

function syncThemeToggleButtonsUI() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
    const iconEl = btn.querySelector('.theme-toggle-icon');
    const labelEl = btn.querySelector('.theme-toggle-label');
    if (iconEl) iconEl.textContent = isDark ? '☀️' : '🌙';
    if (labelEl) labelEl.textContent = isDark ? 'Giao diện sáng' : 'Giao diện tối';
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  });
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', isDark ? '#0c1218' : '#0f766e');
}

function initAppTheme() {
  try {
    const saved = localStorage.getItem(UI_THEME_STORAGE_KEY);
    if (saved === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  } catch (e) {}
  syncThemeToggleButtonsUI();
}

function toggleAppTheme() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem(UI_THEME_STORAGE_KEY, 'light'); } catch (e) {}
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    try { localStorage.setItem(UI_THEME_STORAGE_KEY, 'dark'); } catch (e) {}
  }
  syncThemeToggleButtonsUI();
}

function initSidebarState() {
  try {
    if (localStorage.getItem(SIDEBAR_COLLAPSED_STORAGE_KEY) === '1') {
      document.body.classList.add('sidebar-collapsed');
    }
  } catch (e) {}
}

function toggleDesktopSidebar() {
  const collapsed = document.body.classList.toggle('sidebar-collapsed');
  try {
    localStorage.setItem(SIDEBAR_COLLAPSED_STORAGE_KEY, collapsed ? '1' : '0');
  } catch (e) {}
}

function openMobileNavDrawer() {
  const sidebar = document.getElementById('appSidebar');
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  if (sidebar) sidebar.classList.add('mobile-drawer-open');
  if (backdrop) backdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeMobileNavDrawer() {
  const sidebar = document.getElementById('appSidebar');
  const backdrop = document.getElementById('mobileDrawerBackdrop');
  if (sidebar) sidebar.classList.remove('mobile-drawer-open');
  if (backdrop) backdrop.classList.add('hidden');
  document.body.style.overflow = '';
}

function toggleMobileStatsExpanded() {
  const bar = document.getElementById('mobileExtraStatsBar');
  const btn = document.getElementById('mobileStatsExpandBtn');
  if (!bar) return;
  const isHidden = bar.classList.toggle('hidden');
  if (btn) btn.textContent = isHidden ? 'Chi tiết ▾' : 'Thu gọn ▴';
}

function populateTopicDropdowns() {
  const topics = Array.from(new Set(QUESTIONS_BANK.map(q => q.topic)));
  const studySelect = document.getElementById('studyFilterTopic');
  const fcSelect = document.getElementById('fcFilterTopic');
  const examSelect = document.getElementById('examTopicSelect');
  const prevStudy = studySelect ? studySelect.value : 'all';
  const prevFc = fcSelect ? fcSelect.value : 'all';
  if (studySelect) studySelect.innerHTML = '<option value="all">Tất cả ' + topics.length + ' chủ đề bệnh học</option>';
  if (fcSelect) fcSelect.innerHTML = '<option value="all">Tất cả chủ đề</option>';
  if (examSelect) examSelect.innerHTML = '';
  topics.forEach(tp => {
    const count = QUESTIONS_BANK.filter(q => q.topic === tp).length;
    if (studySelect) { const opt1 = document.createElement('option'); opt1.value = tp; opt1.textContent = tp + ' (' + count + ' câu)'; studySelect.appendChild(opt1); }
    if (fcSelect) { const opt2 = document.createElement('option'); opt2.value = tp; opt2.textContent = tp + ' (' + count + ' thẻ)'; fcSelect.appendChild(opt2); }
    if (examSelect) { const opt3 = document.createElement('option'); opt3.value = tp; opt3.textContent = tp + ' (' + count + ' câu)'; examSelect.appendChild(opt3); }
  });
  if (studySelect && Array.from(studySelect.options).some(o => o.value === prevStudy)) studySelect.value = prevStudy;
  if (fcSelect && Array.from(fcSelect.options).some(o => o.value === prevFc)) fcSelect.value = prevFc;
}

// =========================================================================
// v2.4.0 STUDY DISPLAY PREFERENCES, FOCUS MODE & FONT SCALING
// =========================================================================
const STUDY_DISPLAY_PREFS_KEY = 'hmu_study_display_prefs_v1';
const STUDY_ACTIVITY_DATES_KEY = 'hmu_study_activity_dates_v1';

const APP_FONT_OPTIONS = {
  default: 'Plus Jakarta Sans (Mặc định)',
  ibm_plex: 'IBM Plex Sans',
  inter: 'Inter',
  source_sans: 'Source Sans 3',
  source_serif: 'Source Serif 4',
  stix_math: 'STIX Two Math'
};

const STUDY_DAILY_COUNTS_KEY = 'hmu_daily_answered_counts_v1';

let studyDisplayPrefs = {
  autoShowExplanation: true, // Tự động mở khung đáp án/giải thích khi chọn phương án
  answerDisplayMode: 'full', // 'full' | 'brief' | 'answer_only'
  activeRecallMask: false,   // Ẩn tạm đáp án đã làm từ trước để tự luyện lại
  fontScale: 100,            // 85..124 (%)
  fontFamily: 'default',     // 'default' | 'ibm_plex' | 'inter' | 'source_sans' | 'source_serif' | 'stix_math'
  density: 'comfortable',    // 'comfortable' | 'compact'
  shuffleOptions: false,     // Trộn thứ tự phương án thông minh ở Ôn tập
  stemFirstMode: false,      // Đọc đề ẩn tạm phương án A/B/C/D (Stem-First)
  zenMode: false             // Chế độ Đọc tập trung (Focus Mode)
};

function initStudyDisplayPrefs() {
  try {
    const raw = localStorage.getItem(STUDY_DISPLAY_PREFS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed.autoShowExplanation === 'boolean') studyDisplayPrefs.autoShowExplanation = parsed.autoShowExplanation;
      if (['full', 'brief', 'answer_only'].includes(parsed.answerDisplayMode)) studyDisplayPrefs.answerDisplayMode = parsed.answerDisplayMode;
      if (typeof parsed.activeRecallMask === 'boolean') studyDisplayPrefs.activeRecallMask = parsed.activeRecallMask;
      if (typeof parsed.fontScale === 'number' && parsed.fontScale >= 85 && parsed.fontScale <= 125) studyDisplayPrefs.fontScale = parsed.fontScale;
      if (parsed.fontFamily && APP_FONT_OPTIONS[parsed.fontFamily]) studyDisplayPrefs.fontFamily = parsed.fontFamily;
      if (['comfortable', 'compact'].includes(parsed.density)) studyDisplayPrefs.density = parsed.density;
      if (typeof parsed.shuffleOptions === 'boolean') studyDisplayPrefs.shuffleOptions = parsed.shuffleOptions;
      if (typeof parsed.stemFirstMode === 'boolean') studyDisplayPrefs.stemFirstMode = parsed.stemFirstMode;
    }
  } catch (e) {}
  applyFontScaleUI();
  applyFontFamilyUI();
  applyDensityUI();
  syncStudyDisplayPrefsUI();
}

function saveStudyDisplayPrefs() {
  try {
    localStorage.setItem(STUDY_DISPLAY_PREFS_KEY, JSON.stringify({
      autoShowExplanation: studyDisplayPrefs.autoShowExplanation,
      answerDisplayMode: studyDisplayPrefs.answerDisplayMode,
      activeRecallMask: studyDisplayPrefs.activeRecallMask,
      fontScale: studyDisplayPrefs.fontScale,
      fontFamily: studyDisplayPrefs.fontFamily,
      density: studyDisplayPrefs.density,
      shuffleOptions: studyDisplayPrefs.shuffleOptions,
      stemFirstMode: studyDisplayPrefs.stemFirstMode
    }));
  } catch (e) {}
}

function applyDensityUI() {
  const mode = studyDisplayPrefs.density === 'compact' ? 'compact' : 'comfortable';
  studyDisplayPrefs.density = mode;
  document.documentElement.setAttribute('data-density', mode);
  document.querySelectorAll('.density-toggle-btn').forEach(btn => {
    btn.classList.toggle('bg-teal-700', mode === 'compact');
    btn.classList.toggle('text-white', mode === 'compact');
    btn.classList.toggle('border-teal-700', mode === 'compact');
    const lbl = btn.querySelector('.density-toggle-label');
    if (lbl) lbl.textContent = mode === 'compact' ? 'Gọn' : 'Thoáng';
  });
}

function toggleDensityMode() {
  studyDisplayPrefs.density = studyDisplayPrefs.density === 'compact' ? 'comfortable' : 'compact';
  applyDensityUI();
  saveStudyDisplayPrefs();
  showToast(studyDisplayPrefs.density === 'compact'
    ? '📐 Đã chuyển Mật độ Gọn nhẹ (Compact) — xem nhiều câu hỏi hơn cùng lúc'
    : '📐 Đã chuyển Mật độ Thoáng rộng (Comfortable)');
}

function toggleStudyShuffleOptions() {
  studyDisplayPrefs.shuffleOptions = !studyDisplayPrefs.shuffleOptions;
  studyOptionOrderCache = {};
  saveStudyDisplayPrefs();
  syncStudyDisplayPrefsUI();
  if (currentTab === 'study' && typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyDisplayPrefs.shuffleOptions
    ? '🔀 Đã BẬT Trộn thứ tự phương án thông minh (tự bỏ qua câu "Cả A và B...")'
    : '📋 Đã TẮT Trộn phương án (hiển thị đúng thứ tự gốc)');
}

function toggleStemFirstMode() {
  studyDisplayPrefs.stemFirstMode = !studyDisplayPrefs.stemFirstMode;
  studyStemOptionsRevealed = {};
  saveStudyDisplayPrefs();
  syncStudyDisplayPrefsUI();
  if (currentTab === 'study' && typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyDisplayPrefs.stemFirstMode
    ? '🧠 Đã BẬT Chế độ Đọc Đề Ẩn Phương án — tự suy luận rồi nhấn Space để mở A/B/C/D'
    : '👁️ Đã TẮT Chế độ Ẩn Phương án');
}

// =========================================================================
// v2.4.0 SMART OPTION SHUFFLING (MEDICALLY SAFE ORDER-DEPENDENT GUARD)
// =========================================================================
const ORDER_DEPENDENT_OPT_RE = /(cả\s+(a|b|c|d|hai|ba|bốn|2|3|4)|tất\s+cả\s+(các|những|đáp\s+án|ý|phương\s+án)|các\s+(ý|phương\s+án|đáp\s+án)\s+trên|đều\s+(đúng|sai)|không\s+(có\s+)?(ý|phương\s+án|đáp\s+án)\s+nào|chỉ\s+[a-d]\s*[,và]|^[a-e]\s*[,+&]\s*[a-e]\b|\ba\s+và\s+b\b|\bb\s+và\s+c\b|\ba\s+và\s+c\b|\[hiệu\s+đính|phương\s+án\s+[a-d]|câu\s+[a-d]\s+(đúng|sai))/i;

function canShuffleQuestionOptions(q) {
  if (!q || !Array.isArray(q.options) || q.options.length < 3 || q.options.length > 5) return false;
  if (/\[Hiệu đính/i.test(String(q.exp || '') + ' ' + String(q.trap_note || ''))) return false;
  for (let i = 0; i < q.options.length; i++) {
    const raw = String(q.options[i] || '').replace(/^[A-E]\s*[.)]\s*/i, '').trim();
    if (ORDER_DEPENDENT_OPT_RE.test(raw)) return false;
  }
  return true;
}

function buildOptionPermutation(q, deterministicSeed) {
  const n = (q && Array.isArray(q.options)) ? q.options.length : 0;
  const order = [];
  for (let i = 0; i < n; i++) order.push(i);
  if (!canShuffleQuestionOptions(q)) return order;
  let s = 0;
  if (typeof deterministicSeed === 'string' && deterministicSeed) {
    for (let i = 0; i < deterministicSeed.length; i++) {
      s = ((s * 31) + deterministicSeed.charCodeAt(i)) >>> 0;
    }
  } else {
    s = Math.floor(Math.random() * 1e9) >>> 0;
  }
  const nextRand = function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
  }
  return order;
}

function getStudyDisplayOptionOrder(q) {
  if (!q || !Array.isArray(q.options)) return [];
  if (!studyDisplayPrefs || !studyDisplayPrefs.shuffleOptions || !canShuffleQuestionOptions(q)) {
    return q.options.map((_, i) => i);
  }
  if (!studyOptionOrderCache[q.id] || studyOptionOrderCache[q.id].length !== q.options.length) {
    studyOptionOrderCache[q.id] = buildOptionPermutation(q);
  }
  return studyOptionOrderCache[q.id];
}

function relabelOptionPrefix(optText, displayIdx) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const letter = letters[displayIdx] || String(displayIdx + 1);
  const str = String(optText || '');
  if (/^[A-F]\s*[.)]\s+/i.test(str)) {
    return str.replace(/^[A-F]\s*([.)])\s+/i, letter + '$1 ');
  }
  return str;
}

// =========================================================================
// v2.4.0 CALCULATION & LONG CASE DETECTORS, ERROR TAGS, PINBOARD, RECENT, QUOTA
// =========================================================================
const CALC_QUESTION_RE = /(\b\d+[.,]?\d*\s*(mg|g|kg|ml|l|mmol|mol|meq|mosm|kcal|kj|ui|iu|mmhg|cmh2o|%|ph|°c|k\b|nm|µm|μm|mol\/l|g\/l|mg\/dl|ng\/ml)\b|ΔH|ΔG|ΔS|pKa|pH\s*=|nồng\s+độ|tính\s+(giá\s+trị|tỷ\s+lệ|xác\s+suất|liều|độ|nhiệt|biến\s+thiên|pH|áp\s+suất)|hệ\s+số|nguy\s+cơ\s+tương\s+đối|\b(OR|RR|NNT|PPV|NPV)\s*=)/i;

function isCalculationQuestion(q) {
  if (!q) return false;
  return CALC_QUESTION_RE.test(String(q.q || '') + ' ' + String(q.exp || '').slice(0, 260));
}

function isLongCaseQuestion(q) {
  if (!q) return false;
  return (q.stem_id && q.stem_total > 1) || String(q.q || '').length >= 260;
}

const ERROR_TYPE_META = {
  misread: { icon: '👀', label: 'Đọc sót từ khóa', desc: 'Bỏ sót KHÔNG / NGOẠI TRỪ / NHẤT hoặc đọc vội đề', tone: 'amber' },
  number: { icon: '🔢', label: 'Nhầm số liệu / liều', desc: 'Nhớ nhầm ngưỡng xét nghiệm, liều thuốc hoặc công thức', tone: 'sky' },
  mechanism: { icon: '🧬', label: 'Hổng cơ chế / nền', desc: 'Chưa chắc cơ chế bệnh sinh, hóa sinh hoặc giải phẫu', tone: 'rose' },
  distractor: { icon: '🤔', label: 'Phân vân 2 đáp án', desc: 'Loại được 2 ý nhưng chọn nhầm phương án bẫy gần đúng', tone: 'indigo' }
};

function setQuestionErrorTag(qId, tagKey) {
  if (!userProgress.errorTags || typeof userProgress.errorTags !== 'object') userProgress.errorTags = {};
  if (!tagKey || userProgress.errorTags[qId] === tagKey) {
    delete userProgress.errorTags[qId];
  } else if (ERROR_TYPE_META[tagKey]) {
    userProgress.errorTags[qId] = tagKey;
  }
  saveProgress();
  if (currentTab === 'study' && typeof rerenderSingleStudyCard === 'function') rerenderSingleStudyCard(qId);
  if (currentTab === 'exam' && examState && examState.submitted && typeof filterExamReview === 'function') {
    filterExamReview(examState.reviewFilter || 'all');
  }
  if (typeof renderErrorTagsProfileWidget === 'function') renderErrorTagsProfileWidget();
}

function toggleHighYieldPin(qId) {
  if (!userProgress.pinnedHighYield || typeof userProgress.pinnedHighYield !== 'object') userProgress.pinnedHighYield = {};
  if (userProgress.pinnedHighYield[qId]) {
    delete userProgress.pinnedHighYield[qId];
    showToast('Đã bỏ ghim khỏi Sổ tay Trước giờ thi');
  } else {
    userProgress.pinnedHighYield[qId] = true;
    showToast('📌 Đã ghim vào Sổ tay Tóm tắt Trước giờ thi!');
  }
  saveProgress();
  if (currentTab === 'study' && typeof rerenderSingleStudyCard === 'function') rerenderSingleStudyCard(qId);
  if (typeof renderStudyQuickFilterChips === 'function') renderStudyQuickFilterChips();
}

function recordRecentViewedQuestion(qId) {
  if (!qId) return;
  const idx = recentViewedQuestions.indexOf(qId);
  if (idx !== -1) recentViewedQuestions.splice(idx, 1);
  recentViewedQuestions.unshift(qId);
  if (recentViewedQuestions.length > 10) recentViewedQuestions.length = 10;
  if (typeof renderRecentViewedStrip === 'function') renderRecentViewedStrip();
}

function recordDailyAnsweredProgress(delta) {
  const inc = Number(delta) || 1;
  try {
    const today = getLocalDateKey();
    const raw = localStorage.getItem(STUDY_DAILY_COUNTS_KEY);
    const map = raw ? JSON.parse(raw) : {};
    map[today] = (Number(map[today]) || 0) + inc;
    const keys = Object.keys(map).sort();
    if (keys.length > 90) {
      keys.slice(0, keys.length - 90).forEach(k => { delete map[k]; });
    }
    localStorage.setItem(STUDY_DAILY_COUNTS_KEY, JSON.stringify(map));
  } catch (e) {}
  if (typeof updateDailyQuotaTelemetryUI === 'function') updateDailyQuotaTelemetryUI();
}

function getDailyQuotaInfo() {
  const today = getLocalDateKey();
  let doneToday = 0;
  try {
    const raw = localStorage.getItem(STUDY_DAILY_COUNTS_KEY);
    const map = raw ? JSON.parse(raw) : {};
    doneToday = Number(map[today]) || 0;
  } catch (e) {}

  let daysLeft = null;
  const examDateStr = userProgress.profile && userProgress.profile.examDate;
  if (examDateStr) {
    const d = new Date(examDateStr + 'T00:00:00');
    const now = new Date();
    const todayZero = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (!isNaN(d.getTime())) {
      daysLeft = Math.ceil((d.getTime() - todayZero.getTime()) / (1000 * 60 * 60 * 24));
    }
  }

  let unanswered = 0;
  let dueSrs = 0;
  for (let i = 0; i < QUESTIONS_BANK.length; i++) {
    const q = QUESTIONS_BANK[i];
    if (!userProgress.answers.hasOwnProperty(q.id)) unanswered++;
    if (isQuestionSrsDue(q.id, q)) dueSrs++;
  }

  const override = Number(userProgress.profile && userProgress.profile.dailyTargetOverride) || 0;
  let targetToday = 30;
  if (override > 0) {
    targetToday = override;
  } else if (daysLeft !== null && daysLeft > 0) {
    targetToday = Math.max(15, Math.min(150, Math.ceil(unanswered / daysLeft) + Math.min(20, dueSrs)));
  } else if (dueSrs > 0) {
    targetToday = Math.max(20, Math.min(100, dueSrs + 15));
  }

  const pct = targetToday > 0 ? Math.min(100, Math.round((doneToday / targetToday) * 100)) : 100;
  return { doneToday, targetToday, pct, daysLeft, unanswered, dueSrs };
}

function applyFontFamilyUI() {
  const key = APP_FONT_OPTIONS[studyDisplayPrefs.fontFamily] ? studyDisplayPrefs.fontFamily : 'default';
  studyDisplayPrefs.fontFamily = key;
  document.documentElement.setAttribute('data-font', key);
  document.querySelectorAll('.app-font-family-select').forEach(sel => {
    sel.value = key;
  });
}

function setAppFontFamily(fontKey) {
  if (!APP_FONT_OPTIONS[fontKey]) return;
  studyDisplayPrefs.fontFamily = fontKey;
  applyFontFamilyUI();
  saveStudyDisplayPrefs();
  showToast('✒️ Đã chuyển phông chữ: ' + APP_FONT_OPTIONS[fontKey]);
}

function applyFontScaleUI() {
  const pct = Math.min(124, Math.max(85, Number(studyDisplayPrefs.fontScale) || 100));
  studyDisplayPrefs.fontScale = pct;
  document.documentElement.style.setProperty('--study-font-scale', (pct / 100).toFixed(2));
  document.querySelectorAll('.font-scale-label').forEach(el => {
    el.textContent = pct + '%';
  });
}

function adjustFontScale(delta) {
  if (delta === 0) studyDisplayPrefs.fontScale = 100;
  else studyDisplayPrefs.fontScale = Math.min(124, Math.max(85, (Number(studyDisplayPrefs.fontScale) || 100) + delta));
  applyFontScaleUI();
  saveStudyDisplayPrefs();
  showToast('🔤 Cỡ chữ hiển thị: ' + studyDisplayPrefs.fontScale + '%');
}

function toggleZenMode(forceState) {
  const next = typeof forceState === 'boolean' ? forceState : !document.body.classList.contains('zen-mode');
  studyDisplayPrefs.zenMode = next;
  document.body.classList.toggle('zen-mode', next);
  const exitBtn = document.getElementById('zenModeExitFloatingBtn');
  if (exitBtn) exitBtn.classList.toggle('hidden', !next);
  document.querySelectorAll('.zen-mode-toggle-btn').forEach(btn => {
    btn.classList.toggle('bg-teal-700', next);
    btn.classList.toggle('text-white', next);
    btn.setAttribute('aria-pressed', next ? 'true' : 'false');
  });
  if (next) showToast('🧘 Đã bật Chế độ Đọc tập trung (Nhấn Z hoặc Esc để thoát)');
}

function setAnswerDisplayMode(mode) {
  if (!['full', 'brief', 'answer_only'].includes(mode)) return;
  studyDisplayPrefs.answerDisplayMode = mode;
  studyFullExpExpanded = {};
  fcBackFullExpanded = false;
  saveStudyDisplayPrefs();
  syncStudyDisplayPrefsUI();
  if (currentTab === 'study' && typeof applyStudyFilters === 'function') applyStudyFilters();
  if (currentTab === 'flashcard' && typeof renderCurrentFlashcard === 'function') renderCurrentFlashcard();
  if (currentTab === 'exam' && examState && examState.submitted && typeof filterExamReview === 'function') {
    filterExamReview(examState.reviewFilter || 'all');
  }
  const labels = {
    full: 'Đầy đủ (Đáp án + Giải thích chi tiết)',
    brief: 'Vắn tắt (Đáp án + Tóm tắt cốt lõi)',
    answer_only: 'Ẩn giải thích (Chỉ hiện Đáp án chuẩn)'
  };
  showToast('👁️ Chế độ hiển thị đáp án: ' + labels[mode]);
}

function toggleAutoShowExplanation(checked) {
  studyDisplayPrefs.autoShowExplanation = typeof checked === 'boolean' ? checked : !studyDisplayPrefs.autoShowExplanation;
  saveStudyDisplayPrefs();
  syncStudyDisplayPrefsUI();
  if (currentTab === 'study' && typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyDisplayPrefs.autoShowExplanation
    ? '✅ Đã BẬT tự động mở giải thích ngay sau khi chọn đáp án'
    : '🙈 Đã TẮT tự động mở giải thích (chỉ chấm Đúng/Sai; nhấn nút hoặc phím E khi cần xem)');
}

function toggleActiveRecallMask() {
  studyDisplayPrefs.activeRecallMask = !studyDisplayPrefs.activeRecallMask;
  activeRecallSessionAnswers = {};
  if (studyDisplayPrefs.activeRecallMask) {
    studyExpOpen = {};
  }
  saveStudyDisplayPrefs();
  syncStudyDisplayPrefsUI();
  if (currentTab === 'study' && typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast(studyDisplayPrefs.activeRecallMask
    ? '🧠 Đã bật Active Recall: Tạm ẩn đáp án đã làm trước đó để tự kiểm tra lại (không mất tiến độ cũ)'
    : '📚 Đã tắt Active Recall: Hiển thị lại tiến độ đã lưu');
}

function syncStudyDisplayPrefsUI() {
  const modeSel = document.getElementById('studyAnswerDisplayModeSelect');
  if (modeSel) modeSel.value = studyDisplayPrefs.answerDisplayMode || 'full';

  const autoChk = document.getElementById('studyAutoShowExpToggle');
  if (autoChk) autoChk.checked = !!studyDisplayPrefs.autoShowExplanation;

  const recallBtn = document.getElementById('btnToggleActiveRecall');
  if (recallBtn) {
    if (studyDisplayPrefs.activeRecallMask) {
      recallBtn.className = 'px-2.5 py-1.5 rounded-lg border border-indigo-600 bg-indigo-600 text-white text-xs font-bold shadow-xs transition';
      recallBtn.textContent = '🧠 Active Recall: BẬT';
    } else {
      recallBtn.className = 'px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition';
      recallBtn.textContent = '🧠 Active Recall';
    }
  }

  const shufBtn = document.getElementById('btnToggleStudyShuffleOpts');
  if (shufBtn) {
    if (studyDisplayPrefs.shuffleOptions) {
      shufBtn.className = 'px-2.5 py-1.5 rounded-lg border border-teal-700 bg-teal-700 text-white text-xs font-bold shadow-xs transition';
      shufBtn.textContent = '🔀 Trộn A/B/C/D: BẬT';
    } else {
      shufBtn.className = 'px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition';
      shufBtn.textContent = '🔀 Trộn A/B/C/D';
    }
  }

  const stemBtn = document.getElementById('btnToggleStemFirst');
  if (stemBtn) {
    if (studyDisplayPrefs.stemFirstMode) {
      stemBtn.className = 'px-2.5 py-1.5 rounded-lg border border-amber-600 bg-amber-600 text-white text-xs font-bold shadow-xs transition';
      stemBtn.textContent = '🙈 Ẩn A/B/C/D: BẬT';
    } else {
      stemBtn.className = 'px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition';
      stemBtn.textContent = '🙈 Ẩn A/B/C/D';
    }
  }
}

// =========================================================================
// v2.4.0 SPACED REPETITION (SRS SM-2 RÚT GỌN) & STUDY STREAK
// =========================================================================

function getLocalDateKey(dateObj) {
  const d = dateObj || new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function recordStudyActivityDate() {
  try {
    const today = getLocalDateKey();
    const raw = localStorage.getItem(STUDY_ACTIVITY_DATES_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    if (Array.isArray(arr) && !arr.includes(today)) {
      arr.push(today);
      if (arr.length > 365) arr.splice(0, arr.length - 365);
      localStorage.setItem(STUDY_ACTIVITY_DATES_KEY, JSON.stringify(arr));
    }
  } catch (e) {}
}

function getStudyStreakInfo() {
  let dates = [];
  try {
    const raw = localStorage.getItem(STUDY_ACTIVITY_DATES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) dates = Array.from(new Set(parsed)).sort();
  } catch (e) {}
  if (dates.length === 0) {
    return { currentStreak: 0, bestStreak: 0, totalDays: 0, last7DaysCount: 0 };
  }
  const dateSet = new Set(dates);
  const now = new Date();
  let currentStreak = 0;
  let probe = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!dateSet.has(getLocalDateKey(probe))) {
    probe.setDate(probe.getDate() - 1);
  }
  while (dateSet.has(getLocalDateKey(probe))) {
    currentStreak++;
    probe.setDate(probe.getDate() - 1);
  }

  let last7DaysCount = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    if (dateSet.has(getLocalDateKey(d))) last7DaysCount++;
  }

  let bestStreak = 1;
  let run = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1] + 'T00:00:00');
    const cur = new Date(dates[i] + 'T00:00:00');
    const diffDays = Math.round((cur - prev) / 86400000);
    if (diffDays === 1) {
      run++;
      if (run > bestStreak) bestStreak = run;
    } else if (diffDays > 1) {
      run = 1;
    }
  }

  return { currentStreak, bestStreak, totalDays: dates.length, last7DaysCount };
}

function updateQuestionSrs(qId, quality) {
  if (!qId) return;
  if (!userProgress.srsMap || typeof userProgress.srsMap !== 'object') userProgress.srsMap = {};
  const now = Date.now();
  const DAY_MS = 24 * 60 * 60 * 1000;
  const prev = userProgress.srsMap[qId] || {
    intervalDays: 0,
    easeFactor: 2.5,
    reps: 0,
    lapses: 0,
    lastReviewAt: 0,
    nextDueAt: 0
  };

  let intervalDays = prev.intervalDays || 0;
  let ease = typeof prev.easeFactor === 'number' ? prev.easeFactor : 2.5;
  let reps = prev.reps || 0;
  let lapses = prev.lapses || 0;
  let nextDueAt = now;

  if (quality === 'wrong' || quality === 'hard') {
    reps = 0;
    lapses += 1;
    intervalDays = 0;
    ease = Math.max(1.3, +(ease - 0.2).toFixed(2));
    // Hard / Wrong: hẹn ôn lại ngay sau 10 phút (vẫn tính là đến hạn hôm nay)
    nextDueAt = now + (quality === 'hard' ? 10 * 60 * 1000 : 0);
  } else if (quality === 'medium') {
    reps = Math.max(1, reps + 1);
    intervalDays = intervalDays < 1 ? 1 : Math.min(7, Math.round(intervalDays * 1.4));
    ease = Math.max(1.3, +(ease - 0.05).toFixed(2));
    nextDueAt = now + intervalDays * DAY_MS;
  } else {
    // 'correct' or 'easy'
    reps += 1;
    if (reps === 1) intervalDays = quality === 'easy' ? 4 : 2;
    else if (reps === 2) intervalDays = quality === 'easy' ? 10 : 6;
    else intervalDays = Math.min(90, Math.round(intervalDays * ease));
    ease = Math.min(3.0, +(ease + (quality === 'easy' ? 0.15 : 0.05)).toFixed(2));
    nextDueAt = now + intervalDays * DAY_MS;
  }

  userProgress.srsMap[qId] = {
    intervalDays: intervalDays,
    easeFactor: ease,
    reps: reps,
    lapses: lapses,
    lastReviewAt: now,
    nextDueAt: nextDueAt
  };
  recordStudyActivityDate();
}

function isQuestionSrsDue(qId, qObj) {
  const now = Date.now();
  const srs = userProgress.srsMap && userProgress.srsMap[qId];
  if (srs) {
    // Câu bị đánh dấu hard/wrong trong vòng 10 phút tới hoặc đã đến hạn nextDueAt <= now
    return (srs.intervalDays === 0) || (Number(srs.nextDueAt) <= now);
  }
  // Tương thích ngược: câu từng trả lời sai hoặc thẻ đánh dấu 'hard' trước khi có srsMap cũng cần ôn hôm nay
  const hasAns = userProgress.answers && userProgress.answers.hasOwnProperty(qId);
  if (hasAns && qObj && userProgress.answers[qId] !== qObj.correct_idx) return true;
  if (userProgress.flashcards && userProgress.flashcards[qId] === 'hard') return true;
  return false;
}

function getDueSrsCount(pool) {
  const list = Array.isArray(pool) ? pool : QUESTIONS_BANK;
  let c = 0;
  for (let i = 0; i < list.length; i++) {
    if (isQuestionSrsDue(list[i].id, list[i])) c++;
  }
  return c;
}

function formatSrsNextDueLabel(qId) {
  const srs = userProgress.srsMap && userProgress.srsMap[qId];
  if (!srs) return 'Chưa lên lịch SRS';
  const diffMs = (Number(srs.nextDueAt) || 0) - Date.now();
  if (srs.intervalDays === 0 || diffMs <= 0) return '🔥 Đến hạn ôn ngay';
  const diffHours = Math.round(diffMs / (60 * 60 * 1000));
  if (diffHours < 24) return '⏰ Ôn lại sau ' + Math.max(1, diffHours) + ' giờ';
  const diffDays = Math.max(1, Math.round(diffMs / (24 * 60 * 60 * 1000)));
  return '📅 Hẹn ôn sau ' + diffDays + ' ngày (Chuỗi ' + (srs.reps || 0) + ')';
}

// =========================================================================
// v2.4.0 STRUCTURED MEDICAL TEXT FORMATTER & REFERENCE RENDERER
// =========================================================================

function applyInlineMarkdownSafe(htmlStr) {
  // Chỉ xử lý **in đậm** và *in nghiêng* ở các đoạn văn bản ngoài thẻ HTML (<mark ...>)
  const parts = String(htmlStr || '').split(/(<[^>]+>)/g);
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith('<')) continue;
    let t = parts[i];
    t = t.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/(^|[\s(„"'])(\*(?!\s)([^*\n]+?)(?<!\s)\*)(?=[\s.,;:!?)"']|$)/g, '$1<em>$3</em>');
    parts[i] = t;
  }
  return parts.join('');
}

function renderSingleMedicalLine(lineText, qId) {
  const highlighted = (qId && typeof renderTextWithDocHighlights === 'function')
    ? renderTextWithDocHighlights(lineText, qId)
    : escapeHtml(lineText);
  return applyInlineMarkdownSafe(highlighted);
}

function isMedicalSectionHeadingLine(trimmed) {
  if (!trimmed || trimmed.length > 165) return false;
  if (/^(📖|🔍|🛠️|⚠️|📌|✅|💡|🔬|📋|🎯)\s*/.test(trimmed)) return true;
  if (/^[•\-–—]\s*(Phân tích|Ghi chú|Lưu ý|Đính chính|Tóm tắt|Cơ chế|Chẩn đoán|Điều trị|Kết luận)[^:]{0,65}:\s*$/i.test(trimmed)) return true;
  if (/^[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ0-9\s/()&\-–—]{6,110}:$/.test(trimmed)) return true;
  return false;
}

function renderFormattedMedicalText(rawText, qId, opts) {
  const str = String(rawText || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  if (!str) return '';
  opts = opts || {};

  const hasMultiline = str.includes('\n');
  if (opts.inlineOnly && !hasMultiline) {
    return renderSingleMedicalLine(str, qId);
  }

  const lines = str.split('\n');
  let html = '';
  let listType = null; // 'ul' | 'ol'

  const closeList = function () {
    if (listType === 'ul') html += '</ul>';
    else if (listType === 'ol') html += '</ol>';
    listType = null;
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    if (opts.structured !== false && isMedicalSectionHeadingLine(trimmed)) {
      closeList();
      html += '<div class="exp-section-heading">' + renderSingleMedicalLine(trimmed, qId) + '</div>';
      continue;
    }

    const bulletMatch = trimmed.match(/^([-•*+–—])\s+(.+)$/);
    if (bulletMatch) {
      if (listType !== 'ul') {
        closeList();
        html += '<ul class="exp-bullet-list">';
        listType = 'ul';
      }
      html += '<li>' + renderSingleMedicalLine(bulletMatch[2], qId) + '</li>';
      continue;
    }

    const orderedMatch = trimmed.match(/^(\d+)[.)]\s+(.+)$/);
    if (orderedMatch && lines.length > 1) {
      if (listType !== 'ol') {
        closeList();
        const startNum = parseInt(orderedMatch[1], 10);
        html += '<ol class="exp-ordered-list"' + (startNum > 1 ? (' start="' + startNum + '"') : '') + '>';
        listType = 'ol';
      }
      html += '<li>' + renderSingleMedicalLine(orderedMatch[2], qId) + '</li>';
      continue;
    }

    closeList();
    html += '<p class="exp-paragraph">' + renderSingleMedicalLine(trimmed, qId) + '</p>';
  }

  closeList();
  const darkCls = opts.darkSurface ? ' exp-dark-surface' : '';
  return '<div class="exp-rich-body' + darkCls + '">' + html + '</div>';
}

function extractBriefExplanation(rawExp) {
  const str = String(rawExp || '').replace(/\r\n/g, '\n').trim();
  if (!str) return '';
  // Cắt bỏ phần phân tích phương án nhiễu / ghi chú hiệu đính phía sau để giữ phần giải thích cốt lõi
  const cutMarkers = [
    '\n• Phân tích các phương án',
    '\n🔍 PHÂN TÍCH',
    '\n🛠️ HIỆU ĐÍNH',
    '\n• Ghi chú hiệu đính',
    '\n• Ghi chú tài liệu gốc'
  ];
  let core = str;
  for (let i = 0; i < cutMarkers.length; i++) {
    const idx = core.indexOf(cutMarkers[i]);
    if (idx > 25) core = core.slice(0, idx);
  }
  // Bỏ dòng tiêu đề chung "📖 GIẢI THÍCH CHI TIẾT..." ở đầu nếu ngay sau đó có nội dung
  const lines = core.split('\n').map(l => l.trim()).filter(Boolean);
  if (lines.length > 1 && isMedicalSectionHeadingLine(lines[0])) {
    lines.shift();
  }
  const joined = lines.join(' ').replace(/\s+/g, ' ').trim();
  if (joined.length <= 280) return joined;
  // Cắt gọn ở dấu chấm câu gần nhất trong khoảng 160..300 ký tự
  const dotIdx = joined.indexOf('. ', 160);
  if (dotIdx !== -1 && dotIdx <= 320) {
    return joined.slice(0, dotIdx + 1);
  }
  return joined.slice(0, 275).trim() + '…';
}

function renderQuestionRefHtml(q) {
  const fallbackLabel = (typeof activeCourseObj !== 'undefined' && activeCourseObj && activeCourseObj.defaultRefLabel)
    ? activeCourseObj.defaultRefLabel
    : 'Giáo trình Đại học Y Hà Nội & Hướng dẫn Bộ Y tế';
  const label = (q && q.ref_label && String(q.ref_label).trim() && String(q.ref_label).trim() !== 'undefined')
    ? String(q.ref_label).trim()
    : fallbackLabel;
  const url = (q && q.ref_url && /^https?:\/\//i.test(String(q.ref_url).trim()))
    ? String(q.ref_url).trim()
    : '';
  if (url) {
    return '📖 Căn cứ: <a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" class="underline font-semibold hover:text-teal-950">' + escapeHtml(label) + '</a>';
  }
  return '📖 Căn cứ: <span class="font-semibold">' + escapeHtml(label) + '</span>';
}


