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

function renderClinicalDrawerContent() {
  const tabLabs = document.getElementById('clinicalTabBtn-labs');
  const tabScores = document.getElementById('clinicalTabBtn-scores');
  if (tabLabs && tabScores) {
    const activeCls = 'flex-1 py-2 px-3 rounded-xl text-xs font-extrabold bg-teal-700 text-white shadow-xs transition';
    const idleCls = 'flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
    tabLabs.className = clinicalActiveTab === 'labs' ? activeCls : idleCls;
    tabScores.className = clinicalActiveTab === 'scores' ? activeCls : idleCls;
  }

  const body = document.getElementById('clinicalDrawerBody');
  const searchInp = document.getElementById('clinicalSearchInput');
  if (!body) return;
  const kw = (searchInp ? searchInp.value : '').trim().toLowerCase();

  if (clinicalActiveTab === 'labs') {
    const matchedGroups = CLINICAL_LAB_GROUPS.map(g => {
      if (!kw) return g;
      const groupHit = (g.title + ' ' + g.tags).toLowerCase().includes(kw);
      const rows = groupHit ? g.rows : g.rows.filter(r => (r.name + ' ' + r.range + ' ' + r.note).toLowerCase().includes(kw));
      return rows.length > 0 ? Object.assign({}, g, { rows }) : null;
    }).filter(Boolean);

    if (matchedGroups.length === 0) {
      body.innerHTML = '<div class="p-6 text-center text-xs text-slate-500">Không tìm thấy chỉ số xét nghiệm khớp với "' + escapeHtml(kw) + '".</div>';
      return;
    }

    body.innerHTML = matchedGroups.map(g =>
      '<div class="rounded-xl border border-slate-200 bg-white overflow-hidden">' +
        '<div class="px-3.5 py-2 bg-teal-50/80 border-b border-teal-200 text-xs font-extrabold text-teal-950">' + escapeHtml(g.title) + '</div>' +
        '<div class="divide-y divide-slate-100">' +
          g.rows.map(r =>
            '<div class="px-3.5 py-2.5 space-y-0.5">' +
              '<div class="flex items-start justify-between gap-2 flex-wrap">' +
                '<span class="text-xs font-bold text-slate-900">' + escapeHtml(r.name) + '</span>' +
                '<span class="text-[11px] font-mono font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md border border-teal-200">' + escapeHtml(r.range) + '</span>' +
              '</div>' +
              '<div class="text-[11px] text-slate-600 leading-relaxed">' + escapeHtml(r.note) + '</div>' +
            '</div>'
          ).join('') +
        '</div>' +
      '</div>'
    ).join('');
  } else {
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
  }
}
