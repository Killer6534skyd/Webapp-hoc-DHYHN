#!/usr/bin/env node
/**
 * Kiểm tra toàn diện cấu trúc project, cú pháp JavaScript và tính toàn vẹn dữ liệu 16 học phần.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');

function assert(cond, msg) {
  if (!cond) {
    console.error('❌ LỖI:', msg);
    process.exit(1);
  }
}

// 1. Kiểm tra các đường dẫn CSS/JS trong index.html
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const assetRefs = [
  ...Array.from(indexHtml.matchAll(/<link\s+rel="stylesheet"\s+href="((?!https?:\/\/)[^"]+)"/g)).map(m => m[1]),
  ...Array.from(indexHtml.matchAll(/<script\s+src="((?!https?:\/\/)[^"]+)"><\/script>/g)).map(m => m[1]),
];

assert(assetRefs.length > 0, 'Không tìm thấy thẻ nạp CSS/JS cục bộ trong index.html');
for (const rel of assetRefs) {
  const full = path.join(ROOT, rel);
  assert(fs.existsSync(full), `File được tham chiếu trong index.html không tồn tại: ${rel}`);
}
console.log(`✓ Đã kiểm tra ${assetRefs.length} liên kết CSS/JS trong index.html.`);

// 2. Kiểm tra cú pháp (node --check) toàn bộ file .js
const jsFiles = assetRefs.filter(r => r.endsWith('.js'));
for (const rel of jsFiles) {
  execFileSync(process.execPath, ['--check', path.join(ROOT, rel)], { stdio: 'inherit' });
}
console.log(`✓ Toàn bộ ${jsFiles.length} file JavaScript đều hợp lệ cú pháp.`);

// 3. Kiểm tra dữ liệu 22 học phần và hàm hydrateCourseData
const sandbox = {
  localStorage: { getItem: () => null, setItem: () => {} },
  window: { addEventListener: () => {} },
  document: { getElementById: () => null },
};
vm.createContext(sandbox);

const dataScripts = jsFiles.filter(r => r.startsWith('data/'));
for (const rel of dataScripts) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
}

const courses = sandbox.COURSE_BANKS_DATA || {};
const courseIds = Object.keys(courses);
assert(courseIds.length >= 22, `Số lượng học phần không đủ (hiện có ${courseIds.length})`);

const OPT_META_LEAK_RE = /(phục dựng|đã sửa|đáp án thay đổi|đáp án gốc|đề gốc bị|đề gốc ghi|đề gốc gõ|phương án câu\s*\d+|bị khuyết|thiếu phương án|bổ sung phương án|hoy đại loại|viêm gì đấy|gì đấy|gì gì|j đấy|giữ nguyên đáp án|theo chuẩn bài giảng|dựa trên hệ thống|phương án [A-E]\s*\(|^\s*[A-E]\s*[.)]\s*$|^\s*[A-E]\s*[.)]\s*(?:\.\.\.|…)|(?:…|\.\.\.)\s*do\b|\*\*|^\s*[A-E]\s*[.)]\s*(?:sai vì:|đúng vì:|đối chiếu|lưu ý:|hiệu đính:|câu hỏi gốc|theo bài giảng|xem lại|chọn cái này|chuẩn hóa kiến thức)|:\)\)|:\(\(|haizz|1 cj đó|k có đáp án|chọn A để xác nhận|câu hỏi tự luận|\[hiệu đính|\[bổ sung|chốt đáp án|đáp án cần chọn|không nhớ|clbtntn|chị chọn|mình đã chọn|\bvcl\b|\bờm\b|\bt chọn\b|\btrong slide\b|=>\s*loại|=>\s*chọn|→\s*chọn|->\s*chọn|\?\?|\(lưu ý\b|\(đề khác\b|\(chắc là\b|\(cái này\)|\(hình như\b|\(ờ không nhầm|\(nhận định sai|\(đây là đặc điểm của|\(check sách|\(theo t\b|hoàn toàn chính xác|trúng hết|rv\s*k\d|yhtt)/i;
const OPT_MERGED_RE = /\s+[B-F]\.\s+(?!Mác\b|coli\b|aureus\b|pylori\b|pneumoniae\b|pyogenes\b|agalactiae\b|typhi\b|suis\b|trachomatis\b|gonorrhoeae\b|pallidum\b|vaginalis\b|histolytica\b|falciparum\b|vivax\b|malariae\b|ovale\b|duodenale\b|americanus\b|stercoralis\b|spiralis\b|solium\b|saginata\b|granulosus\b|trichiura\b|lumbricoides\b|vermicularis\b|tuberculosis\b|leprae\b|influenzae\b|meningitidis\b|diphtheriae\b|tetani\b|botulinum\b|perfringens\b|difficile\b|jejuni\b|cholerae\b|pestis\b|anthracis\b|pertussis\b|burgdorferi\b|interrogans\b|tsutsugamushi\b|prowazekii\b|rickettsii\b|gondii\b|lamblia\b|cruzi\b|brucei\b|donovani\b|mansoni\b|japonicum\b|haematobium\b|sinensis\b|hepatica\b|buski\b|westermani\b|bancrofti\b|malayi\b|volvulus\b|loa\b|albicans\b|neoformans\b|fumigatus\b|flavus\b|jirovecii\b|hominis\b|genitalium\b|urealyticum\b|pneumophila\b|aeruginosa\b|mirabilis\b|marcescens\b|cloacae\b|faecalis\b|faecium\b|epidermidis\b|saprophyticus\b|mutans\b|viridans\b|bovis\b|enterica\b|dysenteriae\b|flexneri\b|sonnei\b|monocytogenes\b|cereus\b|subtilis\b|fragilis\b|melaninogenicus\b|nucleatum\b|israelii\b|asteroides\b|catarrhalis\b|parainfluenzae\b|ducreyi\b|tularensis\b|melitensis\b|abortus\b|mallei\b|pseudomallei\b|baumannii\b|maltophilia\b|mác\b|ăngghen\b|lênin\b|xanh\b|phuriê\b|morơ\b|mably\b|ôoen\b|nana\b|diminuta\b|latum\b)[\dA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ]/;
const OPT_GLUED_NEXT_Q_RE = /\s+(?:Câu\s*\d+\s*[:.]|\d{1,2}\.\s+[A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ])/;
const STEM_META_LEAK_RE = /(phục dựng|đã sửa|đáp án thay đổi|đề gốc bị|bị khuyết hoàn toàn|câu hỏi phục dựng|\[khôi phục|\[đề gốc\]|chốt đáp án|đáp án cần chọn|không nhớ|clbtntn|chị chọn(?:\s+[A-E]\b|\s+(?:câu|đáp án|ý))|mình đã chọn|bài này khó đó|lỗi cần kiểm định|kiểm định toàn bộ nội dung|(?:^|\n)\s*đáp án\s*:\s*[\-\+\dA-E]|câu \d+ để trống|đánh số \d+ lần)/i;
const ANS_CASE_LEAK_RE = /Tổng hợp Case/i;
const ANS_MULTI_CAU_RE = /Câu\s*\d+\s*:/gi;
const EXP_MULTI_SUB_RE = /(?:^|\n)\s*(?:[-•*+]\s*)?(?:\d+\.\s*)?\*{0,2}(?:Câu\s*\d+(?:\.\d+)?|Ý\s*\d+(?:\.\d+)?|Tiểu\s*câu\s*\d+|Câu\s*hỏi\s*\d+)\s*[:.\-–(]/gi;

const VN_DIAC_RE = /[àáâãèéêìíòóôõùúăđĩũơưạ-ỹÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ]/;
const VN_VCV_RE = /[aeiouyàáâãèéêìíòóôõùúăĩũơưạ-ỹAEIOUYÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĨŨƠƯẠ-Ỹ][bcdfghjklmnpqrstvwxzđBCDFGHJKLMNPQRSTVWXZĐ]+[aeiouyàáâãèéêìíòóôõùúăĩũơưạ-ỹAEIOUYÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĨŨƠƯẠ-Ỹ]/;
const VN_LOAN_ALLOW_RE = /^(?:saccarozơ|fructozơ|glucozơ|mantozơ|lactozơ|galactozơ|ribozơ|pentozơ|hexozơ|đisulfua|đisunfua|photphát|axetyl|étudiants|xpáctaquýt|mácxít|xanhximông|arítxtốt|giêrắcdơ|đêmôcrít|nêđéclan|phoiơbắc|pêriclét|bônsêvích|phalănggiơ|phriđrích|mátxcơva|vlađimia|vâyđơmayơ|bergonié|clérambault|crédè|épidermique|ménière|sjögren|barré|behçet|chédiak|déjérine|ménétrier|sézary|calvé|rönne|nơron|glôcôm|tômát|tômađô|tômanđô|grắccơ|babớp|ăngghen|lênin|đuyrinh|phuriê|rôbớt|uyxntenli|môrenly|morơ|platôn|ximông|mêliê|giêrắc|hêghen|êpiquya|gôta|phiđen|castrô|toffơlơ|amiăng|lasègue|séquard|urê|lôgíc|sáclơ|đácuyn|ôxít|axít|bazơ|pôlime|clorua|florua|bromua|iođua|sunfua|ôxi|hiđrô|nitơ|cacbon|ôzôn|amôniac|mêtan|êtan|êtilen|benzen|phênol|mócphin|côđêin|hêrôin|quinin|nicôtin|côcain|axpirin|pênixilin|prôtêin|prôtôn|êlectron|lôgarit|vítamin|hêmôglôbin)$/i;

function findGluedVnWord(str) {
  const words = String(str || '').match(/[\p{L}]+/gu) || [];
  for (const w of words) {
    if (!VN_DIAC_RE.test(w) || VN_LOAN_ALLOW_RE.test(w)) continue;
    if (VN_VCV_RE.test(w)) return w;
  }
  return null;
}

function jaccardExpSimilarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  const wa = new Set(a.toLowerCase().split(/\s+/).filter(w => w.length > 2));
  const wb = new Set(b.toLowerCase().split(/\s+/).filter(w => w.length > 2));
  let inter = 0;
  for (const w of wa) if (wb.has(w)) inter++;
  const uni = wa.size + wb.size - inter;
  return uni ? inter / uni : 0;
}

function isTrueFalseOptions(opts) {
  if (!Array.isArray(opts) || opts.length !== 2) return false;
  const bodies = opts.map(o => String(o || '').replace(/^[A-E]\s*[.)]\s*/i, '').trim().toLowerCase());
  return bodies.some(b => /^đúng\b/.test(b)) && bodies.some(b => /^sai\b/.test(b));
}

