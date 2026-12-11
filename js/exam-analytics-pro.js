// =========================================================================
// EXAM PRO, CLINICAL PHARMACOLOGY, DEEP ANALYTICS & STORAGE HEALTH MODULE
// Features: #5 Exam Tutor Mode, #6 Clinical Highlighting in Active Exam,
// #7 Strict Block Exam & Lock Answered, #8 Session Delta Comparison,
// #9 Clinical Drawer Tab 5 (Essential Drugs), #10 Auto Cheat Sheet Generator,
// #11 SRS Memory Funnel & 7-Day Forecast, #12 Weak-Concept Keyword Radar,
// #14 Browser Notifications (Pomodoro & SRS), #23 Time-Accuracy Trap Detector,
// #24 Circadian Golden-Hour & Fatigue Curve, #25 HMU Grade Simulator,
// #28 Smart Backup Merger & Storage Health, #29 Daily Study Timeline,
// #30 Re-Take & Remix Exam History
// =========================================================================

const BROWSER_NOTIFY_PREF_KEY = 'hmu_browser_notify_enabled_v1';
const DAILY_TIMELINE_KEY = 'hmu_daily_study_timeline_v1';
const ANSWER_TELEMETRY_KEY = 'hmu_answer_telemetry_v1'; // { byHour: {0..23: {c,t}}, byPos: [...] }

// -------------------------------------------------------------------------
// #6. CLINICAL HIGHLIGHTING DURING ACTIVE EXAM
// -------------------------------------------------------------------------
function renderExamTextWithTempHighlights(rawText, qId) {
  const baseHtml = renderFormattedMedicalText(rawText, null, { inlineOnly: true });
  const hls = (examState && examState.examHighlights && Array.isArray(examState.examHighlights[qId]))
    ? examState.examHighlights[qId]
    : [];
  if (hls.length === 0) return baseHtml;
  let out = baseHtml;
  hls.forEach(quote => {
    const safeQ = escapeHtml(quote);
    if (!safeQ || safeQ.length < 2) return;
    // Highlight only outside HTML tags
    out = out.replace(/(<[^>]+>)|([^<]+)/g, function (m, tag, txt) {
      if (tag) return tag;
      return txt.split(safeQ).join('<mark class="exam-temp-hl">' + safeQ + '</mark>');
    });
  });
  return out;
}

function highlightSelectedExamText() {
  if (!examState || !examState.active || examState.paused) return;
  const q = examState.questions[examState.currentIndex];
  if (!q) return;
  const sel = window.getSelection ? window.getSelection().toString().trim() : '';
  if (!sel || sel.length < 2) {
    showToast('🖍️ Hãy bôi đen từ khóa dữ kiện trong câu hỏi thi rồi nhấn nút “Bôi vàng đề”!');
    return;
  }
  if (!examState.examHighlights) examState.examHighlights = {};
  if (!Array.isArray(examState.examHighlights[q.id])) examState.examHighlights[q.id] = [];
  if (!examState.examHighlights[q.id].includes(sel)) {
    examState.examHighlights[q.id].push(sel);
  }
  try { window.getSelection().removeAllRanges(); } catch (e) {}
  if (typeof renderExamActiveQuestion === 'function') renderExamActiveQuestion();
  showToast('🖍️ Đã bôi vàng dữ kiện: “' + sel.slice(0, 40) + (sel.length > 40 ? '…' : '') + '”');
}

function clearExamQuestionHighlights() {
  if (!examState || !examState.active) return;
  const q = examState.questions[examState.currentIndex];
  if (!q || !examState.examHighlights) return;
  delete examState.examHighlights[q.id];
  if (typeof renderExamActiveQuestion === 'function') renderExamActiveQuestion();
  showToast('Đã xóa bôi vàng trên câu hiện tại.');
}

// -------------------------------------------------------------------------
// #7. STRICT BLOCK EXAM CHECKPOINT HELPER
// -------------------------------------------------------------------------
function checkExamBlockCheckpoint(prevIdx, nextIdx) {
  if (!examState || !examState.blockSize || examState.blockSize <= 0) return;
  const prevBlock = Math.floor(prevIdx / examState.blockSize);
  const nextBlock = Math.floor(nextIdx / examState.blockSize);
  if (nextBlock > prevBlock) {
    const startQ = prevBlock * examState.blockSize;
    const endQ = Math.min(examState.questions.length, (prevBlock + 1) * examState.blockSize);
    let done = 0;
    for (let i = startQ; i < endQ; i++) {
      if (examState.userAnswers.hasOwnProperty(examState.questions[i].id)) done++;
    }
    showToast('🧱 Hoàn thành Block ' + (prevBlock + 1) + ' (' + done + '/' + (endQ - startQ) + ' câu đã chọn) → Chuyển sang Block ' + (nextBlock + 1) + '!');
  }
}

// -------------------------------------------------------------------------
// #8. SESSION DELTA COMPARISON + #23. TIME-ACCURACY TRAP DETECTOR
// -------------------------------------------------------------------------
function renderExamSessionDeltaHtml(curScore10, curPct, curAvgSec, curTopicStats) {
  const prevExams = (userProgress.sessions || []).filter(s => s.type === 'Thi thử Tính giờ');
  // Current session was already unshifted at index 0, so previous is index 1
  const prev = prevExams.length >= 2 ? prevExams[1] : null;
  if (!prev) {
    return '<div class="p-3 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-600">📈 <strong>So sánh phong độ:</strong> Đây là phiên thi thử đầu tiên được ghi nhận của học phần này — lần thi tiếp theo hệ thống sẽ tự so sánh chênh lệch điểm, tốc độ và từng chủ đề!</div>';
  }
  const prevScore = parseFloat(prev.score10 || '0') || 0;
  const curScore = parseFloat(curScore10 || '0') || 0;
  const diffScore = +(curScore - prevScore).toFixed(2);
  const diffPct = curPct - (Number(prev.accuracy) || 0);
  const scoreBadge = diffScore > 0
    ? '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono font-extrabold">+' + diffScore.toFixed(2) + 'đ ▲</span>'
    : (diffScore < 0
      ? '<span class="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-mono font-extrabold">' + diffScore.toFixed(2) + 'đ ▼</span>'
      : '<span class="px-2 py-0.5 rounded-full bg-slate-200 text-slate-700 font-mono font-bold">0.00đ ●</span>');
  const prevAvg = prev.total > 0 && prev.durationSec ? Math.round(prev.durationSec / prev.total) : null;
  const speedText = prevAvg !== null
    ? ('Tốc độ: <strong>' + curAvgSec + 's/câu</strong> (lần trước: ' + prevAvg + 's/câu)')
    : ('Tốc độ TB: <strong>' + curAvgSec + 's/câu</strong>');

  return '<div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 flex flex-wrap items-center justify-between gap-2 text-xs">' +
    '<div class="space-y-0.5">' +
      '<div class="font-extrabold text-indigo-950">📈 So sánh Phong độ với Lần thi Trước (' + escapeHtml(prev.date || '') + ')</div>' +
      '<div class="text-slate-700">Điểm lần trước: <strong>' + prevScore.toFixed(2) + '/10</strong> (' + (prev.accuracy || 0) + '%) → Lần này: <strong>' + curScore.toFixed(2) + '/10</strong> (' + curPct + '%, ' + (diffPct >= 0 ? '+' : '') + diffPct + '%) • ' + speedText + '</div>' +
    '</div>' +
    scoreBadge +
  '</div>';
}

