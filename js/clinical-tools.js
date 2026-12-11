/**
 * Clinical Companion — Tra cứu Hằng số Xét nghiệm & Thang điểm Lâm sàng (Chuẩn ĐHYHN & Bộ Y tế)
 * Phím tắt: L để mở/đóng nhanh khi đang ôn tập hoặc làm đề.
 */

const CLINICAL_LAB_GROUPS = [
  {
    id: 'cbc',
    title: '🩸 Huyết học — Công thức máu',
    tags: 'huyet hoc cong thuc mau rbc hb hct mcv mch wbc plt bach cau hong cau tieu cau',
    rows: [
      { name: 'Hồng cầu (RBC)', range: 'Nam: 4,2 – 5,8 T/L • Nữ: 3,9 – 5,4 T/L', note: 'Thiếu máu khi giảm Hb/Hct' },
      { name: 'Hemoglobin (Hb)', range: 'Nam: 130 – 160 g/L • Nữ: 120 – 150 g/L', note: 'WHO: Thiếu máu khi Nam < 130, Nữ < 120, Thai phụ < 110 g/L' },
      { name: 'Hematocrit (Hct)', range: 'Nam: 0,40 – 0,50 L/L • Nữ: 0,35 – 0,45 L/L', note: 'Tăng ≥ 20% so với nền: cô đặc máu (SXH Dengue)' },
      { name: 'MCV / MCH / MCHC', range: 'MCV: 80–100 fL • MCH: 27–32 pg • MCHC: 320–360 g/L', note: 'Phân loại thiếu máu hồng cầu nhỏ/bình thường/to' },
      { name: 'Bạch cầu (WBC)', range: '4,0 – 10,0 G/L', note: 'Neu: 45–75% • Lym: 20–40% • Eos: 1–6% • Mono: 2–8%' },
      { name: 'Tiểu cầu (PLT)', range: '150 – 400 G/L', note: '< 100 G/L: giảm tiểu cầu; < 20 G/L: nguy cơ xuất huyết tự phát' },
      { name: 'Hồng cầu lưới', range: '0,5 – 1,5% (25 – 75 G/L)', note: 'Đánh giá đáp ứng sinh máu của tủy xương' }
    ]
  },
  {
    id: 'coag',
    title: '🧬 Đông cầm máu cơ bản',
    tags: 'dong mau pt inr aptt fibrinogen d-dimer dic',
    rows: [
      { name: 'PT (Prothrombin Time)', range: '70 – 140% (11 – 14 giây)', note: 'Đánh giá con đường đông máu ngoại sinh (VII, X, V, II, I)' },
      { name: 'INR', range: '0,8 – 1,2 (Đích chống đông: 2,0 – 3,0)', note: 'Van tim cơ học hai lá: đích 2,5 – 3,5' },
      { name: 'aPTT', range: '25 – 38 giây (rAPTT < 1,2)', note: 'Đánh giá con đường nội sinh; theo dõi Heparin không phân đoạn' },
      { name: 'Fibrinogen', range: '2,0 – 4,0 g/L', note: 'Giảm trong DIC, tiêu sợi huyết, suy gan nặng' },
      { name: 'D-dimer', range: '< 500 ng/mL FEU', note: 'Giá trị dự báo âm cao để loại trừ DVT/PE ở nhóm nguy cơ thấp' }
    ]
  },
  {
    id: 'biochem',
    title: '🧪 Sinh hóa máu (Gan – Thận – Chuyển hóa)',
    tags: 'sinh hoa glucose hba1c ure creatinin ast alt ggt bilirubin albumin protein cholesterol ldl hdl triglycerid acid uric',
    rows: [
      { name: 'Glucose máu đói', range: '3,9 – 5,5 mmol/L', note: 'Tiền ĐTĐ: 5,6–6,9 • ĐTĐ: ≥ 7,0 mmol/L (≥ 2 lần hoặc kèm triệu chứng)' },
      { name: 'HbA1c', range: '< 5,7%', note: 'Tiền ĐTĐ: 5,7 – 6,4% • Chẩn đoán ĐTĐ: ≥ 6,5%' },
      { name: 'Ure máu', range: '2,5 – 7,5 mmol/L', note: 'Ure > 7 mmol/L là tiêu chí "U" trong CURB-65' },
      { name: 'Creatinin máu', range: 'Nam: 62 – 106 µmol/L • Nữ: 44 – 80 µmol/L', note: 'Ước tính eGFR theo CKD-EPI; KDIGO AKI tăng ≥ 26,5 µmol/L trong 48h' },
      { name: 'Acid uric', range: 'Nam: 200 – 420 µmol/L • Nữ: 140 – 360 µmol/L', note: 'Tăng acid uric máu: nguy cơ Gout, hội chứng ly giải u' },
      { name: 'AST (GOT) / ALT (GPT)', range: '< 40 U/L (Nữ thường < 35 U/L)', note: 'Tăng > 10 lần: viêm gan cấp, ngộ độc, thiếu máu gan; AST/ALT > 2 gợi ý rượu' },
      { name: 'GGT / ALP', range: 'GGT: Nam < 60, Nữ < 40 U/L • ALP: 30 – 120 U/L', note: 'Tăng ưu thế trong hội chứng tắc mật, tổn thương đường mật' },
      { name: 'Bilirubin toàn phần / trực tiếp', range: 'TP: < 17 µmol/L • TT: < 4,3 µmol/L', note: 'Vàng da lâm sàng thường rõ khi Bilirubin TP > 34 – 40 µmol/L' },
      { name: 'Protein TP / Albumin', range: 'Protein: 65 – 82 g/L • Albumin: 35 – 50 g/L', note: 'Giảm Albumin: xơ gan, hội chứng thận hư, suy dinh dưỡng' },
      { name: 'Bilan Lipid (Đói)', range: 'TC < 5,2 • LDL-C < 3,4 • TG < 1,7 • HDL-C > 1,0/1,3 mmol/L', note: 'Mục tiêu LDL-C thấp hơn ở bệnh nhân nguy cơ tim mạch cao/rất cao' }
    ]
  },
  {
    id: 'electrolytes',
    title: '⚡ Điện giải & Dấu ấn Viêm / Tim mạch',
    tags: 'dien giai natri kali clo calci magie crp procalcitonin troponin bnp lactate',
    rows: [
      { name: 'Natri (Na⁺)', range: '135 – 145 mmol/L', note: 'Hạ Na⁺ nặng < 120 mmol/L nguy cơ phù não, co giật; bù không quá 8–10 mmol/L/24h' },
      { name: 'Kali (K⁺)', range: '3,5 – 5,0 mmol/L', note: 'K⁺ > 6,5 mmol/L hoặc có thay đổi ECG (sóng T cao nhọn, QRS giãn): cấp cứu' },
      { name: 'Clo (Cl⁻)', range: '98 – 107 mmol/L', note: 'Dùng tính Anion Gap = Na⁺ − (Cl⁻ + HCO₃⁻)' },
      { name: 'Calci toàn phần / ion hóa', range: 'TP: 2,15 – 2,55 mmol/L • Ca²⁺ ion: 1,15 – 1,35 mmol/L', note: 'Hiệu chỉnh theo Albumin: Ca hiệu chỉnh = Ca đo + 0,02 × (40 − Albumin g/L)' },
      { name: 'CRP / Procalcitonin (PCT)', range: 'CRP < 5 mg/L • PCT < 0,05 ng/mL', note: 'PCT > 0,5 ng/mL gợi ý nhiễm khuẩn hệ thống; > 2,0 nguy cơ cao sốc nhiễm khuẩn' },
      { name: 'Lactate máu động mạch', range: '0,5 – 2,0 mmol/L', note: 'Lactate > 2 mmol/L dù đã bù dịch: tiêu chí sốc nhiễm khuẩn (Sepsis-3)' },
      { name: 'NT-proBNP / Troponin', range: 'NT-proBNP < 125 pg/mL (cấp: loại trừ < 300)', note: 'hs-Troponin động học tăng/giảm > bách phân vị 99: tổn thương cơ tim cấp' }
    ]
  },
  {
    id: 'abg',
    title: '🫁 Khí máu Động mạch (ABG)',
    tags: 'khi mau dong mach abg ph paco2 pao2 hco3 be sao2 anion gap toan kiem',
    rows: [
      { name: 'pH máu động mạch', range: '7,35 – 7,45', note: '< 7,35: Toan máu • > 7,45: Kiềm máu' },
      { name: 'PaCO₂', range: '35 – 45 mmHg', note: '> 45: ưu thán (toan hô hấp) • < 35: giảm thán (kiềm hô hấp)' },
      { name: 'PaO₂ / SaO₂', range: 'PaO₂: 80 – 100 mmHg • SaO₂: 95 – 100%', note: 'Suy hô hấp giảm oxy máu: PaO₂ < 60 mmHg (khí phòng); ARDS: PaO₂/FiO₂ ≤ 300' },
      { name: 'HCO₃⁻ (Bicarbonate)', range: '22 – 26 mmol/L', note: '< 22: toan chuyển hóa • > 26: kiềm chuyển hóa' },
      { name: 'Kiềm dư (BE)', range: '-2 đến +2 mmol/L', note: 'Phản ánh thành phần chuyển hóa độc lập với CO₂' },
      { name: 'Anion Gap (AG)', range: '8 – 12 mEq/L (không tính K⁺)', note: 'Toan chuyển hóa tăng AG (MUDPILES): DKA, toan lactic, suy thận, ngộ độc Methanol/Salicylat' }
    ]
  },
  {
    id: 'csf',
    title: '🧠 Dịch não tủy (CSF) — Đối chiếu Viêm màng não',
    tags: 'dich nao tuy csf viem mang nao mu lao virus te bao protein glucose',
    rows: [
      { name: 'Bình thường', range: 'Trong suốt • Áp lực 7–18 cmH₂O • BC < 5/mm³ (Lympho)', note: 'Protein 0,15 – 0,45 g/L • Glucose ≥ 2/3 đường máu (2,5 – 4,4 mmol/L)' },
      { name: 'Viêm màng não Mủ (Vi khuẩn)', range: 'Đục / Áp lực tăng • BC tăng cao (> 1000/mm³, ưu thế Neu > 80%)', note: 'Protein tăng cao (> 1 g/L) • Glucose giảm rõ (< 1/2 đường máu, thường < 2,2 mmol/L)' },
      { name: 'Viêm màng não Lao', range: 'Trong hoặc ánh vàng • BC 50 – 500/mm³ (ưu thế Lympho)', note: 'Protein tăng cao (1 – 5 g/L) • Glucose giảm (< 1/2 đường máu) • Cl⁻ giảm' },
      { name: 'Viêm màng não Virus', range: 'Trong • BC tăng nhẹ–vừa (10 – 500/mm³, ưu thế Lympho)', note: 'Protein bình thường hoặc tăng nhẹ (< 1 g/L) • Glucose bình thường' }
    ]
  },
  {
    id: 'urine',
    title: '💧 Nước tiểu (10 thông số cơ bản)',
    tags: 'nuoc tieu ty trong ph protein nitrit bach cau hong cau ceton',
    rows: [
      { name: 'Tỷ trọng / pH', range: 'Tỷ trọng: 1,010 – 1,025 • pH: 4,8 – 7,4', note: 'Tỷ trọng cố định ~1,010: gợi ý suy giảm khả năng cô đặc ống thận' },
      { name: 'Protein / Glucose / Ceton', range: 'Âm tính', note: 'Protein niệu > 3,5 g/24h: ngưỡng thận hư; Ceton (+): DKA, nhịn đói kéo dài' },
      { name: 'Bạch cầu (LEU) / Nitrit', range: 'Âm tính', note: 'Nitrit (+) đặc hiệu cao cho trực khuẩn Gram âm (E. coli) trong nhiễm khuẩn tiết niệu' }
    ]
  }
];

