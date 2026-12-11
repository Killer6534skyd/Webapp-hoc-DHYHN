let examReviewFullExpanded = {};

function updateExamPresetSettings() {
  const preset = document.getElementById('examPresetSelect').value;
  const topicWrap = document.getElementById('examTopicWrapper');
  const crossWrap = document.getElementById('examCrossCourseWrapper');
  const timeInput = document.getElementById('examTimeMinutes');
  if (topicWrap) {
    if (preset === 'topic') topicWrap.classList.remove('hidden');
    else topicWrap.classList.add('hidden');
  }
  if (crossWrap) {
    if (preset === 'cross_course') {
      crossWrap.classList.remove('hidden');
      renderCrossCourseExamSelector();
    } else {
      crossWrap.classList.add('hidden');
    }
  }
  const presetTimes = { standard37: 30, quick20: 15, adaptive_weakness: 25, part1: 30, part2: 45, part3: 25, part4: 20, part5: 55, topic: 20, wrong_only: 25, cross_course: 45, full160: 90 };
  if (presetTimes[preset] && timeInput) timeInput.value = presetTimes[preset];
}

function renderCrossCourseExamSelector() {
  const listEl = document.getElementById('examCrossCourseCheckboxList');
  if (!listEl || typeof COURSE_BANKS_DATA === 'undefined') return;
  const prevChecked = new Set(Array.from(listEl.querySelectorAll('input[type="checkbox"]:checked')).map(el => el.value));
  const courses = Object.values(COURSE_BANKS_DATA).filter(c => Array.isArray(c.questions) && c.questions.length > 0);
  const byYear = {};
  courses.forEach(c => {
    const yr = c.year || 'Khác';
    if (!byYear[yr]) byYear[yr] = [];
    byYear[yr].push(c);
  });
  const orderedYears = Object.keys(byYear).sort();
  listEl.innerHTML = orderedYears.map(yr =>
    '<div class="space-y-1.5">' +
      '<div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">Năm ' + escapeHtml(yr) + ' (' + byYear[yr].length + ' môn)</div>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">' +
        byYear[yr].map(c => {
          const isChecked = prevChecked.size > 0
            ? prevChecked.has(c.id)
            : (activeCourseObj && c.year === activeCourseObj.year);
          return '<label class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:border-teal-300 cursor-pointer text-xs">' +
            '<input type="checkbox" name="crossCoursePick" value="' + escapeHtml(c.id) + '" data-year="' + escapeHtml(c.year) + '" ' + (isChecked ? 'checked' : '') + ' class="rounded text-teal-700 w-3.5 h-3.5 shrink-0" />' +
            '<span class="truncate font-semibold text-slate-800">' + escapeHtml(c.icon || '📘') + ' ' + escapeHtml(c.shortName || c.subjectName) + '</span>' +
            '<span class="ml-auto text-[10px] font-mono text-slate-500 shrink-0">' + c.questions.length + 'c</span>' +
          '</label>';
        }).join('') +
      '</div>' +
    '</div>'
  ).join('');
}

function selectCrossCourseQuickGroup(groupKey) {
  const listEl = document.getElementById('examCrossCourseCheckboxList');
  if (!listEl) return;
  const boxes = Array.from(listEl.querySelectorAll('input[name="crossCoursePick"]'));
  boxes.forEach(cb => {
    const cid = cb.value;
    const yr = cb.getAttribute('data-year');
    if (groupKey === 'none') cb.checked = false;
    else if (groupKey === 'all') cb.checked = true;
    else if (groupKey === 'Y1') cb.checked = (yr === 'Y1');
    else if (groupKey === 'Y3') cb.checked = (yr === 'Y3');
    else if (groupKey === 'Y5') cb.checked = (yr === 'Y5');
    else if (groupKey === 's312') cb.checked = cid.startsWith('s312_');
  });
}

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
  }
  return copy;
}

/**
 * Xây dựng bộ câu hỏi thi thử đảm bảo GIỮ NGUYÊN CỤM CASE THÂN CHUNG liền kề nhau
 * (không bao giờ cắt rời hoặc xé lẻ các tiểu câu thuộc cùng 1 bệnh án).
 */
function buildExamPoolPreservingClusters(sourcePool, targetCount, doShuffle) {
  if (!Array.isArray(sourcePool) || sourcePool.length === 0) return [];
  const units = [];
  const clusterMap = {};
  const addedClusters = new Set();

  sourcePool.forEach(q => {
    if (q.stem_id && q.stem_total > 1) {
      if (!clusterMap[q.stem_id]) clusterMap[q.stem_id] = [];
      clusterMap[q.stem_id].push(q);
    }
  });

  sourcePool.forEach(q => {
    if (q.stem_id && clusterMap[q.stem_id] && clusterMap[q.stem_id].length > 1) {
      if (!addedClusters.has(q.stem_id)) {
        addedClusters.add(q.stem_id);
        const grp = clusterMap[q.stem_id].slice().sort((a, b) => (a.stem_index || 0) - (b.stem_index || 0));
        units.push(grp);
      }
    } else {
      units.push([q]);
    }
  });

  const orderedUnits = doShuffle ? shuffleArray(units) : units;
  if (!targetCount || targetCount >= sourcePool.length) {
    return orderedUnits.reduce((acc, u) => acc.concat(u), []);
  }

  const picked = [];
  const deferredSingles = [];
  for (let i = 0; i < orderedUnits.length; i++) {
    const u = orderedUnits[i];
    if (picked.length >= targetCount) break;
    if (picked.length + u.length <= targetCount) {
      picked.push.apply(picked, u);
    } else if (u.length === 1) {
      deferredSingles.push(u[0]);
    } else if (picked.length + u.length <= targetCount + 2 && (targetCount - picked.length) >= 2) {
      // Giữ nguyên cụm Case nhỏ nếu chỉ vượt tối đa 1-2 câu
      picked.push.apply(picked, u);
      break;
    }
  }
  // Bổ sung câu lẻ nếu vẫn còn thiếu ít hơn targetCount
  if (picked.length < targetCount) {
    const pickedIds = new Set(picked.map(x => x.id));
    for (let i = 0; i < orderedUnits.length && picked.length < targetCount; i++) {
      const u = orderedUnits[i];
      if (u.length === 1 && !pickedIds.has(u[0].id)) {
        picked.push(u[0]);
        pickedIds.add(u[0].id);
      }
    }
  }
  return picked;
}

function buildCrossCourseQuestionsPool(courseIds, targetCount) {
  const combined = [];
  courseIds.forEach(cid => {
    const cObj = COURSE_BANKS_DATA[cid];
    if (!cObj) return;
    hydrateCourseData(cObj);
    const clusters = cObj.clusters || {};
    const stemLookup = {};
    Object.keys(clusters).forEach(clId => {
      const cl = clusters[clId];
      if (cl && Array.isArray(cl.qIds)) {
        cl.qIds.forEach(qid => { stemLookup[qid] = cl; });
      }
    });
    (cObj.questions || []).forEach(orig => {
      const q = cloneQuestionFast(orig);
      const uniqueId = cid + '::' + q.id;
      q._origId = q.id;
      q._sourceCourseId = cid;
      q._sourceCourseName = cObj.shortName || cObj.subjectName;
      q._sourceYear = cObj.year || '';
      q.id = uniqueId;
      const cl = stemLookup[orig.id];
      if (cl && cl.qIds.length > 1) {
        q.stem_id = cid + '::' + cl.id;
        q.stem_title = cl.title || cl.id;
        q.stem_vignette = cl.vignette || '';
        q.stem_siblings = cl.qIds.map(sid => cid + '::' + sid);
        q.stem_index = cl.qIds.indexOf(orig.id) + 1;
        q.stem_total = cl.qIds.length;
      } else {
        q.stem_id = '';
        q.stem_title = '';
        q.stem_vignette = '';
        q.stem_siblings = [];
        q.stem_index = 0;
        q.stem_total = 0;
      }
      combined.push(q);
    });
  });
  return buildExamPoolPreservingClusters(combined, targetCount, true);
}