function renderTimeAccuracyTrapHtml() {
  if (!examState || !Array.isArray(examState.questions) || !examState.questionTimeSec) return '';
  const rushedWrong = [];
  const slowQuestions = [];
  examState.questions.forEach((q, idx) => {
    const sec = Number(examState.questionTimeSec[q.id] || 0);
    const chosen = examState.userAnswers.hasOwnProperty(q.id) ? examState.userAnswers[q.id] : null;
    const ok = chosen === q.correct_idx;
    if (chosen !== null && !ok && sec > 0 && sec < 5) {
      rushedWrong.push({ q, idx, sec });
    }
    if (sec >= 60) {
      slowQuestions.push({ q, idx, sec, ok });
    }
  });
  if (rushedWrong.length === 0 && slowQuestions.length === 0) return '';

  return '<div class="p-3.5 rounded-xl border border-amber-200 bg-amber-50/60 space-y-2 text-xs">' +
    '<div class="font-extrabold text-amber-950">⏱️ Phát hiện Bẫy Tốc độ &amp; Độ chính xác (Đọc ẩu vs Đắn đo lâu)</div>' +
    '<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">' +
      '<div class="p-2.5 rounded-xl bg-white border border-rose-200 space-y-1.5">' +
        '<div class="font-bold text-rose-800">⚡ Bấm quá nhanh (&lt; 5s) mà Sai: <span class="font-mono">' + rushedWrong.length + ' câu</span></div>' +
        '<div class="text-[11px] text-slate-600">Dấu hiệu dễ đọc sót từ khóa phủ định (TRỪ / KHÔNG) hoặc hấp tấp chọn nhiễu.</div>' +
        (rushedWrong.length > 0 ? '<div class="flex flex-wrap gap-1 pt-0.5">' + rushedWrong.map(x => '<button type="button" onclick="jumpFromQuestionNavigator(\'exam_review\', ' + x.idx + ')" class="px-2 py-0.5 rounded bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 font-mono text-[10.5px] font-bold">Câu ' + (x.idx + 1) + ' (' + x.sec + 's)</button>').join('') + '</div>' : '<div class="text-[11px] text-emerald-700 font-semibold">✓ Tuyệt vời! Không có câu nào đọc ẩu.</div>') +
      '</div>' +
      '<div class="p-2.5 rounded-xl bg-white border border-amber-200 space-y-1.5">' +
        '<div class="font-bold text-amber-900">🐢 Đắn đo lâu (≥ 60s): <span class="font-mono">' + slowQuestions.length + ' câu</span></div>' +
        '<div class="text-[11px] text-slate-600">Dấu hiệu cần củng cố nền tảng lý thuyết để tăng tốc phản xạ phòng thi.</div>' +
        (slowQuestions.length > 0 ? '<div class="flex flex-wrap gap-1 pt-0.5">' + slowQuestions.map(x => '<button type="button" onclick="jumpFromQuestionNavigator(\'exam_review\', ' + x.idx + ')" class="px-2 py-0.5 rounded ' + (x.ok ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-900 border-amber-300') + ' border font-mono text-[10.5px] font-bold">Câu ' + (x.idx + 1) + ' (' + x.sec + 's)</button>').join('') + '</div>' : '<div class="text-[11px] text-emerald-700 font-semibold">✓ Tốc độ ra quyết định rất ổn định!</div>') +
      '</div>' +
    '</div>' +
  '</div>';
}

// -------------------------------------------------------------------------
// #9. CLINICAL COMPANION DRAWER TAB 5: ESSENTIAL HIGH-YIELD DRUGS (30+ DRUGS)
// -------------------------------------------------------------------------
const CLINICAL_ESSENTIAL_DRUGS = [
  { group: '🧠 Tâm thần học (S3.8)', name: 'Lithium Carbonate', mech: 'Chỉnh khí sắc (ức chế inositol monophosphatase, điều hòa dẫn truyền)', ind: 'Đầu tay Rối loạn cảm xúc lưỡng cực giai đoạn hưng cảm & dự phòng tái phát; giảm nguy cơ tự sát', se: 'Độc thận (đái tháo nhạt do thận), suy giáp, run tay, khoảng điều trị hẹp (0,6–1,2 mEq/L)', ci: 'Suy thận nặng, mất nước/hạ Na+, phụ nữ có thai 3 tháng đầu (dị tật Ebstein)' },
  { group: '🧠 Tâm thần học (S3.8)', name: 'SSRIs (Fluoxetine, Sertraline, Paroxetine)', mech: 'Ức chế tái hấp thu chọn lọc Serotonin (5-HT) tại khe synap', ind: 'Đầu tay Trầm cảm, Rối loạn lo âu, PTSD, OCD; Fluoxetine là thuốc số 1 được FDA duyệt cho Ăn vô độ tâm thần (BN)', se: 'Buồn nôn, mất ngủ, rối loạn chức năng tình dục, Hội chứng Serotonin nếu phối hợp sai', ci: 'CHỐNG CHỈ ĐỊNH phối hợp đồng thời MAOI hoặc Clomipramine (nguy cơ Hội chứng Serotonin); tránh đơn trị trong Hưng cảm' },
  { group: '🧠 Tâm thần học (S3.8)', name: 'Clomipramine (TCA)', mech: 'Chống trầm cảm 3 vòng — ức chế mạnh tái hấp thu Serotonin & Noradrenalin', ind: 'OCD kháng trị, xuất tinh sớm (dùng đơn độc thay thế SSRI)', se: 'Kháng cholinergic (khô miệng, bí tiểu, táo bón), hạ HA tư thế, kéo dài QTc', ci: 'NMCT cấp, block nhĩ thất, KHÔNG phối hợp chung SSRI (Hội chứng Serotonin)' },
  { group: '🧠 Tâm thần học (S3.8)', name: 'Haloperidol (Chống loạn thần cổ điển)', mech: 'Đối kháng mạnh thụ thể Dopamine D2', ind: 'Loạn thần cấp, kích động/mê sảng nặng, Tâm thần phân liệt thể paranoid', se: 'Hội chứng ngoại tháp (EPS: loạn trương lực cấp, Parkinson giả, đứng ngồi không yên), tăng Prolactin, hội chứng an thần kinh ác tính (NMS)', ci: 'Bệnh Parkinson, hôn mê ức chế TKTW, kéo dài khoảng QT nặng' },
  { group: '🧠 Tâm thần học (S3.8)', name: 'Olanzapine / Risperidone / Clozapine', mech: 'Chống loạn thần không điển hình (đối kháng 5-HT2A & D2)', ind: 'Đầu tay Tâm thần phân liệt & Hưng cảm cấp; Clozapine cho TTPL kháng trị', se: 'Hội chứng chuyển hóa (tăng cân, ĐTĐ, RL lipid — mạnh ở Olanzapine); Clozapine gây Mất bạch cầu hạt (phải kiểm tra CTM định kỳ)', ci: 'Clozapine chống chỉ định khi tiền sử giảm bạch cầu hạt / động kinh không kiểm soát' },
  { group: '🧠 Tâm thần học (S3.8)', name: 'Modafinil / Methylphenidate', mech: 'Thuốc kích thích thần kinh trung ương tăng tỉnh táo (điều biến Dopamine/Orexin)', ind: 'Rối loạn ngủ nhiều (Hypersomnia), Chứng ngủ rũ (Narcolepsy); Methylphenidate cho ADHD', se: 'Mất ngủ, hồi hộp, tăng huyết áp, đau đầu, chán ăn', ci: 'Tăng huyết áp nặng chưa kiểm soát, loạn nhịp tim nặng, lo âu/kích động nặng' },
  { group: '🫁 Lao & Bệnh Phổi (S3.12.2)', name: 'Phác đồ Lao nhạy cảm 2RHZE / 4RHE', mech: 'Rifampicin (ức chế RNA polymerase), Isoniazid (ức chế tổng hợp acid mycolic), Pyrazinamide, Ethambutol', ind: 'Lao phổi & Lao ngoài phổi nhạy cảm thuốc (2 tháng tấn công RHZE + 4 tháng duy trì RHE)', se: 'INH: viêm dây TK ngoại biên (dự phòng B6) & độc gan; RFP: nước tiểu đỏ cam & cảm ứng CYP450; PZA: tăng acid uric/Gout & độc gan; EMB: viêm thần kinh thị giác (mù màu đỏ-xanh)', ci: 'Viêm gan cấp nặng; EMB tránh dùng ở trẻ nhỏ không test thị lực được / viêm TK thị giác' },
  { group: '🍽️ Tiêu hóa (S2.7)', name: 'PPI (Omeprazole, Esomeprazole, Rabeprazole)', mech: 'Ức chế không hồi phục bơm proton H+/K+-ATPase ở tế bào thành dạ dày', ind: 'Loét dạ dày-tá tràng, GERD, phối hợp phác đồ tiệt trừ Helicobacter pylori (HP)', se: 'Giảm hấp thu B12/Mg/Ca dùng kéo dài, tăng nguy cơ nhiễm C. difficile', ci: 'NGỪNG PPI ít nhất 2 tuần (và kháng sinh/Bismuth 4 tuần) trước test thở/nội soi tìm HP tránh âm tính giả' },
  { group: '🍽️ Tiêu hóa (S2.7)', name: 'Phác đồ 4 thuốc có Bismuth (Tiệt trừ HP)', mech: 'PPI + Bismuth + Tetracycline + Metronidazole (14 ngày)', ind: 'Lựa chọn đầu tay tại vùng đề kháng Clarithromycin cao (> 15%, bao gồm Việt Nam)', se: 'Phân đen/lưỡi đen (Bismuth — lành tính), vị kim loại/hiệu ứng Disulfiram với rượu (Metronidazole)', ci: 'Tetracycline chống chỉ định ở phụ nữ có thai & trẻ < 8 tuổi (xỉn màu men răng)' },
  { group: '🚑 Cấp cứu & Dị ứng (S3.6 / S3.12.3)', name: 'Adrenalin (Epinephrine) — TT 51/2017/TT-BYT', mech: 'Chủ vận α1 (co mạch nâng HA), β1 (tăng nhịp/co bóp tim), β2 (giãn phế quản, ức chế dưỡng bào)', ind: 'THUỐC QUAN TRỌNG NHẤT & ĐẦU TAY trong cấp cứu Phản vệ độ II trở lên (tiêm bắp đùi giữa ngoài 1/2–1/3 ống 1mg ở người lớn)', se: 'Nhịp tim nhanh, run tay, tăng HA thoáng qua, loạn nhịp nếu tiêm tĩnh mạch nhanh sai chỉ định', ci: 'KHÔNG có chống chỉ định tuyệt đối trong phản vệ đe dọa tính mạng' },
  { group: '🚑 Cấp cứu & Dị ứng (S3.6)', name: 'Atropin & Pralidoxime (2-PAM)', mech: 'Atropin đối kháng Muscarinic; 2-PAM tái hoạt hóa men Cholinesterase', ind: 'Ngộ độc cấp hóa chất trừ sâu phospho hữu cơ (hội chứng cường Cholinergic)', se: 'Ngấm Atropin: da khô ấm, đồng tử giãn 3–5mm, nhịp tim 100–120 l/p, hết đờm dãi', ci: 'Không ngừng Atropin đột ngột; thận trọng ngộ độc Carbamate không cần 2-PAM' },
  { group: '🚑 Cấp cứu & Giảm đau (S3.6 / S3.7)', name: 'Morphine & Naloxone (Bậc 3 WHO)', mech: 'Morphine chủ vận thụ thể Opioid μ; Naloxone đối kháng cạnh tranh thụ thể Opioid', ind: 'Đau nặng / đau ung thư bậc 3 WHO (Morphine); Giải độc quá liều Opioid gây ức chế hô hấp (Naloxone)', se: 'Suy hô hấp, co đồng tử đầu đinh, táo bón, buồn nôn, dung nạp & lệ thuộc', ci: 'Suy hô hấp nặng không thông khí, chấn thương sọ não tăng áp lực nội sọ' },
  { group: '🦠 Truyền nhiễm & Kháng sinh (S3.10)', name: 'Vancomycin / Beta-lactam / Aminoglycoside', mech: 'Beta-lactam & Vancomycin ức chế tổng hợp vách tế bào; Aminoglycoside gắn 30S ức chế tổng hợp protein', ind: 'Vancomycin đầu tay tụ cầu vàng kháng Methicillin (MRSA); Aminoglycoside trực khuẩn Gram âm nặng', se: 'Vancomycin: Hội chứng người đỏ (Red Man — truyền chậm ≥ 60p) & độc thận; Aminoglycoside: Độc thận & độc tai không hồi phục', ci: 'Hiệu chỉnh liều chặt theo eGFR/CrCl và nồng độ đáy (TDM)' },
  { group: '⚛️ Hóa sinh & Chuyển hóa (S1.2 / Y3)', name: 'Allopurinol', mech: 'Ức chế cạnh tranh enzym Xanthine oxidase (chất tương tự cấu trúc Hypoxanthine)', ind: 'Giảm tổng hợp acid uric trong bệnh Gout mạn & dự phòng hội chứng ly giải u', se: 'Hội chứng dị ứng thuốc nặng (SJS/TEN — liên quan HLA-B*58:01 ở người châu Á)', ci: 'Không khởi trị đột ngột trong cơn Gout cấp đang tiến triển' },
  { group: '🩸 Nội tiết & Sinh sản (S2.11)', name: 'Estrogen tại chỗ vs Phytoestrogen (Mãn kinh)', mech: 'Estrogen gắn thụ thể ER giúp tăng sinh biểu mô âm đạo & duy trì dịch tiết', ind: 'Estrogen đặt/bôi âm đạo đầu tay cho khô teo âm đạo mãn kinh; Phytoestrogen/chất bôi trơn cho BN nguy cơ cao ung thư vú', se: 'Estrogen toàn thân tăng nguy cơ huyết khối tĩnh mạch, ung thư vú/nội mạc tử cung', ci: 'Tiền sử ung thư vú phụ thuộc estrogen, huyết khối tĩnh mạch sâu cấp, xuất huyết âm đạo chưa rõ nguyên nhân' }
];

function renderClinicalDrugsTabHtml(kw) {
  const q = String(kw || '').trim().toLowerCase();
  const matched = CLINICAL_ESSENTIAL_DRUGS.filter(d => {
    if (!q) return true;
    return (d.group + ' ' + d.name + ' ' + d.mech + ' ' + d.ind + ' ' + d.se + ' ' + d.ci).toLowerCase().includes(q);
  });
  if (matched.length === 0) {
    return '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy thuốc phù hợp với “' + escapeHtml(kw) + '”.</div>';
  }
  return matched.map(d =>
    '<div class="rounded-xl border border-slate-200 bg-white overflow-hidden text-xs">' +
      '<div class="px-3.5 py-2 bg-teal-50/80 border-b border-teal-200 flex items-center justify-between gap-2 flex-wrap">' +
        '<span class="font-extrabold text-teal-950">💊 ' + escapeHtml(d.name) + '</span>' +
        '<span class="px-2 py-0.5 rounded-full bg-white border border-teal-200 text-teal-800 text-[10px] font-bold">' + escapeHtml(d.group) + '</span>' +
      '</div>' +
      '<div class="p-3 space-y-1.5 leading-relaxed text-slate-700">' +
        '<div><strong class="text-slate-900">Cơ chế:</strong> ' + escapeHtml(d.mech) + '</div>' +
        '<div><strong class="text-emerald-800">Chỉ định trọng tâm:</strong> ' + escapeHtml(d.ind) + '</div>' +
        '<div><strong class="text-amber-900">Tác dụng phụ kinh điển:</strong> ' + escapeHtml(d.se) + '</div>' +
        '<div><strong class="text-rose-800">Chống chỉ định / Bẫy:</strong> ' + escapeHtml(d.ci) + '</div>' +
      '</div>' +
    '</div>'
  ).join('');
}

// -------------------------------------------------------------------------
// #10. AUTO CHEAT SHEET GENERATOR ("CHEAT SHEET CẤP TỐC 1 TỜ A4")
// -------------------------------------------------------------------------
function openAutoCheatSheetModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  const list = (Array.isArray(studyFilteredListCache) && studyFilteredListCache.length > 0) ? studyFilteredListCache : QUESTIONS_BANK;
  const traps = list.filter(q => q.is_trap);
  const wrong = list.filter(q => userProgress.answers && userProgress.answers.hasOwnProperty(q.id) && userProgress.answers[q.id] !== q.correct_idx);
  const keyItems = [];
  const seen = new Set();
  [...traps, ...wrong, ...list.slice(0, 35)].forEach(q => {
    if (!seen.has(q.id) && keyItems.length < 40) {
      seen.add(q.id);
      keyItems.push(q);
    }
  });

  titleEl.textContent = '📄 Cheat Sheet Cấp tốc — ' + ((activeCourseObj && activeCourseObj.shortName) || '') + ' (' + keyItems.length + ' ý trọng tâm)';
  bodyEl.innerHTML = '<div id="autoCheatSheetContent" class="space-y-3 text-xs">' +
    '<div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950">' +
      '<strong>⚡ Tổng hợp tự động:</strong> Gồm <strong>' + traps.length + '</strong> câu bẫy/hiệu đính, <strong>' + wrong.length + '</strong> câu bạn từng làm sai và các ý cốt lõi từ bộ lọc hiện tại (' + list.length + ' câu).' +
    '</div>' +
    (traps.length > 0
      ? '<div class="space-y-1.5"><div class="text-[11px] font-extrabold uppercase tracking-wider text-rose-800">⚠️ Điểm Bẫy &amp; Hiệu đính Y khoa Bắt buộc Nhớ (' + traps.length + ')</div>' +
          traps.slice(0, 15).map(q =>
            '<div class="p-2.5 rounded-xl border border-rose-200 bg-rose-50/40 space-y-0.5">' +
              '<div class="font-bold text-slate-900">#' + q.num + ' (' + escapeHtml(q.topic) + '): ' + escapeHtml(q.q.slice(0, 140)) + (q.q.length > 140 ? '…' : '') + '</div>' +
              '<div class="font-extrabold text-emerald-800">→ ' + escapeHtml(q.ans || (q.options && q.options[q.correct_idx]) || '') + '</div>' +
              (q.trap_note ? '<div class="text-rose-900">⚠️ ' + escapeHtml(q.trap_note) + '</div>' : '') +
            '</div>'
          ).join('') +
        '</div>'
      : '') +
    '<div class="space-y-1.5"><div class="text-[11px] font-extrabold uppercase tracking-wider text-teal-800">🎯 Bảng Ghi nhớ Nhanh Hỏi → Đáp (' + keyItems.length + ' mục)</div>' +
      '<div class="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white overflow-hidden">' +
        keyItems.map(q =>
          '<div class="p-2.5 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3">' +
            '<span class="font-mono font-bold text-slate-500 shrink-0">#' + q.num + '</span>' +
            '<div class="flex-1 text-slate-800 font-semibold">' + escapeHtml(q.q.slice(0, 150)) + (q.q.length > 150 ? '…' : '') + '</div>' +
            '<div class="sm:w-2/5 font-extrabold text-teal-900 bg-teal-50/60 px-2 py-1 rounded-lg border border-teal-200/70">→ ' + escapeHtml(String(q.ans || (q.options && q.options[q.correct_idx]) || '').replace(/^[A-E]\.\s*/i, '')) + '</div>' +
          '</div>'
        ).join('') +
      '</div>' +
    '</div>' +
  '</div>';

  footerEl.innerHTML =
    '<button type="button" onclick="copyAutoCheatSheetMarkdown()" class="px-3.5 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold">📋 Copy Markdown</button>' +
    '<button type="button" onclick="printAutoCheatSheetA4()" class="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold">🖨️ In 1 tờ A4 / PDF</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-xs font-semibold">Đóng</button>';
  modal.classList.remove('hidden');
}

function copyAutoCheatSheetMarkdown() {
  const list = (Array.isArray(studyFilteredListCache) && studyFilteredListCache.length > 0) ? studyFilteredListCache : QUESTIONS_BANK;
  const lines = ['# 📄 CHEAT SHEET CẤP TỐC — ' + ((activeCourseObj && activeCourseObj.subjectName) || activeCourseId), ''];
  list.slice(0, 40).forEach(q => {
    lines.push('- **#' + q.num + ' (' + q.topic + '):** ' + q.q.slice(0, 130) + ' → **' + (q.ans || (q.options && q.options[q.correct_idx]) || '') + '**' + (q.is_trap && q.trap_note ? ' _(⚠️ ' + q.trap_note + ')_' : ''));
  });
  copyTextWithToast(lines.join('\n'), '📋 Đã copy Cheat Sheet Markdown!');
}

function printAutoCheatSheetA4() {
  const box = document.getElementById('autoCheatSheetContent');
  const printContainer = document.getElementById('printSheetContainer');
  if (!box || !printContainer) return;
  printContainer.innerHTML =
    '<div style="font-family:sans-serif;padding:8px;">' +
      '<h1 style="font-size:15pt;font-weight:800;margin-bottom:6pt;">📄 CHEAT SHEET CẤP TỐC — ' + escapeHtml((activeCourseObj && activeCourseObj.subjectName) || activeCourseId) + '</h1>' +
      box.innerHTML +
    '</div>';
  closeCustomDataModal();
  setTimeout(() => window.print(), 120);
}

// -------------------------------------------------------------------------
// #14. BROWSER NOTIFICATIONS (POMODORO & SRS REMINDER)
// -------------------------------------------------------------------------
function isBrowserNotifyEnabled() {
  try { return localStorage.getItem(BROWSER_NOTIFY_PREF_KEY) === '1'; } catch (e) { return false; }
}

function toggleBrowserNotifications() {
  if (typeof Notification === 'undefined') {
    showToast('⚠️ Trình duyệt hiện tại không hỗ trợ thông báo đẩy (Notification API).');
    return;
  }
  if (isBrowserNotifyEnabled()) {
    try { localStorage.setItem(BROWSER_NOTIFY_PREF_KEY, '0'); } catch (e) {}
    syncBrowserNotifyButtonsUI();
    showToast('🔕 Đã tắt thông báo trình duyệt.');
    return;
  }
  if (Notification.permission === 'granted') {
    try { localStorage.setItem(BROWSER_NOTIFY_PREF_KEY, '1'); } catch (e) {}
    syncBrowserNotifyButtonsUI();
    sendStudyBrowserNotification('🔔 Đã bật Nhắc học ĐHYHN', 'Bạn sẽ nhận nhắc nhẹ khi hết phiên Pomodoro hoặc có câu SRS đến hạn.');
    showToast('🔔 Đã bật thông báo trình duyệt!');
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(perm => {
      if (perm === 'granted') {
        try { localStorage.setItem(BROWSER_NOTIFY_PREF_KEY, '1'); } catch (e) {}
        syncBrowserNotifyButtonsUI();
        sendStudyBrowserNotification('🔔 Đã bật Nhắc học ĐHYHN', 'Chúc bạn ôn tập thật hiệu quả!');
        showToast('🔔 Đã cấp quyền và bật thông báo trình duyệt!');
      } else {
        showToast('⚠️ Bạn chưa cấp quyền thông báo cho trình duyệt.');
      }
    });
  } else {
    showToast('⚠️ Trình duyệt đang chặn thông báo — hãy bật lại trong Cài đặt trang web.');
  }
}

function sendStudyBrowserNotification(title, body) {
  if (!isBrowserNotifyEnabled() || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  try {
    new Notification(title, { body: body || '', icon: 'favicon.svg' });
  } catch (e) {}
}

function syncBrowserNotifyButtonsUI() {
  const on = isBrowserNotifyEnabled();
  document.querySelectorAll('.notify-toggle-btn').forEach(btn => {
    btn.textContent = on ? '🔔 Nhắc học: BẬT' : '🔕 Nhắc học';
    btn.classList.toggle('bg-teal-50', on);
    btn.classList.toggle('text-teal-800', on);
    btn.classList.toggle('border-teal-300', on);
  });
}

// -------------------------------------------------------------------------
// #24 & #29. TELEMETRY RECORDERS (CIRCADIAN HOUR + FATIGUE + DAILY TIMELINE)
// -------------------------------------------------------------------------
function recordAnswerHourTelemetry(isCorrect) {
  try {
    const raw = localStorage.getItem(ANSWER_TELEMETRY_KEY);
    const data = raw ? JSON.parse(raw) : { byHour: {}, byPos: {} };
    const hr = String(new Date().getHours());
    if (!data.byHour[hr]) data.byHour[hr] = { c: 0, t: 0 };
    data.byHour[hr].t++;
    if (isCorrect) data.byHour[hr].c++;
    localStorage.setItem(ANSWER_TELEMETRY_KEY, JSON.stringify(data));
  } catch (e) {}
  recordDailyTimelineActivity('answer', { isCorrect });
}

function recordExamPositionFatigueTelemetry(questions, userAnswers) {
  try {
    const raw = localStorage.getItem(ANSWER_TELEMETRY_KEY);
    const data = raw ? JSON.parse(raw) : { byHour: {}, byPos: {} };
    (questions || []).forEach((q, idx) => {
      const bucket = idx < 10 ? '1-10' : (idx < 20 ? '11-20' : (idx < 30 ? '21-30' : '31+'));
      if (!data.byPos[bucket]) data.byPos[bucket] = { c: 0, t: 0 };
      data.byPos[bucket].t++;
      if (userAnswers && userAnswers.hasOwnProperty(q.id) && userAnswers[q.id] === q.correct_idx) {
        data.byPos[bucket].c++;
      }
    });
    localStorage.setItem(ANSWER_TELEMETRY_KEY, JSON.stringify(data));
  } catch (e) {}
  recordDailyTimelineActivity('exam', {});
}

function recordDailyTimelineActivity(kind, meta) {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const raw = localStorage.getItem(DAILY_TIMELINE_KEY);
    const map = raw ? JSON.parse(raw) : {};
    if (!map[today]) map[today] = { date: today, answered: 0, correct: 0, exams: 0, courses: {} };
    const day = map[today];
    const cname = (activeCourseObj && activeCourseObj.shortName) || activeCourseId || 'Học phần';
    day.courses[cname] = (day.courses[cname] || 0) + 1;
    if (kind === 'answer') {
      day.answered++;
      if (meta && meta.isCorrect) day.correct++;
    } else if (kind === 'exam') {
      day.exams++;
    }
    // Keep last 45 days
    const keys = Object.keys(map).sort().reverse().slice(0, 45);
    const trimmed = {};
    keys.forEach(k => { trimmed[k] = map[k]; });
    localStorage.setItem(DAILY_TIMELINE_KEY, JSON.stringify(trimmed));
  } catch (e) {}
}

// -------------------------------------------------------------------------
// #11 SRS FUNNEL & 7-DAY FORECAST, #12 WEAK-CONCEPT RADAR,
// #24 CIRCADIAN & FATIGUE, #25 HMU GRADE SIMULATOR, #29 DAILY TIMELINE
// -------------------------------------------------------------------------
function renderDeepAnalyticsInsightsSection() {
  const container = document.getElementById('anaDeepInsightsContainer');
  if (!container) return;

  // --- #11: SRS Memory Funnel & 7-Day Forecast ---
  const now = Date.now();
  const dayMs = 86400000;
  let unseen = 0, learning = 0, dueSoon = 0, mastered = 0;
  const forecast = [0, 0, 0, 0, 0, 0, 0];
  QUESTIONS_BANK.forEach(q => {
    const s = userProgress.srsData && userProgress.srsData[q.id];
    const hasAns = userProgress.answers && userProgress.answers.hasOwnProperty(q.id);
    if (!s && !hasAns) { unseen++; return; }
    const ivl = (s && Number(s.interval)) || 1;
    const due = (s && Number(s.dueAt)) || now;
    if (ivl >= 14) mastered++;
    else if (due <= now + 2 * dayMs) dueSoon++;
    else learning++;

    if (s && s.dueAt) {
      const diffDays = Math.floor((s.dueAt - now) / dayMs);
      const bucket = diffDays <= 0 ? 0 : (diffDays < 7 ? diffDays : -1);
      if (bucket >= 0) forecast[bucket]++;
    }
  });
  const totalQ = Math.max(1, QUESTIONS_BANK.length);
  const maxFc = Math.max(1, ...forecast);
  const fcBars = forecast.map((val, i) => {
    const h = Math.max(4, Math.round((val / maxFc) * 64));
    const lbl = i === 0 ? 'Hôm nay' : ('+' + i + 'n');
    return '<div class="flex flex-col items-center gap-1 flex-1">' +
      '<span class="text-[10px] font-mono font-bold text-slate-600">' + val + '</span>' +
      '<div class="w-full max-w-[30px] rounded-t-md ' + (i === 0 ? 'bg-indigo-600' : 'bg-teal-500/80') + '" style="height:' + h + 'px"></div>' +
      '<span class="text-[10px] text-slate-500 font-semibold">' + lbl + '</span>' +
    '</div>';
  }).join('');

  const srsFunnelHtml =
    '<div class="app-card p-4 sm:p-5 space-y-3">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div>' +
          '<h3 class="text-sm sm:text-base font-extrabold text-slate-900">🧠 Phễu Ghi nhớ SRS &amp; Dự báo Lịch ôn 7 ngày tới</h3>' +
          '<p class="text-[11px] text-slate-500">Phân tầng trí nhớ dài hạn cho ' + QUESTIONS_BANK.length + ' câu hỏi học phần hiện tại.</p>' +
        '</div>' +
        '<button type="button" onclick="rebalanceSrsQueue7Days()" class="px-3 py-1.5 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold transition">⚖️ Cân bằng lịch SRS</button>' +
      '</div>' +
      '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">' +
        '<div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200"><div class="text-[10.5px] text-slate-500 font-semibold">Chưa học</div><div class="text-lg font-black font-mono text-slate-800">' + unseen + '</div><div class="text-[10px] text-slate-400">' + Math.round((unseen / totalQ) * 100) + '%</div></div>' +
        '<div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200"><div class="text-[10.5px] text-amber-800 font-semibold">Sắp quên / Đến hạn</div><div class="text-lg font-black font-mono text-amber-900">' + dueSoon + '</div><div class="text-[10px] text-amber-700">' + Math.round((dueSoon / totalQ) * 100) + '%</div></div>' +
        '<div class="p-2.5 rounded-xl bg-sky-50 border border-sky-200"><div class="text-[10.5px] text-sky-800 font-semibold">Đang củng cố</div><div class="text-lg font-black font-mono text-sky-900">' + learning + '</div><div class="text-[10px] text-sky-700">' + Math.round((learning / totalQ) * 100) + '%</div></div>' +
        '<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-[10.5px] text-emerald-800 font-semibold">Thành thạo (≥14n)</div><div class="text-lg font-black font-mono text-emerald-900">' + mastered + '</div><div class="text-[10px] text-emerald-700">' + Math.round((mastered / totalQ) * 100) + '%</div></div>' +
      '</div>' +
      '<div class="pt-2 border-t border-slate-100">' +
        '<div class="text-[11px] font-bold text-slate-600 mb-2">📅 Dự báo số câu đến hạn SRS 7 ngày tới:</div>' +
        '<div class="flex items-end gap-2 h-24 px-2">' + fcBars + '</div>' +
      '</div>' +
    '</div>';

  // --- #12: Weak-Concept Keyword Radar ---
  const wrongQs = QUESTIONS_BANK.filter(q => userProgress.answers && userProgress.answers.hasOwnProperty(q.id) && userProgress.answers[q.id] !== q.correct_idx);
  const kwFreq = {};
  wrongQs.forEach(q => {
    const toks = typeof normalizeViTokens === 'function' ? normalizeViTokens(q.q + ' ' + (q.ans || '')) : new Set();
    toks.forEach(w => { if (w.length >= 4) kwFreq[w] = (kwFreq[w] || 0) + 1; });
  });
  const topWeakKws = Object.entries(kwFreq).sort((a, b) => b[1] - a[1]).slice(0, 12);
  const radarHtml =
    '<div class="app-card p-4 sm:p-5 space-y-3">' +
      '<div>' +
        '<h3 class="text-sm sm:text-base font-extrabold text-slate-900">🎯 Radar Lỗ hổng Từ khóa Bẫy (Weak-Concept Radar)</h3>' +
        '<p class="text-[11px] text-slate-500">Các khái niệm/thuật ngữ xuất hiện nhiều nhất trong ' + wrongQs.length + ' câu bạn từng làm sai — nhấn vào từ khóa để lọc ôn dứt điểm.</p>' +
      '</div>' +
      (topWeakKws.length > 0
        ? '<div class="flex flex-wrap gap-1.5">' + topWeakKws.map(([kw, cnt]) =>
            '<button type="button" onclick="drillWeakKeyword(\'' + escapeHtml(kw) + '\')" class="px-2.5 py-1.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-900 text-xs font-bold transition">🔍 ' + escapeHtml(kw) + ' <span class="font-mono text-rose-600">(' + cnt + ')</span></button>'
          ).join('') + '</div>'
        : '<div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold">✨ Chưa ghi nhận cụm từ khóa sai lặp lại trong học phần này!</div>') +
    '</div>';

  // --- #24: Circadian Golden-Hour & Fatigue Curve ---
  let tele = { byHour: {}, byPos: {} };
  try {
    const rawT = localStorage.getItem(ANSWER_TELEMETRY_KEY);
    if (rawT) tele = JSON.parse(rawT);
  } catch (e) {}
  const blocks = [
    { label: '🌅 Sáng (5h–11h)', hrs: [5,6,7,8,9,10,11] },
    { label: '☀️ Chiều (12h–17h)', hrs: [12,13,14,15,16,17] },
    { label: '🌆 Tối (18h–22h)', hrs: [18,19,20,21,22] },
    { label: '🌙 Đêm (23h–4h)', hrs: [23,0,1,2,3,4] }
  ].map(b => {
    let c = 0, t = 0;
    b.hrs.forEach(h => {
      const rec = tele.byHour && tele.byHour[String(h)];
      if (rec) { c += rec.c; t += rec.t; }
    });
    return { label: b.label, c, t, pct: t > 0 ? Math.round((c / t) * 100) : null };
  });
  const bestBlock = blocks.filter(b => b.t >= 3).sort((a, b) => b.pct - a.pct)[0];
  const posBuckets = ['1-10', '11-20', '21-30', '31+'].map(k => {
    const rec = tele.byPos && tele.byPos[k];
    return { k, t: rec ? rec.t : 0, pct: rec && rec.t > 0 ? Math.round((rec.c / rec.t) * 100) : null };
  });

  const circadianHtml =
    '<div class="app-card p-4 sm:p-5 space-y-3">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div>' +
          '<h3 class="text-sm sm:text-base font-extrabold text-slate-900">⏰ Khung Giờ Vàng &amp; Đường cong Sức bền Phòng thi</h3>' +
          '<p class="text-[11px] text-slate-500">Phân tích hiệu suất theo khung giờ trong ngày và mức suy giảm độ chính xác ở các câu cuối đề.</p>' +
        '</div>' +
        (bestBlock ? '<span class="px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold">🌟 Giờ vàng: ' + bestBlock.label + ' (' + bestBlock.pct + '%)</span>' : '') +
      '</div>' +
      '<div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">' +
        '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">' +
          '<div class="font-bold text-slate-700">Độ chính xác theo Khung giờ học:</div>' +
          blocks.map(b =>
            '<div class="space-y-0.5">' +
              '<div class="flex justify-between"><span>' + b.label + '</span><span class="font-mono font-bold">' + (b.pct !== null ? (b.pct + '% (' + b.t + ' câu)') : 'Chưa có dữ liệu') + '</span></div>' +
              '<div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full bg-teal-600 rounded-full" style="width:' + (b.pct || 0) + '%"></div></div>' +
            '</div>'
          ).join('') +
        '</div>' +
        '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">' +
          '<div class="font-bold text-slate-700">Đường cong Mệt mỏi theo Vị trí Câu thi:</div>' +
          posBuckets.map(p =>
            '<div class="space-y-0.5">' +
              '<div class="flex justify-between"><span>Câu ' + p.k + ' trong đề</span><span class="font-mono font-bold">' + (p.pct !== null ? (p.pct + '% (' + p.t + ' câu)') : 'Chưa có dữ liệu') + '</span></div>' +
              '<div class="w-full h-1.5 rounded-full bg-slate-200 overflow-hidden"><div class="h-full ' + (p.pct !== null && p.pct < 60 ? 'bg-rose-500' : 'bg-indigo-600') + ' rounded-full" style="width:' + (p.pct || 0) + '%"></div></div>' +
            '</div>'
          ).join('') +
        '</div>' +
      '</div>' +
    '</div>';

  // --- #29: Daily Study Timeline ---
  let tlMap = {};
  try {
    const rawTl = localStorage.getItem(DAILY_TIMELINE_KEY);
    if (rawTl) tlMap = JSON.parse(rawTl);
  } catch (e) {}
  const days = Object.values(tlMap).sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 10);
  const timelineHtml =
    '<div class="app-card p-4 sm:p-5 space-y-3">' +
      '<div class="flex flex-wrap items-center justify-between gap-2">' +
        '<div>' +
          '<h3 class="text-sm sm:text-base font-extrabold text-slate-900">📅 Nhật ký Tiến bộ Theo Ngày (Daily Study Timeline)</h3>' +
          '<p class="text-[11px] text-slate-500">Tự động lưu lại số câu đã ôn, độ chính xác và các học phần đã học mỗi ngày.</p>' +
        '</div>' +
        '<div class="flex items-center gap-1.5">' +
          '<button type="button" onclick="openHmuGradeSimulatorModal()" class="px-3 py-1.5 rounded-xl border border-teal-200 bg-teal-50 hover:bg-teal-100 text-teal-900 text-xs font-bold">🧮 Tính điểm ĐHYHN</button>' +
          '<button type="button" onclick="openStorageHealthAndMergerModal()" class="px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold">🩺 Bộ nhớ &amp; Gộp JSON</button>' +
        '</div>' +
      '</div>' +
      (days.length > 0
        ? '<div class="space-y-2">' + days.map(d => {
            const pct = d.answered > 0 ? Math.round((d.correct / d.answered) * 100) : 0;
            const cList = Object.keys(d.courses || {}).slice(0, 4).join(', ');
            return '<div class="p-2.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-wrap items-center justify-between gap-2 text-xs">' +
              '<div class="flex items-center gap-2.5 min-w-0">' +
                '<span class="px-2 py-0.5 rounded-lg bg-slate-900 text-white font-mono font-bold text-[11px] shrink-0">' + escapeHtml(d.date) + '</span>' +
                '<span class="text-slate-700 truncate"><strong>' + d.answered + '</strong> câu ôn (' + pct + '% đúng)' + (d.exams > 0 ? ' • <strong>' + d.exams + '</strong> đề thi' : '') + '</span>' +
              '</div>' +
              '<span class="text-[11px] text-teal-800 font-semibold truncate max-w-xs">' + escapeHtml(cList) + '</span>' +
            '</div>';
          }).join('') + '</div>'
        : '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500">Bắt đầu trả lời câu hỏi hoặc làm bài thi để hệ thống tự ghi nhận nhật ký theo ngày!</div>') +
    '</div>';

  container.innerHTML = srsFunnelHtml + radarHtml + circadianHtml + timelineHtml;
}

function rebalanceSrsQueue7Days() {
  const srs = userProgress.srsData || {};
  const now = Date.now();
  const dayMs = 86400000;
  const overdueIds = Object.keys(srs).filter(id => srs[id] && Number(srs[id].dueAt || 0) <= now);
  if (overdueIds.length <= 15) {
    showToast('✓ Lịch SRS hôm nay đang rất gọn (' + overdueIds.length + ' câu), không cần giãn lịch!');
    return;
  }
  overdueIds.forEach((id, idx) => {
    const spreadDay = Math.floor(idx / Math.ceil(overdueIds.length / 5));
    srs[id].dueAt = now + spreadDay * dayMs;
  });
  saveProgress();
  renderDeepAnalyticsInsightsSection();
  showToast('⚖️ Đã phân bổ đều ' + overdueIds.length + ' câu SRS quá hạn sang 5 ngày tới!');
}

function drillWeakKeyword(kw) {
  const si = document.getElementById('studySearchInput');
  const fs = document.getElementById('studyFilterStatus');
  if (fs) fs.value = 'all';
  if (si) si.value = kw;
  if (typeof switchTab === 'function') switchTab('study');
  if (typeof applyStudyFilters === 'function') applyStudyFilters();
  showToast('🎯 Đang lọc ôn các câu chứa từ khóa yếu: “' + kw + '”');
}

// -------------------------------------------------------------------------
// #25. HMU GRADE SIMULATOR (HỆ 10 & HỆ 4 A/B+/B/C+/C/D)
// -------------------------------------------------------------------------
function openHmuGradeSimulatorModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  titleEl.textContent = '🧮 Bảng Tính Quy đổi Điểm & Mục tiêu Thi Hết môn ĐHYHN';
  bodyEl.innerHTML = '<div class="space-y-4 text-xs">' +
    '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">' +
      '<div><label class="block font-bold text-slate-700 mb-1">Chuyên cần (Hệ 10)</label><input id="hmuSimCcScore" type="number" min="0" max="10" step="0.1" value="9.0" oninput="recalcHmuGradeSimulator()" class="app-input w-full px-2.5 py-1.5 font-mono font-bold" /></div>' +
      '<div><label class="block font-bold text-slate-700 mb-1">Trọng số CC (%)</label><input id="hmuSimCcW" type="number" min="0" max="50" value="10" oninput="recalcHmuGradeSimulator()" class="app-input w-full px-2.5 py-1.5 font-mono" /></div>' +
      '<div><label class="block font-bold text-slate-700 mb-1">Giữa kỳ / TH (Hệ 10)</label><input id="hmuSimMidScore" type="number" min="0" max="10" step="0.1" value="8.0" oninput="recalcHmuGradeSimulator()" class="app-input w-full px-2.5 py-1.5 font-mono font-bold" /></div>' +
      '<div><label class="block font-bold text-slate-700 mb-1">Trọng số GK/TH (%)</label><input id="hmuSimMidW" type="number" min="0" max="60" value="30" oninput="recalcHmuGradeSimulator()" class="app-input w-full px-2.5 py-1.5 font-mono" /></div>' +
    '</div>' +
    '<div id="hmuSimResultGrid" class="space-y-2.5"></div>' +
  '</div>';

  footerEl.innerHTML = '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold">Đóng</button>';
  modal.classList.remove('hidden');
  recalcHmuGradeSimulator();
}