let totalQuestions = 0;
for (const cid of courseIds) {
  const c = sandbox.hydrateCourseData(courses[cid]);
  assert(Array.isArray(c.questions) && c.questions.length > 0, `Học phần ${cid} không có câu hỏi`);
  const clusterGroups = new Map();
  for (const q of c.questions) {
    assert(q.id && typeof q.q === 'string', `Câu hỏi thiếu id hoặc nội dung trong học phần ${cid}`);
    assert(Array.isArray(q.options) && q.options.length >= 2, `Câu hỏi ${q.id} (${cid}) thiếu phương án lựa chọn`);
    assert(
      q.options.length >= 3 || isTrueFalseOptions(q.options),
      `Câu hỏi ${q.id} (${cid}) có <= 2 phương án nhưng không phải câu Đúng/Sai hợp lệ: ${JSON.stringify(q.options)}`
    );
    assert(
      typeof q.correct_idx === 'number' && q.correct_idx >= 0 && q.correct_idx < q.options.length,
      `Câu hỏi ${q.id} (${cid}) có correct_idx không hợp lệ: ${q.correct_idx}`
    );

    // Chặn rò rỉ đáp án toàn bộ Case & giải thích thêm trong q.ans (bắt buộc đồng bộ với phương án đúng)
    const ansStr = String(q.ans || '').trim();
    const corrOptStr = String(q.options[q.correct_idx] || '').trim();
    assert(ansStr === corrOptStr, `Câu hỏi ${q.id} (${cid}) có q.ans không khớp phương án đúng: "${ansStr.slice(0, 80)}" != "${corrOptStr.slice(0, 80)}"`);
    assert(!ANS_CASE_LEAK_RE.test(ansStr), `Câu hỏi ${q.id} (${cid}) có q.ans rò rỉ đáp án cả Case ("Tổng hợp Case"): "${ansStr.slice(0, 100)}"`);
    assert((ansStr.match(ANS_MULTI_CAU_RE) || []).length < 2, `Câu hỏi ${q.id} (${cid}) có q.ans chứa nhiều đáp án Câu khác nhau: "${ansStr.slice(0, 100)}"`);
    assert(!(ansStr.includes(' | ') && /(?:Câu\s*\d+|Ý\s*\d+)/i.test(ansStr)), `Câu hỏi ${q.id} (${cid}) có q.ans ghép đáp án nhiều ý bằng dấu |: "${ansStr.slice(0, 100)}"`);

    // Chặn giải thích dồn nhiều câu con trong 1 câu hỏi thân chung (stem_id)
    if (q.stem_id) {
      if (!clusterGroups.has(q.stem_id)) clusterGroups.set(q.stem_id, []);
      clusterGroups.get(q.stem_id).push(q);
      const expStr = String(q.exp || '');
      const multiSubHits = expStr.match(EXP_MULTI_SUB_RE) || [];
      assert(multiSubHits.length < 2, `Câu hỏi thân chung ${q.id} (${cid}) đang đổ giải thích của nhiều câu con (${multiSubHits.length} mục Câu/Ý) vào cùng 1 câu`);
    }

    const stemBody = q.q.replace(/^Câu\s*\d+\s*\([^)]*\)\.\s*/i, '');
    assert(!STEM_META_LEAK_RE.test(stemBody), `Câu hỏi ${q.id} (${cid}) chứa nội dung meta/phục dựng/rò rỉ đáp án trong thân câu hỏi: "${stemBody.slice(0, 100)}"`);
    const gluedStem = findGluedVnWord(stemBody);
    assert(!gluedStem, `Câu hỏi ${q.id} (${cid}) có từ tiếng Việt bị dính chữ trong thân câu hỏi: "${gluedStem}"`);
    const seenOpts = new Set();
    q.options.forEach((opt, idx) => {
      const s = String(opt || '').trim();
      assert(s.length >= 2, `Câu hỏi ${q.id} (${cid}) có phương án [${idx}] rỗng`);
      assert(!OPT_META_LEAK_RE.test(s), `Câu hỏi ${q.id} (${cid}) có phương án [${idx}] bị lỗi meta/placeholder/rò rỉ: "${s.slice(0, 80)}"`);
      const optBody = s.replace(/^[A-E]\s*[.)]\s*/, '');
      const gluedOpt = findGluedVnWord(optBody);
      assert(!gluedOpt, `Câu hỏi ${q.id} (${cid}) có từ tiếng Việt bị dính chữ trong phương án [${idx}]: "${gluedOpt}"`);
      assert(!OPT_MERGED_RE.test(optBody), `Câu hỏi ${q.id} (${cid}) có phương án [${idx}] bị dính ghép nhiều đáp án: "${s.slice(0, 80)}"`);
      assert(!OPT_GLUED_NEXT_Q_RE.test(optBody), `Câu hỏi ${q.id} (${cid}) có phương án [${idx}] bị dính nội dung câu hỏi kế tiếp: "${s.slice(0, 80)}"`);
      const opens = (s.match(/\(/g) || []).length;
      const closes = (s.match(/\)/g) || []).length;
      assert(opens === closes, `Câu hỏi ${q.id} (${cid}) có phương án [${idx}] bị cắt cụt ngoặc đơn: "${s.slice(0, 80)}"`);
      const norm = s.replace(/^[A-E]\s*[.)]\s*/i, '').trim();
      assert(!seenOpts.has(norm), `Câu hỏi ${q.id} (${cid}) có phương án bị trùng lặp: "${norm.slice(0, 80)}"`);
      seenOpts.add(norm);
    });

    // Đảm bảo các câu hỏi thân chung của học phần Tâm thần (và các bộ chuẩn hóa mới) đều giải thích rõ từng phương án sai
    if (cid === 's38_tam_than' && q.stem_id && q.options.length >= 3) {
      const expStr = String(q.exp || '');
      const wrongIdx = expStr.search(/PHƯƠNG ÁN KHÁC SAI|PHÂN TÍCH.*SAI|PHƯƠNG ÁN SAI|các phương án sai|loại trừ/i);
      assert(wrongIdx >= 0, `Câu hỏi thân chung ${q.id} (${cid}) thiếu mục phân tích tại sao các phương án khác sai`);
      const wrongSlice = expStr.slice(wrongIdx);
      for (let idx = 0; idx < q.options.length; idx++) {
        if (idx === q.correct_idx) continue;
        const letter = String.fromCharCode(65 + idx);
        const hasLetter = new RegExp('(?:^|[\\s\\-•+(*,])' + letter + '(?:\\s*[:(\\.\\-,]|\\s+sai|\\s+và|\\s+là|\\s*\\))', 'm').test(wrongSlice);
        assert(hasLetter, `Câu hỏi thân chung ${q.id} (${cid}) chưa giải thích tại sao phương án ${letter} sai`);
      }
    }
  }

  // Chặn giải thích trùng lặp / dùng chung giữa các câu con trong cùng 1 chùm thân chung (stem_id)
  for (const [sid, qs] of clusterGroups.entries()) {
    if (qs.length < 2) continue;
    for (let i = 0; i < qs.length; i++) {
      for (let j = i + 1; j < qs.length; j++) {
        const sim = jaccardExpSimilarity(String(qs[i].exp || ''), String(qs[j].exp || ''));
        assert(
          sim < 0.45,
          `Chùm thân chung ${sid} (${cid}) có 2 câu con (${qs[i].id} & ${qs[j].id}) dùng chung/trùng lặp giải thích (Jaccard=${sim.toFixed(2)})`
        );
      }
    }
  }
  totalQuestions += c.questions.length;
}