function buildAdaptiveWeaknessPool(targetCount) {
  if (!Array.isArray(QUESTIONS_BANK) || QUESTIONS_BANK.length === 0) return [];
  const topicPerf = {};
  QUESTIONS_BANK.forEach(q => {
    if (!topicPerf[q.topic]) topicPerf[q.topic] = { done: 0, corr: 0 };
    if (userProgress.answers.hasOwnProperty(q.id)) {
      topicPerf[q.topic].done++;
      if (userProgress.answers[q.id] === q.correct_idx) topicPerf[q.topic].corr++;
    }
  });

  const units = [];
  const clusterMap = {};
  QUESTIONS_BANK.forEach(q => {
    const hasAns = userProgress.answers.hasOwnProperty(q.id);
    const isWrong = hasAns && userProgress.answers[q.id] !== q.correct_idx;
    const tp = topicPerf[q.topic];
    const tpAcc = (tp && tp.done > 0) ? Math.round((tp.corr / tp.done) * 100) : 65;

    let weight = 4;
    if (isWrong) weight += 60;
    if (isQuestionSrsDue(q.id, q)) weight += 40;
    if (tpAcc < 80) weight += Math.round((80 - tpAcc) * 0.6);
    if (q.is_trap) weight += 18;
    if (userProgress.bookmarks && userProgress.bookmarks[q.id]) weight += 15;
    if (!hasAns) weight += 14;
    if (userProgress.errorTags && userProgress.errorTags[q.id]) weight += 22;
    weight += Math.random() * 14;

    const cKey = (q.stem_id && q.stem_total > 1) ? q.stem_id : '';
    if (cKey) {
      if (!clusterMap[cKey]) {
        clusterMap[cKey] = { qs: [], weight: 0 };
        units.push(clusterMap[cKey]);
      }
      clusterMap[cKey].qs.push(q);
      clusterMap[cKey].weight = Math.max(clusterMap[cKey].weight, weight);
    } else {
      units.push({ qs: [q], weight: weight });
    }
  });

  units.sort((a, b) => b.weight - a.weight);
  const picked = [];
  const limit = Math.min(QUESTIONS_BANK.length, Math.max(10, targetCount || 30));
  for (let i = 0; i < units.length; i++) {
    const u = units[i].qs;
    if (picked.length >= limit) break;
    if (u.length > 1) u.sort((a, b) => (a.stem_index || a.num || 0) - (b.stem_index || b.num || 0));
    if (u.length > 1 && picked.length > 0 && picked.length + u.length > limit + 2) continue;
    u.forEach(q => picked.push(q));
  }
  return picked;
}

function startExamSession(customQuestions, customTitle, customMinutes) {
  let pool = [];
  let title = '';
  let isCrossCourse = false;
  const shuffle = document.getElementById('examShuffleToggle').checked;
  const shuffleOptsEl = document.getElementById('examShuffleOptionsToggle');
  const shuffleOptions = shuffleOptsEl ? !!shuffleOptsEl.checked : false;
  const allowHints = document.getElementById('examAllowHintToggle').checked;
  let minutes = parseInt(document.getElementById('examTimeMinutes').value, 10) || 30;

  if (Array.isArray(customQuestions) && customQuestions.length > 0) {
    pool = customQuestions.slice();
    title = customTitle || 'Đề ôn tập lại câu sai';
    minutes = customMinutes || Math.max(10, Math.ceil(pool.length * 0.8));
    isCrossCourse = pool.some(q => !!q._sourceCourseId);
  } else {
    const preset = document.getElementById('examPresetSelect').value;
    const stdCount = (activeCourseObj && activeCourseObj.defaultExamCount) || 40;
    if (preset === 'cross_course') {
      const checkedIds = Array.from(document.querySelectorAll('input[name="crossCoursePick"]:checked')).map(el => el.value);
      if (checkedIds.length === 0) {
        showToast('⚠️ Vui lòng chọn ít nhất 1 học phần để tạo đề Liên môn!');
        return;
      }
      const countInp = document.getElementById('examCrossCourseCount');
      const targetCnt = Math.max(10, Math.min(200, parseInt(countInp ? countInp.value : '60', 10) || 60));
      pool = buildCrossCourseQuestionsPool(checkedIds, targetCnt);
      isCrossCourse = true;
      title = 'Đề Liên môn (' + checkedIds.length + ' học phần • ' + pool.length + ' câu)';
    } else if (preset === 'adaptive_weakness') {
      pool = buildAdaptiveWeaknessPool(Math.min(35, stdCount));
      title = '⚡ Đề Thích ứng Theo Điểm yếu (' + pool.length + ' câu)';
    } else if (preset === 'standard37') {
      pool = buildExamPoolPreservingClusters(QUESTIONS_BANK, stdCount, true);
      title = 'Đề thi chuẩn ' + (activeCourseObj ? activeCourseObj.shortName : 'ĐHYHN') + ' (' + pool.length + ' câu)';
    } else if (preset === 'quick20') {
      pool = buildExamPoolPreservingClusters(QUESTIONS_BANK, 20, true);
      title = 'Đề phản xạ nhanh (' + pool.length + ' câu)';
    } else if (preset.startsWith('part_')) {
      const pName = preset.replace('part_', '');
      const filtered = QUESTIONS_BANK.filter(q => q.part === pName);
      pool = buildExamPoolPreservingClusters(filtered, 0, shuffle);
      title = 'Đề ' + ((activeCourseObj && activeCourseObj.partNames && activeCourseObj.partNames[pName]) || pName);
    } else if (preset === 'part1') { pool = buildExamPoolPreservingClusters(QUESTIONS_BANK.filter(q => q.part === 'Phần I'), 0, shuffle); title = 'Đề Phần I'; }
    else if (preset === 'part2') { pool = buildExamPoolPreservingClusters(QUESTIONS_BANK.filter(q => q.part === 'Phần II'), 0, shuffle); title = 'Đề Phần II'; }
    else if (preset === 'part3') { pool = buildExamPoolPreservingClusters(QUESTIONS_BANK.filter(q => q.part === 'Phần III'), 0, shuffle); title = 'Đề Phần III'; }
    else if (preset === 'part4') { pool = buildExamPoolPreservingClusters(QUESTIONS_BANK.filter(q => q.part === 'Phần IV'), 0, shuffle); title = 'Đề Phần IV'; }
    else if (preset === 'part5') { pool = buildExamPoolPreservingClusters(QUESTIONS_BANK.filter(q => q.part === 'Phần V'), 0, shuffle); title = 'Đề Phần V'; }
    else if (preset === 'topic') {
      const tp = document.getElementById('examTopicSelect').value;
      pool = buildExamPoolPreservingClusters(QUESTIONS_BANK.filter(q => q.topic === tp), 0, shuffle);
      title = 'Đề Chuyên đề: ' + tp;
    } else if (preset === 'wrong_only') {
      let filtered = QUESTIONS_BANK.filter(q => {
        const hasAns = userProgress.answers.hasOwnProperty(q.id);
        const isWrong = hasAns && userProgress.answers[q.id] !== q.correct_idx;
        return isWrong || !!userProgress.bookmarks[q.id] || q.is_trap || isQuestionSrsDue(q.id, q);
      });
      if (filtered.length === 0) filtered = QUESTIONS_BANK.filter(q => q.is_trap);
      pool = buildExamPoolPreservingClusters(filtered, 0, shuffle);
      title = 'Đề Ôn tập Câu sai, SRS, Đánh dấu ⭐ & Bẫy lâm sàng';
    } else {
      pool = buildExamPoolPreservingClusters(QUESTIONS_BANK, 0, shuffle);
      title = 'Đề Tổng hợp Toàn bộ Ngân hàng';
    }
  }

  if (pool.length === 0) {
    showToast('⚠️ Không có câu hỏi nào phù hợp để bắt đầu bài thi!');
    return;
  }

  const optionOrders = {};
  if (shuffleOptions) {
    pool.forEach(q => {
      if (canShuffleQuestionOptions(q)) {
        optionOrders[q.id] = buildOptionPermutation(q);
      }
    });
  }

  const tutorMode = !!(document.getElementById('examTutorModeToggle') && document.getElementById('examTutorModeToggle').checked);
  const strictNoBack = !!(document.getElementById('examStrictNoBackToggle') && document.getElementById('examStrictNoBackToggle').checked);
  const blockSize = parseInt((document.getElementById('examBlockSizeSelect') && document.getElementById('examBlockSizeSelect').value) || '0', 10) || 0;

  if (examState.timerId) clearInterval(examState.timerId);
  examReviewFullExpanded = {};
  const durationSec = Math.max(60, minutes * 60);
  examState = {
    active: true, paused: false, submitted: false, title: title, questions: pool,
    currentIndex: 0, userAnswers: {}, flagged: {}, hintsShown: {}, eliminated: {},
    confidence: {}, questionTimeSec: {}, examHighlights: {}, optionOrders: optionOrders, shuffleOptions: shuffleOptions,
    allowHints: allowHints, tutorMode: tutorMode, strictNoBack: strictNoBack, blockSize: blockSize, isCrossCourse: isCrossCourse,
    durationSec: durationSec, remainingSec: durationSec, elapsedSec: 0, timerId: null, reviewFilter: 'all'
  };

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
  if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
}

