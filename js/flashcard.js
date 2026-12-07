function applyFlashcardFilters() {
  const partVal = document.getElementById('fcFilterPart').value;
  const topicVal = document.getElementById('fcFilterTopic').value;
  const masteryVal = document.getElementById('fcFilterMastery').value;
  fcList = QUESTIONS_BANK.filter(q => {
    if (partVal !== 'all' && q.part !== partVal) return false;
    if (topicVal !== 'all' && q.topic !== topicVal) return false;
    const rating = userProgress.flashcards[q.id] || 'unrated';
    if (masteryVal === 'due_srs') return isQuestionSrsDue(q.id, q);
    if (masteryVal === 'trap') return !!q.is_trap;
    if (masteryVal !== 'all' && rating !== masteryVal) return false;
    return true;
  });
  fcCurrentIndex = 0;
  fcIsFlipped = false;
  fcHintVisible = false;
  fcBackFullExpanded = false;
  updateFlashcardCounts();
  renderCurrentFlashcard();
}

function updateFlashcardCounts() {
  let hard = 0, medium = 0, easy = 0, due = 0;
  QUESTIONS_BANK.forEach(q => {
    const r = userProgress.flashcards[q.id];
    if (r === 'hard') hard++;
    else if (r === 'medium') medium++;
    else if (r === 'easy') easy++;
    if (isQuestionSrsDue(q.id, q)) due++;
  });
  document.getElementById('fcCountHard').textContent = String(hard);
  document.getElementById('fcCountMedium').textContent = String(medium);
  document.getElementById('fcCountEasy').textContent = String(easy);
  const dueEl = document.getElementById('fcCountDue');
  if (dueEl) dueEl.textContent = String(due);
}

function toggleFlashcardBackFullExp(e) {
  if (e) e.stopPropagation();
  fcBackFullExpanded = !fcBackFullExpanded;
  renderCurrentFlashcard();
}