function recalcHmuGradeSimulator() {
  const out = document.getElementById('hmuSimResultGrid');
  if (!out) return;
  const ccS = Math.min(10, Math.max(0, parseFloat(document.getElementById('hmuSimCcScore')?.value || '0') || 0));
  const ccW = Math.min(100, Math.max(0, parseFloat(document.getElementById('hmuSimCcW')?.value || '0') || 0));
  const midS = Math.min(10, Math.max(0, parseFloat(document.getElementById('hmuSimMidScore')?.value || '0') || 0));
  const midW = Math.min(100, Math.max(0, parseFloat(document.getElementById('hmuSimMidW')?.value || '0') || 0));
  const finW = Math.max(0, 100 - ccW - midW);
  if (finW <= 0) {
    out.innerHTML = '<div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 font-bold">⚠️ Tổng trọng số Chuyên cần + Giữa kỳ phải nhỏ hơn 100%!</div>';
    return;
  }
  const basePart = (ccS * ccW + midS * midW) / 100;
  const targets = [
    { grade: 'A', gpa: '4.0', min10: 8.5, cls: 'bg-emerald-50 border-emerald-300 text-emerald-950' },
    { grade: 'B+', gpa: '3.5', min10: 8.0, cls: 'bg-teal-50 border-teal-300 text-teal-950' },
    { grade: 'B', gpa: '3.0', min10: 7.0, cls: 'bg-sky-50 border-sky-200 text-sky-950' },
    { grade: 'C+', gpa: '2.5', min10: 6.5, cls: 'bg-indigo-50 border-indigo-200 text-indigo-950' },
    { grade: 'C', gpa: '2.0', min10: 5.5, cls: 'bg-amber-50 border-amber-200 text-amber-950' },
    { grade: 'D (Đạt)', gpa: '1.0', min10: 4.0, cls: 'bg-slate-50 border-slate-200 text-slate-800' }
  ];
  out.innerHTML =
    '<div class="p-2.5 rounded-xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">' +
      '<span>Trọng số bài thi Hết môn còn lại: <strong class="font-mono text-teal-300">' + finW + '%</strong></span>' +
      '<span>Điểm thành phần đã tích lũy: <strong class="font-mono text-amber-300">' + basePart.toFixed(2) + ' / ' + ((100 - finW) / 10).toFixed(1) + '</strong></span>' +
    '</div>' +
    '<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">' +
      targets.map(t => {
        const need = (t.min10 - basePart) / (finW / 100);
        const msg = need > 10
          ? '<span class="text-rose-700 font-extrabold">Không thể (&gt;10)</span>'
          : (need <= 0
            ? '<span class="text-emerald-700 font-extrabold">Đã chắc chắn đạt!</span>'
            : '<span class="font-mono text-base font-black">' + need.toFixed(2) + ' / 10</span>');
        return '<div class="p-3 rounded-xl border space-y-1 ' + t.cls + '">' +
          '<div class="flex items-center justify-between font-extrabold"><span>Mục tiêu ' + t.grade + '</span><span class="font-mono text-[11px]">GPA ' + t.gpa + '</span></div>' +
          '<div class="text-[11px] opacity-80">Tổng kết ≥ ' + t.min10.toFixed(1) + ' cần thi cuối kỳ:</div>' +
          '<div>' + msg + '</div>' +
        '</div>';
      }).join('') +
    '</div>';
}