const CLINICAL_SCORES = [
  {
    id: 'gcs',
    title: '🧠 Glasgow Coma Scale (GCS — 3 đến 15 điểm)',
    courses: ['s28_than_kinh_hanh_vi', 's36_gmhs_hscc', 's310_truyen_nhiem'],
    tags: 'glasgow gcs hon me chan thuong so nao y thuc',
    interactive: 'gcs',
    summary: 'Đánh giá mức độ rối loạn ý thức: Mắt (E: 1–4) + Lời nói (V: 1–5) + Vận động (M: 1–6).',
    points: [
      '<strong>Mắt (E):</strong> 4 = Mở tự nhiên • 3 = Gọi mở • 2 = Kích thích đau mở • 1 = Không mở.',
      '<strong>Lời nói (V):</strong> 5 = Trả lời đúng, nhanh • 4 = Lẫn lộn • 3 = Từ vô nghĩa • 2 = Âm thanh vô nghĩa • 1 = Không đáp ứng.',
      '<strong>Vận động (M):</strong> 6 = Làm theo lệnh • 5 = Gạt đúng chỗ đau • 4 = Co chi tránh đau • 3 = Gấp cứng mất vỏ • 2 = Duỗi cứng mất não • 1 = Không đáp ứng.',
      '<strong>Phân mức CTSN & xử trí:</strong> 13–15 = Nhẹ • 9–12 = Trung bình • <strong>≤ 8 = Hôn mê nặng (chỉ định đặt NKQ bảo vệ đường thở)</strong>.'
    ]
  },
  {
    id: 'anaphylaxis',
    title: '🚨 Phân độ Phản vệ & Phác đồ Adrenalin (TT 51/2017/TT-BYT)',
    courses: ['s312_3_di_ung', 's36_gmhs_hscc', 's22_ntmd', 's311_csskbd'],
    tags: 'phan ve soc phan ve adrenalin thong tu 51 di ung cap cuu',
    summary: '4 mức độ nặng tăng dần (có thể diễn tiến rất nhanh từ độ nhẹ sang nặng); Adrenalin tiêm bắp là thuốc thiết yếu số 1.',
    points: [
      '<strong>Độ I (Nhẹ):</strong> Chỉ có triệu chứng da, tổ chức dưới da và niêm mạc (mày đay, ngứa, phù mạch).',
      '<strong>Độ II (Nặng):</strong> Có từ ≥ 2 cơ quan: da/niêm mạc, hô hấp (khó thở nhanh nông, tức ngực, khàn tiếng), tiêu hóa (đau bụng, nôn), tuần hoàn (nhịp nhanh hoặc HA chưa tụt/tăng).',
      '<strong>Độ III (Nguy kịch):</strong> Tắc nghẽn đường thở (tiếng rít thanh quản, phù thanh quản), thở nhanh/khò khè/tím tái, rối loạn ý thức/vật vã/hôn mê, sốc (mạch nhanh nhỏ, tụt HA).',
      '<strong>Độ IV:</strong> Ngừng hô hấp, ngừng tuần hoàn.',
      '<strong>Liều Adrenalin 1 mg/1 mL (tiêm bắp 1/3 giữa mặt trước ngoài đùi):</strong> Người lớn <strong>1/2 – 1 ống (0,5 – 1 mg)</strong>; Trẻ em <strong>0,01 mg/kg</strong> (tối đa 0,3 – 0,5 mg). Nhắc lại mỗi 3–5 phút đến khi mạch, HA ổn định.'
    ]
  },
  {
    id: 'curb65',
    title: '🫁 CURB-65 (Đánh giá nặng Viêm phổi cộng đồng)',
    courses: ['s312_2_lao', 's36_gmhs_hscc', 's310_truyen_nhiem', 's311_csskbd'],
    tags: 'curb65 viem phoi cap ho hap',
    interactive: 'curb65',
    summary: 'Mỗi tiêu chí dương tính = 1 điểm (tổng 0–5 điểm) giúp quyết định điều trị ngoại trú, nội trú hay ICU.',
    points: [
      '<strong>C</strong> (Confusion): Lú lẫn mới xuất hiện (AMT ≤ 8 điểm).',
      '<strong>U</strong> (Urea): Ure máu > 7 mmol/L (BUN > 19 mg/dL).',
      '<strong>R</strong> (Respiratory rate): Nhịp thở ≥ 30 lần/phút.',
      '<strong>B</strong> (Blood pressure): Huyết áp tâm thu < 90 mmHg hoặc tâm trương ≤ 60 mmHg.',
      '<strong>65</strong>: Tuổi ≥ 65.',
      '<strong>Hướng xử trí:</strong> 0–1đ: Điều trị ngoại trú • 2đ: Nhập viện khoa Nội / theo dõi sát • <strong>≥ 3đ: Viêm phổi nặng, nhập viện / cân nhắc ICU (đặc biệt 4–5đ)</strong>.'
    ]
  },
  {
    id: 'who_pain',
    title: '🎗️ Thang Giảm đau 3 Bậc WHO (Ung thư học & CSGN)',
    courses: ['s37_s38_ung_thu', 's311_csskbd', 's312_1_phcn'],
    tags: 'dau who giam dau ung thu morphin tramadol paracetamol csgn',
    summary: 'Nguyên tắc 4 đúng: Ưu tiên đường uống • Đúng giờ (không chờ đau mới uống) • Theo bậc thang • Cá thể hóa liều.',
    points: [
      '<strong>Bậc 1 (Đau nhẹ, VAS 1–3):</strong> Thuốc giảm đau không opioid (Paracetamol, NSAIDs) ± thuốc hỗ trợ (chống trầm cảm, chống co giật cho đau thần kinh, corticoid).',
      '<strong>Bậc 2 (Đau vừa, VAS 4–6):</strong> Opioid yếu (Codein, Tramadol) + thuốc bậc 1 ± thuốc hỗ trợ.',
      '<strong>Bậc 3 (Đau nặng, VAS 7–10):</strong> Opioid mạnh (Morphin, Fentanyl, Oxycodone, Methadone) ± thuốc bậc 1 ± thuốc hỗ trợ.',
      '<strong>Lưu ý thi ĐHYHN:</strong> Morphin KHÔNG có liều trần (tăng dần đến khi hết đau hoặc gặp tác dụng phụ không dung nạp); luôn dự phòng táo bón khi dùng opioid kéo dài.'
    ]
  },
  {
    id: 'child_pugh',
    title: '🟡 Phân loại Child-Pugh (Đánh giá mức độ Xơ gan)',
    courses: ['s310_truyen_nhiem', 's37_s38_ung_thu', 's36_gmhs_hscc'],
    tags: 'child pugh xo gan suy gan bilirubin albumin inr co truong benh nao gan',
    summary: '5 thông số (mỗi thông số 1–3 điểm; tổng 5–15 điểm): Child A (5–6), Child B (7–9), Child C (10–15).',
    points: [
      '<strong>Bilirubin toàn phần (µmol/L):</strong> 1đ (< 34) • 2đ (34 – 50) • 3đ (> 50).',
      '<strong>Albumin máu (g/L):</strong> 1đ (> 35) • 2đ (28 – 35) • 3đ (< 28).',
      '<strong>INR:</strong> 1đ (< 1,7) • 2đ (1,7 – 2,3) • 3đ (> 2,3).',
      '<strong>Cổ trướng:</strong> 1đ (Không) • 2đ (Nhẹ–vừa, đáp ứng lợi tiểu) • 3đ (Nhiều, khó kiểm soát).',
      '<strong>Bệnh não gan:</strong> 1đ (Không) • 2đ (Độ I – II) • 3đ (Độ III – IV).'
    ]
  },
  {
    id: 'cha2ds2vasc',
    title: '❤️ CHA₂DS₂-VASc (Nguy cơ Đột quỵ trong Rung nhĩ)',
    courses: ['s28_than_kinh_hanh_vi', 's36_gmhs_hscc', 's311_csskbd'],
    tags: 'cha2ds2 vasc rung nhi dot quy chong dong tim mach',
    summary: 'Thang điểm 0–9 giúp quyết định chỉ định chống đông đường uống dự phòng đột quỵ ở rung nhĩ không do bệnh van tim.',
    points: [
      '<strong>C</strong> (Suy tim sung huyết / LVEF ≤ 40%): +1 • <strong>H</strong> (Tăng huyết áp): +1.',
      '<strong>A₂</strong> (Tuổi ≥ 75): <strong>+2</strong> • <strong>D</strong> (Đái tháo đường): +1.',
      '<strong>S₂</strong> (Tiền sử đột quỵ / TIA / thuyên tắc mạch): <strong>+2</strong>.',
      '<strong>V</strong> (Bệnh mạch máu: NMCT cũ, PAD, mảng xơ vữa ĐMC): +1 • <strong>A</strong> (Tuổi 65–74): +1 • <strong>Sc</strong> (Giới nữ): +1.',
      '<strong>Chỉ định:</strong> Nam ≥ 2 hoặc Nữ ≥ 3 → khuyến cáo mạnh dùng chống đông đường uống (NOAC/VKA); Nam = 1 hoặc Nữ = 2 → cân nhắc.'
    ]
  },
  {
    id: 'wells_pe',
    title: '🩸 Thang điểm Wells (Thuyên tắc phổi — PE)',
    courses: ['s36_gmhs_hscc', 's37_s38_ung_thu', 's312_1_phcn'],
    tags: 'wells pe dvt huyet khoi tinh mach sau thuyen tac phoi',
    summary: 'Ước lượng xác suất lâm sàng tiền nghiệm để lựa chọn D-dimer hay chụp CT động mạch phổi (CTPA).',
    points: [
      'Dấu hiệu lâm sàng DVT (<strong>+3</strong>) • Chẩn đoán khác ít khả năng hơn PE (<strong>+3</strong>).',
      'Nhịp tim > 100 l/p (<strong>+1,5</strong>) • Bất động ≥ 3 ngày hoặc phẫu thuật trong 4 tuần (<strong>+1,5</strong>) • Tiền sử DVT/PE (<strong>+1,5</strong>).',
      'Ho ra máu (<strong>+1</strong>) • Ung thư đang tiến triển hoặc điều trị trong 6 tháng (<strong>+1</strong>).',
      '<strong>Phân tầng 2 bậc:</strong> ≤ 4đ = Ít khả năng PE (làm D-dimer để loại trừ) • <strong>> 4đ = Nhiều khả năng PE (chụp CTPA ngay)</strong>.'
    ]
  },
  {
    id: 'nihss',
    title: '🧠 Phân độ NIHSS & Cửa sổ Điều trị Đột quỵ Não',
    courses: ['s28_than_kinh_hanh_vi', 's36_gmhs_hscc', 's312_1_phcn'],
    tags: 'nihss dot quy nao tieu soi huyet rt-pa thieu mau nao',
    summary: '11 mục khám thần kinh định lượng (0–42 điểm) đánh giá mức độ nặng của đột quỵ thiếu máu não cấp.',
    points: [
      '<strong>0đ:</strong> Không triệu chứng • <strong>1–4đ:</strong> Đột quỵ nhẹ • <strong>5–15đ:</strong> Trung bình • <strong>16–20đ:</strong> Trung bình–nặng • <strong>21–42đ:</strong> Nặng.',
      '<strong>Cửa sổ vàng Tiêu sợi huyết đường tĩnh mạch (rt-PA / Alteplase):</strong> Trong vòng <strong>≤ 4,5 giờ</strong> từ lúc khởi phát (hoặc lần cuối thấy bình thường), sau khi loại trừ xuất huyết não trên CT/MRI và các chống chỉ định.',
      '<strong>Lấy huyết khối cơ học (tắc mạch lớn tuần hoàn trước):</strong> Chuẩn trong <strong>≤ 6 giờ</strong> (có thể mở rộng 6–24 giờ nếu còn vùng tranh tối tranh sáng phù hợp theo DAWN/DEFUSE-3).'
    ]
  },
  {
    id: 'figo_tnm',
    title: '🔬 Nguyên tắc TNM (AJCC 8th) & FIGO 2018 (Ung thư CTC)',
    courses: ['s37_s38_ung_thu', 's211_sinh_duc_sinh_san'],
    tags: 'tnm ajcc figo 2018 ung thu co tu cung giai doan',
    summary: 'Hệ thống phân giai đoạn nền tảng hay thi trong Module Ung thư học S3.7/S3.8 và Sản phụ khoa.',
    points: [
      '<strong>TNM:</strong> T (kích thước/xâm lấn u nguyên phát: Tis tại chỗ, T1–T4) • N (hạch vùng: N0–N3) • M (di căn xa: M0 chưa, M1 có di căn xa — luôn xếp Giai đoạn IV).',
      '<strong>FIGO 2018 Ung thư cổ tử cung (điểm mới hay bẫy thi):</strong> Cho phép sử dụng CĐHA và GPB để phân giai đoạn; có di căn hạch chậu xếp <strong>IIIC1</strong>, hạch cạnh động mạch chủ bụng xếp <strong>IIIC2</strong>.',
      '<strong>Giai đoạn chính FIGO 2018:</strong> I (khu trú CTC; IB1 <2cm, IB2 2–<4cm, IB3 ≥4cm) • II (lan ngoài tử cung nhưng chưa tới 1/3 dưới âm đạo hoặc thành chậu; IIB xâm lấn dây chằng rộng) • III (1/3 dưới âm đạo IIIA, thành chậu/ứ nước thận IIIB, hạch IIIC) • IV (niêm mạc bàng quang/trực tràng IVA, di căn xa IVB).'
    ]
  }
];