function renderCurrentFlashcard() {
  const cardInner = document.getElementById('fcCardInner');
  if (cardInner) {
    if (fcIsFlipped) cardInner.classList.add('flipped');
    else cardInner.classList.remove('flipped');
  }
  const srsBadgeEl = document.getElementById('fcSrsDueBadge');
  if (fcList.length === 0) {
    document.getElementById('fcIndexLabel').textContent = '0 / 0';
    document.getElementById('fcFrontQuestion').innerHTML = 'Không có thẻ nào khớp với bộ lọc hiện tại.';
    document.getElementById('fcFrontOptions').innerHTML = '';
    document.getElementById('fcBackAnswer').innerHTML = '';
    document.getElementById('fcBackExplanation').innerHTML = '';
    if (srsBadgeEl) srsBadgeEl.classList.add('hidden');
    return;
  }
  const q = fcList[fcCurrentIndex];
  document.getElementById('fcIndexLabel').textContent = (fcCurrentIndex + 1) + ' / ' + fcList.length;
  document.getElementById('fcFrontPartBadge').textContent = q.part + ' • #' + q.num + (q.stem_id ? (' • 🔗 Thân chung (' + q.stem_index + '/' + q.stem_total + ')') : '');
  document.getElementById('fcFrontTopicBadge').textContent = q.topic;

  if (srsBadgeEl) {
    const label = formatSrsNextDueLabel(q.id);
    srsBadgeEl.textContent = label;
    srsBadgeEl.classList.remove('hidden');
  }

  const frontStemHtml = q.stem_vignette
    ? '<div class="mb-2.5 p-2.5 rounded-xl bg-sky-50 border border-sky-200 text-xs font-normal text-slate-800"><div class="font-bold text-sky-900 mb-0.5">📋 Case thân chung:</div>' + renderFormattedMedicalText(q.stem_vignette, null, { structured: true }) + '</div>'
    : '';
  document.getElementById('fcFrontQuestion').innerHTML = frontStemHtml + '<div class="study-scalable-text">' + renderFormattedMedicalText(q.q, null, { inlineOnly: true }) + '</div>';
  document.getElementById('fcFrontOptions').innerHTML = q.options.map(opt => '<div class="px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200/80 text-xs sm:text-sm study-scalable-text">' + renderFormattedMedicalText(opt, null, { inlineOnly: true }) + '</div>').join('');

  const hintBox = document.getElementById('fcFrontHintBox');
  if (fcHintVisible) {
    hintBox.innerHTML = renderFormattedMedicalText(q.hint, null, { structured: true });
    hintBox.classList.remove('hidden');
  } else {
    hintBox.classList.add('hidden');
  }

  document.getElementById('fcBackAnswer').innerHTML = '✓ ' + renderFormattedMedicalText(q.ans || (q.options && q.options[q.correct_idx]) || '', null, { inlineOnly: true });

  const ansMode = (studyDisplayPrefs && studyDisplayPrefs.answerDisplayMode) || 'full';
  const effectiveMode = fcBackFullExpanded ? 'full' : ansMode;
  const expEl = document.getElementById('fcBackExplanation');
  if (effectiveMode === 'answer_only') {
    expEl.innerHTML = '<button type="button" onclick="toggleFlashcardBackFullExp(event)" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-teal-100 border border-teal-400/30 text-xs font-bold transition">📖 Hiện giải thích chuyên môn ▾</button>';
  } else if (effectiveMode === 'brief') {
    const briefText = extractBriefExplanation(q.exp);
    expEl.innerHTML = '<div class="space-y-2 study-scalable-text">' +
      '<div>' + renderFormattedMedicalText(briefText, null, { inlineOnly: true, darkSurface: true }) + '</div>' +
      '<button type="button" onclick="toggleFlashcardBackFullExp(event)" class="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-teal-100 border border-teal-400/30 text-[11px] font-bold transition">📖 Mở rộng giải thích đầy đủ ▾</button>' +
    '</div>';
  } else {
    expEl.innerHTML = '<div class="space-y-2 study-scalable-text">' +
      renderFormattedMedicalText(q.exp, null, { structured: true, darkSurface: true }) +
      (ansMode !== 'full' ? '<button type="button" onclick="toggleFlashcardBackFullExp(event)" class="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-teal-100 border border-teal-400/30 text-[11px] font-bold transition">Thu gọn giải thích ▴</button>' : '') +
    '</div>';
  }

  const trapBox = document.getElementById('fcBackTrapBox');
  if (q.is_trap && q.trap_note && effectiveMode !== 'answer_only') {
    trapBox.innerHTML = '<div class="font-bold mb-0.5">⚠️ Đính chính &amp; Lưu ý:</div>' + renderFormattedMedicalText(q.trap_note, null, { structured: true, darkSurface: true });
    trapBox.classList.remove('hidden');
  } else {
    trapBox.classList.add('hidden');
  }

  const refLink = document.getElementById('fcBackRefLink');
  if (refLink) {
    const fallbackLabel = (activeCourseObj && activeCourseObj.defaultRefLabel) || 'Giáo trình Đại học Y Hà Nội & Bộ Y tế';
    const label = (q.ref_label && String(q.ref_label).trim() && String(q.ref_label).trim() !== 'undefined') ? String(q.ref_label).trim() : fallbackLabel;
    const hasUrl = !!(q.ref_url && /^https?:\/\//i.test(String(q.ref_url).trim()));
    refLink.textContent = '📖 ' + label;
    if (hasUrl) {
      refLink.href = String(q.ref_url).trim();
      refLink.classList.add('underline');
      refLink.removeAttribute('aria-disabled');
      refLink.onclick = function (ev) { ev.stopPropagation(); };
    } else {
      refLink.removeAttribute('href');
      refLink.classList.remove('underline');
      refLink.setAttribute('aria-disabled', 'true');
      refLink.onclick = function (ev) { ev.stopPropagation(); ev.preventDefault(); };
    }
  }
}

function flipFlashcard() {
  if (fcList.length === 0) return;
  fcIsFlipped = !fcIsFlipped;
  const cardInner = document.getElementById('fcCardInner');
  if (cardInner) {
    if (fcIsFlipped) cardInner.classList.add('flipped');
    else cardInner.classList.remove('flipped');
  }
}

function toggleFlashcardHint() {
  fcHintVisible = !fcHintVisible;
  renderCurrentFlashcard();
}

function moveFlashcard(delta) {
  if (fcList.length === 0) return;
  fcCurrentIndex = (fcCurrentIndex + delta + fcList.length) % fcList.length;
  fcIsFlipped = false;
  fcHintVisible = false;
  fcBackFullExpanded = false;
  renderCurrentFlashcard();
}

function rateCurrentFlashcard(level) {
  if (fcList.length === 0) return;
  const q = fcList[fcCurrentIndex];
  userProgress.flashcards[q.id] = level;
  updateQuestionSrs(q.id, level);
  saveProgress();
  updateFlashcardCounts();
  showToast(formatSrsNextDueLabel(q.id));
  moveFlashcard(1);
}

function shuffleFlashcards() {
  fcList = shuffleArray(fcList);
  fcCurrentIndex = 0;
  fcIsFlipped = false;
  fcHintVisible = false;
  fcBackFullExpanded = false;
  renderCurrentFlashcard();
  showToast('Đã trộn ngẫu nhiên bộ thẻ Flashcard!');
}