function startExamCountdown() {
  if (examState.timerId) clearInterval(examState.timerId);
  updateExamTimerUI();
  examState.timerId = setInterval(() => {
    if (!examState.active || examState.paused || examState.submitted) return;
    examState.remainingSec--;
    examState.elapsedSec++;
    const curQ = examState.questions[examState.currentIndex];
    if (curQ) {
      if (!examState.questionTimeSec) examState.questionTimeSec = {};
      examState.questionTimeSec[curQ.id] = (examState.questionTimeSec[curQ.id] || 0) + 1;
      const qSecEl = document.getElementById('examActiveQTimer');
      if (qSecEl) qSecEl.textContent = '⏱ ' + examState.questionTimeSec[curQ.id] + 's';
    }
    if (examState.elapsedSec % 5 === 0 && typeof saveExamRecoveryDraft === 'function') {
      saveExamRecoveryDraft();
    }
    updateExamTimerUI();
    if (examState.remainingSec <= 0) {
      clearInterval(examState.timerId);
      finalizeExamSubmission(true);
    }
  }, 1000);
}

function updateExamTimerUI() {
  const timerText = document.getElementById('examTimerText');
  const badge = document.getElementById('examClockBadge');
  if (timerText) timerText.textContent = formatTime(examState.remainingSec);
  if (badge) {
    badge.className = (examState.remainingSec <= 120)
      ? 'px-3 py-1.5 rounded-lg bg-rose-100 border border-rose-300 text-rose-800 font-mono text-base font-bold flex items-center gap-1.5 animate-pulse'
      : 'px-3 py-1.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-900 font-mono text-base font-bold flex items-center gap-1.5';
  }
}

function togglePauseExam() {
  if (!examState.active || examState.submitted) return;
  examState.paused = !examState.paused;
  const btn = document.getElementById('btnPauseExam');
  const overlay = document.getElementById('examPausedOverlay');
  const card = document.getElementById('examQuestionCard');
  if (examState.paused) {
    btn.textContent = '▶️ Tiếp tục';
    overlay.classList.remove('hidden');
    card.classList.add('hidden');
  } else {
    btn.textContent = '⏸️ Tạm dừng';
    overlay.classList.add('hidden');
    card.classList.remove('hidden');
  }
  if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
}

function setExamConfidence(level) {
  if (!examState.active || examState.paused || examState.submitted) return;
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  if (!examState.confidence) examState.confidence = {};
  if (examState.confidence[q.id] === level) delete examState.confidence[q.id];
  else examState.confidence[q.id] = level;
  renderExamActiveQuestion();
  if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
}

function toggleExamOptionEliminate(e, optionIdx) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (!examState.active || examState.paused || examState.submitted) return;
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  if (!examState.eliminated) examState.eliminated = {};
  if (!examState.eliminated[q.id]) examState.eliminated[q.id] = {};
  if (examState.eliminated[q.id][optionIdx]) {
    delete examState.eliminated[q.id][optionIdx];
  } else {
    examState.eliminated[q.id][optionIdx] = true;
  }
  renderExamActiveQuestion();
  if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
}

function getExamDisplayOptionOrder(q) {
  if (!q || !Array.isArray(q.options)) return [];
  if (examState.optionOrders && Array.isArray(examState.optionOrders[q.id]) && examState.optionOrders[q.id].length === q.options.length) {
    return examState.optionOrders[q.id];
  }
  return q.options.map((_, i) => i);
}