let clinicalDrawerOpen = false;
let clinicalActiveTab = 'labs';
let clinicalGcsState = { e: 4, v: 5, m: 6 };
let clinicalCurbState = { c: false, u: false, r: false, b: false, a65: false };

function openClinicalDrawer(defaultTab) {
  const drawer = document.getElementById('clinicalCompanionDrawer');
  const backdrop = document.getElementById('clinicalDrawerBackdrop');
  if (!drawer) return;
  if (defaultTab === 'labs' || defaultTab === 'scores') {
    clinicalActiveTab = defaultTab;
  }
  clinicalDrawerOpen = true;
  drawer.classList.remove('hidden');
  if (backdrop) backdrop.classList.remove('hidden');
  requestAnimationFrame(() => {
    drawer.classList.add('clinical-drawer-open');
  });
  renderClinicalDrawerContent();
}

function closeClinicalDrawer() {
  const drawer = document.getElementById('clinicalCompanionDrawer');
  const backdrop = document.getElementById('clinicalDrawerBackdrop');
  clinicalDrawerOpen = false;
  if (drawer) {
    drawer.classList.remove('clinical-drawer-open');
    drawer.classList.add('hidden');
  }
  if (backdrop) backdrop.classList.add('hidden');
}

function toggleClinicalDrawer() {
  if (clinicalDrawerOpen) closeClinicalDrawer();
  else openClinicalDrawer();
}

function switchClinicalDrawerTab(tab) {
  clinicalActiveTab = tab;
  renderClinicalDrawerContent();
}

function setClinicalGcsPart(part, val) {
  clinicalGcsState[part] = Number(val);
  renderClinicalDrawerContent();
}

function toggleClinicalCurbItem(key) {
  clinicalCurbState[key] = !clinicalCurbState[key];
  renderClinicalDrawerContent();
}