// -------------------------------------------------------------------------
// #28. SMART BACKUP MERGER & STORAGE HEALTH
// -------------------------------------------------------------------------
function openStorageHealthAndMergerModal() {
  const modal = document.getElementById('customDataModal');
  const titleEl = document.getElementById('customDataModalTitle');
  const bodyEl = document.getElementById('customDataModalBody');
  const footerEl = document.getElementById('customDataModalFooter');
  if (!modal || !titleEl || !bodyEl || !footerEl) return;

  let totalBytes = 0;
  const rows = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      const v = localStorage.getItem(k) || '';
      const bytes = (k.length + v.length) * 2;
      totalBytes += bytes;
      if (k.startsWith('hmu_')) rows.push({ key: k, kb: +(bytes / 1024).toFixed(1) });
    }
  } catch (e) {}
  rows.sort((a, b) => b.kb - a.kb);
  const totalKb = +(totalBytes / 1024).toFixed(1);
  const quotaPct = Math.min(100, Math.round((totalKb / 5120) * 100));

  titleEl.textContent = '🩺 Sức khỏe Bộ nhớ Trình duyệt & Gộp Dữ liệu 2 Thiết bị Thông minh';
  bodyEl.innerHTML = '<div class="space-y-4 text-xs">' +
    '<div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">' +
      '<div class="flex items-center justify-between font-extrabold text-slate-800">' +
        '<span>💾 Dung lượng localStorage đang dùng</span>' +
        '<span class="font-mono text-teal-800">' + totalKb + ' KB / ~5.120 KB (' + quotaPct + '%)</span>' +
      '</div>' +
      '<div class="w-full h-2 rounded-full bg-slate-200 overflow-hidden"><div class="h-full ' + (quotaPct > 75 ? 'bg-rose-500' : 'bg-teal-600') + ' rounded-full" style="width:' + quotaPct + '%"></div></div>' +
      '<div class="max-h-36 overflow-y-auto divide-y divide-slate-200 bg-white rounded-lg border border-slate-200">' +
        rows.slice(0, 12).map(r => '<div class="px-2.5 py-1.5 flex justify-between font-mono text-[11px]"><span class="truncate text-slate-700">' + escapeHtml(r.key) + '</span><span class="font-bold text-slate-900 shrink-0">' + r.kb + ' KB</span></div>').join('') +
      '</div>' +
    '</div>' +
    '<div class="p-3.5 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-2.5">' +
      '<div class="font-extrabold text-indigo-950">🔀 Gộp File Sao lưu Thông minh (Không ghi đè mất tiến độ cũ)</div>' +
      '<p class="text-slate-700 leading-relaxed">Chọn file sao lưu <code>.json</code> từ thiết bị khác (hỗ trợ cả file 1 môn lẫn file <strong>All-in-One 21 môn</strong>). Hệ thống sẽ <strong>GỘP (Merge)</strong>: giữ lại toàn bộ câu đã làm, hợp nhất câu đánh dấu ⭐, câu ghim 📌, ghi chú Comment và lịch sử phiên thi của cả 2 máy!</p>' +
      '<label class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer transition">' +
        '<span>📥 Chọn file .json để Gộp thông minh</span>' +
        '<input type="file" accept=".json,application/json" class="hidden" onchange="handleSmartMergeBackupFile(event)" />' +
      '</label>' +
    '</div>' +
  '</div>';

  footerEl.innerHTML =
    '<button type="button" onclick="cleanupStaleTempStorage()" class="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 text-amber-900 text-xs font-bold">🧹 Dọn nháp tạm</button>' +
    '<button type="button" onclick="closeCustomDataModal()" class="px-4 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold">Đóng</button>';
  modal.classList.remove('hidden');
}