function renderExamActiveQuestion() {
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  document.getElementById('examCurrentIndexLabel').textContent = String(examState.currentIndex + 1);
  const selected = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
  const isFlagged = !!examState.flagged[q.id];
  const hintVisible = !!examState.hintsShown[q.id];
  const elimMap = (examState.eliminated && examState.eliminated[q.id]) ? examState.eliminated[q.id] : {};
  const conf = (examState.confidence && examState.confidence[q.id]) || '';
  const qSec = (examState.questionTimeSec && examState.questionTimeSec[q.id]) || 0;

  const flagBtn = document.getElementById('btnExamFlag');
  if (flagBtn) flagBtn.textContent = isFlagged ? '🚩 Bỏ cờ câu này' : '🚩 Đặt cờ xem lại';

  const prevBtn = document.getElementById('btnExamPrev');
  const nextBtn = document.getElementById('btnExamNext');
  const tutorReveal = !!(examState.tutorMode && selected !== null);
  if (prevBtn) prevBtn.disabled = examState.currentIndex === 0 || !!examState.strictNoBack;
  if (nextBtn) nextBtn.textContent = examState.currentIndex === examState.questions.length - 1 ? 'Nộp bài →' : 'Câu tiếp theo →';

  const displayOrder = getExamDisplayOptionOrder(q);
  const isShuffled = !!(examState.optionOrders && examState.optionOrders[q.id]);

  const optsHtml = displayOrder.map((origIdx, dispIdx) => {
    const optText = isShuffled ? relabelOptionPrefix(q.options[origIdx], dispIdx) : q.options[origIdx];
    const isChosen = selected === origIdx;
    const isElim = !!elimMap[origIdx];
    let cls = isChosen
      ? 'border-teal-600 bg-teal-50/90 text-teal-950 font-semibold ring-2 ring-teal-500/25'
      : 'border-slate-200 bg-slate-50/60 hover:bg-slate-100 text-slate-800';
    let badgeCls = isChosen ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-600 border-slate-300';
    let badgeTxt = String(dispIdx + 1);
    if (tutorReveal) {
      if (origIdx === q.correct_idx) {
        cls = 'border-emerald-500 bg-emerald-50/90 text-emerald-950 font-semibold ring-2 ring-emerald-500/30';
        badgeCls = 'bg-emerald-600 text-white border-emerald-600';
        badgeTxt = '✓';
      } else if (isChosen) {
        cls = 'border-rose-400 bg-rose-50 text-rose-900 line-through';
        badgeCls = 'bg-rose-600 text-white border-rose-600';
        badgeTxt = '✗';
      }
    }
    return '<div class="flex items-stretch gap-1.5">' +
      '<button type="button" onclick="selectExamOption(' + origIdx + ')" oncontextmenu="toggleExamOptionEliminate(event, ' + origIdx + ')" title="Nhấn để chọn • Chuột phải để gạch bỏ phương án nhiễu" class="flex-1 text-left px-4 py-3 rounded-xl border transition flex items-start gap-3 text-[13.5px] sm:text-[14.5px] study-scalable-text ' + cls + (isElim ? ' exam-opt-eliminated' : '') + '">' +
        '<span class="w-6 h-6 rounded-lg border flex items-center justify-center text-xs font-bold font-mono shrink-0 ' + badgeCls + '">' + badgeTxt + '</span>' +
        '<span class="flex-1 leading-relaxed pt-0.5">' + renderFormattedMedicalText(optText, null, { inlineOnly: true }) + '</span>' +
      '</button>' +
      '<button type="button" onclick="toggleExamOptionEliminate(event, ' + origIdx + ')" class="px-2.5 rounded-xl border text-xs font-bold transition shrink-0 ' + (isElim ? 'bg-slate-800 text-white border-slate-800' : 'bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border-slate-200') + '" title="' + (isElim ? 'Khôi phục phương án này' : 'Gạch bỏ phương án nhiễu (Chuột phải)') + '">' + (isElim ? '↺' : '✕') + '</button>' +
    '</div>';
  }).join('');

  const tutorExpHtml = tutorReveal
    ? '<div class="p-3.5 rounded-xl border text-xs sm:text-sm space-y-2 study-scalable-text ' + (selected === q.correct_idx ? 'bg-emerald-50/80 border-emerald-300' : 'bg-rose-50/70 border-rose-300') + '">' +
        '<div class="font-extrabold ' + (selected === q.correct_idx ? 'text-emerald-900' : 'text-rose-900') + '">' + (selected === q.correct_idx ? '🎓 Chế độ Gia sư: Chính xác!' : '🎓 Chế độ Gia sư: Chưa chính xác!') + ' → Đáp án chuẩn: ' + renderFormattedMedicalText(q.ans || (q.options && q.options[q.correct_idx]) || '', null, { inlineOnly: true }) + '</div>' +
        (q.is_trap && q.trap_note ? '<div class="rounded-lg bg-amber-50 border border-amber-300 px-3 py-2 text-xs text-amber-950"><strong>⚠️ Bẫy lâm sàng:</strong> ' + renderFormattedMedicalText(q.trap_note, null, { structured: true }) + '</div>' : '') +
        '<div class="text-slate-700 leading-relaxed">' + renderFormattedMedicalText(q.exp, null, { structured: true }) + '</div>' +
      '</div>'
    : '';

  const confBarHtml =
    '<div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">' +
      '<div class="flex flex-wrap items-center gap-1.5 text-[11px]">' +
        '<span class="font-bold text-slate-500">🎯 Mức tự tin:</span>' +
        '<button type="button" onclick="setExamConfidence(\'sure\')" class="px-2.5 py-1 rounded-full border font-bold transition ' + (conf === 'sure' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-emerald-800 border-emerald-200 hover:bg-emerald-50') + '">🟢 Chắc chắn</button>' +
        '<button type="button" onclick="setExamConfidence(\'unsure\')" class="px-2.5 py-1 rounded-full border font-bold transition ' + (conf === 'unsure' ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-amber-800 border-amber-200 hover:bg-amber-50') + '">🟡 Phân vân</button>' +
        '<button type="button" onclick="setExamConfidence(\'guess\')" class="px-2.5 py-1 rounded-full border font-bold transition ' + (conf === 'guess' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-rose-800 border-rose-200 hover:bg-rose-50') + '">🔴 Đoán mò</button>' +
      '</div>' +
      '<div class="flex items-center gap-1.5">' +
        '<button type="button" onclick="highlightSelectedExamText()" class="px-2.5 py-1 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-[11px] font-bold transition" title="Bôi đen chữ trong đề rồi bấm để đánh dấu vàng dữ kiện">🖍️ Bôi vàng đề</button>' +
        ((examState.examHighlights && examState.examHighlights[q.id] && examState.examHighlights[q.id].length > 0) ? '<button type="button" onclick="clearExamQuestionHighlights()" class="px-2 py-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-500 text-[11px] font-semibold" title="Xóa bôi vàng câu này">🧹</button>' : '') +
        '<button type="button" onclick="openShareExamChallengeModal()" class="px-2.5 py-1 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-[11px] font-bold transition" title="Tạo mã chia sẻ đúng bộ đề này cho bạn học">🤝 Mã Đề Nhóm</button>' +
      '</div>' +
    '</div>';

  const hintBtnHtml = examState.allowHints
    ? '<div class="pt-1"><button type="button" onclick="toggleExamQuestionHint()" class="px-3 py-1.5 rounded-lg border border-amber-200 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold transition">' + (hintVisible ? 'Ẩn gợi ý lâm sàng' : '💡 Xem gợi ý lâm sàng') + '</button>' + (hintVisible ? '<div class="mt-2 rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950 study-scalable-text">' + renderFormattedMedicalText(q.hint, null, { structured: true }) + '</div>' : '') + '</div>'
    : '';

  const courseTag = q._sourceCourseName
    ? '<span class="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-xs font-bold">📘 ' + escapeHtml(q._sourceCourseName) + '</span>'
    : '';
  const blockBadge = examState.blockSize > 0
    ? '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold">🧱 Block ' + (Math.floor(examState.currentIndex / examState.blockSize) + 1) + '</span>'
    : '';

  const stemBannerHtml = renderQuestionStemBanner(q, 'exam');
  const mediaHtml = renderQuestionMediaGallery(q, false);
  const qTextRendered = typeof renderExamTextWithTempHighlights === 'function'
    ? renderExamTextWithTempHighlights(q.q, q.id)
    : renderFormattedMedicalText(q.q, null, { inlineOnly: true });

  document.getElementById('examQuestionCard').innerHTML =
    stemBannerHtml +
    '<div class="flex items-center justify-between gap-2 flex-wrap">' +
      '<div class="flex items-center gap-1.5 flex-wrap">' +
        '<span class="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-bold font-mono">Câu ' + (examState.currentIndex + 1) + '</span>' +
        blockBadge +
        (examState.tutorMode ? '<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">🎓 Gia sư</span>' : '') +
        (examState.strictNoBack ? '<span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold">🔒 Khóa câu trước</span>' : '') +
        courseTag +
        '<span class="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">' + escapeHtml(q.topic) + '</span>' +
        '<span class="px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200 text-xs font-semibold">' + escapeHtml(q.part) + '</span>' +
        (isShuffled ? '<span class="px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200 text-[10px] font-bold" title="Phương án đã trộn ngẫu nhiên">🔀</span>' : '') +
      '</div>' +
      '<div class="flex items-center gap-1.5">' +
        '<span id="examActiveQTimer" class="px-2 py-0.5 rounded-md bg-slate-100 border border-slate-200 text-slate-600 font-mono text-[11px] font-bold" title="Thời gian phản xạ câu này">⏱ ' + qSec + 's</span>' +
        (isFlagged ? '<span class="text-xs font-semibold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">🚩 Đang đặt cờ</span>' : '') +
      '</div>' +
    '</div>' +
    '<div class="text-[15px] sm:text-base font-bold text-slate-900 leading-relaxed study-scalable-text">' + qTextRendered + '</div>' +
    mediaHtml +
    '<div class="space-y-2.5 pt-1">' + optsHtml + '</div>' +
    tutorExpHtml +
    confBarHtml +
    hintBtnHtml;
}

function jumpToExamQuestionById(qId) {
  if (!examState.active || examState.paused) return;
  const idx = examState.questions.findIndex(x => x.id === qId);
  if (idx !== -1) jumpToExamQuestion(idx);
}

function selectExamOption(optionIdx) {
  if (!examState.active || examState.paused || examState.submitted) return;
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  examState.userAnswers[q.id] = optionIdx;
  if (examState.eliminated && examState.eliminated[q.id]) {
    delete examState.eliminated[q.id][optionIdx];
  }
  renderExamActiveQuestion();
  renderExamPalette();
  if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
}

function toggleExamQuestionHint() {
  if (!examState.active || examState.paused) return;
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  examState.hintsShown[q.id] = !examState.hintsShown[q.id];
  renderExamActiveQuestion();
}

function toggleExamFlagCurrent() {
  if (!examState.active || examState.paused) return;
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  examState.flagged[q.id] = !examState.flagged[q.id];
  renderExamActiveQuestion();
  renderExamPalette();
  if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
}

function navigateExamQuestion(delta) {
  if (!examState.active || examState.paused) return;
  if (delta < 0 && examState.strictNoBack) {
    showToast('🔒 Chế độ Khóa câu đã qua đang bật — không thể quay lại câu trước!');
    return;
  }
  const prevIdx = examState.currentIndex;
  const nextIdx = prevIdx + delta;
  if (nextIdx >= examState.questions.length) {
    requestSubmitExam();
    return;
  }
  if (nextIdx >= 0 && nextIdx < examState.questions.length) {
    examState.currentIndex = nextIdx;
    if (typeof checkExamBlockCheckpoint === 'function') checkExamBlockCheckpoint(prevIdx, nextIdx);
    renderExamActiveQuestion();
    renderExamPalette();
    if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
  }
}

function jumpToExamQuestion(idx) {
  if (!examState.active || examState.paused) return;
  if (examState.strictNoBack && idx < examState.currentIndex) {
    showToast('🔒 Chế độ Khóa câu đã qua đang bật — không thể quay lại câu trước!');
    return;
  }
  const prevIdx = examState.currentIndex;
  examState.currentIndex = idx;
  if (typeof checkExamBlockCheckpoint === 'function') checkExamBlockCheckpoint(prevIdx, idx);
  renderExamActiveQuestion();
  renderExamPalette();
  if (typeof saveExamRecoveryDraft === 'function') saveExamRecoveryDraft();
}

function renderExamPalette() {
  const total = examState.questions.length;
  const answeredCount = Object.keys(examState.userAnswers).length;
  document.getElementById('examAnsweredCounter').textContent = 'Đã làm: ' + answeredCount + '/' + total;
  const progFill = document.getElementById('examProgressBarFill');
  if (progFill) {
    progFill.style.width = (total > 0 ? Math.round((answeredCount / total) * 100) : 0) + '%';
  }
  document.getElementById('examPaletteGrid').innerHTML = examState.questions.map((q, idx) => {
    const isCurrent = idx === examState.currentIndex;
    const isAnswered = examState.userAnswers.hasOwnProperty(q.id);
    const isFlagged = !!examState.flagged[q.id];
    const isStem = !!(q.stem_id && q.stem_total > 1);
    let cls = 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
    if (isAnswered) cls = 'bg-teal-600 text-white border-teal-700 font-bold';
    if (isFlagged) cls = 'bg-amber-100 text-amber-900 border-amber-400 font-bold';
    if (isCurrent) cls += ' ring-2 ring-offset-1 ring-teal-700';
    return '<button type="button" onclick="jumpToExamQuestion(' + idx + ')" title="Câu ' + (idx + 1) + (isStem ? ' (Case thân chung)' : '') + '" class="h-8 rounded-lg border text-xs font-mono transition flex items-center justify-center relative ' + cls + '">' + (idx + 1) + (isStem ? '<span class="absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full bg-sky-400"></span>' : '') + '</button>';
  }).join('');
  if (typeof updateFloatingQuestionNavButton === 'function') updateFloatingQuestionNavButton();
  if (typeof refreshQuestionNavigatorIfOpen === 'function') refreshQuestionNavigatorIfOpen();
}

function requestSubmitExam() {
  const total = examState.questions.length;
  const answered = Object.keys(examState.userAnswers).length;
  const unanswered = total - answered;
  const msg = unanswered > 0
    ? 'Bạn còn ' + unanswered + '/' + total + ' câu hỏi chưa chọn đáp án. Bạn có chắc chắn muốn nộp bài và chấm điểm ngay không?'
    : 'Bạn đã hoàn thành toàn bộ ' + total + '/' + total + ' câu hỏi. Xác nhận nộp bài và xem kết quả phân tích chi tiết?';
  openAppModal('Xác nhận nộp bài thi', msg, function () { finalizeExamSubmission(false); });
}

function finalizeExamSubmission(autoByTimeout) {
  if (examState.timerId) clearInterval(examState.timerId);
  examState.active = false;
  examState.submitted = true;
  let correct = 0;
  const topicStats = {};
  const externalCourseUpdates = {};

  examState.questions.forEach(q => {
    const statKey = q._sourceCourseName ? (q._sourceCourseName + ' — ' + q.topic) : q.topic;
    if (!topicStats[statKey]) topicStats[statKey] = { total: 0, correct: 0 };
    topicStats[statKey].total++;
    const chosen = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
    const isCorr = chosen === q.correct_idx;
    if (isCorr) { correct++; topicStats[statKey].correct++; }

    if (!examState.isCrossCourse || q._sourceCourseId === activeCourseId) {
      const realId = q._origId || q.id;
      if (chosen !== null) {
        userProgress.answers[realId] = chosen;
        updateQuestionSrs(realId, isCorr ? 'correct' : 'wrong');
      }
    } else if (q._sourceCourseId && chosen !== null) {
      if (!externalCourseUpdates[q._sourceCourseId]) externalCourseUpdates[q._sourceCourseId] = [];
      externalCourseUpdates[q._sourceCourseId].push({ origId: q._origId, chosen: chosen, isCorr: isCorr });
    }
  });

  // Đồng bộ đáp án về các học phần khác trong đề Liên môn
  Object.keys(externalCourseUpdates).forEach(cid => {
    const cObj = COURSE_BANKS_DATA[cid];
    if (!cObj || !cObj.storageNamespace) return;
    try {
      const key = cObj.storageNamespace + '_progress';
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : { answers: {}, bookmarks: {}, flashcards: {}, srsMap: {}, sessions: [] };
      if (!parsed.answers) parsed.answers = {};
      externalCourseUpdates[cid].forEach(item => {
        parsed.answers[item.origId] = item.chosen;
      });
      localStorage.setItem(key, JSON.stringify(parsed));
    } catch (e) {}
  });

  recordStudyActivityDate();
  if (typeof recordDailyAnsweredProgress === 'function') {
    const answeredTotal = Object.keys(examState.userAnswers || {}).length;
    if (answeredTotal > 0) recordDailyAnsweredProgress(answeredTotal);
  }
  if (typeof clearExamRecoveryDraft === 'function') clearExamRecoveryDraft();
  const total = examState.questions.length;
  const stemCalc = calculateScoreWithStemPenalty(examState.questions, examState.userAnswers);
  const score10 = stemCalc.adjustedScore10;
  userProgress.sessions.unshift({
    id: 'ses_' + Date.now(),
    date: new Date().toLocaleString('vi-VN'),
    type: examState.isCrossCourse ? 'Thi thử Liên môn' : 'Thi thử tính giờ',
    label: examState.title + (stemCalc.penaltyScore10 > 0 ? ' (Trừ ' + stemCalc.penaltyScore10.toFixed(2) + 'đ thân chung)' : ''),
    correct: correct,
    total: total,
    score10: score10,
    rawScore10: stemCalc.rawScore10,
    stemPenalty10: stemCalc.penaltyScore10.toFixed(2),
    stemWrongCount: stemCalc.stemWrongCount,
    durationSec: examState.elapsedSec,
    learnerName: (userProgress.profile && userProgress.profile.name) ? userProgress.profile.name : 'Sinh viên Y khoa',
    answersSnapshot: Object.assign({}, examState.userAnswers),
    questionIds: examState.questions.map(q => q._origId || q.id),
    wrongQuestionIds: examState.questions.filter(q => {
      const ch = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
      return ch !== q.correct_idx;
    }).map(q => q._origId || q.id)
  });
  if (typeof recordExamPositionFatigueTelemetry === 'function') {
    recordExamPositionFatigueTelemetry(examState.questions, examState.userAnswers);
  }
  saveProgress();
  updateTopStats();
  document.getElementById('examActivePanel').classList.add('hidden');
  const resPanel = document.getElementById('examResultPanel');
  resPanel.classList.remove('hidden');
  renderExamResultsView(correct, total, score10, topicStats, autoByTimeout, stemCalc);
  if (autoByTimeout) showToast('Hết giờ làm bài! Hệ thống đã tự động chấm điểm.');
}

function pushDangerousExamErrorsToSrs() {
  if (!examState || !Array.isArray(examState.questions)) return;
  let pushed = 0;
  examState.questions.forEach(q => {
    const chosen = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
    const isCorr = chosen === q.correct_idx;
    const conf = (examState.confidence && examState.confidence[q.id]) || '';
    if ((!isCorr && conf === 'sure') || (isCorr && conf === 'guess')) {
      const realId = q._origId || q.id;
      if (!examState.isCrossCourse || q._sourceCourseId === activeCourseId) {
        updateQuestionSrs(realId, 'wrong');
        pushed++;
      }
    }
  });
  saveProgress();
  showToast(pushed > 0 ? ('🔥 Đã đẩy ' + pushed + ' câu "Sai Tự tin / Đúng Đoán mò" vào hàng chờ SRS hôm nay!') : 'Không có câu nào thuộc nhóm cần đẩy thêm SRS.');
}

function renderExamResultsView(correct, total, score10, topicStats, autoByTimeout, stemCalc) {
  stemCalc = stemCalc || calculateScoreWithStemPenalty(examState.questions, examState.userAnswers);
  const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
  const wrongCount = total - correct;
  let gradeLabel = 'Cần củng cố thêm';
  let gradeColor = 'text-rose-700 bg-rose-50 border-rose-200';
  if (pct >= 85) { gradeLabel = 'Xuất sắc (Nắm vững lâm sàng & bệnh học)'; gradeColor = 'text-emerald-800 bg-emerald-50 border-emerald-300'; }
  else if (pct >= 70) { gradeLabel = 'Khá – Tốt (Đạt chuẩn chuyên môn)'; gradeColor = 'text-teal-800 bg-teal-50 border-teal-300'; }
  else if (pct >= 50) { gradeLabel = 'Đạt yêu cầu (Cần ôn kỹ các câu bẫy)'; gradeColor = 'text-amber-800 bg-amber-50 border-amber-300'; }

  // Confidence Matrix & Reflex Time Analysis (Feature 3)
  let wrongSure = 0, rightGuess = 0, wrongUnsure = 0, rightSure = 0, taggedConfTotal = 0;
  let slowestQNum = null, slowestSec = 0;
  examState.questions.forEach((q, idx) => {
    const chosen = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
    const isCorr = chosen === q.correct_idx;
    const conf = (examState.confidence && examState.confidence[q.id]) || '';
    const sec = (examState.questionTimeSec && examState.questionTimeSec[q.id]) || 0;
    if (sec > slowestSec) { slowestSec = sec; slowestQNum = idx + 1; }
    if (conf) {
      taggedConfTotal++;
      if (!isCorr && conf === 'sure') wrongSure++;
      else if (isCorr && conf === 'guess') rightGuess++;
      else if (!isCorr) wrongUnsure++;
      else if (isCorr && (conf === 'sure' || conf === 'unsure')) rightSure++;
    }
  });
  const avgSecPerQ = total > 0 ? Math.round((examState.elapsedSec || 0) / total) : 0;
  const sessionDeltaHtml = typeof renderExamSessionDeltaHtml === 'function'
    ? renderExamSessionDeltaHtml(score10, pct, avgSecPerQ, topicStats)
    : '';
  const timeTrapHtml = typeof renderTimeAccuracyTrapHtml === 'function'
    ? renderTimeAccuracyTrapHtml()
    : '';
  const confMatrixHtml =
    '<div class="p-4 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-2.5">' +
      '<div class="flex items-center justify-between gap-2 flex-wrap">' +
        '<div>' +
          '<h3 class="text-xs sm:text-sm font-extrabold text-indigo-950">🎯 Ma trận Tự tin &amp; Tốc độ Phản xạ</h3>' +
          '<p class="text-[11px] text-indigo-800">Tốc độ TB: <strong>' + avgSecPerQ + 's/câu</strong>' + (slowestQNum ? (' • Lâu nhất: <strong>Câu ' + slowestQNum + ' (' + slowestSec + 's)</strong>') : '') + (taggedConfTotal === 0 ? ' • Mẹo: Bấm chọn 🟢/🟡/🔴 khi làm bài để xem phân tích 4 nhóm.' : '') + '</p>' +
        '</div>' +
        ((wrongSure + rightGuess > 0) ? '<button type="button" onclick="pushDangerousExamErrorsToSrs()" class="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition">🔥 Đẩy ' + (wrongSure + rightGuess) + ' câu nguy hiểm vào SRS</button>' : '') +
      '</div>' +
      '<div class="grid grid-cols-2 lg:grid-cols-4 gap-2 text-xs">' +
        '<div class="p-2.5 rounded-xl bg-rose-50 border border-rose-300"><div class="text-[11px] font-bold text-rose-900">🚨 Sai nhưng Tự tin</div><div class="text-lg font-black font-mono text-rose-800">' + wrongSure + '</div><div class="text-[10px] text-rose-700">Hiểu sai bản chất — ưu tiên sửa ngay</div></div>' +
        '<div class="p-2.5 rounded-xl bg-amber-50 border border-amber-300"><div class="text-[11px] font-bold text-amber-900">⚠️ Đúng nhưng Đoán mò</div><div class="text-lg font-black font-mono text-amber-800">' + rightGuess + '</div><div class="text-[10px] text-amber-700">Chưa chắc kiến thức — dễ mất điểm thi thật</div></div>' +
        '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[11px] font-bold text-slate-700">🟡 Sai &amp; Phân vân/Đoán</div><div class="text-lg font-black font-mono text-slate-800">' + wrongUnsure + '</div><div class="text-[10px] text-slate-500">Cần củng cố lại lý thuyết nền</div></div>' +
        '<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300"><div class="text-[11px] font-bold text-emerald-900">✅ Đúng &amp; Chắc chắn</div><div class="text-lg font-black font-mono text-emerald-800">' + rightSure + '</div><div class="text-[10px] text-emerald-700">Nắm vững kiến thức cốt lõi</div></div>' +
      '</div>' +
    '</div>';

  const topicRowsHtml = Object.keys(topicStats).map(tp => {
    const st = topicStats[tp];
    const tpPct = Math.round((st.correct / st.total) * 100);
    const badgeCls = tpPct >= 75
      ? 'bg-emerald-100 text-emerald-800'
      : tpPct >= 50
        ? 'bg-amber-100 text-amber-800'
        : 'bg-rose-100 text-rose-800';
    return (
      '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50/60 flex items-center justify-between gap-2">' +
        '<div>' +
          '<div class="text-xs font-bold text-slate-800">' + escapeHtml(tp) + '</div>' +
          '<div class="text-[11px] text-slate-500">Đúng ' + st.correct + '/' + st.total + ' câu</div>' +
        '</div>' +
        '<span class="px-2.5 py-1 rounded-lg text-xs font-bold ' + badgeCls + '">' + tpPct + '%</span>' +
      '</div>'
    );
  }).join('');

  const curAnsMode = (studyDisplayPrefs && studyDisplayPrefs.answerDisplayMode) || 'full';

  document.getElementById('examResultPanel').innerHTML =
    '<div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">' +
      '<div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">' +
        '<div>' +
          '<span class="text-xs font-bold uppercase tracking-wider text-teal-700">' +
            (autoByTimeout ? '⏰ Đã hết giờ làm bài' : '🎉 Hoàn thành bài thi') +
          '</span>' +
          '<h2 class="text-xl font-extrabold text-slate-900 mt-0.5">' + escapeHtml(examState.title) + '</h2>' +
        '</div>' +
        '<div class="flex flex-wrap items-center gap-2">' +
          (wrongCount > 0
            ? '<button type="button" onclick="retryWrongFromExam()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition">🔁 Làm lại ' + wrongCount + ' câu sai/chưa làm</button>'
            : '') +
          '<button type="button" onclick="openShareExamChallengeModal()" class="px-3.5 py-2 rounded-xl border border-indigo-300 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold transition">🤝 Chia sẻ Mã Đề</button>' +
          '<button type="button" onclick="exportSingleSession(0)" class="px-4 py-2 rounded-xl border border-teal-300 bg-teal-50 hover:bg-teal-100 text-teal-900 text-xs font-semibold transition">⬇️ Xuất kết quả (.json)</button>' +
          '<button type="button" onclick="resetToExamSetup()" class="px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold transition">🆕 Tạo đề thi mới</button>' +
        '</div>' +
      '</div>' +
      '<div class="grid grid-cols-2 sm:grid-cols-5 gap-3">' +
        '<div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-center">' +
          '<div class="text-xs font-medium text-emerald-800">Điểm sau trừ phạt</div>' +
          '<div class="text-2xl sm:text-3xl font-black text-emerald-900 mt-1">' + score10 + '</div>' +
          '<div class="text-[11px] text-emerald-700">Điểm gốc: ' + stemCalc.rawScore10 + '/10</div>' +
        '</div>' +
        '<div class="p-4 rounded-xl bg-rose-50 border border-rose-200 text-center">' +
          '<div class="text-xs font-medium text-rose-800">Điểm trừ Thân chung</div>' +
          '<div class="text-2xl sm:text-3xl font-black text-rose-900 mt-1">-' + stemCalc.penaltyScore10.toFixed(2) + '</div>' +
          '<div class="text-[11px] text-rose-700">Sai ' + stemCalc.stemWrongCount + '/' + stemCalc.stemTotal + ' câu thân chung</div>' +
        '</div>' +
        '<div class="p-4 rounded-xl bg-teal-50 border border-teal-200 text-center">' +
          '<div class="text-xs font-medium text-teal-800">Số câu đúng</div>' +
          '<div class="text-2xl sm:text-3xl font-black text-teal-900 mt-1">' + correct + ' / ' + total + '</div>' +
        '</div>' +
        '<div class="p-4 rounded-xl bg-slate-100 border border-slate-200 text-center">' +
          '<div class="text-xs font-medium text-slate-600">Tỷ lệ chính xác</div>' +
          '<div class="text-2xl sm:text-3xl font-black text-slate-900 mt-1">' + pct + '%</div>' +
        '</div>' +
        '<div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-center">' +
          '<div class="text-xs font-medium text-indigo-800">Thời gian làm bài</div>' +
          '<div class="text-2xl sm:text-3xl font-black text-indigo-900 mt-1">' + formatTime(examState.elapsedSec) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="px-4 py-3 rounded-xl border text-xs sm:text-sm font-semibold ' + gradeColor + '">Đánh giá năng lực: ' + gradeLabel + '</div>' +
      sessionDeltaHtml +
      confMatrixHtml +
      timeTrapHtml +
      '<div class="space-y-2">' +
        '<h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">Kết quả theo từng Chủ đề bệnh học trong đề</h3>' +
        '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">' + topicRowsHtml + '</div>' +
      '</div>' +
    '</div>' +
    '<div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<h3 class="text-base font-bold text-slate-900">Chi tiết Đáp án &amp; Giải thích từng câu trong đề</h3>' +
        '<div class="flex flex-wrap items-center gap-1.5">' +
          '<button type="button" onclick="openQuestionNavigatorModal(\'exam_review\')" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-700 hover:bg-teal-800 text-white shadow-2xs transition">📋 Danh sách câu (Pop-up)</button>' +
          '<select onchange="setAnswerDisplayMode(this.value)" class="app-select px-2.5 py-1.5 text-xs font-semibold" title="Chế độ hiển thị đáp án/giải thích">' +
            '<option value="full"' + (curAnsMode === 'full' ? ' selected' : '') + '>📖 Giải thích đầy đủ</option>' +
            '<option value="brief"' + (curAnsMode === 'brief' ? ' selected' : '') + '>📝 Giải thích vắn tắt</option>' +
            '<option value="answer_only"' + (curAnsMode === 'answer_only' ? ' selected' : '') + '>✅ Chỉ hiện đáp án đúng</option>' +
          '</select>' +
          '<button type="button" onclick="filterExamReview(\'all\')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 bg-slate-100 hover:bg-slate-200">Tất cả (' + total + ')</button>' +
          '<button type="button" onclick="filterExamReview(\'wrong\')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100">Câu sai / Chưa làm (' + wrongCount + ')</button>' +
          '<button type="button" onclick="filterExamReview(\'correct\')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100">Câu đúng (' + correct + ')</button>' +
        '</div>' +
      '</div>' +
      '<div id="examReviewTopNavigatorCard" class="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">' +
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<span class="text-xs font-extrabold text-slate-800">🧭 Chọn nhanh câu hỏi trong bài thi</span>' +
          '<div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] text-slate-500">' +
            '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-emerald-500 inline-block"></span> Đúng</span>' +
            '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-rose-500 inline-block"></span> Sai</span>' +
            '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-slate-100 border border-slate-300 inline-block"></span> Chưa làm</span>' +
            '<span class="inline-flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-amber-100 border border-amber-400 inline-block"></span> 🚩 Đặt cờ</span>' +
          '</div>' +
        '</div>' +
        '<div id="examReviewTopNavPills" class="flex items-center gap-1.5 flex-wrap text-[11px]"></div>' +
        '<div id="examReviewPaletteGrid" class="qnav-inline-grid max-h-32 overflow-y-auto pr-1 py-0.5"></div>' +
      '</div>' +
      '<div id="examReviewQuestionsList" class="space-y-3"></div>' +
    '</div>';
  filterExamReview('all');
  if (typeof examReviewTopNavInlineFilter !== 'undefined') examReviewTopNavInlineFilter = 'all';
  if (typeof renderExamReviewTopNavigator === 'function') renderExamReviewTopNavigator();
  if (typeof updateFloatingQuestionNavButton === 'function') updateFloatingQuestionNavButton();
}

function toggleExamReviewFullExp(qId) {
  examReviewFullExpanded[qId] = !examReviewFullExpanded[qId];
  filterExamReview(examState.reviewFilter || 'all');
}

function filterExamReview(mode) {
  examState.reviewFilter = mode;
  const container = document.getElementById('examReviewQuestionsList');
  if (!container) return;
  const indexedAll = examState.questions.map((q, origIdx) => ({ q, origIdx }));
  const filtered = indexedAll.filter(({ q }) => {
    const chosen = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
    const isCorrect = chosen === q.correct_idx;
    if (mode === 'wrong') return !isCorrect;
    if (mode === 'correct') return isCorrect;
    return true;
  });
  if (filtered.length === 0) {
    container.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Không có câu hỏi nào trong nhóm này.</div>';
    return;
  }
  const ansMode = (studyDisplayPrefs && studyDisplayPrefs.answerDisplayMode) || 'full';
  const confLabels = { sure: '🟢 Chắc chắn', unsure: '🟡 Phân vân', guess: '🔴 Đoán mò' };

  container.innerHTML = filtered.map(({ q, origIdx }) => {
    const chosen = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
    const isCorrect = chosen === q.correct_idx;
    const isFlagged = !!(examState.flagged && examState.flagged[q.id]);
    const annotQId = (!examState.isCrossCourse || q._sourceCourseId === activeCourseId) ? (q._origId || q.id) : null;
    const qSec = (examState.questionTimeSec && examState.questionTimeSec[q.id]) || 0;
    const conf = (examState.confidence && examState.confidence[q.id]) || '';
    const badge = isCorrect
      ? '<span class="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-bold">✓ Trả lời đúng</span>'
      : chosen === null
        ? '<span class="px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 text-xs font-bold">⚠️ Bỏ trống</span>'
        : '<span class="px-2.5 py-0.5 rounded bg-rose-100 text-rose-800 text-xs font-bold">✗ Trả lời sai</span>';
    const optsList = q.options.map((opt, oIdx) => {
      let style = 'text-slate-600 bg-slate-50 border-slate-200';
      if (oIdx === q.correct_idx) style = 'text-emerald-950 bg-emerald-50 border-emerald-400 font-semibold';
      else if (chosen === oIdx && oIdx !== q.correct_idx) style = 'text-rose-900 bg-rose-50 border-rose-400 line-through';
      return '<div class="px-3 py-2 rounded-lg border text-xs sm:text-sm study-scalable-text ' + style + '">' + renderFormattedMedicalText(opt, annotQId, { inlineOnly: true }) + '</div>';
    }).join('');

    const isExpanded = !!examReviewFullExpanded[q.id];
    const effectiveMode = isExpanded ? 'full' : ansMode;
    const ansHtml = renderFormattedMedicalText(q.ans || (q.options && q.options[q.correct_idx]) || '', annotQId, { inlineOnly: true });
    let expBlock = '';
    if (effectiveMode === 'answer_only') {
      expBlock = '<div class="p-3 rounded-lg bg-teal-50/70 border border-teal-200 text-xs sm:text-sm flex items-start justify-between gap-2 flex-wrap study-scalable-text">' +
        '<div class="font-bold text-emerald-800 flex-1 min-w-0">→ Đáp án chuẩn: ' + ansHtml + '</div>' +
        '<button type="button" onclick="toggleExamReviewFullExp(\'' + escapeHtml(q.id) + '\')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-teal-100 border border-teal-300 text-teal-800 text-[11px] font-bold shrink-0">📖 Xem giải thích ▾</button>' +
      '</div>';
    } else if (effectiveMode === 'brief') {
      const briefText = extractBriefExplanation(q.exp);
      expBlock = '<div class="p-3.5 rounded-lg bg-teal-50/70 border border-teal-200 text-xs sm:text-sm space-y-2 study-scalable-text">' +
        '<div class="font-bold text-emerald-800">→ Đáp án chuẩn: ' + ansHtml + '</div>' +
        (briefText ? '<div class="text-slate-700 leading-relaxed"><strong>Giải thích vắn tắt:</strong> ' + renderFormattedMedicalText(briefText, annotQId, { inlineOnly: true }) + '</div>' : '') +
        '<button type="button" onclick="toggleExamReviewFullExp(\'' + escapeHtml(q.id) + '\')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-teal-100 border border-teal-300 text-teal-800 text-[11px] font-bold">📖 Mở rộng giải thích đầy đủ ▾</button>' +
      '</div>';
    } else {
      const trapHtml = (q.is_trap && q.trap_note)
        ? '<div class="rounded-lg bg-amber-50 border border-amber-300 px-3 py-2 text-xs text-amber-950"><div class="font-bold mb-0.5">⚠️ Đính chính &amp; Lưu ý:</div>' + renderFormattedMedicalText(q.trap_note, annotQId, { structured: true }) + '</div>'
        : '';
      expBlock = '<div class="p-3.5 rounded-lg bg-teal-50/70 border border-teal-200 text-xs sm:text-sm space-y-2 study-scalable-text">' +
        '<div class="flex items-start justify-between gap-2 flex-wrap">' +
          '<div class="font-bold text-emerald-800 flex-1 min-w-0">→ Đáp án chuẩn: ' + ansHtml + '</div>' +
          (ansMode !== 'full' ? '<button type="button" onclick="toggleExamReviewFullExp(\'' + escapeHtml(q.id) + '\')" class="px-2.5 py-1 rounded-lg bg-white hover:bg-teal-100 border border-teal-300 text-teal-800 text-[11px] font-bold shrink-0">Thu gọn ▴</button>' : '') +
        '</div>' +
        trapHtml +
        '<div class="text-slate-700 space-y-1"><div class="font-bold text-slate-900">Giải thích chuyên môn:</div>' + renderFormattedMedicalText(q.exp, annotQId, { structured: true }) + '</div>' +
        '<div class="pt-1.5 text-xs text-teal-800 border-t border-teal-200/70">' + renderQuestionRefHtml(q) + '</div>' +
      '</div>';
    }

    const errTagHtml = (!isCorrect && annotQId && typeof renderErrorTagPillsHtml === 'function')
      ? renderErrorTagPillsHtml(annotQId)
      : '';

    return (
      '<div id="exam-review-q-' + origIdx + '" data-q-id="' + escapeHtml(annotQId || q.id) + '" class="p-4 rounded-xl border border-slate-200 space-y-2.5 annotatable-region">' +
        renderQuestionStemBanner(q, 'review') +
        '<div class="flex items-center justify-between gap-2 flex-wrap">' +
          '<div class="flex items-center gap-1.5 flex-wrap">' +
            '<span class="px-2 py-0.5 rounded-md bg-slate-900 text-white font-mono text-[11px] font-bold">Câu ' + (origIdx + 1) + '</span>' +
            '<span class="text-xs font-bold text-slate-500">' + (q._sourceCourseName ? ('📘 ' + escapeHtml(q._sourceCourseName) + ' • ') : '') + escapeHtml(q.part) + ' • ' + escapeHtml(q.topic) + '</span>' +
          '</div>' +
          '<div class="flex items-center gap-1.5 flex-wrap">' +
            (isFlagged ? '<span class="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-bold">🚩 Đặt cờ</span>' : '') +
            (qSec > 0 ? '<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono font-bold">⏱ ' + qSec + 's</span>' : '') +
            (conf && confLabels[conf] ? '<span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-semibold">' + confLabels[conf] + '</span>' : '') +
            badge +
            '<button type="button" onclick="copyQuestionAiPrompt(\'' + escapeHtml(q.id) + '\')" class="px-2 py-0.5 rounded border border-indigo-200 bg-indigo-50 text-indigo-800 text-[11px] font-semibold">🤖 Hỏi AI</button>' +
            (annotQId ? '<button type="button" onclick="openManualDocCommentComposer(\'' + annotQId + '\')" class="px-2 py-0.5 rounded border border-slate-200 bg-white text-slate-700 text-[11px] font-semibold">🖍️/💬 Ghi chú</button>' : '') +
          '</div>' +
        '</div>' +
        '<div class="text-sm font-bold text-slate-900 study-scalable-text">' + renderFormattedMedicalText(q.q, annotQId, { inlineOnly: true }) + '</div>' +
        renderQuestionMediaGallery(q, true) +
        '<div class="space-y-1.5">' + optsList + '</div>' +
        errTagHtml +
        expBlock +
      '</div>'
    );
  }).join('');
}

function retryWrongFromExam() {
  const wrongQs = examState.questions.filter(q => {
    const chosen = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
    return chosen !== q.correct_idx;
  });
  if (wrongQs.length === 0) return;
  startExamSession(wrongQs, 'Làm lại ' + wrongQs.length + ' câu sai từ đề trước', Math.max(5, Math.ceil(wrongQs.length * 1)));
}

function resetToExamSetup() {
  if (examState.timerId) clearInterval(examState.timerId);
  examState.active = false;
  examState.submitted = false;
  document.getElementById('examActivePanel').classList.add('hidden');
  document.getElementById('examResultPanel').classList.add('hidden');
  document.getElementById('examSetupPanel').classList.remove('hidden');
  if (typeof renderExamRecoveryBanner === 'function') renderExamRecoveryBanner();
  if (typeof updateFloatingQuestionNavButton === 'function') updateFloatingQuestionNavButton();
}