function renderInteractiveGcsWidget() {
  const total = clinicalGcsState.e + clinicalGcsState.v + clinicalGcsState.m;
  let badge = 'Nhẹ (13–15đ)';
  let badgeCls = 'bg-emerald-100 text-emerald-900 border-emerald-300';
  if (total <= 8) {
    badge = 'Hôn mê nặng (≤ 8đ — Chỉ định bảo vệ đường thở / NKQ)';
    badgeCls = 'bg-rose-100 text-rose-900 border-rose-300';
  } else if (total <= 12) {
    badge = 'Trung bình (9–12đ — Theo dõi sát thần kinh)';
    badgeCls = 'bg-amber-100 text-amber-900 border-amber-300';
  }
  return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">' +
    '<div class="flex items-center justify-between gap-2 flex-wrap">' +
      '<span class="font-extrabold text-slate-800">🧮 Tính nhanh GCS:</span>' +
      '<span class="px-2 py-0.5 rounded-lg border font-bold ' + badgeCls + '">E' + clinicalGcsState.e + 'V' + clinicalGcsState.v + 'M' + clinicalGcsState.m + ' = ' + total + '/15 • ' + badge + '</span>' +
    '</div>' +
    '<div class="grid grid-cols-1 sm:grid-cols-3 gap-2">' +
      '<select onchange="setClinicalGcsPart(\'e\', this.value)" class="app-select px-2 py-1.5 text-[11px]">' +
        '<option value="4"' + (clinicalGcsState.e === 4 ? ' selected' : '') + '>E4: Mở tự nhiên</option>' +
        '<option value="3"' + (clinicalGcsState.e === 3 ? ' selected' : '') + '>E3: Gọi mở</option>' +
        '<option value="2"' + (clinicalGcsState.e === 2 ? ' selected' : '') + '>E2: Đau mở</option>' +
        '<option value="1"' + (clinicalGcsState.e === 1 ? ' selected' : '') + '>E1: Không mở</option>' +
      '</select>' +
      '<select onchange="setClinicalGcsPart(\'v\', this.value)" class="app-select px-2 py-1.5 text-[11px]">' +
        '<option value="5"' + (clinicalGcsState.v === 5 ? ' selected' : '') + '>V5: Đúng, nhanh</option>' +
        '<option value="4"' + (clinicalGcsState.v === 4 ? ' selected' : '') + '>V4: Lẫn lộn</option>' +
        '<option value="3"' + (clinicalGcsState.v === 3 ? ' selected' : '') + '>V3: Từ vô nghĩa</option>' +
        '<option value="2"' + (clinicalGcsState.v === 2 ? ' selected' : '') + '>V2: Âm vô nghĩa</option>' +
        '<option value="1"' + (clinicalGcsState.v === 1 ? ' selected' : '') + '>V1: Không đáp ứng</option>' +
      '</select>' +
      '<select onchange="setClinicalGcsPart(\'m\', this.value)" class="app-select px-2 py-1.5 text-[11px]">' +
        '<option value="6"' + (clinicalGcsState.m === 6 ? ' selected' : '') + '>M6: Theo lệnh</option>' +
        '<option value="5"' + (clinicalGcsState.m === 5 ? ' selected' : '') + '>M5: Gạt đúng đau</option>' +
        '<option value="4"' + (clinicalGcsState.m === 4 ? ' selected' : '') + '>M4: Co tránh đau</option>' +
        '<option value="3"' + (clinicalGcsState.m === 3 ? ' selected' : '') + '>M3: Gấp mất vỏ</option>' +
        '<option value="2"' + (clinicalGcsState.m === 2 ? ' selected' : '') + '>M2: Duỗi mất não</option>' +
        '<option value="1"' + (clinicalGcsState.m === 1 ? ' selected' : '') + '>M1: Không đáp ứng</option>' +
      '</select>' +
    '</div>' +
  '</div>';
}

function renderInteractiveCurbWidget() {
  const score = (clinicalCurbState.c ? 1 : 0) + (clinicalCurbState.u ? 1 : 0) + (clinicalCurbState.r ? 1 : 0) + (clinicalCurbState.b ? 1 : 0) + (clinicalCurbState.a65 ? 1 : 0);
  let rec = 'Ngoại trú (nguy cơ tử vong thấp < 3%)';
  let cls = 'bg-emerald-100 text-emerald-900 border-emerald-300';
  if (score >= 3) {
    rec = 'Viêm phổi nặng — Nhập viện / cân nhắc ICU';
    cls = 'bg-rose-100 text-rose-900 border-rose-300';
  } else if (score === 2) {
    rec = 'Cân nhắc nhập viện khoa Nội / theo dõi sát';
    cls = 'bg-amber-100 text-amber-900 border-amber-300';
  }
  const items = [
    ['c', 'C: Lú lẫn mới'],
    ['u', 'U: Ure > 7 mmol/L'],
    ['r', 'R: Thở ≥ 30 l/p'],
    ['b', 'B: HA < 90/60'],
    ['a65', 'Tuổi ≥ 65']
  ];
  return '<div class="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">' +
    '<div class="flex items-center justify-between gap-2 flex-wrap">' +
      '<span class="font-extrabold text-slate-800">🧮 Tính nhanh CURB-65:</span>' +
      '<span class="px-2 py-0.5 rounded-lg border font-bold ' + cls + '">' + score + '/5đ • ' + rec + '</span>' +
    '</div>' +
    '<div class="flex flex-wrap gap-1.5">' +
      items.map(([k, lbl]) =>
        '<button type="button" onclick="toggleClinicalCurbItem(\'' + k + '\')" class="px-2 py-1 rounded-lg border text-[11px] font-semibold transition ' +
        (clinicalCurbState[k] ? 'bg-teal-700 text-white border-teal-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100') + '">' +
        (clinicalCurbState[k] ? '✓ ' : '') + lbl + '</button>'
      ).join('') +
    '</div>' +
  '</div>';
}

let clinicalLabsQuizMode = false;

const CLINICAL_CALC_STATE = {
  cg: { age: 55, weight: 60, scr: 95, unit: 'umol', sex: 'M' },
  egfr: { age: 55, scr: 95, unit: 'umol', sex: 'M' },
  ag: { na: 140, cl: 102, hco3: 14, alb: 30 },
  na: { na: 130, glu: 25, unit: 'mmol' },
  osm: { na: 140, glu: 5.5, urea: 5.0, measured: '' },
  hh: { pka: 6.1, base: 24, acid: 1.2, paco2: 40, preset: 'hco3' },
  gibbs: { dh: -50, ds: -100, temp: 37, tUnit: 'C' }
};