function cleanupStaleTempStorage() {
  try {
    localStorage.removeItem('hmu_exam_draft_recovery_v1');
    showToast('🧹 Đã dọn dẹp bản nháp thi tạm thời!');
    openStorageHealthAndMergerModal();
  } catch (e) {}
}

function mergeCourseProgressObjects(localObj, incomingObj) {
  const base = JSON.parse(JSON.stringify(localObj || {}));
  const inc = incomingObj || {};
  base.answers = Object.assign({}, inc.answers || {}, base.answers || {});
  base.bookmarks = Object.assign({}, base.bookmarks || {}, inc.bookmarks || {});
  base.pinnedHighYield = Object.assign({}, base.pinnedHighYield || {}, inc.pinnedHighYield || {});
  base.errorTags = Object.assign({}, inc.errorTags || {}, base.errorTags || {});
  base.flashcardRatings = Object.assign({}, inc.flashcardRatings || {}, base.flashcardRatings || {});
  base.srsData = Object.assign({}, inc.srsData || {}, base.srsData || {});
  // Merge inlineComments & inlineHighlights without duplicates
  base.inlineComments = base.inlineComments || {};
  Object.entries(inc.inlineComments || {}).forEach(([qid, arr]) => {
    const existing = Array.isArray(base.inlineComments[qid]) ? base.inlineComments[qid] : [];
    const seen = new Set(existing.map(x => (x.quote || '') + '|' + (x.note || '')));
    (Array.isArray(arr) ? arr : []).forEach(c => {
      const k = (c.quote || '') + '|' + (c.note || '');
      if (!seen.has(k)) { existing.push(c); seen.add(k); }
    });
    base.inlineComments[qid] = existing;
  });
  // Merge sessions deduped by id or date+title
  const histA = Array.isArray(base.sessions) ? base.sessions : [];
  const histB = Array.isArray(inc.sessions) ? inc.sessions : [];
  const seenH = new Set(histA.map(s => s.id || ((s.date || '') + '|' + (s.title || ''))));
  histB.forEach(s => {
    const k = s.id || ((s.date || '') + '|' + (s.title || ''));
    if (!seenH.has(k)) { histA.push(s); seenH.add(k); }
  });
  base.sessions = histA.slice(0, 60);
  return base;
}