// 4. Kiểm tra storageNamespace không trùng lặp, cluster qIds hợp lệ & đồng bộ số câu trên TopBar index.html
const usedNamespaces = new Set();
for (const cid of courseIds) {
  const c = courses[cid];
  assert(c.storageNamespace && !usedNamespaces.has(c.storageNamespace), `Học phần ${cid} bị thiếu hoặc trùng storageNamespace: ${c.storageNamespace}`);
  usedNamespaces.add(c.storageNamespace);

  const qIdSet = new Set();
  const qNumSet = new Set();
  for (const q of c.questions) {
    assert(!qIdSet.has(q.id), `Học phần ${cid} có trùng ID câu hỏi: ${q.id}`);
    assert(!qNumSet.has(q.num), `Học phần ${cid} có trùng số câu num: ${q.num}`);
    qIdSet.add(q.id);
    qNumSet.add(q.num);
    if (q.stem_id && c.clusters) {
      assert(c.clusters[q.stem_id], `Câu hỏi ${q.id} (${cid}) tham chiếu stem_id không tồn tại trong clusters: ${q.stem_id}`);
    }
  }
  if (c.clusters) {
    for (const [sid, cl] of Object.entries(c.clusters)) {
      assert(Array.isArray(cl.qIds) && cl.qIds.length > 0, `Chùm Case ${sid} (${cid}) thiếu danh sách qIds`);
      for (const qid of cl.qIds) {
        assert(qIdSet.has(qid), `Chùm Case ${sid} (${cid}) tham chiếu qId không tồn tại: ${qid}`);
      }
    }
  }
}

const topBarBtns = Array.from(indexHtml.matchAll(/id="quickCourseBtn-([^"]+)"[\s\S]*?\((\d+(?:\.\d+)?)\s*câu\)/g));
for (const m of topBarBtns) {
  const cid = m[1];
  const shown = parseInt(m[2].replace(/\./g, ''), 10);
  if (courses[cid]) {
    assert(shown === courses[cid].questions.length, `Nhãn số câu trên TopBar của ${cid} bị lệch (${shown} != ${courses[cid].questions.length})`);
  }
}

console.log(`✓ Đã xác thực toàn vẹn ${courseIds.length} học phần với tổng cộng ${totalQuestions} câu hỏi (0 rò rỉ đáp án Case, 0 giải thích gộp câu, 0 phương án lỗi).`);