const CLINICAL_DIFF_TABLES = [
  {
    id: 'diff_prok_euk',
    title: '🧬 Tế bào Nhân sơ (Prokaryote) vs Nhân thực (Eukaryote)',
    year: 'Y1',
    tags: 's1.2 tế bào nhân sơ nhân thực prokaryote eukaryote ribosom adn',
    courses: ['s12_nguyen_tu_phan_tu_te_bao', 's22_ntmd'],
    headers: ['Đặc điểm', 'Nhân sơ (Vi khuẩn)', 'Nhân thực (Người, nấm, ĐV)'],
    rows: [
      ['Màng nhân & hạch nhân', 'Không có (vùng nhân nucleoid)', 'Có màng nhân kép + hạch nhân'],
      ['ADN & NST', 'ADN vòng kép, trần (không histon), 1 NST', 'ADN thẳng gắn protein histon, nhiều NST'],
      ['Ribosom', '70S (tiểu đơn vị 50S + 30S)', '80S (60S + 40S); ty thể có 70S'],
      ['Bào quan có màng', 'Không có (chỉ có mesosom/màng sinh chất)', 'Ty thể, lưới nội chất, Golgi, lysosom...'],
      ['Phân chia tế bào', 'Trực phân (phân đôi đơn giản)', 'Nguyên phân (mitosis) & Giảm phân (meiosis)']
    ]
  },
  {
    id: 'diff_mito_meio',
    title: '🔬 Nguyên phân (Mitosis) vs Giảm phân (Meiosis)',
    year: 'Y1',
    tags: 's1.2 nguyên phân giảm phân mitosis meiosis trao đổi chéo nst di truyền',
    courses: ['s12_nguyen_tu_phan_tu_te_bao'],
    headers: ['Tiêu chí', 'Nguyên phân', 'Giảm phân'],
    rows: [
      ['Loại tế bào', 'Tế bào sinh dưỡng (soma) & mầm sinh dục', 'Tế bào sinh dục chín (tạo giao tử)'],
      ['Số lần phân bào', '1 lần (1 lần nhân đôi ADN)', '2 lần liên tiếp (1 lần nhân đôi ADN)'],
      ['Tiếp hợp & Trao đổi chéo', 'Không xảy ra', 'Có ở kỳ đầu I (bộ tứ chromatid — pachytene)'],
      ['Kết quả tế bào con', '2 tế bào 2n giống hệt nhau & giống mẹ', '4 tế bào đơn bội n khác nhau về di truyền'],
      ['Tách tâm động', 'Kỳ sau nguyên phân', 'Kỳ sau II (kỳ sau I chỉ tách NST tương đồng)']
    ]
  },
  {
    id: 'diff_gibbs',
    title: '🔥 Nhiệt động học Hóa sinh: Dấu của ΔH, ΔS và ΔG = ΔH − TΔS',
    year: 'Y1',
    tags: 's1.2 nhiệt động học gibbs enthalpy entropy delta g delta h delta s tự diễn biến',
    courses: ['s12_nguyen_tu_phan_tu_te_bao'],
    headers: ['ΔH (Enthalpy)', 'ΔS (Entropy)', 'ΔG = ΔH − TΔS & Tự diễn biến'],
    rows: [
      ['ΔH < 0 (Tỏa nhiệt)', 'ΔS > 0 (Tăng hỗn loạn)', 'ΔG < 0 ở MỌI nhiệt độ → Luôn tự diễn biến'],
      ['ΔH > 0 (Thu nhiệt)', 'ΔS < 0 (Giảm hỗn loạn)', 'ΔG > 0 ở MỌI nhiệt độ → Không tự diễn biến'],
      ['ΔH < 0 (Tỏa nhiệt)', 'ΔS < 0 (Giảm hỗn loạn)', 'Tự diễn biến ở nhiệt độ THẤP (T < ΔH/ΔS)'],
      ['ΔH > 0 (Thu nhiệt)', 'ΔS > 0 (Tăng hỗn loạn)', 'Tự diễn biến ở nhiệt độ CAO (T > ΔH/ΔS)']
    ]
  },
  {
    id: 'diff_ig',
    title: '🛡️ 5 Lớp Kháng thể Miễn dịch (IgG, IgM, IgA, IgE, IgD)',
    year: 'Y2',
    tags: 's2.2 kháng thể miễn dịch igg igm iga ige igd nhau thai bổ thể dị ứng',
    courses: ['s22_ntmd', 's312_3_di_ung'],
    headers: ['Lớp Ig', 'Cấu trúc / Tỷ lệ', 'Đặc điểm sinh học kinh điển'],
    rows: [
      ['IgG', 'Monomer (~75–80%)', 'DUY NHẤT qua được nhau thai; đáp ứng thứ phát, opsonin hóa, hoạt hóa bổ thể cổ điển'],
      ['IgM', 'Pentamer (~5–10%)', 'Xuất hiện ĐẦU TIÊN (nhiễm trùng cấp); hoạt hóa bổ thể MẠNH NHẤT; không qua nhau thai'],
      ['IgA', 'Dimer tiết (sIgA) (~10–15%)', 'Miễn dịch niêm mạc (nước bọt, sữa mẹ, đường hô hấp, tiêu hóa); chống bám dính VSV'],
      ['IgE', 'Monomer (< 0,01%)', 'Gắn FcεRI trên dưỡng bào/BC ái kiềm → Quá mẫn typ I (phản vệ, hen) & chống ký sinh trùng'],
      ['IgD', 'Monomer (< 1%)', 'Thụ thể bề mặt lympho B trưởng thành (BCR) cùng IgM; vai trò hoạt hóa tế bào B']
    ]
  },
  {
    id: 'diff_toxin',
    title: '🦠 Ngoại độc tố (Exotoxin) vs Nội độc tố (Endotoxin)',
    year: 'Y2',
    tags: 's2.2 vi sinh ngoại độc tố nội độc tố exotoxin endotoxin lps gram âm dương',
    courses: ['s22_ntmd', 's310_truyen_nhiem'],
    headers: ['Đặc điểm', 'Ngoại độc tố (Exotoxin)', 'Nội độc tố (Endotoxin)'],
    rows: [
      ['Nguồn gốc vi khuẩn', 'Chủ yếu Gram (+) (và một số Gram −)', 'Chỉ có ở vách tế bào vi khuẩn Gram (−)'],
      ['Bản chất hóa học', 'Protein tiết ra ngoài tế bào sống', 'Lipopolysaccharide (LPS — độc tính ở Lipid A)'],
      ['Tính chịu nhiệt', 'Kém bền nhiệt (phá hủy ở 60–80°C)', 'Rất bền nhiệt (chịu > 100°C hàng giờ)'],
      ['Tính kháng nguyên & Giải độc tố', 'Rất mạnh → chế được giải độc tố (Toxoid, VD uốn ván, bạch hầu)', 'Yếu → KHÔNG chế được giải độc tố'],
      ['Tác động lâm sàng', 'Đặc hiệu từng cơ quan (thần kinh, ruột...)', 'Không đặc hiệu: sốt, sốc nhiễm khuẩn, DIC']
    ]
  },
  {
    id: 'diff_csf',
    title: '🧠 Dịch não tủy: Viêm màng não Mủ vs Lao vs Virus',
    year: 'Y5',
    tags: 's3.10 dịch não tủy viêm màng não mủ lao virus dnt glucose protein',
    courses: ['s310_truyen_nhiem', 's312_2_lao', 's28_than_kinh_hanh_vi'],
    headers: ['Chỉ số DNT', 'VMN Mủ (Vi khuẩn)', 'VMN Lao', 'VMN Virus'],
    rows: [
      ['Màu sắc', 'Đục như nước vo gạo / mủ', 'Trong hoặc ánh vàng chanh', 'Trong suốt'],
      ['Tế bào (/mm³)', 'Rất cao (> 500–1.000), ưu thế BCĐN TT', '50–500, ưu thế Lympho (gđ sớm có thể ĐNTT)', '10–300, ưu thế Lympho'],
      ['Protein (g/L)', 'Tăng mạnh (> 1,0–3,0)', 'Tăng rõ (1,0–5,0; dễ đông màng nhện)', 'Bình thường hoặc tăng nhẹ (< 1,0)'],
      ['Glucose DNT / máu', 'Giảm mạnh (< 40% đường máu)', 'Giảm rõ (< 50% đường máu)', 'Bình thường (> 50–60% đường máu)'],
      ['Xét nghiệm đặc hiệu', 'Nhuộm Gram, cấy DNT, PCR đa mồi', 'AFB, GeneXpert MTB/RIF, ADA tăng', 'PCR virus (Enterovirus, HSV...)']
    ]
  },
  {
    id: 'diff_acid_base',
    title: '💨 4 Rối loạn Thăng bằng Kiềm – Toan & Công thức Bù trừ',
    year: 'Y5',
    tags: 's3.6 khí máu kiềm toan toan chuyển hóa kiềm chuyển hóa winter paco2 hco3',
    courses: ['s36_gmhs_hscc', 's12_nguyen_tu_phan_tu_te_bao'],
    headers: ['Rối loạn nguyên phát', 'Biến đổi chính', 'Đáp ứng bù trừ dự kiến (Chuẩn HSCC)'],
    rows: [
      ['Toan chuyển hóa', 'pH < 7,35 • HCO₃⁻ < 22', 'Công thức Winter: PaCO₂ dự kiến = 1,5 × HCO₃⁻ + 8 (± 2)'],
      ['Kiềm chuyển hóa', 'pH > 7,45 • HCO₃⁻ > 26', 'PaCO₂ tăng ≈ 0,7 × (HCO₃⁻ − 24) + 40 (± 5)'],
      ['Toan hô hấp', 'pH < 7,35 • PaCO₂ > 45', 'Cấp: HCO₃⁻ +1 mỗi +10 PaCO₂ • Mạn: HCO₃⁻ +3,5–4 mỗi +10 PaCO₂'],
      ['Kiềm hô hấp', 'pH > 7,45 • PaCO₂ < 35', 'Cấp: HCO₃⁻ −2 mỗi −10 PaCO₂ • Mạn: HCO₃⁻ −4–5 mỗi −10 PaCO₂']
    ]
  },
  {
    id: 'diff_hbv_shock',
    title: '🩸 Huyết thanh học Viêm gan B (HBV) & Phân loại 4 Nhóm Sốc',
    year: 'Y5',
    tags: 's3.10 s3.6 viêm gan b hbsag anti-hbs anti-hbc sốc giảm thể tích tim phản vệ nhiễm khuẩn',
    courses: ['s310_truyen_nhiem', 's36_gmhs_hscc'],
    headers: ['Tình huống / Thể loại', 'Dấu ấn / Huyết động (CO • SVR • PCWP)', 'Diễn giải & Xử trí cốt lõi'],
    rows: [
      ['HBV Cấp', 'HBsAg (+), Anti-HBc IgM (+), HBeAg (+)', 'Nhiễm mới, nhân lên mạnh; giai đoạn cửa sổ chỉ còn Anti-HBc IgM (+)'],
      ['HBV Mạn', 'HBsAg (+) > 6 tháng, Anti-HBc IgG (+)', 'Đánh giá HBV-DNA, ALT, xơ hóa gan để chỉ định TDF / ETV'],
      ['Miễn dịch do Tiêm vắc-xin', 'CHỈ Anti-HBs (+) • Anti-HBc (−)', 'Khác miễn dịch tự nhiên (cả Anti-HBs + và Anti-HBc IgG +)'],
      ['Sốc giảm thể tích', 'CO ↓ • PCWP ↓ • SVR ↑ (lạnh, ẩm)', 'Bù dịch nhanh (tinh thể đẳng trương) / truyền máu cầm máu'],
      ['Sốc tim', 'CO ↓ • PCWP ↑ • SVR ↑ (phổi ran ẩm)', 'Tối ưu tiền gánh thận trọng, vận mạch/tăng co bóp (Dobutamin/Noradrenalin), tái tưới máu mạch vành'],
      ['Sốc phân bố (Nhiễm khuẩn / Phản vệ)', 'CO ↑ (sớm) • PCWP ↓/BT • SVR ↓↓ (ấm)', 'Phản vệ: Adrenalin tiêm bắp NGAY • Nhiễm khuẩn: dịch + Noradrenalin + KS sớm trong 1h']
    ]
  }
];

function toggleClinicalLabsQuizMode() {
  clinicalLabsQuizMode = !clinicalLabsQuizMode;
  renderClinicalDrawerContent();
}

function updateClinicalCalcField(calcKey, field, val) {
  if (!CLINICAL_CALC_STATE[calcKey]) return;
  const numFields = ['age', 'weight', 'scr', 'na', 'cl', 'hco3', 'alb', 'glu', 'urea', 'pka', 'base', 'acid', 'paco2', 'dh', 'ds', 'temp'];
  if (field === 'measured') {
    CLINICAL_CALC_STATE[calcKey][field] = val;
  } else if (numFields.includes(field)) {
    const n = parseFloat(val);
    CLINICAL_CALC_STATE[calcKey][field] = isNaN(n) ? 0 : n;
  } else {
    CLINICAL_CALC_STATE[calcKey][field] = val;
  }
  if (calcKey === 'hh' && field === 'preset') {
    if (val === 'hco3') {
      CLINICAL_CALC_STATE.hh.pka = 6.1;
      CLINICAL_CALC_STATE.hh.base = 24;
      CLINICAL_CALC_STATE.hh.paco2 = 40;
      CLINICAL_CALC_STATE.hh.acid = 1.2;
    } else if (val === 'phosphate') {
      CLINICAL_CALC_STATE.hh.pka = 6.8;
      CLINICAL_CALC_STATE.hh.base = 4;
      CLINICAL_CALC_STATE.hh.acid = 1;
    } else if (val === 'acetate') {
      CLINICAL_CALC_STATE.hh.pka = 4.76;
      CLINICAL_CALC_STATE.hh.base = 0.1;
      CLINICAL_CALC_STATE.hh.acid = 0.1;
    }
  }
  if (calcKey === 'hh' && field === 'paco2' && CLINICAL_CALC_STATE.hh.preset === 'hco3') {
    CLINICAL_CALC_STATE.hh.acid = Number((CLINICAL_CALC_STATE.hh.paco2 * 0.03).toFixed(3));
  }
  renderClinicalCalculatorsResultsOnly();
}