function handleSmartMergeBackupFile(evt) {
  const file = evt.target && evt.target.files && evt.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    try {
      const parsed = JSON.parse(String(e.target.result || ''));
      let mergedCourses = 0;
      if (parsed && parsed.format === 'HMU_ALL_COURSES_BACKUP_V1' && parsed.coursesData) {
        Object.entries(parsed.coursesData).forEach(([cid, bundle]) => {
          const cMeta = COURSE_BANKS_DATA[cid];
          if (!cMeta || !bundle || !bundle.progress) return;
          const key = cMeta.storageNamespace + '_progress';
          let cur = {};
          try { cur = JSON.parse(localStorage.getItem(key) || '{}'); } catch (err) {}
          const merged = mergeCourseProgressObjects(cur, bundle.progress);
          localStorage.setItem(key, JSON.stringify(merged));
          mergedCourses++;
        });
      } else if (parsed && (parsed.answers || parsed.progress)) {
        const inc = parsed.progress || parsed;
        userProgress = mergeCourseProgressObjects(userProgress, inc);
        saveProgress();
        mergedCourses = 1;
      } else {
        throw new Error('Định dạng không hỗ trợ');
      }
      if (typeof loadProgress === 'function') loadProgress();
      if (typeof updateTopStats === 'function') updateTopStats();
      if (typeof applyStudyFilters === 'function') applyStudyFilters();
      if (typeof renderAnalyticsDashboard === 'function') renderAnalyticsDashboard();
      closeCustomDataModal();
      showToast('🔀 Đã gộp thông minh dữ liệu cho ' + mergedCourses + ' học phần (bảo toàn 100% tiến độ cũ)!');
    } catch (err) {
      showToast('❌ Không thể đọc/gộp file JSON: ' + err.message);
    }
  };
  reader.readAsText(file);
}