function computeClinicalCalculatorsResults() {
  // 1. Cockcroft-Gault CrCl (mL/min)
  const cg = CLINICAL_CALC_STATE.cg;
  const cgScrMg = cg.unit === 'umol' ? (cg.scr / 88.4) : cg.scr;
  const crcl = (cgScrMg > 0 && cg.weight > 0 && cg.age > 0)
    ? (((140 - cg.age) * cg.weight * (cg.sex === 'F' ? 0.85 : 1.0)) / (72 * cgScrMg))
    : null;

  // 2. CKD-EPI 2021 eGFR (mL/min/1.73m2)
  const eg = CLINICAL_CALC_STATE.egfr;
  const egScrMg = eg.unit === 'umol' ? (eg.scr / 88.4) : eg.scr;
  let egfr = null;
  let ckdStage = '';
  if (egScrMg > 0 && eg.age > 0) {
    const kappa = eg.sex === 'F' ? 0.7 : 0.9;
    const alpha = eg.sex === 'F' ? -0.241 : -0.302;
    const ratio = egScrMg / kappa;
    egfr = 142 * Math.pow(Math.min(ratio, 1), alpha) * Math.pow(Math.max(ratio, 1), -1.200) * Math.pow(0.9938, eg.age) * (eg.sex === 'F' ? 1.012 : 1.0);
    if (egfr >= 90) ckdStage = 'G1 (Bình thường / cao)';
    else if (egfr >= 60) ckdStage = 'G2 (Giảm nhẹ)';
    else if (egfr >= 45) ckdStage = 'G3a (Giảm nhẹ–trung bình)';
    else if (egfr >= 30) ckdStage = 'G3b (Giảm trung bình–nặng)';
    else if (egfr >= 15) ckdStage = 'G4 (Giảm nặng)';
    else ckdStage = 'G5 (Suy thận giai đoạn cuối)';
  }

  // 3. Anion Gap & Albumin-corrected AG
  const ag = CLINICAL_CALC_STATE.ag;
  const agRaw = ag.na - (ag.cl + ag.hco3);
  const agCorr = agRaw + 2.5 * ((40 - ag.alb) / 10);

  // 4. Corrected Na+ for Hyperglycemia (Katz 1.6 & Hillier 2.4)
  const naS = CLINICAL_CALC_STATE.na;
  const gluMg = naS.unit === 'mmol' ? (naS.glu * 18) : naS.glu;
  const naCorrKatz = naS.na + 1.6 * Math.max(0, (gluMg - 100) / 100);
  const naCorrHillier = naS.na + 2.4 * Math.max(0, (gluMg - 100) / 100);

  // 5. Serum Osmolality (Posm)
  const osm = CLINICAL_CALC_STATE.osm;
  const posm = 2 * osm.na + osm.glu + osm.urea;
  const measNum = parseFloat(osm.measured);
  const osmGap = !isNaN(measNum) ? (measNum - posm) : null;

  // 6. Henderson-Hasselbalch
  const hh = CLINICAL_CALC_STATE.hh;
  const hhAcid = hh.preset === 'hco3' ? (hh.paco2 * 0.03) : hh.acid;
  const hhPh = (hh.base > 0 && hhAcid > 0) ? (hh.pka + Math.log10(hh.base / hhAcid)) : null;

  // 7. Gibbs Free Energy (kJ/mol)
  const gb = CLINICAL_CALC_STATE.gibbs;
  const tempK = gb.tUnit === 'C' ? (gb.temp + 273.15) : gb.temp;
  const dg = gb.dh - tempK * (gb.ds / 1000);
  let dgVerdict = 'Cân bằng nhiệt động (ΔG = 0)';
  if (dg < -0.001) dgVerdict = 'Tự diễn biến theo chiều thuận (Exergonic, ΔG < 0)';
  else if (dg > 0.001) dgVerdict = 'Không tự diễn biến chiều thuận (Endergonic, ΔG > 0)';

  return { crcl, egfr, ckdStage, agRaw, agCorr, gluMg, naCorrKatz, naCorrHillier, posm, osmGap, hhAcid, hhPh, tempK, dg, dgVerdict };
}

function renderClinicalCalculatorsResultsOnly() {
  const r = computeClinicalCalculatorsResults();
  const setTxt = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };
  setTxt('calcRes-cg', r.crcl !== null
    ? '<strong>CrCl = ' + r.crcl.toFixed(1) + ' mL/phút</strong>' + (r.crcl < 30 ? ' <span class="text-rose-700 font-bold">(Suy thận nặng — chỉnh liều KS!)</span>' : (r.crcl < 60 ? ' <span class="text-amber-700 font-bold">(Cần hiệu chỉnh liều thuốc)</span>' : ' <span class="text-emerald-700">(Tốt)</span>'))
    : 'Nhập giá trị hợp lệ');
  setTxt('calcRes-egfr', r.egfr !== null
    ? '<strong>eGFR = ' + r.egfr.toFixed(1) + ' mL/phút/1,73m²</strong> • <span class="font-bold text-teal-800">' + r.ckdStage + '</span>'
    : 'Nhập giá trị hợp lệ');
  setTxt('calcRes-ag', '<strong>AG = ' + r.agRaw.toFixed(1) + ' mEq/L</strong> • <strong>AG hiệu chỉnh Albumin = ' + r.agCorr.toFixed(1) + ' mEq/L</strong> ' + (r.agCorr > 12 ? '<span class="text-rose-700 font-bold">(Tăng AG — nghĩ MUDPILES / GOLDMARK)</span>' : '<span class="text-emerald-700">(Bình thường 8–12)</span>'));
  setTxt('calcRes-na', '<strong>Na⁺ hiệu chỉnh (Katz 1,6) = ' + r.naCorrKatz.toFixed(1) + ' mmol/L</strong>' + (r.gluMg > 400 ? ' • <span class="text-amber-800 font-bold">Hillier (2,4 khi Glu > 400 mg/dL): ' + r.naCorrHillier.toFixed(1) + ' mmol/L</span>' : ''));
  setTxt('calcRes-osm', '<strong>Posm ước tính = ' + r.posm.toFixed(1) + ' mOsm/kg</strong> ' + (r.posm > 295 ? '<span class="text-rose-700 font-bold">(Tăng ALTT máu)</span>' : (r.posm < 275 ? '<span class="text-amber-700 font-bold">(Giảm ALTT máu)</span>' : '<span class="text-emerald-700">(Bình thường 275–295)</span>')) + (r.osmGap !== null ? ' • <strong>Osmolar Gap = ' + r.osmGap.toFixed(1) + '</strong>' + (r.osmGap > 10 ? ' <span class="text-rose-700 font-bold">(>10: nghi ngộ độc rượu/methanol/ethylen glycol)</span>' : '') : ''));
  setTxt('calcRes-hh', r.hhPh !== null
    ? '<strong>pH = ' + r.hhPh.toFixed(2) + '</strong> <span class="text-slate-500">([HA] = ' + r.hhAcid.toFixed(2) + ')</span>' + (CLINICAL_CALC_STATE.hh.preset === 'hco3' ? (r.hhPh < 7.35 ? ' • <span class="text-rose-700 font-bold">Toan máu</span>' : (r.hhPh > 7.45 ? ' • <span class="text-amber-700 font-bold">Kiềm máu</span>' : ' • <span class="text-emerald-700 font-bold">Trong ngưỡng sinh lý</span>')) : '')
    : 'Nhập [A⁻] và [HA] > 0');
  setTxt('calcRes-gibbs', '<strong>ΔG = ' + r.dg.toFixed(2) + ' kJ/mol</strong> (T = ' + r.tempK.toFixed(2) + ' K) • <span class="' + (r.dg < 0 ? 'text-emerald-700' : (r.dg > 0 ? 'text-rose-700' : 'text-amber-700')) + ' font-bold">' + r.dgVerdict + '</span>');
}

function renderClinicalCalculatorsHtml(kw) {
  const s = CLINICAL_CALC_STATE;
  const blocks = [
    {
      tags: 'cockcroft gault crcl thanh thai creatinin than lieu khang sinh',
      html: '<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 text-xs">' +
        '<div class="font-extrabold text-slate-900">1. Độ thanh thải Creatinin — Cockcroft–Gault (CrCl)</div>' +
        '<div class="text-[11px] text-slate-500">CrCl = [(140 − Tuổi) × Cân nặng × (0,85 nếu nữ)] / (72 × Creatinin mg/dL)</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Tuổi</span><input type="number" value="' + s.cg.age + '" oninput="updateClinicalCalcField(\'cg\',\'age\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Cân nặng (kg)</span><input type="number" value="' + s.cg.weight + '" oninput="updateClinicalCalcField(\'cg\',\'weight\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Creatinin</span><input type="number" step="0.1" value="' + s.cg.scr + '" oninput="updateClinicalCalcField(\'cg\',\'scr\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Đơn vị / Giới</span><div class="flex gap-1"><select onchange="updateClinicalCalcField(\'cg\',\'unit\',this.value)" class="app-select px-1 py-1 text-[10px] flex-1"><option value="umol"' + (s.cg.unit === 'umol' ? ' selected' : '') + '>µmol/L</option><option value="mg"' + (s.cg.unit === 'mg' ? ' selected' : '') + '>mg/dL</option></select><select onchange="updateClinicalCalcField(\'cg\',\'sex\',this.value)" class="app-select px-1 py-1 text-[10px]"><option value="M"' + (s.cg.sex === 'M' ? ' selected' : '') + '>Nam</option><option value="F"' + (s.cg.sex === 'F' ? ' selected' : '') + '>Nữ</option></select></div></label>' +
        '</div>' +
        '<div id="calcRes-cg" class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-mono text-xs"></div>' +
      '</div>'
    },
    {
      tags: 'egfr ckd epi 2021 muc loc cau than suy than kdigo',
      html: '<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 text-xs">' +
        '<div class="font-extrabold text-slate-900">2. Mức lọc cầu thận ước tính — CKD-EPI 2021 (eGFR)</div>' +
        '<div class="text-[11px] text-slate-500">Công thức CKD-EPI 2021 chuẩn KDIGO (không phân biệt chủng tộc) &amp; phân giai đoạn CKD G1–G5</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Tuổi</span><input type="number" value="' + s.egfr.age + '" oninput="updateClinicalCalcField(\'egfr\',\'age\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Creatinin</span><input type="number" step="0.1" value="' + s.egfr.scr + '" oninput="updateClinicalCalcField(\'egfr\',\'scr\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Đơn vị</span><select onchange="updateClinicalCalcField(\'egfr\',\'unit\',this.value)" class="app-select w-full px-2 py-1 text-xs"><option value="umol"' + (s.egfr.unit === 'umol' ? ' selected' : '') + '>µmol/L</option><option value="mg"' + (s.egfr.unit === 'mg' ? ' selected' : '') + '>mg/dL</option></select></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Giới tính</span><select onchange="updateClinicalCalcField(\'egfr\',\'sex\',this.value)" class="app-select w-full px-2 py-1 text-xs"><option value="M"' + (s.egfr.sex === 'M' ? ' selected' : '') + '>Nam</option><option value="F"' + (s.egfr.sex === 'F' ? ' selected' : '') + '>Nữ</option></select></label>' +
        '</div>' +
        '<div id="calcRes-egfr" class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-mono text-xs"></div>' +
      '</div>'
    },
    {
      tags: 'anion gap ag toan chuyen hoa albumin na cl hco3',
      html: '<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 text-xs">' +
        '<div class="font-extrabold text-slate-900">3. Khoảng trống Anion (Anion Gap) &amp; Hiệu chỉnh Albumin</div>' +
        '<div class="text-[11px] text-slate-500">AG = Na⁺ − (Cl⁻ + HCO₃⁻) • AG hiệu chỉnh = AG + 2,5 × (40 − Albumin g/L) / 10</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Na⁺ (mmol/L)</span><input type="number" step="0.5" value="' + s.ag.na + '" oninput="updateClinicalCalcField(\'ag\',\'na\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Cl⁻ (mmol/L)</span><input type="number" step="0.5" value="' + s.ag.cl + '" oninput="updateClinicalCalcField(\'ag\',\'cl\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">HCO₃⁻ (mmol/L)</span><input type="number" step="0.5" value="' + s.ag.hco3 + '" oninput="updateClinicalCalcField(\'ag\',\'hco3\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Albumin (g/L)</span><input type="number" step="1" value="' + s.ag.alb + '" oninput="updateClinicalCalcField(\'ag\',\'alb\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
        '</div>' +
        '<div id="calcRes-ag" class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-mono text-xs"></div>' +
      '</div>'
    },
    {
      tags: 'natri hieu chinh glucose dai thao duong dka hhs katz hillier na+',
      html: '<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 text-xs">' +
        '<div class="font-extrabold text-slate-900">4. Hiệu chỉnh Natri máu theo Đường huyết (Katz / Hillier)</div>' +
        '<div class="text-[11px] text-slate-500">Na⁺ hiệu chỉnh = Na⁺ đo + 1,6 × (Glucose mg/dL − 100) / 100 (dùng 2,4 khi Glucose > 400 mg/dL)</div>' +
        '<div class="grid grid-cols-3 gap-2">' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Na⁺ đo (mmol/L)</span><input type="number" step="0.5" value="' + s.na.na + '" oninput="updateClinicalCalcField(\'na\',\'na\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Glucose máu</span><input type="number" step="0.5" value="' + s.na.glu + '" oninput="updateClinicalCalcField(\'na\',\'glu\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Đơn vị Glu</span><select onchange="updateClinicalCalcField(\'na\',\'unit\',this.value)" class="app-select w-full px-2 py-1 text-xs"><option value="mmol"' + (s.na.unit === 'mmol' ? ' selected' : '') + '>mmol/L</option><option value="mg"' + (s.na.unit === 'mg' ? ' selected' : '') + '>mg/dL</option></select></label>' +
        '</div>' +
        '<div id="calcRes-na" class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-mono text-xs"></div>' +
      '</div>'
    },
    {
      tags: 'ap luc tham thau mau posm osmolar gap ure glucose natri',
      html: '<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 text-xs">' +
        '<div class="font-extrabold text-slate-900">5. Áp lực Thẩm thấu máu (Posm) &amp; Osmolar Gap</div>' +
        '<div class="text-[11px] text-slate-500">Posm = 2 × Na⁺ + Glucose (mmol/L) + Ure (mmol/L) • Bình thường: 275–295 mOsm/kg</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Na⁺ (mmol/L)</span><input type="number" step="0.5" value="' + s.osm.na + '" oninput="updateClinicalCalcField(\'osm\',\'na\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Glucose (mmol/L)</span><input type="number" step="0.5" value="' + s.osm.glu + '" oninput="updateClinicalCalcField(\'osm\',\'glu\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Ure (mmol/L)</span><input type="number" step="0.5" value="' + s.osm.urea + '" oninput="updateClinicalCalcField(\'osm\',\'urea\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Posm đo (tùy chọn)</span><input type="number" step="1" placeholder="VD: 315" value="' + escapeHtml(String(s.osm.measured)) + '" oninput="updateClinicalCalcField(\'osm\',\'measured\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
        '</div>' +
        '<div id="calcRes-osm" class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-mono text-xs"></div>' +
      '</div>'
    },
    {
      tags: 'henderson hasselbalch ph dem pka s1.2 hoa dai cuong bicarbonat paco2',
      html: '<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 text-xs">' +
        '<div class="flex items-center justify-between gap-2 flex-wrap"><span class="font-extrabold text-slate-900">6. Phương trình Henderson–Hasselbalch (Hệ đệm pH)</span><span class="px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-800 border border-cyan-200 text-[10px] font-bold">Y1 S1.2 • HSCC</span></div>' +
        '<div class="text-[11px] text-slate-500">pH = pKa + log₁₀([A⁻] / [HA]) • Hệ đệm máu: pH = 6,1 + log₁₀([HCO₃⁻] / (0,03 × PaCO₂))</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Hệ đệm</span><select onchange="updateClinicalCalcField(\'hh\',\'preset\',this.value); renderClinicalDrawerContent();" class="app-select w-full px-1.5 py-1 text-[11px]"><option value="hco3"' + (s.hh.preset === 'hco3' ? ' selected' : '') + '>HCO₃⁻/CO₂ (6,1)</option><option value="phosphate"' + (s.hh.preset === 'phosphate' ? ' selected' : '') + '>Phosphat (6,8)</option><option value="acetate"' + (s.hh.preset === 'acetate' ? ' selected' : '') + '>Acetat (4,76)</option></select></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">pKa</span><input type="number" step="0.01" value="' + s.hh.pka + '" oninput="updateClinicalCalcField(\'hh\',\'pka\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">' + (s.hh.preset === 'hco3' ? 'HCO₃⁻ (mEq/L)' : '[A⁻] (Base)') + '</span><input type="number" step="0.1" value="' + s.hh.base + '" oninput="updateClinicalCalcField(\'hh\',\'base\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          (s.hh.preset === 'hco3'
            ? '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">PaCO₂ (mmHg)</span><input type="number" step="1" value="' + s.hh.paco2 + '" oninput="updateClinicalCalcField(\'hh\',\'paco2\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>'
            : '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">[HA] (Acid)</span><input type="number" step="0.05" value="' + s.hh.acid + '" oninput="updateClinicalCalcField(\'hh\',\'acid\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>') +
        '</div>' +
        '<div id="calcRes-hh" class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-mono text-xs"></div>' +
      '</div>'
    },
    {
      tags: 'gibbs nhiet dong hoc delta g delta h delta s s1.2 hoa dai cuong tu dien bien',
      html: '<div class="rounded-xl border border-slate-200 bg-white p-3.5 space-y-2.5 text-xs">' +
        '<div class="flex items-center justify-between gap-2 flex-wrap"><span class="font-extrabold text-slate-900">7. Năng lượng Tự do Gibbs (ΔG = ΔH − TΔS)</span><span class="px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-800 border border-cyan-200 text-[10px] font-bold">Y1 S1.2</span></div>' +
        '<div class="text-[11px] text-slate-500">Chú ý đổi đơn vị chuẩn: ΔS (J/mol·K) ÷ 1000 → kJ/(mol·K); T (K) = T (°C) + 273,15</div>' +
        '<div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">ΔH (kJ/mol)</span><input type="number" step="1" value="' + s.gibbs.dh + '" oninput="updateClinicalCalcField(\'gibbs\',\'dh\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">ΔS (J/mol·K)</span><input type="number" step="1" value="' + s.gibbs.ds + '" oninput="updateClinicalCalcField(\'gibbs\',\'ds\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Nhiệt độ (T)</span><input type="number" step="0.5" value="' + s.gibbs.temp + '" oninput="updateClinicalCalcField(\'gibbs\',\'temp\',this.value)" class="app-input w-full px-2 py-1 text-xs font-mono" /></label>' +
          '<label class="space-y-0.5"><span class="text-[10px] font-bold text-slate-500">Đơn vị T</span><select onchange="updateClinicalCalcField(\'gibbs\',\'tUnit\',this.value)" class="app-select w-full px-2 py-1 text-xs"><option value="C"' + (s.gibbs.tUnit === 'C' ? ' selected' : '') + '>°C</option><option value="K"' + (s.gibbs.tUnit === 'K' ? ' selected' : '') + '>Kelvin (K)</option></select></label>' +
        '</div>' +
        '<div id="calcRes-gibbs" class="p-2.5 rounded-lg bg-teal-50 border border-teal-200 text-teal-950 font-mono text-xs"></div>' +
      '</div>'
    }
  ];
  const matched = kw ? blocks.filter(b => b.tags.includes(kw)) : blocks;
  if (matched.length === 0) {
    return '<div class="p-6 text-center text-xs text-slate-500">Không có công thức nào khớp với "' + escapeHtml(kw) + '".</div>';
  }
  return matched.map(b => b.html).join('');
}