// -------------------------------------------------------------------------
// #30. RE-TAKE & REMIX EXAM HISTORY ("THI LẠI ĐỀ ĐÃ NỘP")
// -------------------------------------------------------------------------
function retakeSavedExamSession(sessionIdx, onlyWrong) {
  const s = userProgress.sessions && userProgress.sessions[sessionIdx];
  if (!s) return;
  const ids = onlyWrong
    ? (Array.isArray(s.wrongQuestionIds) ? s.wrongQuestionIds : [])
    : (Array.isArray(s.questionIds) ? s.questionIds : []);

  let pool = [];
  if (ids.length > 0) {
    const idSet = new Set(ids);
    pool = QUESTIONS_BANK.filter(q => idSet.has(q.id));
  }
  if (pool.length === 0) {
    if (onlyWrong) {
      pool = QUESTIONS_BANK.filter(q => userProgress.answers && userProgress.answers.hasOwnProperty(q.id) && userProgress.answers[q.id] !== q.correct_idx);
    } else {
      pool = shuffleArray(QUESTIONS_BANK).slice(0, Math.min(QUESTIONS_BANK.length, Number(s.total) || 37));
    }
  }
  if (pool.length === 0) {
    showToast('⚠️ Không tìm thấy câu hỏi tương ứng để thi lại!');
    return;
  }
  const mins = Math.max(5, Math.ceil(pool.length * 0.8));
  const title = (onlyWrong ? '🎯 Thi lại Câu sai — ' : '🔁 Thi lại Đề cũ — ') + (s.title || 'Phiên trước') + ' (' + pool.length + ' câu)';
  if (typeof switchTab === 'function') switchTab('exam');
  if (typeof startExamSession === 'function') startExamSession(shuffleArray(pool), title, mins);
}