function renderClinicalDrawerContent() {
  const tabs = ['labs', 'scores', 'calcs', 'compare', 'drugs'];
  const activeCls = 'py-1.5 px-1.5 rounded-xl text-[11px] font-extrabold bg-teal-700 text-white shadow-xs transition text-center';
  const idleCls = 'py-1.5 px-1.5 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition text-center';
  tabs.forEach(t => {
    const btn = document.getElementById('clinicalTabBtn-' + t);
    if (btn) btn.className = clinicalActiveTab === t ? activeCls : idleCls;
  });

  const body = document.getElementById('clinicalDrawerBody');
  const searchInp = document.getElementById('clinicalSearchInput');
  if (!body) return;
  const kw = (searchInp ? searchInp.value : '').trim().toLowerCase();

  if (clinicalActiveTab === 'drugs') {
    body.innerHTML = typeof renderClinicalDrugsTabHtml === 'function' ? renderClinicalDrugsTabHtml(kw) : '';
    return;
  }

  if (clinicalActiveTab === 'labs') {
    const matchedGroups = CLINICAL_LAB_GROUPS.map(g => {
      if (!kw) return g;
      const groupHit = (g.title + ' ' + g.tags).toLowerCase().includes(kw);
      const rows = groupHit ? g.rows : g.rows.filter(r => (r.name + ' ' + r.range + ' ' + r.note).toLowerCase().includes(kw));
      return rows.length > 0 ? Object.assign({}, g, { rows }) : null;
    }).filter(Boolean);

    const quizBar = '<div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs">' +
      '<span class="font-semibold text-amber-950">🧠 Tự kiểm tra nhớ hằng số xét nghiệm</span>' +
      '<button type="button" onclick="toggleClinicalLabsQuizMode()" class="px-2.5 py-1 rounded-lg font-bold text-[11px] transition ' + (clinicalLabsQuizMode ? 'bg-amber-600 text-white' : 'bg-white border border-amber-300 text-amber-900 hover:bg-amber-100') + '">' + (clinicalLabsQuizMode ? '👁️ Hiện lại tất cả' : '🙈 Che giá trị bình thường') + '</button>' +
    '</div>';

    if (matchedGroups.length === 0) {
      body.innerHTML = quizBar + '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy chỉ số xét nghiệm khớp với "' + escapeHtml(kw) + '".</div>';
      return;
    }

    body.innerHTML = quizBar + matchedGroups.map(g =>
      '<div class="rounded-xl border border-slate-200 bg-white overflow-hidden">' +
        '<div class="px-3.5 py-2 bg-teal-50/80 border-b border-teal-200 text-xs font-extrabold text-teal-950">' + escapeHtml(g.title) + '</div>' +
        '<div class="divide-y divide-slate-100">' +
          g.rows.map(r =>
            '<div class="px-3.5 py-2.5 space-y-0.5">' +
              '<div class="flex items-start justify-between gap-2 flex-wrap">' +
                '<span class="text-xs font-bold text-slate-900">' + escapeHtml(r.name) + '</span>' +
                '<span onclick="this.classList.toggle(\'is-revealed\')" title="' + (clinicalLabsQuizMode ? 'Nhấn để lật xem giá trị bình thường' : '') + '" class="text-[11px] font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200 ' + (clinicalLabsQuizMode ? 'lab-quiz-hidden' : '') + '">' + escapeHtml(r.range) + '</span>' +
              '</div>' +
              '<div class="text-[11px] text-slate-600 leading-relaxed">' + escapeHtml(r.note) + '</div>' +
            '</div>'
          ).join('') +
        '</div>' +
      '</div>'
    ).join('');
  } else if (clinicalActiveTab === 'scores') {
    const curCid = (typeof activeCourseId !== 'undefined') ? activeCourseId : '';
    const sorted = CLINICAL_SCORES.slice().sort((a, b) => {
      const aRel = a.courses && a.courses.includes(curCid) ? 1 : 0;
      const bRel = b.courses && b.courses.includes(curCid) ? 1 : 0;
      return bRel - aRel;
    }).filter(sc => {
      if (!kw) return true;
      return (sc.title + ' ' + sc.tags + ' ' + sc.summary + ' ' + sc.points.join(' ')).toLowerCase().includes(kw);
    });

    if (sorted.length === 0) {
      body.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy thang điểm lâm sàng khớp với "' + escapeHtml(kw) + '".</div>';
      return;
    }

    body.innerHTML = sorted.map(sc => {
      const isRel = sc.courses && sc.courses.includes(curCid);
      const widgetHtml = sc.interactive === 'gcs'
        ? renderInteractiveGcsWidget()
        : (sc.interactive === 'curb65' ? renderInteractiveCurbWidget() : '');
      return '<div class="rounded-xl border ' + (isRel ? 'border-teal-400 ring-1 ring-teal-500/20' : 'border-slate-200') + ' bg-white p-3.5 space-y-2.5">' +
        '<div class="flex items-start justify-between gap-2">' +
          '<h4 class="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">' + escapeHtml(sc.title) + '</h4>' +
          (isRel ? '<span class="px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold shrink-0">Liên quan môn này</span>' : '') +
        '</div>' +
        '<p class="text-[11px] text-slate-600 leading-relaxed">' + escapeHtml(sc.summary) + '</p>' +
        widgetHtml +
        '<ul class="exp-bullet-list text-xs text-slate-800 space-y-1">' +
          sc.points.map(pt => '<li>' + pt + '</li>').join('') +
        '</ul>' +
      '</div>';
    }).join('');
  } else if (clinicalActiveTab === 'calcs') {
    body.innerHTML = renderClinicalCalculatorsHtml(kw);
    renderClinicalCalculatorsResultsOnly();
  } else if (clinicalActiveTab === 'compare') {
    const curCid = (typeof activeCourseId !== 'undefined') ? activeCourseId : '';
    const sorted = CLINICAL_DIFF_TABLES.slice().sort((a, b) => {
      const aRel = a.courses && a.courses.includes(curCid) ? 1 : 0;
      const bRel = b.courses && b.courses.includes(curCid) ? 1 : 0;
      return bRel - aRel;
    }).filter(tb => {
      if (!kw) return true;
      const flat = tb.title + ' ' + tb.tags + ' ' + tb.headers.join(' ') + ' ' + tb.rows.map(r => r.join(' ')).join(' ');
      return flat.toLowerCase().includes(kw);
    });

    if (sorted.length === 0) {
      body.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy bảng so sánh nào khớp với "' + escapeHtml(kw) + '".</div>';
      return;
    }

    body.innerHTML = sorted.map(tb => {
      const isRel = tb.courses && tb.courses.includes(curCid);
      return '<div class="rounded-xl border ' + (isRel ? 'border-teal-400 ring-1 ring-teal-500/20' : 'border-slate-200') + ' bg-white overflow-hidden">' +
        '<div class="px-3.5 py-2 bg-slate-900 text-white flex items-center justify-between gap-2">' +
          '<span class="text-xs font-extrabold">' + escapeHtml(tb.title) + '</span>' +
          '<span class="px-1.5 py-0.5 rounded bg-white/15 text-[10px] font-bold shrink-0">' + escapeHtml(tb.year) + '</span>' +
        '</div>' +
        '<div class="overflow-x-auto">' +
          '<table class="w-full text-left border-collapse text-[11px]">' +
            '<thead><tr class="bg-slate-50 border-b border-slate-200 text-slate-700">' +
              tb.headers.map(h => '<th class="py-1.5 px-2.5 font-extrabold">' + escapeHtml(h) + '</th>').join('') +
            '</tr></thead>' +
            '<tbody class="divide-y divide-slate-100">' +
              tb.rows.map(row => '<tr class="align-top">' + row.map((cell, ci) => '<td class="py-1.5 px-2.5 ' + (ci === 0 ? 'font-bold text-slate-900 bg-slate-50/60' : 'text-slate-700') + '">' + escapeHtml(cell) + '</td>').join('') + '</tr>').join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>';
    }).join('');
  }
}

// Update openClinicalDrawer to accept 'calcs' and 'compare' too
function openClinicalDrawer(defaultTab) {
  const drawer = document.getElementById('clinicalCompanionDrawer');
  const backdrop = document.getElementById('clinicalDrawerBackdrop');
  if (!drawer) return;
  if (['labs', 'scores', 'calcs', 'compare'].includes(defaultTab)) {
    clinicalActiveTab = defaultTab;
  }
  clinicalDrawerOpen = true;
  drawer.classList.remove('hidden');
  if (backdrop) backdrop.classList.remove('hidden');
  requestAnimationFrame(() => {
    drawer.classList.add('clinical-drawer-open');
  });
  renderClinicalDrawerContent();
}

