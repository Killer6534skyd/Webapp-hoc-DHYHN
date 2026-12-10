/**
 * Học phần: Tin học ứng dụng — Thống kê Stata (Y3)
 * Số câu hỏi: 210 (2 Chùm bảng Stata • 9 Phần tài liệu ĐHYHN)
 */
COURSE_BANKS_DATA['tin_hoc_ung_dung_y3'] = {
  "id": "tin_hoc_ung_dung_y3",
  "year": "Y3",
  "yearLabel": "Năm thứ 3 (Y3 - Tin học Ứng dụng & Thống kê Y sinh)",
  "badgeColor": "sky",
  "icon": "💻",
  "shortName": "Tin học ứng dụng (Stata)",
  "subjectName": "Hệ Thống Ôn Tập Tin Học Ứng Dụng — Thống Kê Stata (Năm Y3)",
  "subtitle": "Cú pháp Stata • Thống kê Mô tả, Phân bố Chuẩn • Chi-square, Fisher's exact, prtest/bitest • t-test, sdtest, ANOVA & Hồi quy Tuyến tính (10 Bộ Tài liệu & Thực hành ĐHYHN — 210 Câu Chuẩn Hóa - Phiên bản 2.4.5)",
  "storageNamespace": "hmu_tin_hoc_ung_dung_y3_v1",
  "defaultRefLabel": "Giáo trình Tin học Ứng dụng & Thống kê Y sinh (Stata) — Đại học Y Hà Nội",
  "defaultRefUrl": "",
  "defaultExamCount": 30,
  "defaultExamMinutes": 25,
  "defaultExamLabel": "Đề chuẩn Tin học Ứng dụng (Stata) ĐHYHN: 30 câu ngẫu nhiên (25 phút)",
  "topicHeaderLabel": "Phân tích năng lực theo Chuyên đề Stata & Thống kê Y sinh",
  "goalNoteDefault": "Làm chủ cú pháp Stata (tab, tabstat, count, list, gen/egen, recode/replace, ttest, sdtest, prtest/bitest, sktest, regress) và giải thích kết quả Thống kê Y sinh ĐHYHN.",
  "partOrder": [
    "Phần I",
    "Phần II",
    "Phần III",
    "Phần IV",
    "Phần V",
    "Phần VI",
    "Phần VII",
    "Phần VIII",
    "Phần IX",
    "Phần X"
  ],
  "partNames": {
    "Phần I": "Phần I: Đề PDF & Rv-THUD.pdf (12 câu)",
    "Phần II": "Phần II: Review Rv-THUD.docx (14 câu)",
    "Phần III": "Phần III: Review K118 Đội Máu (17 câu)",
    "Phần IV": "Phần IV: Review K118 ISSR (15 câu)",
    "Phần V": "Phần V: Review K119 ISSR (25 câu)",
    "Phần VI": "Phần VI: Review K119 & K118 SVTN (38 câu)",
    "Phần VII": "Phần VII: Đề Giữa kỳ K120 & Thực hành K121 (38 câu)",
    "Phần VIII": "Phần VIII: Review ALC K120 & Slide ĐHYHN (30 câu)",
    "Phần IX": "Phần IX: Review ALC K121 (21 câu)",
    "Phần X": "Phần X: Câu hỏi Tự biên soạn / Bổ sung"
  },
  "partTitleMap": {
    "Phần I": "PHẦN I: ĐỀ TIN HỌC ỨNG DỤNG & RV-THUD (ĐỐI CHIẾU 2 BẢN PDF — 12 CÂU)",
    "Phần II": "PHẦN II: REVIEW TIN HỌC ỨNG DỤNG (RV-THUD.DOCX — 14 CÂU)",
    "Phần III": "PHẦN III: REVIEW TIN HỌC ỨNG DỤNG K118 — ĐỘI MÁU (17 CÂU)",
    "Phần IV": "PHẦN IV: REVIEW TIN HỌC ỨNG DỤNG K118 — ISSR (15 CÂU)",
    "Phần V": "PHẦN V: REVIEW TIN HỌC ỨNG DỤNG K119 — ISSR (25 CÂU)",
    "Phần VI": "PHẦN VI: REVIEW TIN HỌC ỨNG DỤNG K119 & K118 — ĐỘI SVTN (38 CÂU)",
    "Phần VII": "PHẦN VII: TUYỂN TẬP ĐỀ GIỮA KỲ K120 (MCQ) & THỰC HÀNH K121 UNGTHU.DTA (38 CÂU)",
    "Phần VIII": "PHẦN VIII: REVIEW TIN HỌC ỨNG DỤNG ALC K120, THỰC HÀNH .DTA & SLIDE ĐHYHN (30 CÂU)",
    "Phần IX": "PHẦN IX: REVIEW TIN HỌC ỨNG DỤNG ALC K121 (21 CÂU)",
    "Phần X": "PHẦN X: CÂU HỎI TỰ BIÊN SOẠN & BỔ SUNG"
  },
  "topicsList": [
    "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
    "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
    "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
    "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
    "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)"
  ],
  "clusters": {
    "case_thud_cochuong_phu": {
      "id": "case_thud_cochuong_phu",
      "title": "Chùm câu hỏi Câu 1–3 (Đề THƯD PDF): Phân tích bảng chéo cochuong × phu (gioi == 1)",
      "vignette": "Bảng kết quả Stata giữa biến cổ chướng (`cochuong`, hàng) và phù (`phu`, cột) trên nhóm bệnh nhân nữ (`gioi == 1`, Tổng = 67):\nKey: Frequency | row percentage | column percentage | cell percentage\n- `cochuong = khong`: `phu = khong`: 45 (row 97.83%, col 72.58%, cell 67.16%); `phu = co`: 1 (row 2.17%, col 20.00%, cell 1.49%); Total = 46 (row 100%, col 68.66%, cell 68.66%)\n- `cochuong = co`: `phu = khong`: 17 (row 80.95%, col 27.42%, cell 25.37%); `phu = co`: 4 (row 19.05%, col 80.00%, cell 5.97%); Total = 21 (row 100%, col 31.34%, cell 31.34%)\n- `Total`: `phu = khong`: 62 (92.54%); `phu = co`: 5 (7.46%); Tổng chung = 67 (100%)\n- `Pearson chi2(1) = 5.9444, Pr = 0.015` | `Fisher's exact = 0.031` | `1-sided Fisher's exact = 0.031`",
      "qIds": [
        "q_1",
        "q_2",
        "q_3"
      ]
    },
    "case_thud_alc_rllipid": {
      "id": "case_thud_alc_rllipid",
      "title": "Chùm câu hỏi Slide C4–C5 (ALC K120): Kiểm định bảng chéo gioi tinh × rllipid",
      "vignette": "Bảng chéo Stata giữa giới tính (`gioi tinh`: `nam`, `nu`) và rối loạn lipid (`rllipid`: `0`, `1`; Tổng = 160):\n- Ô (`nam`, `0`): `Freq = 3`, `Expected = 1.9` | Ô (`nam`, `1`): `Freq = 31`, `Expected = 32.1`\n- Ô (`nu`, `0`): `Freq = 6`, `Expected = 7.1` | Ô (`nu`, `1`): `Freq = 120`, `Expected = 118.9`\n- Kiểm định: `Pearson chi2(1) = 0.8321, Pr = 0.362` | `Fisher's exact = 0.402` | `1-sided Fisher's exact = 0.293`",
      "qIds": [
        "q_176",
        "q_177"
      ]
    }
  },
  "questions": [
    {
      "id": "q_1",
      "num": 1,
      "part": "Phần I",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 1 (Đề THƯD PDF • Câu 1). Dựa vào bảng kết quả Stata giữa cổ chướng (`cochuong`) và phù (`phu`) ở trên, kết luận nào sau đây là ĐÚNG?",
      "options": [
        "A. Tỉ lệ phù không có liên quan với cổ chướng với độ tin cậy 95%, p = 0.015",
        "B. Tỉ lệ phù có liên quan với cổ chướng với độ tin cậy 95%, p = 0.031",
        "C. Tỉ lệ phù có liên quan đến cổ chướng với độ tin cậy 99%, p = 0.031",
        "D. Tỉ lệ phù có liên quan với cổ chướng với độ tin cậy 95%, p = 0.015"
      ],
      "correct_idx": 1,
      "ans": "B. Tỉ lệ phù có liên quan với cổ chướng với độ tin cậy 95%, p = 0.031",
      "hint": "Gợi ý: 1. Kiểm tra điều kiện dùng test Chi-square (khi bình phương) cho bảng 2×2 (n = 67): Tính tần số lý thuyết (expected frequency) của các ô theo công thức E = (Tổng hàng × Tổng cột) / Tổng chung: - Ô (cochuong = co, ph…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\n1. Kiểm tra điều kiện dùng test Chi-square (khi bình phương) cho bảng 2×2 (n = 67):\nTính tần số lý thuyết (expected frequency) của các ô theo công thức E = (Tổng hàng × Tổng cột) / Tổng chung:\n- Ô (cochuong = co, phu = co): E = (21 × 5) / 67 = 1.567 < 5.\n- Ô (cochuong = khong, phu = co): E = (46 × 5) / 67 = 3.433 < 5.\nNhư vậy có 2/4 ô (50% > 20%) có tần số lý thuyết < 5. Theo quy tắc Thống kê Y sinh ĐHYHN, bảng 2×2 có ít nhất 1 ô tần số lý thuyết < 5 thì KHÔNG được dùng Pearson chi2 (p = 0.015) mà BẮT BUỘC đọc kiểm định chính xác Fisher (Fisher's exact test) với p = 0.031.\n2. Đọc kết luận: Ở độ tin cậy 95% (mức ý nghĩa alpha = 0.05), vì p = 0.031 < 0.05 nên bác bỏ giả thuyết H0, kết luận tỉ lệ phù CÓ liên quan có ý nghĩa thống kê với tình trạng cổ chướng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì: (1) đọc sai kiểm định Pearson chi2 (p = 0.015) khi có ô tần số lý thuyết < 5; (2) kể cả nếu p = 0.015 thì 0.015 < 0.05 phải kết luận CÓ liên quan chứ không phải 'không có liên quan'. A chỉ đúng nếu thỏa mãn điều kiện Chi-square và có p > 0.05.\n- C (đã hiệu đính) sai vì: ở độ tin cậy 99% (alpha = 0.01), ta có p = 0.031 > 0.01 nên CHƯA đủ cơ sở kết luận có liên quan. C chỉ đúng nếu p < 0.01 (hoặc nếu câu kết luận ghi 'không đủ cơ sở kết luận có liên quan ở độ tin cậy 99%').\n- D sai vì: đọc nhầm p-value của Pearson chi2 (p = 0.015) thay vì Fisher's exact (p = 0.031). D chỉ đúng khi bảng 2×2 có tất cả 4 ô đều có tần số lý thuyết >= 5.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN LỖI ĐỀ GỐC NGHIÊM TRỌNG: Đề gốc chỉ có 3 phương án (A, B, C), trong đó CẢ B (có liên quan ở độ tin cậy 95% vì p = 0.031 < 0.05) VÀ C gốc ('Tỉ lệ phù không liên quan đến cổ chướng với độ tin cậy 99%, p = 0.031' — cũng ĐÚNG về mặt toán thống kê vì ở độ tin cậy 99% tức alpha = 0.01, p = 0.031 > 0.01 nên chưa đủ cơ sở bác bỏ H0!) đều đúng. Trong đề chuẩn ĐHYHN, ý C thường là bẫy 'có liên quan với độ tin cậy 99%, p = 0.031' (sinh viên chép nhầm thêm chữ 'không'). Đã hiệu đính ý C thành 'có liên quan đến cổ chướng với độ tin cậy 99%, p = 0.031' và phục dựng ý D (bẫy đọc nhầm Pearson chi2 p = 0.015) để đảm bảo duy nhất 1 đáp án đúng. ĐÁP ÁN GIỮ NGUYÊN: B (khớp tích chọn của cả 2 bản PDF gốc).",
      "is_trap": true,
      "trap_note": "Bẫy tần số lý thuyết < 5 trong bảng 2×2 (1,57 và 3,43): KHÔNG đọc Pearson chi² (p = 0,015) mà bắt buộc dùng Fisher's exact (p = 0,031). Đề gốc ý C bị chép nhầm 'không liên quan' ở độ tin cậy 99%.",
      "stem_id": "case_thud_cochuong_phu"
    },
    {
      "id": "q_2",
      "num": 2,
      "part": "Phần I",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 2 (Đề THƯD PDF • Câu 2). Tỉ lệ `27.42%` trong bảng kết quả Stata giữa `cochuong` và `phu` ở trên có ý nghĩa là gì?",
      "options": [
        "A. Tỉ lệ phù của bệnh nhân mắc xơ gan cổ chướng",
        "B. Tỉ lệ không phù của bệnh nhân mắc xơ gan cổ chướng và xơ gan không cổ chướng",
        "C. Tỉ lệ cổ chướng của bệnh nhân bị phù",
        "D. Tỉ lệ cổ chướng của bệnh nhân không bị phù"
      ],
      "correct_idx": 3,
      "ans": "D. Tỉ lệ cổ chướng của bệnh nhân không bị phù",
      "hint": "Gợi ý: Tra bảng Stata tại ô giao giữa hàng `cochuong = co` và cột `phu = khong`: - Dòng 1 (Frequency): 17 bệnh nhân (vừa có cổ chướng, vừa không phù).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTra bảng Stata tại ô giao giữa hàng `cochuong = co` và cột `phu = khong`:\n- Dòng 1 (Frequency): 17 bệnh nhân (vừa có cổ chướng, vừa không phù).\n- Dòng 2 (row percentage): 80.95% = 17/21 (tỉ lệ không phù trong nhóm bệnh nhân có cổ chướng).\n- Dòng 3 (column percentage): 27.42% = 17/62 (mẫu số là tổng cột `phu = khong` = 62, tử số là 17 bệnh nhân có cổ chướng).\n- Dòng 4 (cell percentage): 25.37% = 17/67 (tỉ lệ bệnh nhân vừa có cổ chướng vừa không phù trên toàn bộ 67 bệnh nhân).\nVì 27.42% là tỉ lệ theo cột (mẫu số là nhóm 'không bị phù', tử số là 'có cổ chướng'), nên 27.42% là tỉ lệ cổ chướng của bệnh nhân không bị phù.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì tỉ lệ phù của bệnh nhân mắc xơ gan cổ chướng là tỉ lệ theo hàng tại ô (cochuong=co, phu=co): 4/21 = 19.05% (A đúng nếu hỏi về số 19.05%).\n- B sai vì tỉ lệ không phù của toàn bộ mẫu (cả cổ chướng và không cổ chướng) là dòng Total cột phu=khong: 62/67 = 92.54% (B đúng nếu hỏi về số 92.54%).\n- C sai vì tỉ lệ cổ chướng của bệnh nhân bị phù là tỉ lệ theo cột tại ô (cochuong=co, phu=co): 4/5 = 80.00% (C đúng nếu hỏi về số 80.00%).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN LỖI ĐỀ GỐC VÀ LỖI CHÚ THÍCH: Trong đề gốc, cả 4 phương án đều SAI vì phương án D gốc bị chép thừa chữ 'không' thành 'Tỉ lệ không cổ chướng của bệnh nhân không phù' (đó là 72.58% = 45/62!). Chú thích tay ở bản PDF 1 ghi 'Tỷ lệ cổ trướng của BN bị phù' là SAI (đó là 80.00% = 4/5); chú thích tay ở bản PDF 2 ghi 'Tỷ lệ cổ chướng ở BN ko bị phù' là ĐÚNG. Đã hiệu đính phương án D thành 'Tỉ lệ cổ chướng của bệnh nhân không bị phù'. ĐÁP ÁN THAY ĐỔI: Từ 'không có đáp án đúng trong đề gốc' sang đáp án chuẩn D sau khi hiệu đính.",
      "is_trap": true,
      "trap_note": "Bẫy Row % vs Col %: 27,42% = 17/62 là tỉ lệ theo cột (mẫu số = không bị phù). Đề gốc phương án D bị chép thừa chữ 'không', chú thích PDF 1 từng nhầm sang 80,00%.",
      "stem_id": "case_thud_cochuong_phu"
    },
    {
      "id": "q_3",
      "num": 3,
      "part": "Phần I",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 3 (Đề THƯD PDF • Câu 3). Cho bảng kết quả Stata ở trên gồm 2 biến `cochuong` (hàng) và `phu` (cột) lọc theo giới tính `gioi` (kiểu số `byte`, 1 = nữ), mỗi ô hiển thị đủ 4 dòng (Frequency, row, col, cell) và bên dưới có cả `Pearson chi2(1)` lẫn `Fisher's exact`. Câu lệnh nào sau đây tạo ra được bảng kết quả trên?",
      "options": [
        "A. tab cochuong phu if gioi == 1, row col cel chi2 exact",
        "B. tab cochuong phu, row col cel chi2 if gioi == \"1\"",
        "C. tab cochuong phu if gioi == 1, row col cel chi2",
        "D. tab cochuong phu if gioi == 1, row col chi2 exact"
      ],
      "correct_idx": 0,
      "ans": "A. tab cochuong phu if gioi == 1, row col cel chi2 exact",
      "hint": "Gợi ý: Phân tích từng thành phần của lệnh `tab cochuong phu if gioi == 1, row col cel chi2 exact`: - `tab cochuong phu`: lập bảng chéo 2 chiều với `cochuong` ở hàng và `phu` ở cột.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nPhân tích từng thành phần của lệnh `tab cochuong phu if gioi == 1, row col cel chi2 exact`:\n- `tab cochuong phu`: lập bảng chéo 2 chiều với `cochuong` ở hàng và `phu` ở cột.\n- `if gioi == 1`: điều kiện lọc PHẢI đứng trước dấu phẩy `,`. Do biến `gioi` trong cửa sổ Variables có kiểu `byte` (kiểu số) nên giá trị `1` KHÔNG đặt trong dấu ngoặc kép.\n- Sau dấu phẩy `,` là các tùy chọn (options): `row` (% hàng), `col` (% cột), `cel` (viết tắt hợp lệ của `cell`, hiển thị % tổng ô), `chi2` (kiểm định Pearson Chi-square), `exact` (kiểm định Fisher's exact).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B sai vì 3 lỗi: (1) đặt điều kiện `if` sau dấu phẩy (sai cú pháp Stata, `if` luôn đứng trước dấu phẩy); (2) dùng ngoặc kép `\"1\"` cho biến kiểu số `byte` (gây lỗi `type mismatch`); (3) thiếu tùy chọn `exact` nên không ra kết quả Fisher's exact. B không bao giờ đúng do sai vị trí `if`.\n- C sai vì thiếu tùy chọn `exact`, nên bảng sẽ không hiển thị 2 dòng `Fisher's exact` và `1-sided Fisher's exact`. C đúng nếu bảng kết quả chỉ có dòng `Pearson chi2(1)`.\n- D sai vì thiếu tùy chọn `cel` (`cell`), nên mỗi ô chỉ có 3 dòng (Frequency, row%, col%) thay vì 4 dòng. D đúng nếu bảng kết quả không có dòng `cell percentage`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa khoảng trắng cú pháp lệnh và mô tả đầy đủ dữ kiện bảng Stata (kiểu dữ liệu `byte` của biến `gioi` nhìn trực tiếp từ cửa sổ Variables trên ảnh). ĐÁP ÁN GIỮ NGUYÊN: A (khớp cả 2 bản PDF gốc).",
      "is_trap": false,
      "trap_note": "",
      "stem_id": "case_thud_cochuong_phu"
    },
    {
      "id": "q_4",
      "num": 4,
      "part": "Phần I",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 4 (Đề THƯD PDF • Câu 4). Viết câu lệnh Stata để so sánh cặp chiều cao (`chieucao`) và cân nặng (`cannang`) của nhóm bệnh nhân nam (`gioi`, kiểu số: 0 = nam, 1 = nữ), có tiền sử gia đình mắc bệnh tim mạch hoặc đái tháo đường (`tsugd`, kiểu số: 0 = bình thường, 1 = mắc tim mạch, 2 = đái tháo đường), và mắc bệnh gan không có cổ chướng (`cochuong`, kiểu số: 0 = có cổ chướng, 1 = không có cổ chướng):",
      "options": [
        "A. ttest chieucao == cannang if gioi == 0 & tsugd != 0 & cochuong == 1",
        "B. ttest chieucao == cannang if gioi == 0 & (tsugd == 1 & tsugd == 2) & cochuong ~= 0",
        "C. ttest chieucao == cannang if gioi ~= 0 & (tsugd == 1 | tsugd == 2) & cochuong == 1",
        "D. ttest chieucao == cannang if gioi == 0 & (tsugd == 1 | tsugd == 2) & cochuong != 1"
      ],
      "correct_idx": 0,
      "ans": "A. ttest chieucao == cannang if gioi == 0 & tsugd != 0 & cochuong == 1",
      "hint": "Gợi ý: Phân tích từng điều kiện lọc trong mệnh đề `if`: 1.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nPhân tích từng điều kiện lọc trong mệnh đề `if`:\n1. Bệnh nhân nam (`gioi`: 0 = nam, 1 = nữ) -> `gioi == 0`.\n2. Có tiền sử gia đình mắc bệnh tim mạch HOẶC đái tháo đường (`tsugd`: 0 = bình thường, 1 = tim mạch, 2 = đái tháo đường) -> `tsugd == 1 | tsugd == 2`, tương đương với `tsugd != 0` (trong điều kiện biến không có giá trị khuyết missing `.`; lưu ý thực hành Stata nâng cao: vì giá trị missing `.` được Stata coi là dương vô cùng nên nếu dữ liệu có missing cần thêm `& tsugd != .`).\n3. Không có cổ chướng (`cochuong`: 0 = có cổ chướng, 1 = không có cổ chướng) -> `cochuong == 1`.\n4. Kết hợp đồng thời cả 3 điều kiện bằng toán tử logic VÀ (`&`), cùng cú pháp chuẩn của kiểm định t cặp `ttest chieucao == cannang`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B sai ở `(tsugd == 1 & tsugd == 2)`: dùng toán tử VÀ (`&`) yêu cầu 1 biến `tsugd` đồng thời vừa bằng 1 vừa bằng 2 — điều vô lý (cho ra 0 quan sát). B chỉ đúng nếu đổi `&` trong ngoặc thành `|` (HOẶC).\n- C sai ở `gioi ~= 0`: chọn bệnh nhân khác 0, tức là bệnh nhân NỮ (`gioi == 1`), ngược yêu cầu đề bài. C sẽ đúng nếu đề yêu cầu lọc bệnh nhân nữ.\n- D sai ở `cochuong != 1`: chọn bệnh nhân khác 1, tức là CÓ cổ chướng (`cochuong == 0`), ngược yêu cầu đề bài. D sẽ đúng nếu đề yêu cầu lọc bệnh nhân có cổ chướng.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nHIỆU ĐÍNH CÚ PHÁP STATA QUAN TRỌNG: Đề gốc viết `ttest chieucao cannang if ...` (thiếu dấu `==` giữa 2 biến) — trong Stata thật, lệnh này sẽ báo lỗi cú pháp `r(198)` vì kiểm định t ghép cặp giữa 2 biến bắt buộc phải viết `ttest var1 == var2 if ...` (hoặc `=`). Ngoài ra, về mặt y sinh học, so sánh trực tiếp chiều cao (cm) với cân nặng (kg) không có ý nghĩa lâm sàng (khác đơn vị đo), đây là ví dụ giả định trong đề ĐHYHN để kiểm tra logic điều kiện `if`. Đã bổ sung dấu `==` chuẩn cú pháp Stata vào cả 4 phương án. ĐÁP ÁN GIỮ NGUYÊN: A (khớp cả 2 bản PDF gốc).",
      "is_trap": true,
      "trap_note": "Bẫy cú pháp Paired t-test & điều kiện logic: đề gốc thiếu dấu `==` giữa 2 biến (`ttest chieucao == cannang`) sẽ gây lỗi `r(198)` trong Stata."
    },
    {
      "id": "q_5",
      "num": 5,
      "part": "Phần I",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 5 (Đề THƯD PDF • Câu 5). Trong Stata, để kiểm định tính phân bố chuẩn (normality test) của một biến định lượng, ta sử dụng lệnh nào sau đây?",
      "options": [
        "A. sdtest",
        "B. sktest",
        "C. oneway",
        "D. ttest"
      ],
      "correct_idx": 1,
      "ans": "B. sktest",
      "hint": "Gợi ý: Lệnh `sktest` (Skewness and Kurtosis test for normality) trong Stata dùng để kiểm định xem một biến định lượng có tuân theo phân bố chuẩn hay không, dựa trên đồng thời độ lệch (skewness) và độ nhọn (kurtosis).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `sktest` (Skewness and Kurtosis test for normality) trong Stata dùng để kiểm định xem một biến định lượng có tuân theo phân bố chuẩn hay không, dựa trên đồng thời độ lệch (skewness) và độ nhọn (kurtosis). Nếu giá trị `Prob > chi2` (hoặc `Adj chi2` p-value) > 0.05 thì chưa đủ cơ sở bác bỏ H0, coi biến có phân bố chuẩn (ngoài `sktest`, Stata còn có `swilk` — Shapiro-Wilk và `sfrancia` — Shapiro-Francia).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`sdtest`) sai vì đây là lệnh kiểm định so sánh phương sai (variance ratio test) của 1 biến với một hằng số hoặc giữa 2 nhóm. A đúng khi đề hỏi lệnh kiểm định tính đồng nhất của phương sai trước khi chạy t-test.\n- C (`oneway`) sai vì đây là lệnh phân tích phương sai một yếu tố (One-way ANOVA) dùng để so sánh trung bình của một biến định lượng giữa từ 3 nhóm độc lập trở lên. C đúng khi đề hỏi lệnh so sánh trung bình >= 3 nhóm.\n- D (`ttest`) sai vì đây là lệnh kiểm định t (Student's t-test) dùng để so sánh trung bình (1 mẫu, 2 mẫu độc lập hoặc 2 mẫu ghép cặp). D đúng khi đề hỏi lệnh so sánh trung bình.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa phương án C từ viết tắt 'one' trong đề gốc thành tên lệnh đầy đủ 'oneway' cho rõ nghĩa học thuật. ĐÁP ÁN GIỮ NGUYÊN: B (khớp cả 2 bản PDF gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_6",
      "num": 6,
      "part": "Phần I",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 6 (Đề THƯD PDF • Câu 6). Để tính và so sánh tỉ lệ điều trị đái tháo đường (`dtdtd`) theo từng nhóm giới tính (`gioi`) bằng kiểm định Khi bình phương (Chi-square test) trong Stata, ta sử dụng câu lệnh nào sau đây?",
      "options": [
        "A. tab dtdtd gioi, col chi2",
        "B. tab dtdtd gioi, expect chi2",
        "C. tab dtdtd gioi, col exact",
        "D. tab dtdtd gioi, row chi2"
      ],
      "correct_idx": 0,
      "ans": "A. tab dtdtd gioi, col chi2",
      "hint": "Gợi ý: Trong lệnh `tab dtdtd gioi, col chi2`: - Biến thứ nhất (`dtdtd` — tình trạng điều trị đái tháo đường) nằm ở HÀNG.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh `tab dtdtd gioi, col chi2`:\n- Biến thứ nhất (`dtdtd` — tình trạng điều trị đái tháo đường) nằm ở HÀNG.\n- Biến thứ hai (`gioi` — nhóm nam/nữ) nằm ở CỘT.\n- Để tính 'tỉ lệ điều trị đái tháo đường THEO GIỚI' (tức tổng mỗi nhóm giới = 100%, mẫu số là tổng từng cột nam và nữ), bắt buộc dùng tùy chọn `col` (tỉ lệ theo cột).\n- Tùy chọn `chi2` thực hiện kiểm định Khi bình phương Pearson để so sánh tỉ lệ giữa 2 giới.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B sai vì tùy chọn `expect` (expected) chỉ hiển thị tần số lý thuyết chứ không hiển thị tỉ lệ phần trăm điều trị theo từng giới. B đúng khi đề yêu cầu kiểm tra tần số lý thuyết để quyết định chọn Chi-square hay Fisher's exact.\n- C sai vì tùy chọn `exact` chạy kiểm định chính xác Fisher (Fisher's exact test), không chạy kiểm định Khi bình phương. C đúng khi bảng 2×2 có tần số lý thuyết < 5 và đề yêu cầu dùng Fisher's exact test.\n- D sai vì tùy chọn `row` tính phần trăm theo HÀNG (tức tính tỉ lệ nam/nữ trong nhóm có điều trị và nhóm không điều trị), ngược với yêu cầu tính tỉ lệ điều trị theo giới. D chỉ đúng nếu đảo thứ tự biến thành `tab gioi dtdtd, row chi2`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc chỉ có 3 phương án (A, B, C). Đã phục dựng phương án nhiễu D (`tab dtdtd gioi, row chi2`) chuẩn bẫy ĐHYHN (nhầm tỉ lệ hàng với tỉ lệ cột). ĐÁP ÁN GIỮ NGUYÊN: A (khớp bản PDF 2).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_7",
      "num": 7,
      "part": "Phần I",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 7 (Đề THƯD PDF • Câu 7). Cho bảng kết quả thống kê mô tả hình dạng phân bố của 4 biến cholesterol (`Chld0`, `Chld30`, `Chld40`, `Chld60`) như sau:\nVariable | Obs | Skewness | Kurtosis | adj chi2\nChld0 | 96 | 0.4723 | 3.5674 | 14.93\nChld30 | 96 | 1.1192 | 3.1273 | 5.88\nChld40 | 96 | 0.5871 | 2.9753 | 5.57\nChld60 | 64 | 0.2837 | 5.8604 | 2.49\n\nKết luận nào sau đây là ĐÚNG?",
      "options": [
        "A. Chld0 có đồ thị bẹt và lệch trái",
        "B. Chld30 có đồ thị nhọn và lệch trái",
        "C. Chld40 có đồ thị nhọn và lệch phải",
        "D. Chld60 có đồ thị nhọn và lệch phải"
      ],
      "correct_idx": 3,
      "ans": "D. Chld60 có đồ thị nhọn và lệch phải",
      "hint": "Gợi ý: Quy tắc đọc hình dạng phân bố chuẩn trong Stata (ĐHYHN): - Hệ số bất đối xứng (Skewness): Skewness = 0 là đối xứng; Skewness > 0 là LỆCH PHẢI (đuôi kéo dài về bên phải); Skewness < 0 là LỆCH TRÁI.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuy tắc đọc hình dạng phân bố chuẩn trong Stata (ĐHYHN):\n- Hệ số bất đối xứng (Skewness): Skewness = 0 là đối xứng; Skewness > 0 là LỆCH PHẢI (đuôi kéo dài về bên phải); Skewness < 0 là LỆCH TRÁI.\n- Hệ số độ nhọn (Kurtosis trong Stata, mốc chuẩn = 3): Kurtosis = 3 là chuẩn; Kurtosis > 3 là NHỌN (leptokurtic); Kurtosis < 3 là BẸT/TÙ (platykurtic).\nXét biến `Chld60`: Skewness = +0.2837 > 0 (lệch phải) và Kurtosis = 5.8604 > 3 (nhọn) -> Kết luận D hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì `Chld0` có Skewness = +0.4723 > 0 (lệch PHẢI) và Kurtosis = 3.5674 > 3 (NHỌN), không phải bẹt và lệch trái. A chỉ đúng nếu Skewness < 0 và Kurtosis < 3.\n- B sai vì `Chld30` có Skewness = +1.1192 > 0 (lệch PHẢI, không phải lệch trái), dù Kurtosis = 3.1273 > 3 đúng là nhọn. B chỉ đúng nếu Skewness < 0 và Kurtosis > 3.\n- C sai vì `Chld40` có Kurtosis = 2.9753 < 3 nên đồ thị BẸT (không phải nhọn), dù Skewness = +0.5871 > 0 đúng là lệch phải. C chỉ đúng nếu Kurtosis > 3.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN LỖI ĐỀ GỐC & LỖI CHỌN ĐÁP ÁN: (1) Đề gốc ghi nhầm tiêu đề cột là `Pr(sk)` và `Pr(kur)` (của lệnh `sktest`), nhưng giá trị cột 3 có `1.1192 > 1` (không thể là xác suất p-value!) và cột 4 đều quanh mốc 3 (`2.9753` đến `5.8604`) -> thực chất đây là hệ số `Skewness` (độ lệch) và `Kurtosis` (độ nhọn). Đã chuẩn hóa tên cột thành `Skewness` và `Kurtosis` cho chính xác khoa học. (2) Đề gốc ghi 'Tỉ lệ Chld...' là diễn đạt lỗi (Chld là biến định lượng cholesterol), đã sửa gọn thành 'Chld...'. (3) Bản PDF 1 tích nhầm đáp án C (vì quên rằng Kurtosis = 2.9753 < 3 là đồ thị bẹt); Bản PDF 2 chọn đúng D. ĐÁP ÁN CHUẨN: D (đính chính từ C ở bản PDF 1, giữ nguyên D theo bản PDF 2).",
      "is_trap": true,
      "trap_note": "Bẫy Skewness/Kurtosis: Stata lấy mốc chuẩn Kurtosis = 3 (Chld40 có Kurtosis = 2,9753 < 3 là đồ thị BẸT). Đề gốc ghi nhầm tên cột thành Pr(sk)/Pr(kur) và PDF 1 chọn nhầm C."
    },
    {
      "id": "q_8",
      "num": 8,
      "part": "Phần I",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 8 (Đề THƯD PDF • Câu 8). Tiến hành kiểm định 1 phía cân nặng (`cannang`) của các bệnh nhân mắc bệnh đái tháo đường với giá trị 55 kg cho kết quả Stata:\n. ttest cannang = 55 (One-sample t test)\nVariable: cannang | Obs = 160 | Mean = 53.225 | Std. Err. = 0.8036351 | Std. Dev. = 10.16527 | 95% CI: [51.63782; 54.81218]\nHo: mean = 55 | t = -2.2087 | degrees of freedom = 159\nHa: mean < 55 -> Pr(T < t) = 0.0143\nHa: mean != 55 -> Pr(|T| > |t|) = 0.0286\nHa: mean > 55 -> Pr(T > t) = 0.9857\n\nKết luận nào sau đây là ĐÚNG?",
      "options": [
        "A. Có sự khác biệt có ý nghĩa thống kê với độ tin cậy 95% (p = 0.0286)",
        "B. Cân nặng thật sự nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.9857)",
        "C. Cân nặng thật sự không nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.0143)",
        "D. Cân nặng thật sự nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.0143)"
      ],
      "correct_idx": 3,
      "ans": "D. Cân nặng thật sự nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.0143)",
      "hint": "Gợi ý: Đề bài yêu cầu KIỂM ĐỊNH 1 PHÍA (one-sided test) so sánh cân nặng trung bình với 55 kg.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐề bài yêu cầu KIỂM ĐỊNH 1 PHÍA (one-sided test) so sánh cân nặng trung bình với 55 kg.\n- Quan sát giá trị trung bình mẫu: Mean = 53.225 kg < 55 kg (và t = -2.2087 < 0), nên ta đọc đối thuyết 1 phía tương ứng là `Ha: mean < 55`.\n- Giá trị p-value tương ứng là `Pr(T < t) = 0.0143`.\n- Vì p = 0.0143 < 0.05 (độ tin cậy 95%), ta bác bỏ giả thuyết H0 (`mean = 55`) và chấp nhận Ha: cân nặng trung bình thật sự nhỏ hơn 55 kg có ý nghĩa thống kê với độ tin cậy 95%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì p = 0.0286 là giá trị của kiểm định 2 phía (`Ha: mean != 55`), không đúng với yêu cầu 'kiểm định 1 phía' của đề bài. A sẽ đúng nếu đề bài yêu cầu kiểm định 2 phía.\n- B sai vì lấy nhầm p = 0.9857 của đối thuyết `Ha: mean > 55` ghép vào kết luận nhỏ hơn 55. B không bao giờ đúng vì p = 0.9857 > 0.05 không thể bác bỏ H0.\n- C sai vì kết luận ngược với p-value: p = 0.0143 < 0.05 phải bác bỏ H0 để kết luận thật sự nhỏ hơn 55, chứ không phải 'không nhỏ hơn 55'. C chỉ đúng nếu p = Pr(T < t) >= 0.05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa trình bày đầy đủ bảng số liệu Stata ngay trong thân câu hỏi. ĐÁP ÁN GIỮ NGUYÊN: D (khớp cả 2 bản PDF gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_9",
      "num": 9,
      "part": "Phần I",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 9 (Đề THƯD PDF • Câu 9). Tiến hành kiểm định 1 phía nồng độ `ceasau` giữa 2 giai đoạn bệnh (`giaidoan` 1 và 2) cho bảng kết quả Stata:\n. ttest ceasau if giaidoan <= 2, by(giaidoan) unequal (Two-sample t test with unequal variances)\n- giai doan 1: Obs = 11 | Mean = 1.506364 | Std. Err. = 0.1683193 | Std. Dev. = 0.5582521 | 95% CI: [1.131325; 1.881403]\n- giai doan 2: Obs = 31 | Mean = 1.969355 | Std. Err. = 0.2415576 | Std. Dev. = 1.344936 | 95% CI: [1.476028; 2.462681]\n- Combined: Obs = 42 | Mean = 1.848095 | Std. Err. = 0.1852933 | Std. Dev. = 1.200838 | 95% CI: [1.473888; 2.222303]\n- diff = mean(giai doan 1) - mean(giai doan 2) = -0.4629912 | Std. Err. = 0.2944172 | 95% CI: [-1.058615; 0.1326325]\n- t = -1.5726 | Satterthwaite's degrees of freedom = 38.7787\n- Ha: diff < 0 -> Pr(T < t) = 0.0620\n- Ha: diff != 0 -> Pr(|T| > |t|) = 0.1239\n- Ha: diff > 0 -> Pr(T > t) = 0.9380\n\nCác kết luận sau đây đều đúng, TRỪ:",
      "options": [
        "A. Ở giai đoạn 1, trung bình và phương sai của ceasau lần lượt là 1.5064 và 0.5583",
        "B. Khoảng tin cậy 95% của trung bình ceasau ở giai đoạn 1 là [1.1313 – 1.8814]",
        "C. Nếu xét kiểm định 2 phía, không có sự khác biệt ceasau giữa 2 giai đoạn với độ tin cậy 95% (p = 0.1239)",
        "D. Ceasau của giai đoạn 1 thật sự không nhỏ hơn ceasau của giai đoạn 2 với độ tin cậy 95% (p = 0.0620)"
      ],
      "correct_idx": 0,
      "ans": "A. Ở giai đoạn 1, trung bình và phương sai của ceasau lần lượt là 1.5064 và 0.5583",
      "hint": "Gợi ý: Câu hỏi yêu cầu tìm nhận định SAI ('Các kết luận đúng, TRỪ').",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCâu hỏi yêu cầu tìm nhận định SAI ('Các kết luận đúng, TRỪ').\nỞ phương án A, nhìn vào dòng `giai doan 1` trong bảng kết quả Stata:\n- `Mean` (trung bình) = 1.506364 ≈ 1.5064 (đúng).\n- `Std. Dev.` (Độ lệch chuẩn, SD) = 0.5582521 ≈ 0.5583.\n- `Std. Err.` (Sai số chuẩn, SE) = 0.1683193 ≈ 0.1683.\nPhương án A gọi 0.5583 là PHƯƠNG SAI (Variance) là SAI hoàn toàn! Phương sai bằng bình phương độ lệch chuẩn: Variance = SD² = (0.5582521)² ≈ 0.3116. Do đó A là đáp án sai cần chọn.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B là nhận định ĐÚNG (không chọn) vì cột `[95% Conf. Interval]` của giai đoạn 1 là [1.131325; 1.881403], làm tròn 4 chữ số thập phân là [1.1313 – 1.8814]. B chỉ sai nếu lấy nhầm khoảng tin cậy của giai đoạn 2 hoặc của hiệu diff.\n- C (đã chuẩn hóa mệnh đề 'Nếu xét kiểm định 2 phía') là nhận định ĐÚNG (không chọn) vì kiểm định 2 phía `Ha: diff != 0` có p = 0.1239 > 0.05 nên chưa đủ cơ sở kết luận có sự khác biệt. Lưu ý: nếu đề thi không có cụm 'Nếu xét kiểm định 2 phía' mà yêu cầu chặt chẽ kết luận 1 phía, C cũng là nhận định sai bối cảnh.\n- D là nhận định ĐÚNG (không chọn) vì với kiểm định 1 phía `Ha: diff < 0` (tức mean giai đoạn 1 < mean giai đoạn 2), ta có p = Pr(T < t) = 0.0620 > 0.05 -> không bác bỏ H0, tức chưa đủ cơ sở kết luận ceasau giai đoạn 1 nhỏ hơn giai đoạn 2 (cách diễn đạt chuẩn ĐHYHN: 'thật sự không nhỏ hơn'). D chỉ sai nếu p < 0.05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN LỖI ĐỀ GỐC VÀ LỖI CHỌN ĐÁP ÁN: Trong đề gốc, CẢ A VÀ C đều có vấn đề: (1) A sai hoàn toàn về bản chất thống kê vì 0.5583 là Độ lệch chuẩn (Std. Dev.), KHÔNG phải phương sai (Variance = 0.5582521^2 ≈ 0.3116). (2) C gốc ('Không có sự khác biệt ceasau của 2 giai đoạn với độ tin cậy 95%, p = 0.1239') đọc kết quả kiểm định 2 phía trong khi thân câu hỏi ghi 'kiểm định 1 phía'. (3) Bản PDF 1 đánh dấu nhầm đáp án D (thực tế D ĐÚNG vì p = 0.0620 > 0.05); Bản PDF 2 phát hiện ra cả A và C đều có vấn đề nên để dấu hỏi. Để câu hỏi có duy nhất 1 đáp án sai bản chất nhất (bẫy kinh điển Std. Dev. vs Variance của ĐHYHN), đã bổ sung cụm 'Nếu xét kiểm định 2 phía,' vào phương án C để B, C, D đều đúng tuyệt đối và chốt đáp án chuẩn duy nhất là A. ĐÁP ÁN THAY ĐỔI: Đính chính từ D (sai ở bản PDF 1) và dấu hỏi (bản PDF 2) sang đáp án chuẩn A.",
      "is_trap": true,
      "trap_note": "Bẫy Std. Dev. vs Variance: trong bảng ttest, 0,5583 là Độ lệch chuẩn (Std. Dev.), còn Phương sai (Variance) = SD² ≈ 0,3116 (0,1683 là Std. Err.). PDF 1 chọn nhầm D."
    },
    {
      "id": "q_10",
      "num": 10,
      "part": "Phần I",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 10 (Đề THƯD PDF • Câu 10). Toán tử nào sau đây KHÔNG tồn tại trong phần mềm Stata?",
      "options": [
        "A. ==",
        "B. ~=",
        "C. !=",
        "D. ~~"
      ],
      "correct_idx": 3,
      "ans": "D. ~~",
      "hint": "Gợi ý: Trong Stata, ký hiệu `~~` KHÔNG phải là một toán tử hợp lệ.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, ký hiệu `~~` KHÔNG phải là một toán tử hợp lệ. Stata chỉ có toán tử phủ định logic đơn là `~` (hoặc `!`), còn toán tử so sánh khác nhau là `~=` hoặc `!=`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`==`) tồn tại: là toán tử so sánh bằng (dùng trong biểu thức điều kiện `if`), khác với dấu `=` dùng để gán giá trị. A sẽ là đáp án đúng nếu đề hỏi 'Toán tử nào dùng để so sánh bằng trong điều kiện if?'.\n- B (`~=`) tồn tại: là toán tử so sánh khác nhau (not equal) chuẩn trong Stata. B đúng nếu đề hỏi 'Toán tử nào biểu thị phép so sánh khác nhau?'.\n- C (`!=`) tồn tại: cũng là toán tử so sánh khác nhau (tương đương hoàn toàn với `~=`) được Stata hỗ trợ. C đúng trong cùng câu hỏi về toán tử so sánh khác nhau.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nGiữ nguyên đầy đủ nội dung và 4 phương án gốc. ĐÁP ÁN GIỮ NGUYÊN: D (khớp cả 2 bản PDF gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_11",
      "num": 11,
      "part": "Phần I",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 11 (Đề THƯD PDF • Câu 11). Lệnh nào sau đây có thể dùng để tính tỉ lệ xuất huyết (`xhuyet`) của nhóm bệnh nhân nữ (`gioi`, kiểu số: 0 = nam, 1 = nữ) có mắc xơ gan cổ chướng (`cochuong`, kiểu số: 0 = có cổ chướng, 1 = không có cổ chướng), TRỪ:",
      "options": [
        "A. tab xhuyet if gioi == 1 & cochuong == 0",
        "B. tab xhuyet if gioi ~= 0 and cochuong == 0",
        "C. tab xhuyet if gioi == 1 & cochuong != 1",
        "D. tab xhuyet if gioi ~= 0 & cochuong != 1"
      ],
      "correct_idx": 1,
      "ans": "B. tab xhuyet if gioi ~= 0 and cochuong == 0",
      "hint": "Gợi ý: Trong Stata, KHÔNG có từ khóa `and` cho toán tử logic VÀ — bắt buộc phải dùng ký hiệu `&` (tương tự, không có `or`, phải dùng `|`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, KHÔNG có từ khóa `and` cho toán tử logic VÀ — bắt buộc phải dùng ký hiệu `&` (tương tự, không có `or`, phải dùng `|`). Do đó lệnh `tab xhuyet if gioi ~= 0 and cochuong == 0` sẽ báo lỗi cú pháp ngay lập tức (`invalid 'and' r(198)`). Lưu ý thêm: trong đề gốc chưa hiệu đính, phương án C (`cochuong != 0`) cũng sai về mặt logic vì lọc ra nhóm không cổ chướng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A là lệnh ĐÚNG (không chọn): `gioi == 1` lọc đúng bệnh nhân nữ và `cochuong == 0` lọc đúng nhóm có cổ chướng, nối bằng `&`. A chỉ sai nếu biến `gioi` hoặc `cochuong` là kiểu chuỗi (string).\n- C (sau hiệu đính `cochuong != 1`) là lệnh ĐÚNG (không chọn): với biến nhị phân không có giá trị missing, `cochuong != 1` tương đương `cochuong == 0` (có cổ chướng). Lưu ý với đề gốc ghi `cochuong != 0`, C sẽ là đáp án sai cần chọn nếu B dùng `&`.\n- D là lệnh ĐÚNG (không chọn): với 2 biến nhị phân không có giá trị missing, `gioi ~= 0` tương đương `gioi == 1` (nữ) và `cochuong != 1` tương đương `cochuong == 0` (có cổ chướng). D chỉ sai nếu bộ số liệu có giá trị missing `.` (vì `.` cũng khác 0 và khác 1).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN LỖI ĐỀ GỐC CÓ 2 ĐÁP ÁN SAI: Trong đề gốc, CẢ B (`and` không tồn tại trong Stata, phải dùng `&`) VÀ C gốc (`cochuong != 0` tức `cochuong == 1`, là KHÔNG có cổ chướng, ngược hoàn toàn với yêu cầu 'có mắc xơ gan cổ chướng'!) đều SAI. Bản PDF 2 cũng bị rối giữa các phương án và chú thích sai thành 'A or D'. Để câu hỏi chuẩn hóa chỉ có duy nhất 1 đáp án sai (giữ bẫy cú pháp kinh điển `and` thay vì `&` của ĐHYHN), đã hiệu đính phương án C thành `tab xhuyet if gioi == 1 & cochuong != 1` (đúng logic). ĐÁP ÁN CHUẨN: B (đính chính hoàn toàn lỗi đề gốc có 2 phương án sai và lỗi chú thích 'A or D' của bản PDF 2).",
      "is_trap": true,
      "trap_note": "Bẫy cú pháp logic Stata: KHÔNG dùng từ khóa `and`/`or` (phải dùng `&`/`|`). Đề gốc ý C cũng từng sai logic (`cochuong != 0`)."
    },
    {
      "id": "q_12",
      "num": 12,
      "part": "Phần I",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 12 (Đề THƯD PDF • Câu 12). Cho bảng kết quả hồi quy tuyến tính đơn biến trong Stata giữa cân nặng (`cannang`, kg) và chiều cao (`chieucao`, cm):\n. regress cannang chieucao\nNumber of obs = 160 | F(1, 158) = 39.59 | Prob > F = 0.0000 | R-squared = 0.2004 | Adj R-squared = 0.1953 | Root MSE = 9.1187\n- chieucao: Coef. = 0.65301 | Std. Err. = 0.103778 | t = 6.29 | P>|t| = 0.000 | 95% CI: [0.4480389; 0.8579811]\n- _cons: Coef. = -47.72627 | Std. Err. = 16.05962 | t = -2.97 | P>|t| = 0.003 | 95% CI: [-79.44549; -16.00704]\n\nNhận định nào sau đây là ĐÚNG?",
      "options": [
        "A. Không có mối tương quan tuyến tính giữa chiều cao và cân nặng do R-squared = 0.2004 < 0.5",
        "B. Phương trình hồi quy tuyến tính là: chieucao = 0.65301 - 47.72627 * cannang",
        "C. Phương trình hồi quy tuyến tính là: cannang = 0.65301 * chieucao - 47.72627 và có ý nghĩa thống kê (p < 0.001)",
        "D. Phương trình hồi quy tuyến tính là: cannang = 0.65301 * chieucao + 0.103778"
      ],
      "correct_idx": 2,
      "ans": "C. Phương trình hồi quy tuyến tính là: cannang = 0.65301 * chieucao - 47.72627 và có ý nghĩa thống kê (p < 0.001)",
      "hint": "Gợi ý: 1. Xác định biến phụ thuộc (Y) và biến độc lập (X): Trong lệnh `regress Y X` (ở đây là `regress cannang chieucao`), biến đứng đầu (`cannang`, xuất hiện ở góc trên bên trái bảng hệ số) là biến phụ thuộc Y; biến đứng…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\n1. Xác định biến phụ thuộc (Y) và biến độc lập (X): Trong lệnh `regress Y X` (ở đây là `regress cannang chieucao`), biến đứng đầu (`cannang`, xuất hiện ở góc trên bên trái bảng hệ số) là biến phụ thuộc Y; biến đứng sau (`chieucao`) là biến độc lập X.\n2. Phương trình hồi quy tuyến tính có dạng: Y = b1 * X + b0 (hoặc Y = b0 + b1 * X), trong đó:\n- Hệ số góc b1 (hệ số hồi quy của `chieucao`) = `Coef.` = 0.65301 (p = 0.000 < 0.001, 95% CI = [0.4480; 0.8580] không chứa 0 -> có tương quan tuyến tính thuận có ý nghĩa thống kê).\n- Hằng số b0 (`_cons`) = -47.72627 (p = 0.003 < 0.05).\n-> Phương trình đúng: `cannang = 0.65301 * chieucao - 47.72627`.\n3. Hệ số xác định R-squared = 0.2004 cho biết 20.04% sự biến thiên của cân nặng được giải thích bởi chiều cao; giá trị F = 39.59 (Prob > F = 0.0000 < 0.001) khẳng định mô hình hồi quy có ý nghĩa thống kê.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì đánh giá có tương quan tuyến tính hay không dựa vào `Prob > F` (hoặc `P>|t|` của b1 < 0.05 và 95% CI của b1 không chứa 0), KHÔNG dựa vào `R-squared < 0.5`. R-squared = 0.2004 chỉ phản ánh mức độ giải thích biến thiên (r ≈ 0.448, tương quan thuận mức độ vừa). A chỉ đúng nếu `P>|t| >= 0.05` (95% CI của b1 chứa 0).\n- B sai vì đảo ngược biến phụ thuộc Y (`cannang`) và biến độc lập X (`chieucao`), đồng thời ghép nhầm hằng số `_cons` làm hệ số góc. B chỉ đúng nếu chạy lệnh `regress chieucao cannang` và có hệ số tương ứng như vậy.\n- D sai vì lấy nhầm `Std. Err.` của `chieucao` (0.103778) làm hằng số `_cons` thay vì -47.72627. D chỉ đúng nếu `_cons` trong bảng có `Coef. = 0.103778`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHỤC DỰNG CÂU HỎI: Mục 12 trong file gốc chỉ là dòng ghi chú ôn tập ('2 bài tuyến tính hồi quy... 1 bài về đường thẳng và hệ số tuyến tính, 1 bài về nhận định đúng sai, câu lệnh dùng: regress'). Đã phục dựng thành câu hỏi trắc nghiệm hoàn chỉnh chuẩn ĐHYHN sử dụng đúng bảng `regress cannang chieucao` đặc trưng trong ngân hàng đề ĐHYHN (cùng bộ dữ liệu `daithaoduong.dta`, n = 160). ĐÁP ÁN CHUẨN: C (câu hỏi phục dựng mới hoàn toàn).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_13",
      "num": 13,
      "part": "Phần II",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 13 (Rv-THUD Docx • Câu 1). Ký hiệu nào sau đây KHÔNG phải là toán tử logic (logical operator) trong Stata?",
      "options": [
        "A. ==",
        "B. &",
        "C. ~",
        "D. |"
      ],
      "correct_idx": 0,
      "ans": "A. ==",
      "hint": "Gợi ý: Trong Stata, các toán tử được chia rõ thành 3 nhóm chính: - Toán tử số học (Arithmetic): `+`, `-`, `*`, `/`, `^`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, các toán tử được chia rõ thành 3 nhóm chính:\n- Toán tử số học (Arithmetic): `+`, `-`, `*`, `/`, `^`.\n- Toán tử quan hệ/so sánh (Relational): `==`, `~=`, `!=`, `>`, `<`, `>=`, `<=`.\n- Toán tử logic (Logical): `&` (AND - và), `|` (OR - hoặc), `~` hoặc `!` (NOT - phủ định).\nDo đó `==` là toán tử quan hệ (so sánh bằng), KHÔNG phải toán tử logic.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`&`) là toán tử logic VÀ (AND), kết hợp đồng thời các điều kiện. B sẽ là đáp án đúng nếu đề hỏi 'Ký hiệu nào là toán tử logic VÀ trong Stata?'.\n- C (`~`) là toán tử logic PHỦ ĐỊNH (NOT). C đúng nếu đề hỏi 'Toán tử phủ định trong Stata là gì?'.\n- D (`|`) là toán tử logic HOẶC (OR). D đúng nếu đề hỏi 'Toán tử logic HOẶC trong Stata là gì?'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN LỖI ĐỀ GỐC: Đề gốc bị khuyết phương án D và tô vàng CẢ A (`==`) lẫn B (`~=`) vì cả hai đều là toán tử quan hệ/so sánh (relational operators), không phải toán tử logic! Trong Stata chỉ có 3 toán tử logic là `&` (VÀ), `|` (HOẶC), và `~` hoặc `!` (PHỦ ĐỊNH). Đã hiệu đính phương án B thành `&` và bổ sung phương án D thành `|` để chỉ còn duy nhất 1 đáp án đúng là A (`==`). ĐÁP ÁN THAY ĐỔI: Thu gọn từ 2 đáp án đúng (A và B trong file gốc) về duy nhất A sau khi hiệu đính.",
      "is_trap": true,
      "trap_note": "Bẫy phân biệt toán tử logic (`&`, `|`, `~`/`!`) và toán tử quan hệ/so sánh (`==`, `~=`, `!=`)."
    },
    {
      "id": "q_14",
      "num": 14,
      "part": "Phần II",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 14 (Rv-THUD Docx • Câu 2). Trong Stata, để hiển thị các giá trị chi tiết của từng bản ghi (quan sát) theo biến, ta sử dụng lệnh nào sau đây?",
      "options": [
        "A. list",
        "B. describe (des)",
        "C. set",
        "D. use"
      ],
      "correct_idx": 0,
      "ans": "A. list",
      "hint": "Gợi ý: Lệnh `list` (viết tắt `l`) dùng để liệt kê, hiển thị trực tiếp giá trị chi tiết của các biến trên từng quan sát (bản ghi) ra cửa sổ Results, ví dụ: `list hoten tuoi if tuoi > 60 in 1/20`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `list` (viết tắt `l`) dùng để liệt kê, hiển thị trực tiếp giá trị chi tiết của các biến trên từng quan sát (bản ghi) ra cửa sổ Results, ví dụ: `list hoten tuoi if tuoi > 60 in 1/20`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`describe`, viết tắt `des`) sai vì lệnh này chỉ mô tả cấu trúc bộ dữ liệu (số quan sát, số biến, tên biến, kiểu dữ liệu, nhãn biến), không hiển thị giá trị chi tiết của từng bản ghi. B đúng khi đề hỏi lệnh xem cấu trúc/thông tin chung của bộ số liệu.\n- C (`set`) sai vì lệnh này dùng để thiết lập cấu hình hệ thống của Stata (ví dụ `set more off`, `set memory`). C đúng khi đề hỏi lệnh thiết lập tham số hệ thống.\n- D (`use`) sai vì lệnh này dùng để mở/nạp một tệp dữ liệu `.dta` vào bộ nhớ Stata. D đúng khi đề hỏi lệnh mở tệp dữ liệu Stata.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa viết thường theo quy chuẩn lệnh Stata (Stata phân biệt chữ hoa/chữ thường, tất cả lệnh chuẩn đều viết thường!). ĐÁP ÁN GIỮ NGUYÊN: A (khớp highlight vàng của file gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_15",
      "num": 15,
      "part": "Phần II",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 15 (Rv-THUD Docx • Câu 3). Cho bảng tần số `tab tuoi` (n = 160, min = 34 tuổi, max = 101 tuổi) có cột tần suất tích lũy (`Cum.`), trong đó:\n- Tại `tuoi = 70`: `Cum. = 48.75%`\n- Tại `tuoi = 71`: `Freq. = 2`, `Percent = 1.25%`, `Cum. = 50.00%`\n- Tại `tuoi = 90`: `Cum. = 96.88%` (tổng số người trên 90 tuổi là 5 người)\n\nNhận định nào sau đây là ĐÚNG?",
      "options": [
        "A. Có 50% số người trên 71 tuổi",
        "B. Có 50% số người dưới 71 tuổi",
        "C. Hai giá trị nhỏ nhất và lớn nhất lần lượt là 45 và 100 tuổi",
        "D. Số người trên 90 tuổi chiếm 2.94%"
      ],
      "correct_idx": 0,
      "ans": "A. Có 50% số người trên 71 tuổi",
      "hint": "Gợi ý: Trong bảng tần số `tab` của Stata, cột `Cum.` (Cumulative percentage — tần suất tích lũy) tại một giá trị X cho biết tỉ lệ phần trăm số quan sát có giá trị NHỎ HƠN HOẶC BẰNG X (<= X).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng tần số `tab` của Stata, cột `Cum.` (Cumulative percentage — tần suất tích lũy) tại một giá trị X cho biết tỉ lệ phần trăm số quan sát có giá trị NHỎ HƠN HOẶC BẰNG X (<= X).\n- Tại `tuoi = 71`, `Cum. = 50.00%` nghĩa là có đúng 50.00% số người có tuổi <= 71 (từ 71 tuổi trở xuống).\n- Suy ra phần bù còn lại là nhóm có tuổi LỚN HƠN HẲN 71 (> 71 tuổi, tức 'trên 71 tuổi') chiếm: 100% - 50.00% = 50.00%.\nDo đó A là nhận định chính xác tuyệt đối về mặt toán học.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B sai vì 'dưới 71 tuổi' nghĩa là nhỏ hơn hẳn 71 (< 71), tương ứng với `Cum.` của dòng liền trước (`tuoi = 70`, tức 48.75%), KHÔNG phải 50% (50% bao gồm cả những người bằng 71 tuổi). B chỉ đúng nếu diễn đạt là 'từ 71 tuổi trở xuống' hoặc nếu tại dòng 70 đã có `Cum. = 50%`.\n- C sai vì theo bảng dữ kiện, giá trị nhỏ nhất là 34 và lớn nhất là 101 (cột giá trị đầu tiên và cuối cùng của bảng `tab`). C chỉ đúng nếu dòng đầu của bảng là 45 và dòng cuối là 100.\n- D sai vì tỉ lệ trên 90 tuổi = 100% - `Cum.(90)` = 100% - 96.88% = 3.12% (5/160), không phải 2.94%. D chỉ đúng nếu tại `tuoi = 90` có `Cum. = 97.06%`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHỤC DỰNG DỮ KIỆN BẢNG: File gốc không đính kèm ảnh bảng `tab tuoi` và không có đáp án chốt sẵn, chỉ ghi gợi ý '(71 có 50%)'. Đã phục dựng gọn các mốc `Cum.` và `min/max` (tham chiếu bộ dữ liệu `daithaoduong.dta` n = 160 quen thuộc của ĐHYHN) để câu hỏi tự đứng vững 100% trên phần mềm luyện câu hỏi và có duy nhất 1 đáp án đúng. ĐÁP ÁN CHỐT MỚI: A (dựa trên định nghĩa toán học chính xác của tần suất tích lũy `Cum.`).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_16",
      "num": 16,
      "part": "Phần II",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 16 (Rv-THUD Docx • Câu 4). Cho bảng kết quả Stata thống kê mô tả các biến định lượng (`tuoi`, `chieucao`, `cannang`), trong đó TÊN CÁC BIẾN nằm ở HÀNG, còn TÊN CÁC CHỈ SỐ THỐNG KÊ (`mean`, `sd`, `N`) nằm ở CỘT:\nvariable | mean sd N\ntuoi | 67.7125 12.54696 160\nchieucao | 154.5938 6.96829 160\ncannang | 53.225 10.16527 160\n\nCâu lệnh nào sau đây tạo ra được bảng kết quả trên?",
      "options": [
        "A. tab tuoi chieucao cannang",
        "B. tabstat tuoi chieucao cannang, stats(mean sd n) col(stat)",
        "C. tabstat tuoi chieucao cannang, stats(mean sd n)",
        "D. summarize tuoi chieucao cannang, detail"
      ],
      "correct_idx": 1,
      "ans": "B. tabstat tuoi chieucao cannang, stats(mean sd n) col(stat)",
      "hint": "Gợi ý: Trong Stata, lệnh `tabstat varlist, stats(...)` có 2 chế độ trình bày cột: - Mặc định (`col(var)` tức `columns(variables)`): CÁC BIẾN nằm ở CỘT, còn các chỉ số thống kê (`mean`, `sd`, `N`) nằm ở HÀNG.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, lệnh `tabstat varlist, stats(...)` có 2 chế độ trình bày cột:\n- Mặc định (`col(var)` tức `columns(variables)`): CÁC BIẾN nằm ở CỘT, còn các chỉ số thống kê (`mean`, `sd`, `N`) nằm ở HÀNG.\n- Khi thêm tùy chọn `col(stat)` (viết đầy đủ `columns(statistics)`, có thể viết tắt `col(s)` hoặc `col(sta)`): CÁC CHỈ SỐ THỐNG KÊ nằm ở CỘT, còn CÁC BIẾN nằm ở HÀNG — khớp hoàn toàn với bảng kết quả đề bài.\nLưu ý cú pháp: giữa các tên biến và giữa các tên thống kê trong `stats(...)` chỉ ngăn cách bằng dấu cách (không dùng dấu phẩy).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`tab tuoi chieucao cannang`) sai vì `tab` dùng để lập bảng tần số cho tối đa 2 biến phân loại, không chạy được cho 3 biến cùng lúc và không tính mean/sd. A chỉ đúng cho bảng tần số 1 hoặc 2 biến định tính.\n- C (`tabstat tuoi chieucao cannang, stats(mean sd n)`) sai vì thiếu `col(stat)` nên Stata xuất bảng mặc định có các biến nằm ở CỘT và `mean`, `sd`, `N` nằm ở HÀNG. C đúng khi bảng có các biến nằm ở hàng tiêu đề cột.\n- D (`summarize ..., detail`) sai vì lệnh này xuất riêng từng bảng phân vị chi tiết (1%, 5%, ..., 99%, Mean, SD, Variance, Skewness, Kurtosis) cho từng biến chứ không gộp thành 1 bảng tóm tắt gọn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHỤC DỰNG BẢNG & CHUẨN HÓA CÚ PHÁP: File gốc bị thiếu ảnh bảng, thiếu phương án D, không có đáp án chốt sẵn, và viết sai cú pháp Stata (`tabstat (biến), stats(sd, mean, N, ...) col(sta)` — thừa dấu ngoặc quanh tên biến và thừa dấu phẩy giữa các từ khóa trong `stats()`). Đã phục dựng bảng minh họa có biến ở hàng và thống kê ở cột, chuẩn hóa cú pháp Stata chuẩn cho cả 4 phương án và bổ sung phương án D. ĐÁP ÁN CHỐT MỚI: B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_17",
      "num": 17,
      "part": "Phần II",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 17 (Rv-THUD Docx • Câu 5). Cho bảng kết quả thống kê hình dạng phân bố của 4 biến cholesterol (`Chld0`, `Chld30`, `Chld40`, `Chld60`):\nVariable | Obs | Skewness | Kurtosis | adj chi2\nChld0 | 96 | 0.4723 | 3.5674 | 14.93\nChld30 | 96 | 1.1192 | 3.1273 | 5.88\nChld40 | 96 | 0.5871 | 2.9753 | 5.57\nChld60 | 64 | 0.2837 | 5.8604 | 2.49\n\nKết luận nào sau đây là ĐÚNG?",
      "options": [
        "A. Chld0 có đồ thị bẹt và lệch trái",
        "B. Chld30 có đồ thị nhọn và lệch trái",
        "C. Chld40 có đồ thị nhọn và lệch phải",
        "D. Chld60 có đồ thị nhọn và lệch phải"
      ],
      "correct_idx": 3,
      "ans": "D. Chld60 có đồ thị nhọn và lệch phải",
      "hint": "Gợi ý: Theo quy chuẩn đọc hình dạng phân bố trong Stata: - Skewness > 0: đồ thị lệch phải; Skewness < 0: đồ thị lệch trái.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo quy chuẩn đọc hình dạng phân bố trong Stata:\n- Skewness > 0: đồ thị lệch phải; Skewness < 0: đồ thị lệch trái.\n- Kurtosis > 3: đồ thị nhọn; Kurtosis < 3: đồ thị bẹt.\nBiến `Chld60` có Skewness = +0.2837 > 0 (lệch phải) và Kurtosis = 5.8604 > 3 (nhọn), do đó D là kết luận duy nhất đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì `Chld0` có Skewness = 0.4723 > 0 (lệch phải) và Kurtosis = 3.5674 > 3 (nhọn). A chỉ đúng khi Skewness < 0 và Kurtosis < 3.\n- B sai vì `Chld30` có Skewness = 1.1192 > 0 (lệch phải, không phải lệch trái). B chỉ đúng khi Skewness < 0 và Kurtosis > 3.\n- C sai vì `Chld40` có Kurtosis = 2.9753 < 3 (đồ thị bẹt, không phải nhọn). C chỉ đúng khi Kurtosis > 3.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa tên cột đề gốc từ `Pr(sk)`/`Pr(kur)` thành `Skewness`/`Kurtosis` (vì có giá trị 1.1192 > 1 và các giá trị độ nhọn xoay quanh 3, không thể là p-value) và sửa lỗi diễn đạt 'Tỉ lệ Chld...'. Các ghi chú đỏ giải thích từng hàng trong file gốc là chính xác. ĐÁP ÁN GIỮ NGUYÊN: D (khớp in đỏ của file gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_18",
      "num": 18,
      "part": "Phần II",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 18 (Rv-THUD Docx • Câu 6). Tính tỉ lệ bệnh nhân có cổ chướng (`cochuong`) ở đối tượng nam trên 60 tuổi hoặc nữ trên 55 tuổi (biết biến `gioi` có kiểu dữ liệu `STRING1`, mã hóa nam: `\"1\"`, nữ: `\"0\"`; biến `tuoi` kiểu số). Câu lệnh nào sau đây ĐÚNG?",
      "options": [
        "A. tab cochuong if (gioi == 1 & tuoi > 60) | (gioi == 0 & tuoi > 55)",
        "B. tab cochuong if (gioi == 1 & tuoi > 60) & (gioi == 0 & tuoi > 55)",
        "C. tab cochuong if (gioi == \"1\" & tuoi > 60) | (gioi == \"0\" & tuoi > 55)",
        "D. tab cochuong if (gioi == \"1\" & tuoi > 60) & (gioi == \"0\" & tuoi > 55)"
      ],
      "correct_idx": 2,
      "ans": "C. tab cochuong if (gioi == \"1\" & tuoi > 60) | (gioi == \"0\" & tuoi > 55)",
      "hint": "Gợi ý: 1. Kiểu dữ liệu chuỗi (`STRING1` / `str1`): Trong Stata, mọi phép so sánh với biến kiểu chuỗi BẮT BUỘC đặt giá trị trong dấu ngoặc kép thẳng `\" \"` (`gioi == \"1\"`, `gioi == \"0\"`). Nếu viết `gioi == 1` không có ngoặc…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\n1. Kiểu dữ liệu chuỗi (`STRING1` / `str1`): Trong Stata, mọi phép so sánh với biến kiểu chuỗi BẮT BUỘC đặt giá trị trong dấu ngoặc kép thẳng `\" \"` (`gioi == \"1\"`, `gioi == \"0\"`). Nếu viết `gioi == 1` không có ngoặc kép, Stata lập tức báo lỗi `type mismatch r(109)`.\n2. Toán tử logic: Nhóm 'nam trên 60 tuổi' là `(gioi == \"1\" & tuoi > 60)`, nhóm 'nữ trên 55 tuổi' là `(gioi == \"0\" & tuoi > 55)`. Vì một bệnh nhân không thể vừa là nam vừa là nữ, hai nhóm này phải kết hợp bằng toán tử HOẶC (`|`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì không đặt giá trị của biến chuỗi `gioi` trong dấu ngoặc kép -> gây lỗi `type mismatch`. A chỉ đúng nếu biến `gioi` có kiểu dữ liệu số (numeric: `byte`, `int`, `float`).\n- B sai cả 2 lỗi: thiếu dấu ngoặc kép cho biến chuỗi VÀ dùng sai toán tử `&` (VÀ) giữa nhóm nam và nhóm nữ (không có ai vừa là nam vừa là nữ nên kết quả luôn bằng 0 quan sát).\n- D sai vì dùng toán tử `&` thay vì `|` giữa hai nhóm loại trừ nhau (nam và nữ). D không bao giờ đúng vì tập giao của nam và nữ là tập rỗng.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH ĐÁP ÁN SAI CỦA FILE GỐC: File `Rv-THUD.docx` in đỏ đáp án A là SAI NGHIÊM TRỌNG! Đề bài đã chỉ rõ biến `gioi` có kiểu dữ liệu `STRING1` (biến chuỗi ký tự `str1`), nên trong Stata BẮT BUỘC phải đặt giá trị so sánh trong dấu ngoặc kép `\"1\"` và `\"0\"`. Đã chuẩn hóa dấu ngoặc kép thẳng `\" \"`, bỏ dấu chấm cuối lệnh và phục dựng phương án nhiễu D (dùng đúng ngoặc kép nhưng sai toán tử logic `&` thay vì `|`). ĐÁP ÁN THAY ĐỔI: Đính chính từ A (sai ở file gốc) sang đáp án chuẩn C!",
      "is_trap": true,
      "trap_note": "Đính chính đáp án đỏ sai trong file gốc Rv-THUD.docx: biến `gioi` kiểu chuỗi `STRING1` bắt buộc phải đặt `\"1\"`, `\"0\"` trong dấu ngoặc kép (tránh `type mismatch r(109)`)."
    },
    {
      "id": "q_19",
      "num": 19,
      "part": "Phần II",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 19 (Rv-THUD Docx • Câu 7). Để đếm số bệnh nhân có dạng u sùi (`dangu`, kiểu số: 1 = sùi), vị trí u trực tràng (`vitriu`, kiểu số: 5 = trực tràng) và đã di căn (`dican`, kiểu số: 1 = có di căn, 0 = chưa di căn), ta sử dụng câu lệnh nào sau đây?",
      "options": [
        "A. count dangu == 1 & vitriu = 5 & dican == 1",
        "B. count if dangu = \"1\" & vitriu = \"5\" & dican = \"1\"",
        "C. count if dangu == 1 & vitriu == 5 & dican == 1",
        "D. count if dangu == 1 and vitriu == 5 and dican == 1"
      ],
      "correct_idx": 2,
      "ans": "C. count if dangu == 1 & vitriu == 5 & dican == 1",
      "hint": "Gợi ý: Lệnh `count if <điều kiện>` dùng để đếm số quan sát thỏa mãn điều kiện trong Stata: - Phải có từ khóa `if` trước biểu thức điều kiện.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `count if <điều kiện>` dùng để đếm số quan sát thỏa mãn điều kiện trong Stata:\n- Phải có từ khóa `if` trước biểu thức điều kiện.\n- Phép so sánh bằng phải dùng 2 dấu bằng `==`.\n- Các biến mã hóa dạng số (1, 5, 1) KHÔNG đặt trong dấu ngoặc kép.\n- Kết hợp đồng thời 3 điều kiện bằng toán tử logic `&`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì thiếu từ khóa `if` và viết nhầm `vitriu = 5` (1 dấu bằng là phép gán, không phải phép so sánh). A không bao giờ chạy được trong Stata.\n- B sai vì dùng phép gán `=` thay cho `==` và dùng ngoặc kép `\" \"` cho biến số. B chỉ đúng phần ngoặc kép nếu cả 3 biến đều là kiểu chuỗi (nhưng vẫn phải sửa `=` thành `==`).\n- D sai vì Stata không hỗ trợ từ khóa `and`, bắt buộc phải dùng `&`. D không bao giờ đúng trong Stata.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nBổ sung phương án nhiễu D (bẫy dùng chữ `and` thay cho `&` chuẩn ĐHYHN) vì đề gốc chỉ có 3 phương án A, B, C. ĐÁP ÁN GIỮ NGUYÊN: C (khớp in đỏ của file gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_20",
      "num": 20,
      "part": "Phần II",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 20 (Rv-THUD Docx • Câu 8). Để so sánh trung bình của một biến định lượng (`var`) giữa 2 nhóm độc lập (`group`) trên một tập con có điều kiện lọc (`if ...`), biết 2 nhóm đều có phân bố chuẩn nhưng phương sai khác biệt có ý nghĩa thống kê, ta sử dụng câu lệnh nào sau đây?",
      "options": [
        "A. ttest var if ..., by(group)",
        "B. ttest var if ..., by(group) unequal",
        "C. ttest var1 == var2 if ..., unequal",
        "D. ranksum var if ..., by(group)"
      ],
      "correct_idx": 1,
      "ans": "B. ttest var if ..., by(group) unequal",
      "hint": "Gợi ý: Khi so sánh trung bình của 1 biến định lượng có phân bố chuẩn giữa 2 nhóm độc lập (Two-sample t test): - Nếu kiểm định phương sai (`sdtest`) cho thấy 2 phương sai NHƯ NHAU (`p >= 0.05`): dùng `ttest var if ..., by(g…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nKhi so sánh trung bình của 1 biến định lượng có phân bố chuẩn giữa 2 nhóm độc lập (Two-sample t test):\n- Nếu kiểm định phương sai (`sdtest`) cho thấy 2 phương sai NHƯ NHAU (`p >= 0.05`): dùng `ttest var if ..., by(group)` (Student's t-test mặc định).\n- Nếu 2 phương sai KHÁC BIỆT có ý nghĩa thống kê (`p < 0.05`): bắt buộc thêm tùy chọn `unequal` (`ttest var if ..., by(group) unequal`) để Stata thực hiện kiểm định t Welch với bậc tự do hiệu chỉnh Satterthwaite.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì không có tùy chọn `unequal`, Stata mặc định giả định 2 phương sai bằng nhau (`equal variances`). A đúng khi phương sai của 2 nhóm không có sự khác biệt (p của `sdtest` >= 0.05).\n- C sai vì `ttest var1 == var2` là kiểm định t ghép cặp (paired t-test) cho 2 biến trên cùng một đối tượng (trước - sau) và không có tùy chọn `unequal`. C (bỏ `unequal`) đúng khi so sánh 2 thời điểm trước-sau trên cùng 1 nhóm bệnh nhân.\n- D (`ranksum`) sai vì đây là kiểm định phi tham số Mann-Whitney U (Wilcoxon rank-sum test) dùng khi biến KHÔNG tuân theo phân bố chuẩn. D đúng nếu đề bài cho biết biến phân bố không chuẩn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa cú pháp mẫu lệnh rõ ràng và phục dựng thêm 2 phương án nhiễu C (bẫy ttest cặp) và D (bẫy kiểm định phi tham số Mann-Whitney) vì file gốc chỉ có 2 phương án A, B. ĐÁP ÁN GIỮ NGUYÊN: B (khớp in đỏ của file gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_21",
      "num": 21,
      "part": "Phần II",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 21 (Rv-THUD Docx • Câu 9). Cho bảng kết quả Stata:\n. tab cochuong phu if gioi == 1, row col cel chi2 exact\nKey: Frequency | row percentage | column percentage | cell percentage\n- cochuong = khong: phu = khong: 45 (97.83% | 72.58% | 67.16%); phu = co: 1 (2.17% | 20.00% | 1.49%); Total = 46\n- cochuong = co: phu = khong: 17 (80.95% | 27.42% | 25.37%); phu = co: 4 (19.05% | 80.00% | 5.97%); Total = 21\n- Total: phu = khong: 62 (92.54%); phu = co: 5 (7.46%); Tổng = 67 (100%)\n- Pearson chi2(1) = 5.9444, Pr = 0.015 | Fisher's exact = 0.031 | 1-sided Fisher's exact = 0.031\n\nChọn phương án ĐÚNG cho cả 3 nội dung: (1) Kết luận kiểm định; (2) Ý nghĩa tỉ lệ 27.42%; (3) Câu lệnh tạo ra bảng trên:",
      "options": [
        "A. (1) Tỉ lệ phù có liên quan với cổ chướng (95%, p = 0.031); (2) Tỉ lệ cổ chướng của BN không bị phù; (3) tab cochuong phu if gioi == 1, row col cel chi2 exact",
        "B. (1) Tỉ lệ phù không có liên quan với cổ chướng (95%, p = 0.015); (2) Tỉ lệ phù của BN mắc xơ gan cổ chướng; (3) tab cochuong phu, row col cel chi2 if gioi == \"1\"",
        "C. (1) Tỉ lệ phù có liên quan với cổ chướng (99%, p = 0.031); (2) Tỉ lệ cổ chướng của BN bị phù; (3) tab cochuong phu if gioi == 1, row col cel chi2",
        "D. (1) Tỉ lệ phù có liên quan với cổ chướng (95%, p = 0.031); (2) Tỉ lệ không cổ chướng của BN không phù; (3) tab cochuong phu if gioi == 1, row col chi2 exact"
      ],
      "correct_idx": 0,
      "ans": "A. (1) Tỉ lệ phù có liên quan với cổ chướng (95%, p = 0.031); (2) Tỉ lệ cổ chướng của BN không bị phù; (3) tab cochuong phu if gioi == 1, row col cel chi2 exact",
      "hint": "Gợi ý: 1. Kết luận kiểm định: Tự tính tần số lý thuyết ô nhỏ nhất E = (21 × 5) / 67 = 1.567 < 5 (và ô (khong, co) có E = 46 × 5 / 67 = 3.433 < 5 -> 50% số ô < 5), nên bắt buộc bỏ Pearson chi2 (p = 0.015) và đọc Fisher's ex…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\n1. Kết luận kiểm định: Tự tính tần số lý thuyết ô nhỏ nhất E = (21 × 5) / 67 = 1.567 < 5 (và ô (khong, co) có E = 46 × 5 / 67 = 3.433 < 5 -> 50% số ô < 5), nên bắt buộc bỏ Pearson chi2 (p = 0.015) và đọc Fisher's exact (p = 0.031). Vì 0.031 < 0.05 -> có liên quan với độ tin cậy 95%.\n2. Ý nghĩa 27.42%: Đây là dòng thứ 3 (column percentage) tại ô (cochuong = co, phu = khong), bằng 17/62 = 27.42%, nghĩa là tỉ lệ bệnh nhân có cổ chướng trong nhóm bệnh nhân không bị phù.\n3. Câu lệnh: `tab cochuong phu if gioi == 1, row col cel chi2 exact` đặt `if` trước dấu phẩy, biến `gioi` kiểu số không có ngoặc kép, và khai báo đủ 5 tùy chọn `row`, `col`, `cel`, `chi2`, `exact`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B sai cả 3 ý: (1) dùng sai Pearson chi2 và kết luận ngược với p = 0.015 < 0.05; (2) tỉ lệ phù của BN cổ chướng phải là 19.05% (4/21); (3) đặt `if` sau dấu phẩy, thêm ngoặc kép cho biến số và thiếu `exact`.\n- C sai cả 3 ý: (1) ở độ tin cậy 99% (alpha = 0.01), p = 0.031 > 0.01 nên không kết luận có liên quan; (2) tỉ lệ cổ chướng của BN bị phù phải là 80.00% (4/5); (3) thiếu tùy chọn `exact`.\n- D đúng ý (1) nhưng sai ý (2) (tỉ lệ không cổ chướng của BN không phù là 45/62 = 72.58%) và sai ý (3) (thiếu tùy chọn `cel` nên bảng sẽ không có dòng cell percentage).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nCHUẨN HÓA CÂU CHÙM 3 Ý & SỬA LỖI ĐỀ GỐC: Câu 9 trong file gốc gồm 3 ý nhỏ (9.1, 9.2, 9.3), trong đó: (1) Ý 9.1 gốc có lỗi trùng 2 đáp án đúng về mặt thống kê (cả 95% có liên quan và 99% không liên quan với p = 0.031); file gốc còn ghi chú 'hơi ?? vì câu này kh cho tần số lý thuyết' (thực ra có thể tự tính nhẩm E_min = 21*5/67 = 1.567 < 5!). (2) Ý 9.2 gốc không có đáp án đúng trong 4 dòng (file gốc phải viết thêm dòng chữ đỏ 'tỉ lệ bệnh nhân cổ chướng của nhóm không phù'). Đã gộp trọn vẹn cả 3 ý thành 1 câu trắc nghiệm 4 phương án chuẩn để nhập Anki/Quiz và chốt đáp án chuẩn A (khớp toàn bộ đáp án đúng của file gốc: 9.1 ý 2, 9.2 dòng đỏ, 9.3 ý 1).",
      "is_trap": true,
      "trap_note": "Bẫy bảng chéo tổng hợp: tự tính nhẩm tần số lý thuyết ô nhỏ nhất E = 21×5/67 = 1,567 < 5 để chọn Fisher's exact (`p = 0,031`), đồng thời phân biệt tỉ lệ cột (`27,42%`) và vị trí mệnh đề `if` trước dấu phẩy."
    },
    {
      "id": "q_22",
      "num": 22,
      "part": "Phần II",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 22 (Rv-THUD Docx • Câu 10). Viết câu lệnh Stata để so sánh cặp chiều cao (`chieucao`) và cân nặng (`cannang`) của bệnh nhân nam (`gioi`, 0 = nam, 1 = nữ), có tiền sử gia đình mắc bệnh tim mạch hoặc đái tháo đường (`tsugd`, 0 = bình thường, 1 = tim mạch, 2 = đái tháo đường), mắc bệnh gan không có cổ chướng (`cochuong`, 0 = có cổ chướng, 1 = không có cổ chướng):",
      "options": [
        "A. ttest chieucao == cannang if gioi == 0 & tsugd != 0 & cochuong == 1",
        "B. ttest chieucao == cannang if gioi == 0 & (tsugd == 1 & tsugd == 2) & cochuong ~= 0",
        "C. ttest chieucao == cannang if gioi ~= 0 & (tsugd == 1 | tsugd == 2) & cochuong == 1",
        "D. ttest chieucao == cannang if gioi == 0 & (tsugd == 1 | tsugd == 2) & cochuong != 1"
      ],
      "correct_idx": 0,
      "ans": "A. ttest chieucao == cannang if gioi == 0 & tsugd != 0 & cochuong == 1",
      "hint": "Gợi ý: Biểu thức điều kiện lọc trong A khớp hoàn toàn yêu cầu đề bài: - `gioi == 0`: bệnh nhân nam.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nBiểu thức điều kiện lọc trong A khớp hoàn toàn yêu cầu đề bài:\n- `gioi == 0`: bệnh nhân nam.\n- `tsugd != 0`: có tiền sử gia đình mắc tim mạch (1) hoặc đái tháo đường (2) (với giả định biến không có missing).\n- `cochuong == 1`: không có cổ chướng.\nKết hợp 3 điều kiện đồng thời bằng toán tử `&` cùng cú pháp kiểm định t cặp `ttest chieucao == cannang`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B sai ở `(tsugd == 1 & tsugd == 2)`: một bệnh nhân không thể có cùng biến `tsugd` nhận đồng thời 2 giá trị 1 và 2. B đúng nếu thay `&` trong ngoặc thành `|`.\n- C sai ở `gioi ~= 0`: lọc ra nhóm nữ (`gioi == 1`) thay vì nam. C đúng nếu đề bài yêu cầu lọc bệnh nhân nữ.\n- D sai ở `cochuong != 1`: lọc ra nhóm có cổ chướng (`cochuong == 0`) thay vì không có cổ chướng. D đúng nếu đề bài yêu cầu lọc bệnh nhân có cổ chướng.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nHIỆU ĐÍNH CÚ PHÁP STATA: Bổ sung dấu `==` giữa 2 biến (`ttest chieucao == cannang`) vì đề gốc viết thiếu `==` (sẽ báo lỗi cú pháp `r(198)` khi chạy trên Stata thật). ĐÁP ÁN GIỮ NGUYÊN: A (khớp highlight vàng của file gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_23",
      "num": 23,
      "part": "Phần II",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 23 (Rv-THUD Docx • Câu 11). Muốn kiểm định tỉ lệ bệnh nhân bị di căn có bằng 35% hay không trong Stata, biết biến `dican` (kiểu số) hiện được mã hóa: 2 = có di căn, 1 = không di căn. Cặp câu lệnh nào sau đây là ĐÚNG?",
      "options": [
        "A. recode dican (2=0) rồi prtest dican == 0.35",
        "B. recode dican (2=0) rồi prtest dican == 0.65",
        "C. replace dican = \"0\" if dican == 2 rồi prtest dican == 0.65",
        "D. recode dican (1=0) (2=1) rồi prtest dican == 0.65"
      ],
      "correct_idx": 1,
      "ans": "B. recode dican (2=0) rồi prtest dican == 0.65",
      "hint": "Gợi ý: Nguyên lý cốt lõi của lệnh `prtest` (kiểm định tỉ lệ) trong Stata: 1.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nNguyên lý cốt lõi của lệnh `prtest` (kiểm định tỉ lệ) trong Stata:\n1. Lệnh `prtest` chỉ chạy trên biến nhị phân nhận 2 giá trị `0` và `1`, và MẶC ĐỊNH luôn tính tỉ lệ của giá trị `1`.\n2. Ban đầu: `2` = di căn, `1` = không di căn.\n3. Sau khi chạy `recode dican (2=0)`, bảng mã hóa mới là: `0` = di căn, `1` = không di căn.\n4. Vì `prtest` kiểm định tỉ lệ của giá trị `1` (tức tỉ lệ KHÔNG di căn), nên kiểm định 'tỉ lệ di căn = 35% (0.35)' tương đương với kiểm định 'tỉ lệ không di căn = 1 - 0.35 = 0.65 (65%)'.\n-> Lệnh đúng phải là `prtest dican == 0.65`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì sau khi `recode dican (2=0)`, giá trị `1` là KHÔNG di căn; nếu chạy `prtest dican == 0.35` sẽ kiểm định tỉ lệ KHÔNG di căn so với 35% (tức tỉ lệ di căn so với 65%), bị ngược đề bài. A chỉ đúng nếu recode `1=0` và `2=1` (để 1 = di căn).\n- C sai nghiêm trọng cú pháp vì biến `dican` là kiểu số nên không thể gán chuỗi `\"0\"` (`type mismatch r(109)`). C không bao giờ đúng cho biến số.\n- D sai vì sau khi `recode dican (1=0) (2=1)`, giá trị `1` là CÓ di căn nên phải so với `0.35`, không phải `0.65`. D sẽ đúng nếu đổi `0.65` thành `0.35`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa đầy đủ cú pháp lệnh `recode` và `prtest` từ dạng viết tắt trong đề gốc (`Recode 2=0. Prtest = 0.65`), bỏ chi tiết thừa 'Nam =1, nữ =2' không liên quan đến phép kiểm định, và phục dựng phương án nhiễu D (bẫy đổi 2 thành 1 nhưng vẫn so với 0.65). ĐÁP ÁN GIỮ NGUYÊN: B (khớp highlight vàng của file gốc).",
      "is_trap": true,
      "trap_note": "Bẫy `prtest`/`bitest` luôn kiểm định tỉ lệ của giá trị `1`: sau `recode dican (2=0)`, giá trị `1` là KHÔNG di căn → kiểm định 'có di căn = 35%' tương đương `prtest dican == 0.65`."
    },
    {
      "id": "q_24",
      "num": 24,
      "part": "Phần II",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 24 (Rv-THUD Docx • Câu 12). Tiến hành kiểm định 1 phía cân nặng (`cannang`) của các bệnh nhân mắc bệnh đái tháo đường với giá trị 55 kg cho kết quả Stata:\n. ttest cannang = 55 (One-sample t test)\nVariable: cannang | Obs = 160 | Mean = 53.225 | Std. Err. = 0.8036351 | Std. Dev. = 10.16527 | 95% CI: [51.63782; 54.81218]\nHo: mean = 55 | t = -2.2087 | degrees of freedom = 159\nHa: mean < 55 -> Pr(T < t) = 0.0143\nHa: mean != 55 -> Pr(|T| > |t|) = 0.0286\nHa: mean > 55 -> Pr(T > t) = 0.9857\n\nKết luận nào sau đây là ĐÚNG?",
      "options": [
        "A. Có sự khác biệt có ý nghĩa thống kê với độ tin cậy 95% (p = 0.0286)",
        "B. Cân nặng thật sự nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.9857)",
        "C. Cân nặng thật sự không nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.0143)",
        "D. Cân nặng thật sự nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.0143)"
      ],
      "correct_idx": 3,
      "ans": "D. Cân nặng thật sự nhỏ hơn 55 kg với độ tin cậy 95% (p = 0.0143)",
      "hint": "Gợi ý: Đề bài yêu cầu kiểm định 1 phía. Vì trung bình mẫu Mean = 53.225 < 55 (t = -2.2087 < 0), ta đọc đối thuyết 1 phía `Ha: mean < 55` có `Pr(T < t) = 0.0143 < 0.05`. Bác bỏ H0, kết luận cân nặng trung bình của bệnh nhân…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐề bài yêu cầu kiểm định 1 phía. Vì trung bình mẫu Mean = 53.225 < 55 (t = -2.2087 < 0), ta đọc đối thuyết 1 phía `Ha: mean < 55` có `Pr(T < t) = 0.0143 < 0.05`. Bác bỏ H0, kết luận cân nặng trung bình của bệnh nhân đái tháo đường thật sự nhỏ hơn 55 kg với độ tin cậy 95%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A sai vì p = 0.0286 là kết quả của kiểm định 2 phía (`Ha: mean != 55`). A chỉ đúng nếu đề bài yêu cầu kiểm định 2 phía.\n- B sai vì lấy nhầm p = 0.9857 của đối thuyết `Ha: mean > 55` và vẫn kết luận nhỏ hơn 55.\n- C sai vì p = 0.0143 < 0.05 phải bác bỏ H0 (thật sự nhỏ hơn 55), không thể kết luận 'không nhỏ hơn 55'. C chỉ đúng nếu p >= 0.05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa trình bày bảng kết quả Stata đầy đủ vào câu hỏi. ĐÁP ÁN GIỮ NGUYÊN: D (khớp highlight vàng của file gốc).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_25",
      "num": 25,
      "part": "Phần II",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 25 (Rv-THUD Docx • Câu 13). Tiến hành kiểm định 1 phía nồng độ `ceasau` giữa 2 giai đoạn bệnh (`giaidoan` 1 và 2) cho bảng kết quả Stata:\nTwo-sample t test with unequal variances\n- giai doan 1: Obs = 11 | Mean = 1.506364 | Std. Err. = 0.1683193 | Std. Dev. = 0.5582521 | 95% CI: [1.131325; 1.881403]\n- giai doan 2: Obs = 31 | Mean = 1.969355 | Std. Err. = 0.2415576 | Std. Dev. = 1.344936 | 95% CI: [1.476028; 2.462681]\n- Combined: Obs = 42 | Mean = 1.848095 | Std. Err. = 0.1852933 | Std. Dev. = 1.200838 | 95% CI: [1.473888; 2.222303]\n- diff = mean(giai doan 1) - mean(giai doan 2) = -0.4629912 | Std. Err. = 0.2944172 | 95% CI: [-1.058615; 0.1326325]\n- t = -1.5726 | Satterthwaite's degrees of freedom = 38.7787\n- Ha: diff < 0 -> Pr(T < t) = 0.0620\n- Ha: diff != 0 -> Pr(|T| > |t|) = 0.1239\n- Ha: diff > 0 -> Pr(T > t) = 0.9380\n\nCác kết luận sau đây đều đúng, TRỪ:",
      "options": [
        "A. Ở giai đoạn 1, trung bình và phương sai của ceasau lần lượt là 1.5064 và 0.5583",
        "B. Khoảng tin cậy 95% của trung bình ceasau ở giai đoạn 1 là [1.1313 – 1.8814]",
        "C. Nếu xét kiểm định 2 phía, không có sự khác biệt ceasau giữa 2 giai đoạn với độ tin cậy 95% (p = 0.1239)",
        "D. Ceasau của giai đoạn 1 thật sự không nhỏ hơn ceasau của giai đoạn 2 với độ tin cậy 95% (p = 0.0620)"
      ],
      "correct_idx": 0,
      "ans": "A. Ở giai đoạn 1, trung bình và phương sai của ceasau lần lượt là 1.5064 và 0.5583",
      "hint": "Gợi ý (Kiểm định Trung bình & Phương sai): Kiểm tra chính xác cú pháp Stata, kiểu dữ liệu biến (Numeric/String) và điều kiện chọn kiểm định trong giáo trình ĐHYHN.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nPhương án A là nhận định SAI (đáp án đúng của câu hỏi 'TRỪ') vì nhầm lẫn giữa Độ lệch chuẩn (`Std. Dev.`) và Phương sai (`Variance`):\n- Tại giai đoạn 1: Mean = 1.506364 ≈ 1.5064; Std. Dev. (độ lệch chuẩn) = 0.5582521 ≈ 0.5583; Std. Err. (sai số chuẩn) = 0.1683193 ≈ 0.1683.\n- Phương sai không hiển thị trực tiếp trong bảng `ttest` mà phải tính bằng bình phương độ lệch chuẩn: Variance = SD² = 0.5582521² ≈ 0.3116.\nDo đó cả con số 0.5583 (SD) lẫn con số 0.1683 (SE mà file gốc sửa nhầm) đều KHÔNG phải phương sai.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B là nhận định ĐÚNG (không chọn): 95% CI của giai đoạn 1 trên bảng là [1.131325; 1.881403] ≈ [1.1313 – 1.8814].\n- C (đã chuẩn hóa 'Nếu xét kiểm định 2 phía') là nhận định ĐÚNG (không chọn): `Ha: diff != 0` có p = 0.1239 > 0.05 -> chưa có sự khác biệt có ý nghĩa thống kê giữa 2 giai đoạn.\n- D là nhận định ĐÚNG (không chọn): với kiểm định 1 phía `Ha: diff < 0`, p = Pr(T < t) = 0.0620 > 0.05 -> không bác bỏ H0, tức ceasau giai đoạn 1 chưa thật sự nhỏ hơn giai đoạn 2 ở độ tin cậy 95%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH CHÚ THÍCH SAI CỦA FILE GỐC: File `Rv-THUD.docx` chọn đúng đáp án A nhưng lại gạch số `0.5583` sửa thành `0.1683` — ĐÂY LÀ SỬA SAI HOÀN TOÀN! `0.5583` là Độ lệch chuẩn (`Std. Dev.`), còn `0.1683` là Sai số chuẩn của trung bình (`Std. Err.` = SD / sqrt(n) = 0.5582521 / sqrt(11) = 0.1683193), KHÔNG PHẢI phương sai! Phương sai (Variance) đúng phải là SD² = 0.5582521² ≈ 0.3116. Đồng thời đã bổ sung cụm 'Nếu xét kiểm định 2 phía,' ở phương án C để tránh lỗi trùng 2 phương án sai như đề gốc. ĐÁP ÁN GIỮ NGUYÊN: A (nhưng đính chính triệt để lỗi gạch sửa 0.1683 của file gốc).",
      "is_trap": true,
      "trap_note": "Đính chính chú thích sai trong Rv-THUD.docx: 0,5583 là Std. Dev. và 0,1683 là Std. Err. (= SD/√11); CẢ HAI đều không phải Phương sai (Variance = SD² ≈ 0,3116)."
    },
    {
      "id": "q_26",
      "num": 26,
      "part": "Phần II",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 26 (Rv-THUD Docx • Câu 14). Biến giới tính `gioi` (kiểu số) hiện được mã hóa: 0 = nam, 1 = nữ. Muốn đổi mã hóa thành: 1 = nam, 2 = nữ trong Stata, câu lệnh nào sau đây là SAI?",
      "options": [
        "A. recode gioi (0=1) (1=2)",
        "B. replace 1 = 2 if gioi == 1",
        "C. replace gioi = 2 if gioi == 1 sau đó replace gioi = 1 if gioi == 0",
        "D. replace gioi = gioi + 1"
      ],
      "correct_idx": 1,
      "ans": "B. replace 1 = 2 if gioi == 1",
      "hint": "Gợi ý: Cú pháp chuẩn của lệnh `replace` trong Stata là: `replace <tên_biến> = <giá_trị_mới> if <điều_kiện>`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của lệnh `replace` trong Stata là: `replace <tên_biến> = <giá_trị_mới> if <điều_kiện>`.\nPhương án B viết `replace 1 = 2 if gioi == 1` là SAI NGHIÊM TRỌNG CÚ PHÁP vì đặt hằng số `1` vào vị trí tên biến (phải viết `replace gioi = 2 if gioi == 1`). Hơn nữa, chỉ riêng 1 lệnh đó cũng mới đổi nữ từ 1 thành 2 chứ chưa đổi nam từ 0 thành 1.\nLưu ý kỹ thuật đổi mã bằng `replace`: BẮT BUỘC phải đổi `1 -> 2` TRƯỚC rồi mới đổi `0 -> 1`. Nếu làm ngược (`0 -> 1` trước rồi `1 -> 2`) thì tất cả nam và nữ đều bị ghi đè thành 2!\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`recode gioi (0=1) (1=2)`) là lệnh ĐÚNG (không chọn): lệnh `recode` trong Stata thực hiện chuyển đổi đồng thời (simultaneous) tất cả các quy tắc trong cùng một lượt nên không bị ghi đè dữ liệu.\n- C (`replace gioi = 2 if gioi == 1` rồi `replace gioi = 1 if gioi == 0`) là chuỗi lệnh ĐÚNG (không chọn): đổi 1 thành 2 trước để giải phóng giá trị 1, sau đó đổi 0 thành 1 là hoàn toàn chính xác. C chỉ sai nếu đảo ngược thứ tự 2 lệnh.\n- D (`replace gioi = gioi + 1`) là lệnh ĐÚNG (không chọn): cộng thêm 1 vào toàn bộ biến số `gioi` sẽ biến 0 thành 1 và 1 thành 2 trong duy nhất 1 bước (áp dụng khi biến chỉ gồm 0 và 1).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHỤC DỰNG PHƯƠNG ÁN & ĐÍNH CHÍNH GHI CHÚ SAI CUỐI FILE: Đề gốc chỉ ghi vắn tắt 2 ý A (`Recode 0=1`) và B (`Replace 1=2 if gioi==1`) chưa đầy đủ cú pháp và thiếu phương án C, D. Đã chuẩn hóa cú pháp Stata chuẩn cho A, B và phục dựng 2 phương án đúng C, D để B là đáp án sai duy nhất. ĐẶC BIỆT ĐÍNH CHÍNH GHI CHÚ SAI CUỐI TRANG CỦA FILE GỐC: File gốc ghi 'Học kĩ khoảng tin cậy: mean +- sd' là SAI BẢN CHẤT THỐNG KÊ — Khoảng tin cậy 95% của trung bình (95% CI) là Mean ± t_(α/2, df) × SE (với SE = SD / √n), KHÔNG PHẢI Mean ± SD! ĐÁP ÁN CHUẨN: B.",
      "is_trap": true,
      "trap_note": "Đính chính ghi chú sai cuối tài liệu gốc: Khoảng tin cậy 95% của trung bình là `Mean ± t × SE` (với `SE = SD/√n`), KHÔNG phải `Mean ± SD`; đổi mã `replace` từ `0/1` sang `1/2` phải đổi `1→2` trước `0→1`."
    },
    {
      "id": "q_27",
      "num": 27,
      "part": "Phần III",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 27 (K118 Đội Máu • Câu 1). Cho bảng kết quả Stata thống kê biến tuổi theo giới tính:\ngioi tinh | Summary of tuoi: Mean | Std. Dev. | Freq.\n- nu: Mean = 66.730159 | Std. Dev. = 12.564975 | Freq. = 126\n- nam: Mean = 71.352941 | Std. Dev. = 11.964296 | Freq. = 34\n- Total: Mean = 67.7125 | Std. Dev. = 12.546962 | Freq. = 160\nSử dụng câu lệnh nào trong Stata để thu được bảng kết quả trên?",
      "options": [
        "A. sum tuoi, tab(gioi)",
        "B. tab gioi, sum(tuoi)",
        "C. tab gioi tuoi",
        "D. tab tuoi, sum(gioi)"
      ],
      "correct_idx": 1,
      "ans": "B. tab gioi, sum(tuoi)",
      "hint": "Gợi ý: Trong Stata, để tính các tham số mô tả (trung bình Mean, độ lệch chuẩn Std.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, để tính các tham số mô tả (trung bình Mean, độ lệch chuẩn Std. Dev., tần số Freq.) của một biến định lượng (`tuoi`) phân theo từng nhóm của một biến định tính (`gioi`), ta dùng lệnh `tabulate` (viết tắt `tab`) kết hợp tùy chọn `summarize()` (viết tắt `sum()`), cú pháp: `tab <biến_định_tính>, sum(<biến_định_lượng>)`. Ở bảng trên, các hàng là nhóm `nu`, `nam` (thuộc biến `gioi` được gắn nhãn `gioi tinh`) và tiêu đề cột ghi rõ `Summary of tuoi`, nên lệnh chính xác là `tab gioi, sum(tuoi)`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`sum tuoi, tab(gioi)`): Sai cú pháp vì lệnh `summarize` (`sum`) không có tùy chọn `tab()`; muốn dùng `sum` theo nhóm phải viết `bysort gioi: sum tuoi`.\n- C (`tab gioi tuoi`): Sai vì đây là lệnh lập bảng chéo 2 chiều đếm tần số giữa `gioi` và từng giá trị tuổi riêng lẻ, không tính Mean và Std. Dev. (chỉ dùng khi muốn lập bảng phân bố tần số chéo của 2 biến định tính).\n- D (`tab tuoi, sum(gioi)`): Sai vì đảo ngược vai trò 2 biến — sẽ phân hàng theo từng giá trị của `tuoi` rồi tính trung bình của biến định tính `gioi` (vô nghĩa về mặt thống kê y sinh).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc chỉ có 3 phương án A, B, C và chưa có đáp án chốt sẵn. Đã chuẩn hóa cú pháp khoảng trắng, bổ sung phương án nhiễu D (`tab tuoi, sum(gioi)`) để đủ 4 phương án A–D và chốt đáp án chuẩn là B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_28",
      "num": 28,
      "part": "Phần III",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 28 (K118 Đội Máu • Câu 2). Cho bảng kết quả Stata lập bảng chéo giữa xuất huyết (`xhuyet`: hàng `khong`, `co`) và giới tính (`gioi`: cột `nu`, `nam`, `Total`), mỗi ô hiển thị 4 giá trị theo thứ tự từ trên xuống dưới:\n- khong: nu [15 | 18.0 | 28.85 | 41.67]; nam [37 | 34.0 | 71.15 | 54.41]; Total [52 | 52.0 | 100.00 | 50.00]\n- co: nu [21 | 18.0 | 40.38 | 58.33]; nam [31 | 34.0 | 59.62 | 45.59]; Total [52 | 52.0 | 100.00 | 50.00]\n- Total: nu [36 | 36.0 | 34.62 | 100.00]; nam [68 | 68.0 | 65.38 | 100.00]; Total [104 | 104.0 | 100.00 | 100.00]\nSử dụng câu lệnh nào để thu được bảng kết quả trên?",
      "options": [
        "A. tab gioi xhuyet, row col",
        "B. tab xhuyet gioi, row col",
        "C. tab xhuyet gioi, row col cell",
        "D. tab xhuyet gioi, row col expect"
      ],
      "correct_idx": 3,
      "ans": "D. tab xhuyet gioi, row col expect",
      "hint": "Gợi ý: Trong lệnh `tab <biến_hàng> <biến_cột>, <tùy_chọn>`, biến đứng trước (`xhuyet`) nằm ở hàng và biến đứng sau (`gioi`) nằm ở cột.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh `tab <biến_hàng> <biến_cột>, <tùy_chọn>`, biến đứng trước (`xhuyet`) nằm ở hàng và biến đứng sau (`gioi`) nằm ở cột. Kiểm tra 4 dòng trong mỗi ô:\n1) Dòng 1: Tần số quan sát (Freq): 15, 37, tổng 52.\n2) Dòng 2: Tần số lý thuyết/kỳ vọng (`expected`, viết tắt `expect`): E_{11} = (52 × 36)/104 = 18.0; E_{12} = (52 × 68)/104 = 34.0, tổng 104.0.\n3) Dòng 3: Tỉ lệ phần trăm theo hàng (`row`): 15/52 = 28.85%, 37/52 = 71.15%, tổng hàng = `100.00`.\n4) Dòng 4: Tỉ lệ phần trăm theo cột (`col`): 15/36 = 41.67%, 21/36 = 58.33%, tổng cột = `100.00`.\nDo đó câu lệnh đầy đủ là `tab xhuyet gioi, row col expect`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`tab gioi xhuyet, row col`): Sai thứ tự biến (sẽ đưa `gioi` ra hàng và `xhuyet` lên cột) và thiếu tùy chọn `expect`. Chỉ đúng khi bảng có `gioi` ở hàng, `xhuyet` ở cột và mỗi ô chỉ có 3 dòng (Freq, Row %, Col %).\n- B (`tab xhuyet gioi, row col`): Sai vì thiếu tùy chọn `expect`, nên mỗi ô chỉ hiện 3 dòng (không có dòng 18.0, 34.0...). Đúng khi bảng không hiển thị tần số lý thuyết.\n- C (`tab xhuyet gioi, row col cell`): Sai vì tùy chọn `cell` hiển thị phần trăm theo tổng số mẫu (ô đầu sẽ là 15/104 = 14.42% và nằm ở dòng thứ 4 sau `col`), không phải tần số lý thuyết 18.0. Đúng khi dòng cuối cùng của các ô cộng lại toàn bảng bằng 100.00%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã có đủ 4 phương án A, B, C, D nhưng chưa chốt đáp án. Đã kiểm tra số liệu từng dòng trong bảng gốc và chốt đáp án chuẩn là D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_29",
      "num": 29,
      "part": "Phần III",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 29 (K118 Đội Máu • Câu 3). Cho bảng kết quả Stata (`tab giaidoan dangu, expect row col`) giữa giai đoạn bệnh (`giaidoan`: hàng `giai doan a`, `b`, `c`) và dạng u (`dangu`: cột `sui`, `loet`, `tham nhie`, `Total`), mỗi ô gồm 4 dòng theo thứ tự [Freq | Expected | Row % | Col %]:\n- giai doan a: sui [7 | 7.4 | 63.64 | 12.96]; loet [3 | 3.3 | 27.27 | 12.50]; tham nhie [1 | 0.3 | 9.09 | 50.00]; Total [11 | 11.0 | 100.00 | 13.75]\n- giai doan b: sui [23 | 20.9 | 74.19 | 42.59]; loet [8 | 9.3 | 25.81 | 33.33]; tham nhie [0 | 0.8 | 0.00 | 0.00]; Total [31 | 31.0 | 100.00 | 38.75]\n- giai doan c: sui [24 | 25.6 | 63.16 | 44.44]; loet [13 | 11.4 | 34.21 | 54.17]; tham nhie [1 | 0.9 | 2.63 | 50.00]; Total [38 | 38.0 | 100.00 | 47.50]\n- Total: sui [54 | 54.0 | 67.50 | 100.00]; loet [24 | 24.0 | 30.00 | 100.00]; tham nhie [2 | 2.0 | 2.50 | 100.00]; Total [80 | 80.0 | 100.00 | 100.00]\nCác nhận định sau đây đều đúng, TRỪ:",
      "options": [
        "A. Tỉ lệ bệnh nhân có u dạng sùi trong nhóm giai đoạn b là 74,19%",
        "B. Tỉ lệ bệnh nhân giai đoạn b trong nhóm có u dạng loét là 33,33%",
        "C. Tỉ lệ bệnh nhân có u dạng loét trong nhóm giai đoạn c là 54,17%",
        "D. Tỉ lệ bệnh nhân giai đoạn c trong tổng số 80 bệnh nhân nghiên cứu là 47,50%"
      ],
      "correct_idx": 2,
      "ans": "C. Tỉ lệ bệnh nhân có u dạng loét trong nhóm giai đoạn c là 54,17%",
      "hint": "Gợi ý: Nhận định C SAI vì nhầm lẫn giữa phần trăm cột (`Col %`) và phần trăm hàng (`Row %`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nNhận định C SAI vì nhầm lẫn giữa phần trăm cột (`Col %`) và phần trăm hàng (`Row %`). Tại ô giao giữa hàng `giai doan c` và cột `loet` (Freq = 13): giá trị `54.17%` là `Col %` (13/24 = 54.17%, mẫu số là tổng cột `loet` = 24), nên ý nghĩa đúng của 54,17% là tỉ lệ bệnh nhân giai đoạn c trong nhóm có u dạng loét. Còn tỉ lệ bệnh nhân có u dạng loét trong nhóm giai đoạn c phải lấy `Row %` (mẫu số là tổng hàng `giai doan c` = 38): 13/38 = 34,21%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (Đúng nên không chọn): 23/31 = 74,19% là `Row %` (tổng hàng giai đoạn b = 31), diễn giải đúng là tỉ lệ u dạng sùi trong nhóm giai đoạn b.\n- B (Đúng nên không chọn): 8/24 = 33,33% là `Col %` (tổng cột u dạng loét = 24), diễn giải đúng là tỉ lệ bệnh nhân giai đoạn b trong nhóm u dạng loét.\n- D (Đúng nên không chọn): 38/80 = 47,50% là tỉ lệ biên theo cột Total (`Col %` của hàng giai đoạn c), diễn giải đúng tỉ lệ bệnh nhân giai đoạn c trên tổng 80 bệnh nhân.\n- Lưu ý: C chỉ đúng nếu đề sửa thành 'Tỉ lệ bệnh nhân giai đoạn c trong nhóm có u dạng loét là 54,17%' hoặc đổi số thành '34,21%'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc là câu dạng khung đề không có 4 phương án cụ thể. Đã phục dựng đầy đủ 4 phương án A, B, C, D bám sát số liệu bảng gốc để kiểm tra kỹ năng phân biệt Row % và Col %, với đáp án sai cần chọn là C.",
      "is_trap": true,
      "trap_note": "Bẫy Row % vs Col %: tại ô (giai đoạn c, loét), 54,17% = 13/24 là Col % (trong nhóm u loét), còn tỉ lệ u loét trong nhóm giai đoạn c là Row % = 13/38 = 34,21%."
    },
    {
      "id": "q_30",
      "num": 30,
      "part": "Phần III",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 30 (K118 Đội Máu • Câu 4). So sánh cân nặng của nam so với nữ bằng Stata, thu được 3 bảng kết quả:\n1) Kiểm định phương sai (`sdtest`): nu (Obs=126, Mean=51.87302, SD=9.672215); nam (Obs=34, Mean=58.23529, SD=10.51999). `ratio = sd(nu)/sd(nam)`, `f = 0.8453`, `df = 125, 33`; `Ha: ratio != 1 -> 2*Pr(F < f) = 0.5039`.\n2) Two-sample t test with equal variances: `diff = mean(nu) - mean(nam) = -6.362278`, `t = -3.3405`, `df = 158`; `Ha: diff < 0 -> Pr(T < t) = 0.0005`; `Ha: diff != 0 -> Pr(|T| > |t|) = 0.0010`; `Ha: diff > 0 -> Pr(T > t) = 0.9995`.\n3) Two-sample t test with unequal variances: `t = -3.1821`, `df = 49.0973`; `Ha: diff < 0 -> Pr(T < t) = 0.0013`; `Ha: diff != 0 -> Pr(|T| > |t|) = 0.0025`; `Ha: diff > 0 -> Pr(T > t) = 0.9987`.\nChọn nhận định ĐÚNG:",
      "options": [
        "A. Cân nặng trung bình của nam và nữ có sự khác biệt có ý nghĩa thống kê với độ tin cậy 95% (p = 0,0010)",
        "B. Cân nặng trung bình của nam và nữ có sự khác biệt có ý nghĩa thống kê với độ tin cậy 95% (p = 0,0025)",
        "C. Cân nặng trung bình của nam lớn hơn nữ có ý nghĩa thống kê với độ tin cậy 95% (p = 0,9995)",
        "D. Phương sai cân nặng của hai nhóm nam và nữ khác nhau có ý nghĩa thống kê (p = 0,5039) nên phải đọc bảng phương sai không bằng nhau"
      ],
      "correct_idx": 0,
      "ans": "A. Cân nặng trung bình của nam và nữ có sự khác biệt có ý nghĩa thống kê với độ tin cậy 95% (p = 0,0010)",
      "hint": "Gợi ý: Quy trình so sánh 2 giá trị trung bình độc lập trong Stata gồm 2 bước: - Bước 1 (Kiểm định đồng nhất phương sai bằng `sdtest`): Kiểm định 2 phía `Ha: ratio != 1` cho `p = 0.5039 > 0.05` -> chưa bác bỏ H₀, tức phương…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuy trình so sánh 2 giá trị trung bình độc lập trong Stata gồm 2 bước:\n- Bước 1 (Kiểm định đồng nhất phương sai bằng `sdtest`): Kiểm định 2 phía `Ha: ratio != 1` cho `p = 0.5039 > 0.05` -> chưa bác bỏ H₀, tức phương sai cân nặng của 2 nhóm nam và nữ như nhau -> chọn bảng Two-sample t test with equal variances.\n- Bước 2 (Đọc t-test 2 phía ở bảng `equal variances`): `Ha: diff != 0` cho `Pr(|T| > |t|) = 0.0010 < 0.05` -> bác bỏ H₀, kết luận cân nặng trung bình của nam (58,24 kg) và nữ (51,87 kg) có sự khác biệt có ý nghĩa thống kê với độ tin cậy 95% (p = 0,0010).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`p = 0,0025`): Sai vì lấy p-value từ bảng `unequal variances`. Chỉ dùng bảng này khi `sdtest` có `2*Pr(F < f) < 0.05` (phương sai 2 nhóm khác nhau).\n- C (`p = 0,9995`): Sai vì chọn nhầm phía kiểm định! Vì `diff = mean(nu) - mean(nam)`, muốn kiểm định cân nặng nam lớn hơn nữ (`mean(nam) > mean(nu)` hay `diff < 0`) phải đọc cột trái `Ha: diff < 0 -> Pr(T < t) = 0.0005`, không phải `Ha: diff > 0` (`p = 0.9995`).\n- D: Sai cả hai vế vì `p = 0,5039 > 0,05` nghĩa là phương sai 2 nhóm KHÔNG khác nhau (đồng nhất), do đó phải đọc bảng `equal variances`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc là câu dạng khung đề ('đại khái là các nhận định về p kiểu chọn p nào, có khác biệt hay không'). Đã phục dựng đầy đủ 4 phương án A, B, C, D kiểm tra quy trình 2 bước `sdtest` -> chọn bảng `equal variances` -> đọc p-value.",
      "is_trap": true,
      "trap_note": "Bẫy `sdtest` trước `ttest`: kiểm định đồng nhất phương sai bắt buộc đọc cột kiểm định **2 phía** (`2*Pr(F < f) = 0,5039 > 0,05` → chọn `equal variances`), không đọc cột 1 phía."
    },
    {
      "id": "q_31",
      "num": 31,
      "part": "Phần III",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 31 (K118 Đội Máu • Câu 5). Đếm số bệnh nhân có u dạng sùi (`dangu`; 1: sui, 2: loet, 3: tham nhiem), ở trực tràng (`vitriu`; 1: dt phai, 2: dt ngang, 3: dt xuong, 4: dt xichma, 5: truc trang) và có di căn (`dican`; 1: co di can, 0: khong). Biết các biến đều có kiểu dữ liệu số (Numeric) và không có giá trị khuyết. Cú pháp câu lệnh Stata nào sau đây là ĐÚNG?",
      "options": [
        "A. count if dangu = 1 & vitriu = 5 & dican = 1",
        "B. count if dangu == 1 & vitriu == 5 & dican != 0",
        "C. count dangu == 1 & vitriu == 5 & dican == 1",
        "D. count if dangu == 1 and vitriu == 5 and dican == 1"
      ],
      "correct_idx": 1,
      "ans": "B. count if dangu == 1 & vitriu == 5 & dican != 0",
      "hint": "Gợi ý: Lệnh đếm số quan sát thỏa mãn điều kiện trong Stata có cú pháp: `count if <biểu_thức_điều_kiện>`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh đếm số quan sát thỏa mãn điều kiện trong Stata có cú pháp: `count if <biểu_thức_điều_kiện>`. Trong biểu thức điều kiện:\n- Phép so sánh bằng phải dùng dấu `==` (hai dấu bằng).\n- Phép so sánh khác dùng `!=` hoặc `~=` (với biến nhị phân 0/1 không có missing, `dican != 0` tương đương `dican == 1`).\n- Phép kết hợp 'và' (AND) bắt buộc dùng toán tử logic `&`.\nVì vậy chỉ có phương án B đúng hoàn toàn cú pháp Stata.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`dangu = 1 ...`): Sai vì dùng dấu gán `=` thay vì toán tử so sánh bằng `==` sau `if` (Stata sẽ báo lỗi cú pháp). Dấu `=` đơn chỉ dùng để gán giá trị trong `gen`, `replace`, `egen`.\n- C (`count dangu == 1 ...`): Sai vì thiếu từ khóa `if` trước biểu thức điều kiện. Chỉ đúng nếu thêm `if` ngay sau `count`.\n- D (`... and ...`): Sai vì Stata không nhận từ khóa tiếng Anh `and` làm toán tử logic (phải dùng `&`; tương tự 'hoặc' phải dùng `|` chứ không dùng `or`).\n- Lưu ý thực hành: Nếu dữ liệu có giá trị missing (`.`), `dican != 0` sẽ đếm cả các bản ghi missing vì trong Stata `.` được coi là dương vô cực (`> 0`), khi đó nên viết `dican == 1` hoặc `dican != 0 & dican != .`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đủ 4 phương án A, B, C, D nhưng chưa chốt đáp án. Đã bổ sung ghi chú biến không có giá trị khuyết (missing) để biểu thức `dican != 0` tương đương tuyệt đối với `dican == 1` và chốt đáp án B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_32",
      "num": 32,
      "part": "Phần III",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 32 (K118 Đội Máu • Câu 6). Nghiên cứu so sánh tỉ lệ giữa 2 nhóm nam và nữ cùng mắc bệnh B với kiểm định 2 phía thu được bảng kết quả Stata:\nOne-sample test of proportion | gioi: Number of obs = 80\nMean = .5625 | Std. Err. = .0554632 | [95% Conf. Interval]: [.453794, .671206]\np = proportion(gioi), Ho: p = 0.5, z = 1.1180\nHa: p < 0.5 -> Pr(Z < z) = 0.8682 | Ha: p != 0.5 -> Pr(|Z| > |z|) = 0.2636 | Ha: p > 0.5 -> Pr(Z > z) = 0.1318\nNhận định nào sau đây là ĐÚNG?",
      "options": [
        "A. Tỉ lệ BN nam và BN nữ khác nhau với độ tin cậy 95%, p-value = 0,2636",
        "B. Tỉ lệ BN nam và BN nữ như nhau với độ tin cậy 95%, p-value = 0,2636",
        "C. Tỉ lệ BN nam và BN nữ như nhau với độ tin cậy 95%, p-value = 0,1318",
        "D. Tỉ lệ BN nam và BN nữ khác nhau với độ tin cậy 95%, p-value = 0,8682"
      ],
      "correct_idx": 1,
      "ans": "B. Tỉ lệ BN nam và BN nữ như nhau với độ tin cậy 95%, p-value = 0,2636",
      "hint": "Gợi ý: Để kiểm định xem tỉ lệ nam và nữ mắc bệnh B có bằng nhau hay không (tức mỗi giới chiếm 50%, H₀: p = 0.5), ta thực hiện kiểm định 1 tỉ lệ (`prtest gioi == 0.5`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể kiểm định xem tỉ lệ nam và nữ mắc bệnh B có bằng nhau hay không (tức mỗi giới chiếm 50%, H₀: p = 0.5), ta thực hiện kiểm định 1 tỉ lệ (`prtest gioi == 0.5`). Vì đề bài nêu rõ kiểm định 2 phía, ta đọc p-value ở cột giữa `Ha: p != 0.5` là `Pr(|Z| > |z|) = 0.2636`. Do `p = 0.2636 > 0.05` (mức ý nghĩa α = 0.05 ứng với độ tin cậy 95%), ta không bác bỏ H₀: tỉ lệ bệnh nhân nam và nữ là như nhau với độ tin cậy 95% (đồng thời 95% CI `[0.4538; 0.6712]` có chứa giá trị 0,5).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A: Sai kết luận vì `p = 0.2636 > 0.05` là KHÔNG có sự khác biệt (như nhau), không phải khác nhau. Chỉ kết luận khác nhau khi `p < 0.05`.\n- C (`p = 0,1318`): Sai vì đọc nhầm giá trị p của kiểm định 1 phía bên phải (`Ha: p > 0.5`). Chỉ dùng khi đề hỏi kiểm định 1 phía xem tỉ lệ nhóm mã hóa = 1 có lớn hơn 50% hay không.\n- D (`p = 0,8682`): Sai cả phía kiểm định (đọc nhầm `Ha: p < 0.5`) lẫn chiều kết luận (`0.8682 > 0.05` không thể kết luận khác nhau).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc chỉ chép lại 2 phương án A, B và chưa chốt đáp án. Đã phục dựng thêm 2 phương án nhiễu C, D dựa trên 2 giá trị p 1 phía trong bảng (0.1318 và 0.8682) và chốt đáp án B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_33",
      "num": 33,
      "part": "Phần III",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 33 (K118 Đội Máu • Câu 7). Cho bảng kết quả hồi quy tuyến tính trong Stata (`regress cannang chieucao`):\nNumber of obs = 160 | F(1, 158) = 39.59 | Prob > F = 0.0000 | R-squared = 0.2004 | Adj R-squared = 0.1953 | Root MSE = 9.1187\nBiến phụ thuộc `cannang`:\n- chieucao: Coef. = .65301 | Std. Err. = .103778 | t = 6.29 | P>|t| = 0.000 | 95% CI: [.4480389, .8579811]\n- _cons: Coef. = -47.72627 | Std. Err. = 16.05962 | t = -2.97 | P>|t| = 0.003 | 95% CI: [-79.44549, -16.00704]\nChọn nhận định ĐÚNG:",
      "options": [
        "A. Không có tương quan tuyến tính do R-squared = 0.2004, nên không có phương trình hồi quy",
        "B. Phương trình hồi quy: chieucao = 0.65301 - 47.72627 * cannang",
        "C. Phương trình hồi quy: cannang = 0.65301 * chieucao - 47.72627",
        "D. Phương trình hồi quy: cannang = 0.65301 * chieucao + 0.103778"
      ],
      "correct_idx": 2,
      "ans": "C. Phương trình hồi quy: cannang = 0.65301 * chieucao - 47.72627",
      "hint": "Gợi ý: Trong bảng `regress`, tên biến nằm ở góc trên bên trái cột đầu tiên (`cannang`) là biến phụ thuộc Y, còn biến nằm ngay bên dưới (`chieucao`) là biến độc lập X.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng `regress`, tên biến nằm ở góc trên bên trái cột đầu tiên (`cannang`) là biến phụ thuộc Y, còn biến nằm ngay bên dưới (`chieucao`) là biến độc lập X. Phương trình hồi quy tuyến tính có dạng Y = β_0 + β_1 X, trong đó:\n- Hệ số góc β_1 (cột `Coef.` của `chieucao`) = `0.65301`.\n- Hệ số tự do/cố định β_0 (cột `Coef.` của `_cons`) = `-47.72627`.\nDo `Prob > F = 0.0000 < 0.05` và `P>|t| = 0.000 < 0.05` (khoảng tin cậy 95% của β_1 là `[0.448; 0.858]` không chứa 0), mô hình có ý nghĩa thống kê và phương trình hồi quy là: `cannang = 0.65301 * chieucao - 47.72627`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A: Sai vì để kết luận có tương quan tuyến tính hay không ta dựa vào kiểm định F (`Prob > F = 0.0000 < 0.05`) và kiểm định t của hệ số góc (`P>|t| = 0.000 < 0.05`), KHÔNG dựa vào độ lớn của R². Giá trị R² = 0.2004 chỉ cho biết chiều cao giải thích được 20,04% sự biến thiên của cân nặng. Chỉ kết luận không có tương quan tuyến tính khi `Prob > F >= 0.05` (hoặc 95% CI của β_1 chứa 0).\n- B: Sai nghiêm trọng vì đảo ngược biến phụ thuộc (`cannang`) với biến độc lập (`chieucao`), đồng thời gán nhầm hệ số góc và hằng số.\n- D: Sai vì lấy nhầm sai số chuẩn `Std. Err.` của `chieucao` (`0.103778`) thay cho hằng số `_cons` (`-47.72627`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đủ 4 phương án A, B, C, D nhưng chưa chốt đáp án. Đã chuẩn hóa trình bày và chốt đáp án chuẩn là C.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_34",
      "num": 34,
      "part": "Phần III",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 34 (K118 Đội Máu • Câu 8). Theo dõi lượng cholesterol ở các bệnh nhân qua 4 thời điểm (các biến: `chld0`, `chld30`, `chld40`, `chld60`). Để tạo biến mới `maxchld` lưu giá trị cholesterol cao nhất trong 4 thời điểm cho từng bệnh nhân, ta dùng câu lệnh Stata nào?",
      "options": [
        "A. gen maxchld = rowmax(chld0 chld30 chld40 chld60)",
        "B. egen maxchld = rowmax(chld0 chld30 chld40 chld60)",
        "C. egen maxchld = rowmd(chld0 chld30 chld40 chld60)",
        "D. gen maxchld = rowmin(chld0 chld30 chld40 chld60)"
      ],
      "correct_idx": 1,
      "ans": "B. egen maxchld = rowmax(chld0 chld30 chld40 chld60)",
      "hint": "Gợi ý: Trong Stata, lệnh `egen` (extended generate) chuyên dùng cho các hàm tính toán mở rộng theo hàng (ngang qua nhiều biến trên cùng một bản ghi/bệnh nhân) như `rowmax()`, `rowmin()`, `rowmean()`, `rowsd()`, `rowtotal()`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, lệnh `egen` (extended generate) chuyên dùng cho các hàm tính toán mở rộng theo hàng (ngang qua nhiều biến trên cùng một bản ghi/bệnh nhân) như `rowmax()`, `rowmin()`, `rowmean()`, `rowsd()`, `rowtotal()`. Để lấy giá trị lớn nhất trên từng hàng trong 4 biến `chld0 chld30 chld40 chld60`, cú pháp chuẩn là: `egen maxchld = rowmax(chld0 chld30 chld40 chld60)`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`gen maxchld = rowmax(...)`): Sai vì `rowmax()` là hàm của lệnh `egen`, không tồn tại trong lệnh `gen` (Stata báo lỗi `unknown function rowmax()`). Nếu muốn dùng `gen` phải viết `gen maxchld = max(chld0, chld30, chld40, chld60)` (có dấu phẩy ngăn cách).\n- C (`egen maxchld = rowmd(...)`): Sai vì không tồn tại hàm `rowmd()` trong Stata (tính trung vị theo hàng là `rowmedian()`, trung bình theo hàng là `rowmean()`).\n- D (`gen maxchld = rowmin(...)`): Sai cả 2 điểm: `rowmin()` cũng thuộc `egen` (không dùng với `gen`) và `rowmin()` tìm giá trị nhỏ nhất chứ không phải lớn nhất.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đủ 4 phương án A–D nhưng diễn đạt 'Tìm thời điểm có lượng cholesterol cao nhất' chưa chuẩn xác bằng 'tạo biến lưu giá trị cholesterol cao nhất trong 4 thời điểm' (vì hàm `rowmax()` trả về giá trị lớn nhất, không trả về tên thời điểm). Đã chỉnh câu hỏi chuẩn xác và chốt đáp án B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_35",
      "num": 35,
      "part": "Phần III",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 35 (K118 Đội Máu • Câu 9). Kí hiệu nào sau đây KHÔNG phải là toán tử logic trong Stata?",
      "options": [
        "A. |",
        "B. ~",
        "C. ~=",
        "D. &"
      ],
      "correct_idx": 2,
      "ans": "C. ~=",
      "hint": "Gợi ý: Trong Stata, toán tử được chia thành các nhóm rõ ràng: - Toán tử logic (Logical operators): chỉ gồm 3 phép là `&` (VÀ / AND), `|` (HOẶC / OR), và `~` hoặc `!` (PHỦ ĐỊNH / NOT).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, toán tử được chia thành các nhóm rõ ràng:\n- Toán tử logic (Logical operators): chỉ gồm 3 phép là `&` (VÀ / AND), `|` (HOẶC / OR), và `~` hoặc `!` (PHỦ ĐỊNH / NOT).\n- Toán tử quan hệ/so sánh (Relational operators): gồm `==` (bằng), `~=` hoặc `!=` (khác), `>` (lớn hơn), `<` (nhỏ hơn), `>=`, `<=`.\nDo đó `~=` là toán tử quan hệ (so sánh khác), KHÔNG phải toán tử logic.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`|`): Là toán tử logic HOẶC (OR), đúng khi một trong các điều kiện đúng.\n- B (`~`): Là toán tử logic PHỦ ĐỊNH (NOT), tương đương `!`.\n- D (`&`): Là toán tử logic VÀ (AND), đúng khi tất cả các điều kiện cùng đúng.\n- Lưu ý: Cả A, B, D đều sẽ là đáp án nếu câu hỏi đổi thành 'Kí hiệu nào sau đây LÀ toán tử logic trong Stata?'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đầy đủ 4 phương án A, B, C, D nhưng chưa chốt đáp án. Đã chốt đáp án chuẩn là C.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_36",
      "num": 36,
      "part": "Phần III",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 36 (K118 Đội Máu • Câu 10). Cho bảng kết quả `tabstat` (Obs = 160) của 7 biến định lượng:\n- tuoi: mean = 67.7125, sd = 12.54696, skewness = -0.0899176, kurtosis = 2.808985\n- chieucao: mean = 154.5938, sd = 6.968299, skewness = 0.1215192, kurtosis = 2.438917\n- cannang: mean = 53.225, sd = 10.16527, skewness = 0.6000061, kurtosis = 3.006273\n- vbung: mean = 82.36875, sd = 10.76193, skewness = -0.170279, kurtosis = 3.925032\n- vmong: mean = 86.5, sd = 10.02638, skewness = -0.6366172, kurtosis = 5.320895\n- ure: mean = 6.23625, sd = 6.037883, skewness = 5.350004, kurtosis = 41.66434\n- cre: mean = 93.03125, sd = 49.06938, skewness = 3.55617, kurtosis = 22.28116\nChọn nhận định ĐÚNG về hình dạng đồ thị phân bố các biến trên:",
      "options": [
        "A. Đồ thị phân bố của biến tuổi (tuoi) có dạng lệch phải và nhọn",
        "B. Đồ thị phân bố của biến chiều cao (chieucao) có dạng lệch phải và bẹt",
        "C. Đồ thị phân bố của biến vòng bụng (vbung) có dạng lệch phải và bẹt",
        "D. Đồ thị phân bố của biến cân nặng (cannang) có dạng lệch trái và bẹt"
      ],
      "correct_idx": 1,
      "ans": "B. Đồ thị phân bố của biến chiều cao (chieucao) có dạng lệch phải và bẹt",
      "hint": "Gợi ý: Trong Stata, phân bố chuẩn lý tưởng có hệ số bất đối xứng `skewness = 0` và độ nhọn `kurtosis = 3` (Stata tính kurtosis gốc, không trừ 3): - `skewness > 0`: đồ thị lệch phải (đuôi kéo dài về bên phải); `skewness < 0…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, phân bố chuẩn lý tưởng có hệ số bất đối xứng `skewness = 0` và độ nhọn `kurtosis = 3` (Stata tính kurtosis gốc, không trừ 3):\n- `skewness > 0`: đồ thị lệch phải (đuôi kéo dài về bên phải); `skewness < 0`: đồ thị lệch trái.\n- `kurtosis > 3`: đồ thị nhọn hơn phân bố chuẩn; `kurtosis < 3`: đồ thị bẹt hơn phân bố chuẩn.\nXét biến `chieucao`: `skewness = +0.1215192 > 0` (lệch phải) và `kurtosis = 2.438917 < 3` (bẹt) -> Nhận định B hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`tuoi`): Sai cả hai đặc điểm vì `skewness = -0.0899 < 0` (lệch trái) và `kurtosis = 2.809 < 3` (bẹt). Đúng khi nói `tuoi` lệch trái và bẹt.\n- C (`vbung`): Sai cả hai đặc điểm vì `skewness = -0.1703 < 0` (lệch trái) và `kurtosis = 3.925 > 3` (nhọn). Đúng khi nói `vbung` lệch trái và nhọn.\n- D (`cannang`): Sai cả hai đặc điểm vì `skewness = +0.6000 > 0` (lệch phải) và `kurtosis = 3.0063 > 3` (nhọn). Đúng khi nói `cannang` lệch phải và nhọn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc là câu dạng khung đề không liệt kê sẵn 4 phương án. Đã phục dựng đầy đủ 4 phương án A, B, C, D dựa chính xác trên bảng số liệu `tabstat` gốc và chốt đáp án B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_37",
      "num": 37,
      "part": "Phần III",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 37 (K118 Đội Máu • Câu 11). Cho bảng kết quả kiểm định t ghép cặp (`ttest chld0 == chld30`) so sánh lượng cholesterol trước điều trị (`chld0`) và sau 30 ngày điều trị (`chld30`) trên 96 bệnh nhân:\n- chld0: Obs = 96, Mean = 6.007292, Std. Err. = .09196, Std. Dev. = .9010199, 95% CI: [5.824728, 6.189855]\n- chld30: Obs = 96, Mean = 5.446667, Std. Err. = .0853545, Std. Dev. = .8362997, 95% CI: [5.277217, 5.616117]\n- diff = mean(chld0 - chld30) = .560625, Std. Err. = .0333718, 95% CI: [.4943735, .6268765], t = 16.7993, df = 95\n- Ha: mean(diff) < 0 -> Pr(T < t) = 1.0000 | Ha: mean(diff) != 0 -> Pr(|T| > |t|) = 0.0000 | Ha: mean(diff) > 0 -> Pr(T > t) = 0.0000\nChọn nhận định ĐÚNG về sự thay đổi lượng cholesterol sau 30 ngày điều trị:",
      "options": [
        "A. Lượng cholesterol sau 30 ngày điều trị không thay đổi có ý nghĩa thống kê với độ tin cậy 95% (p = 1,0000)",
        "B. Lượng cholesterol sau 30 ngày điều trị giảm có ý nghĩa thống kê so với trước điều trị với độ tin cậy 95% (p = 0,0000)",
        "C. Lượng cholesterol sau 30 ngày điều trị tăng có ý nghĩa thống kê so với trước điều trị với độ tin cậy 95% (p = 0,0000)",
        "D. Chưa đủ cơ sở kết luận lượng cholesterol thay đổi vì khoảng tin cậy 95% của hiệu số chứa giá trị 0"
      ],
      "correct_idx": 1,
      "ans": "B. Lượng cholesterol sau 30 ngày điều trị giảm có ý nghĩa thống kê so với trước điều trị với độ tin cậy 95% (p = 0,0000)",
      "hint": "Gợi ý: Ở đây `diff = mean(chld0 - chld30) = 6.007292 - 5.446667 = +0.560625 > 0`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nỞ đây `diff = mean(chld0 - chld30) = 6.007292 - 5.446667 = +0.560625 > 0`. Muốn kiểm định xem lượng cholesterol sau 30 ngày có giảm so với ban đầu không (tức `chld30 < chld0`, tương đương `chld0 - chld30 > 0` hay `mean(diff) > 0`), ta đọc cột bên phải `Ha: mean(diff) > 0` có `Pr(T > t) = 0.0000 < 0.05` (thực tế p < 0,0001). Do đó có đủ cơ sở bác bỏ H₀ và kết luận lượng cholesterol sau 30 ngày điều trị giảm có ý nghĩa thống kê với độ tin cậy 95% (và 99%).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`p = 1,0000`): Sai vì đọc nhầm cột bên trái `Ha: mean(diff) < 0` (đây là giả thuyết kiểm định xem cholesterol có *tăng* sau 30 ngày hay không, nên `p = 1.0000` chỉ chứng tỏ không tăng chứ không phải không thay đổi).\n- C (`tăng ... p = 0,0000`): Sai chiều so sánh! `chld0 = 6,01` giảm xuống `chld30 = 5,45`, nên là giảm chứ không phải tăng. Chỉ kết luận tăng khi `diff < 0` và `Pr(T < t) < 0.05`.\n- D: Sai hoàn toàn vì khoảng tin cậy 95% của `diff` là `[0,4944; 0,6269]`, hoàn toàn lớn hơn 0 và KHÔNG chứa giá trị 0.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc là câu dạng khung đề ('Hỏi các nhận định về lượng chl sau 30 ngày có giảm không, p bao nhiêu'). Đã phục dựng đầy đủ 4 phương án A, B, C, D từ bảng Paired t-test gốc và chốt đáp án chuẩn là B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_38",
      "num": 38,
      "part": "Phần III",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 38 (K118 Đội Máu • Câu 12). Để tính tỷ lệ bệnh nhân điều trị đái tháo đường thường xuyên (`dtdtd`) của 2 nhóm nam và nữ (`gioi`), có thể dùng câu lệnh Stata nào sau đây?",
      "options": [
        "A. tab dtdtd gioi, row",
        "B. tab gioi dtdtd, col",
        "C. tab gioi dtdtd, row",
        "D. Không tính được"
      ],
      "correct_idx": 2,
      "ans": "C. tab gioi dtdtd, row",
      "hint": "Gợi ý: Câu hỏi yêu cầu tính tỉ lệ `dtdtd` của (trong từng nhóm) nam và nữ -> mẫu số (100%) phải là tổng của từng nhóm `gioi`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCâu hỏi yêu cầu tính tỉ lệ `dtdtd` của (trong từng nhóm) nam và nữ -> mẫu số (100%) phải là tổng của từng nhóm `gioi`.\n- Nếu đặt `gioi` ở hàng (`tab gioi dtdtd`), tổng từng nhóm giới nằm ở cuối mỗi hàng -> phải dùng tùy chọn `, row`.\n- Nếu đặt `gioi` ở cột (`tab dtdtd gioi`), tổng từng nhóm giới nằm ở cuối mỗi cột -> phải dùng tùy chọn `, col`.\nĐối chiếu 4 phương án, chỉ có C (`tab gioi dtdtd, row`) cho tổng 100% theo từng giới.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`tab dtdtd gioi, row`): Sai vì `dtdtd` ở hàng và dùng `, row` -> mẫu số là tổng nhóm `dtdtd`, tức tính tỉ lệ nam/nữ trong nhóm điều trị thường xuyên và không thường xuyên. Chỉ đúng nếu đổi `, row` thành `, col`.\n- B (`tab gioi dtdtd, col`): Sai vì `dtdtd` ở cột và dùng `, col` -> mẫu số cũng là tổng nhóm `dtdtd` (tính tỉ lệ giới tính trong từng nhóm điều trị). Chỉ đúng khi câu hỏi yêu cầu tìm tỉ lệ nam/nữ trong nhóm điều trị thường xuyên.\n- D (`Không tính được`): Sai vì Stata tính trực tiếp bằng `tab gioi dtdtd, row` hoặc `tab dtdtd gioi, col`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đủ 4 phương án A, B, C, D nhưng chưa chốt đáp án. Đã chốt đáp án chuẩn là C.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_39",
      "num": 39,
      "part": "Phần III",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 39 (K118 Đội Máu • Câu 13). Cho bảng phân bố tần số `tab cholesterol` (Total = 29 bệnh nhân):\n- Các giá trị < 4 gồm: 2.81 (Freq=1, 3.45%, Cum.=3.45%); 3.2 (1, 3.45%, 6.90%); 3.3 (1, 3.45%, 10.34%); 3.51 (1, 3.45%, 13.79%); 3.77 (1, 3.45%, 17.24%)\n- Giá trị 4.67: Freq = 1, Percent = 3.45%, Cum. = 51.72%\n- Giá trị 5.8: Freq = 1, Percent = 3.45%, Cum. = 89.66%\n- Các giá trị > 6 gồm: 6.3 (Freq=1, 3.45%, Cum.=93.10%); 6.32 (1, 3.45%, 96.55%); 8.55 (1, 3.45%, 100.00%)\nCác nhận định sau đây đều đúng, TRỪ:",
      "options": [
        "A. Số BN có cholesterol dưới 4 chiếm 17,24%",
        "B. Số BN có cholesterol trên 6 chiếm 10,34%",
        "C. Số BN có cholesterol bằng 5,8 là 1%",
        "D. Số BN có cholesterol từ 4,67 trở xuống chiếm 51,72%"
      ],
      "correct_idx": 2,
      "ans": "C. Số BN có cholesterol bằng 5,8 là 1%",
      "hint": "Gợi ý: Nhận định C SAI vì nhầm lẫn giữa cột tần số (`Freq.`) và cột phần trăm (`Percent`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nNhận định C SAI vì nhầm lẫn giữa cột tần số (`Freq.`) và cột phần trăm (`Percent`). Tại dòng `cholesterol = 5.8`, cột `Freq. = 1` nghĩa là có 1 bệnh nhân (số lượng), còn tỉ lệ phần trăm của 1 bệnh nhân trên tổng 29 bệnh nhân là `Percent = 1/29 = 3,45%`, KHÔNG phải 1%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (Đúng nên không chọn): Giá trị lớn nhất nhỏ hơn 4 trong bảng là `3.77`, có phần trăm cộng dồn `Cum. = 17.24%` (5/29 BN).\n- B (Đúng nên không chọn): Các giá trị lớn hơn 6 là `6.3`, `6.32`, `8.55` (tổng 3 BN), tỉ lệ = 100% - 89.66% = 10,34% (hoặc 3/29 = 10,34%).\n- D (Đúng nên không chọn): Cột `Cum.` tại giá trị `4.67` là `51,72%`, biểu thị tỉ lệ bệnh nhân có cholesterol ≤ 4,67.\n- Lưu ý: C chỉ đúng khi sửa thành 'Số BN có cholesterol bằng 5,8 là 1 người' hoặc 'chiếm 3,45%'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc chỉ có 3 phương án A, B, C và chưa chốt đáp án. Đã phục dựng phương án D đúng từ chính bảng ảnh gốc (`4.67 | Cum. = 51.72%`) để đủ 4 phương án A–D và chốt đáp án sai cần chọn là C.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_40",
      "num": 40,
      "part": "Phần III",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 40 (K118 Đội Máu • Câu 14). So sánh trung bình tuổi giữa 2 nhóm bệnh nhân nam và nữ với kiểm định 1 phía, thu được bảng kết quả Stata:\nTwo-sample t test with equal variances:\n- nu: Obs = 126, Mean = 66.73016, Std. Err. = 1.119377, Std. Dev. = 12.56498, 95% CI: [64.51477, 68.94554]\n- nam: Obs = 34, Mean = 71.35294, Std. Err. = 2.05186, Std. Dev. = 11.9643, 95% CI: [67.1784, 75.52748]\n- combined: Obs = 160, Mean = 67.7125, Std. Dev. = 12.54696\n- diff = mean(nu) - mean(nam) = -4.622782, t = -1.9226, df = 158\n- Ha: diff < 0 -> Pr(T < t) = 0.0282 | Ha: diff != 0 -> Pr(|T| > |t|) = 0.0563 | Ha: diff > 0 -> Pr(T > t) = 0.9718\nCác nhận định sau đây đều đúng, TRỪ:",
      "options": [
        "A. Khoảng tin cậy 95% của tuổi trung bình của nam là [67,1784 ÷ 75,52748]",
        "B. Trung bình tuổi ± độ lệch chuẩn của nữ là: 66,73016 ± 12,56498",
        "C. Tuổi trung bình của nam lớn hơn nữ với độ tin cậy 95%, p-value = 0,0282",
        "D. Tuổi trung bình của nam và nữ là như nhau với độ tin cậy 95%, p-value = 0,0563"
      ],
      "correct_idx": 3,
      "ans": "D. Tuổi trung bình của nam và nữ là như nhau với độ tin cậy 95%, p-value = 0,0563",
      "hint": "Gợi ý: Đề bài yêu cầu rõ kiểm định 1 phía, nên ta KHÔNG được đọc giá trị p-value của kiểm định 2 phía (`Ha: diff != 0 -> Pr(|T| > |t|) = 0.0563`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐề bài yêu cầu rõ kiểm định 1 phía, nên ta KHÔNG được đọc giá trị p-value của kiểm định 2 phía (`Ha: diff != 0 -> Pr(|T| > |t|) = 0.0563`). Do đó nhận định D sai về yêu cầu loại kiểm định của đề bài (đồng thời mâu thuẫn trực tiếp với kết luận kiểm định 1 phía ở C là tuổi nam lớn hơn nữ với p = 0,0282 < 0,05).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (Đúng nên không chọn): Đọc trực tiếp dòng `nam` ở cột `[95% Conf. Interval]` là `[67.1784; 75.52748]`.\n- B (Đúng nên không chọn): Đọc trực tiếp dòng `nu` ở cột `Mean` (66.73016) và `Std. Dev.` (12.56498).\n- C (Đúng nên không chọn): Vì `diff = mean(nu) - mean(nam)`, giả thuyết 1 phía tuổi nam lớn hơn nữ tương ứng `mean(nu) - mean(nam) < 0` (`Ha: diff < 0`), có `Pr(T < t) = 0.0282 < 0.05` -> kết luận tuổi TB nam lớn hơn nữ với độ tin cậy 95%.\n- Lưu ý: D sẽ ĐÚNG nếu đề bài yêu cầu kiểm định 2 phía (khi đó đọc `p = 0.0563 > 0.05` -> chưa có sự khác biệt có ý nghĩa thống kê ở mức 95%).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đủ 4 phương án A, B, C, D nhưng chưa chốt đáp án. Đã chốt đáp án sai cần chọn là D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_41",
      "num": 41,
      "part": "Phần III",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 41 (K118 Đội Máu • Câu 15). Cho bảng kết quả Stata (`tab xhuyet cochuong, expect row col chi2 exact`), mỗi ô gồm [Freq | Expected | Row % | Col %]:\n- xhuyet = khong: cochuong = khong [32 | 35.8 | 61.54 | 45.07]; cochuong = co [20 | 16.2 | 38.46 | 62.50]; Total [52 | 52.0 | 100.00 | 50.49]\n- xhuyet = co: cochuong = khong [39 | 35.2 | 76.47 | 54.93]; cochuong = co [12 | 15.8 | 23.53 | 37.50]; Total [51 | 51.0 | 100.00 | 49.51]\n- Total: cochuong = khong [71 | 71.0 | 68.93 | 100.00]; cochuong = co [32 | 32.0 | 31.07 | 100.00]; Total [103 | 103.0 | 100.00 | 100.00]\n- Pearson chi2(1) = 2.6807, Pr = 0.102 | Fisher's exact = 0.136 | 1-sided Fisher's exact = 0.077\nChọn nhận định ĐÚNG:",
      "options": [
        "A. Tỉ lệ xuất huyết và tình trạng cổ chướng không có mối liên quan có ý nghĩa thống kê với độ tin cậy 95% (p = 0,102)",
        "B. Tỉ lệ xuất huyết và tình trạng cổ chướng không có mối liên quan có ý nghĩa thống kê với độ tin cậy 95% (p = 0,136)",
        "C. Tỉ lệ bệnh nhân có xuất huyết trong nhóm có cổ chướng là 23,53%",
        "D. Tỉ lệ xuất huyết có liên quan có ý nghĩa thống kê với cổ chướng với độ tin cậy 95% (p = 0,077)"
      ],
      "correct_idx": 0,
      "ans": "A. Tỉ lệ xuất huyết và tình trạng cổ chướng không có mối liên quan có ý nghĩa thống kê với độ tin cậy 95% (p = 0,102)",
      "hint": "Gợi ý: Để chọn giữa kiểm định Chi bình phương (`Pearson chi2`) và `Fisher's exact` cho bảng 2x2, ta kiểm tra các tần số lý thuyết (`Expected`) ở dòng 2 mỗi ô: 35,8; 16,2; 35,2; 15,8.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể chọn giữa kiểm định Chi bình phương (`Pearson chi2`) và `Fisher's exact` cho bảng 2x2, ta kiểm tra các tần số lý thuyết (`Expected`) ở dòng 2 mỗi ô: 35,8; 16,2; 35,2; 15,8. Tất cả 4 ô đều có tần số lý thuyết ≥ 5 (nhỏ nhất là 15,8) và N = 103 > 40, nên ta đọc kết quả của Pearson chi2 (`Pr = 0.102`). Vì `p = 0.102 > 0.05`, chưa đủ cơ sở bác bỏ H₀: xuất huyết và cổ chướng không có mối liên quan có ý nghĩa thống kê với độ tin cậy 95%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`p = 0,136`): Sai vì đọc nhầm `Fisher's exact`. Chỉ dùng `Fisher's exact` khi có ít nhất 1 ô trong bảng 2x2 có tần số lý thuyết < 5 (hoặc N < 20, hay 20 ≤ N ≤ 40 có ô kỳ vọng < 5).\n- C (`23,53%`): Sai vì nhầm `Row %` với `Col %`. Giá trị `23.53%` (12/51) là tỉ lệ có cổ chướng trong nhóm có xuất huyết (`Row %`); còn tỉ lệ có xuất huyết trong nhóm có cổ chướng phải là `Col %` = 12/32 = 37,50%.\n- D (`p = 0,077`): Sai cả 2 điểm: đọc nhầm `1-sided Fisher's exact` khi không thỏa điều kiện dùng Fisher, và `0,077 > 0,05` cũng không có ý nghĩa thống kê ở độ tin cậy 95%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc là câu dạng khung đề ('xoay quanh mấy cái tỷ lệ, p-value, kết luận'). Đã phục dựng đầy đủ 4 phương án A, B, C, D tập trung vào tiêu chuẩn chọn Pearson Chi-square vs Fisher's exact và đọc Row % vs Col %, chốt đáp án A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_42",
      "num": 42,
      "part": "Phần III",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 42 (K118 Đội Máu • Câu 16). So sánh trung bình số hạch sau 2 ngày (`sohachn2`) của các bệnh nhân với giá trị 5 bằng kiểm định 1 phía, thu được bảng kết quả Stata:\nOne-sample t test | Variable: sohachn2 | Obs = 80 | Mean = 6.65 | Std. Err. = .494623 | Std. Dev. = 4.424042 | 95% CI: [5.665478, 7.634522]\nHo: mean = 5 | t = 3.3359 | degrees of freedom = 79\nHa: mean < 5 -> Pr(T < t) = 0.9994 | Ha: mean != 5 -> Pr(|T| > |t|) = 0.0013 | Ha: mean > 5 -> Pr(T > t) = 0.0006\nNhận định nào sau đây ĐÚNG NHẤT?",
      "options": [
        "A. Có 95% BN có số hạch sau 2 ngày nằm trong khoảng từ 5,665478 đến 7,634522",
        "B. Kích thước hạch trung bình của các BN là 6,65 ± 0,49",
        "C. Có đủ cơ sở kết luận số hạch sau 2 ngày > 5 với p-value = 0,0006",
        "D. Có đủ cơ sở kết luận số hạch sau 2 ngày không khác 5 với p-value = 0,0013"
      ],
      "correct_idx": 2,
      "ans": "C. Có đủ cơ sở kết luận số hạch sau 2 ngày > 5 với p-value = 0,0006",
      "hint": "Gợi ý: Đề bài thực hiện kiểm định 1 mẫu, 1 phía so sánh trung bình `sohachn2` (Mean = 6,65) với hằng số 5.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐề bài thực hiện kiểm định 1 mẫu, 1 phía so sánh trung bình `sohachn2` (Mean = 6,65) với hằng số 5. Xét giả thuyết đối bên phải `Ha: mean > 5`, ta có `Pr(T > t) = 0.0006 < 0.05` (thậm chí `< 0.01`). Do đó có đủ cơ sở bác bỏ H₀ và kết luận số hạch trung bình sau 2 ngày thực sự lớn hơn 5 với p-value = 0,0006.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A: Sai bản chất thống kê của khoảng tin cậy 95% (95% CI)! Khoảng `[5.665; 7.635]` là khoảng ước lượng chứa giá trị trung bình của quần thể với độ tin cậy 95%, KHÔNG phải khoảng chứa 95% số cá thể/bệnh nhân (khoảng chứa ~95% cá thể phải là Mean ± 1,96 × SD).\n- B: Sai 2 điểm: (1) báo cáo `Mean ± Std. Err.` (`6.65 ± 0.49`) thay vì `Mean ± Std. Dev.` (`6.65 ± 4.42`), và (2) sai bản chất biến ('kích thước hạch' thay vì 'số hạch').\n- D: Sai vì `p = 0.0013` là p-value của kiểm định 2 phía (`Ha: mean != 5`) và `0.0013 < 0.05` nghĩa là có khác 5 (chứ không phải 'không khác 5').\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đủ 4 phương án A, B, C, D nhưng chưa chốt đáp án. Đã chốt đáp án chuẩn là C.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_43",
      "num": 43,
      "part": "Phần III",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 43 (K118 Đội Máu • Câu 17). Để so sánh lượng cholesterol trước điều trị (`chld0`) với sau 30 ngày điều trị (`chld30`) của những bệnh nhân dùng thuốc b (`loaithuo`, kiểu Numeric, 1: thuoc a, 2: thuoc b, 3: thuoc c), biết mỗi bệnh nhân chỉ dùng 1 loại thuốc, ta dùng câu lệnh Stata nào?",
      "options": [
        "A. ttest chld0=chld30, by(loaithuo)",
        "B. ttest chld0=chld30 if loaithuo=2",
        "C. ttest chld0=chld30 if loaithuo==2",
        "D. ttest chld0=chld30 if loaithuo==\"2\""
      ],
      "correct_idx": 2,
      "ans": "C. ttest chld0=chld30 if loaithuo==2",
      "hint": "Gợi ý: So sánh 2 biến đo lặp lại trên cùng một bệnh nhân (`chld0` và `chld30`) là kiểm định t ghép cặp (Paired t-test), cú pháp trong Stata là `ttest var1 == var2` (hoặc `ttest var1 = var2` đều hợp lệ).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nSo sánh 2 biến đo lặp lại trên cùng một bệnh nhân (`chld0` và `chld30`) là kiểm định t ghép cặp (Paired t-test), cú pháp trong Stata là `ttest var1 == var2` (hoặc `ttest var1 = var2` đều hợp lệ). Để lọc riêng nhóm bệnh nhân dùng thuốc b, ta thêm mệnh đề điều kiện `if loaithuo == 2` (dùng 2 dấu bằng `==` và KHÔNG có dấu ngoặc kép vì biến `loaithuo` có kiểu số `Numeric`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`ttest chld0=chld30, by(loaithuo)`): Sai vì paired t-test không dùng tùy chọn `by()`, và tùy chọn `by()` trong independent t-test chỉ chấp nhận biến phân nhóm có đúng 2 giá trị (trong khi `loaithuo` có 3 nhóm a, b, c). Muốn chạy cho từng loại thuốc phải dùng `bysort loaithuo: ttest chld0 == chld30`.\n- B (`... if loaithuo=2`): Sai vì dùng 1 dấu bằng `=` trong mệnh đề điều kiện `if` (phải dùng `==`).\n- D (`... if loaithuo==\"2\"`): Sai vì đặt số 2 trong dấu ngoặc kép `\"\"`, khiến Stata hiểu là chuỗi ký tự (String) và báo lỗi `type mismatch` do `loaithuo` là kiểu Numeric. D chỉ đúng khi biến `loaithuo` được khai báo là kiểu chuỗi (`string`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc đã đủ 4 phương án A–D nhưng chưa chốt đáp án; chuẩn hóa dấu ngoặc kép thẳng `\"2\"` ở D và chốt đáp án chuẩn là C.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_44",
      "num": 44,
      "part": "Phần IV",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 44 (K118 ISSR • Câu 1). Cho bảng kết quả hồi quy tuyến tính `regress SGPT1 SGOT` (phương trình hồi quy chuẩn y = b₀ + b₁ x):\nNumber of obs = 160 | F(1, 158) = 90.79 | Prob > F = 0.0000 | R-squared = 0.3649 | Adj R-squared = 0.3609 | Root MSE = .46845\nBiến phụ thuộc `SGPT1`:\n- SGOT: Coef. = .0118413 | Std. Err. = .0012427 | t = 9.53 | P>|t| = 0.000 | 95% CI: [.0093868, .0142959]\n- _cons: Coef. = 2.739634 | Std. Err. = .0561721 | t = 48.77 | P>|t| = 0.000 | 95% CI: [2.628689, 2.850579]\nChọn nhận định SAI:",
      "options": [
        "A. Hệ số cố định của phương trình hồi quy là 0,3649",
        "B. Hệ số xác định của mô hình là R-squared = 0,3649 (SGOT giải thích được 36,49% sự biến thiên của SGPT1)",
        "C. Phương trình hồi quy tuyến tính là: SGPT1 = 2,739634 + 0,0118413 * SGOT",
        "D. Có mối tương quan tuyến tính thuận có ý nghĩa thống kê giữa SGOT và SGPT1 với độ tin cậy 99% (p < 0,001)"
      ],
      "correct_idx": 0,
      "ans": "A. Hệ số cố định của phương trình hồi quy là 0,3649",
      "hint": "Gợi ý: Nhận định A SAI vì nhầm lẫn giữa hệ số xác định (`R-squared = 0.3649`) và hệ số cố định / hệ số tự do (`_cons = 2.739634`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nNhận định A SAI vì nhầm lẫn giữa hệ số xác định (`R-squared = 0.3649`) và hệ số cố định / hệ số tự do (`_cons = 2.739634`). Trong bảng Stata `regress`, hệ số cố định (b₀, tung độ gốc) luôn nằm ở hàng `_cons` cột `Coef.`, bằng `2.739634`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (Đúng nên không chọn): `R-squared = 0.3649` chính là hệ số xác định (R²), cho biết 36,49% sự biến thiên của `SGPT1` được giải thích bởi `SGOT`.\n- C (Đúng nên không chọn): Biến phụ thuộc là `SGPT1`, biến độc lập là `SGOT`, `_cons = 2.739634` và `Coef.(SGOT) = 0.0118413`, nên phương trình hồi quy đúng là `SGPT1 = 2.739634 + 0.0118413 * SGOT`.\n- D (Đúng nên không chọn): `Coef.(SGOT) = +0.0118413 > 0` (tương quan thuận), `P>|t| = 0.000 < 0.01` và `Prob > F = 0.0000 < 0.01` (95% CI `[0.0094; 0.0143]` không chứa 0), nên có tương quan tuyến tính thuận có ý nghĩa thống kê với độ tin cậy 99%.\n- Lưu ý: A chỉ đúng nếu thay cụm từ 'Hệ số cố định' bằng 'Hệ số xác định' hoặc thay số `0,3649` bằng `2,739634`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 ghi nhầm ký hiệu phương trình `y = b0x + b1` (đã hiệu đính về chuẩn y = b₀ + b₁ x theo giáo trình ĐHYHN) và khuyết 3 phương án B, C, D. Đã phục dựng đầy đủ 3 nhận định đúng B, C, D bám sát bảng `regress` gốc; đáp án sai cần chọn là A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_45",
      "num": 45,
      "part": "Phần IV",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 45 (K118 ISSR • Câu 2). Cho bảng kết quả Stata (`tab giaidoan dangu, col`) giữa giai đoạn bệnh (`giaidoan`: hàng `giai doan a`, `b`, `c`) và dạng u (`dangu`: cột `sui`, `loet`, `tham nhie`, `Total`), mỗi ô gồm [Freq | Col %]:\n- giai doan a: sui 7 (12.96%), loet 3 (12.50%), tham nhie 1 (50.00%), Total 11 (13.75%)\n- giai doan b: sui 23 (42.59%), loet 8 (33.33%), tham nhie 0 (0.00%), Total 31 (38.75%)\n- giai doan c: sui 24 (44.44%), loet 13 (54.17%), tham nhie 1 (50.00%), Total 38 (47.50%)\n- Total: sui 54 (100.00%), loet 24 (100.00%), tham nhie 2 (100.00%), Total 80 (100.00%)\nTỉ lệ 33,33% trong bảng có ý nghĩa là gì?",
      "options": [
        "A. Là tỉ lệ bệnh nhân giai đoạn b có u dạng loét",
        "B. Là tỉ lệ u dạng loét của bệnh nhân giai đoạn b",
        "C. Là tỉ lệ bệnh nhân ở giai đoạn b của nhóm u dạng loét",
        "D. Là tỉ lệ bệnh nhân giai đoạn b có u dạng loét trong tổng số 80 bệnh nhân nghiên cứu"
      ],
      "correct_idx": 2,
      "ans": "C. Là tỉ lệ bệnh nhân ở giai đoạn b của nhóm u dạng loét",
      "hint": "Gợi ý: Quan sát hàng `Total` ở đáy bảng thấy các cột `sui`, `loet`, `tham nhie` đều có tổng là `100.00%` -> đây là phần trăm theo cột (`col`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuan sát hàng `Total` ở đáy bảng thấy các cột `sui`, `loet`, `tham nhie` đều có tổng là `100.00%` -> đây là phần trăm theo cột (`col`). Tại ô giao giữa hàng `giai doan b` và cột `loet`, ta có 8 / 24 = 33,33%. Vì mẫu số là 24 (tổng số bệnh nhân thuộc nhóm u dạng loét), nên 33,33% là tỉ lệ bệnh nhân ở giai đoạn b trong (của) nhóm u dạng loét.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A: Diễn đạt mơ hồ/thiếu mẫu số (dễ hiểu thành tỉ lệ trên tổng mẫu hoặc trong nhóm giai đoạn b), không chỉ rõ mẫu số là nhóm u dạng loét.\n- B: Sai mẫu số! 'Tỉ lệ u dạng loét của bệnh nhân giai đoạn b' có mẫu số là tổng hàng giai đoạn b (31 BN), tương ứng `Row %` = 8/31 = 25,81%, chỉ đúng khi bảng dùng tùy chọn `, row`.\n- D: Sai mẫu số! Tỉ lệ trên tổng 80 bệnh nhân là phần trăm ô (`cell %`) = 8/80 = 10,00%, chỉ đúng khi bảng dùng tùy chọn `, cell`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 khuyết phương án D và tô vàng C (chính xác). Đã phục dựng phương án nhiễu D (mô tả `% cell` trên tổng 80 BN) để đủ 4 phương án A–D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_46",
      "num": 46,
      "part": "Phần IV",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 46 (K118 ISSR • Câu 3). Toán tử nào sau đây KHÔNG phải là toán tử logic trong Stata?",
      "options": [
        "A. ~",
        "B. &",
        "C. |",
        "D. ~="
      ],
      "correct_idx": 3,
      "ans": "D. ~=",
      "hint": "Gợi ý: Trong Stata, chỉ có 3 phép toán tử logic (Logical operators): `&` (AND - và), `|` (OR - hoặc), và `~` hay `!` (NOT - phủ định).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, chỉ có 3 phép toán tử logic (Logical operators): `&` (AND - và), `|` (OR - hoặc), và `~` hay `!` (NOT - phủ định). Kí hiệu `~=` (tương đương `!=`, nghĩa là 'khác') thuộc nhóm toán tử quan hệ/so sánh (Relational operators), không phải toán tử logic.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`~`): Là toán tử logic PHỦ ĐỊNH (NOT).\n- B (`&`): Là toán tử logic VÀ (AND).\n- C (`|`): Là toán tử logic HOẶC (OR).\n- Cả A, B, C chỉ là đáp án đúng nếu câu hỏi yêu cầu chọn toán tử logic.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 đã đủ 4 phương án và tô vàng đúng D. Giữ nguyên và chuẩn hóa giải thích.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_47",
      "num": 47,
      "part": "Phần IV",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 47 (K118 ISSR • Câu 4). Tính tỉ lệ bệnh nhân có cổ chướng (`cochuong`) ở đối tượng nam trên 60 tuổi hoặc nữ trên 55 tuổi (biết biến `gioi` có kiểu dữ liệu `STRING1`, nam: \"1\", nữ: \"0\"; biến `tuoi` kiểu số). Câu lệnh Stata nào sau đây là ĐÚNG?",
      "options": [
        "A. tab cochuong if (gioi == 1 & tuoi > 60) | (gioi == 0 & tuoi > 55)",
        "B. tab cochuong if (gioi == 1 & tuoi > 60) & (gioi == 0 & tuoi > 55)",
        "C. tab cochuong if (gioi == \"1\" & tuoi > 60) | (gioi == \"0\" & tuoi > 55)",
        "D. tab cochuong if (gioi == \"1\" & tuoi > 60) & (gioi == \"0\" & tuoi > 55)"
      ],
      "correct_idx": 2,
      "ans": "C. tab cochuong if (gioi == \"1\" & tuoi > 60) | (gioi == \"0\" & tuoi > 55)",
      "hint": "Gợi ý: Trong Stata, khi so sánh với biến có kiểu dữ liệu chuỗi ký tự (`string` / `str1` / `STRING1`), giá trị so sánh BẮT BUỘC phải đặt trong dấu ngoặc kép `\"\"` (`gioi == \"1\"`, `gioi == \"0\"`); nếu bỏ ngoặc kép Stata sẽ báo…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, khi so sánh với biến có kiểu dữ liệu chuỗi ký tự (`string` / `str1` / `STRING1`), giá trị so sánh BẮT BUỘC phải đặt trong dấu ngoặc kép `\"\"` (`gioi == \"1\"`, `gioi == \"0\"`); nếu bỏ ngoặc kép Stata sẽ báo lỗi `type mismatch` (không khớp kiểu dữ liệu). Ngoài ra, điều kiện 'nam trên 60 tuổi hoặc nữ trên 55 tuổi' phải nối 2 cụm bằng toán tử logic HOẶC (`|`), còn trong mỗi cụm dùng VÀ (`&`). Do đó C là đáp án duy nhất đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A: Sai vì `gioi` là biến kiểu `STRING1` nhưng lại viết `gioi == 1` và `gioi == 0` không có ngoặc kép (gây lỗi `type mismatch` trong Stata). A chỉ đúng khi biến `gioi` có kiểu dữ liệu số (`Numeric`/`byte`/`int`).\n- B: Sai cả 2 lỗi: thiếu ngoặc kép cho biến chuỗi `gioi` và dùng sai toán tử `&` ở giữa (một người không thể đồng thời vừa là nam vừa là nữ, kết quả ra 0 quan sát).\n- D: Đúng ngoặc kép cho biến chuỗi nhưng sai toán tử nối giữa 2 cụm (`&` thay vì `|`), nên luôn cho tập rỗng (0 quan sát).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH QUAN TRỌNG: File gốc ISSR K118 tô vàng NHẦM phương án A (không có dấu ngoặc kép quanh giá trị của biến chuỗi `STRING1`) và khuyết phương án D. Đã đính chính đáp án đúng thành C, chuẩn hóa dấu ngoặc kép thẳng `\"\"` và phục dựng phương án nhiễu D.",
      "is_trap": true,
      "trap_note": "Đính chính tô vàng sai trong ISSR K118: `gioi` kiểu `STRING1` bắt buộc có ngoặc kép `\"1\"`, `\"0\"`; không có ngoặc kép sẽ báo lỗi `type mismatch`."
    },
    {
      "id": "q_48",
      "num": 48,
      "part": "Phần IV",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 48 (K118 ISSR • Câu 5). Muốn tìm tỷ lệ xuất huyết (`xhuyet`) ở nhóm nam và nữ (`gioi`) trong Stata thì dùng câu lệnh nào sau đây?",
      "options": [
        "A. Tab xhuyet gioi, row",
        "B. tab xhuyet gioi, col",
        "C. tab gioi xhuyet, row",
        "D. Cả B và C đều đúng"
      ],
      "correct_idx": 3,
      "ans": "D. Cả B và C đều đúng",
      "hint": "Gợi ý: Muốn tính tỷ lệ xuất huyết ở nhóm nam và nữ, mẫu số (100%) phải là tổng số bệnh nhân của từng nhóm giới tính (`gioi`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nMuốn tính tỷ lệ xuất huyết ở nhóm nam và nữ, mẫu số (100%) phải là tổng số bệnh nhân của từng nhóm giới tính (`gioi`). Trong Stata có 2 cách viết hoàn toàn tương đương:\n1) Đặt `gioi` làm biến cột (`tab xhuyet gioi`) rồi lấy phần trăm theo cột (`, col`) -> phương án B.\n2) Đặt `gioi` làm biến hàng (`tab gioi xhuyet`) rồi lấy phần trăm theo hàng (`, row`) -> phương án C.\nCả hai lệnh đều viết thường chuẩn cú pháp Stata (`tab`) và cho ra đúng tỉ lệ xuất huyết trong nhóm nam và nhóm nữ, nên D (Cả B và C đều đúng) là đáp án chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`Tab xhuyet gioi, row`): Sai 2 lỗi nghiêm trọng: (1) Stata phân biệt chữ hoa/chữ thường nên lệnh `Tab` viết hoa chữ T sẽ báo lỗi `unrecognized command: Tab` (phải viết thường `tab`); (2) dùng `, row` khi `xhuyet` ở hàng sẽ lấy mẫu số theo `xhuyet` (tính tỉ lệ nam/nữ trong nhóm xuất huyết), không phải tỉ lệ xuất huyết theo giới.\n- B và C: Đều là các câu lệnh đúng riêng lẻ, nhưng chưa đầy đủ nếu chọn một trong hai khi cả hai đều đúng (đáp án tổng hợp là D).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nFile gốc ISSR K118 có phương án D là 'Không dùng được lệnh' nhưng lại tô vàng đồng thời CẢ B và C vì cả hai câu lệnh đều hoàn toàn đúng! Để tương thích với chuẩn trắc nghiệm 1 đáp án duy nhất (Anki/Quiz) mà vẫn giữ nguyên kiến thức cả hai cách viết lệnh, đã chuẩn hóa phương án D thành 'Cả B và C đều đúng' và chốt đáp án duy nhất là D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_49",
      "num": 49,
      "part": "Phần IV",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 49 (K118 ISSR • Câu 6). Cho bảng kết quả Stata giữa giới tính (`gioi`: hàng `nu`, `nam`) và điều trị đái tháo đường (`dtdtd`: cột `Ko thuong`, `co thuong`, `Total`), mỗi ô có 3 dòng [Freq | Row % | Col %]:\n- nu: Ko thuong [87 | 69.05 | 76.99]; co thuong [39 | 30.95 | 82.98]; Total [126 | 100.00 | 78.75]\n- nam: Ko thuong [26 | 76.47 | 23.01]; co thuong [8 | 23.53 | 17.02]; Total [34 | 100.00 | 21.25]\n- Total: Ko thuong [113 | 70.63 | 100.00]; co thuong [47 | 29.38 | 100.00]; Total [160 | 100.00 | 100.00]\nCâu lệnh nào đã được sử dụng để tạo ra bảng trên?",
      "options": [
        "A. tab gioi dtdtd, row col",
        "B. tab dtdtd gioi, row col",
        "C. tab gioi dtdtd, row cell",
        "D. tab dtdtd gioi"
      ],
      "correct_idx": 0,
      "ans": "A. tab gioi dtdtd, row col",
      "hint": "Gợi ý: Trong bảng chéo Stata `tab <biến_hàng> <biến_cột>, <tùy_chọn>`: - Biến hàng là `gioi` (gồm `nu`, `nam`), biến cột là `dtdtd` (gồm `Ko thuong`, `co thuong`) -> phải viết `tab gioi dtdtd`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng chéo Stata `tab <biến_hàng> <biến_cột>, <tùy_chọn>`:\n- Biến hàng là `gioi` (gồm `nu`, `nam`), biến cột là `dtdtd` (gồm `Ko thuong`, `co thuong`) -> phải viết `tab gioi dtdtd`.\n- Mỗi ô có 3 dòng: dòng 1 là tần số (87, 39), dòng 2 cộng theo hàng = 100.00% (`69.05 + 30.95 = 100.00`) nên có tùy chọn `row`, dòng 3 cộng theo cột = 100.00% (`76.99 + 23.01 = 100.00`) nên có tùy chọn `col`.\nVậy câu lệnh chính xác là `tab gioi dtdtd, row col`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`tab dtdtd gioi, row col`): Sai thứ tự biến (sẽ đưa `dtdtd` làm hàng và `gioi` làm cột). Đúng khi `Ko thuong`/`co thuong` nằm ở hàng.\n- C (`tab gioi dtdtd, row cell`): Sai tùy chọn dòng 3; nếu là `cell` thì ô đầu tiên phải là 87/160 = 54,38% chứ không phải 87/113 = 76,99%.\n- D (`tab dtdtd gioi`): Sai cả thứ tự biến lẫn thiếu hoàn toàn tùy chọn `row col` (chỉ in tần số đơn thuần, mỗi ô 1 dòng).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 (Câu 7 trong file gốc) đã đủ 4 phương án và tô vàng đúng A. Chuẩn hóa mô tả bảng số liệu cho luyện tập độc lập.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_50",
      "num": 50,
      "part": "Phần IV",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 50 (K118 ISSR • Câu 7). Cho bảng kết quả hồi quy tuyến tính `regress sgpt sgot` (phương trình đường thẳng y = b₀ + b₁ x):\nNumber of obs = 160 | F(1, 158) = 122.80 | Prob > F = 0.0000 | R-squared = 0.4373 | Adj R-squared = 0.4338 | Root MSE = 18.407\nBiến phụ thuộc `sgpt`:\n- sgot: Coef. = .5411323 | Std. Err. = .0488328 | t = 11.08 | P>|t| = 0.000 | 95% CI: [.4446831, .6375815]\n- _cons: Coef. = 9.875869 | Std. Err. = 2.207235 | t = 4.47 | P>|t| = 0.000 | 95% CI: [5.516377, 14.23536]\nCác đáp án sau đều đúng, TRỪ:",
      "options": [
        "A. Phương trình đường thẳng: sgot = 9.875869 + 0.5411323 * sgpt",
        "B. Khoảng tin cậy 95% của beta-1 là 0.4446831 – 0.6375815",
        "C. Hệ số xác định R² = 0.4373",
        "D. Có tương quan giữa sgpt và sgot với độ tin cậy 99%"
      ],
      "correct_idx": 0,
      "ans": "A. Phương trình đường thẳng: sgot = 9.875869 + 0.5411323 * sgpt",
      "hint": "Gợi ý: Nhận định A SAI vì đảo ngược biến phụ thuộc Y và biến độc lập X.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nNhận định A SAI vì đảo ngược biến phụ thuộc Y và biến độc lập X. Trong bảng kết quả `regress`, biến đứng ở góc trên bên trái (`sgpt`) là biến phụ thuộc Y, còn biến liệt kê ở dòng dưới (`sgot`) là biến độc lập X. Do đó phương trình hồi quy đúng phải là: `sgpt = 9.875869 + 0.5411323 * sgot`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (Đúng nên không chọn): Đọc trực tiếp dòng `sgot` cột `[95% Conf. Interval]` là `[0.4446831; 0.6375815]`.\n- C (Đúng nên không chọn): Đọc trực tiếp dòng `R-squared = 0.4373` ở góc trên bên phải bảng ANOVA.\n- D (Đúng nên không chọn): Vì `Prob > F = 0.0000 < 0.01` và `P>|t| = 0.000 < 0.01`, có mối tương quan tuyến tính có ý nghĩa thống kê giữa `sgpt` và `sgot` ở mức ý nghĩa α = 0.01 (độ tin cậy 99%).\n- Lưu ý: A chỉ đúng nếu bảng kết quả đến từ lệnh `regress sgot sgpt` (tức `sgot` nằm ở góc trên bên trái bảng).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 (Câu 8 trong file gốc) tô vàng đúng A; có lỗi đánh máy lặp số ở phương án B (`0.63758156375815`) và lỗi gõ `b0b0` ở đề bài -> đã làm sạch thành `0.6375815` và giữ nguyên đáp án A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_51",
      "num": 51,
      "part": "Phần IV",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 51 (K118 ISSR • Câu 8). Muốn tạo biến mới `maxchld` tính giá trị cholesterol lớn nhất của các ngày trước điều trị (`chld0`), sau điều trị 30 ngày (`chld30`), 40 ngày (`chld40`), 60 ngày (`chld60`), ta dùng câu lệnh Stata nào?",
      "options": [
        "A. gen maxchld = rowmin(chld0 chld30 chld40 chld60)",
        "B. egen maxchld = rowmax(chld0 chld30 chld40 chld60)",
        "C. egen maxchld = sdmean(chld0 chld30 chld40 chld60)",
        "D. egen maxchld = median(chld0 chld30 chld40 chld60)"
      ],
      "correct_idx": 1,
      "ans": "B. egen maxchld = rowmax(chld0 chld30 chld40 chld60)",
      "hint": "Gợi ý: Để tính giá trị lớn nhất theo từng hàng (từng bệnh nhân) qua nhiều biến trong Stata, ta phải dùng lệnh `egen` (extended generate) kèm tên biến mới và hàm `rowmax()`, cú pháp: `egen <tên_biến_mới> = rowmax(varlist)`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể tính giá trị lớn nhất theo từng hàng (từng bệnh nhân) qua nhiều biến trong Stata, ta phải dùng lệnh `egen` (extended generate) kèm tên biến mới và hàm `rowmax()`, cú pháp: `egen <tên_biến_mới> = rowmax(varlist)`. Cụ thể ở đây là `egen maxchld = rowmax(chld0 chld30 chld40 chld60)`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`gen maxchld = rowmin(...)`): Sai cả 2 điểm: `rowmin()` thuộc lệnh `egen` (không dùng với `gen`) và `rowmin()` tính giá trị nhỏ nhất, không phải lớn nhất. Chỉ dùng `egen minchld = rowmin(...)` khi tìm cholesterol thấp nhất.\n- C (`egen maxchld = sdmean(...)`): Sai vì không tồn tại hàm `sdmean()` trong Stata (trung bình theo hàng là `rowmean()`, độ lệch chuẩn theo hàng là `rowsd()`).\n- D (`egen maxchld = median(...)`): Sai vì hàm `median(x)` chỉ nhận 1 biến duy nhất để tính trung vị theo cột (không tính theo hàng nhiều biến; trung vị theo hàng là `rowmedian()`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH CÚ PHÁP: Trong file gốc ISSR K118 (Câu 10), cả 4 phương án đều bị chép thiếu tên biến mới sau `gen`/`egen` (ví dụ B gốc viết `egen = rowmax (chld0 chld30 chld40 chld60)` — chạy trong Stata sẽ báo lỗi cú pháp!). Đã bổ sung tên biến mới `maxchld` chuẩn xác (`egen maxchld = rowmax(...)`) cho cả 4 phương án và giữ đáp án B.",
      "is_trap": true,
      "trap_note": "Đính chính cú pháp đề gốc ISSR K118: lệnh `egen`/`gen` bắt buộc có tên biến mới trước dấu `=` (`egen maxchld = rowmax(...)`)."
    },
    {
      "id": "q_52",
      "num": 52,
      "part": "Phần IV",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 52 (K118 ISSR • Câu 9). Cho bảng kết quả Stata (`tab tha gioi, expect row col chi2 exact`) khảo sát tăng huyết áp (`tha`: hàng `co`, `khong`) theo giới tính (`gioi`: cột `nu`, `nam`), mỗi ô gồm [Freq | Expected | Row % | Col %]:\n- tha = co: nu [13 | 13.06 | 23.64% | 34.21%]; nam [42 | 41.94 | 76.36% | 34.43%]; Total [55 | 55.00 | 100.00% | 34.38%]\n- tha = khong: nu [25 | 24.94 | 23.81% | 65.79%]; nam [80 | 80.06 | 76.19% | 65.57%]; Total [105 | 105.00 | 100.00% | 65.63%]\n- Total: nu [38 | 38.00 | 23.75% | 100.00%]; nam [122 | 122.00 | 76.25% | 100.00%]; Total [160 | 160.00 | 100.00% | 100.00%]\n- Pearson chi2(1) = 0.0006, Pr = 0.9805 | Fisher's exact = 1.000\nChọn đáp án ĐÚNG NHẤT:",
      "options": [
        "A. Tỉ lệ tăng huyết áp ở nữ là 23,64%",
        "B. Tỉ lệ tăng huyết áp ở nam là 76,36%",
        "C. Tỉ lệ tăng huyết áp ở nam và nữ là như nhau với p = 0,9805",
        "D. Tỉ lệ tăng huyết áp ở nam và nữ là như nhau với p = 1,000"
      ],
      "correct_idx": 2,
      "ans": "C. Tỉ lệ tăng huyết áp ở nam và nữ là như nhau với p = 0,9805",
      "hint": "Gợi ý: Kiểm tra điều kiện áp dụng kiểm định Chi bình phương cho bảng 2x2: tất cả 4 ô đều có tần số lý thuyết (`Expected`) ≥ 5 (nhỏ nhất là 13,06) và tổng mẫu N = 160 > 40.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nKiểm tra điều kiện áp dụng kiểm định Chi bình phương cho bảng 2x2: tất cả 4 ô đều có tần số lý thuyết (`Expected`) ≥ 5 (nhỏ nhất là 13,06) và tổng mẫu N = 160 > 40. Do đó ta bắt buộc đọc giá trị p của Pearson chi2 (`Pr = 0.9805`), không đọc `Fisher's exact` (`1.000`). Vì `p = 0.9805 > 0.05`, ta kết luận tỉ lệ tăng huyết áp ở nam (34,43%) và nữ (34,21%) là như nhau (không khác biệt có ý nghĩa thống kê).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`23,64%`): Sai vì nhầm `Row %` với `Col %`! `23,64%` (13/55) là tỉ lệ nữ trong nhóm có tăng huyết áp, còn tỉ lệ tăng huyết áp ở nữ phải là `Col %` = 13/38 = 34,21%.\n- B (`76,36%`): Sai tương tự A — `76,36%` (42/55) là tỉ lệ nam trong nhóm có tăng huyết áp (phần bù của 23,64% trong hàng `tha = co`), còn tỉ lệ tăng huyết áp ở nam là 42/122 = 34,43%.\n- D (`p = 1,000`): Sai vì đọc nhầm giá trị của `Fisher's exact` trong khi mọi tần số lý thuyết đều ≥ 5. D chỉ đúng khi bảng 2x2 có ít nhất 1 ô có tần số lý thuyết < 5 (lúc đó bắt buộc dùng Fisher's exact).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nFile gốc ISSR K118 (Câu 11) bị mất ảnh bảng số liệu và ghi `p = 0,9xxxx` ở phương án C. Đã phục dựng bảng số liệu 2x2 khớp toán học chính xác 100% với các con số trong đề (Row % = 23,64% và 76,36% từ 13/55 và 42/55; mọi tần số lý thuyết đều >= 5; Pearson chi2 Pr = 0,9805; Fisher's exact = 1,000) để minh họa trọn vẹn bẫy chọn Chi2 vs Fisher và Row % vs Col %, chốt đáp án C.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_53",
      "num": 53,
      "part": "Phần IV",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 53 (K118 ISSR • Câu 10). So sánh kích thước u ở bệnh nhân có dạng u sùi (`sui`) và u loét (`loet`) với kiểm định 1 phía, thu được 3 bảng Stata:\n1) Variance ratio test (`sdtest`): sui (Obs=54, Mean=6.861111, SD=2.529853, 95% CI [6.170594, 7.551628]); loet (Obs=24, Mean=4.666667, SD=1.785611, 95% CI [3.912669, 5.420664]). `f = 2.0073`, `df = 53, 23`; `Ha: ratio != 1 -> 2*Pr(F > f) = 0.0698`.\n2) Two-sample t test with equal variances: `diff = mean(sui) - mean(loet) = 2.194444`, `t = 3.8393`, `df = 76`; `Ha: diff < 0 -> Pr(T < t) = 0.9999`; `Ha: diff != 0 -> Pr(|T| > |t|) = 0.0003`; `Ha: diff > 0 -> Pr(T > t) = 0.0001`.\n3) Two-sample t test with unequal variances: `t = 4.3769`, `df = 61.2047`; `Ha: diff < 0 -> Pr(T < t) = 1.0000`; `Ha: diff != 0 -> Pr(|T| > |t|) = 0.0000`; `Ha: diff > 0 -> Pr(T > t) = 0.0000`.\nNhận xét nào sau đây là ĐÚNG?",
      "options": [
        "A. Kích thước u sùi lớn hơn u loét với p = 0,0001",
        "B. Với giá trị 95% tin cậy của kích thước u loét từ 3,912669 đến 5,420664 nên kích thước u loét lớn hơn",
        "C. Kích thước u sùi lớn hơn u loét với p = 0,0000",
        "D. Kích thước u sùi và u loét như nhau với p = 0,0003"
      ],
      "correct_idx": 0,
      "ans": "A. Kích thước u sùi lớn hơn u loét với p = 0,0001",
      "hint": "Gợi ý: - Bước 1 (Kiểm định phương sai `sdtest`): Cột giữa kiểm định 2 phía `Ha: ratio != 1` cho `2*Pr(F > f) = 0.0698 > 0.05` -> phương sai kích thước u của 2 nhóm như nhau -> chọn bảng Two-sample t test with equal variances.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\n- Bước 1 (Kiểm định phương sai `sdtest`): Cột giữa kiểm định 2 phía `Ha: ratio != 1` cho `2*Pr(F > f) = 0.0698 > 0.05` -> phương sai kích thước u của 2 nhóm như nhau -> chọn bảng Two-sample t test with equal variances.\n- Bước 2 (Đọc t-test 1 phía): Vì `diff = mean(sui) - mean(loet) = +2.194 > 0`, để kiểm định kích thước u sùi lớn hơn u loét (`Ha: diff > 0`), ta đọc cột bên phải `Pr(T > t) = 0.0001 < 0.05` -> kết luận kích thước u sùi lớn hơn u loét có ý nghĩa thống kê với p = 0,0001.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B: Sai hoàn toàn vì 95% CI của u loét `[3.91; 5.42]` hoàn toàn thấp hơn 95% CI của u sùi `[6.17; 7.55]`, chứng tỏ u loét NHỎ hơn chứ không phải lớn hơn.\n- C (`p = 0,0000`): Sai vì đọc nhầm bảng `unequal variances`. Chỉ đọc bảng này nếu kiểm định 2 phía của `sdtest` có `p < 0.05` (lưu ý bẫy hay gặp: nhiều người nhìn nhầm cột 1 phía `Pr(F > f) = 0.0349 < 0.05` của `sdtest`, nhưng kiểm định đồng nhất phương sai luôn phải đọc 2 phía `0.0698`!).\n- D (`như nhau với p = 0,0003`): Sai cả 2 điểm: `p = 0.0003` là kiểm định 2 phía (đề hỏi 1 phía), và `0.0003 < 0.05` là khác nhau chứ không phải như nhau.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 (Câu 12 trong file gốc) đã đủ 4 phương án và tô vàng đúng A. Chuẩn hóa số liệu trình bày và giữ đáp án A.",
      "is_trap": true,
      "trap_note": "Bẫy `sdtest` (p 2 phía = 0,0698 > 0,05) vs ttest equal/unequal variances: cột 1 phía của sdtest là 0,0349 < 0,05 nhưng kiểm định phương sai LUÔN đọc 2 phía (`0,0698`) → chọn `equal variances` (p = 0,0001)."
    },
    {
      "id": "q_54",
      "num": 54,
      "part": "Phần IV",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 54 (K118 ISSR • Câu 11). Cho bảng kết quả `tabstat` chỉ số bạch cầu ở 4 thời điểm (`bcaud0`, `bcaud30`, `bcaud40`, `bcaud60`):\n- bcaud0 (N=96): mean = 7.395625, sd = 1.223882, skewness = 0.3000943, kurtosis = 3.572875\n- bcaud30 (N=96): mean = 7.513646, sd = 1.107943, skewness = 0.0998772, kurtosis = 2.695194\n- bcaud40 (N=96): mean = 7.484688, sd = 1.099071, skewness = 0.008523, kurtosis = 2.798395\n- bcaud60 (N=64): mean = 7.459375, sd = 1.404175, skewness = -0.2838813, kurtosis = 1.961002\nChọn đáp án ĐÚNG:",
      "options": [
        "A. Đồ thị bạch cầu ban đầu lệch phải và bẹt",
        "B. Đồ thị bạch cầu sau 60 ngày điều trị lệch trái và nhọn",
        "C. Đồ thị bạch cầu sau 30 ngày điều trị lệch phải và bẹt",
        "D. Đồ thị bạch cầu sau 40 ngày điều trị lệch trái và nhọn"
      ],
      "correct_idx": 2,
      "ans": "C. Đồ thị bạch cầu sau 30 ngày điều trị lệch phải và bẹt",
      "hint": "Gợi ý: Theo quy ước của Stata (phân bố chuẩn có `skewness = 0`, `kurtosis = 3`): - `skewness > 0`: lệch phải; `skewness < 0`: lệch trái.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo quy ước của Stata (phân bố chuẩn có `skewness = 0`, `kurtosis = 3`):\n- `skewness > 0`: lệch phải; `skewness < 0`: lệch trái.\n- `kurtosis > 3`: nhọn; `kurtosis < 3`: bẹt.\nTại thời điểm sau 30 ngày điều trị (`bcaud30`), ta có `skewness = +0.0998772 > 0` (lệch phải) và `kurtosis = 2.695194 < 3` (bẹt). Vậy phương án C hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`bcaud0`): Sai độ nhọn vì `skewness = +0.300 > 0` (lệch phải) nhưng `kurtosis = 3.573 > 3` (nhọn, không phải bẹt).\n- B (`bcaud60`): Sai độ nhọn vì `skewness = -0.284 < 0` (lệch trái) nhưng `kurtosis = 1.961 < 3` (bẹt, không phải nhọn).\n- D (`bcaud40`): Sai cả hai đặc điểm vì `skewness = +0.0085 > 0` (lệch phải) và `kurtosis = 2.798 < 3` (bẹt).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 (Câu 13 trong file gốc) đã đủ 4 phương án và tô vàng đúng C (sửa lỗi đánh máy 'ban 09đầu' ở A thành 'ban đầu').",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_55",
      "num": 55,
      "part": "Phần IV",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 55 (K118 ISSR • Câu 12). Cho bảng kết quả Stata thống kê biến `tuoi` theo biến `cochuong`:\ncochuong | Summary of tuoi: Mean | Std. Dev. | Freq.\n- khong: Mean = 5.315493 | Std. Dev. = 3.8173906 | Freq. = 71\n- co: Mean = 7.359375 | Std. Dev. = 4.3240408 | Freq. = 32\n- Total: Mean = 5.9504854 | Std. Dev. = 4.0726701 | Freq. = 103\nDùng câu lệnh Stata nào để thu được bảng kết quả trên?",
      "options": [
        "A. tab cochuong, sum(tuoi)",
        "B. tab cochuong tuoi",
        "C. tab cochuong, sum tuoi",
        "D. tab tuoi, sum cochuong"
      ],
      "correct_idx": 0,
      "ans": "A. tab cochuong, sum(tuoi)",
      "hint": "Gợi ý: Để tóm tắt các tham số mô tả (`Mean`, `Std.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể tóm tắt các tham số mô tả (`Mean`, `Std. Dev.`, `Freq.`) của biến định lượng `tuoi` theo từng phân nhóm của biến định tính `cochuong`, cú pháp chuẩn của lệnh `tabulate` trong Stata là `tab <biến_định_tính>, sum(<biến_định_lượng>)`, bắt buộc có cặp dấu ngoặc đơn bao quanh biến định lượng trong tùy chọn `sum()`. Do đó `tab cochuong, sum(tuoi)` là đáp án chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`tab cochuong tuoi`): Sai vì đây là bảng chéo tần số 2 chiều giữa `cochuong` và từng giá trị `tuoi`, không tính trung bình và độ lệch chuẩn.\n- C (`tab cochuong, sum tuoi`): Sai cú pháp vì thiếu cặp ngoặc đơn `()` của tùy chọn `sum(tuoi)` (Stata sẽ báo lỗi `option sum() required` hoặc `invalid syntax`).\n- D (`tab tuoi, sum cochuong`): Sai cả 2 lỗi: đảo ngược biến định tính/định lượng và thiếu ngoặc đơn ở `sum()`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 (Câu 14 trong file gốc) đã đủ 4 phương án và tô vàng đúng A. Giữ nguyên và chuẩn hóa giải thích.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_56",
      "num": 56,
      "part": "Phần IV",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 56 (K118 ISSR • Câu 13). Đếm số bệnh nhân có dạng u sùi (`dangu`; 1: u sùi), vị trí u trực tràng (`vitriu`; 5: trực tràng), và đã di căn (`dican`; 1: di căn, 0: chưa di căn). Biết các biến đều có kiểu dữ liệu số (Numeric). Câu lệnh Stata nào sau đây là ĐÚNG?",
      "options": [
        "A. count dangu == 1 & vitriu = 5 & dican == 1",
        "B. count if dangu = \"1\" & vitriu = \"5\" & dican = \"1\"",
        "C. count if dangu == 1 & vitriu == 5 & dican == 1",
        "D. count if dangu == 1 and vitriu == 5 and dican == 1"
      ],
      "correct_idx": 2,
      "ans": "C. count if dangu == 1 & vitriu == 5 & dican == 1",
      "hint": "Gợi ý: Cú pháp chuẩn của lệnh đếm theo điều kiện trong Stata là `count if <điều_kiện>`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của lệnh đếm theo điều kiện trong Stata là `count if <điều_kiện>`. Trong mệnh đề `if`, phép so sánh bằng dùng 2 dấu bằng `==`, kết hợp điều kiện 'và' dùng toán tử `&`, và giá trị số (Numeric) KHÔNG đặt trong dấu ngoặc kép. Vì vậy C (`count if dangu == 1 & vitriu == 5 & dican == 1`) hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A: Sai 2 lỗi: thiếu từ khóa `if` sau `count` và dùng 1 dấu bằng `=` ở `vitriu = 5`.\n- B: Sai 2 lỗi: dùng 1 dấu bằng `=` thay vì `==` và đặt các mã số trong ngoặc kép `\"\"` (chỉ dùng ngoặc kép khi biến có kiểu chuỗi `string`, và vẫn phải dùng `==`).\n- D: Sai vì dùng từ khóa `and` thay cho toán tử logic `&` của Stata.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 (Câu 15 trong file gốc) chỉ có 3 phương án A, B, C và tô vàng đúng C. Đã chuẩn hóa ngoặc kép thẳng ở B và phục dựng phương án nhiễu D (lỗi dùng `and` thay vì `&`) để đủ 4 phương án A–D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_57",
      "num": 57,
      "part": "Phần IV",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 57 (K118 ISSR • Câu 14). Cho bảng kết quả Stata thống kê biến `TUOI` theo biến `GIOI` (nhãn `Gioi Tinh`):\nGioi Tinh | Summary of TUOI: Mean | Std. Dev. | Freq.\n- nu: Mean = 66.730159 | Std. Dev. = 12.564975 | Freq. = 126\n- nam: Mean = 71.352941 | Std. Dev. = 11.964296 | Freq. = 34\n- Total: Mean = 67.7125 | Std. Dev. = 12.546962 | Freq. = 160\nCâu lệnh Stata nào sau đây tạo ra đúng bảng kết quả trên (lưu ý tên biến trong bộ số liệu viết in hoa)?",
      "options": [
        "A. tab GIOI, sum(TUOI)",
        "B. tab gioi, sum(tuoi)",
        "C. tab TUOI, sum(GIOI)",
        "D. sum TUOI, tab(GIOI)"
      ],
      "correct_idx": 0,
      "ans": "A. tab GIOI, sum(TUOI)",
      "hint": "Gợi ý: Stata phân biệt nghiêm ngặt chữ hoa và chữ thường (case-sensitive) đối với cả tên lệnh lẫn tên biến: tên lệnh (`tab`, `sum`) luôn phải viết thường, còn tên biến phải khớp chính xác từng ký tự in hoa/thường như trong…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nStata phân biệt nghiêm ngặt chữ hoa và chữ thường (case-sensitive) đối với cả tên lệnh lẫn tên biến: tên lệnh (`tab`, `sum`) luôn phải viết thường, còn tên biến phải khớp chính xác từng ký tự in hoa/thường như trong bộ dữ liệu (`GIOI`, `TUOI` — thấy rõ qua tiêu đề `Summary of TUOI`). Do đó câu lệnh chính xác là `tab GIOI, sum(TUOI)`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`tab gioi, sum(tuoi)`): Sai vì gõ chữ thường `gioi`, `tuoi` trong khi tên biến thực tế viết in hoa `GIOI`, `TUOI` (Stata sẽ báo lỗi `variable gioi not found`). Chỉ đúng khi bộ dữ liệu đặt tên biến bằng chữ thường.\n- C (`tab TUOI, sum(GIOI)`): Sai vì đảo ngược biến phân nhóm (`GIOI`) và biến định lượng tính trung bình (`TUOI`).\n- D (`sum TUOI, tab(GIOI)`): Sai cú pháp vì lệnh `sum` không có tùy chọn `tab()`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K118 (Câu 16 trong file gốc) chỉ chụp ảnh kết quả `. tab GIOI, sum( TUOI)` và ghi chú 'đề hỏi câu lệnh này luôn', không có 4 phương án. Đã phục dựng đầy đủ 4 phương án A, B, C, D nhấn mạnh quy tắc phân biệt chữ hoa/chữ thường (case-sensitive) trong Stata và chốt đáp án A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_58",
      "num": 58,
      "part": "Phần IV",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 58 (K118 ISSR • Câu 15). Cho bảng phân bố tần số `tab ceasau` (Total = 42 bệnh nhân):\n- Các giá trị < 1: .23 (Freq=1, Cum.=2.38%); .3 (1, 4.76%); .34 (1, 7.14%); .37 (1, 9.52%); .4 (1, 11.90%); .41 (1, 14.29%); .7 (2, 19.05%); .75 (1, 21.43%); .8 (1, 23.81%)\n- Giá trị = 1.2: Freq = 6, Percent = 14.29%, Cum. = 38.10%\n- Giá trị = 1.5: Freq = 2, Percent = 4.76%, Cum. = 50.00%\n- Giá trị = 3.8: Freq = 1, Percent = 2.38%, Cum. = 92.86%\n- Các giá trị > 4: 4.35 (Freq=1, 2.38%, Cum.=95.24%); 4.5 (1, 2.38%, 97.62%); 4.7 (1, 2.38%, 100.00%)\nChọn nhận định ĐÚNG:",
      "options": [
        "A. Tỷ lệ ceasau lớn hơn 4 là 9,52%",
        "B. Tỷ lệ ceasau nhỏ hơn 1 là 23,11%",
        "C. Số người có ceasau = 1,2 chiếm 6%",
        "D. Tỷ lệ bệnh nhân có ceasau từ 1,5 trở xuống là 50,00%"
      ],
      "correct_idx": 3,
      "ans": "D. Tỷ lệ bệnh nhân có ceasau từ 1,5 trở xuống là 50,00%",
      "hint": "Gợi ý: Cột `Cum.` (Cumulative percentage - phần trăm cộng dồn) tại mỗi giá trị x cho biết tỉ lệ phần trăm bệnh nhân có giá trị ≤ x.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCột `Cum.` (Cumulative percentage - phần trăm cộng dồn) tại mỗi giá trị x cho biết tỉ lệ phần trăm bệnh nhân có giá trị ≤ x. Tra trực tiếp bảng gốc tại dòng `ceasau = 1.5`, ta thấy `Cum. = 50.00%` (tức đúng 21/42 bệnh nhân có `ceasau` ≤ 1,5). Vì vậy phương án D hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`> 4 là 9,52%`): Sai! Các giá trị lớn hơn 4 gồm `4.35`, `4.5`, `4.7` (tổng 3 BN) -> tỉ lệ đúng là 3/42 = 7,14% (hoặc lấy 100% - 92,86% = 7,14%, trong đó 92,86% là `Cum.` tại 3,8). Con số 9,52% là của 4 bệnh nhân (tính nhầm thêm cả 3,8 hoặc đọc nhầm `Cum.` tại 0,37).\n- B (`< 1 là 23,11%`): Sai số đọc! Giá trị lớn nhất nhỏ hơn 1 trong bảng là `0.8`, có `Cum. = 23,81%` (10/42), không phải 23,11%.\n- C (`= 1,2 chiếm 6%`): Sai vì nhầm giữa tần số (`Freq. = 6` người) và phần trăm (`Percent = 6/42 = 14,29%`). C chỉ đúng nếu sửa thành 'có 6 người có ceasau = 1,2' hoặc 'chiếm 14,29%'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH QUAN TRỌNG: Trong file gốc ISSR K118 (Câu 17), chỉ có 3 phương án A, B, C và CẢ 3 ĐỀU SAI so với bảng `tab ceasau` gốc (A sai vì >4 là 7,14%; B sai vì <1 là 23,81%; C sai vì 6 là tần số Freq chứ không phải %, đúng phải là 14,29%). Đã chỉ rõ toàn bộ lỗi sai và phục dựng phương án D đúng trích trực tiếp từ dòng `1.5 | Cum. = 50.00%` của bảng gốc.",
      "is_trap": true,
      "trap_note": "Đính chính lỗi đề gốc ISSR K118: cả 3 phương án A/B/C gốc đều sai số liệu (tỉ lệ `>4` là 7,14%; `<1` là 23,81%; `1,2` là Freq=6 = 14,29%); đáp án đúng đọc từ `Cum. = 50,00%` tại `1,5`."
    },
    {
      "id": "q_59",
      "num": 59,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 59 (K119 ISSR • Câu 1). Ký hiệu/hàm nào sau đây thuộc nhóm toán tử/phép toán số học trong Stata?",
      "options": [
        "A. &",
        "B. sqrt",
        "C. <=",
        "D. ~="
      ],
      "correct_idx": 1,
      "ans": "B. sqrt",
      "hint": "Gợi ý: Trong Stata, `sqrt(x)` là hàm số học dùng để tính căn bậc hai của một giá trị số (`sqrt(9) = 3`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, `sqrt(x)` là hàm số học dùng để tính căn bậc hai của một giá trị số (`sqrt(9) = 3`). Dù về mặt phân loại chặt chẽ, toán tử số học gồm 5 ký hiệu `+` (cộng), `-` (trừ), `*` (nhân), `/` (chia), `^` (lũy thừa) còn `sqrt` là hàm toán học, trong bối cảnh 4 lựa chọn trắc nghiệm của đề ĐHYHN thì 3 phương án còn lại đều là toán tử logic hoặc quan hệ, nên `sqrt` là đáp án duy nhất thuộc nhóm số học.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`&`): Sai vì `&` là toán tử logic \"VÀ\" (AND), dùng để kết hợp đồng thời nhiều điều kiện (đúng khi đề hỏi toán tử logic).\n- C (`<=`): Sai vì `<=` là toán tử quan hệ \"nhỏ hơn hoặc bằng\" (đúng khi đề hỏi toán tử quan hệ/so sánh).\n- D (`~=`): Sai vì `~=` là toán tử quan hệ \"khác\" (tương đương `!=` trong Stata; đúng khi đề hỏi toán tử quan hệ/so sánh hoặc hỏi ký hiệu \"khác\" trong Stata).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (B. sqrt): Giữ nguyên đáp án B theo logic loại trừ của đề thi, đồng thời làm rõ bản chất kỹ thuật trong Stata — các toán tử số học (arithmetic operators) chuẩn gồm `+`, `-`, `*`, `/`, `^`; còn `sqrt()` thực chất là hàm số học/toán học (mathematical function, tính căn bậc hai). Tuy nhiên, trong 4 phương án (`&` là toán tử logic, `<=` và `~=` là toán tử quan hệ), chỉ có `sqrt` thuộc nhóm số học nên B là phương án đúng nhất.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_60",
      "num": 60,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 60 (K119 ISSR • Câu 2). Để xem các thông số thống kê mô tả của biến tuổi (`tuoi`) ở nhóm bệnh nhân nam (biến `gioi`, kiểu chuỗi `string`, mã hóa: `\"1\"` là Nam, `\"2\"` là Nữ), ta dùng câu lệnh Stata nào sau đây?",
      "options": [
        "A. sum tuoi if gioi == \"1\"",
        "B. sum tuoi, gioi = 1",
        "C. sum tuoi, gioi == 1",
        "D. sum tuoi if gioi == 1"
      ],
      "correct_idx": 0,
      "ans": "A. sum tuoi if gioi == \"1\"",
      "hint": "Gợi ý: Lệnh `sum` (viết tắt của `summarize`) dùng để tính các tham số mô tả (Obs, Mean, Std.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `sum` (viết tắt của `summarize`) dùng để tính các tham số mô tả (Obs, Mean, Std. Dev., Min, Max) của biến định lượng `tuoi`. Để lọc theo điều kiện, Stata dùng từ khóa `if` (không dùng dấu phẩy `,`) và toán tử so sánh bằng `==`. Vì biến `gioi` có kiểu chuỗi (`string`), giá trị `1` bắt buộc phải đặt trong cặp dấu ngoặc kép thẳng `\"1\"`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`sum tuoi, gioi = 1`): Sai 3 lỗi: đặt điều kiện sau dấu phẩy `,` (vùng dành cho `options`), dùng dấu gán `=` thay vì `==`, và thiếu dấu ngoặc kép cho biến chuỗi. Không bao giờ đúng trong Stata.\n- C (`sum tuoi, gioi == 1`): Sai vì dùng dấu phẩy `,` thay cho `if` và thiếu dấu ngoặc kép quanh `1`. Không bao giờ đúng.\n- D (`sum tuoi if gioi == 1`): Sai với đề bài này vì `gioi` là biến `string` (Stata sẽ báo lỗi `type mismatch`). Sẽ đúng nếu biến `gioi` được mã hóa ở kiểu số (`numeric`, ví dụ `byte`/`int`: 1 Nam, 2 Nữ).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (A): Đúng về logic điều kiện nhưng đề review ISSR K119 bị 2 lỗi gõ do sinh viên soạn trên Word: (1) viết hoa chữ `Sum` trong khi Stata phân biệt chữ hoa/chữ thường (lệnh chuẩn bắt buộc viết thường là `sum` hoặc `summarize`); (2) dùng dấu ngoặc kép cong `“1”` thay vì ngoặc kép thẳng `\"1\"`. Đã chuẩn hóa lại thành `sum tuoi if gioi == \"1\"`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_61",
      "num": 61,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 61 (K119 ISSR • Câu 3). Để liệt kê (`list`) họ tên và nơi ở của 100 bản ghi đầu tiên sống ở Hà Nội (biến `hoten`, kiểu `string`; biến `diaphuong`, kiểu `string` gồm các giá trị `\"ha noi\"`, `\"thai binh\"`...), câu lệnh Stata chuẩn nào sau đây là đúng?",
      "options": [
        "A. list hoten diaphuong if diaphuong = ha noi in 1/100",
        "B. list hoten diaphuong if diaphuong == ha noi in 1/100",
        "C. list hoten diaphuong if diaphuong == \"ha noi\" in 1/100",
        "D. list hoten diaphuong if diaphuong = \"ha noi\" in 1/100"
      ],
      "correct_idx": 2,
      "ans": "C. list hoten diaphuong if diaphuong == \"ha noi\" in 1/100",
      "hint": "Gợi ý: Cú pháp chuẩn của lệnh hiển thị dữ liệu trong Stata là `list [varlist] [if] [in]`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của lệnh hiển thị dữ liệu trong Stata là `list [varlist] [if] [in]`. Ở đây: (1) viết thường `list`; (2) liệt kê hai biến `hoten diaphuong`; (3) lọc điều kiện bằng `if` với toán tử so sánh `==` và đặt giá trị chuỗi `\"ha noi\"` trong dấu ngoặc kép thẳng vì `diaphuong` là biến `string`; (4) giới hạn 100 bản ghi đầu tiên bằng `in 1/100` (lưu ý: `in 1/100` lọc trong 100 quan sát đầu của bộ dữ liệu).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`... if diaphuong = ha noi ...`): Sai 2 lỗi: dùng dấu gán `=` thay vì `==` và thiếu dấu ngoặc kép quanh chuỗi `ha noi`. Không bao giờ đúng.\n- B (`... if diaphuong == ha noi ...`): Sai vì `ha noi` là giá trị chuỗi nên không thể viết trần (Stata sẽ hiểu nhầm là tên biến và báo lỗi cú pháp vì có dấu cách). Chỉ đúng cấu trúc không ngoặc kép nếu biến `diaphuong` là kiểu số (ví dụ `if diaphuong == 1`).\n- D (`... if diaphuong = \"ha noi\" ...`): Sai vì dùng một dấu bằng `=` (toán tử gán) thay vì hai dấu bằng `==` (toán tử so sánh) trong mệnh đề `if`. Dấu `=` chỉ dùng khi gán giá trị (như `replace diaphuong = \"ha noi\"`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (C): Đề gốc ISSR K119 hỏi \"100 người đầu tiên sống ở hà nội\" nhưng CẢ 4 phương án trong đề review đều thiếu mệnh đề phạm vi `in 1/100`, đồng thời bị viết hoa sai thành `List` (Stata phân biệt hoa/thường, phải viết thường `list`) và dùng ngoặc kép cong `“ha noi”`. Đã chuẩn hóa chữ thường `list`, ngoặc kép thẳng `\"ha noi\"` và phục dựng đầy đủ `in 1/100` -> chuẩn là `list hoten diaphuong if diaphuong == \"ha noi\" in 1/100`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_62",
      "num": 62,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 62 (K119 ISSR • Câu 4). Để tạo biến điểm cuối kỳ Tin học (`diemcuoiky`) được tính bằng điểm cao nhất trong 3 lần thi (`dieml1`, `dieml2`, `dieml3`) của từng sinh viên, câu lệnh Stata nào sau đây đúng?",
      "options": [
        "A. gen diemcuoiky = rowmax(dieml1 dieml2 dieml3)",
        "B. recode diemcuoiky = rowmax(dieml1 dieml2 dieml3)",
        "C. egen diemcuoiky = rowmax(dieml1 dieml2 dieml3)",
        "D. egen diemcuoiky = max(dieml1 dieml2 dieml3)"
      ],
      "correct_idx": 2,
      "ans": "C. egen diemcuoiky = rowmax(dieml1 dieml2 dieml3)",
      "hint": "Gợi ý: Để tạo một biến mới tính toán theo hàng ngang (qua nhiều biến trên cùng một bản ghi/cá thể), Stata cung cấp lệnh tạo biến mở rộng `egen` (extended generate) kết hợp họ hàm `row*`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể tạo một biến mới tính toán theo hàng ngang (qua nhiều biến trên cùng một bản ghi/cá thể), Stata cung cấp lệnh tạo biến mở rộng `egen` (extended generate) kết hợp họ hàm `row*`. Cụ thể, `egen diemcuoiky = rowmax(dieml1 dieml2 dieml3)` sẽ lấy giá trị lớn nhất trong 3 cột điểm của từng sinh viên (và tự động bỏ qua giá trị khuyết nếu có).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`gen diemcuoiky = rowmax(...)`): Sai vì lệnh `gen` (generate) không hỗ trợ hàm `rowmax()`; nếu muốn dùng `gen`, phải viết `gen diemcuoiky = max(dieml1, dieml2, dieml3)` có dấu phẩy ngăn cách các đối số.\n- B (`recode diemcuoiky = rowmax(...)`): Sai hoàn toàn cú pháp; `recode` chỉ dùng để mã hóa lại các giá trị/khoảng giá trị của một biến có sẵn (ví dụ `recode tuoi (min/59=1) (60/max=2)`).\n- D (`egen diemcuoiky = max(dieml1 dieml2 dieml3)`): Sai vì hàm `max()` của `egen` chỉ nhận 1 biểu thức/biến duy nhất để tìm giá trị lớn nhất theo cột (toàn bộ bộ dữ liệu), sẽ báo lỗi khi truyền 3 biến cách nhau bởi dấu cách. Sẽ đúng khi tìm giá trị lớn nhất của 1 biến duy nhất trong cả lớp, ví dụ `egen max_l1 = max(dieml1)`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (C): Đúng hoàn toàn. Chuẩn hóa bỏ khoảng trắng thừa giữa tên hàm và dấu ngoặc mở (`rowmax(...)`) theo chuẩn cú pháp Stata.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_63",
      "num": 63,
      "part": "Phần V",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 63 (K119 ISSR • Câu 5). Cho bảng kết quả kiểm định Stata gồm các cột `Variable`, `Obs`, `Mean`, `Std. Err.`, `Std. Dev.`, `[95% Conf. Interval]`, kèm giá trị thống kê `t`, bậc tự do (`degrees of freedom`) và 3 giả thuyết đối (`Ha: mean < ...`, `Ha: mean != ...`, `Ha: mean > ...`). Ta dùng lệnh nào sau đây để thu được bảng đó?",
      "options": [
        "A. sdtest",
        "B. sktest",
        "C. oneway",
        "D. ttest"
      ],
      "correct_idx": 3,
      "ans": "D. ttest",
      "hint": "Gợi ý: Lệnh `ttest` trong Stata thực hiện kiểm định t (Student's t-test) dùng để so sánh giá trị trung bình của một biến định lượng phân bố chuẩn (so sánh 1 trung bình với hằng số, so sánh 2 trung bình độc lập, hoặc so sán…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `ttest` trong Stata thực hiện kiểm định t (Student's t-test) dùng để so sánh giá trị trung bình của một biến định lượng phân bố chuẩn (so sánh 1 trung bình với hằng số, so sánh 2 trung bình độc lập, hoặc so sánh 2 trung bình ghép cặp). Đặc trưng nhận diện bảng `ttest` là cột `Mean`, `Std. Err.`, `Std. Dev.`, `[95% Conf. Interval]`, thống kê `t`, `degrees of freedom` và 3 dòng p-value ứng với `Pr(T < t)`, `Pr(|T| > |t|)`, `Pr(T > t)`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`sdtest`): Sai; lệnh này dùng để kiểm định so sánh phương sai/độ lệch chuẩn (bảng xuất hiện `ratio = sd(1)/sd(2)`, thống kê `f` hoặc `c` và `Pr(F < f)`). Đúng khi bảng là Variance ratio test.\n- B (`sktest`): Sai; lệnh này kiểm định phân bố chuẩn dựa trên độ lệch (Skewness) và độ nhọn (Kurtosis), bảng gồm các cột `Pr(Skewness)`, `Pr(Kurtosis)`, `adj chi2(2)`, `Prob>chi2`. Đúng khi đề cho bảng kiểm định tính chuẩn.\n- C (`oneway`): Sai; lệnh này thực hiện phân tích phương sai một yếu tố (ANOVA) so sánh trung bình của từ 3 nhóm trở lên, bảng gồm các cột `Source (Between/Within groups)`, `SS`, `df`, `MS`, `F`, `Prob > F` và kiểm định Bartlett. Đúng khi bảng là bảng ANOVA.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (D. Ttest): Đề review ISSR K119 bị khuyết ảnh chụp bảng kết quả (tương tự bảng One-sample/Two-sample t-test ở Câu 25) và viết hoa chữ cái đầu cả 4 lệnh (`Sdtest`, `Sktest`, `Oneway`, `Ttest`). Đã bổ sung mô tả đặc trưng bảng `ttest` chuẩn để luyện thi độc lập và chuẩn hóa chữ thường theo đúng cú pháp Stata.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_64",
      "num": 64,
      "part": "Phần V",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 64 (K119 ISSR • Câu 6). Cho bảng kết quả hồi quy tuyến tính (`regress SGPT1 SGOT`): Number of obs = 160; F(1, 158) = 90.79; Prob > F = 0.0000; R-squared = 0.3649; Adj R-squared = 0.3609; Root MSE = 0.46845. Bảng hệ số: `SGOT`: Coef. = 0.0118413, Std. Err. = 0.0012427, t = 9.53, P>|t| = 0.000, 95% CI [0.0093868, 0.0142959]; `_cons`: Coef. = 2.739634, Std. Err. = 0.0561721, t = 48.77, P>|t| = 0.000, 95% CI [2.628689, 2.850579]. Hỏi hệ số xác định của mô hình là bao nhiêu?",
      "options": [
        "A. 0.0000",
        "B. 0.3649",
        "C. 0.3609",
        "D. 0.46845"
      ],
      "correct_idx": 1,
      "ans": "B. 0.3649",
      "hint": "Gợi ý: Trong bảng kết quả `regress` của Stata, hệ số xác định (coefficient of determination, ký hiệu R²) được hiển thị ở dòng `R-squared` = 0.3649.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng kết quả `regress` của Stata, hệ số xác định (coefficient of determination, ký hiệu R²) được hiển thị ở dòng `R-squared` = 0.3649. Giá trị này cho biết 36,49% sự biến thiên của biến phụ thuộc `SGPT1` được giải thích bởi biến độc lập `SGOT` thông qua mô hình hồi quy tuyến tính đơn.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`0.0000`): Sai vì đây là giá trị `Prob > F` (p-value kiểm định F cho toàn mô hình hồi quy) và `P>|t|` của hệ số hồi quy. Đúng nếu đề hỏi p-value kiểm định ý nghĩa thống kê của mô hình hoặc hệ số góc.\n- C (`0.3609`): Sai vì đây là `Adj R-squared` (hệ số xác định hiệu chỉnh theo số biến độc lập và cỡ mẫu). Đúng nếu đề hỏi \"hệ số xác định hiệu chỉnh\".\n- D (`0.46845`): Sai vì đây là `Root MSE` (căn bậc hai của sai số bình phương trung bình / độ lệch chuẩn của phần dư). Đúng nếu đề hỏi Root MSE.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (B. 0.3649): Chính xác hoàn toàn, khớp 100% với dòng `R-squared = 0.3649` trong ảnh bảng Stata gốc. Đã tích hợp đầy đủ số liệu bảng vào `clean_question`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_65",
      "num": 65,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 65 (K119 ISSR • Câu 7). Đếm số bệnh nhân có u dạng sùi (`dangu`: `1` = sùi, `2` = loét, `3` = thâm nhiễm), ở vị trí đại tràng xích ma (`vitriu`: `1` = đại tràng phải, `2` = đại tràng ngang, `3` = đại tràng xuống, `4` = đại tràng xích ma, `5` = trực tràng), và đã di căn (`dican`: `1` = có, `0` = không). Câu lệnh Stata nào sau đây đúng?",
      "options": [
        "A. count if dangu==1 & vitriu==5 & dican!=0",
        "B. count if dangu=1 & vitriu=5 & dican=1",
        "C. count if dangu==1 and vitriu==5 and dican==1",
        "D. count if dangu==1 & vitriu==4 & dican==1"
      ],
      "correct_idx": 3,
      "ans": "D. count if dangu==1 & vitriu==4 & dican==1",
      "hint": "Gợi ý: Để đếm số bản ghi thỏa mãn đồng thời 3 điều kiện trên các biến kiểu số (`numeric`), ta dùng cú pháp `count if <điều kiện>`: (1) u dạng sùi: `dangu==1`; (2) vị trí đại tràng xích ma: `vitriu==4`; (3) đã di căn: `dica…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể đếm số bản ghi thỏa mãn đồng thời 3 điều kiện trên các biến kiểu số (`numeric`), ta dùng cú pháp `count if <điều kiện>`: (1) u dạng sùi: `dangu==1`; (2) vị trí đại tràng xích ma: `vitriu==4`; (3) đã di căn: `dican==1`. Các điều kiện \"và\" được nối với nhau bằng toán tử logic `&` và phép so sánh bằng dùng `==`. Do đó `count if dangu==1 & vitriu==4 & dican==1` là lệnh duy nhất thỏa mãn đúng yêu cầu đề bài.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`count if dangu==1 & vitriu==5 & dican!=0`): Sai về mặt lâm sàng/đề bài vì `vitriu==5` là trực tràng, không phải đại tràng xích ma (`4`). Ngoài ra `dican!=0` có thể lấy nhầm giá trị missing `.` nếu dữ liệu có ô trống. Phương án A chỉ đúng nếu đề hỏi vị trí u ở trực tràng (và biến `dican` không có missing).\n- B (`count if dangu=1 & vitriu=5 & dican=1`): Sai cả cú pháp (dùng dấu gán `=` thay vì `==` trong mệnh đề `if`) lẫn sai vị trí u (`vitriu=5`). Không bao giờ chạy được trong Stata.\n- C (`count if dangu==1 and vitriu==5 and dican==1`): Sai cú pháp vì Stata không dùng từ khóa `and` (phải dùng `&`) và sai vị trí u (`vitriu==5`). Không bao giờ chạy được trong Stata.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN LỖI NGHIÊM TRỌNG CỦA ISSR K119! Đề hỏi rõ vị trí đại tràng xích ma (`dt xichma = 4`), nhưng bản ISSR K119 lại in đậm sai phương án A chứa `vitriu==5` (vị trí trực tràng — do copy nhầm đáp án từ đề review K118 hỏi \"ở trực tràng\"). Đồng thời, phương án D trong đề gốc ISSR là phương án duy nhất đúng `vitriu==4` nhưng lại bị gõ thiếu từ khóa `if` (`count dangu==1 & vitriu==4 & dican==1`). Đã sửa lỗi thiếu `if` ở phương án D thành `count if dangu==1 & vitriu==4 & dican==1` và chốt đáp án chuẩn là D.",
      "is_trap": true,
      "trap_note": "Đính chính lỗi nghiêm trọng ISSR K119: đề hỏi đại tràng xích ma (`vitriu == 4`) nhưng tài liệu gốc in đậm nhầm phương án chứa `vitriu == 5` (trực tràng), đồng thời phương án đúng lại gõ thiếu từ khóa `if`."
    },
    {
      "id": "q_66",
      "num": 66,
      "part": "Phần V",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 66 (K119 ISSR • Câu 8). Để tính tỷ lệ tăng huyết áp (biến `tha`, `1`: không, `2`: có) của 2 nhóm nam và nữ (biến `gioi`, `1`: nam, `2`: nữ), ta thực hiện câu lệnh Stata nào sau đây?",
      "options": [
        "A. tab tha gioi, row",
        "B. tab gioi tha, row",
        "C. tab gioi tha, col",
        "D. Không tính được"
      ],
      "correct_idx": 1,
      "ans": "B. tab gioi tha, row",
      "hint": "Gợi ý: Trong lệnh bảng chéo 2 chiều `tab <biến_hàng> <biến_cột>, <tùy_chọn>`, muốn tính tỷ lệ bệnh trong từng nhóm giới (nam, nữ) thì mẫu số phải là tổng số người của nhóm nam (100%) và tổng số người của nhóm nữ (100%).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh bảng chéo 2 chiều `tab <biến_hàng> <biến_cột>, <tùy_chọn>`, muốn tính tỷ lệ bệnh trong từng nhóm giới (nam, nữ) thì mẫu số phải là tổng số người của nhóm nam (100%) và tổng số người của nhóm nữ (100%). Khi đặt `gioi` ở biến hàng và `tha` ở biến cột (`tab gioi tha`), mỗi hàng tương ứng với một giới nên phải chọn tỷ lệ theo hàng (`row`) -> `tab gioi tha, row`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`tab tha gioi, row`): Sai vì `tha` ở hàng và tùy chọn `row` sẽ tính tỷ lệ nam/nữ trong nhóm có THA và nhóm không THA (mẫu số là nhóm THA). Sẽ đúng nếu đề hỏi \"tỷ lệ nam và nữ trong nhóm có THA và không THA\", hoặc đổi thành `tab tha gioi, col`.\n- C (`tab gioi tha, col`): Sai vì `tha` ở cột và tùy chọn `col` cũng tính tỷ lệ nam/nữ theo từng cột THA (tổng mỗi cột THA = 100%). Sẽ đúng nếu đề hỏi tỷ lệ nam/nữ trong nhóm bệnh nhân có THA.\n- D (`Không tính được`): Sai vì hoàn toàn tính trực tiếp được bằng lệnh `tab` với tùy chọn `row` hoặc `col` phù hợp.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 không in đậm đáp án. Kiểm định chuẩn Stata: muốn tính tỷ lệ THA của 2 nhóm nam và nữ (tổng mỗi nhóm giới = 100%) thì cả `tab gioi tha, row` và `tab tha gioi, col` đều đúng; trong 4 phương án chỉ có `tab gioi tha, row` -> chốt chắc chắn B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_67",
      "num": 67,
      "part": "Phần V",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 67 (K119 ISSR • Câu 9). Cho bảng kết quả kiểm định so sánh phương sai (`sdtest`) của một biến định lượng giữa 2 nhóm giới tính (nam và nữ). Các kết luận sau đây đều đúng, TRỪ:",
      "options": [
        "A. Phương sai hai nhóm như nhau với độ tin cậy 95%, dựa vào giá trị p kiểm định 1 phía (`Pr(F < f)` hoặc `Pr(F > f)`)",
        "B. Phương sai hai nhóm như nhau với độ tin cậy 95%, dựa vào giá trị p kiểm định 2 phía (`2*Pr(F < f)` hoặc `2*Pr(F > f)`)",
        "C. Giá trị trung bình ± độ lệch chuẩn của từng nhóm (đọc từ cột `Mean` và `Std. Dev.`)",
        "D. Số bệnh nhân nam trong mẫu nghiên cứu (đọc từ cột `Obs`)"
      ],
      "correct_idx": 0,
      "ans": "A. Phương sai hai nhóm như nhau với độ tin cậy 95%, dựa vào giá trị p kiểm định 1 phía (`Pr(F < f)` hoặc `Pr(F > f)`)",
      "hint": "Gợi ý: Trong lệnh `sdtest` (Variance ratio test), giả thuyết không là H₀: ratio = sd_1/sd_2 = 1.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh `sdtest` (Variance ratio test), giả thuyết không là H₀: ratio = sd_1/sd_2 = 1. Khi kết luận phương sai hai nhóm \"như nhau\" hay \"khác nhau\" (nhằm quyết định chọn `ttest` phương sai bằng nhau hay `unequal`), ta phải dùng kiểm định 2 phía ứng với giả thuyết đối Ha: ratio ≠ 1 (đọc cột giữa `2*Pr(F < f)` hoặc `2*Pr(F > f)`). Dùng p-value kiểm định 1 phía để kết luận \"phương sai như nhau\" là sai bản chất thống kê, nên A là đáp án cần chọn cho câu hỏi \"TRỪ\".\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (dùng p kiểm định 2 phía): Đây là nhận định ĐÚNG về mặt thống kê (nếu p_{2 phía} > 0.05 thì chưa đủ cơ sở bác bỏ H₀, coi phương sai như nhau). Chỉ sai nếu câu hỏi là tìm phương án đúng và giá trị p nhỏ hơn 0.05.\n- C (trung bình ± độ lệch chuẩn): Nhận định ĐÚNG vì bảng `sdtest` hiển thị đầy đủ `Mean` và `Std. Dev.` của từng nhóm (chỉ sai nếu đọc nhầm `Std. Err.` thành `Std. Dev.`).\n- D (số bệnh nhân nam): Nhận định ĐÚNG vì bảng `sdtest` hiển thị rõ cỡ mẫu từng nhóm ở cột `Obs`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (A): Chính xác hoàn toàn. Đề review ISSR K119 ghi khái quát không kèm ảnh bảng số cụ thể; đã giữ nguyên bản chất kiểm định và diễn đạt rõ ràng để có thể ôn tập độc lập.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_68",
      "num": 68,
      "part": "Phần V",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 68 (K119 ISSR • Câu 10). Khi so sánh tỷ lệ trên bảng 2x2 đã có tần số thực nghiệm và tần số lý thuyết, trong đó có 1 ô có tần số lý thuyết nhỏ hơn 5, câu lệnh Stata nào sau đây dùng để so sánh tỷ lệ?",
      "options": [
        "A. tab <bien1> <bien2>, col exact",
        "B. tab <bien1> <bien2>, col chi2",
        "C. tab <bien1> <bien2>, row chi2",
        "D. tab <bien1> <bien2>, col expected"
      ],
      "correct_idx": 0,
      "ans": "A. tab <bien1> <bien2>, col exact",
      "hint": "Gợi ý: Với bảng chéo 2x2 (gồm 4 ô), điều kiện áp dụng kiểm định Khi bình phương (`chi2`) là không có ô nào có tần số lý thuyết (expected frequency) < 5 (vì chỉ cần 1 ô < 5 đã chiếm 1/4 = 25% > 20%).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVới bảng chéo 2x2 (gồm 4 ô), điều kiện áp dụng kiểm định Khi bình phương (`chi2`) là không có ô nào có tần số lý thuyết (expected frequency) < 5 (vì chỉ cần 1 ô < 5 đã chiếm 1/4 = 25% > 20%). Khi có 1 ô tần số lý thuyết < 5, bắt buộc phải dùng kiểm định chính xác Fisher (Fisher's exact test) bằng tùy chọn `exact` trong lệnh `tab` -> `tab ..., col exact`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`tab ..., col chi2`): Sai vì vi phạm điều kiện áp dụng test χ² (có ô tần số lý thuyết < 5). Sẽ đúng khi tất cả 4 ô của bảng 2x2 đều có tần số lý thuyết ≥ 5.\n- C (`tab ..., row chi2`): Sai tương tự B vì vẫn dùng kiểm định `chi2` thay vì `exact`. Sẽ đúng khi tất cả các ô có tần số lý thuyết ≥ 5 và muốn hiển thị phần trăm theo hàng.\n- D (`tab ..., col expected`): Sai vì tùy chọn `expected` chỉ hiển thị tần số lý thuyết trong từng ô chứ không thực hiện kiểm định thống kê ra giá trị p-value. Đúng khi đề chỉ yêu cầu in bảng có tần số lý thuyết để kiểm tra điều kiện chọn test.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 không in đậm đáp án và bị khuyết phương án C, D (`C. ...`). Đã phục dựng đầy đủ phương án C và D theo đúng bẫy thường gặp trong đề thi ĐHYHN và chốt đáp án chuẩn A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_69",
      "num": 69,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 69 (K119 ISSR • Câu 11). Để hiển thị danh sách các bệnh nhân có nơi ở tại Hà Nội (biến `diaphuong`, kiểu `string`) trong 100 bản ghi đầu tiên của bộ dữ liệu, câu lệnh Stata nào sau đây đúng?",
      "options": [
        "A. list <bien> if diaphuong == \"ha noi\" in 1/100",
        "B. list <bien> if diaphuong = \"ha noi\" in 1/100",
        "C. list <bien> in 1/100 if diaphuong == ha noi",
        "D. list <bien> if diaphuong == \"ha noi\", in 1/100"
      ],
      "correct_idx": 0,
      "ans": "A. list <bien> if diaphuong == \"ha noi\" in 1/100",
      "hint": "Gợi ý: Cú pháp chuẩn của lệnh `list` trong Stata là `list [varlist] [if] [in]`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của lệnh `list` trong Stata là `list [varlist] [if] [in]`. Phương án A đảm bảo đủ 4 quy tắc: (1) tên lệnh viết thường `list`; (2) so sánh bằng trong `if` dùng hai dấu bằng `==`; (3) giá trị chuỗi `\"ha noi\"` đặt trong dấu ngoặc kép thẳng vì `diaphuong` kiểu `string`; (4) phạm vi 100 bản ghi đầu tiên viết `in 1/100` có dấu cách sau `in` và không có dấu phẩy ngăn cách.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`list ... if diaphuong = \"ha noi\" in 1/100`): Sai vì dùng dấu gán `=` thay vì toán tử so sánh `==` trong mệnh đề `if`.\n- C (`list ... in 1/100 if diaphuong == ha noi`): Sai vì thiếu dấu ngoặc kép quanh chuỗi `\"ha noi\"` (dù vị trí `in 1/100` đặt trước `if` là hợp lệ trong Stata).\n- D (`list ... if diaphuong == \"ha noi\", in 1/100`): Sai vì đặt `in 1/100` sau dấu phẩy `,` (phần sau dấu phẩy chỉ dùng cho `options` như `clean`, `noobs`, `sep(0)`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 không in đậm đáp án, khuyết phương án D, đồng thời mắc 2 lỗi gõ ở phương án A: viết hoa chữ `List` (Stata phải viết thường `list`) và viết dính `in1/100` thiếu dấu cách (chuẩn là `in 1/100`). Đã sửa chuẩn hóa chữ thường `list`, tách khoảng trắng `in 1/100`, phục dựng phương án nhiễu D (đặt sai dấu phẩy trước `in`) và chốt đáp án A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_70",
      "num": 70,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 70 (K119 ISSR • Câu 12). Với biến `gioi` kiểu số (`numeric`, mã hóa `0`: nam, `1`: nữ), mệnh đề điều kiện `if` nào sau đây là SAI cú pháp trong Stata?",
      "options": [
        "A. if gioi == 1",
        "B. if gioi ~= 0",
        "C. if gioi != 0",
        "D. if gioi = 1"
      ],
      "correct_idx": 3,
      "ans": "D. if gioi = 1",
      "hint": "Gợi ý: Trong Stata, dấu bằng đơn `=` là toán tử gán (chỉ dùng trong các lệnh tạo/gán giá trị như `gen x = 1`, `replace x = 2`, hoặc gán hằng số trong `ttest x = 55`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, dấu bằng đơn `=` là toán tử gán (chỉ dùng trong các lệnh tạo/gán giá trị như `gen x = 1`, `replace x = 2`, hoặc gán hằng số trong `ttest x = 55`). Trong biểu thức điều kiện `if`, phép kiểm tra bằng bắt buộc phải dùng hai dấu bằng `==`; nếu viết `if gioi = 1`, Stata sẽ báo lỗi cú pháp (`=exp not allowed`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`... if gioi == 1`): Đúng cú pháp Stata để chọn nhóm có `gioi` bằng 1 (nữ).\n- B (`... if gioi ~= 0`): Đúng cú pháp Stata; `~=` là toán tử quan hệ \"khác\" (tương đương `!=`), chọn các bản ghi có `gioi` khác 0.\n- C (`... if gioi != 0`): Đúng cú pháp Stata; `!=` cũng là toán tử quan hệ \"khác\" hoàn toàn tương đương `~=` trong Stata.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 không in đậm đáp án. Kiểm định chuẩn cú pháp Stata: cả `~=`, `!=` đều là toán tử \"khác\" hợp lệ, `==` là so sánh bằng, còn `=` là toán tử gán không được dùng trong `if` -> chốt chắc chắn D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_71",
      "num": 71,
      "part": "Phần V",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 71 (K119 ISSR • Câu 13). Cho bảng chéo giữa cổ chướng (`cochuong`, biến hàng: `khong`, `co`) và phù (`phu`, biến cột: `khong`, `co`) thực hiện bằng lệnh `tab cochuong phu, row col cell` (bộ số liệu `viemgan.dta`, N = 103: hàng `khong` cổ chướng có 68 không phù và 3 phù, tổng = 71; hàng `co` cổ chướng có 24 không phù và 8 phù, tổng = 32; tại ô `cochuong = khong, phu = co` hiển thị Freq = 3, row% = 4.23, col% = 27.27, cell% = 2.91). Hỏi giá trị 4.23% là gì?",
      "options": [
        "A. Tỷ lệ bệnh nhân bị phù của nhóm không bị cổ chướng",
        "B. Tỷ lệ bệnh nhân vừa cổ chướng vừa phù trong toàn bộ mẫu",
        "C. Tỷ lệ bệnh nhân không phù của nhóm bị cổ chướng",
        "D. Tỷ lệ bệnh nhân không cổ chướng của nhóm bị phù"
      ],
      "correct_idx": 0,
      "ans": "A. Tỷ lệ bệnh nhân bị phù của nhóm không bị cổ chướng",
      "hint": "Gợi ý: Trong bảng `tab cochuong phu, row col cell`, mỗi ô hiển thị 4 dòng theo đúng thứ tự quy ước của Stata (ghi trong hộp `Key`): (1) Tần số (`Frequency`), (2) Tỷ lệ theo hàng (`row percentage`), (3) Tỷ lệ theo cột (`col…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng `tab cochuong phu, row col cell`, mỗi ô hiển thị 4 dòng theo đúng thứ tự quy ước của Stata (ghi trong hộp `Key`): (1) Tần số (`Frequency`), (2) Tỷ lệ theo hàng (`row percentage`), (3) Tỷ lệ theo cột (`column percentage`), (4) Tỷ lệ toàn bảng (`cell percentage`). Tại ô (`cochuong = khong`, `phu = co`), có 3 bệnh nhân bị phù trên tổng số 71 bệnh nhân không cổ chướng, nên tỷ lệ theo hàng là 3 / 71 × 100% = 4.23%, tức là tỷ lệ bệnh nhân bị phù của nhóm không bị cổ chướng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (Tỷ lệ BN vừa cổ chướng vừa phù): Sai vì đây là `cell percentage` ở ô (`co`, `co`), bằng 8/103 = 7.77% (còn ở ô `khong`, `co` là 3/103 = 2.91%). Đúng khi đọc dòng thứ 4 (`cell percentage`) tại ô (`co`, `co`).\n- C (Tỷ lệ BN không phù của nhóm cổ chướng): Sai vì đây là `row percentage` ở ô (`co`, `khong`), bằng 24/32 = 75.00%.\n- D (Tỷ lệ BN không cổ chướng của nhóm bị phù): Sai vì đây là `column percentage` (dòng thứ 3) ở ô (`khong`, `co`), bằng 3/11 = 27.27%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 khuyết bảng chụp và khuyết phương án D (`D. ...`), không in đậm đáp án. Đối chiếu trực tiếp với bộ số liệu chuẩn `viemgan.dta` của ĐHYHN (`tab cochuong phu, row col cell`, N = 103): tại ô (`khong` cổ chướng, `co` phù) có 3 / 71 = 4.225% ≈ 4.23% (row percentage). Đã phục dựng tóm tắt bảng dữ liệu gốc và phương án D để luyện tập độc lập, chốt đáp án A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_72",
      "num": 72,
      "part": "Phần V",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 72 (K119 ISSR • Câu 14). Cho bảng kết quả lệnh `tabstat tuoi bc tc, stats(mean sd variance count)` (trong đó `tuoi`: mean = 6.018095, sd = 4.077442, variance = 16.62553, N = 105; `bc` [bạch cầu]: mean = 16.18391, sd = 10.48146, variance = 109.8609, N = 87; `tc` [tiểu cầu]: mean = 143.9474, sd = 93.28826, variance = 8702.7, N = 38). Chọn nhận định SAI:",
      "options": [
        "A. Độ lệch chuẩn của bạch cầu là 109.8609",
        "B. Phương sai của tuổi là 16.62553",
        "C. Trung bình tuổi là 6.018095",
        "D. Có 38 bệnh nhân có kết quả xét nghiệm tiểu cầu"
      ],
      "correct_idx": 0,
      "ans": "A. Độ lệch chuẩn của bạch cầu là 109.8609",
      "hint": "Gợi ý: Trong bảng `tabstat`, dòng `sd` biểu thị độ lệch chuẩn (standard deviation), còn dòng `variance` biểu thị phương sai (variance = sd^2).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng `tabstat`, dòng `sd` biểu thị độ lệch chuẩn (standard deviation), còn dòng `variance` biểu thị phương sai (variance = sd^2). Với biến bạch cầu (`bc`), độ lệch chuẩn thực tế là `10.48146`, còn `109.8609` (≈ 10.48146^2) là phương sai của bạch cầu. Vì vậy nhận định A gán nhầm giá trị phương sai cho độ lệch chuẩn là SAI.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (Phương sai của tuổi là 16.62553): Nhận định ĐÚNG vì giao giữa dòng `variance` và cột `tuoi` là `16.62553` (≈ 4.077442^2).\n- C (Trung bình tuổi là 6.018095): Nhận định ĐÚNG vì giao giữa dòng `mean` và cột `tuoi` là `6.018095`.\n- D (Có 38 BN có xét nghiệm tiểu cầu): Nhận định ĐÚNG vì dòng `N` (`count`) đếm số quan sát không bị khuyết (non-missing), ở cột `tc` là `38`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (A): Chính xác hoàn toàn. Câu 14 trong bản review ISSR K119 là bản ghi nhớ vắn tắt của Câu 20 (cùng bảng `tabstat` của 3 biến `tuoi`, `bc`, `tc`). Đã bổ sung số liệu đầy đủ từ bảng Câu 20 để câu hỏi có thể tự luyện tập độc lập trên quiz.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_73",
      "num": 73,
      "part": "Phần V",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 73 (K119 ISSR • Câu 15). Cho bảng kết quả lệnh `tabstat chld0 chld30 chld40 chld60, stats(skewness kurtosis)`: `chld0` (skewness = 0.6840, kurtosis = 5.8553); `chld30` (skewness = 0.4299, kurtosis = 3.8741); `chld40` (skewness = -0.1697, kurtosis = 2.2114); `chld60` (skewness = -0.4062, kurtosis = 2.5445). Nhận định nào sau đây ĐÚNG về hình dạng đồ thị phân bố?",
      "options": [
        "A. Đồ thị cholesterol ban đầu (`chld0`) lệch phải và đỉnh nhọn",
        "B. Đồ thị cholesterol sau 30 ngày (`chld30`) lệch trái và đỉnh bẹt",
        "C. Đồ thị cholesterol sau 40 ngày (`chld40`) lệch phải và đỉnh nhọn",
        "D. Đồ thị cholesterol sau 60 ngày (`chld60`) lệch trái và đỉnh nhọn"
      ],
      "correct_idx": 0,
      "ans": "A. Đồ thị cholesterol ban đầu (`chld0`) lệch phải và đỉnh nhọn",
      "hint": "Gợi ý: Quy tắc đọc chỉ số hình dạng phân bố trong Stata (`tabstat ..., stats(skewness kurtosis)`): (1) Hệ số bất đối xứng (`skewness`): > 0 là lệch phải, < 0 là lệch trái, = 0 là đối xứng; (2) Hệ số nhọn (`kurtosis` trong…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuy tắc đọc chỉ số hình dạng phân bố trong Stata (`tabstat ..., stats(skewness kurtosis)`): (1) Hệ số bất đối xứng (`skewness`): > 0 là lệch phải, < 0 là lệch trái, = 0 là đối xứng; (2) Hệ số nhọn (`kurtosis` trong Stata là kurtosis thô, không trừ 3): > 3 là đỉnh nhọn, < 3 là đỉnh bẹt, = 3 là độ nhọn chuẩn. Ở biến `chld0`, `skewness = 0.6840 > 0` (lệch phải) và `kurtosis = 5.8553 > 3` (đỉnh nhọn) -> A đúng hoàn toàn.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`chld30` lệch trái và bẹt): Sai cả hai vế vì `chld30` có `skewness = 0.4299 > 0` (lệch phải) và `kurtosis = 3.8741 > 3` (nhọn). Sẽ đúng nếu hỏi về `chld40` hoặc `chld60`.\n- C (`chld40` lệch phải và nhọn): Sai cả hai vế vì `chld40` có `skewness = -0.1697 < 0` (lệch trái) và `kurtosis = 2.2114 < 3` (bẹt).\n- D (`chld60` lệch trái và nhọn): Sai vế \"nhọn\" vì `chld60` có `kurtosis = 2.5445 < 3` (đỉnh bẹt), chỉ đúng vế lệch trái (`skewness = -0.4062 < 0`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 chỉ ghi vắn tắt khung câu hỏi (`Tabstat skewness kurtosis của chld 0 30 40 60`) và khuyết các phương án B, C, D. Đã phục dựng trọn vẹn số liệu chuẩn từ bộ `chld0..chld60` (khớp Câu 24 của chính file ISSR K119) và hoàn thiện 4 phương án A, B, C, D để luyện tập độc lập, chốt đáp án A.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_74",
      "num": 74,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 74 (K119 ISSR • Câu 16). Để đếm số bệnh nhân thuộc nhóm nam trên 60 tuổi và nữ trên 55 tuổi (biến `gioi`, kiểu số: `0` = nam, `1` = nữ; biến `tuoi`, kiểu số), câu lệnh Stata nào sau đây đúng?",
      "options": [
        "A. count if (gioi == 0 & tuoi > 60) | (gioi > 0 & tuoi > 55)",
        "B. count if gioi == \"0\" & tuoi > 60 | gioi > \"0\" & tuoi > 55",
        "C. count if (gioi =! 1 & tuoi > 60) & (gioi < 1 & tuoi > 55)",
        "D. count if gioi < 1 & tuoi > 60 & gioi = 0 & tuoi > 55"
      ],
      "correct_idx": 0,
      "ans": "A. count if (gioi == 0 & tuoi > 60) | (gioi > 0 & tuoi > 55)",
      "hint": "Gợi ý: Cụm từ \"đếm số bệnh nhân nam trên 60 tuổi và nữ trên 55 tuổi\" có nghĩa là hợp của hai tập đối tượng (một bệnh nhân chỉ có thể là nam HOẶC nữ, không thể đồng thời vừa là nam vừa là nữ), do đó giữa hai nhóm phải dùng…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCụm từ \"đếm số bệnh nhân nam trên 60 tuổi và nữ trên 55 tuổi\" có nghĩa là hợp của hai tập đối tượng (một bệnh nhân chỉ có thể là nam HOẶC nữ, không thể đồng thời vừa là nam vừa là nữ), do đó giữa hai nhóm phải dùng toán tử logic HOẶC (`|`), còn bên trong mỗi nhóm kết hợp giới và tuổi bằng toán tử VÀ (`&`). Với dữ liệu không có missing (`gioi` chỉ nhận 0 hoặc 1), `gioi == 0` chọn nam và `gioi > 0` chọn nữ (`1`), đặt trong ngoặc tròn rõ ràng nên A là đáp án đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`... gioi == \"0\" ...`): Sai vì `gioi` là biến kiểu số (`numeric`), đặt `\"0\"` trong ngoặc kép sẽ gây lỗi `type mismatch`, đồng thời không so sánh `>` với chuỗi số theo kiểu đó. Chỉ đúng kiểu ngoặc kép nếu `gioi` là biến chuỗi `string` và phải viết `gioi == \"1\"`.\n- C (`... (gioi =! 1 ...) & (gioi < 1 ...)`): Sai 3 lỗi: viết ngược toán tử khác thành `=!` (chuẩn là `!=`), nối 2 nhóm bằng `&` (giao hai nhóm sẽ ra rỗng nếu khác giới), và cả hai vế đều chọn nam (`gioi != 1` và `gioi < 1` đều là 0).\n- D (`... gioi < 1 & tuoi > 60 & gioi = 0 & tuoi > 55`): Sai cú pháp dấu gán `gioi = 0`, nối bằng `&` thay vì `|`, và cả hai điều kiện đều lọc nhóm nam.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (A): Đúng nhất trong 4 phương án. Lưu ý xử lý cấu trúc: đã tách `Cau 17` bị gộp dính vào cuối Câu 16 trong file JSON đầu vào (do gõ không dấu `Cau 17`) sang `seq_id: 17` để đảm bảo đủ 25 câu độc lập. Lưu ý chuyên môn Stata: trong thực hành thực tế nên viết `(gioi == 1 & tuoi > 55)` thay cho `(gioi > 0 & tuoi > 55)` để tránh lấy nhầm giá trị missing `.` (vì Stata coi `.` là +\\infty > 0).",
      "is_trap": true,
      "trap_note": "Lưu ý thực hành missing (`.`) trong Stata: dù đáp án thi dùng `gioi > 0`, thực tế nên viết `gioi == 1` vì Stata coi giá trị missing `.` là `+∞ > 0`."
    },
    {
      "id": "q_75",
      "num": 75,
      "part": "Phần V",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 75 (K119 ISSR • Câu 17). Cho bảng thống kê mô tả của một biến định lượng với chỉ số `skewness = 0.684` và `kurtosis = 5.855` (từ lệnh `tabstat` hoặc `summarize, detail`). Xét xem đồ thị phân bố của biến có xu hướng nào sau đây?",
      "options": [
        "A. Cân đối và đủ nhọn",
        "B. Lệch phải và nhọn",
        "C. Lệch trái và bẹt",
        "D. Lệch phải và bẹt"
      ],
      "correct_idx": 1,
      "ans": "B. Lệch phải và nhọn",
      "hint": "Gợi ý: Trong Stata, hệ số bất đối xứng `skewness` xác định hướng lệch của đuôi đồ thị (`skewness > 0`: đuôi kéo dài sang phải -> lệch phải; `skewness < 0`: lệch trái; `skewness = 0`: đối xứng), còn hệ số nhọn `kurtosis` so…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, hệ số bất đối xứng `skewness` xác định hướng lệch của đuôi đồ thị (`skewness > 0`: đuôi kéo dài sang phải -> lệch phải; `skewness < 0`: lệch trái; `skewness = 0`: đối xứng), còn hệ số nhọn `kurtosis` so sánh với ngưỡng 3 của phân bố chuẩn (`kurtosis > 3`: đỉnh nhọn hơn chuẩn; `kurtosis < 3`: đỉnh bẹt hơn chuẩn; `kurtosis = 3`: chuẩn). Với `skewness = 0.684 > 0` và `kurtosis = 5.855 > 3`, đồ thị lệch phải và nhọn.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (Cân đối và đủ nhọn): Sai; sẽ đúng khi `skewness ≈ 0` và `kurtosis ≈ 3`.\n- C (Lệch trái và bẹt): Sai; sẽ đúng khi `skewness < 0` và `kurtosis < 3`.\n- D (Lệch phải và bẹt): Sai ở vế \"bẹt\"; sẽ đúng khi `skewness > 0` và `kurtosis < 3`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã tách Câu 17 (viết không dấu `Cau 17` và bị dính vào cuối `seq_id: 16` trong JSON đầu vào) thành phần tử độc lập `seq_id: 17`. Đề review gốc ISSR K119 bị khuyết ảnh chụp bảng số liệu và khuyết phương án D; đã phục dựng số liệu minh họa chuẩn Stata (`skewness = 0.684 > 0`, `kurtosis = 5.855 > 3`) và bổ sung phương án D (`Lệch phải và bẹt`) để luyện tập độc lập, chốt đáp án B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_76",
      "num": 76,
      "part": "Phần V",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 76 (K119 ISSR • Câu 18). Muốn tìm tỷ lệ phù (biến `phu`) ở nhóm nam và nữ (biến `gioi`), ta dùng câu lệnh Stata nào sau đây?",
      "options": [
        "A. tab xhuyet gioi, row",
        "B. tab gioi phu, row",
        "C. tab gioi phu, col",
        "D. Không dùng được lệnh"
      ],
      "correct_idx": 1,
      "ans": "B. tab gioi phu, row",
      "hint": "Gợi ý: Để tính tỷ lệ bị phù ở nhóm nam và nhóm nữ, mẫu số phải là tổng số bệnh nhân nam (100%) và tổng số bệnh nhân nữ (100%).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể tính tỷ lệ bị phù ở nhóm nam và nhóm nữ, mẫu số phải là tổng số bệnh nhân nam (100%) và tổng số bệnh nhân nữ (100%). Khi đặt biến `gioi` ở hàng và biến `phu` ở cột (`tab gioi phu`), ta cần tính tỷ lệ phần trăm theo hàng -> dùng tùy chọn `row`: `tab gioi phu, row`. (Hoặc cách viết tương đương nhưng không có trong phương án: `tab phu gioi, col`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`tab xhuyet gioi, row`): Sai cả tên biến (dùng `xhuyet` - xuất huyết thay vì `phu`) lẫn sai chiều tính tỷ lệ (`row` tính tỷ lệ giới theo tình trạng xuất huyết). Chỉ đúng nếu đề hỏi \"tỷ lệ nam/nữ trong nhóm có và không xuất huyết\".\n- C (`tab gioi phu, col`): Sai chiều mẫu số vì `col` tính tỷ lệ nam và nữ trong nhóm bị phù và nhóm không phù (tổng mỗi cột `phu` = 100%). Sẽ đúng nếu đề hỏi \"tỷ lệ nam/nữ của nhóm bệnh nhân bị phù\".\n- D (`Không dùng được lệnh`): Sai vì Stata tính trực tiếp bằng lệnh `tab`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 không in đậm đáp án và gõ viết hoa `Tab` ở phương án A. Đã chuẩn hóa chữ thường `tab` và chốt đáp án chuẩn B. `tab gioi phu, row` (tương đồng hoàn toàn với nguyên tắc Câu 8).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_77",
      "num": 77,
      "part": "Phần V",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 77 (K119 ISSR • Câu 19). Cho bảng kết quả hồi quy tuyến tính (`regress sgpt sgot`) với phương trình dạng y = b₀ + b₁ x: Number of obs = 72; F(1, 70) = 118.82; Prob > F = 0.0000; R-squared = 0.6293; Adj R-squared = 0.6240; Root MSE = 24.279. Bảng hệ số: `sgot`: Coef. = 1.367849, Std. Err. = 0.1254865, t = 10.90, P>|t| = 0.000, 95% CI [1.117574, 1.618124]; `_cons`: Coef. = -3.61746, Std. Err. = 6.54574, t = -0.55, P>|t| = 0.582, 95% CI [-16.67253, 9.437605]. Chọn nhận định KHÔNG ĐÚNG:",
      "options": [
        "A. Ta có thể khẳng định `sgpt` và `sgot` có mối quan hệ tương quan tuyến tính nghịch biến với độ tin cậy 95%",
        "B. Hệ số xác định là 0.6293",
        "C. Với độ tin cậy 95%, khoảng tin cậy của b₀ là [-16.67253; 9.437605]",
        "D. Phương trình hồi quy tuyến tính ước lượng là: sgpt = -3.61746 + 1.367849 × sgot"
      ],
      "correct_idx": 0,
      "ans": "A. Ta có thể khẳng định `sgpt` và `sgot` có mối quan hệ tương quan tuyến tính nghịch biến với độ tin cậy 95%",
      "hint": "Gợi ý: Dấu của hệ số góc b₁ (hệ số `Coef.` của biến độc lập `sgot`) quyết định chiều tương quan tuyến tính: ở đây b₁ = +1.367849 > 0 với p = 0.000 < 0.05 và khoảng tin cậy 95% [1.117574; 1.618124] hoàn toàn dương (không ch…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nDấu của hệ số góc b₁ (hệ số `Coef.` của biến độc lập `sgot`) quyết định chiều tương quan tuyến tính: ở đây b₁ = +1.367849 > 0 với p = 0.000 < 0.05 và khoảng tin cậy 95% [1.117574; 1.618124] hoàn toàn dương (không chứa 0). Điều này khẳng định `sgpt` và `sgot` có tương quan tuyến tính thuận biến (đồng biến) — khi `sgot` tăng 1 đơn vị thì `sgpt` tăng trung bình 1.367849 đơn vị. Do đó, kết luận \"nghịch biến\" ở A là KHÔNG ĐÚNG.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (Hệ số xác định là 0.6293): Nhận định ĐÚNG vì `R-squared = 0.6293` (mô hình giải thích 62,93% sự biến thiên của `sgpt`).\n- C (Khoảng tin cậy 95% của b₀ là [-16.67253; 9.437605]): Nhận định ĐÚNG, đọc trực tiếp tại dòng `_cons` cột `[95% conf. interval]` (khoảng này chứa 0 tương ứng với `P>|t| = 0.582 > 0.05`).\n- D (Phương trình hồi quy sgpt = -3.61746 + 1.367849 × sgot): Nhận định ĐÚNG vì `sgpt` là biến phụ thuộc (y), `_cons` là b₀ = -3.61746 và `sgot` là b₁ = 1.367849.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐề gốc ISSR K119 không in đậm đáp án và bị khuyết phương án D. Kiểm định chặt bảng `regress`: hệ số góc `sgot` là b₁ = +1.367849 > 0 (p = 0.000 < 0.05) -> mối tương quan tuyến tính THUẬN BIẾN (đồng biến), không phải nghịch biến -> A là nhận định KHÔNG ĐÚNG. Đã phục dựng phương án D đúng dựa trên số liệu bảng để đủ 4 lựa chọn.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_78",
      "num": 78,
      "part": "Phần V",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 78 (K119 ISSR • Câu 20). Cho bảng kết quả `tabstat` của 3 biến tuổi (`tuoi`), bạch cầu (`bc`) và tiểu cầu (`tc`): `tuoi` (mean = 6.018095, sd = 4.077442, variance = 16.62553, N = 105); `bc` (mean = 16.18391, sd = 10.48146, variance = 109.8609, N = 87); `tc` (mean = 143.9474, sd = 93.28826, variance = 8702.7, N = 38). Các nhận định sau đây đều đúng, TRỪ:",
      "options": [
        "A. Phương sai của tuổi là 16.62553",
        "B. Số bệnh nhân có kết quả tiểu cầu là 38",
        "C. Trung bình của bạch cầu là 16.18391",
        "D. Độ lệch của bạch cầu là 109.8609"
      ],
      "correct_idx": 3,
      "ans": "D. Độ lệch của bạch cầu là 109.8609",
      "hint": "Gợi ý: Trên cột `bc` (bạch cầu), giá trị `109.8609` nằm ở dòng `variance` (phương sai), còn độ lệch chuẩn (`sd`) của bạch cầu thực tế là `10.48146` (10.48146^2 ≈ 109.8609).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrên cột `bc` (bạch cầu), giá trị `109.8609` nằm ở dòng `variance` (phương sai), còn độ lệch chuẩn (`sd`) của bạch cầu thực tế là `10.48146` (10.48146^2 ≈ 109.8609). Vì phương án D đọc nhầm phương sai thành độ lệch chuẩn nên đây là nhận định SAI (đáp án đúng của câu hỏi \"trừ\").\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (Phương sai của tuổi là 16.62553): Nhận định ĐÚNG (dòng `variance`, cột `tuoi`).\n- B (Số BN có kết quả tiểu cầu là 38): Nhận định ĐÚNG (dòng `N`, cột `tc` = 38 bản ghi có dữ liệu).\n- C (Trung bình của bạch cầu là 16.18391): Nhận định ĐÚNG (dòng `mean`, cột `bc`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (D): Chính xác hoàn toàn. Đã tích hợp đầy đủ bảng số liệu Stata vào `clean_question` để người học đọc và kiểm chứng trực tiếp.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_79",
      "num": 79,
      "part": "Phần V",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 79 (K119 ISSR • Câu 21). Để hiển thị họ và tên (`hoten`) của các bệnh nhân có chỉ số `hba1c` trên 7 trong 50 bản ghi đầu tiên, ta cần nhập câu lệnh Stata như thế nào?",
      "options": [
        "A. list hoten if hba1c > 7 in 1/50",
        "B. list hoten in 1/50 if hba1c > 7",
        "C. list hoten if hba1c > 7, in 1/50",
        "D. list hoten if hba1c > 7 & in 1/50"
      ],
      "correct_idx": 0,
      "ans": "A. list hoten if hba1c > 7 in 1/50",
      "hint": "Gợi ý: Theo chuẩn cú pháp chung của Stata `command [varlist] [if] [in] [, options]`, mệnh đề lọc điều kiện `if hba1c > 7` được đặt ngay sau tên biến `hoten`, tiếp theo là mệnh đề giới hạn phạm vi quan sát `in 1/50` (không…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo chuẩn cú pháp chung của Stata `command [varlist] [if] [in] [, options]`, mệnh đề lọc điều kiện `if hba1c > 7` được đặt ngay sau tên biến `hoten`, tiếp theo là mệnh đề giới hạn phạm vi quan sát `in 1/50` (không có dấu phẩy và không dùng toán tử `&` ngăn cách). Do đó `list hoten if hba1c > 7 in 1/50` là cú pháp chuẩn nhất.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`list hoten in 1/50 if hba1c > 7`): Dù trình phân tích cú pháp của Stata thực tế vẫn cho chạy và trả về cùng kết quả với A, nhưng đảo ngược thứ tự chuẩn `[if] [in]` trong tài liệu `help` và giáo trình ĐHYHN nên không phải đáp án ưu tiên khi đi thi.\n- C (`list hoten if hba1c > 7, in 1/50`): Sai cú pháp hoàn toàn vì đặt `in 1/50` sau dấu phẩy `,` (Stata báo lỗi `option in not allowed`).\n- D (`list hoten if hba1c > 7 & in 1/50`): Sai cú pháp vì `&` chỉ nối hai biểu thức logic bên trong `if`, không dùng để nối `if` với `in`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (A): Đúng theo cú pháp chuẩn mực trong giáo trình THƯD ĐHYHN và tài liệu `help list` của Stata (`list [varlist] [if] [in]`). Ghi chú thêm: trên thực tế phần mềm Stata chấp nhận cả vị trí `in` trước `if` (như B) và cho cùng kết quả, nhưng theo chuẩn giáo trình thi ĐHYHN luôn chọn `if` trước `in` -> chốt A.",
      "is_trap": true,
      "trap_note": "Quy ước thi ĐHYHN với `list`: viết đúng thứ tự chuẩn `[varlist] [if] [in]` (`list hoten if hba1c > 7 in 1/50`), dù Stata thực tế vẫn chạy được nếu đảo `in` trước `if`."
    },
    {
      "id": "q_80",
      "num": 80,
      "part": "Phần V",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 80 (K119 ISSR • Câu 22). Cho bảng chéo giữa tiền sử tăng huyết áp (`tstha`, biến hàng: `co`, `khong`) và giới (`gioi`, biến cột: `nam`, `nu`), hiển thị tần số thực nghiệm và tần số lý thuyết: hàng `co`: nam = 33 (expected 33.0), nữ = 10 (expected 10.0), tổng = 43; hàng `khong`: nam = 20 (expected 20.0), nữ = 6 (expected 6.0), tổng = 26; tổng cột: nam = 53, nữ = 16, tổng chung = 69. Để tính tỷ lệ bệnh nhân có tiền sử THA của nhóm nam và nhóm nữ, đồng thời kiểm định xem tỷ lệ có tiền sử THA giữa hai nhóm có như nhau không, ta sử dụng lệnh nào?",
      "options": [
        "A. tab tstha gioi, row chi2",
        "B. tab tstha gioi, col chi2",
        "C. tab tstha gioi, row exact",
        "D. tab tstha gioi, col exact"
      ],
      "correct_idx": 1,
      "ans": "B. tab tstha gioi, col chi2",
      "hint": "Gợi ý: Phân tích 2 vế yêu cầu: (1) Tính tỷ lệ tiền sử THA của nhóm nam và nhóm nữ -> mẫu số là tổng từng giới (`nam = 53`, `nu = 16`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nPhân tích 2 vế yêu cầu: (1) Tính tỷ lệ tiền sử THA của nhóm nam và nhóm nữ -> mẫu số là tổng từng giới (`nam = 53`, `nu = 16`). Vì `gioi` nằm ở cột trong `tab tstha gioi`, ta phải dùng tùy chọn `col` (tổng mỗi cột = 100%). (2) Chọn kiểm định: tất cả 4 ô của bảng 2x2 đều có tần số lý thuyết ≥ 5 (33.0, 10.0, 20.0 và nhỏ nhất là 6.0 ≥ 5), thỏa mãn điều kiện sử dụng kiểm định Khi bình phương -> dùng tùy chọn `chi2`. Kết hợp lại là `tab tstha gioi, col chi2`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`tab tstha gioi, row chi2`): Sai ở `row` vì tính tỷ lệ nam/nữ trong nhóm có THA và không THA (ngược mẫu số). Sẽ đúng nếu biến `gioi` đứng trước (`tab gioi tstha, row chi2`).\n- C (`tab tstha gioi, row exact`): Sai cả hai: ngược chiều tính tỷ lệ (`row`) và không cần dùng `exact` vì không có ô nào có tần số lý thuyết < 5.\n- D (`tab tstha gioi, col exact`): Sai lựa chọn test theo chuẩn bài thi vì bảng 2x2 đã đủ điều kiện dùng `chi2` (mọi ô có tần số lý thuyết ≥ 5). Sẽ đúng khi có ít nhất 1 ô trong bảng 2x2 có tần số lý thuyết < 5.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (B. `tab tstha gioi, col chi2`): Chính xác hoàn toàn. Đã tích hợp đầy đủ bảng số liệu tần số thực nghiệm và lý thuyết vào `clean_question`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_81",
      "num": 81,
      "part": "Phần V",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 81 (K119 ISSR • Câu 23). Để kiểm định trong nhóm bệnh nhân sử dụng thuốc A hoặc thuốc C (biến `loaithuoc`, kiểu `numeric`, `1`: thuốc A, `2`: thuốc B, `3`: thuốc C) xem tỷ lệ bệnh nhân không di căn (biến `dican`, `1`: có di căn, `0`: không di căn) có bằng 0.35 không, ta sử dụng lệnh Stata nào sau đây?",
      "options": [
        "A. prtest dican = 0.35, by(loaithuoc)",
        "B. bitest dican = 0.65 if loaithuoc != 2",
        "C. prtest dican = 0.65 if loaithuoc == 1 & loaithuoc == 3",
        "D. bitest dican = 0.35 if loaithuoc == 1 | loaithuoc == 3"
      ],
      "correct_idx": 1,
      "ans": "B. bitest dican = 0.65 if loaithuoc != 2",
      "hint": "Gợi ý: Hai điểm mấu chốt cần nắm: (1) Trong Stata, lệnh kiểm định 1 tỷ lệ (`bitest` — kiểm định nhị thức chính xác, tương đương `prtest dican == 0.65 if loaithuoc != 2` dùng xấp xỉ chuẩn Z) trên biến nhị phân 0/1 luôn kiểm…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nHai điểm mấu chốt cần nắm: (1) Trong Stata, lệnh kiểm định 1 tỷ lệ (`bitest` — kiểm định nhị thức chính xác, tương đương `prtest dican == 0.65 if loaithuoc != 2` dùng xấp xỉ chuẩn Z) trên biến nhị phân 0/1 luôn kiểm định tỷ lệ của giá trị 1. Ở đây `1 = có di căn`, `0 = không di căn`; do đó kiểm định tỷ lệ không di căn bằng 0.35 tương đương kiểm định tỷ lệ có di căn bằng 1 - 0.35 = 0.65. (2) Nhóm dùng thuốc A (`1`) hoặc thuốc C (`3`) trong 3 loại thuốc (`1, 2, 3`) được lọc gọn bằng `if loaithuoc != 2` (giả định không có missing). Vì vậy B là đáp án chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`prtest dican = 0.35, by(loaithuoc)`): Sai 3 lỗi: kiểm định sai giá trị tỷ lệ (`0.35` thay vì `0.65`), dùng `by()` là cú pháp so sánh tỷ lệ giữa 2 nhóm (không đi kèm `= 0.35`), và `loaithuoc` có 3 nhóm (không dùng được cho `prtest ..., by()`). Bản gốc còn viết tách `loai thuoc` có dấu cách.\n- C (`prtest dican = 0.65 if loaithuoc == 1 & loaithuoc == 3`): Sai điều kiện logic `&` vì một bệnh nhân không thể đồng thời vừa dùng mã 1 vừa dùng mã 3 (kết quả 0 quan sát). Sẽ đúng nếu thay `&` thành `|` (`prtest dican == 0.65 if loaithuoc == 1 | loaithuoc == 3`).\n- D (`bitest dican = 0.35 if loaithuoc == 1 | loaithuoc == 3`): Đúng điều kiện lọc `|` nhưng sai giá trị tỷ lệ kiểm định (`0.35` là tỷ lệ của giá trị `0`, trong khi `bitest` kiểm định tỷ lệ của giá trị `1`). Sẽ đúng nếu biến `dican` được mã hóa ngược lại (`1`: không di căn, `0`: có di căn) hoặc đề hỏi kiểm định tỷ lệ có di căn bằng 0.35.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (B. `bitest dican= 0.65 if loaithuoc !=2`): Chính xác hoàn toàn! Phân tích rõ quy tắc quan trọng trong Stata: cả `bitest` (kiểm định nhị thức chính xác) và `prtest` (kiểm định tỷ lệ xấp xỉ chuẩn Z) đều mặc định kiểm định tỷ lệ của giá trị `1` (`dican == 1`: có di căn), nên tỷ lệ không di căn = 0.35 tương đương tỷ lệ có di căn = 1 - 0.35 = 0.65. Chuẩn hóa khoảng trắng và tên biến `loaithuoc` ở A.",
      "is_trap": true,
      "trap_note": "Bẫy `bitest`/`prtest` luôn kiểm định tỉ lệ giá trị `1` (`có di căn`): muốn kiểm định 'tỉ lệ KHÔNG di căn = 0,35' phải chạy `bitest dican = 0.65 if loaithuoc != 2`."
    },
    {
      "id": "q_82",
      "num": 82,
      "part": "Phần V",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 82 (K119 ISSR • Câu 24). Cho bảng kết quả `tabstat` theo dõi cholesterol tại 4 thời điểm: `chld0` (N = 96, mean = 6.007292, sd = 0.9010199, skewness = 0.6840314, kurtosis = 5.855328, variance = 0.8118368); `chld30` (N = 96, mean = 5.446667, sd = 0.8362997, skewness = 0.4299061, kurtosis = 3.87412, variance = 0.6993972); `chld40` (N = 96, mean = 5.25125, sd = 0.735835, skewness = -0.1697317, kurtosis = 2.211365, variance = 0.5414531); `chld60` (N = 64, mean = 5.081875, sd = 0.7399096, skewness = -0.4061919, kurtosis = 2.544542, variance = 0.5474663). Nhận định nào sau đây ĐÚNG?",
      "options": [
        "A. Đồ thị giá trị cholesterol bắt đầu điều trị lệch phải và bẹt",
        "B. Đồ thị giá trị cholesterol sau 30 ngày điều trị lệch trái và nhọn",
        "C. Đồ thị giá trị cholesterol sau 40 ngày điều trị lệch trái và bẹt",
        "D. Đồ thị giá trị cholesterol sau 60 ngày điều trị lệch phải và nhọn"
      ],
      "correct_idx": 2,
      "ans": "C. Đồ thị giá trị cholesterol sau 40 ngày điều trị lệch trái và bẹt",
      "hint": "Gợi ý: Dựa vào quy tắc đọc chỉ số trong Stata (`skewness > 0`: lệch phải, `< 0`: lệch trái; `kurtosis > 3`: nhọn, `< 3`: bẹt), ở thời điểm sau 40 ngày điều trị (`chld40`), ta có `skewness = -0.1697317 < 0` (đồ thị lệch trá…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nDựa vào quy tắc đọc chỉ số trong Stata (`skewness > 0`: lệch phải, `< 0`: lệch trái; `kurtosis > 3`: nhọn, `< 3`: bẹt), ở thời điểm sau 40 ngày điều trị (`chld40`), ta có `skewness = -0.1697317 < 0` (đồ thị lệch trái) và `kurtosis = 2.211365 < 3` (đồ thị đỉnh bẹt). Do đó phương án C hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- A (`chld0` lệch phải và bẹt): Sai vế \"bẹt\" vì `chld0` có `kurtosis = 5.855328 > 3` (đỉnh nhọn), chỉ đúng vế lệch phải (`skewness = 0.684 > 0`).\n- B (`chld30` lệch trái và nhọn): Sai vế \"lệch trái\" vì `chld30` có `skewness = 0.4299061 > 0` (lệch phải), chỉ đúng vế nhọn (`kurtosis = 3.874 > 3`).\n- D (`chld60` lệch phải và nhọn): Sai cả hai vế vì `chld60` có `skewness = -0.4061919 < 0` (lệch trái) và `kurtosis = 2.544542 < 3` (bẹt).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (C): Chính xác hoàn toàn, khớp 100% số liệu bảng Stata gốc (`chld40`: skewness = -0.1697 < 0 -> lệch trái; kurtosis = 2.2114 < 3 -> bẹt). Đã tích hợp đầy đủ bảng số liệu vào `clean_question`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_83",
      "num": 83,
      "part": "Phần V",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 83 (K119 ISSR • Câu 25). Cho bảng kết quả Stata: `Variable: hapttr` | Obs = 160 | Mean = 82.70625 | Std. Err. = 1.022106 | Std. Dev. = 12.92873 | 95% Conf. Interval [80.68759, 84.72491]. `mean = mean(hapttr)`, `Ho: mean = 70`, `t = 12.4314`, `degrees of freedom = 159`. `Ha: mean < 70` (`Pr(T < t) = 1.0000`), `Ha: mean != 70` (`Pr(|T| > |t|) = 0.0000`), `Ha: mean > 70` (`Pr(T > t) = 0.0000`). Sử dụng lệnh nào để cho bảng kết quả như trên?",
      "options": [
        "A. ttest",
        "B. sdtest",
        "C. sktest",
        "D. prtest"
      ],
      "correct_idx": 0,
      "ans": "A. ttest",
      "hint": "Gợi ý: Bảng kết quả thể hiện kiểm định trung bình 1 mẫu (One-sample t-test) so sánh trung bình huyết áp tâm trương (`hapttr`, Mean = 82.71) với hằng số lý thuyết 70 (`Ho: mean = 70`), sử dụng thống kê `t = 12.4314` với bậc…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nBảng kết quả thể hiện kiểm định trung bình 1 mẫu (One-sample t-test) so sánh trung bình huyết áp tâm trương (`hapttr`, Mean = 82.71) với hằng số lý thuyết 70 (`Ho: mean = 70`), sử dụng thống kê `t = 12.4314` với bậc tự do `df = n - 1 = 159`. Lệnh chính xác đã dùng là `ttest hapttr == 70` (họ lệnh `ttest`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\n- B (`sdtest`): Sai vì `sdtest` kiểm định phương sai/độ lệch chuẩn (bảng sẽ hiển thị `Ho: sd = ...`, thống kê `c` hoặc `f`).\n- C (`sktest`): Sai vì `sktest` kiểm định phân bố chuẩn của biến định lượng (bảng hiển thị `Pr(Skewness)`, `Pr(Kurtosis)`, `adj chi2(2)`, `Prob>chi2`).\n- D (`prtest`): Sai vì `prtest` kiểm định tỷ lệ của biến nhị phân (bảng hiển thị `Ho: p = ...`, thống kê `z` và `Pr(Z < z)`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKiểm định đáp án in đậm gốc (A. `ttest`): Chính xác hoàn toàn, khớp 100% với bảng One-sample t-test (`ttest hapttr == 70`). Đã tích hợp đầy đủ số liệu bảng vào `clean_question`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_84",
      "num": 84,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 84 (RV-THUD-K119-SVTN • Câu 1). Toán tử (hàm) số học trong Stata là:",
      "options": [
        "A. <=",
        "B. !=",
        "C. sqrt",
        "D. ~"
      ],
      "correct_idx": 2,
      "ans": "C. sqrt",
      "hint": "Gợi ý: Trong Stata, sqrt (viết đầy đủ là sqrt(x)) dùng để tính căn bậc hai của một giá trị số, thuộc nhóm phép toán/hàm số học, khác hẳn với các toán tử quan hệ và logic ở các phương án còn lại.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, sqrt (viết đầy đủ là sqrt(x)) dùng để tính căn bậc hai của một giá trị số, thuộc nhóm phép toán/hàm số học, khác hẳn với các toán tử quan hệ và logic ở các phương án còn lại.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (<=) là toán tử quan hệ (nhỏ hơn hoặc bằng), đúng nếu đề hỏi toán tử so sánh/quan hệ. B (!=) là toán tử quan hệ (khác), đúng nếu đề hỏi toán tử so sánh khác. D (~) là toán tử logic phủ định (NOT), đúng nếu đề hỏi toán tử logic.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa thuật ngữ: trong Stata, sqrt() là hàm toán học/số học (căn bậc hai), còn các toán tử số học cơ bản gồm +, -, *, /, ^. Đáp án SVTN tô vàng C là đúng theo phân loại của giáo trình ĐHYHN.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_85",
      "num": 85,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 85 (RV-THUD-K119-SVTN • Câu 2). Cho bảng có điểm 3 lần thi (dieml1, dieml2, dieml3) của các học sinh. Để tính điểm tổng kết (dtk) bằng điểm của lần thi cao nhất của từng học sinh, ta dùng lệnh nào sau đây?",
      "options": [
        "A. gen dtk = max(dieml1 dieml2 dieml3)",
        "B. egen dtk = rowmax(dieml1 dieml2 dieml3)",
        "C. egen dtk = rowmax(dieml1, dieml2, dieml3)",
        "D. egen dtk = max dieml1 dieml2 dieml3"
      ],
      "correct_idx": 1,
      "ans": "B. egen dtk = rowmax(dieml1 dieml2 dieml3)",
      "hint": "Gợi ý: Lệnh egen kết hợp hàm rowmax(varlist) tìm giá trị lớn nhất theo từng hàng (từng học sinh) trên danh sách biến varlist.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh egen kết hợp hàm rowmax(varlist) tìm giá trị lớn nhất theo từng hàng (từng học sinh) trên danh sách biến varlist. Trong Stata, danh sách biến bên trong rowmax() được phân cách bằng dấu cách (không dùng dấu phẩy).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì hàm max() của lệnh gen yêu cầu các đối số phải cách nhau bằng dấu phẩy: gen dtk = max(dieml1, dieml2, dieml3) mới đúng. C sai vì hàm rowmax() của egen nhận danh sách biến cách nhau bằng dấu cách, đặt dấu phẩy sẽ báo lỗi cú pháp. D sai vì thiếu dấu ngoặc đơn và hàm max() của egen chỉ tìm giá trị lớn nhất theo cột của một biểu thức duy nhất, không tìm theo hàng nhiều biến.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng B hoàn toàn chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_86",
      "num": 86,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 86 (RV-THUD-K119-SVTN • Câu 3). Đếm số bệnh nhân u loét (dangu: sui=1, loet=2, thamnhiem=3) ở vị trí đại tràng phải, đại tràng ngang, đại tràng xuống và đại tràng sigma (vitriu: dt phai=1, dt ngang=2, dt xuong=3, dt xichma=4, truc trang=5) không di căn (dican: co=1, khong=0) thì dùng lệnh nào?",
      "options": [
        "A. count if dangu == 2 & vitriu != 5 & dican == 0",
        "B. count if dangu == 2 & vitriu <= 4 & dican = 0",
        "C. count if dangu == 2 and vitriu ~= 5 and dican == 0",
        "D. count dangu == 2 & vitriu != 5 & dican == 0"
      ],
      "correct_idx": 0,
      "ans": "A. count if dangu == 2 & vitriu != 5 & dican == 0",
      "hint": "Gợi ý: Cú pháp chuẩn của lệnh đếm có điều kiện trong Stata là count if <biểu thức logic>.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của lệnh đếm có điều kiện trong Stata là count if <biểu thức logic>. Phép so sánh bằng phải dùng dấu ==, phép so sánh khác dùng != (hoặc ~=), và toán tử kết hợp VÀ phải dùng ký hiệu &. Vì 4 vị trí yêu cầu là tất cả các mã trừ trực tràng (=5), điều kiện vitriu != 5 (khi không có giá trị khuyết) lọc chính xác 4 vị trí đại tràng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì dican = 0 dùng một dấu bằng (phép gán) thay vì hai dấu bằng (==); nếu sửa thành dican == 0 thì B cũng đúng. C sai vì Stata không dùng từ khóa and mà bắt buộc dùng ký hiệu &. D sai vì thiếu từ khóa if trước biểu thức điều kiện.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng A chính xác; giả định biến vitriu không có giá trị khuyết missing).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_87",
      "num": 87,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 87 (RV-THUD-K119-SVTN • Câu 4). So sánh giá trị trung bình creatinin trước điều trị (ceatruoc) ở những bệnh nhân sử dụng loại thuốc A và C (loaithuoc: A=1, B=2, C=3). Biết mỗi bệnh nhân chỉ sử dụng một loại thuốc và phương sai 2 nhóm không như nhau. Câu lệnh nào dưới đây đúng, TRỪ:",
      "options": [
        "A. ttest ceatruoc if loaithuoc == 1 & loaithuoc == 3, by(loaithuoc) unequal",
        "B. ttest ceatruoc if loaithuoc == 1 | loaithuoc == 3, by(loaithuoc) unequal",
        "C. ttest ceatruoc if loaithuoc != 2, by(loaithuoc) unequal",
        "D. ttest ceatruoc if inlist(loaithuoc, 1, 3), by(loaithuoc) unequal"
      ],
      "correct_idx": 0,
      "ans": "A. ttest ceatruoc if loaithuoc == 1 & loaithuoc == 3, by(loaithuoc) unequal",
      "hint": "Gợi ý: Vì mỗi bệnh nhân chỉ sử dụng một loại thuốc duy nhất, không thể có bản ghi nào đồng thời có loaithuoc == 1 VÀ (&) loaithuoc == 3.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì mỗi bệnh nhân chỉ sử dụng một loại thuốc duy nhất, không thể có bản ghi nào đồng thời có loaithuoc == 1 VÀ (&) loaithuoc == 3. Điều kiện này trả về tập rỗng (0 quan sát) và Stata sẽ báo lỗi 'no observations'. Do đó A là câu lệnh SAI (đáp án của câu hỏi TRỪ). Đính chính: bản gốc SVTN tô vàng nhầm B, trong khi B là lệnh đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB đúng (không phải đáp án TRỪ) vì dùng toán tử HOẶC (|) để lấy cả bệnh nhân dùng thuốc A (1) lẫn thuốc C (3), đặt đúng tùy chọn by(loaithuoc) unequal sau dấu phẩy (SVTN đã tô nhầm B). C đúng vì với 3 nhóm thuốc (1, 2, 3) không có missing, loaithuoc != 2 tương đương lấy nhóm 1 và 3. D sau hiệu đính dùng hàm inlist(loaithuoc, 1, 3) hoàn toàn đúng trong Stata; lưu ý ở đề gốc D cũng sai do đặt if sau dấu phẩy và gõ thiếu chữ i trong tên biến (loathuoc).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nLỖI ĐỀ GỐC VÀ TÔ MÀU NHẦM CỦA SVTN: (1) SVTN tô vàng NHẦM B (thực tế B hoàn toàn đúng cú pháp và logic Stata!). (2) Đề gốc có tới 2 phương án SAI là A (dùng & giữa loaithuoc==1 và loaithuoc==3 dẫn đến vô nghiệm, 0 quan sát) VÀ D gốc ('ttest ceatruoc, by (loaithuoc) if loathuoc != 2 unequal' — đặt sai vị trí điều kiện if ra sau dấu phẩy và gõ sai tên biến loathuoc). Hiệu đính phương án D thành 'ttest ceatruoc if inlist(loaithuoc, 1, 3), by(loaithuoc) unequal' (một cách viết hợp lệ khác trong Stata) để câu hỏi chỉ còn duy nhất 1 đáp án sai là A.",
      "is_trap": true,
      "trap_note": "LỖI ĐỀ GỐC VÀ TÔ MÀU NHẦM CỦA SVTN: (1) SVTN tô vàng NHẦM B (thực tế B hoàn toàn đúng cú pháp và logic Stata!). (2) Đề gốc có tới 2 phương án SAI là A (dùng & giữa loaithuoc==1 và loaithuoc==3 dẫn đến vô nghiệm, 0 quan sát) VÀ D gốc ('ttest ceatruoc, by (loait…"
    },
    {
      "id": "q_88",
      "num": 88,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 88 (RV-THUD-K119-SVTN • Câu 5). Đếm số bệnh nhân nam trên 60 tuổi và bệnh nhân nữ trên 55 tuổi, biết biến giới tính được khai báo là kiểu chuỗi (gioi / type: string / \"1\": Nam, \"0\": Nữ):",
      "options": [
        "A. count if (gioi == 1 & tuoi > 60) | (gioi == 0 & tuoi > 55)",
        "B. count if (gioi == \"1\" & tuoi > 60) | (gioi == \"0\" & tuoi > 55)",
        "C. count if (gioi == 1 & tuoi > 60) & (gioi == 0 & tuoi > 55)",
        "D. count if (gioi == \"1\" & tuoi > 60) & (gioi == \"0\" & tuoi > 55)"
      ],
      "correct_idx": 1,
      "ans": "B. count if (gioi == \"1\" & tuoi > 60) | (gioi == \"0\" & tuoi > 55)",
      "hint": "Gợi ý: Vì biến gioi thuộc kiểu chuỗi (string), mọi phép so sánh với giá trị của nó bắt buộc phải đặt trong dấu ngoặc kép: gioi == \"1\" và gioi == \"0\".",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì biến gioi thuộc kiểu chuỗi (string), mọi phép so sánh với giá trị của nó bắt buộc phải đặt trong dấu ngoặc kép: gioi == \"1\" và gioi == \"0\". Đồng thời, để đếm gộp hai tập đối tượng rời nhau (nam > 60 tuổi và nữ > 55 tuổi), ta phải nối hai cụm điều kiện bằng toán tử HOẶC (|), vì một bệnh nhân chỉ có thể thỏa mãn một trong hai điều kiện.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì không đặt \"1\" và \"0\" trong dấu ngoặc kép khiến Stata báo lỗi 'type mismatch' (SVTN đã tô vàng nhầm A; A chỉ đúng nếu biến gioi là kiểu số numeric). C sai cả hai lỗi: thiếu dấu ngoặc kép cho biến chuỗi và dùng toán tử & giữa hai điều kiện xung khắc (trả về 0). D sai vì dùng toán tử & nối hai nhóm nam và nữ (không ai vừa là nam vừa là nữ nên kết quả luôn bằng 0).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH LỖI TÔ MÀU SVTN: SVTN tô vàng NHẦM A. Đề bài ghi rất rõ biến gioi có kiểu dữ liệu là string (type: string), nên giá trị chuỗi bắt buộc phải đặt trong dấu ngoặc kép (\"1\", \"0\"). Đáp án đúng duy nhất là B (đã chuẩn hóa dấu ngoặc kép ASCII trong lệnh).",
      "is_trap": true,
      "trap_note": "ĐÍNH CHÍNH LỖI TÔ MÀU SVTN: SVTN tô vàng NHẦM A. Đề bài ghi rất rõ biến gioi có kiểu dữ liệu là string (type: string), nên giá trị chuỗi bắt buộc phải đặt trong dấu ngoặc kép (\"1\", \"0\"). Đáp án đúng duy nhất là B (đã chuẩn hóa dấu ngoặc kép ASCII trong lệnh)."
    },
    {
      "id": "q_89",
      "num": 89,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 89 (RV-THUD-K119-SVTN • Câu 6). Để biết tỷ lệ điều trị đái tháo đường thường xuyên của bệnh nhân nam, ta dùng lệnh nào?",
      "options": [
        "A. tab gioi dtdtd, row",
        "B. tab gioi dtdtd, col",
        "C. tab dtdtd gioi, row",
        "D. Không lệnh nào đúng"
      ],
      "correct_idx": 0,
      "ans": "A. tab gioi dtdtd, row",
      "hint": "Gợi ý: Cần tính tỷ lệ điều trị đái tháo đường thường xuyên TRONG SỐ bệnh nhân nam (mẫu số là tổng số bệnh nhân nam, tức tổng theo biến gioi).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCần tính tỷ lệ điều trị đái tháo đường thường xuyên TRONG SỐ bệnh nhân nam (mẫu số là tổng số bệnh nhân nam, tức tổng theo biến gioi). Trong lệnh tab var1 var2, var1 (gioi) nằm ở hàng và var2 (dtdtd) nằm ở cột. Do đó, tùy chọn row sẽ tính tỷ lệ phần trăm theo từng hàng (tổng hàng gioi = 100%), cho ra đúng tỷ lệ điều trị thường xuyên của nhóm nam.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì tùy chọn col tính tỷ lệ theo cột (mẫu số là tổng số người điều trị thường xuyên, cho ra tỷ lệ nam giới trong số người điều trị thường xuyên). C sai vì dtdtd nằm ở hàng nên tùy chọn row lại tính tỷ lệ nam/nữ trong từng nhóm điều trị (muốn đúng với thứ tự biến tab dtdtd gioi thì phải dùng tùy chọn col). D sai vì lệnh A hoàn toàn chính xác.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng A chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_90",
      "num": 90,
      "part": "Phần VI",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 90 (RV-THUD-K119-SVTN • Câu 7). Cho bảng phân bố tần số tuổi (tab tuoi) có trích đoạn: tuổi 74 (Freq = 7, Percent = 4.38, Cum. = 70.63); tuổi 75 (Freq = 5, Percent = 3.13, Cum. = 73.75); tuổi 76 (Freq = 6, Percent = 3.75, Cum. = 77.50); ... đến tuổi 101 (Cum. = 100.00). Tỷ lệ phần trăm bệnh nhân có tuổi từ 75 trở xuống là:",
      "options": [
        "A. 3.13",
        "B. 70.63",
        "C. 73.75",
        "D. 26.25"
      ],
      "correct_idx": 2,
      "ans": "C. 73.75",
      "hint": "Gợi ý: Trong bảng tần số tab của Stata, cột Cum.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng tần số tab của Stata, cột Cum. (Cumulative percent) biểu thị tỷ lệ phần trăm cộng dồn các quan sát có giá trị nhỏ hơn hoặc bằng giá trị ở dòng đó. Do đó, tỷ lệ bệnh nhân có tuổi từ 75 trở xuống (tuoi ≤ 75) chính là giá trị ở cột Cum. tại dòng tuổi 75, bằng 73.75%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (3.13%) là tỷ lệ phần trăm riêng của bệnh nhân đúng bằng 75 tuổi (cột Percent tại dòng 75). B (70.63%) là tỷ lệ bệnh nhân có tuổi dưới 75 (từ 74 trở xuống, tức tuoi < 75). D (26.25% = 100% - 73.75%) là tỷ lệ bệnh nhân có tuổi trên 75 (tuoi > 75).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng C chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_91",
      "num": 91,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 91 (RV-THUD-K119-SVTN • Câu 8). Cho bảng kết quả kiểm định thống kê: Variable hba1c (Obs = 160, Mean = 7.656375, Std. err. = 0.1912492, Std. dev. = 2.419132, 95% CI [7.278659, 8.034091]); H₀: mean = 6.4; t = 6.5693, df = 159; Ha: mean < 6.4 (Pr = 1.0000), Ha: mean != 6.4 (Pr = 0.0000), Ha: mean > 6.4 (Pr = 0.0000). Hỏi dùng lệnh nào ra bảng này?",
      "options": [
        "A. ttest",
        "B. sdtest",
        "C. sktest",
        "D. oneway"
      ],
      "correct_idx": 0,
      "ans": "A. ttest",
      "hint": "Gợi ý: Bảng hiển thị kiểm định t một mẫu (One-sample t test) so sánh giá trị trung bình của biến định lượng hba1c với một hằng số lý thuyết (6.4), có thống kê t = 6.5693 và bậc tự do df = 159.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nBảng hiển thị kiểm định t một mẫu (One-sample t test) so sánh giá trị trung bình của biến định lượng hba1c với một hằng số lý thuyết (6.4), có thống kê t = 6.5693 và bậc tự do df = 159. Trong Stata, lệnh thực hiện kiểm định này là ttest (cụ thể: ttest hba1c == 6.4).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (sdtest) dùng để kiểm định so sánh phương sai/độ lệch chuẩn (ra thống kê chi2 hoặc F, tiêu đề Variance ratio test). C (sktest) dùng để kiểm định tính phân bố chuẩn dựa trên độ lệch (skewness) và độ nhọn (kurtosis). D (oneway) dùng cho phân tích phương sai một yếu tố (ANOVA) so sánh trung bình từ 3 nhóm trở lên (ra bảng SS, df, MS, F).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng A chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_92",
      "num": 92,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 92 (RV-THUD-K119-SVTN • Câu 9). Cho bảng chéo giữa biến gioi (hàng: nam, nu) và biến phu (cột: co, khong) kèm tần số quan sát và tần số kỳ vọng: nam-co (O = 5; E = 7.2), nam-khong (O = 62; E = 59.8), Total nam = 67; nu-co (O = 6; E = 3.8), nu-khong (O = 30; E = 32.2), Total nu = 36; Total chung = 103. Hỏi dùng lệnh nào để tính tỷ lệ phù của nam và kiểm định mối liên quan (2 phía) giữa hai biến?",
      "options": [
        "A. tab gioi phu, col chi2",
        "B. tab gioi phu, col exact",
        "C. tab gioi phu, row chi2",
        "D. tab gioi phu, row exact"
      ],
      "correct_idx": 3,
      "ans": "D. tab gioi phu, row exact",
      "hint": "Gợi ý: Có 2 yêu cầu: (1) Tính tỷ lệ phù của nam (mẫu số là tổng số nam ở biến hàng gioi) → phải dùng tùy chọn row.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCó 2 yêu cầu: (1) Tính tỷ lệ phù của nam (mẫu số là tổng số nam ở biến hàng gioi) → phải dùng tùy chọn row. (2) Kiểm định mối liên quan: trong bảng 2×2 này có 1 ô (nu-co) có tần số kỳ vọng E = 3.8 < 5 (tức 25% số ô có E < 5), không thỏa mãn điều kiện áp dụng kiểm định Khi bình phương (chi2) mà bắt buộc dùng kiểm định chính xác Fisher (exact). Do đó lệnh đúng là tab gioi phu, row exact.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai cả hai ý: col tính tỷ lệ theo cột (tỷ lệ nam trong nhóm phù) và chi2 không dùng được khi có ô E < 5 trong bảng 2×2. B sai vì dùng col thay vì row (B chỉ đúng nếu hỏi tỷ lệ nam trong số người có phù). C sai vì dùng chi2 khi ô (nu, co) có tần số lý thuyết E = 3.8 < 5 (C chỉ đúng nếu tất cả các ô đều có E ≥ 5).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng D chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_93",
      "num": 93,
      "part": "Phần VI",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 93 (RV-THUD-K119-SVTN • Câu 10). Cho bảng tabstat các biến cholesterol theo ngày điều trị: chld0 (Skewness = 0.6840314, Kurtosis = 5.855328); chld30 (Skewness = 0.4299061, Kurtosis = 3.87412); chld40 (Skewness = -0.1697317, Kurtosis = 2.211365); chld60 (Skewness = -0.4061919, Kurtosis = 2.544542). Nhận xét nào sau đây là đúng về hình dạng đồ thị phân bố?",
      "options": [
        "A. chld0 bẹt và lệch phải",
        "B. chld30 nhọn và lệch phải",
        "C. chld40 nhọn và lệch trái",
        "D. chld60 nhọn và lệch trái"
      ],
      "correct_idx": 1,
      "ans": "B. chld30 nhọn và lệch phải",
      "hint": "Gợi ý: Quy tắc đọc trong Stata: Skewness > 0 là lệch phải (đuôi kéo dài về bên phải), Skewness < 0 là lệch trái; Kurtosis > 3 là phân bố nhọn hơn phân bố chuẩn (leptokurtic), Kurtosis < 3 là phân bố bẹt hơn phân bố chuẩn (…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuy tắc đọc trong Stata: Skewness > 0 là lệch phải (đuôi kéo dài về bên phải), Skewness < 0 là lệch trái; Kurtosis > 3 là phân bố nhọn hơn phân bố chuẩn (leptokurtic), Kurtosis < 3 là phân bố bẹt hơn phân bố chuẩn (platykurtic). Biến chld30 có Skewness = +0.4299061 > 0 (lệch phải) và Kurtosis = 3.87412 > 3 (nhọn), nên B hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì chld0 có Kurtosis = 5.855 > 3 nên phải là NHỌN và lệch phải (không phải bẹt). C (sau hiệu đính) sai vì chld40 có Kurtosis = 2.211 < 3 nên là BẸT và lệch trái (lưu ý: ở đề gốc, C ghi 'chld40 bẹt và lệch trái' cũng là một đáp án đúng song song với B). D sai vì chld60 có Kurtosis = 2.545 < 3 nên phải là BẸT và lệch trái (không phải nhọn).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nLỖI ĐỀ GỐC CÓ 2 ĐÁP ÁN ĐÚNG: Trong đề gốc (và SVTN cũng tô vàng cả hai), phương án B ('Chld30 nhọn và lệch phải': Skew = +0.43 > 0, Kurt = 3.87 > 3) VÀ phương án C gốc ('Chld40 bẹt và lệch trái': Skew = -0.17 < 0, Kurt = 2.21 < 3) ĐỀU ĐÚNG. Hiệu đính phương án C thành 'chld40 nhọn và lệch trái' để câu hỏi chỉ còn duy nhất 1 đáp án đúng là B.",
      "is_trap": true,
      "trap_note": "LỖI ĐỀ GỐC CÓ 2 ĐÁP ÁN ĐÚNG: Trong đề gốc (và SVTN cũng tô vàng cả hai), phương án B ('Chld30 nhọn và lệch phải': Skew = +0.43 > 0, Kurt = 3.87 > 3) VÀ phương án C gốc ('Chld40 bẹt và lệch trái': Skew = -0.17 < 0, Kurt = 2.21 < 3) ĐỀU ĐÚNG. Hiệu đính phương án…"
    },
    {
      "id": "q_94",
      "num": 94,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 94 (RV-THUD-K119-SVTN • Câu 11). Để mô tả biến tuổi (tuoi) của giới nam, biết biến gioi là kiểu chuỗi (string, nam: \"1\", nữ: \"0\"), ta dùng lệnh nào?",
      "options": [
        "A. sum tuoi if gioi==\"1\"",
        "B. sum tuoi if gioi==1",
        "C. sum tuoi, gioi=1",
        "D. sum tuoi, gioi==\"1\""
      ],
      "correct_idx": 0,
      "ans": "A. sum tuoi if gioi==\"1\"",
      "hint": "Gợi ý: Lệnh sum (summarize) dùng để mô tả các chỉ số cơ bản (N, Mean, SD, Min, Max) của biến định lượng tuoi.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh sum (summarize) dùng để mô tả các chỉ số cơ bản (N, Mean, SD, Min, Max) của biến định lượng tuoi. Để lọc riêng giới nam với biến gioi kiểu chuỗi (string), phải đặt điều kiện if gioi==\"1\" (dùng hai dấu bằng và có dấu ngoặc kép bao quanh giá trị chuỗi).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì thiếu dấu ngoặc kép quanh số 1, khi chạy với biến gioi kiểu string Stata sẽ báo lỗi 'type mismatch' (SVTN tô nhầm B; B chỉ đúng nếu biến gioi là kiểu số numeric). C và D đều sai cú pháp Stata vì đặt điều kiện lọc sau dấu phẩy (sau dấu phẩy là nơi khai báo tùy chọn options như detail) và thiếu từ khóa if.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH LỖI TÔ MÀU SVTN: SVTN tô vàng NHẦM B. Đề bài nêu rõ biến gioi có kiểu chuỗi (strings), nên giá trị \"1\" bắt buộc phải đặt trong dấu ngoặc kép. Đáp án đúng duy nhất là A.",
      "is_trap": true,
      "trap_note": "ĐÍNH CHÍNH LỖI TÔ MÀU SVTN: SVTN tô vàng NHẦM B. Đề bài nêu rõ biến gioi có kiểu chuỗi (strings), nên giá trị \"1\" bắt buộc phải đặt trong dấu ngoặc kép. Đáp án đúng duy nhất là A."
    },
    {
      "id": "q_95",
      "num": 95,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 95 (RV-THUD-K119-SVTN • Câu 12). Hiển thị họ tên (hoten), địa phương (diaphuong, kiểu string: \"ha noi\", \"phu tho\", \"hai phong\", ...) trong 100 bản ghi đầu tiên đối với những người có địa phương là Hà Nội, ta dùng lệnh nào?",
      "options": [
        "A. list hoten diaphuong if diaphuong==ha noi in 1/100",
        "B. list hoten diaphuong if diaphuong==\"ha noi\" in 1/100",
        "C. list hoten diaphuong if diaphuong=ha noi in f/100",
        "D. list hoten diaphuong, diaphuong==ha noi in1/100"
      ],
      "correct_idx": 1,
      "ans": "B. list hoten diaphuong if diaphuong==\"ha noi\" in 1/100",
      "hint": "Gợi ý: Lệnh list dùng để liệt kê giá trị các biến hoten và diaphuong.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh list dùng để liệt kê giá trị các biến hoten và diaphuong. Vì diaphuong là biến chuỗi (string) và chứa khoảng trắng, giá trị \"ha noi\" bắt buộc phải nằm trong dấu ngoặc kép và so sánh bằng toán tử ==. Phạm vi 100 bản ghi đầu tiên được chỉ định bằng mệnh đề in 1/100 (hoặc in f/100).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì thiếu dấu ngoặc kép quanh chuỗi \"ha noi\". C sai vì dùng một dấu bằng (=) thay vì == và thiếu dấu ngoặc kép quanh chuỗi (dù in f/100 là hợp lệ). D sai nhiều lỗi: đặt điều kiện sau dấu phẩy, thiếu từ khóa if, thiếu dấu ngoặc kép và viết dính liền in1/100.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa dấu ngoặc kép ASCII trong phương án B (đáp án SVTN tô hồng B là chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_96",
      "num": 96,
      "part": "Phần VI",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 96 (RV-THUD-K119-SVTN • Câu 13). Cho bảng kết quả hồi quy tuyến tính (regress sgpt sgot): Number of obs = 160, F(1, 158) = 122.80, Prob > F = 0.0000, R-squared = 0.4373, Adj R-squared = 0.4338, Root MSE = 18.407. Hỏi đâu là hệ số xác định?",
      "options": [
        "A. 0.0000",
        "B. 0.4373",
        "C. 0.4338",
        "D. 18.407"
      ],
      "correct_idx": 1,
      "ans": "B. 0.4373",
      "hint": "Gợi ý: Trong bảng kết quả lệnh regress của Stata, hệ số xác định (coefficient of determination, ký hiệu R²) tương ứng với dòng R-squared = 0.4373.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng kết quả lệnh regress của Stata, hệ số xác định (coefficient of determination, ký hiệu R²) tương ứng với dòng R-squared = 0.4373. Giá trị này cho biết 43.73% sự biến thiên của sgpt được giải thích bởi mô hình hồi quy tuyến tính theo sgot.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (0.0000) là giá trị p-value của kiểm định F toàn mô hình (Prob > F), đúng nếu đề hỏi mức ý nghĩa của mô hình hồi quy. C (0.4338) là hệ số xác định hiệu chỉnh (Adj R-squared), đúng nếu đề hỏi hệ số xác định đã hiệu chỉnh. D (18.407) là sai số chuẩn của phần dư (Root MSE).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng B chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_97",
      "num": 97,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 97 (RV-THUD-K119-SVTN • Câu 14). Cho bảng chéo (tab cochuong phu, expect row col): tại ô cochuong = khong và phu = co có 4 dòng giá trị lần lượt là 3 (Freq), 7.6 (Expected), 4.23 (Row %), 27.27 (Col %); tổng hàng cochuong = khong là 71; tổng cột phu = co là 11; tổng chung là 103. Giá trị 4.23 có ý nghĩa gì?",
      "options": [
        "A. Tỷ lệ có phù trong số không có cổ chướng",
        "B. Tỷ lệ không phù trong số không cổ chướng",
        "C. Tỷ lệ không cổ chướng trong số không phù và có phù",
        "D. Tỷ lệ không cổ chướng trong số có phù"
      ],
      "correct_idx": 0,
      "ans": "A. Tỷ lệ có phù trong số không có cổ chướng",
      "hint": "Gợi ý: Trong bảng tab của Stata khi hiển thị đủ các tùy chọn, thứ tự cố định từng dòng trong mỗi ô là: (1) Tần số quan sát (frequency = 3), (2) Tần số kỳ vọng (expected = 7.6), (3) Phần trăm theo hàng (row percentage = 3 /…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng tab của Stata khi hiển thị đủ các tùy chọn, thứ tự cố định từng dòng trong mỗi ô là: (1) Tần số quan sát (frequency = 3), (2) Tần số kỳ vọng (expected = 7.6), (3) Phần trăm theo hàng (row percentage = 3 / 71 × 100% = 4.23%), (4) Phần trăm theo cột (column percentage = 3 / 11 × 100% = 27.27%). Do đó 4.23% là tỷ lệ bệnh nhân có phù trong tổng số bệnh nhân không có cổ chướng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì tỷ lệ không phù trong số không cổ chướng là 68 / 71 = 95.77%. C sai vì tỷ lệ không cổ chướng trong tổng số bệnh nhân nghiên cứu (không phù và có phù) là 71 / 103 = 68.93%. D sai vì tỷ lệ không cổ chướng trong số có phù là phần trăm theo cột, bằng 3 / 11 = 27.27%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô hồng A chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_98",
      "num": 98,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 98 (RV-THUD-K119-SVTN • Câu 15). Cho bảng Two-sample t test with equal variances: nhóm nữ (Obs = 37, Mean = 6.181081, Std. Err. = 0.63909, Std. Dev. = 3.887433); nhóm nam (Obs = 68, Mean = 5.929412, Std. Err. = 0.509674, Std. Dev. = 4.20288); diff = mean(nu) - mean(nam) = 0.2516693, t = 0.3008, df = 103; Ha: diff < 0 có Pr(T < t) = 0.6179; Ha: diff != 0 có Pr(|T| > |t|) = 0.7642; Ha: diff > 0 có Pr(T > t) = 0.3821. Giá trị trung bình ± độ lệch chuẩn của nữ và kết luận kiểm định 1 phía (với độ tin cậy 95%) là gì?",
      "options": [
        "A. 6.181081 ± 0.63909, như nhau với p = 0.6179",
        "B. 6.181081 ± 0.63909, như nhau với p = 0.3821",
        "C. 6.181081 ± 3.887433, khác nhau với p = 0.7642",
        "D. 6.181081 ± 3.887433, là như nhau với p = 0.3821"
      ],
      "correct_idx": 3,
      "ans": "D. 6.181081 ± 3.887433, là như nhau với p = 0.3821",
      "hint": "Gợi ý: Thứ nhất, trung bình ± độ lệch chuẩn (Mean ± Std.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nThứ nhất, trung bình ± độ lệch chuẩn (Mean ± Std. Dev.) của nhóm nữ đọc trực tiếp từ cột Mean và Std. Dev. là 6.181081 ± 3.887433. Thứ hai, vì mean(nu) = 6.181081 > mean(nam) = 5.929412 nên diff = mean(nu) - mean(nam) = +0.2517 > 0; khi đọc kiểm định 1 phía ta chọn chiều phù hợp với hiệu mẫu quan sát là Ha: diff > 0 với p = Pr(T > t) = 0.3821. Do p = 0.3821 > 0.05, chưa đủ bằng chứng bác bỏ H₀ nên kết luận trung bình 2 nhóm là như nhau.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA và B sai vì lấy nhầm cột Std. Err. (sai số chuẩn = 0.63909) thay vì Std. Dev. (độ lệch chuẩn = 3.887433); riêng A còn chọn nhầm đuôi ngược Ha: diff < 0 (p = 0.6179). C sai vì dùng p = 0.7642 là kiểm định 2 phía và lại kết luận 'khác nhau' dù p > 0.05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng D chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_99",
      "num": 99,
      "part": "Phần VI",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 99 (RV-THUD-K119-SVTN • Câu 16). Cho bảng kết quả regress haptt hapttr (mô hình y = β₀ + β₁ × x): Obs = 160, F(1, 158) = 139.68, Prob > F = 0.0000, R-squared = 0.4692, Adj R-squared = 0.4659, Root MSE = 19.118; hapttr (Coef. = 1.385918, Std. Err. = 0.1172673, t = 11.82, P>|t| = 0.000, 95% CI [1.154304, 1.617532]); _cons (Coef. = 30.56342, Std. Err. = 9.81579, t = 3.11, P>|t| = 0.002, 95% CI [11.17633, 49.9505]). Nhận định nào sau đây là đúng, TRỪ?",
      "options": [
        "A. Hệ số xác định là 0.4692",
        "B. Với độ tin cậy 99% có thể kết luận huyết áp tâm thu và huyết áp tâm trương có tương quan nghịch biến",
        "C. Phương trình tương quan là: haptt = hapttr × 1.385918 + 30.56342",
        "D. Khoảng tin cậy 95% của hệ số β₀ là 11.17633 đến 49.9505"
      ],
      "correct_idx": 1,
      "ans": "B. Với độ tin cậy 99% có thể kết luận huyết áp tâm thu và huyết áp tâm trương có tương quan nghịch biến",
      "hint": "Gợi ý: Hệ số góc β₁ của hapttr là +1.385918 > 0 (dương) với p = 0.000 < 0.01, chứng tỏ huyết áp tâm thu (haptt) và huyết áp tâm trương (hapttr) có mối tương quan tuyến tính ĐỒNG BIẾN (thuận chiều) có ý nghĩa thống kê với đ…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nHệ số góc β₁ của hapttr là +1.385918 > 0 (dương) với p = 0.000 < 0.01, chứng tỏ huyết áp tâm thu (haptt) và huyết áp tâm trương (hapttr) có mối tương quan tuyến tính ĐỒNG BIẾN (thuận chiều) có ý nghĩa thống kê với độ tin cậy 99%, không phải nghịch biến. Do đó B là nhận định SAI (đáp án của câu hỏi TRỪ).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA đúng vì R-squared = 0.4692. C đúng vì biến phụ thuộc là haptt, hệ số góc β₁ = 1.385918, hằng số chặn β₀ (_cons) = 30.56342. D đúng vì dòng _cons (β₀) có cột [95% Conf. Interval] là [11.17633, 49.9505]. B chỉ đúng nếu hệ số góc β₁ mang dấu âm (< 0).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng B chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_100",
      "num": 100,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 100 (RV-THUD-K119-SVTN • Câu 17). So sánh trung bình glucose của 2 giới nam và nữ (gioi: 1=Nam, 0=Nữ) bằng Two-sample t test with equal variances thu được: nữ (Obs = 126, Mean = 8.673016, Std. Dev. = 5.184367); nam (Obs = 34, Mean = 7.473529, Std. Dev. = 4.972976); diff = mean(nu) - mean(nam) = 1.199486, 95% CI [-0.7628102, 3.161783]; t = 1.2073, df = 158; Ha: diff < 0 (Pr = 0.8854), Ha: diff != 0 (Pr = 0.2291), Ha: diff > 0 (Pr = 0.1146). Nhận định nào sau đây là đúng, TRỪ?",
      "options": [
        "A. Trung bình ± độ lệch chuẩn glucose của nhóm nam và nữ lần lượt là 7.473529 ± 4.972976 và 8.673016 ± 5.184367",
        "B. Khoảng tin cậy 95% của hiệu trung bình glucose giữa nhóm nữ và nam là -0.7628102 đến 3.161783",
        "C. Khoảng tin cậy 95% của hiệu trung bình glucose giữa nhóm nữ và nam có chứa 0 nên có thể kết luận trung bình glucose của 2 nhóm là không khác biệt",
        "D. Với độ tin cậy 95% có thể kết luận sự khác biệt trung bình glucose 2 nhóm là có ý nghĩa thống kê, p = 0.2291"
      ],
      "correct_idx": 3,
      "ans": "D. Với độ tin cậy 95% có thể kết luận sự khác biệt trung bình glucose 2 nhóm là có ý nghĩa thống kê, p = 0.2291",
      "hint": "Gợi ý: Kiểm định t hai mẫu (2 phía) cho giá trị p = Pr(|T| > |t|) = 0.2291 > 0.05.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nKiểm định t hai mẫu (2 phía) cho giá trị p = Pr(|T| > |t|) = 0.2291 > 0.05. Vì p > α = 0.05, ta chưa đủ bằng chứng để bác bỏ giả thuyết H₀ (diff = 0), tức là sự khác biệt trung bình glucose giữa nam và nữ KHÔNG có ý nghĩa thống kê với độ tin cậy 95%. Do đó D sai (đáp án của câu hỏi TRỪ).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA đúng với các số liệu Mean ± Std. Dev. của nhóm nam và nhóm nữ trên bảng (sau khi sửa lỗi gõ thiếu số 7 của đề review). B đúng vì hàng diff có [95% Conf. Interval] là [-0.7628102, 3.161783]. C đúng vì khoảng tin cậy 95% của hiệu trung bình chứa giá trị 0, hoàn toàn tương đương với p > 0.05 (không có sự khác biệt có ý nghĩa thống kê). D chỉ đúng nếu p < 0.05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nHiệu đính lỗi đánh máy nhỏ ở phương án A gốc (gõ thiếu chữ số 7: '8.63016' → sửa chuẩn theo bảng thành '8.673016') và chuẩn hóa thuật ngữ 'Khoảng tin cậy 95%'. Đáp án SVTN tô vàng D là chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_101",
      "num": 101,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 101 (RV-THUD-K119-SVTN • Câu 18). Để xem trung bình cholesterol sau 40 ngày điều trị (chld40) có giảm so với sau 30 ngày điều trị (chld30) của nam giới (gioi / numeric / 1: Nam, 0: Nữ) trong 50 bản ghi đầu tiên, câu lệnh nào sau đây đúng theo chuẩn cú pháp giáo trình ĐHYHN?",
      "options": [
        "A. ttest chld30=chld40 if gioi=1 in 1/50",
        "B. ttest chld30=chld40 if gioi==1 in f/50",
        "C. ttest chld30=chld40 in 1/50 if gioi==1",
        "D. ttest chld30=chld40 if gioi==\"1\" in f/50"
      ],
      "correct_idx": 1,
      "ans": "B. ttest chld30=chld40 if gioi==1 in f/50",
      "hint": "Gợi ý: Đây là bài toán so sánh trung bình ghép cặp (paired t-test) giữa hai thời điểm chld30 và chld40 trên cùng bệnh nhân nên dùng cú pháp ttest chld30 = chld40.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐây là bài toán so sánh trung bình ghép cặp (paired t-test) giữa hai thời điểm chld30 và chld40 trên cùng bệnh nhân nên dùng cú pháp ttest chld30 = chld40. Vì biến gioi có kiểu số (numeric), điều kiện lọc nam là if gioi==1 (không dùng ngoặc kép). Trong Stata, f là viết tắt của first (bản ghi thứ 1), nên in f/50 tương đương in 1/50. Thứ tự đặt if trước in tuân thủ đúng cú pháp chuẩn trong giáo trình ĐHYHN.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì dùng một dấu bằng (gioi=1) thay vì hai dấu bằng (==). C về mặt kỹ thuật Stata thực tế VẪN CHẠY ĐƯỢC và ra kết quả y hệt B vì Stata cho phép viết in trước if, nhưng theo quy ước chuẩn giáo trình ĐHYHN (if luôn đặt trước in) thì B là đáp án chuẩn được chọn. D sai vì biến gioi là kiểu số (numeric), đặt \"1\" trong dấu ngoặc kép sẽ gây lỗi 'type mismatch'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nLƯU Ý CHUYÊN MÔN STATA: Trong thực tế phần mềm Stata, CẢ B ('if gioi==1 in f/50') VÀ C ('in 1/50 if gioi==1') ĐỀU HỢP LỆ và cho ra kết quả hoàn toàn giống nhau (Stata cho phép hoán đổi vị trí mệnh đề if và in, còn 'f' là từ khóa viết tắt của bản ghi đầu tiên số 1). Chọn B theo đúng quy ước chuẩn hóa trong giáo trình Tin học Ứng dụng ĐHYHN (cú pháp mẫu: command varlist [if] [in] [, options] đặt if trước in, trùng với đáp án SVTN tô vàng B).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_102",
      "num": 102,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 102 (RV-THUD-K119-SVTN • Câu 19). So sánh tỷ lệ nam giới (gioi / numeric / 1: Nam, 0: Nữ) hút thuốc lá (hutthuoc / 1: có hút thuốc, 0: không hút thuốc) với giá trị 0.35 thì dùng lệnh nào dưới đây?",
      "options": [
        "A. prtest hutthuoc=.35 if gioi==1",
        "B. prtest hutthuoc=.35 if gioi=1",
        "C. prtest hutthuoc=.65 if gioi!=0",
        "D. bitest hutthuoc=.35 if gioi==\"1\""
      ],
      "correct_idx": 0,
      "ans": "A. prtest hutthuoc=.35 if gioi==1",
      "hint": "Gợi ý: Lệnh prtest (proportion test) dùng để kiểm định so sánh một tỷ lệ mẫu (biến nhị phân 0/1) với một tỷ lệ lý thuyết (0.35, có thể viết gọn là .35) bằng xấp xỉ chuẩn Z.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh prtest (proportion test) dùng để kiểm định so sánh một tỷ lệ mẫu (biến nhị phân 0/1) với một tỷ lệ lý thuyết (0.35, có thể viết gọn là .35) bằng xấp xỉ chuẩn Z. Với biến gioi kiểu số (numeric), điều kiện lọc nam giới là if gioi==1.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì dùng một dấu bằng (gioi=1) trong mệnh đề if thay vì ==. C sai vì so sánh với 0.65 thay vì 0.35 (C chỉ đúng nếu đề hỏi so sánh tỷ lệ KHÔNG hút thuốc với 0.65 và biến mã hóa ngược lại). D sai vì biến gioi kiểu số nên đặt \"1\" trong ngoặc kép sẽ báo lỗi 'type mismatch' (ngoài ra bitest dùng cho kiểm định nhị thức chính xác khi cỡ mẫu nhỏ, cú pháp cũng cần gioi==1).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng A chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_103",
      "num": 103,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 103 (RV-THUD-K119-SVTN • Câu 20). So sánh tỷ lệ béo phì (plbeophi / numeric / 1: tăng, 0: bình thường) với giá trị 0.35 bằng kiểm định 2 phía (One-sample test of proportion): Number of obs = 160, Mean = 0.38125, Std. Err. = 0.0383975, 95% CI [0.3059924, 0.4565076], z = 0.8287; Ha: p < 0.35 (Pr = 0.7964), Ha: p != 0.35 (Pr = 0.4073), Ha: p > 0.35 (Pr = 0.2036). Nhận định nào sau đây KHÔNG đúng?",
      "options": [
        "A. Tỷ lệ béo phì trong khảo sát là 38.13%",
        "B. Tỷ lệ không béo phì trong khảo sát là 61.87%",
        "C. Với độ tin cậy 95% có thể chấp nhận tỷ lệ béo phì là 35%, p = 0.4073",
        "D. Với độ tin cậy 95% có thể chấp nhận tỷ lệ béo phì là 35%, p = 0.7064"
      ],
      "correct_idx": 3,
      "ans": "D. Với độ tin cậy 95% có thể chấp nhận tỷ lệ béo phì là 35%, p = 0.7064",
      "hint": "Gợi ý: Với kiểm định 2 phía (Ha: p != 0.35), giá trị p-value trên bảng là Pr(|Z| > |z|) = 0.4073 (không phải 0.7064; con số 0.7064 hoàn toàn không tồn tại trên bảng).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVới kiểm định 2 phía (Ha: p != 0.35), giá trị p-value trên bảng là Pr(|Z| > |z|) = 0.4073 (không phải 0.7064; con số 0.7064 hoàn toàn không tồn tại trên bảng). Do đó D là nhận định KHÔNG đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA đúng vì Mean = 0.38125 = 38.125% ≈ 38.13%. B đúng vì tỷ lệ không béo phì là 100% - 38.13% = 61.87% (chính xác là 61.875%). C đúng vì kiểm định 2 phía cho p = 0.4073 > 0.05 nên chưa đủ bằng chứng bác bỏ H₀: p = 0.35, có thể chấp nhận tỷ lệ béo phì là 35% ở độ tin cậy 95%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng D chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_104",
      "num": 104,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 104 (RV-THUD-K119-SVTN • Câu 21). Kiểm định 2 phía mối liên quan giữa tình trạng điều trị đái tháo đường (dtdtd, hàng: 0=Ko thuong xuyen, 1=co thuong xuyen) và tình trạng hút thuốc lá (hutthuoc, cột: 0=ko hut, 1=co hut): Ko thuong xuyen & 0 [91; E=92.5; Row=80.53%; Col=69.47%]; Ko thuong xuyen & 1 [22; E=20.5; Row=19.47%; Col=75.86%]; co thuong xuyen & 0 [40; E=38.5; Row=85.11%; Col=30.53%]; co thuong xuyen & 1 [7; E=8.5; Row=14.89%; Col=24.14%]; Total = 160. Pearson chi2(1) = 0.4683, Pr = 0.494; Fisher's exact = 0.653; 1-sided Fisher's exact = 0.329. Nhận định nào dưới đây đúng?",
      "options": [
        "A. Tỷ lệ hút thuốc lá ở bệnh nhân điều trị đái tháo đường thường xuyên là 85.11%",
        "B. Tỷ lệ bệnh nhân không điều trị đái tháo đường thường xuyên trong nhóm hút thuốc lá là 69.47%",
        "C. Có thể kết luận tình trạng điều trị đái tháo đường và hút thuốc không liên quan với độ tin cậy 95%, p = 0.494",
        "D. Có thể kết luận tình trạng điều trị đái tháo đường và hút thuốc không liên quan với độ tin cậy 95%, p = 0.653"
      ],
      "correct_idx": 2,
      "ans": "C. Có thể kết luận tình trạng điều trị đái tháo đường và hút thuốc không liên quan với độ tin cậy 95%, p = 0.494",
      "hint": "Gợi ý: Cả 4 ô trong bảng 2×2 đều có tần số kỳ vọng E ≥ 5 (nhỏ nhất là E = 8.5 ≥ 5), do đó ta sử dụng kết quả kiểm định Khi bình phương (Pearson chi2) với p = 0.494.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCả 4 ô trong bảng 2×2 đều có tần số kỳ vọng E ≥ 5 (nhỏ nhất là E = 8.5 ≥ 5), do đó ta sử dụng kết quả kiểm định Khi bình phương (Pearson chi2) với p = 0.494. Vì p = 0.494 > 0.05, kết luận không có mối liên quan có ý nghĩa thống kê giữa hai biến ở độ tin cậy 95%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì 85.11% là tỷ lệ KHÔNG hút thuốc (cột 0) ở nhóm điều trị thường xuyên; tỷ lệ CÓ hút thuốc (cột 1) ở nhóm này là 14.89%. B sai vì 69.47% là tỷ lệ không điều trị thường xuyên trong nhóm KHÔNG hút thuốc (cột 0); trong nhóm CÓ hút thuốc (cột 1), tỷ lệ này là 75.86%. D sai vì p = 0.653 là của kiểm định Fisher's exact, chỉ dùng khi có ít nhất 1 ô trong bảng 2×2 có tần số kỳ vọng E < 5.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng C chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_105",
      "num": 105,
      "part": "Phần VI",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 105 (RV-THUD-K119-SVTN • Câu 22). Cho bảng tabstat của 4 biến huyết học: hb (mean = 8.408791, p50 = 9, sd = 3.028518, variance = 9.171922, N = 91); bc (mean = 16.18391, p50 = 13.2, sd = 10.48146, variance = 109.8609, N = 87); tc (mean = 143.9474, p50 = 135, sd = 93.28826, variance = 8702.7, N = 38); mc (mean = 5.628571, p50 = 4, sd = 3.796947, variance = 14.41681, N = 35). Nhận định nào dưới đây là đúng, TRỪ?",
      "options": [
        "A. Trung bình ± độ lệch chuẩn của hb là 8.408791 ± 3.028518",
        "B. Phương sai của bc là 109.8609",
        "C. Chỉ có 35 bệnh nhân trong khảo sát có thông tin về mc",
        "D. Trung bình tc là 135"
      ],
      "correct_idx": 3,
      "ans": "D. Trung bình tc là 135",
      "hint": "Gợi ý: Trên bảng, giá trị 135 của biến tc nằm ở dòng p50 — đây là TRUNG VỊ (median, phân vị thứ 50), không phải giá trị trung bình.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrên bảng, giá trị 135 của biến tc nằm ở dòng p50 — đây là TRUNG VỊ (median, phân vị thứ 50), không phải giá trị trung bình. Giá trị trung bình (mean) của tc là 143.9474. Do đó D là nhận định SAI (đáp án của câu hỏi TRỪ).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA đúng với dòng mean (8.408791) và sd (3.028518) của biến hb. B đúng với dòng variance (109.8609) của biến bc. C đúng với dòng N (số quan sát không khuyết = 35) của biến mc. D chỉ đúng nếu sửa từ 'Trung bình' thành 'Trung vị'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SVTN tô vàng D chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_106",
      "num": 106,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 106 (RV-THUD-K119-SVTN • Câu 23). So sánh phương sai của chiều cao (chieucao) giữa 2 nhóm nam và nữ (gioi / numeric / 1: Nam, 0: Nữ) bằng kiểm định 1 phía (Variance ratio test / sdtest) thu được: nữ (Obs = 126, Mean = 152.381, Std. Dev. = 5.776999); nam (Obs = 34, Mean = 162.7941, Std. Dev. = 4.422939); ratio = sd(nu) / sd(nam), f = 1.7060, df = (125, 33); Ha: ratio < 1 có Pr(F < f) = 0.9615; Ha: ratio != 1 có 2*Pr(F > f) = 0.0771; Ha: ratio > 1 có Pr(F > f) = 0.0385. Nhận định nào dưới đây là đúng?",
      "options": [
        "A. Phương sai của 2 nhóm là như nhau với độ tin cậy 95%, p = 0.771",
        "B. Phương sai của nhóm nam thực sự bé hơn nhóm nữ với độ tin cậy 95%, p = 0.0385",
        "C. Không đủ kết luận so sánh phương sai của 2 nhóm",
        "D. Phương sai của 2 nhóm là như nhau với độ tin cậy 95%, p = 0.9615"
      ],
      "correct_idx": 1,
      "ans": "B. Phương sai của nhóm nam thực sự bé hơn nhóm nữ với độ tin cậy 95%, p = 0.0385",
      "hint": "Gợi ý: Ta có tỷ số ratio = sd(nu) / sd(nam) = 5.776999 / 4.422939 > 1 (tương ứng f = 1.7060 > 1).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTa có tỷ số ratio = sd(nu) / sd(nam) = 5.776999 / 4.422939 > 1 (tương ứng f = 1.7060 > 1). Do đề yêu cầu kiểm định 1 phía, ta phải chọn đối thuyết phù hợp với chiều quan sát thực tế là Ha: ratio > 1 (tức sd(nu) > sd(nam), hay phương sai nhóm nam bé hơn phương sai nhóm nữ). Giá trị p-value tương ứng là Pr(F > f) = 0.0385 < 0.05, đủ bằng chứng bác bỏ H₀ với độ tin cậy 95% và kết luận phương sai nhóm nam thực sự bé hơn nhóm nữ.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai cả hai điểm: p kiểm định 2 phía trên bảng là 0.0771 (không phải 0.771) và đề đang yêu cầu kiểm định 1 phía (nếu đề hỏi kiểm định 2 phía và ghi đúng p = 0.0771 > 0.05 thì mới kết luận phương sai 2 nhóm như nhau). C sai vì bảng cung cấp đầy đủ thông tin để kết luận. D sai (SVTN tô nhầm) vì p = 0.9615 ứng với đối thuyết ngược chiều mẫu là Ha: ratio < 1.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH LỖI TÔ MÀU NGHIÊM TRỌNG CỦA SVTN: SVTN tô vàng NHẦM D (p = 0.9615 là đuôi ngược Ha: ratio < 1). Thực tế sd(nu) = 5.777 > sd(nam) = 4.423 nên ratio > 1 (f = 1.7060 > 1), khi đọc kiểm định 1 phía PHẢI đọc ở đuôi Ha: ratio > 1 với Pr(F > f) = 0.0385 < 0.05. Đáp án đúng duy nhất là B!",
      "is_trap": true,
      "trap_note": "ĐÍNH CHÍNH LỖI TÔ MÀU NGHIÊM TRỌNG CỦA SVTN: SVTN tô vàng NHẦM D (p = 0.9615 là đuôi ngược Ha: ratio < 1). Thực tế sd(nu) = 5.777 > sd(nam) = 4.423 nên ratio > 1 (f = 1.7060 > 1), khi đọc kiểm định 1 phía PHẢI đọc ở đuôi Ha: ratio > 1 với Pr(F > f) = 0.0385 <…"
    },
    {
      "id": "q_107",
      "num": 107,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 107 (Rv-THUD-K118-SVTN • Câu 24). Mô tả biến định lượng ALT (alt) theo tiền sử uống rượu (tsur) dùng lệnh nào?",
      "options": [
        "A. tab tsur, sum(alt)",
        "B. tab tsur sum(alt)",
        "C. tab tsur, sum alt",
        "D. tab alt, sum(tsur)"
      ],
      "correct_idx": 0,
      "ans": "A. tab tsur, sum(alt)",
      "hint": "Gợi ý: Trong Stata, để mô tả (Mean, SD, Freq) một biến định lượng (alt) theo các phân nhóm của một biến phân loại (tsur), ta dùng lệnh tab <biến phân loại>, sum(<biến định lượng>).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, để mô tả (Mean, SD, Freq) một biến định lượng (alt) theo các phân nhóm của một biến phân loại (tsur), ta dùng lệnh tab <biến phân loại>, sum(<biến định lượng>). Tùy chọn sum() phải đặt sau dấu phẩy và tên biến định lượng nằm trong ngoặc đơn.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì thiếu dấu phẩy ngăn cách giữa tên biến và tùy chọn sum(alt). C sai vì biến alt phải đặt trong cặp ngoặc đơn sum(alt). D sai vì đảo ngược vai trò hai biến: đặt biến định lượng alt làm biến phân loại hàng và biến phân loại tsur vào trong sum().\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SV khoanh A chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_108",
      "num": 108,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 108 (Rv-THUD-K118-SVTN • Câu 25). Các toán tử sau trong Stata là toán tử logic, TRỪ:",
      "options": [
        "A. &",
        "B. |",
        "C. ~",
        "D. ~="
      ],
      "correct_idx": 3,
      "ans": "D. ~=",
      "hint": "Gợi ý: Trong Stata, ~= (cũng như !=) là toán tử QUAN HỆ (so sánh khác nhau), không phải toán tử logic.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, ~= (cũng như !=) là toán tử QUAN HỆ (so sánh khác nhau), không phải toán tử logic. Ba toán tử logic chuẩn của Stata là & (VÀ), | (HOẶC) và ~ hoặc ! (PHỦ ĐỊNH).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (&) là toán tử logic VÀ (AND). B (|) là toán tử logic HOẶC (OR). C (~) là toán tử logic PHỦ ĐỊNH (NOT). Cả A, B, C đều đúng là toán tử logic nên không phải đáp án của câu hỏi TRỪ.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SV khoanh D chính xác).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_109",
      "num": 109,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 109 (Rv-THUD-K118-SVTN • Câu 26). Cho các biến ldld0, ldld30, ldld40 (nồng độ LDL-cholesterol ở các ngày điều trị khác nhau). Sử dụng lệnh nào để tạo biến LNldl lưu giá trị lớn nhất trong các lần đo của mỗi bệnh nhân?",
      "options": [
        "A. egen LNldl = rowmax(ldld0 ldld30 ldld40)",
        "B. gen LNldl = rowmax(ldld0 ldld30 ldld40)",
        "C. egen LNldl = rowmed(ldld0 ldld30 ldld40)",
        "D. egen LNldl = rowmin(ldld0 ldld30 ldld40)"
      ],
      "correct_idx": 0,
      "ans": "A. egen LNldl = rowmax(ldld0 ldld30 ldld40)",
      "hint": "Gợi ý: Hàm rowmax() là hàm mở rộng thuộc nhóm lệnh egen (không dùng với gen), dùng để tìm giá trị lớn nhất theo từng hàng (từng bệnh nhân) trên danh sách biến cho trước.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nHàm rowmax() là hàm mở rộng thuộc nhóm lệnh egen (không dùng với gen), dùng để tìm giá trị lớn nhất theo từng hàng (từng bệnh nhân) trên danh sách biến cho trước.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì lệnh gen không hỗ trợ hàm rowmax() (muốn dùng gen phải viết gen LNldl = max(ldld0, ldld30, ldld40)). C sai vì rowmed() (thực tế trong Stata là rowmedian()) dùng để tính trung vị theo hàng. D sai vì rowmin() dùng để tìm giá trị nhỏ nhất theo hàng.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐiền rõ danh sách biến ldld0 ldld30 ldld40 thay cho dấu chấm lửng (...) trong bản review K118; đáp án SV khoanh A là chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_110",
      "num": 110,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 110 (Rv-THUD-K118-SVTN • Câu 27). Đếm số bệnh nhân u sùi (dangu: sui=1, loet=2, thamnhiem=3) ở vị trí trực tràng (vitriu: dt phai=1, dt ngang=2, dt xuong=3, dt xichma=4, truc trang=5) đã di căn (dican: co=1, khong=0), ta dùng lệnh nào?",
      "options": [
        "A. count if dangu == 1 & vitriu == 5 & dican != 0",
        "B. count if dangu = 1 & vitriu = 5 & dican = 1",
        "C. count if dangu == 1 and vitriu == 5 & dican == 1",
        "D. count dangu == 1 & vitriu == 5 & dican == 1"
      ],
      "correct_idx": 0,
      "ans": "A. count if dangu == 1 & vitriu == 5 & dican != 0",
      "hint": "Gợi ý: Lệnh A đúng hoàn toàn cú pháp Stata: dùng từ khóa if, phép so sánh bằng ==, toán tử VÀ (&).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh A đúng hoàn toàn cú pháp Stata: dùng từ khóa if, phép so sánh bằng ==, toán tử VÀ (&). Với biến nhị phân dican (1=có, 0=không, không có missing), điều kiện dican != 0 tương đương với dican == 1 (đã di căn).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì dùng một dấu bằng (=) thay vì hai dấu bằng (==) trong điều kiện so sánh. C sai vì dùng từ khóa and thay vì ký hiệu &. D sai vì thiếu từ khóa if trước biểu thức điều kiện.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nKhông cần hiệu đính (đề gốc và đáp án SV khoanh A chính xác; giả định biến dican không có giá trị missing).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_111",
      "num": 111,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 111 (Rv-THUD-K118-SVTN • Câu 28). So sánh giá trị trung bình creatinin trước (ceatruoc) và sau (ceasau) điều trị ở những bệnh nhân sử dụng loại thuốc B (loaithuoc: A=1, B=2, C=3). Biết mỗi bệnh nhân chỉ sử dụng một loại thuốc, ta dùng lệnh nào?",
      "options": [
        "A. ttest ceatruoc = ceasau if loaithuoc == 2",
        "B. ttest ceatruoc = ceasau, loaithuoc == 2",
        "C. ttest ceatruoc = ceasau, by(loaithuoc == 2)",
        "D. ttest ceatruoc = ceasau if loaithuoc = 2"
      ],
      "correct_idx": 0,
      "ans": "A. ttest ceatruoc = ceasau if loaithuoc == 2",
      "hint": "Gợi ý: So sánh giá trị trước và sau điều trị trên cùng một nhóm bệnh nhân (nhóm thuốc B) là kiểm định t ghép cặp (paired t-test), cú pháp chuẩn là ttest var1 = var2 if <điều kiện>.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nSo sánh giá trị trước và sau điều trị trên cùng một nhóm bệnh nhân (nhóm thuốc B) là kiểm định t ghép cặp (paired t-test), cú pháp chuẩn là ttest var1 = var2 if <điều kiện>. Để giới hạn phân tích riêng trên nhóm thuốc B (mã hóa = 2), ta đặt mệnh đề if loaithuoc == 2 ngay trước dấu phẩy (nếu có tùy chọn).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì đặt điều kiện sau dấu phẩy và thiếu từ khóa if. C sai nghiêm trọng (SV khoanh nhầm C) vì tùy chọn by(groupvar) chỉ dùng cho kiểm định t hai mẫu độc lập (ttest var, by(groupvar)), không dùng cho kiểm định ghép cặp hai biến và không chấp nhận biểu thức logic bên trong by(). D sai vì dùng một dấu bằng (=) thay vì hai dấu bằng (==) trong điều kiện if.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH LỖI KHOANH NHẦM CỦA SV VÀ HIỆU ĐÍNH ĐỀ: (1) SV khoanh NHẦM C — đây là lệnh ttest ghép cặp (paired t-test), hoàn toàn KHÔNG dùng tùy chọn by(...) và càng không thể viết biểu thức so sánh trong by(). (2) Sửa lỗi gõ đánh máy ở A gốc ('ceetruoc' → 'ceatruoc'). (3) Bổ sung phương án D bị khuyết ('..') thành 'ttest ceatruoc = ceasau if loaithuoc = 2'. Đáp án đúng duy nhất là A.",
      "is_trap": true,
      "trap_note": "ĐÍNH CHÍNH LỖI KHOANH NHẦM CỦA SV VÀ HIỆU ĐÍNH ĐỀ: (1) SV khoanh NHẦM C — đây là lệnh ttest ghép cặp (paired t-test), hoàn toàn KHÔNG dùng tùy chọn by(...) và càng không thể viết biểu thức so sánh trong by(). (2) Sửa lỗi gõ đánh máy ở A gốc ('ceetruoc' → 'ceat…"
    },
    {
      "id": "q_112",
      "num": 112,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 112 (Rv-THUD-K118-SVTN • Câu 29). Dùng lệnh nào để tạo được bảng chéo có biến hàng là gioi tinh (nu, nam), biến cột là dieu tri dtd (Ko thuong, co thuong), trong đó mỗi ô hiển thị đủ 4 dòng theo thứ tự: tần số quan sát, tần số kỳ vọng, phần trăm hàng và phần trăm cột (ví dụ ô nu - Ko thuong: 87; 89.0; 69.05; 76.99)?",
      "options": [
        "A. tab gioi dtdtd, row col expect",
        "B. tab dtdtd gioi, row col expect",
        "C. tab gioi dtdtd, row col",
        "D. tab gioi dtdtd, cell expect"
      ],
      "correct_idx": 0,
      "ans": "A. tab gioi dtdtd, row col expect",
      "hint": "Gợi ý: Trong lệnh tab var1 var2, biến viết trước (gioi) hiển thị ở hàng và biến viết sau (dtdtd) hiển thị ở cột.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh tab var1 var2, biến viết trước (gioi) hiển thị ở hàng và biến viết sau (dtdtd) hiển thị ở cột. Để hiển thị đồng thời tần số kỳ vọng (expected frequency = 89.0), phần trăm hàng (row = 87/126 = 69.05%) và phần trăm cột (col = 87/113 = 76.99%), ta cần khai báo đủ 3 tùy chọn row, col và expect (hoặc expected) sau dấu phẩy (thứ tự các tùy chọn có thể viết bất kỳ).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì đảo vị trí hai biến khiến dtdtd nằm ở hàng và gioi nằm ở cột. C sai vì thiếu tùy chọn expect nên bảng sẽ chỉ có 3 dòng mỗi ô (thiếu dòng tần số kỳ vọng 89.0). D sai vì tùy chọn cell tính phần trăm trên tổng chung (87/160 = 54.38%) thay vì phần trăm hàng và cột.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nBổ sung phương án D bị khuyết ('....') thành 'tab gioi dtdtd, cell expect'; đáp án SV khoanh A là chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_113",
      "num": 113,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 113 (Rv-THUD-K118-SVTN • Câu 30). Cho bảng chéo giữa giaidoan (hàng: giai doan a, b, c) và dangu (cột: sui, loet, tham nhiem) hiển thị đủ 4 dòng (Freq, Expected, Row %, Col %). Tại ô (giai doan b, loet) có các giá trị: 8; 9.3; 25.81; 33.33 (tổng hàng giai doan b = 31; tổng cột loet = 24; tổng chung = 80). Số 33.33 trong bảng có ý nghĩa gì?",
      "options": [
        "A. Tỷ lệ bệnh nhân giai đoạn b trong số các bệnh nhân u loét",
        "B. Tỷ lệ u loét trong số các bệnh nhân giai đoạn b",
        "C. Tỷ lệ bệnh nhân vừa ở giai đoạn b vừa có u loét trong tổng số bệnh nhân nghiên cứu",
        "D. Tỷ lệ bệnh nhân u loét trong tổng số bệnh nhân nghiên cứu"
      ],
      "correct_idx": 0,
      "ans": "A. Tỷ lệ bệnh nhân giai đoạn b trong số các bệnh nhân u loét",
      "hint": "Gợi ý: Trong mỗi ô 4 dòng của bảng tab Stata, dòng thứ 4 là phần trăm theo cột (Col %).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong mỗi ô 4 dòng của bảng tab Stata, dòng thứ 4 là phần trăm theo cột (Col %). Kiểm tra phép tính: 8 / 24 × 100% = 33.33% (với 24 là tổng cột u loét). Vì mẫu số là tổng số bệnh nhân u loét, 33.33% chính là tỷ lệ bệnh nhân ở giai đoạn b trong nhóm bệnh nhân u loét.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì tỷ lệ u loét trong số bệnh nhân giai đoạn b là phần trăm theo hàng (dòng 3): 8 / 31 × 100% = 25.81%. C sai vì tỷ lệ ô trên tổng chung (cell %) là 8 / 80 × 100% = 10.00%. D sai vì tỷ lệ u loét trong toàn nghiên cứu là 24 / 80 × 100% = 30.00%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nDiễn đạt chuẩn xác lại các phương án và bổ sung phương án D bị khuyết trong bản review K118; đáp án SV khoanh A là chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_114",
      "num": 114,
      "part": "Phần VI",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 114 (Rv-THUD-K118-SVTN • Câu 31). Đếm số bệnh nhân nam trên 60 tuổi và bệnh nhân nữ trên 55 tuổi (biết biến gioi kiểu số numeric: 1 = Nam, 0 = Nữ):",
      "options": [
        "A. count if (gioi == 1 & tuoi > 60) | (gioi == 0 & tuoi > 55)",
        "B. count if (gioi == \"1\" & tuoi > 60) | (gioi == \"0\" & tuoi > 55)",
        "C. count if (gioi == 1 & tuoi > 60) & (gioi == 0 & tuoi > 55)",
        "D. count if (gioi == \"1\" & tuoi > 60) & (gioi == \"0\" & tuoi > 55)"
      ],
      "correct_idx": 0,
      "ans": "A. count if (gioi == 1 & tuoi > 60) | (gioi == 0 & tuoi > 55)",
      "hint": "Gợi ý: Với biến gioi là kiểu số (numeric), các giá trị 1 và 0 viết trực tiếp không cần dấu ngoặc kép.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVới biến gioi là kiểu số (numeric), các giá trị 1 và 0 viết trực tiếp không cần dấu ngoặc kép. Để đếm gộp hai nhóm đối tượng rời nhau (nam > 60 tuổi và nữ > 55 tuổi), bắt buộc nối hai cụm điều kiện bằng toán tử HOẶC (|).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai khi gioi là kiểu số (báo lỗi type mismatch); tuy nhiên B sẽ là đáp án ĐÚNG nếu đề quy định biến gioi thuộc kiểu chuỗi (string). C và D đều sai vì dùng toán tử VÀ (&) nối hai nhóm giới tính xung khắc nhau, dẫn đến kết quả luôn bằng 0.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nLƯU Ý ĐỀ GỐC K118: Bản review K118 không ghi rõ kiểu dữ liệu của biến gioi (numeric hay string). Hiệu đính ghi rõ '(gioi kiểu số numeric: 1 = Nam, 0 = Nữ)' để phương án A (SV khoanh A) là đáp án đúng duy nhất; nếu đề thi thật quy định gioi là kiểu string (như Câu 5 đề K119) thì đáp án đúng phải là B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_115",
      "num": 115,
      "part": "Phần VI",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 115 (Rv-THUD-K118-SVTN • Câu 32). Cho bảng chỉ số độ lệch (Skewness) và độ nhọn (Kurtosis) của các biến LDL-cholesterol (ldld0, ldld30, ldld40, ldld60). Theo quy ước chuẩn trong Stata, nhận xét nào sau đây về hình dạng đồ thị phân bố là ĐÚNG?",
      "options": [
        "A. Biến có Skewness > 0 và Kurtosis > 3 có đồ thị lệch phải và nhọn hơn phân bố chuẩn",
        "B. Biến có Skewness > 0 và Kurtosis < 3 có đồ thị lệch trái và nhọn hơn phân bố chuẩn",
        "C. Biến có Skewness < 0 và Kurtosis > 3 có đồ thị lệch phải và bẹt hơn phân bố chuẩn",
        "D. Biến có Skewness < 0 và Kurtosis < 3 có đồ thị đối xứng và nhọn hơn phân bố chuẩn"
      ],
      "correct_idx": 0,
      "ans": "A. Biến có Skewness > 0 và Kurtosis > 3 có đồ thị lệch phải và nhọn hơn phân bố chuẩn",
      "hint": "Gợi ý: Trong Stata, phân bố chuẩn lý tưởng có Skewness = 0 và Kurtosis = 3.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, phân bố chuẩn lý tưởng có Skewness = 0 và Kurtosis = 3. Khi Skewness > 0, phân bố lệch phải (đuôi kéo dài về phía giá trị lớn); khi Skewness < 0, phân bố lệch trái. Khi Kurtosis > 3, đỉnh đồ thị nhọn hơn chuẩn (leptokurtic); khi Kurtosis < 3, đỉnh đồ thị bẹt hơn chuẩn (platykurtic).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai cả hai vế: Skewness > 0 là lệch phải (không phải lệch trái) và Kurtosis < 3 là bẹt hơn chuẩn (không phải nhọn). C sai cả hai vế: Skewness < 0 là lệch trái và Kurtosis > 3 là nhọn hơn chuẩn. D sai vì Skewness < 0 là lệch trái (chỉ đối xứng khi Skewness ≈ 0) và Kurtosis < 3 là bẹt hơn chuẩn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nBản review K118 chỉ ghi tóm tắt dạng bài ('Cho bảng có gt sk và kur của các biến ldld0, ldld30, ldld40 và ldld60, chọn đáp án đúng'). Đã chuẩn hóa thành câu hỏi trắc nghiệm hoàn chỉnh kiểm tra đúng quy tắc đọc Skewness và Kurtosis trong Stata.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_116",
      "num": 116,
      "part": "Phần VI",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 116 (Rv-THUD-K118-SVTN • Câu 33). Để biết tỷ lệ điều trị đái tháo đường thường xuyên của bệnh nhân nam, ta dùng lệnh nào?",
      "options": [
        "A. tab gioi dtdtd, row",
        "B. tab gioi dtdtd, col",
        "C. tab dtdtd gioi, row",
        "D. tab gioi dtdtd, cell"
      ],
      "correct_idx": 0,
      "ans": "A. tab gioi dtdtd, row",
      "hint": "Gợi ý: Muốn tính tỷ lệ điều trị thường xuyên trong số bệnh nhân nam, mẫu số là tổng số bệnh nhân nam (theo biến gioi).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nMuốn tính tỷ lệ điều trị thường xuyên trong số bệnh nhân nam, mẫu số là tổng số bệnh nhân nam (theo biến gioi). Khi đặt gioi làm biến hàng (viết trước) và dtdtd làm biến cột (viết sau), tùy chọn row sẽ tính phần trăm theo từng hàng (tổng hàng nam = 100%).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì col tính tỷ lệ nam trong số người điều trị thường xuyên. C sai vì với thứ tự tab dtdtd gioi, biến gioi nằm ở cột nên muốn tính tỷ lệ trên nhóm nam phải dùng tùy chọn col, không phải row. D sai vì cell tính tỷ lệ trên tổng số bệnh nhân toàn mẫu.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nBổ sung phương án D bị khuyết ('...') thành 'tab gioi dtdtd, cell'; đáp án SV khoanh A là chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_117",
      "num": 117,
      "part": "Phần VI",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 117 (Rv-THUD-K118-SVTN • Câu 34). Để so sánh giá trị trung bình của một biến định lượng phân bố chuẩn giữa 2 nhóm độc lập (có kèm điều kiện lọc), biết phương sai của 2 nhóm là khác biệt có ý nghĩa thống kê, ta dùng cấu trúc lệnh nào trong Stata?",
      "options": [
        "A. ttest var if ..., by(groupvar)",
        "B. ttest var if ..., by(groupvar) unequal",
        "C. ttest var1 = var2 if ..., unequal",
        "D. sdtest var if ..., by(groupvar) unequal"
      ],
      "correct_idx": 1,
      "ans": "B. ttest var if ..., by(groupvar) unequal",
      "hint": "Gợi ý: Khi so sánh trung bình 2 mẫu độc lập có phân bố chuẩn nhưng phương sai 2 nhóm khác nhau (kiểm định sdtest có p < 0.05), ta phải dùng kiểm định t với tùy chọn unequal (xấp xỉ bậc tự do Satterthwaite): ttest var if <đ…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nKhi so sánh trung bình 2 mẫu độc lập có phân bố chuẩn nhưng phương sai 2 nhóm khác nhau (kiểm định sdtest có p < 0.05), ta phải dùng kiểm định t với tùy chọn unequal (xấp xỉ bậc tự do Satterthwaite): ttest var if <điều kiện>, by(groupvar) unequal.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì không có tùy chọn unequal, Stata mặc định giả định phương sai 2 nhóm bằng nhau (A chỉ đúng khi kiểm định sdtest cho thấy phương sai 2 nhóm như nhau, p ≥ 0.05). C sai vì ttest var1 = var2 là cú pháp kiểm định t ghép cặp, không có tùy chọn unequal. D sai vì sdtest là lệnh kiểm định so sánh phương sai, không phải so sánh trung bình.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nHiệu đính lỗi chính tả đề gốc ('thương sai' → 'phương sai') và hoàn thiện đầy đủ 4 phương án trắc nghiệm (bổ sung C, D bị khuyết); đáp án SV khoanh B là chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_118",
      "num": 118,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 118 (Rv-THUD-K118-SVTN • Câu 35). Cho 3 bảng kết quả so sánh ceasau theo gioi: (1) sdtest ceasau, by(gioi): nữ (Obs = 35, Mean = 2.103714, Std. Err. = 0.2477343, Std. Dev. = 1.465616), nam (Obs = 45, Mean = 2.732667, Std. Err. = 0.3861647, Std. Dev. = 2.590472), f = 0.3201, Ha: ratio != 1 có 2*Pr(F < f) = 0.0009; (2) Two-sample t test with equal variances: Pr(|T| > |t|) = 0.2028; (3) Two-sample t test with unequal variances: diff = -0.6289524, t = -1.3709, df = 71.9077, Pr(T < t) = 0.0873, Pr(|T| > |t|) = 0.1747, Pr(T > t) = 0.9127. Nhận định nào sau đây là ĐÚNG về bảng cần chọn, trung bình ± độ lệch chuẩn của nữ và kết luận kiểm định 2 phía (độ tin cậy 95%)?",
      "options": [
        "A. Chọn bảng (2), trung bình ± độ lệch chuẩn của nữ là 2.103714 ± 0.2477343, hai giới như nhau với p = 0.2028",
        "B. Chọn bảng (3), trung bình ± độ lệch chuẩn của nữ là 2.103714 ± 1.465616, hai giới như nhau với p = 0.1747",
        "C. Chọn bảng (3), trung bình ± độ lệch chuẩn của nữ là 2.103714 ± 1.465616, hai giới khác nhau với p = 0.0009",
        "D. Chọn bảng (2), trung bình ± độ lệch chuẩn của nữ là 2.103714 ± 1.465616, hai giới như nhau với p = 0.0873"
      ],
      "correct_idx": 1,
      "ans": "B. Chọn bảng (3), trung bình ± độ lệch chuẩn của nữ là 2.103714 ± 1.465616, hai giới như nhau với p = 0.1747",
      "hint": "Gợi ý: Bước 1: Đọc bảng (1) sdtest thấy p kiểm định 2 phía = 2*Pr(F < f) = 0.0009 < 0.05 → bác bỏ H₀, kết luận phương sai 2 nhóm KHÁC NHAU → bắt buộc chọn bảng (3) Two-sample t test with unequal variances.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nBước 1: Đọc bảng (1) sdtest thấy p kiểm định 2 phía = 2*Pr(F < f) = 0.0009 < 0.05 → bác bỏ H₀, kết luận phương sai 2 nhóm KHÁC NHAU → bắt buộc chọn bảng (3) Two-sample t test with unequal variances. Bước 2: Trung bình ± độ lệch chuẩn (Mean ± Std. Dev.) của nữ là 2.103714 ± 1.465616. Bước 3: Kiểm định 2 phía ở bảng (3) có p = Pr(|T| > |t|) = 0.1747 > 0.05 → chưa có sự khác biệt có ý nghĩa thống kê giữa 2 giới ở độ tin cậy 95%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì chọn nhầm bảng (2) equal variances và lấy nhầm Std. Err. (0.2477343) thay vì Std. Dev. (1.465616). C sai vì lấy nhầm p = 0.0009 của bảng sdtest (kiểm định phương sai) để kết luận cho trung bình. D sai vì chọn nhầm bảng (2) và lấy nhầm p = 0.0873 (kiểm định 1 phía ở bảng 3).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa ghi chú dạng bài Câu 12 K118 thành câu hỏi trắc nghiệm 4 phương án hoàn chỉnh giữ nguyên toàn bộ số liệu thực tế từ 3 bảng Stata trong đề gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_119",
      "num": 119,
      "part": "Phần VI",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 119 (Rv-THUD-K118-SVTN • Câu 36). Cho bảng kết quả regress cannang chieucao: Obs = 160, F(1, 158) = 39.59, Prob > F = 0.0000, R-squared = 0.2004, Adj R-squared = 0.1953, Root MSE = 9.1187; chieucao (Coef. = 0.65301, Std. Err. = 0.103778, t = 6.29, P>|t| = 0.000); _cons (Coef. = -47.72627, Std. Err. = 16.05962, t = -2.97, P>|t| = 0.003). Nhận xét nào sau đây đúng?",
      "options": [
        "A. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là cannang = -47.72627 + 0.65301 × chieucao",
        "B. Không có mối tương quan giữa cannang và chieucao nên không có phương trình hồi quy tuyến tính",
        "C. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là chieucao = -47.72627 + 0.65301 × cannang",
        "D. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là cannang = 0.65301 - 47.72627 × chieucao"
      ],
      "correct_idx": 0,
      "ans": "A. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là cannang = -47.72627 + 0.65301 × chieucao",
      "hint": "Gợi ý: Bảng hồi quy cho Prob > F = 0.0000 < 0.001 (và P>|t| của chieucao = 0.000), chứng tỏ có mối tương quan tuyến tính có ý nghĩa thống kê giữa cân nặng và chiều cao (dù mức độ tương quan yếu/trung bình với R² = 0.2004 →…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nBảng hồi quy cho Prob > F = 0.0000 < 0.001 (và P>|t| của chieucao = 0.000), chứng tỏ có mối tương quan tuyến tính có ý nghĩa thống kê giữa cân nặng và chiều cao (dù mức độ tương quan yếu/trung bình với R² = 0.2004 → r = √0.2004 ≈ 0.448). Trong lệnh regress y x (regress cannang chieucao) và tiêu đề góc trên bên trái bảng hệ số (cannang), biến phụ thuộc y = cannang, biến độc lập x = chieucao, hệ số chặn _cons = -47.72627 và hệ số góc = 0.65301 → cannang = -47.72627 + 0.65301 × chieucao.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì Prob > F = 0.0000 < 0.05 (có mối tương quan tuyến tính có ý nghĩa thống kê). C sai (SV khoanh nhầm) vì đảo ngược hoàn toàn biến phụ thuộc y và biến độc lập x; C chỉ đúng nếu lệnh chạy là regress chieucao cannang với cùng các hệ số đó. D sai vì đổi chỗ hệ số chặn (_cons = -47.72627) và hệ số góc (0.65301).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐÍNH CHÍNH LỖI KHOANH NHẦM CỦA SV: SV khoanh NHẦM C (đảo ngược biến phụ thuộc y và biến độc lập x!). Trong lệnh 'regress cannang chieucao' và ô góc trên trái của bảng hệ số ghi 'cannang', biến phụ thuộc y là cannang và biến độc lập x là chieucao. Đáp án đúng duy nhất là A!",
      "is_trap": true,
      "trap_note": "ĐÍNH CHÍNH LỖI KHOANH NHẦM CỦA SV: SV khoanh NHẦM C (đảo ngược biến phụ thuộc y và biến độc lập x!). Trong lệnh 'regress cannang chieucao' và ô góc trên trái của bảng hệ số ghi 'cannang', biến phụ thuộc y là cannang và biến độc lập x là chieucao. Đáp án đúng d…"
    },
    {
      "id": "q_120",
      "num": 120,
      "part": "Phần VI",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 120 (Rv-THUD-K118-SVTN • Câu 37). Cho bảng tần số tab ceasau (Total = 24): 0.23 (Cum 4.17%), 0.37 (8.33%), 0.41 (12.50%), 0.6 (16.67%), 0.7 (Freq = 1, Percent = 4.17%, Cum = 20.83%), 1.2 (25.00%), 1.5 (29.17%), 2.1 (33.33%), 2.12 (37.50%), 2.23 (41.67%), 2.5 (45.83%), 2.9 (50.00%), 3.02 (54.17%), 3.1 (58.33%), 3.62 (62.50%), 3.73 (70.83%), ..., 9.1 (100.00%). Chọn nhận định ĐÚNG:",
      "options": [
        "A. Tỷ lệ bệnh nhân có ceasau = 0.7 là 1%",
        "B. Tỷ lệ bệnh nhân có ceasau trên 2 là 66.67%",
        "C. Tỷ lệ bệnh nhân có ceasau dưới 3.5 là 58.33%",
        "D. Tỷ lệ bệnh nhân có ceasau trên 2.6 là 50%"
      ],
      "correct_idx": 2,
      "ans": "C. Tỷ lệ bệnh nhân có ceasau dưới 3.5 là 58.33%",
      "hint": "Gợi ý: Các giá trị ceasau nhỏ hơn 3.5 kéo dài từ 0.23 đến 3.1 (vì mức kế tiếp là 3.62 > 3.5).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCác giá trị ceasau nhỏ hơn 3.5 kéo dài từ 0.23 đến 3.1 (vì mức kế tiếp là 3.62 > 3.5). Đọc trực tiếp cột cộng dồn (Cum.) tại dòng 3.1 ta được chính xác 58.33% (14/24 bệnh nhân). Do đó C là nhận định đúng duy nhất trong 4 phương án.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì tại ceasau = 0.7 có Freq = 1 bệnh nhân, tương ứng Percent = 1/24 = 4.17% (không phải 1%; người ra đề/SV nhầm tần số Freq = 1 thành 1%). B sai vì các mức ceasau > 2 bắt đầu từ 2.1 trở lên (tức loại các mức ≤ 1.5 có Cum = 29.17%), nên tỷ lệ đúng là 100% - 29.17% = 70.83% (17/24 BN); con số 66.67% = 100% - 33.33% là tỷ lệ của ceasau > 2.1 (SV khoanh B nhưng không nhận ra A và D cũng sai). D sai vì các mức ceasau > 2.6 bắt đầu từ 2.9 trở lên (loại các mức ≤ 2.5 có Cum = 45.83%), nên tỷ lệ đúng là 100% - 45.83% = 54.17% (13/24 BN); con số 50% = 100% - 50.00% là tỷ lệ của ceasau > 2.9.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nLỖI ĐỀ GỐC NGHIÊM TRỌNG (3/4 ĐÁP ÁN ĐỀU SAI): Đề gốc hỏi 'Chọn câu sai' và SV khoanh B, nhưng tính toán chính xác trên bảng (Total = 24) cho thấy CẢ A (4.17% ≠ 1%), B (100% - 29.17% = 70.83% ≠ 66.67%) VÀ D (100% - 45.83% = 54.17% ≠ 50%) ĐỀU SAI; duy nhất chỉ có C là ĐÚNG (58.33%)! Hiệu đính yêu cầu câu hỏi từ 'Chọn câu sai' thành 'Chọn nhận định ĐÚNG' để giữ nguyên vẹn cả 4 phương án gốc và chỉ có duy nhất 1 đáp án đúng là C (hoặc nếu giữ 'Chọn câu sai' với đáp án B thì phải sửa A thành 4.17% và D thành 54.17%).",
      "is_trap": true,
      "trap_note": "LỖI ĐỀ GỐC NGHIÊM TRỌNG (3/4 ĐÁP ÁN ĐỀU SAI): Đề gốc hỏi 'Chọn câu sai' và SV khoanh B, nhưng tính toán chính xác trên bảng (Total = 24) cho thấy CẢ A (4.17% ≠ 1%), B (100% - 29.17% = 70.83% ≠ 66.67%) VÀ D (100% - 45.83% = 54.17% ≠ 50%) ĐỀU SAI; duy nhất chỉ c…"
    },
    {
      "id": "q_121",
      "num": 121,
      "part": "Phần VI",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 121 (Rv-THUD-K118-SVTN • Câu 38). Cho bảng Two-sample t test with equal variances so sánh chiều cao giữa nữ (Obs = 126, Mean = 152.381, Std. Dev. = 5.776999) và nam (Obs = 34, Mean = 162.7941, Std. Dev. = 4.422939); diff = mean(nu) - mean(nam) = -10.41317, t = -9.7583, df = 158; Ha: diff < 0 có Pr(T < t) = 0.0000; Ha: diff != 0 có Pr(|T| > |t|) = 0.0000; Ha: diff > 0 có Pr(T > t) = 1.0000. Với yêu cầu kiểm định 2 phía, chọn đáp án đúng nhất:",
      "options": [
        "A. Với độ tin cậy 99%, chiều cao của nam và nữ là như nhau, p = 0.0000",
        "B. Với độ tin cậy 99%, chiều cao của nam thực sự cao hơn nữ, p = 0.0000",
        "C. Với độ tin cậy 99%, chiều cao của nam và nữ khác nhau có ý nghĩa thống kê, p = 0.0000",
        "D. Với độ tin cậy 99%, chiều cao của nữ thực sự cao hơn nam, p = 1.0000"
      ],
      "correct_idx": 2,
      "ans": "C. Với độ tin cậy 99%, chiều cao của nam và nữ khác nhau có ý nghĩa thống kê, p = 0.0000",
      "hint": "Gợi ý: Đề bài yêu cầu đọc kết quả KIỂM ĐỊNH 2 PHÍA (Ha: diff != 0).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐề bài yêu cầu đọc kết quả KIỂM ĐỊNH 2 PHÍA (Ha: diff != 0). Bảng cho Pr(|T| > |t|) = 0.0000 < 0.01 (mức ý nghĩa α = 1%, độ tin cậy 99%), do đó bác bỏ H₀ và kết luận chiều cao trung bình của nam và nữ KHÁC NHAU có ý nghĩa thống kê với độ tin cậy 99%, p = 0.0000.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì p = 0.0000 < 0.01 phải bác bỏ giả thuyết 'như nhau'. B là kết luận của KIỂM ĐỊNH 1 PHÍA (Ha: diff < 0, tức mean(nu) < mean(nam) hay nam thực sự cao hơn nữ, Pr(T < t) = 0.0000); B chỉ là đáp án đúng nhất khi đề yêu cầu kiểm định 1 phía. D sai vì p = 1.0000 > 0.01 (đuôi ngược Ha: diff > 0), không thể kết luận nữ cao hơn nam.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nBản review K118 (ghi chú cuối trang 5) chỉ nêu ví dụ phương án A và B, khuyết C và D. Đã bổ sung đầy đủ phương án C (đáp án chuẩn cho kiểm định 2 phía) và phương án nhiễu D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_122",
      "num": 122,
      "part": "Phần VII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 122 (Giữa kỳ K120 - MCQ • Câu 1). Để tính tỷ lệ (%) của những người dưới 60 tuổi trong Stata, ta dùng lệnh nào sau đây?",
      "options": [
        "A. tab1",
        "B. sum",
        "C. egen",
        "D. gen"
      ],
      "correct_idx": 0,
      "ans": "A. tab1",
      "hint": "Gợi ý: Lệnh tab1 (viết tắt của tabulate one-way) dùng để lập bảng phân bố tần số (Freq.), tỷ lệ phần trăm (Percent) và tỷ lệ phần trăm tích lũy (Cum.) cho từng biến định tính hoặc biến rời rạc.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh tab1 (viết tắt của tabulate one-way) dùng để lập bảng phân bố tần số (Freq.), tỷ lệ phần trăm (Percent) và tỷ lệ phần trăm tích lũy (Cum.) cho từng biến định tính hoặc biến rời rạc. Khi chạy tab1 tuoi (hoặc tạo biến nhị phân nhóm tuổi < 60 rồi chạy tab1), ta đọc trực tiếp tỷ lệ phần trăm những người dưới 60 tuổi từ cột Cum. (tại giá trị tuổi lớn nhất nhỏ hơn 60) hoặc cột Percent của nhóm < 60 tuổi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (sum / summarize) sai vì chỉ tính các tham số mô tả biến định lượng (số quan sát, trung bình, độ lệch chuẩn, min, max), không xuất tỷ lệ phần trăm; đúng khi đề yêu cầu mô tả trung bình, độ lệch chuẩn của biến định lượng. C (egen) sai vì dùng để tạo biến mới bằng các hàm mở rộng theo hàng/cột (rowmax, rowmean, total...); đúng khi cần tạo biến tổng hợp như điểm cao nhất trong nhiều lần thi. D (gen / generate) sai vì dùng để tạo biến mới theo biểu thức toán học; đúng khi đề yêu cầu tạo biến mới (ví dụ gen nhomtuoi = tuoi < 60).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã sửa lỗi đánh chữ cái bị lệch trong PDF gốc (bản gốc in '. Tab1', rồi đánh nhầm Sum là A, Egen là B, gen là C) và chuẩn hóa tên lệnh Stata về chữ thường (tab1, sum, egen, gen).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_123",
      "num": 123,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 123 (Giữa kỳ K120 - MCQ • Câu 2). Lệnh `list HOTEN GIOI if chl >= 7.5 | hba1c >= 6.5` trong Stata có ý nghĩa gì?",
      "options": [
        "A. Hiển thị họ tên những bệnh nhân có chl < 7.5 và hba1c < 6.5",
        "B. Hiển thị họ tên những bệnh nhân có chl ≥ 7.5 và hba1c ≥ 6.5",
        "C. Hiển thị họ tên, giới những bệnh nhân có chl ≥ 7.5 hoặc hba1c ≥ 6.5",
        "D. Hiển thị họ tên, giới những bệnh nhân có chl < 7.5 hoặc hba1c < 6.5"
      ],
      "correct_idx": 2,
      "ans": "C. Hiển thị họ tên, giới những bệnh nhân có chl ≥ 7.5 hoặc hba1c ≥ 6.5",
      "hint": "Gợi ý: Lệnh `list HOTEN GIOI` yêu cầu Stata liệt kê giá trị của hai biến là `HOTEN` (họ tên) và `GIOI` (giới tính).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `list HOTEN GIOI` yêu cầu Stata liệt kê giá trị của hai biến là `HOTEN` (họ tên) và `GIOI` (giới tính). Mệnh đề điều kiện `if chl >= 7.5 | hba1c >= 6.5` sử dụng toán tử so sánh `>=` (lớn hơn hoặc bằng) kết hợp với toán tử logic `|` (HOẶC - OR), do đó lọc ra các bệnh nhân thỏa mãn ít nhất một trong hai điều kiện: chl ≥ 7.5 hoặc hba1c ≥ 6.5.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai cả 3 điểm: thiếu biến GIOI, ngược dấu so sánh (< thay vì ≥) và nhầm toán tử logic (và thay vì hoặc); đúng với lệnh `list HOTEN if chl < 7.5 & hba1c < 6.5`. B sai vì thiếu biến GIOI và nhầm toán tử `|` thành `&` (và); đúng với lệnh `list HOTEN if chl >= 7.5 & hba1c >= 6.5`. D sai vì đảo ngược dấu so sánh thành `<`; đúng với lệnh `list HOTEN GIOI if chl < 7.5 | hba1c < 6.5`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa ký hiệu toán tử Stata `>=` trong câu lệnh và giữ nguyên nội dung câu hỏi gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_124",
      "num": 124,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 124 (Giữa kỳ K120 - MCQ • Câu 3). Để hiển thị tần số và tỷ lệ bệnh nhân nam, nữ của nhóm không phù và có phù, ta dùng lệnh nào sau đây?",
      "options": [
        "A. tab gioi phu, row",
        "B. tab gioi phu, col",
        "C. tab gioi phu, cell",
        "D. tab phu gioi, col"
      ],
      "correct_idx": 1,
      "ans": "B. tab gioi phu, col",
      "hint": "Gợi ý: Cụm từ 'tỷ lệ bệnh nhân nam, nữ của nhóm không phù và có phù' xác định mẫu số (tổng 100%) nằm ở từng nhóm phù (`phu`: không phù = 100%, có phù = 100%).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCụm từ 'tỷ lệ bệnh nhân nam, nữ của nhóm không phù và có phù' xác định mẫu số (tổng 100%) nằm ở từng nhóm phù (`phu`: không phù = 100%, có phù = 100%). Trong câu lệnh `tab gioi phu`, biến thứ nhất (`gioi`) xếp theo hàng và biến thứ hai (`phu`) xếp theo cột. Để tính tỷ lệ % theo tổng từng cột `phu`, ta bắt buộc dùng tùy chọn `col` → `tab gioi phu, col`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (`tab gioi phu, row`) sai vì `row` tính % theo tổng hàng `gioi` (cho ra tỷ lệ có phù/không phù trong nhóm nam và trong nhóm nữ); đúng khi đề hỏi 'tỷ lệ phù của bệnh nhân nam, nữ'. C (`tab gioi phu, cell`) sai vì `cell` tính % trên tổng cỡ mẫu chung N; đúng khi đề hỏi tỷ lệ kết hợp trên toàn bộ mẫu nghiên cứu. D (`tab phu gioi, col`) sai vì khi đảo `gioi` ra cột mà dùng `col`, tổng 100% lại tính theo `gioi` (giống A); muốn đúng khi viết `tab phu gioi` thì phải dùng tùy chọn `row` (`tab phu gioi, row`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuẩn hóa chữ thường cho lệnh `tab` trong Stata (bản PDF viết hoa chữ cái đầu `Tab`).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_125",
      "num": 125,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 125 (Giữa kỳ K120 - Thực hành ungthu.dta • Câu 4). Phần 2 - Câu 1 (Thực hành `ungthu.dta`): Để tính số lượng những bệnh nhân nữ (`gioi`: 0 = Nữ, 1 = Nam), có `cea` âm tính (`cea`: 0 = âm tính, 1 = dương tính) và độ xâm lấn T3 hoặc T4 (`doxamlan`: 1 = T1, 2 = T2, 3 = T3, 4 = T4), câu lệnh Stata nào sau đây là chính xác nhất?",
      "options": [
        "A. count if gioi == 0 & cea == 0 & (doxamlan == 3 | doxamlan == 4)",
        "B. count if gioi == 0 & cea == 0 & doxamlan == 3 | doxamlan == 4",
        "C. count if gioi == 0 & cea == 0 & doxamlan == 3 & doxamlan == 4",
        "D. count if gioi = 0 & cea = 0 & (doxamlan = 3 | doxamlan = 4)"
      ],
      "correct_idx": 0,
      "ans": "A. count if gioi == 0 & cea == 0 & (doxamlan == 3 | doxamlan == 4)",
      "hint": "Gợi ý: Lệnh `count if` đếm số bản ghi thỏa mãn điều kiện.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `count if` đếm số bản ghi thỏa mãn điều kiện. Khi kết hợp phép VÀ (`&`) với phép HOẶC (`|`), bắt buộc phải đặt dấu ngoặc đơn `(doxamlan == 3 | doxamlan == 4)` vì trong Stata toán tử `&` có độ ưu tiên cao hơn `|`. Sau khi chạy lệnh trên `ungthu.dta`, Stata trả về trực tiếp một số nguyên duy nhất trên màn hình kết quả — điền đúng con số đó vào ô đáp án trên máy thi. (Có thể viết tương đương: `count if gioi == 0 & cea == 0 & inlist(doxamlan, 3, 4)`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai nghiêm trọng vì thiếu dấu ngoặc đơn: Stata sẽ hiểu là `(gioi == 0 & cea == 0 & doxamlan == 3) | (doxamlan == 4)`, dẫn đến đếm thừa toàn bộ bệnh nhân T4 kể cả nam và cea dương tính. C sai vì một bệnh nhân không thể đồng thời có độ xâm lấn vừa là T3 vừa là T4 nên kết quả luôn bằng 0. D sai cú pháp Stata vì toán tử so sánh bằng phải là hai dấu bằng (`==`), còn một dấu bằng (`=`) là phép gán.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi câu lệnh Stata chuẩn vì file nhị phân `ungthu.dta` không đính kèm trong PDF. Số liệu cụ thể cần chạy trực tiếp câu lệnh này trên file `ungthu.dta` (luôn kiểm tra lại mã hóa thực tế bằng `codebook gioi cea doxamlan` hoặc `tab doxamlan, nol`).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_126",
      "num": 126,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 126 (Giữa kỳ K120 - Thực hành ungthu.dta • Câu 5). Phần 2 - Câu 2 (Thực hành `ungthu.dta`): Ở những bệnh nhân nữ (`gioi == 0`), để kiểm định bằng `bitest` xem tỷ lệ `cea` dương tính (`cea`: 1 = dương tính, 0 = âm tính) có bằng 60% hay không (kiểm định 1 phía), câu lệnh Stata nào sau đây là đúng?",
      "options": [
        "A. bitest cea = 0.6 if gioi == 0",
        "B. bitest cea == 0.6 if gioi == 0",
        "C. bitest cea == 60 if gioi == 0",
        "D. prtest cea == 0.6 if gioi == 0"
      ],
      "correct_idx": 1,
      "ans": "B. bitest cea == 0.6 if gioi == 0",
      "hint": "Gợi ý: Cú pháp chuẩn của kiểm định nhị thức chính xác là `bitest tenbien == ty_le_ly_thuyet if dieu_kien`, trong đó tỷ lệ lý thuyết phải viết dưới dạng số thập phân từ 0 đến 1 (`0.6` thay vì `60`) và sử dụng hai dấu bằng `==`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của kiểm định nhị thức chính xác là `bitest tenbien == ty_le_ly_thuyet if dieu_kien`, trong đó tỷ lệ lý thuyết phải viết dưới dạng số thập phân từ 0 đến 1 (`0.6` thay vì `60`) và sử dụng hai dấu bằng `==`. Cách đọc kết quả trên màn hình Stata để điền vào máy thi: (1) Số BN nữ có cea dương tính: đọc giá trị cột `Observed k` (trên tổng số nữ ở cột `N`); (2) Tỷ lệ phần trăm nữ có cea dương tính: lấy `(Observed k / N) × 100%` (hoặc kiểm tra nhanh bằng `tab cea if gioi == 0`); (3) Giá trị p-value kiểm định 1 phía: nếu tỷ lệ quan sát `k/N > 0.6` thì đọc dòng `Ha: p > 0.6` → `Pr(k >= ...)`, nếu `k/N < 0.6` thì đọc dòng `Ha: p < 0.6` → `Pr(k <= ...)`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai cú pháp vì lệnh `bitest` yêu cầu hai dấu bằng `==` (khác với `prtest` chấp nhận một dấu `=` hoặc `==`). C sai vì tỷ lệ so sánh trong `bitest` phải nằm trong khoảng [0, 1] (`0.6`), nhập `60` sẽ báo lỗi `invalid syntax` hoặc `out of range`. D sai yêu cầu đề bài vì đề chỉ định rõ kiểm định bằng `bitest` (kiểm định nhị thức chính xác), không phải `prtest` (kiểm định Z xấp xỉ chuẩn cho tỷ lệ); D chỉ đúng khi đề yêu cầu dùng `prtest`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi câu lệnh Stata chuẩn. Số liệu cụ thể (số BN nữ có cea dương tính, tỷ lệ %, p-value 1 phía) cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_127",
      "num": 127,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 127 (Giữa kỳ K120 - Thực hành ungthu.dta • Câu 6). Phần 2 - Câu 3 (Thực hành `ungthu.dta`): Nghiên cứu trên những bệnh nhân nữ (`gioi == 0`), để so sánh trung bình kích thước khối u (`kthuocu`) giữa 2 nhóm u dạng sùi (`dangu == 1`) và u dạng loét (`dangu == 2`) với kiểm định 1 phía, bộ câu lệnh Stata nào sau đây là chuẩn xác nhất?",
      "options": [
        "A. ttest kthuocu if gioi == 0, by(dangu)",
        "B. sdtest kthuocu if gioi == 0 & (dangu == 1 | dangu == 2), by(dangu) rồi chạy ttest kthuocu if gioi == 0 & (dangu == 1 | dangu == 2), by(dangu) [thêm unequal nếu p của sdtest < 0.05]",
        "C. ttest kthuocu if gioi == 0 & dangu == 1 & dangu == 2, by(dangu)",
        "D. oneway kthuocu dangu if gioi == 0"
      ],
      "correct_idx": 1,
      "ans": "B. sdtest kthuocu if gioi == 0 & (dangu == 1 | dangu == 2), by(dangu) rồi chạy ttest kthuocu if gioi == 0 & (dangu == 1 | dangu == 2), by(dangu) [thêm unequal nếu p của sdtest < 0.05]",
      "hint": "Gợi ý: Vì biến `dangu` trong `ungthu.dta` có 3 nhóm (1 = sùi, 2 = loét, 3 = thâm nhiễm), ta PHẢI lọc đúng 2 nhóm `dangu == 1 | dangu == 2` (hoặc `dangu != 3`), đồng thời đặt trong ngoặc đơn khi kết hợp với `gioi == 0`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì biến `dangu` trong `ungthu.dta` có 3 nhóm (1 = sùi, 2 = loét, 3 = thâm nhiễm), ta PHẢI lọc đúng 2 nhóm `dangu == 1 | dangu == 2` (hoặc `dangu != 3`), đồng thời đặt trong ngoặc đơn khi kết hợp với `gioi == 0`. Quy trình chuẩn: Bước 1 chạy `sdtest` để kiểm định phương sai 2 nhóm (đọc `2*Pr(F < f)` hoặc `2*Pr(F > f)` ở cột `Ha: ratio != 1`). Bước 2 chạy `ttest` không có `unequal` nếu p của `sdtest` ≥ 0.05, hoặc thêm tùy chọn `unequal` nếu p của `sdtest` < 0.05. Cách đọc màn hình Stata để điền máy: (1) TB nhóm sùi và TB nhóm loét đọc ở cột `Mean` tương ứng từng dòng; (2) Số BN nữ có u dạng sùi đọc ở cột `Obs` dòng sùi; (3) Giá trị p-value 1 phía đọc ở `Ha: diff > 0` (`Pr(T > t)`) nếu `diff > 0`, hoặc `Ha: diff < 0` (`Pr(T < t)`) nếu `diff < 0`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì không lọc bỏ nhóm `dangu == 3` (thâm nhiễm), khiến `by(dangu)` có 3 nhóm và Stata báo lỗi `more than 2 groups found, only 2 allowed`. C sai logic điều kiện vì dùng `dangu == 1 & dangu == 2` (tập rỗng, 0 quan sát). D (`oneway`) dùng cho phân tích phương sai ANOVA so sánh từ 3 nhóm trở lên (sùi, loét, thâm nhiễm cùng lúc), không cho kiểm định t 1 phía giữa riêng 2 nhóm sùi và loét.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi quy trình lệnh Stata chuẩn. Số liệu cụ thể (trung bình nhóm sùi, trung bình nhóm loét, số BN u dạng sùi, p-value 1 phía) cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_128",
      "num": 128,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 128 (Giữa kỳ K120 - Thực hành ungthu.dta • Câu 7). Phần 2 - Câu 4 (Thực hành `ungthu.dta`): Để cho biết số bệnh nhân nam giới (`gioi == 1`) trên 60 tuổi (`tuoi > 60`) có ung thư đại tràng xuống (`vitriu`: 1 = ĐT phải, 2 = ĐT ngang, 3 = ĐT xuống, 4 = ĐT sigma, 5 = trực tràng), ta dùng câu lệnh Stata nào?",
      "options": [
        "A. count if gioi == 1 & tuoi >= 60 & vitriu == 3",
        "B. count if gioi == 1 & tuoi > 60 & vitriu == 3",
        "C. count if gioi == 1 | tuoi > 60 | vitriu == 3",
        "D. count if gioi == 1 & tuoi > 60 & vitriu == 4"
      ],
      "correct_idx": 1,
      "ans": "B. count if gioi == 1 & tuoi > 60 & vitriu == 3",
      "hint": "Gợi ý: Cả 3 điều kiện phải thỏa mãn đồng thời nên dùng toán tử VÀ (`&`): nam giới (`gioi == 1`), trên 60 tuổi (`tuoi > 60`, không bao gồm đúng 60 tuổi), và ung thư đại tràng xuống (`vitriu == 3`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCả 3 điều kiện phải thỏa mãn đồng thời nên dùng toán tử VÀ (`&`): nam giới (`gioi == 1`), trên 60 tuổi (`tuoi > 60`, không bao gồm đúng 60 tuổi), và ung thư đại tràng xuống (`vitriu == 3`). Chạy lệnh trên `ungthu.dta` (sau khi xác nhận mã hóa biến bằng `codebook gioi vitriu`), Stata in ra một con số nguyên duy nhất để điền vào máy thi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì dùng `tuoi >= 60` (từ 60 tuổi trở lên, bao gồm cả người đúng 60 tuổi); chỉ đúng khi đề hỏi 'từ 60 tuổi trở lên'. C sai vì dùng toán tử HOẶC (`|`), sẽ đếm mọi bệnh nhân chỉ cần thỏa mãn 1 trong 3 điều kiện. D sai mã vị trí u vì `vitriu == 4` là đại tràng sigma (chỉ đúng khi đề hỏi ung thư đại tràng sigma).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi câu lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_129",
      "num": 129,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 129 (Giữa kỳ K121 Đề 1 - Thực hành • Câu 8). Đề 1 - Câu 1 (Thực hành `ungthu.dta`): Tính số lượng những bệnh nhân nữ (`gioi == 0`), có `cea` âm tính (`cea == 0`) và độ xâm lấn T3 hoặc T4 (`doxamlan == 3` hoặc `4`). Câu lệnh Stata nào sau đây trả về kết quả đúng?",
      "options": [
        "A. count if gioi == 0 & cea == 0 & doxamlan == 3 | doxamlan == 4",
        "B. count if gioi == 0 & cea == 0 & (doxamlan == 3 | doxamlan == 4)",
        "C. tab gioi cea if doxamlan == 3 & doxamlan == 4",
        "D. sum if gioi == 0 & cea == 0 & (doxamlan == 3 | doxamlan == 4)"
      ],
      "correct_idx": 1,
      "ans": "B. count if gioi == 0 & cea == 0 & (doxamlan == 3 | doxamlan == 4)",
      "hint": "Gợi ý: Lệnh `count if` kèm dấu ngoặc đơn `(doxamlan == 3 | doxamlan == 4)` đảm bảo Stata lọc đúng giao của 3 tiêu chí: nữ (`gioi == 0`), cea âm tính (`cea == 0`), và độ xâm lấn thuộc T3 hoặc T4.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `count if` kèm dấu ngoặc đơn `(doxamlan == 3 | doxamlan == 4)` đảm bảo Stata lọc đúng giao của 3 tiêu chí: nữ (`gioi == 0`), cea âm tính (`cea == 0`), và độ xâm lấn thuộc T3 hoặc T4. Khi chạy trên `ungthu.dta`, đọc ngay con số nguyên xuất hiện dưới dòng lệnh để điền vào bài thi. (Ngoài ra có thể dùng `count if gioi == 0 & cea == 0 & doxamlan >= 3 & doxamlan != .` nếu `doxamlan` chỉ có 4 mức T1–T4).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai thứ tự ưu tiên toán tử do thiếu ngoặc đơn quanh `|`, dẫn đến đếm nhầm toàn bộ bệnh nhân T4. C sai vì `doxamlan == 3 & doxamlan == 4` luôn rỗng (no observations). D sai mục đích lệnh vì `sum` (summarize) không có tên biến sẽ tóm tắt toàn bộ các biến trong bộ dữ liệu thay vì chỉ đếm nhanh số bản ghi như `count`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nCâu thực hành lặp lại dạng bài K120 Phần 2 Câu 1 trên `ungthu.dta`; đã chuyển hóa thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_130",
      "num": 130,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 130 (Giữa kỳ K121 Đề 1 - Thực hành • Câu 9). Đề 1 - Câu 2 (Thực hành `ungthu.dta`): Ở những bệnh nhân nữ (`gioi == 0`), kiểm định bằng `bitest` xem tỷ lệ `cea` dương tính có bằng 60% không (kiểm định 1 phía). Câu lệnh Stata nào đúng?",
      "options": [
        "A. bitest cea == 60% if gioi == 0",
        "B. bitest cea == 0.6, by(gioi)",
        "C. bitest cea == 0.6 if gioi == 0",
        "D. tab cea if gioi == 0, chi2"
      ],
      "correct_idx": 2,
      "ans": "C. bitest cea == 0.6 if gioi == 0",
      "hint": "Gợi ý: Lệnh `bitest cea == 0.6 if gioi == 0` thực hiện kiểm định nhị thức chính xác một tỷ lệ trên phân nhóm nữ (`gioi == 0`) so với tỷ lệ giả thuyết 0.6 (60%).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `bitest cea == 0.6 if gioi == 0` thực hiện kiểm định nhị thức chính xác một tỷ lệ trên phân nhóm nữ (`gioi == 0`) so với tỷ lệ giả thuyết 0.6 (60%). Trên bảng kết quả Stata: đọc `Observed k` cho số BN nữ có `cea` dương tính, tính tỷ lệ `% = (Observed k / N) × 100%`, và chọn `p-value` 1 phía tương ứng với chiều chênh lệch giữa tỷ lệ quan sát và 0.6 (`Pr(k >= ...)` nếu tỷ lệ quan sát > 60%, hoặc `Pr(k <= ...)` nếu tỷ lệ quan sát < 60%).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai cú pháp vì Stata không hiểu ký tự `%` trong tham số số học của `bitest`; phải viết `0.6`. B sai cú pháp vì `bitest` không hỗ trợ tùy chọn `by()`; muốn lọc nhóm nữ phải dùng mệnh đề `if gioi == 0` (hoặc tiền tố `bysort gioi: bitest cea == 0.6`). D sai vì `tab cea if gioi == 0, chi2` báo lỗi do kiểm định Khi bình phương đòi hỏi bảng 2 chiều (2 biến định tính).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số (số BN nữ cea dương tính, tỷ lệ %, p-value) thành câu hỏi câu lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_131",
      "num": 131,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 131 (Giữa kỳ K121 Đề 1 - Thực hành • Câu 10). Đề 1 - Câu 3 (Thực hành `ungthu.dta`): Nghiên cứu trên những bệnh nhân nữ (`gioi == 0`), so sánh trung bình kích thước u (`kthuocu`) giữa nhóm có u dạng loét (`dangu == 2`) và u dạng sùi (`dangu == 1`) với kiểm định 1 phía. Quy trình câu lệnh Stata nào sau đây là đúng?",
      "options": [
        "A. Chạy `sdtest kthuocu if gioi == 0 & dangu != 3, by(dangu)`, sau đó chạy `ttest kthuocu if gioi == 0 & dangu != 3, by(dangu)` (thêm `unequal` nếu p của `sdtest` < 0.05)",
        "B. Chạy `ttest kthuocu == dangu if gioi == 0`",
        "C. Chạy `ttest kthuocu if gioi == 0 & dangu != 3, by(dangu) paired`",
        "D. Chạy `sdtest kthuocu if gioi == 0, by(dangu)` rồi `ttest kthuocu if gioi == 0, by(dangu)`"
      ],
      "correct_idx": 0,
      "ans": "A. Chạy `sdtest kthuocu if gioi == 0 & dangu != 3, by(dangu)`, sau đó chạy `ttest kthuocu if gioi == 0 & dangu != 3, by(dangu)` (thêm `unequal` nếu p của `sdtest` < 0.05)",
      "hint": "Gợi ý: Vì biến `dangu` gồm 3 nhóm (1 = sùi, 2 = loét, 3 = thâm nhiễm), điều kiện `dangu != 3` (lưu ý thêm `& dangu != .` nếu có giá trị khuyết, hoặc an toàn nhất là `(dangu == 1 | dangu == 2)`) giúp giữ lại đúng 2 nhóm sùi…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì biến `dangu` gồm 3 nhóm (1 = sùi, 2 = loét, 3 = thâm nhiễm), điều kiện `dangu != 3` (lưu ý thêm `& dangu != .` nếu có giá trị khuyết, hoặc an toàn nhất là `(dangu == 1 | dangu == 2)`) giúp giữ lại đúng 2 nhóm sùi và loét. Chạy `sdtest` trước để quyết định dùng `ttest` phương sai bằng nhau (không có `unequal` khi p ≥ 0.05) hay phương sai khác nhau (thêm `unequal` khi p < 0.05). Trên bảng `ttest`: đọc `Mean` từng nhóm, `Obs` của nhóm sùi, và `p-value` 1 phía (`Ha: diff < 0` nếu `diff < 0`, hoặc `Ha: diff > 0` nếu `diff > 0`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai bản chất vì `ttest bien1 == bien2` là t-test ghép cặp so sánh 2 biến định lượng đo trên cùng đối tượng (ví dụ `ceatruoc == ceasau`), không dùng để so sánh biến định lượng theo biến phân nhóm `dangu`. C sai vì 2 nhóm sùi và loét là 2 nhóm độc lập, không phải mẫu ghép cặp (`paired` không dùng chung với `by()`). D sai vì quên lọc bỏ nhóm 3 (`dangu == 3`), Stata sẽ báo lỗi có nhiều hơn 2 nhóm.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số (TB nhóm sùi, TB nhóm loét, số BN nhóm sùi, p-value 1 phía) thành câu hỏi quy trình lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_132",
      "num": 132,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 132 (Giữa kỳ K121 Đề 1 - Thực hành • Câu 11). Đề 1 - Câu 4 (Thực hành `ungthu.dta`): Cho biết số bệnh nhân nam giới (`gioi == 1`) trên 60 tuổi (`tuoi > 60`) có ung thư đại tràng xuống (`vitriu == 3`). Câu lệnh Stata nào đúng?",
      "options": [
        "A. count if gioi == 1 & tuoi > 60 & vitriu == 2",
        "B. count if gioi == 1 & tuoi >= 60 & vitriu == 3",
        "C. count if gioi == 1 & tuoi > 60 & vitriu == 3",
        "D. list if gioi == 1 & tuoi > 60 & vitriu == 3"
      ],
      "correct_idx": 2,
      "ans": "C. count if gioi == 1 & tuoi > 60 & vitriu == 3",
      "hint": "Gợi ý: Trong bộ dữ liệu `ungthu.dta` ĐHYHN, `vitriu` được mã hóa theo chiều giải phẫu khung đại tràng: 1 = đại tràng phải, 2 = đại tràng ngang, 3 = đại tràng xuống, 4 = đại tràng sigma, 5 = trực tràng.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bộ dữ liệu `ungthu.dta` ĐHYHN, `vitriu` được mã hóa theo chiều giải phẫu khung đại tràng: 1 = đại tràng phải, 2 = đại tràng ngang, 3 = đại tràng xuống, 4 = đại tràng sigma, 5 = trực tràng. Kết hợp 3 điều kiện đồng thời bằng `&` với `tuoi > 60` (trên 60 tuổi) trong lệnh `count if` sẽ trả về trực tiếp số lượng bệnh nhân cần tìm.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai mã vị trí vì `vitriu == 2` là đại tràng ngang (đúng nếu đề hỏi ung thư đại tràng ngang). B sai mốc tuổi vì `tuoi >= 60` tính cả bệnh nhân đúng 60 tuổi (đúng nếu đề hỏi từ 60 tuổi trở lên). D (`list if ...`) chỉ liệt kê chi tiết từng dòng dữ liệu chứ không xuất trực tiếp tổng số lượng (phải tự đếm thủ công, dễ nhầm khi dữ liệu lớn).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_133",
      "num": 133,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 133 (Giữa kỳ K121 Đề 1 - Thực hành • Câu 12). Đề 1 - Câu 5 (Thực hành `ungthu.dta`, giả sử các biến định lượng tuân theo quy luật chuẩn): Nghiên cứu trên những bệnh nhân nam giới (`gioi == 1`), so sánh trung bình kích thước khối u (`kthuocu`) của 2 nhóm u dạng sùi (`dangu == 1`) và u dạng loét (`dangu == 2`) với kiểm định 1 phía. Quy trình lệnh Stata nào đúng?",
      "options": [
        "A. sdtest kthuocu if gioi == 1 & (dangu == 1 | dangu == 2), by(dangu) rồi ttest kthuocu if gioi == 1 & (dangu == 1 | dangu == 2), by(dangu) [thêm unequal nếu p của sdtest < 0.05]",
        "B. sdtest kthuocu if gioi == 0 & (dangu == 1 | dangu == 2), by(dangu) rồi ttest kthuocu if gioi == 0 & (dangu == 1 | dangu == 2), by(dangu)",
        "C. ttest kthuocu if gioi == 1, by(dangu) unequal",
        "D. ranksum kthuocu if gioi == 1 & (dangu == 1 | dangu == 2), by(dangu)"
      ],
      "correct_idx": 0,
      "ans": "A. sdtest kthuocu if gioi == 1 & (dangu == 1 | dangu == 2), by(dangu) rồi ttest kthuocu if gioi == 1 & (dangu == 1 | dangu == 2), by(dangu) [thêm unequal nếu p của sdtest < 0.05]",
      "hint": "Gợi ý: Vì đề đã giả định biến định lượng tuân theo phân bố chuẩn, ta dùng kiểm định tham số t-test 2 mẫu độc lập sau khi kiểm tra sự đồng nhất phương sai bằng `sdtest` trên phân nhóm nam (`gioi == 1`) và chỉ giữ 2 nhóm sùi…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì đề đã giả định biến định lượng tuân theo phân bố chuẩn, ta dùng kiểm định tham số t-test 2 mẫu độc lập sau khi kiểm tra sự đồng nhất phương sai bằng `sdtest` trên phân nhóm nam (`gioi == 1`) và chỉ giữ 2 nhóm sùi (`1`) hoặc loét (`2`). Cách đọc màn hình bảng `ttest` để điền vào máy thi: (1) TB khối u nhóm sùi và nhóm loét: cột `Mean` ở dòng `sui` và dòng `loet`; (2) Tổng số lượng bệnh nhân cả hai nhóm: cột `Obs` ở dòng `combined`; (3) p-value kiểm định 1 phía: chọn `Pr(T < t)` nếu `diff < 0` hoặc `Pr(T > t)` nếu `diff > 0`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai đối tượng nghiên cứu vì `gioi == 0` là nữ giới (chỉ đúng khi đề yêu cầu nghiên cứu trên bệnh nhân nữ). C sai vì quên lọc 2 nhóm `dangu` (báo lỗi có 3 nhóm) và tự ý ép `unequal` mà chưa kiểm tra `sdtest`. D (`ranksum`) là kiểm định phi tham số Mann-Whitney; chỉ dùng khi biến định lượng KHÔNG tuân theo phân bố chuẩn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số (TB sùi, TB loét, tổng số BN 2 nhóm, p-value 1 phía) thành câu hỏi quy trình lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_134",
      "num": 134,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 134 (Giữa kỳ K121 Đề 1 - Thực hành • Câu 13). Đề 1 - Câu 6 (Thực hành `ungthu.dta`): Nghiên cứu trên những bệnh nhân có u dạng loét (`dangu == 2`), xét mối liên quan giữa hai biến `cea` (dương tính, âm tính) và `ttsong` (còn sống, đã chết) với kiểm định 2 phía (cần tìm: tỷ lệ cea âm tính của nhóm còn sống, tỷ lệ đã chết của nhóm cea âm tính, tỷ lệ cea dương tính mà đã chết, và p-value). Câu lệnh Stata nào xuất đầy đủ tất cả thông tin cần đọc chỉ trong 1 bảng?",
      "options": [
        "A. tab cea ttsong if dangu == 2, chi2",
        "B. tab cea ttsong if dangu == 2, row col cell expect chi2 exact",
        "C. tab cea ttsong, row col cell expect chi2 exact",
        "D. ttest cea if dangu == 2, by(ttsong)"
      ],
      "correct_idx": 1,
      "ans": "B. tab cea ttsong if dangu == 2, row col cell expect chi2 exact",
      "hint": "Gợi ý: Lệnh `tab cea ttsong if dangu == 2, row col cell expect chi2 exact` xuất đầy đủ trong 1 bảng chéo duy nhất trên phân nhóm u dạng loét (`dangu == 2`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `tab cea ttsong if dangu == 2, row col cell expect chi2 exact` xuất đầy đủ trong 1 bảng chéo duy nhất trên phân nhóm u dạng loét (`dangu == 2`). Cách đọc 4 chỉ số trên màn hình Stata (`cea` ở hàng, `ttsong` ở cột): (1) Tỷ lệ BN `cea` âm tính của nhóm còn sống → đọc dòng **% cột (`col`)** tại ô (`cea` âm tính, còn sống); (2) Tỷ lệ BN đã chết của nhóm `cea` âm tính → đọc dòng **% hàng (`row`)** tại ô (`cea` âm tính, đã chết); (3) Tỷ lệ BN `cea` dương tính mà đã chết → đọc dòng **% ô (`cell`)** tại ô (`cea` dương tính, đã chết) (tính trên tổng BN u dạng loét); (4) Giá trị p-value 2 phía: kiểm tra dòng tần số lý thuyết (`expect`) trong 4 ô — nếu tất cả 4 ô đều ≥ 5 thì đọc `Pearson chi2(1) Pr`, nếu có bất kỳ ô nào < 5 thì đọc `Fisher's exact` (2 phía).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA thiếu các tùy chọn `row`, `col`, `cell` (không tính ra các tỷ lệ % đề hỏi) và thiếu `expect`, `exact` (không kiểm tra được điều kiện chọn Fisher hay Chi-square). C quên lọc phân nhóm `if dangu == 2`, khiến kết quả tính trên toàn bộ bộ dữ liệu. D sai phương pháp thống kê vì `cea` và `ttsong` đều là biến định tính nhị phân, phải dùng kiểm định Khi bình phương/Fisher chứ không dùng `ttest`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền 4 đáp án thành câu hỏi câu lệnh Stata chuẩn và hướng dẫn đọc từng ô trên bảng chéo. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_135",
      "num": 135,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 135 (Giữa kỳ K121 Đề 1 - Thực hành • Câu 14). Đề 1 - Câu 7 (Thực hành `ungthu.dta`): Để đếm số lượng bệnh nhân nam giới (`gioi == 1`) có u dạng loét (`dangu == 2`) và `cea` âm tính (`cea == 0`), ta dùng câu lệnh Stata nào?",
      "options": [
        "A. count if gioi == 1 & dangu == 2 & cea == 0",
        "B. count if gioi == 1 & dangu == 1 & cea == 0",
        "C. count if gioi == 1 & dangu == 2 & cea == 1",
        "D. count if gioi == 1 | dangu == 2 | cea == 0"
      ],
      "correct_idx": 0,
      "ans": "A. count if gioi == 1 & dangu == 2 & cea == 0",
      "hint": "Gợi ý: Lệnh `count if gioi == 1 & dangu == 2 & cea == 0` lọc đồng thời 3 điều kiện bằng toán tử `&`: nam giới (`gioi == 1`), u dạng loét (`dangu == 2`) và cea âm tính (`cea == 0`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `count if gioi == 1 & dangu == 2 & cea == 0` lọc đồng thời 3 điều kiện bằng toán tử `&`: nam giới (`gioi == 1`), u dạng loét (`dangu == 2`) và cea âm tính (`cea == 0`). Chạy lệnh trên `ungthu.dta`, Stata trả về trực tiếp số nguyên cần điền vào máy thi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì `dangu == 1` là u dạng sùi (đúng khi đề hỏi nam, u dạng sùi, cea âm tính). C sai vì `cea == 1` là cea dương tính (đúng khi đề hỏi nam, u dạng loét, cea dương tính). D sai toán tử logic vì dùng `|` (hoặc) thay vì `&` (và).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_136",
      "num": 136,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 136 (Giữa kỳ K121 Đề 2 - MCQ • Câu 15). Đề 2 - Phần 1 - Câu 1: Đếm số bệnh nhân có tuổi thỏa mãn 30 < tuoi < 50 trong Stata dùng lệnh nào sau đây?",
      "options": [
        "A. count if 30 < tuoi < 50",
        "B. count if tuoi > 30 & tuoi < 50",
        "C. count if tuoi > 30 | tuoi < 50",
        "D. count if tuoi > 30, tuoi < 50"
      ],
      "correct_idx": 1,
      "ans": "B. count if tuoi > 30 & tuoi < 50",
      "hint": "Gợi ý: Trong Stata không được viết gộp bất đẳng thức kép kiểu toán học (`30 < tuoi < 50`), mà phải tách thành hai biểu thức so sánh riêng biệt nối với nhau bằng toán tử logic VÀ (`&`): `count if tuoi > 30 & tuoi < 50`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata không được viết gộp bất đẳng thức kép kiểu toán học (`30 < tuoi < 50`), mà phải tách thành hai biểu thức so sánh riêng biệt nối với nhau bằng toán tử logic VÀ (`&`): `count if tuoi > 30 & tuoi < 50`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai cú pháp/logic trong Stata: Stata đánh giá từ trái sang phải `(30 < tuoi)` ra giá trị 0 hoặc 1, sau đó so sánh `0 < 50` hoặc `1 < 50` nên luôn đúng (1) với mọi bản ghi! C sai vì dùng `|` (HOẶC), mọi giá trị tuổi đều lớn hơn 30 hoặc nhỏ hơn 50 nên đếm toàn bộ mẫu. D sai cú pháp vì dấu phẩy `,` trong Stata dùng để mở đầu danh sách tùy chọn (options), không dùng để nối điều kiện.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã sửa lỗi đánh toàn chữ cái A ở cả 4 phương án trong PDF gốc và chuẩn hóa lệnh `count` về chữ thường (bản gốc viết hoa `Count`).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_137",
      "num": 137,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 137 (Giữa kỳ K121 Đề 2 - MCQ • Câu 16). Đề 2 - Phần 1 - Câu 2: Ý nào sau đây ĐÚNG về phần mềm Stata?",
      "options": [
        "A. Không phân biệt chữ hoa và chữ thường",
        "B. Không thể thực hiện lệnh nếu như không có danh sách biến",
        "C. Các lệnh chuẩn trong Stata chỉ thực hiện được ở chữ thường",
        "D. Mọi lệnh đều bắt buộc phải có mệnh đề điều kiện `if`"
      ],
      "correct_idx": 2,
      "ans": "C. Các lệnh chuẩn trong Stata chỉ thực hiện được ở chữ thường",
      "hint": "Gợi ý: Stata là phần mềm phân biệt nghiêm ngặt chữ hoa và chữ thường (case-sensitive).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nStata là phần mềm phân biệt nghiêm ngặt chữ hoa và chữ thường (case-sensitive). Tất cả các câu lệnh chuẩn của Stata (`sum`, `tab`, `list`, `count`, `ttest`, `regress`...) đều bắt buộc phải gõ bằng chữ thường; nếu gõ `Tab` hay `Count` thì Stata sẽ báo lỗi `unrecognized command`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì Stata phân biệt rất chặt chữ hoa và chữ thường cho cả tên lệnh lẫn tên biến (`tuoi` khác hoàn toàn `TUOI`). B sai vì rất nhiều lệnh Stata như `summarize`, `describe`, `list`, `count`, `codebook` vẫn thực hiện bình thường khi không liệt kê danh sách biến (khi đó áp dụng cho toàn bộ biến hoặc toàn bộ bản ghi trong bộ dữ liệu). D sai vì mệnh đề `if` là tùy chọn (không bắt buộc), chỉ dùng khi muốn lọc một phân nhóm quan sát.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã sửa lỗi đánh toàn chữ cái A trong PDF gốc và hoàn thiện phương án D (bản gốc bị khuyết thành `A. ..`) bằng một phương án nhiễu hợp lý.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_138",
      "num": 138,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 138 (Giữa kỳ K121 Đề 2 - MCQ • Câu 17). Đề 2 - Phần 1 - Câu 3: Đọc bảng kết quả kiểm định `. ttest tg, by(plbeophi)` (Two-sample t test with equal variances) so sánh trung bình `tg` của 2 nhóm bình thường (`b thuong`: Obs = 99, Mean = 1.807778, Std. Dev. = 1.200358) và béo phì (`tang`: Obs = 61, Mean = 2.391475, Std. Dev. = 1.731941), với `diff = mean(b thuong) - mean(tang) = -0.5836976`, `t = -2.5151`, `df = 158`; `Ha: diff < 0` có `Pr(T < t) = 0.0064`; `Ha: diff != 0` có `Pr(|T| > |t|) = 0.0129`; `Ha: diff > 0` có `Pr(T > t) = 0.9936`. Với kiểm định 1 phía, kết luận nào đúng?",
      "options": [
        "A. p = 0.0064, giá trị trung bình `tg` của nhóm béo phì (`tang`) lớn hơn nhóm bình thường (`b thuong`) với độ tin cậy 99%",
        "B. p = 0.0129, giá trị trung bình `tg` của 2 nhóm có sự khác biệt với độ tin cậy 95%",
        "C. p = 0.9936, không có sự khác biệt giữa 2 giá trị trung bình với độ tin cậy 95%",
        "D. p = 0.232, không có sự khác biệt giữa 2 giá trị trung bình với độ tin cậy 95%"
      ],
      "correct_idx": 0,
      "ans": "A. p = 0.0064, giá trị trung bình `tg` của nhóm béo phì (`tang`) lớn hơn nhóm bình thường (`b thuong`) với độ tin cậy 99%",
      "hint": "Gợi ý: Ta có `diff = mean(b thuong) - mean(tang) = 1.807778 - 2.391475 = -0.5836976 < 0`, nghĩa là trung bình `tg` nhóm béo phì (`tang`) lớn hơn nhóm bình thường (`b thuong`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTa có `diff = mean(b thuong) - mean(tang) = 1.807778 - 2.391475 = -0.5836976 < 0`, nghĩa là trung bình `tg` nhóm béo phì (`tang`) lớn hơn nhóm bình thường (`b thuong`). Với yêu cầu kiểm định 1 phía, ta chọn giả thuyết đối khớp với chiều quan sát là `Ha: diff < 0`, có `Pr(T < t) = 0.0064`. Vì `p = 0.0064 < 0.01`, ta bác bỏ H0 ở mức ý nghĩa α = 1%, kết luận trung bình `tg` của nhóm béo phì (`tang`) thực sự lớn hơn nhóm bình thường (`b thuong`) với độ tin cậy 99%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai yêu cầu đề vì `p = 0.0129` là giá trị của kiểm định 2 phía (`Ha: diff != 0`), không phải kiểm định 1 phía; B chỉ đúng nếu đề yêu cầu đọc kết quả kiểm định 2 phía. C sai vì chọn nhầm phía đối nghịch (`Ha: diff > 0`, `p = 0.9936`), vốn kiểm định chiều ngược lại (`b thuong > tang`). D sai vì `0.232` (`0.2320728`) là sai số chuẩn của hiệu số (`Std. Err.` của `diff`), hoàn toàn không phải p-value.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPHÁT HIỆN VÀ ĐÍNH CHÍNH LỖI CHÉP NHẦM NẶNG CỦA ĐỀ GỐC: Bảng Stata là `. ttest tg, by(plbeophi)` so sánh biến `tg` giữa 2 nhóm `b thuong` và `tang` (béo phì), nhưng thân đề gốc lại gõ nhầm thành 'so sánh trung bình cea trước', còn phương án A và B lại chép nhầm 2 nhóm thành 'nam' và 'nữ' (và đánh toàn chữ A). Đã đính chính chuẩn về biến `tg` và 2 nhóm `tang` vs `b thuong`.",
      "is_trap": true,
      "trap_note": "PHÁT HIỆN VÀ ĐÍNH CHÍNH LỖI CHÉP NHẦM NẶNG CỦA ĐỀ GỐC: Bảng Stata là `. ttest tg, by(plbeophi)` so sánh biến `tg` giữa 2 nhóm `b thuong` và `tang` (béo phì), nhưng thân đề gốc lại gõ nhầm thành 'so sánh trung bình cea trước', còn phương án A và B lại chép nhầm…"
    },
    {
      "id": "q_139",
      "num": 139,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 139 (Giữa kỳ K121 Đề 2 - MCQ • Câu 18). Đề 2 - Phần 1 - Câu 4: Cho bảng kết quả `tab gioi plbeophi, expect row col cell` (Total `b thuong` = 99 [61.88%], Total `tang` = 61 [Row% = 38.13, Col% = 100.00, Cell% = 38.13], Total chung = 160). Hỏi giá trị 38.13% có ý nghĩa là gì?",
      "options": [
        "A. Tỷ lệ béo phì của bệnh nhân (trong toàn bộ mẫu nghiên cứu)",
        "B. Tỷ lệ béo phì của bệnh nhân nam",
        "C. Tỷ lệ béo phì của bệnh nhân nữ",
        "D. Tỷ lệ không béo phì của bệnh nhân"
      ],
      "correct_idx": 0,
      "ans": "A. Tỷ lệ béo phì của bệnh nhân (trong toàn bộ mẫu nghiên cứu)",
      "hint": "Gợi ý: Giá trị `38.13%` nằm ở hàng `Total` và cột `tang` (béo phì), được tính bằng `61 / 160 × 100% = 38.125% ≈ 38.13%`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nGiá trị `38.13%` nằm ở hàng `Total` và cột `tang` (béo phì), được tính bằng `61 / 160 × 100% = 38.125% ≈ 38.13%`. Đây là tỷ lệ phần trăm bệnh nhân bị béo phì tính trên toàn bộ 160 bệnh nhân trong mẫu nghiên cứu.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì tỷ lệ béo phì của bệnh nhân nam nằm ở hàng `nam`, cột `tang`, dòng `% hàng` là `12 / 34 = 35.29%`. C sai vì tỷ lệ béo phì của bệnh nhân nữ nằm ở hàng `nu`, cột `tang`, dòng `% hàng` là `49 / 126 = 38.89%`. D sai vì tỷ lệ không béo phì của bệnh nhân nằm ở hàng `Total`, cột `b thuong`, là `99 / 160 = 61.88%`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã sửa lỗi đánh toàn chữ cái A cho cả 4 phương án trong PDF gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_140",
      "num": 140,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 140 (Giữa kỳ K121 Đề 2 - Thực hành • Câu 19). Đề 2 - Phần 2 - Câu 1 (Thực hành `ungthu.dta`): Để đếm số bệnh nhân nam (`gioi == 1`) có u dạng sùi (`dangu == 1`) và có vị trí u ở trực tràng (`vitriu == 5`), ta dùng câu lệnh Stata nào?",
      "options": [
        "A. count if gioi == 1 & dangu == 1 & vitriu == 5",
        "B. count if gioi == 1 & dangu == 1 & vitriu == 4",
        "C. count if gioi == 1 & dangu == 2 & vitriu == 5",
        "D. count gioi == 1 & dangu == 1 & vitriu == 5"
      ],
      "correct_idx": 0,
      "ans": "A. count if gioi == 1 & dangu == 1 & vitriu == 5",
      "hint": "Gợi ý: Theo mã hóa chuẩn của `ungthu.dta` ĐHYHN: `gioi == 1` (nam), `dangu == 1` (u dạng sùi), và `vitriu == 5` (trực tràng).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo mã hóa chuẩn của `ungthu.dta` ĐHYHN: `gioi == 1` (nam), `dangu == 1` (u dạng sùi), và `vitriu == 5` (trực tràng). Nối 3 điều kiện đồng thời bằng toán tử `&` sau mệnh đề `count if`, chạy trên Stata và điền trực tiếp con số nguyên kết quả vào máy thi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vị trí u vì `vitriu == 4` là đại tràng sigma (đúng nếu đề hỏi trực tiếp đại tràng sigma). C sai dạng u vì `dangu == 2` là u dạng loét (đúng nếu đề hỏi u dạng loét ở trực tràng). D sai cú pháp Stata vì thiếu từ khóa `if` trước biểu thức điều kiện.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_141",
      "num": 141,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 141 (Giữa kỳ K121 Đề 2 - Thực hành • Câu 20). Đề 2 - Phần 2 - Câu 2 (Thực hành `ungthu.dta`): Nghiên cứu trên những bệnh nhân có u dạng sùi (`dangu == 1`), để kiểm định xem tỷ lệ bệnh nhân có di căn (`dican`: 1 = có, 0 = không) có bằng 40% hay không (cần tìm số BN, tỷ lệ % và p-value), câu lệnh Stata nào sau đây là chuẩn xác nhất?",
      "options": [
        "A. bitest dican == 0.4 if dangu == 1",
        "B. bitest dican == 40 if dangu == 1",
        "C. tab dican if dangu == 1, chi2",
        "D. ttest dican == 0.4 if dangu == 1"
      ],
      "correct_idx": 0,
      "ans": "A. bitest dican == 0.4 if dangu == 1",
      "hint": "Gợi ý: Lệnh `bitest dican == 0.4 if dangu == 1` thực hiện kiểm định nhị thức chính xác so sánh tỷ lệ biến nhị phân `dican` (0/1) với giá trị lý thuyết 0.4 (40%) trên phân nhóm u dạng sùi (`dangu == 1`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `bitest dican == 0.4 if dangu == 1` thực hiện kiểm định nhị thức chính xác so sánh tỷ lệ biến nhị phân `dican` (0/1) với giá trị lý thuyết 0.4 (40%) trên phân nhóm u dạng sùi (`dangu == 1`). (Nếu đề yêu cầu kiểm định xấp xỉ chuẩn Z cho cỡ mẫu lớn thì dùng `prtest dican == 0.4 if dangu == 1`). Cách đọc màn hình Stata: (1) Tổng số BN u dạng sùi ở cột `N`, số BN có di căn ở cột `Observed k`; (2) Tỷ lệ % di căn = `(Observed k / N) × 100%` (hoặc chạy thêm `tab dican if dangu == 1`); (3) p-value: đọc `Assumed p = 0.4` dòng 2 phía (`Pr(|k - ...|)`) nếu đề hỏi 'có bằng 40% hay không' (2 phía), hoặc dòng 1 phía nếu đề chỉ định kiểm định 1 phía.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai cú pháp vì tỷ lệ lý thuyết phải viết dạng thập phân `0.4` thay vì `40`. C sai vì `tab` 1 biến không chạy được kiểm định `chi2` so sánh với tỷ lệ lý thuyết 40%. D sai phương pháp vì `ttest` dùng để so sánh trung bình biến định lượng, không dùng cho biến định tính nhị phân `dican`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số (số BN, tỷ lệ %, p-value) thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_142",
      "num": 142,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 142 (Giữa kỳ K121 Đề 2 - Thực hành • Câu 21). Đề 2 - Phần 2 - Câu 3 (Thực hành `ungthu.dta`): Nghiên cứu ở những bệnh nhân có u dạng sùi và u dạng loét (`dangu == 1` hoặc `dangu == 2`), để so sánh tỷ lệ bệnh nhân di căn (`dican`) của nam và nữ (`gioi`), câu lệnh Stata nào sau đây là đầy đủ và chính xác nhất?",
      "options": [
        "A. tab gioi dican if dangu == 1 & dangu == 2, row expect chi2 exact",
        "B. tab gioi dican if dangu == 1 | dangu == 2, row expect chi2 exact",
        "C. tab gioi dican if dangu == 1 | dangu == 2, col expect chi2 exact",
        "D. ttest dican if dangu == 1 | dangu == 2, by(gioi)"
      ],
      "correct_idx": 1,
      "ans": "B. tab gioi dican if dangu == 1 | dangu == 2, row expect chi2 exact",
      "hint": "Gợi ý: Để lọc cả hai nhóm u dạng sùi và u dạng loét, ta dùng toán tử HOẶC: `if dangu == 1 | dangu == 2` (tương đương `dangu != 3 & dangu != .`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể lọc cả hai nhóm u dạng sùi và u dạng loét, ta dùng toán tử HOẶC: `if dangu == 1 | dangu == 2` (tương đương `dangu != 3 & dangu != .`). Để so sánh tỷ lệ di căn của nam và nữ, mẫu số 100% tính theo từng giới (`gioi` xếp ở hàng → dùng tùy chọn `row`). Tùy chọn `expect` hiển thị tần số lý thuyết trong 4 ô: nếu tất cả 4 ô có `expect ≥ 5` thì dùng `Pearson chi2(1) Pr`, nếu có ít nhất 1 ô `expect < 5` thì dùng `Fisher's exact`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai logic vì dùng `&` (`dangu == 1 & dangu == 2` tạo tập rỗng, 0 bản ghi). C dùng `col` sẽ tính tỷ lệ nam/nữ trong từng nhóm di căn (mẫu số theo `dican`) chứ không phải tỷ lệ di căn của nam và nữ; C chỉ đúng nếu đảo biến thành `tab dican gioi ..., col`. D sai vì `dican` là biến định tính nhị phân, dùng `tab ..., chi2 exact` thay vì `ttest`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành trên `ungthu.dta` thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_143",
      "num": 143,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 143 (Giữa kỳ K121 Đề 3 - MCQ • Câu 22). Đề 3 - Câu 1: Lệnh `list HOTEN GIOI if chl >= 7.5 | hba1c >= 6.5` trong Stata có ý nghĩa gì?",
      "options": [
        "A. Hiển thị họ tên những bệnh nhân có chl < 7.5 và hba1c < 6.5",
        "B. Hiển thị họ tên những bệnh nhân có chl ≥ 7.5 và hba1c ≥ 6.5",
        "C. Hiển thị họ tên, giới những bệnh nhân có chl ≥ 7.5 hoặc hba1c ≥ 6.5",
        "D. Hiển thị họ tên, giới những bệnh nhân có chl < 7.5 hoặc hba1c < 6.5"
      ],
      "correct_idx": 2,
      "ans": "C. Hiển thị họ tên, giới những bệnh nhân có chl ≥ 7.5 hoặc hba1c ≥ 6.5",
      "hint": "Gợi ý: Lệnh `list HOTEN GIOI` hiển thị đồng thời 2 cột là họ tên (`HOTEN`) và giới (`GIOI`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `list HOTEN GIOI` hiển thị đồng thời 2 cột là họ tên (`HOTEN`) và giới (`GIOI`). Toán tử `|` mang nghĩa logic HOẶC (`OR`), kết hợp với `>=` (lớn hơn hoặc bằng), nên lọc các bệnh nhân có `chl ≥ 7.5` hoặc `hba1c ≥ 6.5`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì thiếu biến GIOI, ngược dấu so sánh và nhầm HOẶC thành VÀ. B sai vì thiếu biến GIOI và nhầm toán tử `|` thành `&` (VÀ); chỉ đúng với lệnh `list HOTEN if chl >= 7.5 & hba1c >= 6.5`. D sai vì đảo ngược dấu `>=` thành `<`; chỉ đúng với lệnh `list HOTEN GIOI if chl < 7.5 | hba1c < 6.5`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã sửa lỗi gõ nhầm `hbalc` thành `hba1c` ở thân đề và các phương án A, B, C trong PDF gốc; chuẩn hóa toán tử `>=`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_144",
      "num": 144,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 144 (Giữa kỳ K121 Đề 3 - Thực hành • Câu 23). Đề 3 - Thực hành - Câu 1 (Thực hành `ungthu.dta`): Tính số lượng những bệnh nhân nam (`gioi == 1`), có `cea` âm tính (`cea == 0`) và độ xâm lấn T3 hoặc T4 (`doxamlan == 3` hoặc `4`). Câu lệnh Stata nào chính xác?",
      "options": [
        "A. count if gioi == 1 & cea == 0 & doxamlan == 3 | doxamlan == 4",
        "B. count if gioi == 0 & cea == 0 & (doxamlan == 3 | doxamlan == 4)",
        "C. count if gioi == 1 & cea == 0 & (doxamlan == 3 | doxamlan == 4)",
        "D. count if gioi == 1 & cea == 1 & (doxamlan == 3 | doxamlan == 4)"
      ],
      "correct_idx": 2,
      "ans": "C. count if gioi == 1 & cea == 0 & (doxamlan == 3 | doxamlan == 4)",
      "hint": "Gợi ý: Lệnh `count if gioi == 1 & cea == 0 & (doxamlan == 3 | doxamlan == 4)` lọc đồng thời nam giới (`gioi == 1`), cea âm tính (`cea == 0`) và độ xâm lấn T3 hoặc T4 (đặt trong ngoặc đơn để tránh sai thứ tự ưu tiên giữa `&…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `count if gioi == 1 & cea == 0 & (doxamlan == 3 | doxamlan == 4)` lọc đồng thời nam giới (`gioi == 1`), cea âm tính (`cea == 0`) và độ xâm lấn T3 hoặc T4 (đặt trong ngoặc đơn để tránh sai thứ tự ưu tiên giữa `&` và `|`). Chạy lệnh trên `ungthu.dta` và nhập trực tiếp số nguyên kết quả vào máy thi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai thứ tự ưu tiên toán tử do thiếu dấu ngoặc đơn quanh `|`, sẽ đếm thừa tất cả bệnh nhân T4 không phân biệt giới và cea. B sai giới tính vì `gioi == 0` là nữ giới (đúng cho đề K120/K121 Đề 1 Câu 1). D sai điều kiện `cea` vì `cea == 1` là dương tính (đúng nếu đề hỏi cea dương tính).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_145",
      "num": 145,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 145 (Giữa kỳ K121 Đề 3 - Thực hành • Câu 24). Đề 3 - Thực hành - Câu 2 (Thực hành `ungthu.dta`): Ở những bệnh nhân nữ (`gioi == 0`), kiểm định bằng `bitest` xem tỷ lệ `cea` dương tính có bằng 60% không (kiểm định 1 phía), tìm số BN nữ có cea dương tính và giá trị p-value. Câu lệnh Stata nào đúng?",
      "options": [
        "A. bitest cea == 0.6 if gioi == 0",
        "B. bitest cea == 0.6 if gioi == 1",
        "C. bitest cea = 0.6 if gioi == 0",
        "D. bitest gioi == 0.6 if cea == 1"
      ],
      "correct_idx": 0,
      "ans": "A. bitest cea == 0.6 if gioi == 0",
      "hint": "Gợi ý: Lệnh `bitest cea == 0.6 if gioi == 0` kiểm định tỷ lệ biến nhị phân `cea` (1 = dương tính) so với ngưỡng 0.6 (60%) trên nhóm bệnh nhân nữ (`gioi == 0`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `bitest cea == 0.6 if gioi == 0` kiểm định tỷ lệ biến nhị phân `cea` (1 = dương tính) so với ngưỡng 0.6 (60%) trên nhóm bệnh nhân nữ (`gioi == 0`). Khi chạy trên `ungthu.dta`, đọc số BN nữ có `cea` dương tính ở cột `Observed k`, và đọc p-value kiểm định 1 phía ở dòng `Pr(k >= ...)` nếu `k/N > 0.6` hoặc `Pr(k <= ...)` nếu `k/N < 0.6`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai phân nhóm vì `gioi == 1` là nam giới (chỉ đúng nếu đề hỏi ở bệnh nhân nam). C sai cú pháp của `bitest` vì dùng 1 dấu `=` thay vì `==`. D đảo ngược vai trò biến kiểm định và biến lọc (kiểm định tỷ lệ giới tính trong nhóm cea dương tính).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số (số BN nữ có cea dương tính, p-value 1 phía) thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_146",
      "num": 146,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 146 (Giữa kỳ K121 Đề 3 - Thực hành • Câu 25). Đề 3 - Thực hành - Câu 3 (Thực hành `ungthu.dta`): Cho biết số bệnh nhân nam giới (`gioi == 1`) trên 60 tuổi (`tuoi > 60`) có ung thư đại tràng xuống (`vitriu == 3`). Câu lệnh Stata nào đúng?",
      "options": [
        "A. count if gioi == 1 & tuoi > 60 & vitriu == 1",
        "B. count if gioi == 1 & tuoi > 60 & vitriu == 5",
        "C. count if gioi == 1 & tuoi < 60 & vitriu == 3",
        "D. count if gioi == 1 & tuoi > 60 & vitriu == 3"
      ],
      "correct_idx": 3,
      "ans": "D. count if gioi == 1 & tuoi > 60 & vitriu == 3",
      "hint": "Gợi ý: Trong `ungthu.dta`, ung thư đại tràng xuống được mã hóa là `vitriu == 3`.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong `ungthu.dta`, ung thư đại tràng xuống được mã hóa là `vitriu == 3`. Dùng `count if gioi == 1 & tuoi > 60 & vitriu == 3` sẽ đếm chính xác số bệnh nhân nam giới trên 60 tuổi bị ung thư đại tràng xuống để điền vào máy thi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì `vitriu == 1` là đại tràng phải. B sai vì `vitriu == 5` là trực tràng. C sai chiều tuổi vì `tuoi < 60` là dưới 60 tuổi (chỉ đúng khi đề hỏi bệnh nhân dưới 60 tuổi).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_147",
      "num": 147,
      "part": "Phần VII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 147 (Giữa kỳ K121 Đề 4 - MCQ • Câu 26). Đề 4 - Phần 1 - Câu 1: Khi so sánh 2 giá trị trung bình của một biến định lượng phân bố chuẩn giữa 2 nhóm độc lập có phương sai như nhau, ta sử dụng lệnh kiểm định nào trong Stata?",
      "options": [
        "A. ttest có tùy chọn unequal",
        "B. ttest không có tùy chọn unequal",
        "C. ttest ghép cặp (ttest bien1 == bien2)",
        "D. ranksum (kiểm định phi tham số Mann-Whitney)"
      ],
      "correct_idx": 1,
      "ans": "B. ttest không có tùy chọn unequal",
      "hint": "Gợi ý: Trong Stata, lệnh `ttest bien_dinh_luong, by(bien_nhom)` mặc định giả định 2 nhóm độc lập có phương sai bằng nhau (Two-sample t test with equal variances).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, lệnh `ttest bien_dinh_luong, by(bien_nhom)` mặc định giả định 2 nhóm độc lập có phương sai bằng nhau (Two-sample t test with equal variances). Do đó khi kết quả `sdtest` cho thấy phương sai 2 nhóm là như nhau (p ≥ 0.05), ta dùng `ttest` KHÔNG thêm tùy chọn `unequal`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (`ttest` có `unequal`) sai vì tùy chọn `unequal` (hiệu chỉnh Welch/Satterthwaite) chỉ dùng khi phương sai 2 nhóm KHÁC NHAU có ý nghĩa thống kê (p của `sdtest` < 0.05). C (`ttest` ghép cặp) sai vì chỉ dùng để so sánh 2 lần đo trước – sau trên cùng một nhóm đối tượng (ví dụ `ceatruoc` và `ceasau`). D (`ranksum`) sai vì dùng khi biến định lượng KHÔNG tuân theo phân bố chuẩn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã hoàn thiện phương án D (PDF gốc bị khuyết thành `D....`) bằng phương án nhiễu `ranksum` phù hợp với chương trình Tin học Ứng dụng ĐHYHN.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_148",
      "num": 148,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 148 (Giữa kỳ K121 Đề 4 - MCQ • Câu 27). Đề 4 - Phần 1 - Câu 2: Cho bảng chéo 2 biến tạo từ lệnh `tab beophi gioi`, muốn hiển thị trực tiếp tỷ lệ béo phì của bệnh nhân nam và tỷ lệ béo phì của bệnh nhân nữ thì cần thêm tùy chọn nào?",
      "options": [
        "A. col (lệnh `tab beophi gioi, col`)",
        "B. row (lệnh `tab beophi gioi, row`)",
        "C. cell (lệnh `tab beophi gioi, cell`)",
        "D. expect (lệnh `tab beophi gioi, expect`)"
      ],
      "correct_idx": 0,
      "ans": "A. col (lệnh `tab beophi gioi, col`)",
      "hint": "Gợi ý: Trong lệnh `tab beophi gioi`, biến `beophi` xếp theo hàng và biến `gioi` xếp theo cột.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh `tab beophi gioi`, biến `beophi` xếp theo hàng và biến `gioi` xếp theo cột. Muốn biết tỷ lệ béo phì của nam (số nam béo phì / tổng số nam) và của nữ (số nữ béo phì / tổng số nữ), mẫu số 100% phải tính theo từng cột `gioi` → bắt buộc dùng tùy chọn `col`. Khi đọc bảng có sẵn nhiều dòng %, ta cũng đọc ở dòng `% cột` (`column percentage`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (`row`) sai vì tính % theo hàng `beophi` (cho biết tỷ lệ nam/nữ trong nhóm béo phì và trong nhóm không béo phì); `row` chỉ đúng khi đảo biến thành `tab gioi beophi, row`. C (`cell`) sai vì tính % trên tổng cỡ mẫu chung N (tỷ lệ vừa là nam vừa béo phì trong toàn mẫu). D (`expect`) sai vì chỉ hiển thị tần số lý thuyết (expected frequency) để kiểm tra điều kiện chọn Chi-square hay Fisher, không hiển thị tỷ lệ %.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPDF gốc chỉ ghi tóm tắt ý đề ('Cho bảng tab beophi gioi 2 biến xong hỏi tỷ lệ beophi nam / nữ') và bị thiếu bảng số liệu lẫn 4 phương án; đã phục dựng thành câu hỏi MCQ chuẩn về tùy chọn `col` vs `row` trong lệnh `tab`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_149",
      "num": 149,
      "part": "Phần VII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 149 (Giữa kỳ K121 Đề 4 - MCQ • Câu 28). Đề 4 - Phần 1 - Câu 3: Khi đề bài cho 1 bảng `sdtest` và 1 bảng `ttest` để so sánh một biến định lượng chuẩn giữa 2 nhóm độc lập, nguyên tắc đọc và kết luận nào sau đây là ĐÚNG?",
      "options": [
        "A. Đọc bảng `sdtest` trước để kiểm tra phương sai (p ≥ 0.05 dùng `ttest` không `unequal`, p < 0.05 dùng `ttest` có `unequal`), sau đó đọc p-value của `ttest` để kết luận về sự khác biệt trung bình giữa 2 nhóm",
        "B. Đọc p-value của `ttest` để kết luận 2 biến có mối tương quan tuyến tính có ý nghĩa thống kê hay không",
        "C. Nếu p-value của `sdtest` < 0.05 thì kết luận ngay 2 nhóm có trung bình khác nhau có ý nghĩa thống kê mà không cần đọc bảng `ttest`",
        "D. Luôn đọc bảng `ttest` không có `unequal` bất kể kết quả của bảng `sdtest` bằng bao nhiêu"
      ],
      "correct_idx": 0,
      "ans": "A. Đọc bảng `sdtest` trước để kiểm tra phương sai (p ≥ 0.05 dùng `ttest` không `unequal`, p < 0.05 dùng `ttest` có `unequal`), sau đó đọc p-value của `ttest` để kết luận về sự khác biệt trung bình giữa 2 nhóm",
      "hint": "Gợi ý: Bộ đôi `sdtest` và `ttest` dùng để kiểm định **sự khác biệt trung bình** (không phải mối tương quan tuyến tính).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nBộ đôi `sdtest` và `ttest` dùng để kiểm định **sự khác biệt trung bình** (không phải mối tương quan tuyến tính). Bước 1: xem `sdtest` ở cột `Ha: ratio != 1` (2 phía); nếu p ≥ 0.05 thì phương sai 2 nhóm như nhau → chọn bảng `Two-sample t test with equal variances`; nếu p < 0.05 thì phương sai 2 nhóm khác nhau → chọn bảng `Two-sample t test with unequal variances`. Bước 2: đọc đúng p-value (1 phía hay 2 phía tùy đề) trên bảng `ttest` đã chọn: nếu p < 0.05 (hoặc < 0.01) thì sự khác biệt trung bình có ý nghĩa thống kê ở độ tin cậy 95% (hoặc 99%).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai thuật ngữ thống kê: kiểm định `ttest` đánh giá sự khác biệt trung bình giữa 2 nhóm, còn mối tương quan tuyến tính giữa 2 biến định lượng được đánh giá bằng `pwcorr` và `regress`. C sai vì `sdtest` chỉ so sánh phương sai (độ phân tán), không so sánh giá trị trung bình. D sai vì nếu phương sai khác nhau (p của `sdtest` < 0.05) mà vẫn dùng `ttest` equal variances sẽ làm sai lệch bậc tự do và p-value.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nPDF gốc bị thiếu ảnh bảng `sdtest`/`ttest`, chỉ chép 2 phương án A/B và gõ nhầm thuật ngữ 'mối tương quan' thay vì 'sự khác biệt trung bình'. Đã phục dựng thành câu hỏi chuẩn hóa về quy trình đọc kết hợp `sdtest` và `ttest`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_150",
      "num": 150,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 150 (Giữa kỳ K121 Đề 4 - MCQ • Câu 29). Đề 4 - Phần 1 - Câu 4: Xét câu lệnh `tab doxamlan dican, col chi2` và 4 nhận định sau:\n1. Tính được giá trị p\n2. Tính được kiểm định Fisher và Khi bình phương\n3. Tính được tỷ lệ % từng loại xâm lấn (trong mỗi nhóm di căn)\n4. Tính được tỷ lệ % từng loại di căn (trong mỗi loại xâm lấn)\nChọn phương án đúng:",
      "options": [
        "A. Chỉ có 1 đúng",
        "B. Chỉ có 2 sai",
        "C. Có 3 và 4 sai",
        "D. Có 2 và 4 sai"
      ],
      "correct_idx": 3,
      "ans": "D. Có 2 và 4 sai",
      "hint": "Gợi ý: Phân tích từng nhận định với lệnh `tab doxamlan dican, col chi2`: (1) ĐÚNG — tùy chọn `chi2` xuất giá trị `Pearson chi2` và `Pr` (chính là p-value của kiểm định Khi bình phương).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nPhân tích từng nhận định với lệnh `tab doxamlan dican, col chi2`: (1) ĐÚNG — tùy chọn `chi2` xuất giá trị `Pearson chi2` và `Pr` (chính là p-value của kiểm định Khi bình phương). (2) SAI — lệnh chỉ có `chi2`, KHÔNG có tùy chọn `exact` nên không tính được kiểm định Fisher. (3) ĐÚNG — `doxamlan` ở hàng, `dican` ở cột; tùy chọn `col` tính % theo tổng cột `dican`, tức là tỷ lệ % của từng loại xâm lấn trong mỗi nhóm di căn. (4) SAI — lệnh không có tùy chọn `row` nên không tính được tỷ lệ % từng loại di căn trong mỗi loại xâm lấn. Vậy có 2 và 4 sai → chọn D.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì cả 1 và 3 đều đúng. B sai vì ngoài ý 2 sai còn có ý 4 cũng sai (ý 4 chỉ đúng nếu lệnh có thêm tùy chọn `row`). C sai vì ý 3 là đúng nhờ tùy chọn `col`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã xóa ký tự thừa `f` ở cuối phương án D trong PDF gốc (`D có 2 và 4 sai f`) và chuẩn hóa chữ thường cho lệnh `tab`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_151",
      "num": 151,
      "part": "Phần VII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 151 (Giữa kỳ K121 Đề 4 - MCQ • Câu 30). Đề 4 - Phần 1 - Câu 5: Sử dụng lệnh `tab tuoi` thu được bảng tần số tích lũy với cỡ mẫu N = 27 (trong đó tại `tuoi = 5` có `Cum. = 74.07%` và tại `tuoi = 6` có `Freq. = 1`, `Cum. = 77.78%`). Hỏi tỷ lệ bệnh nhân trên 6 tuổi (`tuoi > 6`) là bao nhiêu?",
      "options": [
        "A. 74.07%",
        "B. 77.78%",
        "C. 25.93%",
        "D. 22.22%"
      ],
      "correct_idx": 3,
      "ans": "D. 22.22%",
      "hint": "Gợi ý: Trong bảng `tab tuoi` của Stata, cột `Cum.` biểu thị tỷ lệ phần trăm tích lũy của những bệnh nhân có tuổi **từ giá trị đó trở xuống (`≤`)**.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong bảng `tab tuoi` của Stata, cột `Cum.` biểu thị tỷ lệ phần trăm tích lũy của những bệnh nhân có tuổi **từ giá trị đó trở xuống (`≤`)**. Phục dựng bảng chuẩn với N = 27: đến mốc `tuoi = 5` có 20 người (`Cum. = 20/27 = 74.07%`), tại `tuoi = 6` có 1 người (`Freq = 1`, `Percent = 3.70%`, `Cum. = 21/27 = 77.78%`), và trên 6 tuổi (`tuoi > 6`) còn lại 6 người. Do đó, tỷ lệ bệnh nhân **trên 6 tuổi (`tuoi > 6`)** = `100% - Cum.(tuoi = 6) = 100% - 77.78% = 22.22%`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (`74.07%` = 20/27) là tỷ lệ bệnh nhân **dưới 6 tuổi** (`tuoi < 6`, tức `tuoi ≤ 5`). B (`77.78%` = 21/27) là tỷ lệ bệnh nhân **từ 6 tuổi trở xuống** (`tuoi ≤ 6`). C (`25.93%` = 7/27 = `100% - 74.07%`) là tỷ lệ bệnh nhân **từ 6 tuổi trở lên** (`tuoi ≥ 6`, bẫy kinh điển khi học viên quên trừ cả nhóm đúng 6 tuổi; lưu ý C chỉ là đáp án đúng của câu hỏi `> 6` nếu trên ảnh thực tế `Cum.(tuoi = 6) = 74.07%`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nCẢNH BÁO THIẾU ẢNH: PDF gốc bị thiếu ảnh bảng `tab tuoi`. Tuy nhiên, 4 phương án tạo thành 2 cặp bù chính xác với tổng N = 27 (`20/27 = 74.07%` + `7/27 = 25.93% = 100%` và `21/27 = 77.78%` + `6/27 = 22.22% = 100%`, chênh đúng 1 bệnh nhân 6 tuổi). Đã phục dựng bảng minh họa chuẩn theo bẫy thi kinh điển `> 6` vs `≥ 6`; khi đi thi thật cần áp dụng đúng công thức `100% - Cum.(tuoi = 6)` trên bảng thực tế (nếu ảnh thực tế có `Cum.(6) = 77.78%` → chọn D `22.22%`; nếu ảnh có `Cum.(6) = 74.07%` → chọn C `25.93%`).",
      "is_trap": true,
      "trap_note": "CẢNH BÁO THIẾU ẢNH: PDF gốc bị thiếu ảnh bảng `tab tuoi`. Tuy nhiên, 4 phương án tạo thành 2 cặp bù chính xác với tổng N = 27 (`20/27 = 74.07%` + `7/27 = 25.93% = 100%` và `21/27 = 77.78%` + `6/27 = 22.22% = 100%`, chênh đúng 1 bệnh nhân 6 tuổi). Đã phục dựng…"
    },
    {
      "id": "q_152",
      "num": 152,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 152 (Giữa kỳ K121 Đề 4 - MCQ • Câu 31). Đề 4 - Phần 1 - Câu 6: Để mô tả giá trị trung bình và độ lệch chuẩn của một biến định lượng trong Stata, ta dùng lệnh gì?",
      "options": [
        "A. sum",
        "B. tab",
        "C. count",
        "D. list"
      ],
      "correct_idx": 0,
      "ans": "A. sum",
      "hint": "Gợi ý: Lệnh `sum` (viết tắt của `summarize`) dùng để mô tả biến định lượng, xuất ra 5 tham số cơ bản gồm: số quan sát (`Obs`), giá trị trung bình (`Mean`), độ lệch chuẩn (`Std.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `sum` (viết tắt của `summarize`) dùng để mô tả biến định lượng, xuất ra 5 tham số cơ bản gồm: số quan sát (`Obs`), giá trị trung bình (`Mean`), độ lệch chuẩn (`Std. Dev.`), giá trị nhỏ nhất (`Min`) và giá trị lớn nhất (`Max`). Nếu thêm tùy chọn `, detail` (`sum tenbien, d`) sẽ xuất thêm trung vị, tứ phân vị, phương sai, độ lệch (Skewness) và độ nhọn (Kurtosis).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (`tab`) sai vì dùng để lập bảng tần số và tỷ lệ % cho biến định tính (chỉ mô tả trung bình theo nhóm khi đi kèm tùy chọn `sum(bien_dinh_luong)`, ví dụ `tab gioi, sum(tuoi)`). C (`count`) sai vì chỉ đếm số bản ghi thỏa mãn điều kiện. D (`list`) sai vì chỉ liệt kê giá trị từng quan sát.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nĐã hoàn thiện phương án C và D (PDF gốc bị khuyết thành `C. ...`) bằng các lệnh Stata phổ biến khác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_153",
      "num": 153,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 153 (Giữa kỳ K121 Đề 4 - MCQ • Câu 32). Đề 4 - Phần 1 - Câu 7: Muốn sắp xếp dữ liệu theo biến `tuoi` tăng dần và biến `cea` giảm dần trong Stata, ta dùng lệnh nào sau đây?",
      "options": [
        "A. gsort - tuoi + cea",
        "B. sort - tuoi cea",
        "C. gsort + tuoi - cea",
        "D. sort tuoi cea"
      ],
      "correct_idx": 2,
      "ans": "C. gsort + tuoi - cea",
      "hint": "Gợi ý: Lệnh `sort` thông thường trong Stata chỉ hỗ trợ sắp xếp tăng dần.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `sort` thông thường trong Stata chỉ hỗ trợ sắp xếp tăng dần. Khi cần sắp xếp giảm dần hoặc kết hợp cả tăng dần và giảm dần, ta bắt buộc dùng lệnh `gsort` với quy ước dấu `+` (hoặc không ghi dấu) là sắp xếp tăng dần và dấu `-` là sắp xếp giảm dần. Do đó, `tuoi` tăng dần và `cea` giảm dần viết là `gsort + tuoi - cea` (hoặc viết gọn `gsort tuoi -cea`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (`gsort - tuoi + cea`) sai vì đảo ngược chiều: sắp xếp `tuoi` giảm dần và `cea` tăng dần. B (`sort - tuoi cea`) sai cú pháp vì lệnh `sort` không hỗ trợ dấu `-` (sẽ báo lỗi `invalid syntax`). D (`sort tuoi cea`) sai vì sắp xếp cả hai biến `tuoi` và `cea` cùng theo chiều tăng dần.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nGiữ nguyên nội dung và 4 phương án chuẩn từ PDF gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_154",
      "num": 154,
      "part": "Phần VII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 154 (Giữa kỳ K121 Đề 4 - Thực hành • Câu 33). Đề 4 - Phần 2 - Câu 1 (Thực hành `ungthu.dta`): Để tìm số bệnh nhân nam (`gioi == 1`), có u dạng sùi (`dangu == 1`) ở vị trí đại tràng phải (`vitriu == 1`), ta dùng câu lệnh Stata nào?",
      "options": [
        "A. count if gioi == 1 & dangu == 1 & vitriu == 1",
        "B. count if gioi == 1 & dangu == 2 & vitriu == 1",
        "C. count if gioi == 1 & dangu == 1 & vitriu == 3",
        "D. count if gioi == 0 & dangu == 1 & vitriu == 1"
      ],
      "correct_idx": 0,
      "ans": "A. count if gioi == 1 & dangu == 1 & vitriu == 1",
      "hint": "Gợi ý: Theo mã hóa chuẩn `ungthu.dta`: `gioi == 1` (nam), `dangu == 1` (u dạng sùi), `vitriu == 1` (đại tràng phải).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo mã hóa chuẩn `ungthu.dta`: `gioi == 1` (nam), `dangu == 1` (u dạng sùi), `vitriu == 1` (đại tràng phải). Nối đồng thời 3 điều kiện bằng `&` trong lệnh `count if`, chạy trực tiếp trên `ungthu.dta` để lấy con số nguyên điền vào máy thi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB sai vì `dangu == 2` là u dạng loét. C sai vì `vitriu == 3` là đại tràng xuống. D sai vì `gioi == 0` là nữ giới.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_155",
      "num": 155,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 155 (Giữa kỳ K121 Đề 4 - Thực hành • Câu 34). Đề 4 - Phần 2 - Câu 2 (Thực hành `ungthu.dta`): Nghiên cứu trên bệnh nhân nữ (`gioi == 0`), lập bảng `tab dangu dican` để tìm: số bệnh nhân nữ bị u dạng sùi, tỷ lệ BN nữ u dạng sùi và có di căn, và p-value của kiểm định mối liên quan. Câu lệnh Stata nào xuất đầy đủ thông tin cần đọc?",
      "options": [
        "A. tab dangu dican if gioi == 0, chi2",
        "B. tab dangu dican if gioi == 0, row cell expect chi2 exact",
        "C. tab dangu dican, row cell expect chi2 exact",
        "D. tab dangu dican if gioi == 1, row cell expect chi2 exact"
      ],
      "correct_idx": 1,
      "ans": "B. tab dangu dican if gioi == 0, row cell expect chi2 exact",
      "hint": "Gợi ý: Lệnh `tab dangu dican if gioi == 0, row cell expect chi2 exact` xuất đầy đủ mọi thông số trên phân nhóm bệnh nhân nữ: (1) Số BN nữ bị u dạng sùi: đọc tần số ở cột `Total`, dòng `sui`; (2) Tỷ lệ BN nữ u dạng sùi và c…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `tab dangu dican if gioi == 0, row cell expect chi2 exact` xuất đầy đủ mọi thông số trên phân nhóm bệnh nhân nữ: (1) Số BN nữ bị u dạng sùi: đọc tần số ở cột `Total`, dòng `sui`; (2) Tỷ lệ BN nữ u dạng sùi và có di căn: đọc dòng **% ô (`cell`)** tại ô (`sui`, `co`) nếu tính trên tổng số BN nữ (còn nếu đề hỏi tỷ lệ có di căn trong nhóm nữ u dạng sùi thì đọc dòng **% hàng (`row`)** tại ô đó); (3) Giá trị p-value: bảng `dangu × dican` có kích thước 3×2 (6 ô), kiểm tra số ô có tần số lý thuyết (`expect`) < 5 — nếu có > 20% số ô (tức ≥ 2 ô) có `expect < 5` hoặc có ô `expect < 1` thì đọc `Fisher's exact`, ngược lại đọc `Pearson chi2` `Pr`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA thiếu các tùy chọn `row`, `cell` (không có tỷ lệ %) và thiếu `expect`, `exact` (không kiểm tra được điều kiện chọn Fisher hay Chi-square). C quên lọc `if gioi == 0`, sẽ tính trên cả nam và nữ. D lọc sai giới tính (`gioi == 1` là nam giới).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền 3 đáp án thành câu hỏi lệnh Stata chuẩn và hướng dẫn đọc bảng. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_156",
      "num": 156,
      "part": "Phần VII",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 156 (Giữa kỳ K121 Đề 4 - Thực hành • Câu 35). Đề 4 - Phần 2 - Câu 3 (Thực hành `ungthu.dta`): Với hai biến định lượng `ceatruoc` (trước điều trị) và `ceasau` (sau điều trị), để tìm hệ số tương quan Pearson (r) và viết phương trình hồi quy tuyến tính dự báo `ceasau` theo `ceatruoc` (`ceasau = B0 + B1 × ceatruoc`), bộ câu lệnh Stata nào đúng?",
      "options": [
        "A. pwcorr ceatruoc ceasau, sig và regress ceatruoc ceasau",
        "B. pwcorr ceatruoc ceasau, sig và regress ceasau ceatruoc",
        "C. ttest ceatruoc == ceasau",
        "D. tab ceatruoc ceasau, chi2"
      ],
      "correct_idx": 1,
      "ans": "B. pwcorr ceatruoc ceasau, sig và regress ceasau ceatruoc",
      "hint": "Gợi ý: Trong cú pháp hồi quy tuyến tính `regress Y X`, biến phụ thuộc Y (kết cục sau điều trị: `ceasau`) PHẢI viết trước, biến độc lập X (trước điều trị: `ceatruoc`) viết sau.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong cú pháp hồi quy tuyến tính `regress Y X`, biến phụ thuộc Y (kết cục sau điều trị: `ceasau`) PHẢI viết trước, biến độc lập X (trước điều trị: `ceatruoc`) viết sau. Cách đọc kết quả trên màn hình Stata để điền vào máy thi: (1) Hệ số tương quan `r`: đọc từ bảng `pwcorr ceatruoc ceasau, sig` (ô giao giữa 2 biến, dòng trên là `r`, dòng dưới là `p-value`; lưu ý `r² = R-squared` trong bảng `regress`); (2) Hệ số góc `B1`: đọc cột `Coef.` ở dòng `ceatruoc`; (3) Hệ số chặn `B0`: đọc cột `Coef.` ở dòng `_cons`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai thứ tự biến trong `regress`: `regress ceatruoc ceasau` sẽ hồi quy ngược `ceatruoc` theo `ceasau` (cho ra B0, B1 khác hoàn toàn; chỉ đúng nếu đề yêu cầu coi `ceatruoc` là biến phụ thuộc Y). C (`ttest ceatruoc == ceasau`) là kiểm định t ghép cặp so sánh trung bình trước và sau điều trị, không viết phương trình hồi quy. D sai vì `tab ..., chi2` chỉ dùng cho 2 biến định tính.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số (hệ số tương quan r, hệ số B1, hệ số B0) thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_157",
      "num": 157,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 157 (Giữa kỳ K121 Đề 4 - Thực hành • Câu 36). Đề 4 - Phần 2 - Câu 4 (Thực hành `ungthu.dta`): Trong những bệnh nhân có vị trí u ở đại tràng sigma (`vitriu == 4`), để tính tỷ lệ % di căn (`dican`) ở nhóm có `cea` âm tính (`cea == 0`), câu lệnh Stata nào cho ra trực tiếp con số cần tìm?",
      "options": [
        "A. tab cea dican if vitriu == 4, col",
        "B. tab cea dican if vitriu == 4, row",
        "C. tab cea dican if vitriu == 3, row",
        "D. tab cea dican if vitriu == 4, cell"
      ],
      "correct_idx": 1,
      "ans": "B. tab cea dican if vitriu == 4, row",
      "hint": "Gợi ý: Trong phân nhóm bệnh nhân u đại tràng sigma (`vitriu == 4`), yêu cầu tính 'tỷ lệ % di căn ở nhóm có cea âm tính' nghĩa là mẫu số (100%) là nhóm `cea` âm tính.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong phân nhóm bệnh nhân u đại tràng sigma (`vitriu == 4`), yêu cầu tính 'tỷ lệ % di căn ở nhóm có cea âm tính' nghĩa là mẫu số (100%) là nhóm `cea` âm tính. Khi viết `tab cea dican if vitriu == 4, row`, biến `cea` nằm ở hàng nên tùy chọn `row` tính % theo tổng từng hàng `cea` → đọc trực tiếp dòng `% hàng` tại ô (`cea` âm tính, `dican` có). (Cách tương đương cực gọn: chạy `tab dican if vitriu == 4 & cea == 0` rồi đọc cột `Percent` ở dòng `co`).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA dùng `col` sẽ tính tỷ lệ `cea` âm tính trong nhóm có di căn (mẫu số theo `dican`, ngược yêu cầu). C sai vị trí u vì `vitriu == 3` là đại tràng xuống. D dùng `cell` sẽ tính tỷ lệ bệnh nhân vừa có `cea` âm tính vừa có di căn trên tổng toàn bộ bệnh nhân u đại tràng sigma.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền số thành câu hỏi lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_158",
      "num": 158,
      "part": "Phần VII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 158 (Giữa kỳ K121 Đề 4 - Thực hành • Câu 37). Đề 4 - Phần 2 - Câu 5 (Thực hành `ungthu.dta`): Thực hiện kiểm định `bitest` 1 phía so sánh tỷ lệ bệnh nhân di căn (`dican == 1`) có u dạng loét (`dangu == 2`) với 40% (tìm p-value, tỷ lệ %, số BN). Vì biến `dangu` có 3 giá trị (1 = sùi, 2 = loét, 3 = thâm nhiễm), bộ câu lệnh Stata nào sau đây là đúng?",
      "options": [
        "A. bitest dangu == 0.4 if dican == 1",
        "B. gen uloet = (dangu == 2) if dangu != . rồi chạy bitest uloet == 0.4 if dican == 1",
        "C. bitest dican == 0.4 if dangu == 2",
        "D. bitest uloet == 40 if dican == 1"
      ],
      "correct_idx": 1,
      "ans": "B. gen uloet = (dangu == 2) if dangu != . rồi chạy bitest uloet == 0.4 if dican == 1",
      "hint": "Gợi ý: Lệnh `bitest` trong Stata BẮT BUỘC biến đầu vào phải là biến nhị phân chỉ nhận giá trị 0 hoặc 1.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh `bitest` trong Stata BẮT BUỘC biến đầu vào phải là biến nhị phân chỉ nhận giá trị 0 hoặc 1. Do `dangu` có 3 mức (1, 2, 3), ta phải tạo biến chỉ thị `uloet` nhận giá trị `1` khi `dangu == 2` và `0` khi khác 2 (loại trừ giá trị khuyết bằng `if dangu != .`). Sau đó chạy `bitest uloet == 0.4 if dican == 1` để kiểm định trên nhóm bệnh nhân có di căn (`dican == 1`). Cách đọc màn hình Stata: (1) Số BN di căn có u dạng loét đọc ở cột `Observed k`; (2) Tỷ lệ % = `(Observed k / N) × 100%`; (3) p-value 1 phía đọc ở `Pr(k >= ...)` nếu `k/N > 0.4`, hoặc `Pr(k <= ...)` nếu `k/N < 0.4`.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai vì chạy trực tiếp `bitest` trên biến 3 giá trị `dangu`, Stata sẽ báo lỗi `variable must be 0/1`. C đảo ngược đối tượng: kiểm định tỷ lệ di căn trong nhóm u dạng loét (chỉ đúng nếu đề hỏi 'ở BN u dạng loét, tỷ lệ di căn có bằng 40% không'). D sai vì chưa tạo biến `uloet` và nhập `40` thay vì `0.4`.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền 3 đáp án thành câu hỏi bộ lệnh Stata chuẩn (nhấn mạnh kỹ thuật tạo biến nhị phân 0/1 trước khi chạy `bitest`). Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_159",
      "num": 159,
      "part": "Phần VII",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 159 (Giữa kỳ K121 Đề 4 - Thực hành • Câu 38). Đề 4 - Phần 2 - Câu 6 (Thực hành `ungthu.dta`): Tìm mối tương quan tuyến tính giữa `ceatruoc` và `ceasau` ở những bệnh nhân có di căn (`dican == 1`) và u ở đại tràng xuống (`vitriu == 3`) theo mô hình `y = Beta0 + Beta1 × x` (với `y = ceasau`, `x = ceatruoc`, cần tìm r, Beta1, p, Beta0). Bộ câu lệnh Stata nào đúng?",
      "options": [
        "A. pwcorr ceatruoc ceasau if dican == 1 | vitriu == 3, sig và regress ceasau ceatruoc if dican == 1 | vitriu == 3",
        "B. pwcorr ceatruoc ceasau if dican == 1 & vitriu == 3, sig và regress ceatruoc ceasau if dican == 1 & vitriu == 3",
        "C. pwcorr ceatruoc ceasau if dican == 1 & vitriu == 3, sig và regress ceasau ceatruoc if dican == 1 & vitriu == 3",
        "D. regress ceasau ceatruoc if dican == 1 & vitriu == 4"
      ],
      "correct_idx": 2,
      "ans": "C. pwcorr ceatruoc ceasau if dican == 1 & vitriu == 3, sig và regress ceasau ceatruoc if dican == 1 & vitriu == 3",
      "hint": "Gợi ý: Lọc đồng thời hai điều kiện bằng toán tử `&`: có di căn (`dican == 1`) và u ở đại tràng xuống (`vitriu == 3`).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLọc đồng thời hai điều kiện bằng toán tử `&`: có di căn (`dican == 1`) và u ở đại tràng xuống (`vitriu == 3`). Chạy `pwcorr ceatruoc ceasau if dican == 1 & vitriu == 3, sig` để đọc hệ số tương quan Pearson `r` (và `p` kiểm định tương quan). Chạy `regress ceasau ceatruoc if dican == 1 & vitriu == 3` (biến phụ thuộc `ceasau` đứng trước, biến độc lập `ceatruoc` đứng sau) để đọc trên màn hình Stata: (1) `Beta1` tại cột `Coef.` dòng `ceatruoc`; (2) `Beta0` tại cột `Coef.` dòng `_cons`; (3) `p` tại dòng `Prob > F` (góc trên bên phải bảng, trùng với cột `P>|t|` của dòng `ceatruoc` và trùng với `p` của `pwcorr` trong hồi quy tuyến tính đơn biến).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA sai toán tử điều kiện vì dùng `|` (hoặc) thay vì `&` (và), dẫn đến phân tích sai tập bệnh nhân. B sai thứ tự biến trong lệnh `regress` (đảo `ceatruoc` thành biến phụ thuộc Y). D sai mã vị trí u (`vitriu == 4` là đại tràng sigma thay vì đại tràng xuống) và thiếu `pwcorr` để đọc nhanh `r` (dù có thể tính `r = ±√(R-squared)` lấy dấu theo `Beta1`).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC:\nChuyển hóa câu thực hành điền 4 đáp án (hệ số tương quan r, Beta1, p, Beta0) thành câu hỏi bộ lệnh Stata chuẩn. Số liệu cụ thể cần chạy trực tiếp trên file `ungthu.dta`.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_160",
      "num": 160,
      "part": "Phần VIII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 160 (ALC K120 • Câu 1). Sắp xếp tuổi theo chiều giảm dần dùng hàm nào?",
      "options": [
        "A. gsort",
        "B. sort",
        "C. list",
        "D. Không thực hiện được"
      ],
      "correct_idx": 0,
      "ans": "A. gsort",
      "hint": "Gợi ý: Trong Stata, lệnh gsort (generalized sort) cho phép sắp xếp dữ liệu theo chiều tăng dần (dấu + hoặc không ghi dấu trước tên biến) hoặc giảm dần (dấu - trước tên biến).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, lệnh gsort (generalized sort) cho phép sắp xếp dữ liệu theo chiều tăng dần (dấu + hoặc không ghi dấu trước tên biến) hoặc giảm dần (dấu - trước tên biến). Để sắp xếp biến tuổi giảm dần, ta dùng cú pháp: gsort -tuoi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (sort): Sai vì lệnh sort trong Stata chỉ hỗ trợ sắp xếp theo chiều tăng dần (không chấp nhận dấu - trước tên biến); đúng khi đề yêu cầu sắp xếp tăng dần.\nC (list): Sai vì lệnh list chỉ dùng để hiển thị (liệt kê) giá trị các biến của các bản ghi ra cửa sổ Results, không làm thay đổi thứ tự sắp xếp dữ liệu; đúng khi đề yêu cầu hiển thị dữ liệu.\nD (Không thực hiện được): Sai vì Stata hoàn toàn thực hiện được sắp xếp giảm dần bằng lệnh gsort.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; đề gốc đầy đủ dữ kiện, chuẩn cú pháp Stata và có duy nhất một đáp án đúng.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_161",
      "num": 161,
      "part": "Phần VIII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 161 (ALC K120 • Câu 2). Sắp xếp tuổi tăng dần và chl giảm dần dùng câu lệnh nào sau đây?",
      "options": [
        "A. gsort tuoi -chl",
        "B. gsort tuoi, -chl",
        "C. gsort -tuoi, chl",
        "D. sort tuoi chl"
      ],
      "correct_idx": 0,
      "ans": "A. gsort tuoi -chl",
      "hint": "Gợi ý: Cú pháp chuẩn của lệnh gsort trong Stata là: gsort [+|-]tenbien1 [+|-]tenbien2 ...",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của lệnh gsort trong Stata là: gsort [+|-]tenbien1 [+|-]tenbien2 ... Các tên biến cách nhau bằng dấu cách (không dùng dấu phẩy). Không ghi dấu (hoặc dấu +) trước tuoi là sắp xếp tăng dần theo tuoi; dấu - trước chl là sắp xếp giảm dần theo chl khi tuổi bằng nhau.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (gsort tuoi, -chl): Sai cú pháp vì đặt dấu phẩy giữa hai tên biến; trong Stata dấu phẩy dùng để ngăn cách phần lệnh chính với các tùy chọn (options), nên Stata sẽ báo lỗi tùy chọn -chl không hợp lệ.\nC (gsort -tuoi, chl): Sai cả hai điểm: vừa đặt dấu phẩy sai cú pháp, vừa đảo ngược chiều sắp xếp (-tuoi là giảm dần, chl là tăng dần).\nD (sort tuoi chl): Sai vì lệnh sort chỉ sắp xếp tăng dần cả hai biến tuoi và chl; đúng khi đề yêu cầu sắp xếp tăng dần cả tuổi và chl.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; đề gốc chuẩn xác về cú pháp Stata và có duy nhất một đáp án đúng.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_162",
      "num": 162,
      "part": "Phần VIII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 162 (ALC K120 • Câu 3). Toán tử nào sau đây là toán tử số học trong Stata?",
      "options": [
        "A. ^",
        "B. ~=",
        "C. !=",
        "D. =="
      ],
      "correct_idx": 0,
      "ans": "A. ^",
      "hint": "Gợi ý: Trong Stata, nhóm toán tử số học (arithmetic operators) gồm 5 toán tử: + (cộng), - (trừ), * (nhân), / (chia) và ^ (lũy thừa).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, nhóm toán tử số học (arithmetic operators) gồm 5 toán tử: + (cộng), - (trừ), * (nhân), / (chia) và ^ (lũy thừa). Do đó ^ là toán tử số học duy nhất trong 4 lựa chọn.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (~=): Sai vì đây là toán tử quan hệ/so sánh (khác nhau); đúng khi đề hỏi toán tử so sánh.\nC (!=): Sai vì đây cũng là toán tử quan hệ/so sánh (khác nhau, tương đương ~= trong Stata); đúng khi đề hỏi toán tử so sánh.\nD (==): Sai vì đây là toán tử quan hệ/so sánh (bằng nhau, dùng trong điều kiện if); đúng khi đề hỏi toán tử so sánh.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; đề gốc rõ ràng và chính xác theo hệ thống toán tử Stata chuẩn ĐHYHN.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_163",
      "num": 163,
      "part": "Phần VIII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 163 (ALC K120 • Câu 4). Kiểm định tỷ lệ bệnh nhân có di căn (biến dican mã hóa: 1 = có di căn, 0 = không di căn) ở nhóm bệnh nhân có vị trí u trực tràng (vitriu == 5) so với giá trị 60% (0.6). Câu lệnh Stata nào sau đây ĐÚNG, TRỪ:",
      "options": [
        "A. pretest dican == 0.6 if vitriu == 5",
        "B. prtest dican == 0.6 if vitriu == 5",
        "C. bitest dican == 0.6 if vitriu == 5",
        "D. prtest dican == 0.6 if vitriu == 5, level(95)"
      ],
      "correct_idx": 0,
      "ans": "A. pretest dican == 0.6 if vitriu == 5",
      "hint": "Gợi ý: Câu hỏi yêu cầu chọn câu lệnh SAI ('đúng, trừ').",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCâu hỏi yêu cầu chọn câu lệnh SAI ('đúng, trừ'). Phương án A sai vì trong Stata không tồn tại lệnh pretest; lệnh đúng để kiểm định tỷ lệ một mẫu (proportion test) là prtest hoặc bitest, đồng thời bắt buộc phải ghi đầy đủ tên biến và dùng dấu so sánh kép == (dican == 0.6). Lưu ý với bản chép tay gốc: tất cả 4 phương án gốc đều sai cú pháp Stata (lặp 'pretest = 0.4' ở A và D, thiếu tên biến, dùng dấu '=' thay vì '==', nhầm 0.4 thay vì 0.6, và bỏ lửng điều kiện 'if' ở B).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (prtest dican == 0.6 if vitriu == 5): Là câu lệnh ĐÚNG trong Stata để kiểm định tỷ lệ 1 mẫu bằng xấp xỉ phân phối chuẩn (z-test) với tỷ lệ lý thuyết p₀ = 0.6 trên nhóm vitriu == 5.\nC (bitest dican == 0.6 if vitriu == 5): Là câu lệnh ĐÚNG trong Stata để kiểm định tỷ lệ 1 mẫu bằng phân phối nhị thức chính xác (binomial probability test), đặc biệt ưu tiên khi cỡ mẫu nhỏ.\nD (prtest dican == 0.6 if vitriu == 5, level(95)): Là câu lệnh ĐÚNG trong Stata, chạy prtest kèm tùy chọn hiển thị khoảng tin cậy 95% tường minh (mức mặc định của Stata).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề chép tay gốc bị lỗi rất nặng ở cả thân câu lẫn 4 lựa chọn: (1) Đáp án A và D bị chép trùng lặp y hệt nhau ('pretest = 0.4'); (2) Gõ sai tên lệnh kiểm định tỷ lệ 1 mẫu của Stata: không có lệnh 'pretest' mà phải là 'prtest'; (3) Thiếu tên biến 'dican' ở các lựa chọn A, C, D; (4) Dùng sai dấu gán '=' thay vì toán tử so sánh '==' bắt buộc trong cú pháp 'prtest tenbien == #p' và 'bitest tenbien == #p'; (5) Ghi nhầm tỷ lệ kiểm định 0.4 thay vì 0.6 (vì biến dican mã hóa 1 = có di căn nên kiểm định tỷ lệ di căn 60% phải viết == 0.6); (6) Điều kiện 'if' ở B bị bỏ lửng và thân câu 'vị trí u (..)' chưa rõ giá trị lọc. Đã hiệu đính thành câu trắc nghiệm 4 lựa chọn chuẩn cú pháp Stata kiểm định tỷ lệ 1 mẫu (prtest/bitest với dican == 0.6 if vitriu == 5) với đúng 1 phương án sai (A dùng sai tên lệnh pretest).",
      "is_trap": true,
      "trap_note": "Đề chép tay gốc bị lỗi rất nặng ở cả thân câu lẫn 4 lựa chọn: (1) Đáp án A và D bị chép trùng lặp y hệt nhau ('pretest = 0.4'); (2) Gõ sai tên lệnh kiểm định tỷ lệ 1 mẫu của Stata: không có lệnh 'pretest' mà phải là 'prtest'; (3) Thiếu tên biến 'dican' ở các l…"
    },
    {
      "id": "q_164",
      "num": 164,
      "part": "Phần VIII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 164 (ALC K120 • Câu 5). Để thực hiện kiểm định Khi bình phương (Chi-square) so sánh tỷ lệ giữa hai biến định tính đầy đủ nhất theo quy trình thống kê (kèm kiểm tra điều kiện áp dụng về tần số lý thuyết), dùng câu lệnh nào sau đây?",
      "options": [
        "A. tab bien1 bien2, col exact",
        "B. tab bien1 bien2, col chi2",
        "C. tab bien1 bien2, expect chi2",
        "D. tab bien1 bien2, row chi2"
      ],
      "correct_idx": 2,
      "ans": "C. tab bien1 bien2, expect chi2",
      "hint": "Gợi ý: Theo quy trình kiểm định Khi bình phương chuẩn bài giảng Thống kê Y sinh học ĐHYHN, trước khi đọc giá trị p của Pearson chi2 bắt buộc phải kiểm tra điều kiện áp dụng về tần số lý thuyết (expected frequency): không q…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo quy trình kiểm định Khi bình phương chuẩn bài giảng Thống kê Y sinh học ĐHYHN, trước khi đọc giá trị p của Pearson chi2 bắt buộc phải kiểm tra điều kiện áp dụng về tần số lý thuyết (expected frequency): không quá 20% số ô có tần số lý thuyết nhỏ hơn 5 (với bảng 2×2 là không có ô nào nhỏ hơn 5). Tùy chọn expect hiển thị tần số lý thuyết ở từng ô và chi2 tính kiểm định Khi bình phương, do đó tab bien1 bien2, expect chi2 là câu lệnh đầy đủ và chuẩn quy trình nhất. Lưu ý: về mặt cú pháp Stata thuần túy, cả B và D cũng chạy ra kết quả chi2 nhưng thiếu bước kiểm tra tần số lý thuyết.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (tab bien1 bien2, col exact): Sai vì tùy chọn exact thực hiện kiểm định chính xác Fisher (Fisher's exact test) chứ không chạy Khi bình phương; đúng khi điều kiện tần số lý thuyết không thỏa mãn (có > 20% số ô có tần số lý thuyết < 5).\nB (tab bien1 bien2, col chi2): Về mặt cú pháp vẫn chạy ra Pearson chi2 nhưng chỉ hiển thị thêm tỷ lệ theo cột (col) mà không hiển thị tần số lý thuyết (expect), nên chưa kiểm tra được điều kiện áp dụng Khi bình phương; đúng khi chỉ cần thêm tỷ lệ cột và đã kiểm tra điều kiện.\nD (tab bien1 bien2, row chi2): Tương tự B, vẫn chạy ra chi2 về mặt cú pháp nhưng chỉ hiển thị tỷ lệ theo hàng (row) mà thiếu expect để kiểm tra điều kiện tần số lý thuyết; đúng khi cần xem tỷ lệ hàng kèm chi2 sau khi đã kiểm tra điều kiện.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nỞ đề gốc, cả B (col chi2), C (expect chi2) và D (row chi2) đều chạy được kiểm định Khi bình phương trong Stata về mặt cú pháp, chỉ có A (col exact) chạy kiểm định chính xác Fisher. Đã bổ sung cụm 'đầy đủ nhất theo quy trình thống kê (kèm kiểm tra điều kiện áp dụng về tần số lý thuyết)' vào thân câu và chuẩn hóa tên biến (bien1 bien2) để giữ C (tab bien1 bien2, expect chi2) là đáp án duy nhất chuẩn quy trình ĐHYHN nhất.",
      "is_trap": true,
      "trap_note": "Ở đề gốc, cả B (col chi2), C (expect chi2) và D (row chi2) đều chạy được kiểm định Khi bình phương trong Stata về mặt cú pháp, chỉ có A (col exact) chạy kiểm định chính xác Fisher. Đã bổ sung cụm 'đầy đủ nhất theo quy trình thống kê (kèm kiểm tra điều kiện áp…"
    },
    {
      "id": "q_165",
      "num": 165,
      "part": "Phần VIII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 165 (ALC K120 • Câu 6). Thực hiện lệnh nào để có bảng chéo Stata sau: hàng là hut thuoc la (co hut, khong hut, Total), cột là gioi tinh (nam, nu, Total); tại ô (co hut, nam) gồm 3 dòng số: 28; 96.55; 17.50 (tổng hàng co hut = 29 với 100.00 và 18.13; tổng chung = 160)?",
      "options": [
        "A. tab hutthuoc gioi, cell col",
        "B. tab gioi hutthuoc, col row",
        "C. tab hutthuoc gioi, col cell",
        "D. tab hutthuoc gioi, row cell"
      ],
      "correct_idx": 3,
      "ans": "D. tab hutthuoc gioi, row cell",
      "hint": "Gợi ý: Trong lệnh tab bienhang biencot: biến đứng trước là biến hàng (hutthuoc) và biến đứng sau là biến cột (gioi).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh tab bienhang biencot: biến đứng trước là biến hàng (hutthuoc) và biến đứng sau là biến cột (gioi). Kiểm tra 3 giá trị tại ô (co hut, nam): dòng 1 là tần số quan sát = 28; dòng 2 là 96.55% = 28/29 × 100% (tỷ lệ theo hàng -> tùy chọn row, thấy cột Total hàng co hut ghi 100.00); dòng 3 là 17.50% = 28/160 × 100% (tỷ lệ trên toàn mẫu -> tùy chọn cell, thấy ô Total-Total ghi 100.00). Vậy câu lệnh chính xác là tab hutthuoc gioi, row cell.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (tab hutthuoc gioi, cell col): Sai vì dùng tùy chọn col (tỷ lệ theo cột, với ô (co hut, nam) sẽ là 28/34 = 82.35%) thay vì row (96.55%); đúng khi bảng có dòng tổng 100.00 nằm ở hàng Total cuối mỗi cột.\nB (tab gioi hutthuoc, col row): Sai thứ tự biến hàng và biến cột (đưa gioi lên hàng, hutthuoc sang cột) và dùng tùy chọn col thay vì cell; đúng khi giới tính nằm ở hàng và bảng hiện tỷ lệ hàng + cột.\nC (tab hutthuoc gioi, col cell): Sai vì có tùy chọn col thay vì row (bảng gốc hiển thị 96.55% = 28/29 là tỷ lệ hàng, không phải 82.35% = 28/34); đúng khi bảng hiển thị tỷ lệ cột và tỷ lệ ô.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; bảng chéo Stata trong đề gốc rõ ràng, đầy đủ số liệu và xác định duy nhất đáp án D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_166",
      "num": 166,
      "part": "Phần VIII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 166 (ALC K120 • Câu 7). Cho bảng tần số cộng dồn (tab tuoi, Total = 69) với các dòng gần mốc 60 tuổi: tuoi = 57 (Freq = 3, Percent = 4.35, Cum. = 56.52); tuoi = 58 (Freq = 2, Percent = 2.90, Cum. = 59.42); tuoi = 60 (Freq = 4, Percent = 5.80, Cum. = 65.22). Tỷ lệ bệnh nhân dưới 60 tuổi là:",
      "options": [
        "A. 65,22%",
        "B. 5,8%",
        "C. 2,9%",
        "D. 59,42%"
      ],
      "correct_idx": 3,
      "ans": "D. 59,42%",
      "hint": "Gợi ý: Cột Cum. (tỷ lệ phần trăm cộng dồn) tại mỗi dòng tuổi cho biết tỷ lệ bệnh nhân có tuổi nhỏ hơn hoặc bằng (≤) giá trị tuổi tại dòng đó. Đề hỏi tỷ lệ bệnh nhân dưới 60 tuổi (tuoi < 60), tức là không tính nhóm 60 tuổi.…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCột Cum. (tỷ lệ phần trăm cộng dồn) tại mỗi dòng tuổi cho biết tỷ lệ bệnh nhân có tuổi nhỏ hơn hoặc bằng (≤) giá trị tuổi tại dòng đó. Đề hỏi tỷ lệ bệnh nhân dưới 60 tuổi (tuoi < 60), tức là không tính nhóm 60 tuổi. Vì trong bảng không có bệnh nhân nào 59 tuổi, giá trị tuổi lớn nhất nhỏ hơn 60 là tuoi = 58, có Cum. = 59.42%.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (65,22%): Sai vì đây là Cum. tại dòng tuoi = 60, tương ứng tỷ lệ bệnh nhân từ 60 tuổi trở xuống (tuoi ≤ 60), đã cộng gộp cả 4 bệnh nhân đúng 60 tuổi; đúng nếu đề hỏi 'từ 60 tuổi trở xuống' hoặc 'không quá 60 tuổi'.\nB (5,8%): Sai vì đây là cột Percent tại dòng tuoi = 60 (4/69 = 5.80%), tức là tỷ lệ bệnh nhân đúng bằng 60 tuổi; đúng nếu đề hỏi tỷ lệ bệnh nhân 60 tuổi.\nC (2,9%): Sai vì đây là cột Percent tại dòng tuoi = 58 (2/69 = 2.90%), tức là tỷ lệ bệnh nhân đúng bằng 58 tuổi; đúng nếu đề hỏi tỷ lệ bệnh nhân 58 tuổi.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; bảng tab tuoi đầy đủ số liệu, xác định duy nhất đáp án D.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_167",
      "num": 167,
      "part": "Phần VIII",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 167 (ALC K120 • Câu 8). Dựa vào kết quả hồi quy tuyến tính đơn biến (regress cannang chieucao: N = 160, F(1, 158) = 39.59, Prob > F = 0.0000, R-squared = 0.2004; chieucao: Coef. = 0.65301, p = 0.000; _cons: Coef. = -47.72627, p = 0.003), nhận định nào sau đây ĐÚNG?",
      "options": [
        "A. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là cannang = -47,72627 + 0,65301*chieucao",
        "B. Không có mối tương quan giữa cannang và chieucao nên không có PT hồi qui tuyến tính",
        "C. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là chieucao= -47,72627 + 0,65301*cannang",
        "D. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là chieucao= 0,65301 - 47,72627*cannang"
      ],
      "correct_idx": 0,
      "ans": "A. Có mối tương quan tuyến tính giữa cannang và chieucao, phương trình thể hiện mối tương quan tuyến tính là cannang = -47,72627 + 0,65301*chieucao",
      "hint": "Gợi ý: Trong lệnh regress cannang chieucao, biến đứng đầu (cannang) là biến phụ thuộc y và biến đứng sau (chieucao) là biến độc lập x.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh regress cannang chieucao, biến đứng đầu (cannang) là biến phụ thuộc y và biến đứng sau (chieucao) là biến độc lập x. Kiểm định mô hình cho Prob > F = 0.0000 < 0.05 (và p của hệ số góc chieucao = 0.000 < 0.05), nên có mối tương quan tuyến tính có ý nghĩa thống kê giữa hai biến. Phương trình hồi quy tuyến tính có dạng y = β₀ + β₁×x, trong đó hệ số chặn β₀ (dòng _cons) = -47,72627 và hệ số góc β₁ (dòng chieucao) = 0,65301 → cannang = -47,72627 + 0,65301*chieucao.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB: Sai vì Prob > F = 0.0000 < 0.05 chứng tỏ có mối tương quan tuyến tính có ý nghĩa thống kê; chỉ đúng khi Prob > F ≥ 0.05.\nC: Sai vì đảo ngược vai trò biến phụ thuộc và biến độc lập (viết chieucao theo cannang); chỉ đúng nếu chạy lệnh regress chieucao cannang và có hệ số tương ứng.\nD: Sai kép vì vừa đảo ngược vai trò biến phụ thuộc/độc lập, vừa đổi nhầm vị trí giữa hệ số chặn β₀ (-47,72627) và hệ số góc β₁ (0,65301).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nThân câu hỏi gốc chỉ ghi lửng 'Hệ số hồi quy B0' không khớp với 4 lựa chọn A, B, C, D vốn hỏi về nhận định mối tương quan tuyến tính và phương trình hồi quy tuyến tính từ bảng regress cannang chieucao. Đã hiệu đính thân câu đầy đủ, đồng thời giải thích rõ cả hệ số chặn β₀ (_cons = -47,72627) lẫn hệ số góc β₁ (chieucao = 0,65301).",
      "is_trap": true,
      "trap_note": "Thân câu hỏi gốc chỉ ghi lửng 'Hệ số hồi quy B0' không khớp với 4 lựa chọn A, B, C, D vốn hỏi về nhận định mối tương quan tuyến tính và phương trình hồi quy tuyến tính từ bảng regress cannang chieucao. Đã hiệu đính thân câu đầy đủ, đồng thời giải thích rõ cả h…"
    },
    {
      "id": "q_168",
      "num": 168,
      "part": "Phần VIII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 168 (ALC K120 • Câu 9). Kiểm định 1 phía cân nặng (cannang) của các bệnh nhân mắc bệnh đái tháo đường với 55kg cho kết quả (Obs = 160, Mean = 53.225, SD = 10.16527, t = -2.2087, df = 159; Ha: mean < 55 có Pr(T < t) = 0.0143; Ha: mean != 55 có Pr(|T| > |t|) = 0.0286; Ha: mean > 55 có Pr(T > t) = 0.9857). Kết luận nào sau đây ĐÚNG?",
      "options": [
        "A. Có sự khác biệt có ý nghĩa thống kê với độ tin cậy 95% (p=0.0286)",
        "B. Cân nặng thật sự nhỏ hơn 55 với độ tin cậy 95% (p=0.9857)",
        "C. Cân nặng thật sự không nhỏ hơn 55 với độ tin cậy 95% (p=0.0143)",
        "D. Cân nặng thật sự nhỏ hơn 55 với độ tin cậy 95% (p=0.0143)"
      ],
      "correct_idx": 3,
      "ans": "D. Cân nặng thật sự nhỏ hơn 55 với độ tin cậy 95% (p=0.0143)",
      "hint": "Gợi ý: Đề yêu cầu kiểm định 1 phía so sánh trung bình cân nặng với 55 kg.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐề yêu cầu kiểm định 1 phía so sánh trung bình cân nặng với 55 kg. Do trung bình mẫu Mean = 53.225 < 55 (t = -2.2087 < 0), ta đọc giả thuyết đối 1 phía bên trái Ha: mean < 55, cho p = Pr(T < t) = 0.0143 < 0.05. Với độ tin cậy 95% (α = 0.05), ta bác bỏ H₀ và kết luận cân nặng trung bình thật sự nhỏ hơn 55 kg (p = 0.0143).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (p=0.0286): Sai vì p = 0.0286 là giá trị của kiểm định 2 phía Ha: mean != 55 (Pr(|T| > |t|)); chỉ đúng khi đề yêu cầu kiểm định 2 phía.\nB (p=0.9857): Sai giá trị p vì 0.9857 là của giả thuyết đối bên phải Ha: mean > 55 (Pr(T > t)), không tương ứng với kết luận nhỏ hơn 55.\nC (không nhỏ hơn 55 với p=0.0143): Sai hướng kết luận vì p = 0.0143 < 0.05 nên phải bác bỏ H₀ (tức là thật sự nhỏ hơn 55); chỉ kết luận không nhỏ hơn khi p ≥ 0.05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; bảng One-sample t test đầy đủ dữ kiện và có duy nhất một đáp án đúng (D).",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_169",
      "num": 169,
      "part": "Phần VIII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 169 (ALC K120 • Câu 10). Lấy điểm cao nhất trong 3 lần thi (diemlan1, diemlan2, diemlan3) của từng sinh viên để tạo biến điểm cuối kì (diemcuoiki) thì dùng câu lệnh nào sau đây?",
      "options": [
        "A. gen diemcuoiki = rowmax (diemlan1 diemlan2 diemlan3)",
        "B. replace diemcuoiki = rowmax (diemlan1 diemlan2 diemlan3)",
        "C. egen diemcuoiki = rowmax (diemlan1 diemlan2 diemlan3)",
        "D. egen diemcuoiki = max (diemlan1 diemlan2 diemlan3)"
      ],
      "correct_idx": 2,
      "ans": "C. egen diemcuoiki = rowmax (diemlan1 diemlan2 diemlan3)",
      "hint": "Gợi ý: Để lấy giá trị lớn nhất theo từng hàng (từng bản ghi/sinh viên) trên nhiều biến, Stata sử dụng hàm mở rộng rowmax(varlist) đi kèm lệnh egen (extensions to generate): egen diemcuoiki = rowmax(diemlan1 diemlan2 diemlan3).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể lấy giá trị lớn nhất theo từng hàng (từng bản ghi/sinh viên) trên nhiều biến, Stata sử dụng hàm mở rộng rowmax(varlist) đi kèm lệnh egen (extensions to generate): egen diemcuoiki = rowmax(diemlan1 diemlan2 diemlan3).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (gen ... = rowmax(...)): Sai vì hàm rowmax() thuộc nhóm hàm egen, không dùng được với lệnh gen; nếu muốn dùng gen phải viết gen diemcuoiki = max(diemlan1, diemlan2, diemlan3) có dấu phẩy ngăn cách các biến.\nB (replace ... = rowmax(...)): Sai kép vì lệnh replace chỉ sửa biến đã tồn tại (không tạo biến mới) và cũng không hỗ trợ hàm rowmax() của egen.\nD (egen ... = max(...)): Sai vì hàm max(exp) trong egen dùng để tính giá trị lớn nhất theo cột (toàn bộ các quan sát của 1 biểu thức), không nhận danh sách nhiều biến cách nhau bằng dấu cách.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; đề gốc và 4 lựa chọn rõ ràng, chuẩn cú pháp Stata.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_170",
      "num": 170,
      "part": "Phần VIII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 170 (ALC K120 • Câu 11). Dựa vào kết quả mô tả biến tuổi (lệnh sum tuoi, d: Obs = 160, Mean = 67.7125, Std. Dev. = 12.54696, Variance = 157.4263, Skewness = -0.0899176, Kurtosis = 2.808985), độ cân (độ lệch) của đồ thị là:",
      "options": [
        "A. -0.0899176",
        "B. 157.4263",
        "C. 2.808985",
        "D. 12.54696"
      ],
      "correct_idx": 0,
      "ans": "A. -0.0899176",
      "hint": "Gợi ý: Trong kết quả lệnh summarize biến, detail (sum tuoi, d) của Stata: Skewness là hệ số bất đối xứng (độ cân/độ lệch của đồ thị phân bố), bằng -0.0899176 (gần 0, hơi lệch trái nhẹ).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong kết quả lệnh summarize biến, detail (sum tuoi, d) của Stata: Skewness là hệ số bất đối xứng (độ cân/độ lệch của đồ thị phân bố), bằng -0.0899176 (gần 0, hơi lệch trái nhẹ). Lưu ý thêm cho dạng đề hỏi cả hai chỉ số: độ cân là Skewness = -0.0899176 và độ nhọn là Kurtosis = 2.808985.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (157.4263): Sai vì đây là Variance (phương sai = SD²); đúng khi đề hỏi phương sai của biến tuổi.\nC (2.808985): Sai vì đây là Kurtosis (độ nhọn của đồ thị); đúng khi đề hỏi độ nhọn của đồ thị.\nD (12.54696): Sai vì đây là Std. Dev. (độ lệch chuẩn); đúng khi đề hỏi độ lệch chuẩn của biến tuổi.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nBỏ ghi chú ôn thi '(Bảng tương tự, hỏi độ cân, độ nhọn lần lượt là?)' khỏi thân câu hỏi chính thức để câu hỏi gọn rõ; vẫn giữ nguyên bảng số liệu và 4 phương án A, B, C, D.",
      "is_trap": true,
      "trap_note": "Bỏ ghi chú ôn thi '(Bảng tương tự, hỏi độ cân, độ nhọn lần lượt là?)' khỏi thân câu hỏi chính thức để câu hỏi gọn rõ; vẫn giữ nguyên bảng số liệu và 4 phương án A, B, C, D."
    },
    {
      "id": "q_171",
      "num": 171,
      "part": "Phần VIII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 171 (ALC K120 • Câu 12). Cho bảng tabstat của chỉ số creatinin tại các thời điểm ngày bắt đầu (cred0: skew = -0.679763, kurt = 7.747774), sau 30 ngày (cred30: skew = 1.2432, kurt = 4.820235), sau 40 ngày (cred40: skew = 1.395801, kurt = 4.484307) và sau 60 ngày điều trị (cred60: skew = 0.5832611, kurt = 2.667395). Nhận định nào sau đây ĐÚNG?",
      "options": [
        "A. Đồ thị ngày bắt đầu điều trị lệch phải và nhọn",
        "B. Đồ thị sau 40 ngày điều trị lệch phải và bẹt",
        "C. Đồ thị sau 60 ngày điều trị lệch phải và bẹt",
        "D. Đồ thị sau 30 ngày điều trị lệch trái và nhọn"
      ],
      "correct_idx": 2,
      "ans": "C. Đồ thị sau 60 ngày điều trị lệch phải và bẹt",
      "hint": "Gợi ý: Quy ước đọc hình dạng phân bố trong Stata (so với phân phối chuẩn có Skewness = 0, Kurtosis = 3): Skewness > 0 là lệch phải, Skewness < 0 là lệch trái; Kurtosis > 3 là nhọn, Kurtosis < 3 là bẹt.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuy ước đọc hình dạng phân bố trong Stata (so với phân phối chuẩn có Skewness = 0, Kurtosis = 3): Skewness > 0 là lệch phải, Skewness < 0 là lệch trái; Kurtosis > 3 là nhọn, Kurtosis < 3 là bẹt. Tại cột cred60 (sau 60 ngày điều trị): Skewness = 0.5832611 > 0 (lệch phải) và Kurtosis = 2.667395 < 3 (bẹt) → Đáp án C đúng hoàn toàn.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (cred0 lệch phải và nhọn): Sai phần độ lệch vì cred0 có Skewness = -0.679763 < 0 (lệch trái) và Kurtosis = 7.747774 > 3 (nhọn); đúng nếu sửa thành 'lệch trái và nhọn'.\nB (cred40 lệch phải và bẹt): Sai phần độ nhọn vì cred40 có Skewness = 1.395801 > 0 (lệch phải) nhưng Kurtosis = 4.484307 > 3 (nhọn); đúng nếu sửa thành 'lệch phải và nhọn'.\nD (cred30 lệch trái và nhọn): Sai phần độ lệch vì cred30 có Skewness = 1.2432 > 0 (lệch phải) và Kurtosis = 4.820235 > 3 (nhọn); đúng nếu sửa thành 'lệch phải và nhọn'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; bảng tabstat đầy đủ thông số skewness và kurtosis cho cả 4 thời điểm điều trị.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_172",
      "num": 172,
      "part": "Phần VIII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 172 (ALC K120 • Câu 13). Đếm số bệnh nhân dạng u sùi (biến dangu kiểu numeric, mã hóa 1: có u sùi, 2: không có u sùi) có vị trí ở đại tràng ngang hoặc đại tràng xuống (biến vitriu mã hóa 1: đại tràng lên; 2: đại tràng ngang; 3: đại tràng xuống; 4: đại tràng sigma; 5: trực tràng), câu lệnh Stata nào dưới đây ĐÚNG?",
      "options": [
        "A. count if dangu < 2 and vitriu == 2 | vitriu == 3",
        "B. count if dangu ~= 2 & (vitriu == 2 | vitriu == 3)",
        "C. count if dangu == 1 and vitriu <= 3",
        "D. count if dangu != 2 & vitriu == 2 & vitriu == 3"
      ],
      "correct_idx": 1,
      "ans": "B. count if dangu ~= 2 & (vitriu == 2 | vitriu == 3)",
      "hint": "Gợi ý: Vì biến dangu chỉ gồm 2 giá trị numeric (1: có u sùi, 2: không có u sùi, giả định không có giá trị khuyết), điều kiện dangu ~= 2 tương đương dangu == 1.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì biến dangu chỉ gồm 2 giá trị numeric (1: có u sùi, 2: không có u sùi, giả định không có giá trị khuyết), điều kiện dangu ~= 2 tương đương dangu == 1. Điều kiện bệnh nhân nằm ở đại tràng ngang (2) hoặc đại tràng xuống (3) phải viết là (vitriu == 2 | vitriu == 3) đặt trong ngoặc đơn để đảm bảo phép HOẶC (|) được thực hiện trước phép VÀ (&) — vì trong Stata toán tử & có độ ưu tiên cao hơn |. Lưu ý lỗi đề gốc: bản gốc ở B viết 'count if dangu ~=2 & vitriu==2 | vitru==3' vừa thiếu ngoặc đơn vừa gõ sai tên biến 'vitru'.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (count if dangu < 2 and vitriu == 2 | vitriu == 3): Sai cú pháp vì Stata không dùng từ khóa 'and' (phải dùng '&'), đồng thời thiếu ngoặc đơn quanh (vitriu == 2 | vitriu == 3).\nC (count if dangu == 1 and vitriu <= 3): Sai kép vì dùng từ khóa 'and' không hợp lệ trong Stata và điều kiện vitriu <= 3 sẽ đếm nhầm thêm cả nhóm 1 (đại tràng lên); chỉ đúng về mặt miền giá trị nếu đề hỏi cả đại tràng lên, ngang và xuống (và sửa 'and' thành '&').\nD (count if dangu != 2 & vitriu == 2 & vitriu == 3): Sai logic vì một bản ghi không thể đồng thời có vitriu vừa bằng 2 vừa bằng 3, nên lệnh luôn cho kết quả bằng 0; phải dùng toán tử | trong ngoặc đơn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nCả 4 phương án trong đề chép tay gốc đều sai cú pháp hoặc sai logic Stata: A và C dùng sai từ khóa 'and' (Stata dùng '&'); B thiếu cặp ngoặc đơn quanh '(vitriu == 2 | vitriu == 3)' (khiến Stata ưu tiên '&' trước '|' dẫn đến đếm sai cả các ca không u sùi ở đại tràng xuống) và gõ nhầm tên biến 'vitru' thay vì 'vitriu'; D dùng '&' giữa hai giá trị loại trừ nhau của cùng một biến (vitriu==2 & vitriu==3 luôn trả về 0). Đã sửa lỗi chính tả 'numberic' thành 'numeric' ở thân câu và hiệu đính B thành 'count if dangu ~= 2 & (vitriu == 2 | vitriu == 3)' để làm đáp án đúng duy nhất.",
      "is_trap": true,
      "trap_note": "Cả 4 phương án trong đề chép tay gốc đều sai cú pháp hoặc sai logic Stata: A và C dùng sai từ khóa 'and' (Stata dùng '&'); B thiếu cặp ngoặc đơn quanh '(vitriu == 2 | vitriu == 3)' (khiến Stata ưu tiên '&' trước '|' dẫn đến đếm sai cả các ca không u sùi ở đại…"
    },
    {
      "id": "q_173",
      "num": 173,
      "part": "Phần VIII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 173 (ALC K120 • Câu 14). So sánh giá trị trung bình CEA trước điều trị (ceatruoc) ở những bệnh nhân sử dụng loại thuốc A và C (loaithuoc mã hóa 1: thuốc A; 2: thuốc B; 3: thuốc C). Biết mỗi bệnh nhân chỉ sử dụng một loại thuốc và phương sai 2 nhóm không bằng nhau. Câu lệnh Stata nào dưới đây ĐÚNG, TRỪ:",
      "options": [
        "A. ttest ceatruoc if loaithuoc == 1 & loaithuoc == 3, by(loaithuoc) unequal",
        "B. ttest ceatruoc if loaithuoc == 1 | loaithuoc == 3, by(loaithuoc) unequal",
        "C. ttest ceatruoc if loaithuoc != 2, by(loaithuoc) unequal",
        "D. ttest ceatruoc if loaithuoc ~= 2, by(loaithuoc) unequal"
      ],
      "correct_idx": 0,
      "ans": "A. ttest ceatruoc if loaithuoc == 1 & loaithuoc == 3, by(loaithuoc) unequal",
      "hint": "Gợi ý: Câu hỏi yêu cầu chọn câu lệnh SAI ('đúng, trừ').",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCâu hỏi yêu cầu chọn câu lệnh SAI ('đúng, trừ'). Phương án A sai logic vì mỗi bệnh nhân chỉ dùng một loại thuốc nên không có bản ghi nào đồng thời thỏa mãn loaithuoc == 1 & loaithuoc == 3 (Stata sẽ báo lỗi không có quan sát). Để chọn bệnh nhân thuộc nhóm A hoặc nhóm C, phải dùng toán tử HOẶC (|) hoặc loại trừ nhóm B (!= 2 hay ~= 2).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (ttest ceatruoc if loaithuoc == 1 | loaithuoc == 3, by(loaithuoc) unequal): Là câu lệnh ĐÚNG, chọn chính xác bệnh nhân dùng thuốc A (1) hoặc thuốc C (3) và chạy t-test 2 mẫu độc lập với phương sai không bằng nhau (unequal).\nC (ttest ceatruoc if loaithuoc != 2, by(loaithuoc) unequal): Là câu lệnh ĐÚNG vì biến loaithuoc chỉ có 3 nhóm (1, 2, 3), loại bỏ nhóm 2 còn lại đúng 2 nhóm 1 và 3 (ngay cả khi có giá trị khuyết thì by(loaithuoc) cũng tự động bỏ qua bản ghi khuyết).\nD (ttest ceatruoc if loaithuoc ~= 2, by(loaithuoc) unequal): Là câu lệnh ĐÚNG, hoàn toàn tương đương C vì toán tử ~= và != đều có nghĩa là 'khác' trong Stata.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề chép tay gốc ghi nhầm tên chỉ số sinh học là 'creatinin trước (ceatruoc)' (thực chất ceatruoc là chỉ số CEA trước điều trị) và bị thiếu phương án D. Đã sửa 'creatinin' thành 'CEA' cho khớp biến ceatruoc và bổ sung phương án D chuẩn cú pháp Stata ('ttest ceatruoc if loaithuoc ~= 2, by(loaithuoc) unequal').",
      "is_trap": true,
      "trap_note": "Đề chép tay gốc ghi nhầm tên chỉ số sinh học là 'creatinin trước (ceatruoc)' (thực chất ceatruoc là chỉ số CEA trước điều trị) và bị thiếu phương án D. Đã sửa 'creatinin' thành 'CEA' cho khớp biến ceatruoc và bổ sung phương án D chuẩn cú pháp Stata ('ttest cea…"
    },
    {
      "id": "q_174",
      "num": 174,
      "part": "Phần VIII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 174 (ALC K120 • Câu 15). Cho bảng chéo giữa gioi tinh (hàng: nam = 34, nu = 126, Total = 160) và hut thuoc la (cột: co hut = 29, khong hut = 131, Total = 160). Tại ô (nam, co hut) có 5 giá trị theo thứ tự: 28; 6.2; 82.35; 96.55; 17.50. Tỷ lệ phần trăm 96.55% là tỷ lệ nào sau đây?",
      "options": [
        "A. Tỷ lệ nam có hút thuốc lá",
        "B. Tỷ lệ nam trong nhóm có hút thuốc lá",
        "C. Tỷ lệ hút thuốc lá ở giới nam",
        "D. Tỷ lệ hút thuốc lá"
      ],
      "correct_idx": 1,
      "ans": "B. Tỷ lệ nam trong nhóm có hút thuốc lá",
      "hint": "Gợi ý: Tại ô (nam, co hut), tần số quan sát là 28.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTại ô (nam, co hut), tần số quan sát là 28. Ta kiểm tra mẫu số của 96.55%: 28 / 29 × 100% = 96.55%, trong đó 29 là tổng của cột 'co hut' (và hàng Total của cột co hut dòng thứ 4 ghi 100.00). Đây là tỷ lệ theo cột (col%), mang ý nghĩa: tỷ lệ nam trong nhóm có hút thuốc lá.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (Tỷ lệ nam có hút thuốc lá): Sai vì đây là cách diễn đạt tỷ lệ trên toàn bộ mẫu (cell%), tương ứng 28/160 = 17.50% (dòng thứ 5 trong ô).\nC (Tỷ lệ hút thuốc lá ở giới nam): Sai vì đây là tỷ lệ theo hàng (row%), tương ứng 28/34 = 82.35% (dòng thứ 3 trong ô).\nD (Tỷ lệ hút thuốc lá): Sai vì đây là tỷ lệ biên của toàn bộ nhóm có hút thuốc lá trong nghiên cứu, tương ứng 29/160 = 18.13% (ở hàng Total, cột co hut).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; bảng chéo Stata đầy đủ 5 dòng chỉ số ở mỗi ô và xác định duy nhất đáp án B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_175",
      "num": 175,
      "part": "Phần VIII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 175 (ALC K120 • Câu 16). Để biết giá trị trung bình của chld0 và tuổi (tuoi), dùng câu lệnh Stata nào dưới đây?",
      "options": [
        "A. tabstat chld0 tuoi, stats(sd)",
        "B. tabstat chld0 tuoi, stats(mean)",
        "C. tab chld0 tuoi, stats(mean)",
        "D. tabstat chld0, tuoi, stats(mean)"
      ],
      "correct_idx": 1,
      "ans": "B. tabstat chld0 tuoi, stats(mean)",
      "hint": "Gợi ý: Cú pháp chuẩn tường minh của lệnh tabstat để tính giá trị trung bình cho nhiều biến định lượng là: tabstat varlist, stats(mean), trong đó các tên biến cách nhau bằng dấu cách và chỉ dùng một dấu phẩy trước phần tùy…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn tường minh của lệnh tabstat để tính giá trị trung bình cho nhiều biến định lượng là: tabstat varlist, stats(mean), trong đó các tên biến cách nhau bằng dấu cách và chỉ dùng một dấu phẩy trước phần tùy chọn stats(mean). Lưu ý quan trọng đối với bản gốc: trong Stata, lệnh gốc ở phương án A (tabstat chld0 tuoi) thực tế cũng tự động trả về mean theo mặc định nếu không khai báo stats(); tuy nhiên bài giảng ĐHYHN ưu tiên cú pháp tường minh ở B nên đã hiệu đính A thành stats(sd) để tránh có 2 đáp án đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (tabstat chld0 tuoi, stats(sd)): Sai vì tùy chọn stats(sd) tính độ lệch chuẩn (standard deviation) chứ không tính giá trị trung bình; đúng khi đề hỏi độ lệch chuẩn (lưu ý ở đề gốc A là 'tabstat chld0 tuoi' vốn cũng ra mean mặc định).\nC (tab chld0 tuoi, stats(mean)): Sai cú pháp vì lệnh tab (tabulate) không hỗ trợ tùy chọn stats(mean); muốn mô tả biến định lượng theo biến định tính với tab phải dùng cú pháp tab biendinhtinh, sum(biendinhluong).\nD (tabstat chld0, tuoi, stats(mean)): Sai cú pháp vì đặt dấu phẩy ngăn cách giữa hai tên biến chld0 và tuoi (Stata chỉ dùng dấu cách giữa các tên biến, dấu phẩy chỉ đứng trước tùy chọn).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nTrong bản gốc, cả A ('tabstat chld0 tuoi' — vì mặc định của lệnh tabstat trong Stata tự động tính mean) và B ('tabstat chld0 tuoi, stats(mean)') đều chạy ra giá trị trung bình của chld0 và tuoi! Để đảm bảo câu trắc nghiệm chỉ có 1 đáp án đúng duy nhất theo cú pháp tường minh chuẩn bài giảng ĐHYHN (B), đã hiệu đính A thành 'tabstat chld0 tuoi, stats(sd)' (tính độ lệch chuẩn) và ghi rõ đặc điểm mặc định của tabstat trong phần giải thích.",
      "is_trap": true,
      "trap_note": "Trong bản gốc, cả A ('tabstat chld0 tuoi' — vì mặc định của lệnh tabstat trong Stata tự động tính mean) và B ('tabstat chld0 tuoi, stats(mean)') đều chạy ra giá trị trung bình của chld0 và tuoi! Để đảm bảo câu trắc nghiệm chỉ có 1 đáp án đúng duy nhất theo cú…"
    },
    {
      "id": "q_176",
      "num": 176,
      "part": "Phần VIII",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 176 (ALC K120 • Minh họa C4 (Tr.11)). Cho bảng chéo giữa gioi tinh (nam, nu) và rllipid (0, 1) với Total = 160: ô (nam, 0) có Freq = 3, Expected = 1.9; ô (nam, 1) có Freq = 31, Expected = 32.1; ô (nu, 0) có Freq = 6, Expected = 7.1; ô (nu, 1) có Freq = 120, Expected = 118.9. Kết quả kiểm định: Pearson chi2(1) = 0.8321, Pr = 0.362; Fisher's exact = 0.402; 1-sided Fisher's exact = 0.293. Cho biết giá trị p khi so sánh tỷ lệ rối loạn lipid của nhóm nam và nữ?",
      "options": [
        "A. 0.832",
        "B. 0.362",
        "C. 0.402",
        "D. 0.293"
      ],
      "correct_idx": 2,
      "ans": "C. 0.402",
      "hint": "Gợi ý: Kiểm tra điều kiện áp dụng kiểm định Khi bình phương cho bảng 2×2: ô (nam, 0) có tần số lý thuyết Expected = 1.9 < 5 (tương ứng 1/4 = 25% số ô > 20%).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nKiểm tra điều kiện áp dụng kiểm định Khi bình phương cho bảng 2×2: ô (nam, 0) có tần số lý thuyết Expected = 1.9 < 5 (tương ứng 1/4 = 25% số ô > 20%). Vì vi phạm điều kiện tần số lý thuyết, không được đọc Pearson chi2 mà bắt buộc phải đọc kiểm định chính xác Fisher 2 phía (Fisher's exact) = 0.402.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (0.832): Sai vì 0.8321 là giá trị thống kê kiểm định χ² (Pearson chi2), không phải giá trị p-value.\nB (0.362): Sai vì đây là p-value của Pearson chi2 (Pr = 0.362), không được dùng do có 1/4 ô (25% > 20%) có tần số lý thuyết < 5; chỉ đúng nếu tất cả 4 ô đều có Expected ≥ 5.\nD (0.293): Sai vì đây là p-value của kiểm định Fisher 1 phía (1-sided Fisher's exact); chỉ đúng nếu đề bài yêu cầu rõ kiểm định 1 phía.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; ảnh slide ĐHYHN rõ ràng đầy đủ tần số lý thuyết và các giá trị p.",
      "is_trap": true,
      "trap_note": "Bẫy bảng 2×2 có ô tần số lý thuyết Expected = 1.9 < 5 (1/4 ô = 25% > 20%): bắt buộc đọc Fisher's exact 2 phía (p = 0.402), KHÔNG đọc Pearson chi2 (p = 0.362).",
      "stem_id": "case_thud_alc_rllipid"
    },
    {
      "id": "q_177",
      "num": 177,
      "part": "Phần VIII",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 177 (ALC K120 • Minh họa C5 (Tr.12)). Dựa vào cùng bảng chéo giữa gioi tinh và rllipid ở câu C4 (ô (nam, 0) có Expected = 1.9 < 5; Pearson chi2 Pr = 0.362; Fisher's exact = 0.402), cho biết kết luận ĐÚNG?",
      "options": [
        "A. Có sự khác biệt về tỷ lệ RLLipid giữa hai nhóm nam và nữ với p = 0.362.",
        "B. Không có sự khác biệt về tỷ lệ RLLipid giữa hai nhóm nam và nữ với p = 0.362.",
        "C. Có sự khác biệt về tỷ lệ RLLipid giữa hai nhóm nam và nữ với p = 0.402.",
        "D. Không có sự khác biệt về tỷ lệ RLLipid giữa hai nhóm nam và nữ với p = 0.402."
      ],
      "correct_idx": 3,
      "ans": "D. Không có sự khác biệt về tỷ lệ RLLipid giữa hai nhóm nam và nữ với p = 0.402.",
      "hint": "Gợi ý: Do ô (nam, 0) có tần số lý thuyết Expected = 1.9 < 5 (1/4 ô = 25% > 20%), ta bắt buộc dùng p-value của kiểm định chính xác Fisher 2 phía là p = 0.402.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nDo ô (nam, 0) có tần số lý thuyết Expected = 1.9 < 5 (1/4 ô = 25% > 20%), ta bắt buộc dùng p-value của kiểm định chính xác Fisher 2 phía là p = 0.402. Vì p = 0.402 > 0.05 (mức ý nghĩa α = 0.05), chưa đủ cơ sở bác bỏ H₀, kết luận không có sự khác biệt có ý nghĩa thống kê về tỷ lệ rối loạn lipid giữa hai nhóm nam và nữ với p = 0.402.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (Có sự khác biệt với p = 0.362): Sai cả hai vế: vừa chọn nhầm p của Pearson chi2 (0.362), vừa kết luận sai chiều vì 0.362 > 0.05.\nB (Không có sự khác biệt với p = 0.362): Sai giá trị p vì đọc nhầm Pearson chi2 khi điều kiện tần số lý thuyết bị vi phạm (Expected = 1.9 < 5); chỉ đúng nếu mọi ô đều có Expected ≥ 5.\nC (Có sự khác biệt với p = 0.402): Sai hướng kết luận vì p = 0.402 > 0.05 là không có sự khác biệt có ý nghĩa thống kê; chỉ kết luận có sự khác biệt khi p < 0.05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; ảnh slide ĐHYHN đầy đủ dữ kiện và khớp hoàn toàn với câu C4 liền trước.",
      "is_trap": true,
      "trap_note": "Bẫy bảng 2×2 có ô tần số lý thuyết Expected = 1.9 < 5 (1/4 ô = 25% > 20%): bắt buộc đọc Fisher's exact 2 phía (p = 0.402), KHÔNG đọc Pearson chi2 (p = 0.362).",
      "stem_id": "case_thud_alc_rllipid"
    },
    {
      "id": "q_178",
      "num": 178,
      "part": "Phần VIII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 178 (ALC K120 • Minh họa Câu 8 (Tr.12)). Thực hành với file ungthu.dta: Nghiên cứu trên những bệnh nhân có u dạng sùi (dangu == 1), so sánh tình trạng còn sống (ttsong) và di căn (dican) để tìm: (1) Tỷ lệ bệnh nhân đã chết của nhóm di căn; (2) Tỷ lệ bệnh nhân di căn đã chết; (3) Tỷ lệ bệnh nhân đã chết trong nghiên cứu. Câu lệnh Stata nào sau đây đầy đủ và chuẩn xác nhất để lấy được cả 3 tỷ lệ trên và kiểm định so sánh?",
      "options": [
        "A. tab ttsong dican, col cell expect chi2 exact",
        "B. tab ttsong dican if dangu == 1, col cell expect chi2 exact",
        "C. tab ttsong dican if dangu == 1, row expect chi2",
        "D. ttest ttsong if dangu == 1, by(dican)"
      ],
      "correct_idx": 1,
      "ans": "B. tab ttsong dican if dangu == 1, col cell expect chi2 exact",
      "hint": "Gợi ý: Để giải quyết đủ 3 ý trên nhóm bệnh nhân u dạng sùi (dangu == 1) và thực hiện so sánh 2 biến định tính ttsong (hàng) và dican (cột), câu lệnh chuẩn nhất là: tab ttsong dican if dangu == 1, col cell expect chi2 exact…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể giải quyết đủ 3 ý trên nhóm bệnh nhân u dạng sùi (dangu == 1) và thực hiện so sánh 2 biến định tính ttsong (hàng) và dican (cột), câu lệnh chuẩn nhất là: tab ttsong dican if dangu == 1, col cell expect chi2 exact (lưu ý kiểm tra mã hóa chính xác của dangu, ttsong, dican bằng lệnh codebook hoặc tab ..., nolabel trong file ungthu.dta gốc). Cách đọc 3 kết quả từ bảng output khi có file ungthu.dta: (1) 'Tỷ lệ bệnh nhân đã chết của nhóm di căn': đọc tỷ lệ cột (col%) tại ô (đã chết, có di căn); (2) 'Tỷ lệ bệnh nhân di căn đã chết' (tỷ lệ đồng thời trong nhóm u sùi): đọc tỷ lệ ô (cell%) tại ô (đã chết, có di căn); (3) 'Tỷ lệ bệnh nhân đã chết trong nghiên cứu' (nhóm u sùi): đọc cột Total của hàng đã chết (dòng col% hoặc cell%). Nếu bảng có ô tần số lý thuyết < 5 thì đọc p ở Fisher's exact, ngược lại đọc Pearson chi2. Cần mở file ungthu.dta gốc trên Stata để thu được các con số cụ thể.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (tab ttsong dican, col cell expect chi2 exact): Sai vì thiếu điều kiện lọc if dangu == 1, sẽ tính trên toàn bộ bệnh nhân ung thư thay vì chỉ nhóm u dạng sùi.\nC (tab ttsong dican if dangu == 1, row expect chi2): Sai vì chỉ xuất tỷ lệ hàng (row%), thiếu tỷ lệ cột (col%) cho ý 1 và tỷ lệ ô (cell%) cho ý 2, đồng thời thiếu exact dự phòng trường hợp Expected < 5.\nD (ttest ttsong if dangu == 1, by(dican)): Sai loại kiểm định vì ttsong là biến định tính (sống/chết), không dùng kiểm định t so sánh trung bình; ttest chỉ dùng cho biến định lượng.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề gốc là câu thực hành điền kết quả sử dụng file ungthu.dta nhưng không có file .dta đính kèm nên tuyệt đối không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh Stata chuẩn nhất để giải quyết trọn vẹn 3 ý của đề, kèm hướng dẫn chi tiết cách đọc từng kết quả từ output Stata.",
      "is_trap": true,
      "trap_note": "Đề gốc là câu thực hành điền kết quả sử dụng file ungthu.dta nhưng không có file .dta đính kèm nên tuyệt đối không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh Stata chuẩn nhất để giải quyết trọn vẹn 3 ý của đề, kèm hướng dẫn chi t…"
    },
    {
      "id": "q_179",
      "num": 179,
      "part": "Phần VIII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 179 (ALC K120 • Minh họa Câu 9 (Tr.12)). Thực hành với file daithaoduong.dta: Nghiên cứu trên những bệnh nhân nữ (giả sử biến giới mã hóa gioi == 0 là nữ). Thực hiện so sánh nồng độ CEA trước điều trị (ceatruoc) và sau điều trị (ceasau) để tìm: (1) CEA trung bình trước điều trị; (2) Giá trị trung bình CEA chênh lệch trước và sau điều trị; (3) Giá trị p-value của so sánh trung bình. Câu lệnh Stata nào sau đây ĐÚNG?",
      "options": [
        "A. ttest ceatruoc == ceasau if gioi == 0",
        "B. ttest ceatruoc = ceasau if gioi == 0",
        "C. ttest ceatruoc if gioi == 0, by(ceasau)",
        "D. ttest ceatruoc == ceasau"
      ],
      "correct_idx": 0,
      "ans": "A. ttest ceatruoc == ceasau if gioi == 0",
      "hint": "Gợi ý: Vì nồng độ CEA trước và sau điều trị được đo lặp lại trên cùng một đối tượng bệnh nhân, đây là bài toán so sánh trung bình 2 mẫu ghép cặp (paired t-test).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì nồng độ CEA trước và sau điều trị được đo lặp lại trên cùng một đối tượng bệnh nhân, đây là bài toán so sánh trung bình 2 mẫu ghép cặp (paired t-test). Cú pháp chuẩn trong Stata là: ttest ceatruoc == ceasau if gioi == 0 (lưu ý dùng lệnh tab gioi, nolabel để xác minh mã hóa nữ và describe để kiểm tra tên biến chính xác trong file daithaoduong.dta gốc). Cách đọc 3 kết quả từ bảng Paired t test khi có file .dta: (1) CEA trung bình trước điều trị: đọc cột Mean tại dòng ceatruoc; (2) Trung bình chênh lệch trước và sau điều trị: đọc cột Mean tại dòng diff (= mean(ceatruoc - ceasau)); (3) Giá trị p-value: đọc Pr(|T| > |t|) dưới giả thuyết đối 2 phía Ha: mean(diff) != 0. Cần chạy trực tiếp trên file daithaoduong.dta gốc để có số liệu cụ thể.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (ttest ceatruoc = ceasau if gioi == 0): Sai cú pháp vì dùng dấu gán đơn '=' thay vì dấu so sánh kép '==' bắt buộc trong lệnh ttest ghép cặp.\nC (ttest ceatruoc if gioi == 0, by(ceasau)): Sai phương pháp vì tùy chọn by() chỉ dùng cho kiểm định t 2 mẫu độc lập theo một biến định tính nhị phân, không dùng cho 2 biến định lượng đo lặp lại.\nD (ttest ceatruoc == ceasau): Sai vì thiếu điều kiện lọc if gioi == 0, sẽ tính chung cho cả bệnh nhân nam và nữ.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề gốc là câu thực hành sử dụng file daithaoduong.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh Stata chuẩn nhất (paired t-test) và hướng dẫn chi tiết cách đọc đủ 3 ý từ output Stata.",
      "is_trap": true,
      "trap_note": "Đề gốc là câu thực hành sử dụng file daithaoduong.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh Stata chuẩn nhất (paired t-test) và hướng dẫn chi tiết cách đọc đủ 3 ý từ output Stata."
    },
    {
      "id": "q_180",
      "num": 180,
      "part": "Phần VIII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 180 (ALC K120 • Minh họa Câu 7 (Tr.13)). Thực hành với file Hosobenhan.dta (giả sử các biến định lượng có phân phối chuẩn): Nghiên cứu lượng ALT (alt) và tiền sử nghiện rượu (tsnruou) của các bệnh nhân nam giới (giả sử gioi == 1) để tìm: (1) ALT trung bình của các bệnh nhân nam; (2) ALT trung bình của các bệnh nhân nam có nghiện rượu; (3) Giá trị p-value khi so sánh ALT trung bình giữa nhóm có và không nghiện rượu. Quy trình câu lệnh Stata nào sau đây chuẩn xác nhất?",
      "options": [
        "A. ttest alt == tsnruou if gioi == 1",
        "B. sdtest alt, by(tsnruou) rồi ttest alt, by(tsnruou)",
        "C. sdtest alt if gioi == 1, by(tsnruou) sau đó chạy ttest alt if gioi == 1, by(tsnruou) (thêm unequal nếu sdtest có p < 0.05)",
        "D. tab alt tsnruou if gioi == 1, expect chi2"
      ],
      "correct_idx": 2,
      "ans": "C. sdtest alt if gioi == 1, by(tsnruou) sau đó chạy ttest alt if gioi == 1, by(tsnruou) (thêm unequal nếu sdtest có p < 0.05)",
      "hint": "Gợi ý: So sánh trung bình biến định lượng phân phối chuẩn (alt) giữa 2 nhóm độc lập (có và không nghiện rượu — tsnruou) trên nam giới (gioi == 1) theo chuẩn ĐHYHN gồm 2 bước: Bước 1 chạy sdtest alt if gioi == 1, by(tsnruou…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nSo sánh trung bình biến định lượng phân phối chuẩn (alt) giữa 2 nhóm độc lập (có và không nghiện rượu — tsnruou) trên nam giới (gioi == 1) theo chuẩn ĐHYHN gồm 2 bước: Bước 1 chạy sdtest alt if gioi == 1, by(tsnruou) để kiểm định sự bằng nhau của hai phương sai (đọc p 2 phía tại Ha: ratio != 1). Bước 2 chạy ttest alt if gioi == 1, by(tsnruou) nếu p của sdtest ≥ 0.05 (phương sai bằng nhau), hoặc thêm tùy chọn unequal nếu p của sdtest < 0.05 (phương sai khác nhau). Lưu ý kiểm tra mã hóa nam bằng tab gioi, nolabel trong file Hosobenhan.dta gốc. Cách đọc 3 kết quả từ output ttest: (1) ALT trung bình chung của nam: dòng combined, cột Mean; (2) ALT trung bình nhóm nam có nghiện rượu: dòng tương ứng nhóm có nghiện rượu, cột Mean; (3) p-value: đọc Pr(|T| > |t|) dưới Ha: diff != 0. Cần file Hosobenhan.dta gốc để ra số liệu cụ thể.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (ttest alt == tsnruou if gioi == 1): Sai hoàn toàn về loại kiểm định vì dùng cú pháp ghép cặp cho một biến định lượng (alt) và một biến phân nhóm định tính (tsnruou).\nB (sdtest alt, by(tsnruou) rồi ttest alt, by(tsnruou)): Sai vì thiếu điều kiện lọc bệnh nhân nam giới (if gioi == 1) và không xét tùy chọn unequal khi phương sai khác nhau.\nD (tab alt tsnruou if gioi == 1, expect chi2): Sai phương pháp vì tab/chi2 dùng so sánh tỷ lệ hai biến định tính, không dùng so sánh trung bình biến định lượng alt.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề gốc là câu thực hành sử dụng file Hosobenhan.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra quy trình câu lệnh Stata chuẩn (sdtest kiểm tra phương sai → ttest 2 mẫu độc lập) và hướng dẫn chi tiết cách đọc 3 ý từ output.",
      "is_trap": true,
      "trap_note": "Đề gốc là câu thực hành sử dụng file Hosobenhan.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra quy trình câu lệnh Stata chuẩn (sdtest kiểm tra phương sai → ttest 2 mẫu độc lập) và hướng dẫn chi…"
    },
    {
      "id": "q_181",
      "num": 181,
      "part": "Phần VIII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 181 (ALC K120 • Minh họa Câu 5 (Tr.13)). Thực hành với file Dieu_tri_YHCT.dta (giả sử các biến định lượng có phân phối chuẩn): Nghiên cứu lượng triglycerid trước điều trị (tgd0) và sau điều trị 1 tháng (tgd30) của các bệnh nhân trên 40 tuổi để tìm: (1) Trung bình tg trước điều trị; (2) Trung bình tg sau 1 tháng điều trị; (3) Giá trị p-value khi so sánh lượng tg trung bình trước và sau điều trị 1 tháng. Câu lệnh Stata nào sau đây ĐÚNG?",
      "options": [
        "A. ttest tgd0 == tgd30 if tuoi >= 40",
        "B. ttest tgd0 = tgd30 if tuoi > 40",
        "C. ttest tgd0 if tuoi > 40, by(tgd30)",
        "D. ttest tgd0 == tgd30 if tuoi > 40"
      ],
      "correct_idx": 3,
      "ans": "D. ttest tgd0 == tgd30 if tuoi > 40",
      "hint": "Gợi ý: So sánh chỉ số triglycerid trước (tgd0) và sau 1 tháng điều trị (tgd30) trên cùng nhóm bệnh nhân có phân phối chuẩn là kiểm định t ghép cặp (paired t-test).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nSo sánh chỉ số triglycerid trước (tgd0) và sau 1 tháng điều trị (tgd30) trên cùng nhóm bệnh nhân có phân phối chuẩn là kiểm định t ghép cặp (paired t-test). Điều kiện 'trên 40 tuổi' được viết chính xác là if tuoi > 40 (không bao gồm 40 tuổi). Câu lệnh chuẩn là: ttest tgd0 == tgd30 if tuoi > 40 (kiểm tra tên biến chính xác như tgd0/tg0 và tgd30/tg30 bằng lệnh describe khi mở file Dieu_tri_YHCT.dta gốc). Cách đọc 3 kết quả từ bảng output: (1) Trung bình trước điều trị: dòng tgd0, cột Mean; (2) Trung bình sau 1 tháng: dòng tgd30, cột Mean; (3) Giá trị p-value: đọc Pr(|T| > |t|) dưới Ha: mean(diff) != 0. Cần file Dieu_tri_YHCT.dta gốc để có con số cụ thể.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (ttest tgd0 == tgd30 if tuoi >= 40): Sai điều kiện lọc tuổi vì '>=' là từ 40 tuổi trở lên (bao gồm cả bệnh nhân đúng 40 tuổi), trong khi đề yêu cầu 'trên 40 tuổi' (> 40).\nB (ttest tgd0 = tgd30 if tuoi > 40): Sai cú pháp vì dùng dấu '=' thay vì toán tử '==' trong lệnh ttest ghép cặp.\nC (ttest tgd0 if tuoi > 40, by(tgd30)): Sai loại kiểm định vì dùng tùy chọn by() của t-test 2 mẫu độc lập cho bài toán ghép cặp.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề gốc là câu thực hành sử dụng file Dieu_tri_YHCT.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh Stata chuẩn nhất (paired t-test với điều kiện tuổi > 40) và hướng dẫn chi tiết cách đọc 3 ý từ output.",
      "is_trap": true,
      "trap_note": "Đề gốc là câu thực hành sử dụng file Dieu_tri_YHCT.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh Stata chuẩn nhất (paired t-test với điều kiện tuổi > 40) và hướng dẫn chi tiết cách đọc…"
    },
    {
      "id": "q_182",
      "num": 182,
      "part": "Phần VIII",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 182 (ALC K120 • Minh họa Câu 6 (Tr.13)). Thực hành với file Dieu_tri_YHCT.dta (giả sử các biến định lượng có phân phối chuẩn): Xét mối liên quan giữa chỉ số cholesterol vào viện (chld0) và sau 1 tháng điều trị (chld30) của những bệnh nhân điều trị loại thuốc A (loaithuoc == 1), biết chld30 phụ thuộc vào chld0, để tìm: (1) Hệ số tương quan r; (2) Giá trị p trong bài toán kiểm định; (3) Hệ số a của phương trình y = ax + b. Bộ câu lệnh Stata nào sau đây chuẩn xác nhất?",
      "options": [
        "A. pwcorr chld30 chld0 if loaithuoc == 1 và regress chld0 chld30 if loaithuoc == 1",
        "B. pwcorr chld30 chld0 if loaithuoc == 1, sig và regress chld30 chld0 if loaithuoc == 1",
        "C. correlate chld30 chld0 if loaithuoc == 1 và regress chld0 chld30 if loaithuoc == 1",
        "D. pwcorr chld30 chld0, sig và regress chld30 chld0"
      ],
      "correct_idx": 1,
      "ans": "B. pwcorr chld30 chld0 if loaithuoc == 1, sig và regress chld30 chld0 if loaithuoc == 1",
      "hint": "Gợi ý: Vì chld30 phụ thuộc vào chld0 nên y = chld30 (biến phụ thuộc, đặt trước trong regress) và x = chld0 (biến độc lập, đặt sau).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì chld30 phụ thuộc vào chld0 nên y = chld30 (biến phụ thuộc, đặt trước trong regress) và x = chld0 (biến độc lập, đặt sau). Lệnh pwcorr chld30 chld0 if loaithuoc == 1, sig xuất trực tiếp hệ số tương quan Pearson r kèm giá trị p kiểm định (tùy chọn sig); lệnh regress chld30 chld0 if loaithuoc == 1 xây dựng phương trình hồi quy tuyến tính y = ax + b (kiểm tra tên biến và mã hóa thuốc A bằng describe và tab loaithuoc, nolabel trong file Dieu_tri_YHCT.dta gốc). Cách đọc 3 kết quả từ output: (1) Hệ số tương quan r: giá trị tại ô giao (chld30, chld0) trong bảng pwcorr; (2) Giá trị p kiểm định: dòng số ngay dưới r trong bảng pwcorr, sig (trùng khớp với Prob > F và P>|t| của chld0 trong bảng regress); (3) Hệ số a (hệ số góc β₁): cột Coef. tại dòng chld0 trong bảng regress (còn b là cột Coef. dòng _cons). Cần mở file Dieu_tri_YHCT.dta gốc để có giá trị số cụ thể.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA: Sai hai điểm: pwcorr thiếu tùy chọn sig nên không hiện p-value, và regress chld0 chld30 bị đảo ngược biến phụ thuộc và biến độc lập.\nC: Sai hai điểm: lệnh correlate không hiển thị p-value kiểm định r, và regress chld0 chld30 bị đảo ngược biến phụ thuộc/độc lập.\nD: Sai vì thiếu điều kiện lọc if loaithuoc == 1 nên tính chung cho tất cả các loại thuốc thay vì chỉ thuốc A.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề gốc là câu thực hành sử dụng file Dieu_tri_YHCT.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra bộ câu lệnh tương quan và hồi quy tuyến tính chuẩn nhất và hướng dẫn chi tiết cách đọc đủ 3 ý từ output Stata.",
      "is_trap": true,
      "trap_note": "Đề gốc là câu thực hành sử dụng file Dieu_tri_YHCT.dta nhưng không có file .dta đính kèm nên không bịa số liệu. Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra bộ câu lệnh tương quan và hồi quy tuyến tính chuẩn nhất và hướng dẫn chi tiết cách đọc đủ 3 ý từ…"
    },
    {
      "id": "q_183",
      "num": 183,
      "part": "Phần VIII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 183 (ALC K120 • Minh họa Câu 3 (Tr.14-15)). Thực hành với file Daithaoduong.dta: Nghiên cứu trên những bệnh nhân nữ giới (giả sử gioi == 0) có chỉ số HbA1c ≥ 7% (hba1c >= 7). Thực hiện so sánh trung bình Glucose (glucose) với giá trị 6.4 mmol/l để tìm: (1) Số bệnh nhân; (2) Trung bình glucose; (3) Giá trị p-value của so sánh trung bình glucose với 6.4. Câu lệnh Stata nào sau đây ĐÚNG?",
      "options": [
        "A. ttest glucose == 6.4 if gioi == 0 & hba1c >= 7",
        "B. ttest glucose = 6.4 if gioi == 0 & hba1c >= 7",
        "C. ttest glucose == 6.4 if gioi == 0 | hba1c >= 7",
        "D. ttest glucose == 6.4 if gioi == 0 & hba1c > 7"
      ],
      "correct_idx": 0,
      "ans": "A. ttest glucose == 6.4 if gioi == 0 & hba1c >= 7",
      "hint": "Gợi ý: So sánh trung bình một biến định lượng (glucose) với một hằng số cho trước (6.4) là kiểm định t một mẫu (One-sample t-test), cú pháp chuẩn là ttest glucose == 6.4 kèm điều kiện lọc đồng thời bệnh nhân nữ VÀ có HbA1c…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nSo sánh trung bình một biến định lượng (glucose) với một hằng số cho trước (6.4) là kiểm định t một mẫu (One-sample t-test), cú pháp chuẩn là ttest glucose == 6.4 kèm điều kiện lọc đồng thời bệnh nhân nữ VÀ có HbA1c ≥ 7%: if gioi == 0 & hba1c >= 7 (lưu ý kiểm tra mã hóa nữ trong file Daithaoduong.dta gốc bằng tab gioi, nolabel; lưu ý thêm Trang 15 của PDF gốc chụp trùng lặp ảnh Trang 14). Cách đọc 3 kết quả từ bảng One-sample t test: (1) Số bệnh nhân: cột Obs; (2) Trung bình glucose: cột Mean; (3) Giá trị p-value: đọc Pr(|T| > |t|) dưới giả thuyết đối 2 phía Ha: mean != 6.4. Cần chạy trên file Daithaoduong.dta gốc để có số liệu cụ thể.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (ttest glucose = 6.4 ...): Sai cú pháp vì dùng dấu gán đơn '=' thay vì dấu so sánh kép '==' bắt buộc trong lệnh ttest 1 mẫu.\nC (... if gioi == 0 | hba1c >= 7): Sai toán tử logic vì dùng HOẶC (|) sẽ lấy cả bệnh nhân nam có HbA1c ≥ 7% và bệnh nhân nữ có HbA1c < 7%.\nD (... if gioi == 0 & hba1c > 7): Sai điều kiện ngưỡng vì '>' bỏ sót các bệnh nhân nữ có HbA1c đúng bằng 7%, trong khi đề ghi rõ '≥ 7(%)'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề gốc là câu thực hành sử dụng file Daithaoduong.dta nhưng không có file .dta đính kèm nên không bịa số liệu (lưu ý: ảnh Trang 15 của file PDF gốc bị chụp trùng lặp hoàn toàn với Trang 14). Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh One-sample t-test chuẩn nhất và hướng dẫn chi tiết cách đọc đủ 3 ý.",
      "is_trap": true,
      "trap_note": "Đề gốc là câu thực hành sử dụng file Daithaoduong.dta nhưng không có file .dta đính kèm nên không bịa số liệu (lưu ý: ảnh Trang 15 của file PDF gốc bị chụp trùng lặp hoàn toàn với Trang 14). Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra câu lệnh One-samp…"
    },
    {
      "id": "q_184",
      "num": 184,
      "part": "Phần VIII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 184 (ALC K120 • Minh họa Câu 4 (Tr.14-15)). Thực hành với file Daithaoduong.dta (giả sử các biến định lượng có phân phối chuẩn): Nghiên cứu lượng HbA1c (hba1c) của 2 nhóm tuổi (≥ 60 tuổi và < 60 tuổi) để tìm: (1) Trung bình HbA1c nhóm < 60 tuổi; (2) Trung bình HbA1c nhóm ≥ 60 tuổi; (3) Giá trị p-value khi so sánh trung bình HbA1c giữa 2 nhóm tuổi trên. Quy trình câu lệnh Stata nào sau đây chuẩn xác nhất?",
      "options": [
        "A. ttest hba1c, by(tuoi)",
        "B. recode tuoi (min/60 = 0) (60/max = 1), gen(nhomtuoi) rồi ttest hba1c, by(nhomtuoi)",
        "C. recode tuoi (min/59 = 0) (60/max = 1), gen(nhomtuoi) rồi chạy sdtest hba1c, by(nhomtuoi) và ttest hba1c, by(nhomtuoi) (thêm unequal nếu sdtest có p < 0.05)",
        "D. ttest hba1c == tuoi"
      ],
      "correct_idx": 2,
      "ans": "C. recode tuoi (min/59 = 0) (60/max = 1), gen(nhomtuoi) rồi chạy sdtest hba1c, by(nhomtuoi) và ttest hba1c, by(nhomtuoi) (thêm unequal nếu sdtest có p < 0.05)",
      "hint": "Gợi ý: Vì tuoi là biến định lượng liên tục, để so sánh HbA1c giữa 2 nhóm tuổi (< 60 và ≥ 60) cần thực hiện 3 bước: Bước 1 tạo biến phân nhóm nhị phân nhomtuoi (với tuổi nguyên có thể dùng recode tuoi (min/59 = 0) (60/max =…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì tuoi là biến định lượng liên tục, để so sánh HbA1c giữa 2 nhóm tuổi (< 60 và ≥ 60) cần thực hiện 3 bước: Bước 1 tạo biến phân nhóm nhị phân nhomtuoi (với tuổi nguyên có thể dùng recode tuoi (min/59 = 0) (60/max = 1), gen(nhomtuoi) hoặc tổng quát hơn cho cả số thập phân là gen nhomtuoi = (tuoi >= 60) if tuoi < .). Bước 2 chạy sdtest hba1c, by(nhomtuoi) để kiểm định phương sai. Bước 3 chạy ttest hba1c, by(nhomtuoi) (thêm tùy chọn unequal nếu p 2 phía của sdtest < 0.05). Lưu ý Trang 15 của PDF gốc chụp trùng lặp ảnh Trang 14. Cách đọc 3 kết quả từ output ttest: (1) Trung bình HbA1c nhóm < 60 tuổi: dòng nhóm 0, cột Mean; (2) Trung bình HbA1c nhóm ≥ 60 tuổi: dòng nhóm 1, cột Mean; (3) p-value: đọc Pr(|T| > |t|) dưới Ha: diff != 0. Cần mở file Daithaoduong.dta gốc để có con số cụ thể.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (ttest hba1c, by(tuoi)): Sai vì biến tuoi có nhiều hơn 2 giá trị, Stata sẽ báo lỗi 'more than 2 groups found, only 2 allowed'.\nB (recode tuoi (min/60 = 0) (60/max = 1)...): Sai ranh giới phân nhóm vì mốc 60 bị xếp vào nhóm 0 (≤ 60 thay vì < 60) và thiếu bước kiểm định phương sai sdtest trước khi chạy ttest.\nD (ttest hba1c == tuoi): Sai hoàn toàn về mặt thống kê vì không thể ghép cặp hai biến khác bản chất đo lường là HbA1c và tuổi.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nĐề gốc là câu thực hành sử dụng file Daithaoduong.dta nhưng không có file .dta đính kèm nên không bịa số liệu (lưu ý: ảnh Trang 15 của file PDF gốc bị chụp trùng lặp hoàn toàn với Trang 14). Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra quy trình tạo biến nhóm tuổi và so sánh trung bình 2 mẫu độc lập (recode/gen → sdtest → ttest) kèm hướng dẫn chi tiết cách đọc 3 ý.",
      "is_trap": true,
      "trap_note": "Đề gốc là câu thực hành sử dụng file Daithaoduong.dta nhưng không có file .dta đính kèm nên không bịa số liệu (lưu ý: ảnh Trang 15 của file PDF gốc bị chụp trùng lặp hoàn toàn với Trang 14). Đã chuyển thành câu trắc nghiệm 4 lựa chọn kiểm tra quy trình tạo biế…"
    },
    {
      "id": "q_185",
      "num": 185,
      "part": "Phần VIII",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 185 (ALC K120 • Minh họa Câu 13 (Tr.16)). Thực hiện viết phương trình hồi qui tuyến tính, sử dụng lệnh regress biến 1 biến 2. Chọn câu trả lời ĐÚNG:",
      "options": [
        "A. biến 1 chỉ là biến phụ thuộc",
        "B. biến 1 chỉ là biến độc lập",
        "C. biến 1 vừa là biến độc lập, vừa là biến phụ thuộc",
        "D. Tất cả ý trên đều sai"
      ],
      "correct_idx": 0,
      "ans": "A. biến 1 chỉ là biến phụ thuộc",
      "hint": "Gợi ý: Cú pháp chuẩn của lệnh hồi quy tuyến tính trong Stata là: regress depvar indepvars.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn của lệnh hồi quy tuyến tính trong Stata là: regress depvar indepvars. Trong đó biến đứng ngay sau từ khóa regress (biến 1) luôn là biến phụ thuộc (y), còn các biến đứng sau (biến 2, ...) là biến độc lập (x).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (biến 1 chỉ là biến độc lập): Sai vì vị trí biến độc lập là biến 2 (đứng sau biến 1).\nC (biến 1 vừa là biến độc lập, vừa là biến phụ thuộc): Sai vì trong một phương trình hồi quy tuyến tính, mỗi biến chỉ đóng một vai trò xác định.\nD (Tất cả ý trên đều sai): Sai vì phương án A đã đúng hoàn toàn.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; câu hỏi minh họa từ slide ĐHYHN rõ ràng và chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_186",
      "num": 186,
      "part": "Phần VIII",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 186 (ALC K120 • Minh họa Câu 10 (Tr.16)). Hãy cho biết tuổi trung bình của các bệnh nhân, lệnh nào sau đây thực hiện được?",
      "options": [
        "A. tab",
        "B. tabstat",
        "C. edit",
        "D. sort"
      ],
      "correct_idx": 1,
      "ans": "B. tabstat",
      "hint": "Gợi ý: Lệnh tabstat dùng để tính các tham số thống kê mô tả cho biến định lượng (mặc định tabstat tuoi tính ngay giá trị trung bình mean; hoặc viết tường minh tabstat tuoi, stats(mean)).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh tabstat dùng để tính các tham số thống kê mô tả cho biến định lượng (mặc định tabstat tuoi tính ngay giá trị trung bình mean; hoặc viết tường minh tabstat tuoi, stats(mean)). Ngoài ra trong Stata còn có lệnh sum (summarize) cũng tính được trung bình.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (tab): Sai vì tab (tabulate) dùng để lập bảng tần số và tỷ lệ phần trăm cho biến định tính (muốn tính trung bình bằng tab phải kết hợp tùy chọn sum() theo một biến phân nhóm định tính).\nC (edit): Sai vì lệnh edit chỉ mở cửa sổ Data Editor để xem và chỉnh sửa trực tiếp dữ liệu.\nD (sort): Sai vì lệnh sort chỉ dùng để sắp xếp các bản ghi theo chiều tăng dần.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; câu hỏi minh họa từ slide ĐHYHN rõ ràng và có duy nhất một đáp án đúng.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_187",
      "num": 187,
      "part": "Phần VIII",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 187 (ALC K120 • Minh họa Câu 11 (Tr.16)). Tính tỷ lệ tiền sử nghiện rượu trong nghiên cứu, sử dụng lệnh nào sau đây?",
      "options": [
        "A. tab",
        "B. sum",
        "C. tabstat",
        "D. Không thực hiện được."
      ],
      "correct_idx": 0,
      "ans": "A. tab",
      "hint": "Gợi ý: Tiền sử nghiện rượu (có/không) là biến định tính (phân loại).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTiền sử nghiện rượu (có/không) là biến định tính (phân loại). Trong Stata, lệnh tab (viết tắt của tabulate) dùng để lập bảng phân bố tần số (Freq.), tỷ lệ phần trăm (Percent) và tỷ lệ cộng dồn (Cum.) cho biến định tính.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB (sum): Sai vì lệnh summarize (sum) dùng để mô tả biến định lượng (trung bình, độ lệch chuẩn, min, max); đúng khi đề hỏi mô tả biến định lượng.\nC (tabstat): Sai vì lệnh tabstat dùng để hiển thị bảng các tham số thống kê mô tả (mean, sd, p50...) cho biến định lượng; đúng khi đề hỏi các tham số mô tả biến định lượng.\nD (Không thực hiện được): Sai vì lệnh tab thực hiện dễ dàng yêu cầu này.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; câu hỏi minh họa từ slide ĐHYHN rõ ràng và chính xác.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_188",
      "num": 188,
      "part": "Phần VIII",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 188 (ALC K120 • Minh họa Câu 7 (Tr.17-18)). Nghiên cứu lượng HbA1c trung bình với 7% bằng One-sample t test cho kết quả: Obs = 160, Mean = 7.656375, Std. Err. = 0.1912492, Std. Dev. = 2.419132, 95% Conf. Interval = [7.278659; 8.034091], t = 3.4320, df = 159; Ha: mean < 7 có Pr(T < t) = 0.9996; Ha: mean != 7 có Pr(|T| > |t|) = 0.0008; Ha: mean > 7 có Pr(T > t) = 0.0004. Xét các nhận định sau (theo bản slide đính chính Trang 18):\n(1) Trung bình ± Độ lệch HbA1c là: 7.6564 ± 0.1912\n(2) Trung bình HbA1c khác biệt giá trị 7 với ĐTC 95% do p = 0.6564\n(3) Trung bình HbA1c không khác biệt giá trị 7 với ĐTC 95% do p = 0.0008\n(4) Trung bình HbA1c khác biệt giá trị 7 với ĐTC 95% do khoảng tin cậy 95% sự khác biệt = [0.2787; 1.0341] không chứa 0.\nNhận định nào ĐÚNG?",
      "options": [
        "A. (1)",
        "B. (2)",
        "C. (3)",
        "D. (4)"
      ],
      "correct_idx": 3,
      "ans": "D. (4)",
      "hint": "Gợi ý: Từ khoảng tin cậy 95% của trung bình HbA1c là [7.278659; 8.034091], trừ đi giá trị so sánh 7 ta thu được khoảng tin cậy 95% của hiệu số (sự khác biệt) = [7.2787 - 7; 8.0341 - 7] = [0.2787; 1.0341].",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTừ khoảng tin cậy 95% của trung bình HbA1c là [7.278659; 8.034091], trừ đi giá trị so sánh 7 ta thu được khoảng tin cậy 95% của hiệu số (sự khác biệt) = [7.2787 - 7; 8.0341 - 7] = [0.2787; 1.0341]. Vì khoảng tin cậy 95% này không chứa giá trị 0 (hoàn toàn dương), ta kết luận trung bình HbA1c khác biệt có ý nghĩa thống kê so với 7 với độ tin cậy 95% → Nhận định (4) hoàn toàn đúng. Lưu ý sự khác biệt giữa 2 ảnh trong PDF: ảnh Trang 17 ở ý (3) bị thiếu chữ 'ko' nên cả (3) và (4) đều đúng, còn ảnh Trang 18 đã sửa ý (3) thành 'ko khác biệt' nên chỉ còn duy nhất (4) đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (Nhận định 1): Sai vì 0.1912 là Std. Err. (sai số chuẩn của trung bình), còn Độ lệch chuẩn (Std. Dev.) phải là 2.4191 (đúng phải viết 7.6564 ± 2.4191).\nB (Nhận định 2): Sai giá trị p vì 0.6564 (= 7.6564 - 7) là hiệu trung bình mẫu so với 7, không phải p-value; p-value 2 phía đúng là 0.0008.\nC (Nhận định 3 theo bản Trang 18): Sai hướng kết luận vì p = 0.0008 < 0.05 là CÓ sự khác biệt có ý nghĩa thống kê chứ không phải 'không khác biệt' (lưu ý nếu xét theo bản chưa sửa lỗi gõ ở Trang 17 thì ý 3 cũng đúng).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nChuẩn hóa theo ảnh slide đã đính chính ở Trang 18 (ý 3 ghi 'ko khác biệt'). Ghi chú rõ sự khác biệt giữa ảnh Trang 17 và Trang 18 trong file PDF: ở ảnh Trang 17, ý 3 bị gõ thiếu chữ 'ko' ('Trung bình Hba1c khác biệt giá trị 7 với ĐTC 95% do p= 0.0008') khiến cả ý 3 và ý 4 cùng đúng; sang ảnh Trang 18 giảng viên đã sửa ý 3 thành 'ko khác biệt' để ý 3 trở thành sai và chỉ duy nhất ý 4 (đáp án D) đúng.",
      "is_trap": true,
      "trap_note": "Chuẩn hóa theo ảnh slide đã đính chính ở Trang 18 (ý 3 ghi 'ko khác biệt'). Ghi chú rõ sự khác biệt giữa ảnh Trang 17 và Trang 18 trong file PDF: ở ảnh Trang 17, ý 3 bị gõ thiếu chữ 'ko' ('Trung bình Hba1c khác biệt giá trị 7 với ĐTC 95% do p= 0.0008') khiến c…"
    },
    {
      "id": "q_189",
      "num": 189,
      "part": "Phần VIII",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 189 (ALC K120 • Minh họa Câu 5 (Tr.19)). Cho bảng chéo giữa gioi tinh (hàng: nu = 126, nam = 34, Total = 160) và hut thuoc la (cột: khong hut = 131, co hut = 29, Total = 160). Tại ô (nam, khong hut) có 5 giá trị theo thứ tự: 6; 27.8; 17.65; 4.58; 3.75. Dựa vào bảng trên, 4.58 (%) là:",
      "options": [
        "A. Tỷ lệ nam giới không hút thuốc lá.",
        "B. Tỷ lệ nam giới trong nhóm không hút thuốc lá.",
        "C. Tỷ lệ không hút thuốc lá trong nhóm nam giới.",
        "D. Tỷ lệ không hút thuốc lá."
      ],
      "correct_idx": 1,
      "ans": "B. Tỷ lệ nam giới trong nhóm không hút thuốc lá.",
      "hint": "Gợi ý: Tại ô (nam, khong hut), tần số quan sát là 6.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTại ô (nam, khong hut), tần số quan sát là 6. Kiểm tra mẫu số của 4.58%: 6 / 131 × 100% = 4.58%, trong đó 131 là tổng của cột 'khong hut' (dòng thứ 4 tại hàng Total cột khong hut ghi 100.00). Do đó 4.58% là tỷ lệ theo cột (col%), mang ý nghĩa: tỷ lệ nam giới trong nhóm không hút thuốc lá.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA (Tỷ lệ nam giới không hút thuốc lá): Sai vì đây là tỷ lệ trên toàn bộ nghiên cứu (cell%), tương ứng 6/160 = 3.75% (dòng thứ 5 trong ô).\nC (Tỷ lệ không hút thuốc lá trong nhóm nam giới): Sai vì đây là tỷ lệ theo hàng (row%), tương ứng 6/34 = 17.65% (dòng thứ 3 trong ô).\nD (Tỷ lệ không hút thuốc lá): Sai vì đây là tỷ lệ biên của toàn bộ nhóm không hút thuốc lá trong nghiên cứu, tương ứng 131/160 = 81.88% (ở hàng Total, cột khong hut).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nKhông cần hiệu đính; ảnh slide ĐHYHN Trang 19 rõ ràng đầy đủ 5 dòng chỉ số ở từng ô và xác định duy nhất đáp án B.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_190",
      "num": 190,
      "part": "Phần IX",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 190 (ALC K121 • Câu 1). Điền vào chỗ trống để hoàn thiện câu lệnh Stata cho ra bảng kết quả sau: tabstat bc, stats(n mean sd ... skewness kurtosis)\n[Bảng output: variable = bc | N = 87 | mean = 16.18391 | sd = 10.48146 | se(mean) = 1.12373 | skewness = 1.150686 | kurtosis = 3.791574]",
      "options": [
        "A. sdmean",
        "B. se(mean)",
        "C. se",
        "D. semean"
      ],
      "correct_idx": 3,
      "ans": "D. semean",
      "hint": "Gợi ý: Trong lệnh tabstat của Stata, từ khóa thống kê (statname) để tính sai số chuẩn của giá trị trung bình (Standard Error of Mean, bằng sd/√N = 10,48146/√87 ≈ 1,12373) bắt buộc viết liền không dấu ngoặc là semean, và cá…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh tabstat của Stata, từ khóa thống kê (statname) để tính sai số chuẩn của giá trị trung bình (Standard Error of Mean, bằng sd/√N = 10,48146/√87 ≈ 1,12373) bắt buộc viết liền không dấu ngoặc là semean, và các tên thống kê trong stats(...) được phân cách bằng dấu cách (không dùng dấu phẩy). Tuy trên bảng kết quả xuất ra màn hình Stata hiển thị tiêu đề cột là se(mean), nhưng khi nhập vào câu lệnh bắt buộc phải dùng semean.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. sdmean: Sai vì không tồn tại tên thống kê sdmean trong lệnh tabstat của Stata (muốn tính độ lệch chuẩn dùng sd, muốn tính trung bình dùng mean). B. se(mean): Sai — đây là bẫy kinh điển của Stata; se(mean) chỉ là nhãn hiển thị trên bảng kết quả, nếu gõ se(mean) vào trong stats(...) thì Stata sẽ hiểu cặp ngoặc đơn lồng nhau là lỗi cú pháp (syntax error / invalid statistic) và báo lỗi không chạy được. C. se: Sai vì se không phải là từ khóa hợp lệ trong tùy chọn stats() của tabstat (phải viết đầy đủ là semean).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nSửa dấu phẩy thừa giữa các tên thống kê trong tùy chọn stats() của lệnh tabstat (đổi thành phân cách bằng dấu cách: stats(n mean sd ... skewness kurtosis)) và bổ sung đáp án đúng D. semean do đề gốc chỉ chép 3 phương án nhiễu A, B, C.",
      "is_trap": true,
      "trap_note": "Sửa dấu phẩy thừa giữa các tên thống kê trong tùy chọn stats() của lệnh tabstat (đổi thành phân cách bằng dấu cách: stats(n mean sd ... skewness kurtosis)) và bổ sung đáp án đúng D. semean do đề gốc chỉ chép 3 phương án nhiễu A, B, C."
    },
    {
      "id": "q_191",
      "num": 191,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 191 (ALC K121 • Câu 2). Biến gioi đang được mã hóa là nam = 2, nữ = 1. Để mã hóa lại dữ liệu thành nam = 1, nữ = 0, các cách viết lệnh sau đây đều cho kết quả đúng, TRỪ:",
      "options": [
        "A. recode gioi (2=1) sau đó replace gioi = 0 if gioi==1",
        "B. recode gioi (1=0) sau đó recode gioi (2=1)",
        "C. replace gioi = 0 if gioi==1 sau đó replace gioi = 1 if gioi==2",
        "D. recode gioi (1=0) sau đó replace gioi = 1 if gioi==2"
      ],
      "correct_idx": 0,
      "ans": "A. recode gioi (2=1) sau đó replace gioi = 0 if gioi==1",
      "hint": "Gợi ý (Toán tử, Điều kiện if/in & Quản lý Biến): Kiểm tra cú pháp Stata chuẩn và điều kiện chọn kiểm định trong giáo trình ĐHYHN.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐáp án A sai nghiêm trọng về logic thứ tự thực hiện lệnh. Khi chạy lệnh đầu tiên recode gioi (2=1), toàn bộ bệnh nhân nam (đang là 2) bị chuyển thành 1 và bị gộp lẫn hoàn toàn với nhóm nữ (vốn đang mang giá trị 1). Sau đó chạy tiếp lệnh replace gioi = 0 if gioi==1 thì tất cả các bản ghi có giá trị 1 (gồm cả nam lẫn nữ) đều biến thành 0, làm hỏng hoàn toàn biến gioi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB. recode gioi (1=0) sau đó recode gioi (2=1): Đúng — đổi nữ từ 1 sang 0 trước giúp giải phóng giá trị 1, sau đó mới đổi nam từ 2 sang 1 nên không bị ghi đè dữ liệu (ngoài ra có thể gộp thành một lệnh duy nhất: recode gioi (1=0) (2=1)). C. replace gioi = 0 if gioi==1 sau đó replace gioi = 1 if gioi==2: Đúng — thực hiện đúng trình tự 1→0 trước, 2→1 sau bằng lệnh replace có điều kiện if. D. recode gioi (1=0) sau đó replace gioi = 1 if gioi==2: Đúng — kết hợp hai lệnh khác nhau nhưng vẫn đảm bảo giải phóng giá trị 1 trước khi chuyển 2 thành 1.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nHiệu đính chuẩn cú pháp Stata bằng cách bổ sung tên biến gioi và biểu thức gán cho cả 4 phương án A, B, C, D (đề chép tay gốc đều thiếu tên biến gioi sau recode/replace); giữ nguyên đáp án chọn A (câu sai về logic mã hóa).",
      "is_trap": true,
      "trap_note": "Hiệu đính chuẩn cú pháp Stata bằng cách bổ sung tên biến gioi và biểu thức gán cho cả 4 phương án A, B, C, D (đề chép tay gốc đều thiếu tên biến gioi sau recode/replace); giữ nguyên đáp án chọn A (câu sai về logic mã hóa)."
    },
    {
      "id": "q_192",
      "num": 192,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 192 (ALC K121 • Câu 3). Để mô tả biến tuổi (tuoi) của các bệnh nhân nam (biết biến gioi thuộc kiểu chuỗi string, mã hóa nam = \"1\", nữ = \"0\"), dùng câu lệnh nào sau đây?",
      "options": [
        "A. sum tuoi if gioi==\"1\"",
        "B. sum tuoi, gioi==1",
        "C. sum tuoi if gioi=1",
        "D. sum tuoi if gioi==\"1\", by(gioi)"
      ],
      "correct_idx": 0,
      "ans": "A. sum tuoi if gioi==\"1\"",
      "hint": "Gợi ý: Lệnh summarize (viết tắt là sum) dùng để mô tả biến định lượng (tuoi).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh summarize (viết tắt là sum) dùng để mô tả biến định lượng (tuoi). Để lọc điều kiện phải dùng từ khóa if kết hợp toán tử so sánh bằng ==. Vì đề bài cho rõ biến gioi là kiểu chuỗi (string), giá trị so sánh bắt buộc phải đặt trong dấu ngoặc kép \"1\". Do đó sum tuoi if gioi==\"1\" là cú pháp hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB. sum tuoi, gioi==1: Sai ở 3 điểm — đặt dấu phẩy trước điều kiện, thiếu từ khóa if, và không đặt giá trị chuỗi trong dấu ngoặc kép (nếu gioi là biến số numeric thì phải viết sum tuoi if gioi==1). C. sum tuoi if gioi=1: Sai ở 2 điểm — dùng dấu gán = thay vì toán tử so sánh ==, và thiếu dấu ngoặc kép quanh \"1\" cho biến string. D. sum tuoi if gioi==\"1\", by(gioi): Sai cú pháp vì lệnh sum không hỗ trợ tùy chọn , by(...) phía sau dấu phẩy (muốn phân nhóm cho sum phải dùng tiền tố bysort gioi: sum tuoi; tùy chọn , by() chỉ dùng cho tabstat hoặc ttest).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nThay phương án D gốc ('Không nhớ nhưng chắc chắn sai') bằng phương án nhiễu chuẩn cú pháp Stata là 'sum tuoi if gioi==\"1\", by(gioi)'.",
      "is_trap": true,
      "trap_note": "Thay phương án D gốc ('Không nhớ nhưng chắc chắn sai') bằng phương án nhiễu chuẩn cú pháp Stata là 'sum tuoi if gioi==\"1\", by(gioi)'."
    },
    {
      "id": "q_193",
      "num": 193,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 193 (ALC K121 • Câu 4). Lệnh nào sau đây KHÔNG dùng để hiển thị dữ liệu trong Stata?",
      "options": [
        "A. list",
        "B. browse",
        "C. describe",
        "D. edit"
      ],
      "correct_idx": 2,
      "ans": "C. describe",
      "hint": "Gợi ý: Lệnh describe chỉ hiển thị thông tin cấu trúc/thuộc tính tổng quan của tập dữ liệu (số quan sát, số biến, tên biến, kiểu dữ liệu, định dạng hiển thị, nhãn biến và nhãn giá trị), chứ không hiển thị các giá trị dữ liệ…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh describe chỉ hiển thị thông tin cấu trúc/thuộc tính tổng quan của tập dữ liệu (số quan sát, số biến, tên biến, kiểu dữ liệu, định dạng hiển thị, nhãn biến và nhãn giá trị), chứ không hiển thị các giá trị dữ liệu cụ thể của từng bản ghi.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. list: Dùng để hiển thị trực tiếp các giá trị dữ liệu của các biến và bản ghi ngay trên cửa sổ kết quả (Results). B. browse: Dùng để mở cửa sổ Data Editor (Browse) hiển thị toàn bộ bảng dữ liệu ở chế độ chỉ xem (không chỉnh sửa được). D. edit: Dùng để mở cửa sổ Data Editor (Edit) vừa hiển thị bảng dữ liệu vừa cho phép nhập hoặc chỉnh sửa trực tiếp giá trị.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_194",
      "num": 194,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 194 (ALC K121 • Câu 5). Các ký hiệu sau đây đều là toán tử so sánh trong Stata, TRỪ:",
      "options": [
        "A. ==",
        "B. >",
        "C. =",
        "D. <="
      ],
      "correct_idx": 2,
      "ans": "C. =",
      "hint": "Gợi ý: Trong Stata, dấu bằng đơn (=) là toán tử gán giá trị (assignment operator), dùng khi tạo biến mới hoặc thay thế giá trị biến (ví dụ: gen x = 1 hoặc replace x = 0 if ...), không phải là toán tử so sánh.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, dấu bằng đơn (=) là toán tử gán giá trị (assignment operator), dùng khi tạo biến mới hoặc thay thế giá trị biến (ví dụ: gen x = 1 hoặc replace x = 0 if ...), không phải là toán tử so sánh. Nếu dùng dấu = đơn trong biểu thức điều kiện if sẽ gây lỗi cú pháp.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. ==: Là toán tử so sánh bằng (dùng trong điều kiện if, ví dụ if gioi==1). B. >: Là toán tử so sánh lớn hơn (ví dụ if tuoi>50). D. <=: Là toán tử so sánh nhỏ hơn hoặc bằng (ví dụ if tuoi<=50).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_195",
      "num": 195,
      "part": "Phần IX",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 195 (ALC K121 • Câu 6). Cho bảng thống kê mô tả chỉ số triglycerid tại các thời điểm trước điều trị (tgd0) và sau điều trị 30, 40, 60 ngày (tgd30, tgd40, tgd60). Chọn phương án đúng:\n[Bảng tabstat: tgd0 (N=96, mean=3.365521, skewness=0.8573426, kurtosis=4.052269); tgd30 (N=96, mean=2.761354, skewness=1.092616, kurtosis=5.152242); tgd40 (N=96, mean=2.391042, skewness=0.5447269, kurtosis=3.070937); tgd60 (N=64, mean=2.182344, skewness=0.2597296, kurtosis=2.273289)]",
      "options": [
        "A. Đồ thị tgd ban đầu bẹt và lệch trái",
        "B. Đồ thị tgd sau 30 ngày điều trị nhọn và lệch trái",
        "C. Đồ thị tgd sau 40 ngày điều trị nhọn và lệch phải",
        "D. Đồ thị tgd sau 60 ngày điều trị nhọn và lệch phải"
      ],
      "correct_idx": 2,
      "ans": "C. Đồ thị tgd sau 40 ngày điều trị nhọn và lệch phải",
      "hint": "Gợi ý: Theo quy ước trong Stata (phân phối chuẩn có skewness = 0 và kurtosis = 3): nếu skewness > 0 thì đồ thị lệch phải, skewness < 0 thì lệch trái; nếu kurtosis > 3 thì đồ thị nhọn, kurtosis < 3 thì bẹt.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo quy ước trong Stata (phân phối chuẩn có skewness = 0 và kurtosis = 3): nếu skewness > 0 thì đồ thị lệch phải, skewness < 0 thì lệch trái; nếu kurtosis > 3 thì đồ thị nhọn, kurtosis < 3 thì bẹt. Tại thời điểm sau 40 ngày điều trị (tgd40), ta có skewness = 0,5447269 > 0 (lệch phải) và kurtosis = 3,070937 > 3 (nhọn). Vì vậy phương án C hoàn toàn chính xác.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. Đồ thị tgd ban đầu bẹt và lệch trái: Sai hoàn toàn vì tgd0 có skewness = 0,8573426 > 0 (lệch phải) và kurtosis = 4,052269 > 3 (nhọn). B. Đồ thị tgd sau 30 ngày điều trị nhọn và lệch trái: Sai về chiều lệch vì tgd30 có skewness = 1,092616 > 0 (lệch phải, không phải lệch trái), dù kurtosis = 5,152242 > 3 đúng là nhọn. D. Đồ thị tgd sau 60 ngày điều trị nhọn và lệch phải: Sai về độ nhọn vì tgd60 có kurtosis = 2,273289 < 3 (đồ thị bẹt, không phải nhọn), dù skewness = 0,2597296 > 0 đúng là lệch phải.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nSửa lỗi chính tả 'sao 40 ngày' thành 'sau 40 ngày' ở đáp án C và làm rõ bảng kết quả là bảng thống kê mô tả độ lệch (skewness) và độ nhọn (kurtosis).",
      "is_trap": true,
      "trap_note": "Sửa lỗi chính tả 'sao 40 ngày' thành 'sau 40 ngày' ở đáp án C và làm rõ bảng kết quả là bảng thống kê mô tả độ lệch (skewness) và độ nhọn (kurtosis)."
    },
    {
      "id": "q_196",
      "num": 196,
      "part": "Phần IX",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 196 (ALC K121 • Câu 7). Câu lệnh Stata nào sau đây tạo ra được bảng kết quả chéo giữa cochuong (hàng) và phu (cột)?\n[Bảng chéo: Ô (khong, khong): 68 / 63.4 / 95.77; Ô (khong, co): 3 / 7.6 / 4.23; Total hàng khong: 71 / 71.0 / 100.00. Ô (co, khong): 24 / 28.6 / 75.00; Ô (co, co): 8 / 3.4 / 25.00; Total hàng co: 32 / 32.0 / 100.00. Total cột: 92 / 92.0 / 89.32; 11 / 11.0 / 10.68; 103 / 103.0 / 100.00]",
      "options": [
        "A. tab cochuong phu, row cel",
        "B. tab cochuong phu, row expect",
        "C. tab cochuong, cel exact",
        "D. tab phu cochuong, row cel"
      ],
      "correct_idx": 1,
      "ans": "B. tab cochuong phu, row expect",
      "hint": "Gợi ý: Trong lệnh tab <biến_hàng> <biến_cột>, biến đứng trước nằm ở hàng (cochuong) và biến đứng sau nằm ở cột (phu).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong lệnh tab <biến_hàng> <biến_cột>, biến đứng trước nằm ở hàng (cochuong) và biến đứng sau nằm ở cột (phu). Kiểm tra 3 con số trong từng ô, ví dụ ô (khong, khong): dòng 1 là tần số quan sát (68); dòng 2 là tần số lý thuyết (expected = 71 × 92 / 103 ≈ 63,4 — tương ứng tùy chọn expect); dòng 3 là tỷ lệ theo hàng (68 / 71 = 95,77% và cộng ngang Total = 100,00% — tương ứng tùy chọn row). Do đó lệnh chính xác là tab cochuong phu, row expect.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. tab cochuong phu, row cel: Sai vì tùy chọn cel (cell) hiển thị tỷ lệ so với tổng cỡ mẫu (68/103 = 66,02%) chứ không phải tần số lý thuyết (63,4), và nếu có row cel thì dòng 2 sẽ là 95,77 còn dòng 3 là 66,02. C. tab cochuong, cel exact: Sai vì chỉ có 1 biến (bảng 1 chiều không dùng được tùy chọn cel và exact). D. tab phu cochuong, row cel: Sai cả vị trí biến (đảo phu ra hàng, cochuong ra cột) lẫn tùy chọn cel thay vì expect.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_197",
      "num": 197,
      "part": "Phần IX",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 197 (ALC K121 • Câu 8). Cho bảng kết quả hồi quy tuyến tính đơn về phương trình y = β1*x + β0 (lệnh regress ast alt). Phát biểu nào sau đây đúng, TRỪ:\n[Bảng regress ast alt: N = 69, F(1, 67) = 4.54, Prob > F = 0.0368, R-squared = 0.0634, Adj R-squared = 0.0494, Root MSE = 48.751. Biến alt: Coef = 0.3603487, Std. Err = 0.1691798, t = 2.13, P>|t| = 0.037, 95% CI [0.0226644, 0.698033]; _cons: Coef = 37.69173, Std. Err = 9.544865, t = 3.95, P>|t| = 0.000, 95% CI [18.6401, 56.74336]]",
      "options": [
        "A. Phương trình đường thẳng: ast = 0,3603487*alt + 37,69173",
        "B. Khoảng tin cậy 95% của β1 là 0,0226644 - 0,698033",
        "C. Hệ số xác định là 0,0494",
        "D. Mô hình hồi quy có ý nghĩa thống kê với p = 0,0368"
      ],
      "correct_idx": 2,
      "ans": "C. Hệ số xác định là 0,0494",
      "hint": "Gợi ý: Phát biểu C là SAI (đáp án cần chọn của câu hỏi 'đúng, trừ'). Trên bảng kết quả regress, giá trị 0,0494 là Hệ số xác định hiệu chỉnh (Adj R-squared), còn Hệ số xác định (R-squared) đúng phải là 0,0634 (tức biến alt…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nPhát biểu C là SAI (đáp án cần chọn của câu hỏi 'đúng, trừ'). Trên bảng kết quả regress, giá trị 0,0494 là Hệ số xác định hiệu chỉnh (Adj R-squared), còn Hệ số xác định (R-squared) đúng phải là 0,0634 (tức biến alt giải thích được 6,34% sự biến thiên của biến ast).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. Phương trình đường thẳng: ast = 0,3603487*alt + 37,69173: Đúng — biến phụ thuộc là ast (ở góc trên bên trái bảng hệ số), hệ số góc β1 của alt là 0,3603487 và hằng số β0 (_cons) là 37,69173. B. Khoảng tin cậy 95% của β1 là 0,0226644 - 0,698033: Đúng — đọc trực tiếp tại cột [95% Conf. Interval] của hàng alt. D. Mô hình hồi quy có ý nghĩa thống kê với p = 0,0368: Đúng — kiểm định F tổng thể cho Prob > F = 0,0368 < 0,05.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nBổ sung phương án D đúng ('Mô hình hồi quy có ý nghĩa thống kê với p = 0,0368') vì đề gốc chỉ có 3 phương án A, B, C; giữ nguyên đáp án chọn C (phát biểu sai).",
      "is_trap": true,
      "trap_note": "Bổ sung phương án D đúng ('Mô hình hồi quy có ý nghĩa thống kê với p = 0,0368') vì đề gốc chỉ có 3 phương án A, B, C; giữ nguyên đáp án chọn C (phát biểu sai)."
    },
    {
      "id": "q_198",
      "num": 198,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 198 (ALC K121 • Câu 9). Đếm số bệnh nhân có dạng u sùi (biến dangu: 1 = sùi, 2 = loét, 3 = thâm nhiễm), vị trí u ở trực tràng (biến vitriu: 1 = đại tràng phải, 2 = đại tràng ngang, 3 = đại tràng xuống, 4 = đại tràng xichma, 5 = trực tràng), và có di căn (biến dican: 0 = không di căn, 1 = có di căn). Dùng câu lệnh nào sau đây?",
      "options": [
        "A. count if dangu==\"1\" & vitriu==\"5\" & dican ==\"1\"",
        "B. count dangu==1 & vitriu==5 & dican ==1",
        "C. count if dangu==1 & vitriu==5 and dican ==1",
        "D. count if dangu==1 & vitriu==5 & dican ==1"
      ],
      "correct_idx": 3,
      "ans": "D. count if dangu==1 & vitriu==5 & dican ==1",
      "hint": "Gợi ý: Lệnh count if dùng để đếm số bản ghi thỏa mãn điều kiện logic.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nLệnh count if dùng để đếm số bản ghi thỏa mãn điều kiện logic. Các biến dangu, vitriu, dican đều là biến số (numeric) nên giá trị 1, 5, 1 không đặt trong dấu ngoặc kép; đồng thời kết hợp đồng thời nhiều điều kiện ('và') trong Stata sử dụng toán tử logic &.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. count if dangu==\"1\" & vitriu==\"5\" & dican ==\"1\": Sai vì đặt dấu ngoặc kép quanh giá trị số (báo lỗi type mismatch; chỉ đúng nếu cả 3 biến đều là kiểu chuỗi string). B. count dangu==1 & vitriu==5 & dican ==1: Sai cú pháp vì thiếu từ khóa if trước biểu thức điều kiện. C. count if dangu==1 & vitriu==5 and dican ==1: Sai vì Stata không dùng từ khóa tiếng Anh 'and' làm toán tử logic mà bắt buộc dùng ký hiệu &.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_199",
      "num": 199,
      "part": "Phần IX",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 199 (ALC K121 • Câu 10). Cho bảng phân bố tần số cộng dồn (tab ceasau, Total = 24), chọn phát biểu đúng:\n[Bảng tab ceasau: .23 (Cum 4.17%), .37 (8.33%), .41 (12.50%), .6 (16.67%), .7 (Freq=1, Percent=4.17%, Cum=20.83%), 1.2 (25.00%), 1.5 (29.17%), 2.1 (33.33%), 2.12 (37.50%), 2.23 (41.67%), 2.5 (45.83%), 2.9 (50.00%), 3.02 (54.17%), 3.1 (58.33%), 3.62 (62.50%), 3.73 (70.83%), 4.3 (75.00%), 4.32 (79.17%), 4.35 (83.33%), 4.5 (91.67%), 7.01 (95.83%), 9.1 (100.00%)]",
      "options": [
        "A. Tỉ lệ BN có ceasau = 0.7 là 1%",
        "B. Tỉ lệ BN có ceasau trên 2 là 66.67%",
        "C. Tỉ lệ BN có ceasau dưới 3.5 là 58.33%",
        "D. Tỉ lệ BN có ceasau trên 2.8 là 50%"
      ],
      "correct_idx": 2,
      "ans": "C. Tỉ lệ BN có ceasau dưới 3.5 là 58.33%",
      "hint": "Gợi ý: Cột Cum. (tỷ lệ phần trăm cộng dồn) cho biết tỷ lệ bệnh nhân có giá trị nhỏ hơn hoặc bằng mốc tương ứng. Với mốc ceasau < 3,5, giá trị lớn nhất trong bảng nhỏ hơn 3,5 là 3,1 (giá trị kế tiếp là 3,62 > 3,5). Đọc cột…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCột Cum. (tỷ lệ phần trăm cộng dồn) cho biết tỷ lệ bệnh nhân có giá trị nhỏ hơn hoặc bằng mốc tương ứng. Với mốc ceasau < 3,5, giá trị lớn nhất trong bảng nhỏ hơn 3,5 là 3,1 (giá trị kế tiếp là 3,62 > 3,5). Đọc cột Cum. tại hàng 3,1 ta được 58,33% (tương ứng 14/24 bệnh nhân). Do đó C đúng.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. Tỉ lệ BN có ceasau = 0.7 là 1%: Sai vì tại hàng 0,7 có Freq = 1 người nhưng tỷ lệ Percent là 1/24 = 4,17% (bẫy đọc nhầm cột tần số Freq thành phần trăm). B. Tỉ lệ BN có ceasau trên 2 là 66.67%: Sai vì giá trị lớn nhất ≤ 2 là 1,5 (Cum = 29,17%), nên tỷ lệ ceasau > 2 phải là 100% − 29,17% = 70,83% (17/24 BN); con số 66,67% là do lấy nhầm 100% − 33,33% (tức là ceasau > 2,1). D. Tỉ lệ BN có ceasau trên 2.8 là 50%: Sai vì giá trị lớn nhất ≤ 2,8 là 2,5 (Cum = 45,83%), nên tỷ lệ ceasau > 2,8 phải là 100% − 45,83% = 54,17% (13/24 BN); con số 50% là do lấy nhầm 100% − 50,00% (tức là ceasau > 2,9).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_200",
      "num": 200,
      "part": "Phần IX",
      "topic": "Thống kê Mô tả, Hình dạng Phân bố & Bảng Tần số (tab/tabstat/skewness/kurtosis)",
      "q": "Câu 200 (ALC K121 • Câu 11). Để mô tả biến định lượng alt theo các nhóm của biến định tính tiền sử uống rượu (tsur), dùng lệnh nào sau đây?",
      "options": [
        "A. tab alt, sum(tsur)",
        "B. tab alt sum(tsur)",
        "C. tab tsur, sum(alt)",
        "D. tab tsur, sum alt"
      ],
      "correct_idx": 2,
      "ans": "C. tab tsur, sum(alt)",
      "hint": "Gợi ý: Cú pháp chuẩn trong Stata để mô tả một biến định lượng phân tầng theo một biến định tính là: tab <biến_định_tính>, sum(<biến_định_lượng>).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCú pháp chuẩn trong Stata để mô tả một biến định lượng phân tầng theo một biến định tính là: tab <biến_định_tính>, sum(<biến_định_lượng>). Ở đây biến định tính là tsur (đặt trước dấu phẩy để chia nhóm) và biến định lượng cần tính trung bình, độ lệch chuẩn, tần số là alt (đặt trong ngoặc đơn của tùy chọn sum()).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. tab alt, sum(tsur): Sai vì đảo ngược vị trí biến định lượng và biến định tính (sẽ chia bảng theo từng giá trị của alt và tính trung bình của biến định tính tsur, vô nghĩa). B. tab alt sum(tsur): Sai vừa đảo ngược vị trí hai biến, vừa thiếu dấu phẩy ngăn cách tùy chọn sum(). D. tab tsur, sum alt: Sai cú pháp vì thiếu cặp dấu ngoặc đơn bao quanh tên biến định lượng alt trong tùy chọn sum(alt).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_201",
      "num": 201,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 201 (ALC K121 • Câu 12). Kiểm định 1 phía tỷ lệ di căn ở bệnh nhân nữ với giá trị 0,1 cho kết quả như sau:\n[One-sample t test dican == 0.1: Obs = 35, Mean = 0.4, Std. Err. = 0.0840168, Std. Dev. = 0.4970501, 95% CI [0.2292573, 0.5707427], t = 3.5707, df = 34. Ha: mean < 0.1: Pr(T < t) = 0.9995; Ha: mean != 0.1: Pr(|T| > |t|) = 0.0011; Ha: mean > 0.1: Pr(T > t) = 0.0005]\nChọn phát biểu SAI, TRỪ (= chọn phát biểu ĐÚNG):",
      "options": [
        "A. Tỷ lệ di căn của bệnh nhân nữ là 0,4 ± 0,0840168",
        "B. Tỷ lệ di căn của bệnh nhân nữ thật sự > 0,1 với p = 0,0011",
        "C. Tỷ lệ di căn của bệnh nhân nữ thật sự > 0,1 với p = 0,995",
        "D. Tỷ lệ di căn của bệnh nhân nữ thật sự > 0,1 với p = 0,0005"
      ],
      "correct_idx": 3,
      "ans": "D. Tỷ lệ di căn của bệnh nhân nữ thật sự > 0,1 với p = 0,0005",
      "hint": "Gợi ý: Câu hỏi yêu cầu 'Chọn phát biểu sai, trừ' tức là chọn phát biểu ĐÚNG.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nCâu hỏi yêu cầu 'Chọn phát biểu sai, trừ' tức là chọn phát biểu ĐÚNG. Vì tỷ lệ di căn quan sát trong mẫu là Mean = 0,4 > 0,1 và đề yêu cầu kiểm định 1 phía, ta đọc giả thuyết đối bên phải Ha: mean > 0,1 có Pr(T > t) = 0,0005 < 0,05. Do đó có đủ bằng chứng thống kê kết luận tỷ lệ di căn của bệnh nhân nữ thật sự lớn hơn 0,1 với p = 0,0005.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. Tỷ lệ di căn của bệnh nhân nữ là 0,4 ± 0,0840168: Sai vì giá trị sau dấu ± phải là độ lệch chuẩn (Std. Dev. = 0,4970501), còn 0,0840168 là sai số chuẩn (Std. Err.). B. Tỷ lệ di căn của bệnh nhân nữ thật sự > 0,1 với p = 0,0011: Sai vì p = 0,0011 là p-value của kiểm định 2 phía (Ha: mean != 0,1), chỉ dùng để kết luận 'khác 0,1' chứ không dùng cho kết luận 1 phía 'thật sự > 0,1'. C. Tỷ lệ di căn của bệnh nhân nữ thật sự > 0,1 với p = 0,995: Sai ở cả hai điểm — đọc nhầm sang cột kiểm định 1 phía bên trái Ha: mean < 0,1 (giá trị gốc là 0,9995, đề gõ thiếu số 9), và với p > 0,05 thì không thể bác bỏ H0 để kết luận 'thật sự > 0,1'.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nHiệu đính lỗi gõ thiếu một chữ số 0 ở đáp án D từ 'p=0,005' thành 'p = 0,0005' cho khớp chính xác với bảng kết quả Stata (Pr(T > t) = 0.0005), đồng thời thống nhất dấu phẩy thập phân ở A và C; giữ nguyên đáp án chọn D.",
      "is_trap": true,
      "trap_note": "Hiệu đính lỗi gõ thiếu một chữ số 0 ở đáp án D từ 'p=0,005' thành 'p = 0,0005' cho khớp chính xác với bảng kết quả Stata (Pr(T > t) = 0.0005), đồng thời thống nhất dấu phẩy thập phân ở A và C; giữ nguyên đáp án chọn D."
    },
    {
      "id": "q_202",
      "num": 202,
      "part": "Phần IX",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 202 (ALC K121 • Câu 13). Cho bảng kết quả hồi quy tuyến tính đơn giữa hdl (biến phụ thuộc) và ldl (biến độc lập). Giá trị hệ số góc β1 và p lần lượt là:\n[Bảng regress hdl ldl: N = 160, F(1, 158) = 26.22, Prob > F = 0.0000, R-squared = 0.1423, Adj R-squared = 0.1369. Biến ldl: Coef = 0.1402405, Std. Err = 0.0273904, t = 5.12, P>|t| = 0.000; _cons: Coef = 0.4779841, Std. Err = 0.0758362, t = 6.30, P>|t| = 0.000]",
      "options": [
        "A. 0,1402405 và 0,1423",
        "B. 0,4779841 và 0",
        "C. 0,1402405 và 0",
        "D. 0,4779841 và 0,1423"
      ],
      "correct_idx": 2,
      "ans": "C. 0,1402405 và 0",
      "hint": "Gợi ý: Trong phương trình hồi quy tuyến tính y = β1*x + β0 (ở đây hdl = β1*ldl + β0), hệ số góc β1 là hệ số Coef.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong phương trình hồi quy tuyến tính y = β1*x + β0 (ở đây hdl = β1*ldl + β0), hệ số góc β1 là hệ số Coef. của biến độc lập ldl, đọc được bằng 0,1402405. Giá trị kiểm định p của hệ số góc (cột P>|t| của hàng ldl, cũng trùng với Prob > F của mô hình đơn biến) là 0,000 (tức 0, hay p < 0,001).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. 0,1402405 và 0,1423: Sai vì 0,1423 là hệ số xác định R-squared (không phải giá trị p). B. 0,4779841 và 0: Sai vì 0,4779841 là hằng số β0 (_cons), không phải hệ số góc β1. D. 0,4779841 và 0,1423: Sai hoàn toàn cả hai giá trị (lấy nhầm β0 và R-squared).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_203",
      "num": 203,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 203 (ALC K121 • Câu 14). Muốn tạo biến mới chlmax lưu giá trị cholesterol lớn nhất của từng bệnh nhân qua các thời điểm trước điều trị (chld0), sau 30 ngày (chld30), 40 ngày (chld40) và 60 ngày (chld60), dùng câu lệnh nào sau đây?",
      "options": [
        "A. gen chlmax = rowmin(chld0 chld30 chld40 chld60)",
        "B. egen chlmax = rowmax(chld0 chld30 chld40 chld60)",
        "C. egen chlmax = sdmean(chld0 chld30 chld40 chld60)",
        "D. egen chlmax = median(chld0 chld30 chld40 chld60)"
      ],
      "correct_idx": 1,
      "ans": "B. egen chlmax = rowmax(chld0 chld30 chld40 chld60)",
      "hint": "Gợi ý: Để tính các hàm tổng hợp theo từng hàng (tức trên nhiều biến của cùng một bệnh nhân) như lớn nhất, nhỏ nhất, trung bình theo hàng, Stata sử dụng lệnh mở rộng egen kết hợp nhóm hàm row* (cụ thể là rowmax() để lấy giá…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nĐể tính các hàm tổng hợp theo từng hàng (tức trên nhiều biến của cùng một bệnh nhân) như lớn nhất, nhỏ nhất, trung bình theo hàng, Stata sử dụng lệnh mở rộng egen kết hợp nhóm hàm row* (cụ thể là rowmax() để lấy giá trị lớn nhất trên các biến được liệt kê trong ngoặc đơn). Cú pháp chuẩn phải có tên biến mới trước dấu =: egen chlmax = rowmax(chld0 chld30 chld40 chld60).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. gen chlmax = rowmin(chld0 chld30 chld40 chld60): Sai ở 2 điểm — hàm rowmin/rowmax chỉ hoạt động với egen (không chạy được với gen), và rowmin tính giá trị nhỏ nhất chứ không phải lớn nhất. C. egen chlmax = sdmean(chld0 chld30 chld40 chld60): Sai vì không tồn tại hàm sdmean trong egen (muốn tính độ lệch chuẩn theo hàng dùng rowsd(), trung bình theo hàng dùng rowmean()). D. egen chlmax = median(chld0 chld30 chld40 chld60): Sai vì hàm median() chỉ nhận 1 biến để tính trung vị theo cột (không tính theo hàng nhiều biến và không phải giá trị lớn nhất; muốn tính trung vị theo hàng dùng rowmedian()).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nHiệu đính cú pháp Stata bằng cách bổ sung tên biến mới chlmax sau lệnh gen/egen ở cả 4 phương án (đề chép tay gốc đều thiếu tên biến mới trước dấu =).",
      "is_trap": true,
      "trap_note": "Hiệu đính cú pháp Stata bằng cách bổ sung tên biến mới chlmax sau lệnh gen/egen ở cả 4 phương án (đề chép tay gốc đều thiếu tên biến mới trước dấu =)."
    },
    {
      "id": "q_204",
      "num": 204,
      "part": "Phần IX",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 204 (ALC K121 • Câu 15). Muốn thực hiện kiểm định Khi bình phương cho 2 biến định tính cochuong và phu theo đúng quy trình chuẩn, dùng câu lệnh nào sau đây?",
      "options": [
        "A. tab cochuong phu, exact chi2",
        "B. tab cochuong phu, rol chi2",
        "C. tab cochuong phu, col chi2",
        "D. tab cochuong phu, expect chi2"
      ],
      "correct_idx": 3,
      "ans": "D. tab cochuong phu, expect chi2",
      "hint": "Gợi ý: Theo đúng quy trình thống kê y sinh học tại ĐHYHN, khi thực hiện kiểm định Khi bình phương (chi2) cho hai biến định tính, bắt buộc phải hiển thị đồng thời tần số lý thuyết (tùy chọn expect) để kiểm tra điều kiện áp…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTheo đúng quy trình thống kê y sinh học tại ĐHYHN, khi thực hiện kiểm định Khi bình phương (chi2) cho hai biến định tính, bắt buộc phải hiển thị đồng thời tần số lý thuyết (tùy chọn expect) để kiểm tra điều kiện áp dụng của kiểm định Khi bình phương (với bảng 2×2 không có ô nào có tần số lý thuyết < 5; với bảng lớn hơn không quá 20% số ô có tần số lý thuyết < 5 và không có ô nào < 1). Nếu vi phạm điều kiện này thì phải chuyển sang dùng kiểm định Fisher's exact. Do đó D là đáp án chuẩn nhất.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. tab cochuong phu, exact chi2: Dù chạy được cả hai kiểm định Fisher's exact và chi2 trong Stata, nhưng không hiển thị tần số lý thuyết (expect) nên người đọc không biết có thỏa mãn điều kiện để đọc kết quả chi2 hay phải đọc Fisher's exact. B. tab cochuong phu, rol chi2: Sai cú pháp vì gõ nhầm 'rol' thay vì 'row' (Stata sẽ báo lỗi option rol not allowed). C. tab cochuong phu, col chi2: Tuy chạy hợp lệ trong Stata để ra tỷ lệ cột và kiểm định chi2, nhưng không xuất tần số lý thuyết nên không kiểm tra được điều kiện áp dụng của kiểm định Khi bình phương.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_205",
      "num": 205,
      "part": "Phần IX",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 205 (ALC K121 • Câu 16). Cho bảng chéo giữa biến cochuong (hàng: khong, co) và biến phu (cột: khong, co). Con số 72,58% trong bảng có ý nghĩa gì?\n[Bảng chéo: Ô (khong, khong): Freq = 45, Row% = 97.83, Col% = 72.58, Cell% = 67.16; Ô (khong, co): 1 / 2.17 / 20.00 / 1.49; Ô (co, khong): 17 / 80.95 / 27.42 / 25.37; Ô (co, co): 4 / 19.05 / 80.00 / 5.97; Total cột: khong = 62, co = 5, Total = 67]",
      "options": [
        "A. Tỷ lệ không phù trong nhóm bệnh nhân không bị cổ chướng",
        "B. Tỷ lệ bị cổ chướng trong nhóm bệnh nhân phù",
        "C. Tỷ lệ không bị cổ chướng trong nhóm bệnh nhân không phù",
        "D. Tỷ lệ phù trong nhóm bệnh nhân không bị cổ chướng"
      ],
      "correct_idx": 2,
      "ans": "C. Tỷ lệ không bị cổ chướng trong nhóm bệnh nhân không phù",
      "hint": "Gợi ý: Quan sát ô giao giữa hàng cochuong = khong và cột phu = khong có 4 dòng: dòng 1 là tần số quan sát (45); dòng 2 là tỷ lệ hàng (45/46 = 97,83%, tổng ngang = 100%); dòng 3 là tỷ lệ cột (45/62 = 72,58%, tổng dọc = 100%…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuan sát ô giao giữa hàng cochuong = khong và cột phu = khong có 4 dòng: dòng 1 là tần số quan sát (45); dòng 2 là tỷ lệ hàng (45/46 = 97,83%, tổng ngang = 100%); dòng 3 là tỷ lệ cột (45/62 = 72,58%, tổng dọc = 100%); dòng 4 là tỷ lệ toàn bảng (45/67 = 67,16%). Vì 72,58% có mẫu số là 62 (tổng số bệnh nhân không phù) và tử số là 45 (số bệnh nhân không bị cổ chướng trong số đó), nên đây là tỷ lệ không bị cổ chướng trong nhóm bệnh nhân không phù.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. Tỷ lệ không phù trong nhóm bệnh nhân không bị cổ chướng: Sai vì đây là tỷ lệ theo hàng = 45/46 = 97,83%. B. Tỷ lệ bị cổ chướng trong nhóm bệnh nhân phù: Sai vì đây là tỷ lệ theo cột tại ô (co, co) = 4/5 = 80,00%. D. Tỷ lệ phù trong nhóm bệnh nhân không bị cổ chướng: Sai vì đây là tỷ lệ theo hàng tại ô (khong, co) = 1/46 = 2,17%.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": false,
      "trap_note": ""
    },
    {
      "id": "q_206",
      "num": 206,
      "part": "Phần IX",
      "topic": "Bảng Chéo 2×2 & Kiểm định Tỉ lệ (Chi-square, Fisher's exact, prtest, bitest)",
      "q": "Câu 206 (ALC K121 • Câu 17). Cho bảng chéo giữa giaidoan (hàng: giai doan a, giai doan b, giai doan c) và dangu (cột: sui, loet, tham nhie). Con số 33,33% trong bảng có ý nghĩa gì?\n[Bảng chéo: Ô (giai doan b, loet): Freq = 8, Col% = 33.33 (8/24). Tổng cột sui = 54 (100%), loet = 24 (100%), tham nhie = 2 (100%), Total = 80]",
      "options": [
        "A. Tỷ lệ bệnh nhân giai đoạn b có dạng u loét",
        "B. Tỷ lệ bị u loét của bệnh nhân giai đoạn b",
        "C. Tỷ lệ bệnh nhân u loét ở giai đoạn b",
        "D. Tỷ lệ bệnh nhân vừa ở giai đoạn b vừa có dạng u loét trong toàn bộ nghiên cứu"
      ],
      "correct_idx": 2,
      "ans": "C. Tỷ lệ bệnh nhân u loét ở giai đoạn b",
      "hint": "Gợi ý: Nhìn hàng Total ở cuối bảng thấy các cột sui, loet, tham nhie đều có tổng bằng 100,00%, chứng tỏ dòng thứ hai trong mỗi ô là tỷ lệ theo cột (col).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nNhìn hàng Total ở cuối bảng thấy các cột sui, loet, tham nhie đều có tổng bằng 100,00%, chứng tỏ dòng thứ hai trong mỗi ô là tỷ lệ theo cột (col). Tại ô (giai doan b, loet), ta có 8 / 24 = 33,33%, với mẫu số 24 là tổng số bệnh nhân có dạng u loét và tử số 8 là số người ở giai đoạn b trong nhóm đó. Do đó 33,33% là tỷ lệ bệnh nhân u loét ở giai đoạn b (hay tỷ lệ giai đoạn b trong nhóm bệnh nhân u loét).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. Tỷ lệ bệnh nhân giai đoạn b có dạng u loét: Sai vì cách diễn đạt này lấy mẫu số là nhóm bệnh nhân giai đoạn b (tỷ lệ hàng = 8/31 = 25,81%). B. Tỷ lệ bị u loét của bệnh nhân giai đoạn b: Sai vì đồng nghĩa với A (mẫu số là 31 bệnh nhân giai đoạn b, kết quả sẽ là 25,81%). D. Tỷ lệ bệnh nhân vừa ở giai đoạn b vừa có dạng u loét trong toàn bộ nghiên cứu: Sai vì đây là tỷ lệ toàn bảng (cell% = 8/80 = 10,00%).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nBổ sung phương án nhiễu D ('Tỷ lệ bệnh nhân vừa ở giai đoạn b vừa có dạng u loét trong toàn bộ nghiên cứu') cho đủ 4 lựa chọn vì đề gốc chỉ chép 3 đáp án A, B, C.",
      "is_trap": true,
      "trap_note": "Bổ sung phương án nhiễu D ('Tỷ lệ bệnh nhân vừa ở giai đoạn b vừa có dạng u loét trong toàn bộ nghiên cứu') cho đủ 4 lựa chọn vì đề gốc chỉ chép 3 đáp án A, B, C."
    },
    {
      "id": "q_207",
      "num": 207,
      "part": "Phần IX",
      "topic": "Kiểm định Trung bình & Phương sai (ttest 1 mẫu, 2 mẫu, ghép cặp & sdtest)",
      "q": "Câu 207 (ALC K121 • Câu 18). So sánh kích thước u ở bệnh nhân có dạng u sùi và u thâm nhiễm, kiểm định 1 phía, nhận xét nào sau đây đúng?\n[Variance ratio test: sui (N=54, Mean=6.861111, SE=0.3442694, SD=2.529853) vs tham nhi (N=2, Mean=8, SE=4, SD=5.656854); f=0.2000, df=(53, 1); Ha: ratio<1 Pr(F<f)=0.0296; Ha: ratio!=1 2*Pr(F<f)=0.0592; Ha: ratio>1 Pr(F>f)=0.9704.\nTwo-sample t test with equal variances: diff=-1.138889, t=-0.6032, df=54; Ha: diff<0 Pr(T<t)=0.2744; Ha: diff!=0 Pr(|T|>|t|)=0.5489; Ha: diff>0 Pr(T>t)=0.7256.\nTwo-sample t test with unequal variances: diff=-1.138889, t=-0.2837, df=1.01487; Ha: diff<0 Pr(T<t)=0.4117; Ha: diff!=0 Pr(|T|>|t|)=0.8235; Ha: diff>0 Pr(T>t)=0.5883]",
      "options": [
        "A. Kích thước u sùi không thật sự nhỏ hơn kích thước u thâm nhiễm với p=0,4117",
        "B. Kích thước u sùi không thật sự nhỏ hơn kích thước u thâm nhiễm với p=0,2744",
        "C. Kích thước trung bình của u sùi là 6.861111 ± 0,3442694",
        "D. Kích thước u sùi không thật sự nhỏ hơn kích thước u thâm nhiễm với p=0.5489"
      ],
      "correct_idx": 1,
      "ans": "B. Kích thước u sùi không thật sự nhỏ hơn kích thước u thâm nhiễm với p=0,2744",
      "hint": "Gợi ý: Quy trình đọc kết quả t-test 2 mẫu độc lập gồm 2 bước bắt buộc: Bước 1, kiểm tra tính đồng nhất phương sai ở bảng Variance ratio test bằng kiểm định 2 phía (Ha: ratio != 1) thấy 2*Pr(F < f) = 0,0592 > 0,05 → không b…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nQuy trình đọc kết quả t-test 2 mẫu độc lập gồm 2 bước bắt buộc: Bước 1, kiểm tra tính đồng nhất phương sai ở bảng Variance ratio test bằng kiểm định 2 phía (Ha: ratio != 1) thấy 2*Pr(F < f) = 0,0592 > 0,05 → không bác bỏ H0 → phương sai hai nhóm bằng nhau, do đó phải đọc kết quả ở bảng Two-sample t test with equal variances. Bước 2, vì trung bình u sùi (6,861111) nhỏ hơn u thâm nhiễm (8), hiệu diff = mean(sui) - mean(tham nhi) = -1,138889 < 0; xét kiểm định 1 phía tương ứng Ha: diff < 0 ở bảng equal variances có Pr(T < t) = 0,2744 > 0,05 → kích thước u sùi không thật sự nhỏ hơn kích thước u thâm nhiễm với p = 0,2744.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. Kích thước u sùi không thật sự nhỏ hơn kích thước u thâm nhiễm với p=0,4117: Sai vì p = 0,4117 lấy từ bảng unequal variances (chỉ dùng bảng này khi p của kiểm định phương sai 2 phía < 0,05, nhưng ở đây 0,0592 > 0,05; bẫy rất dễ mắc nếu nhìn nhầm sang Pr(F<f) = 0,0296 của kiểm định phương sai 1 phía). C. Kích thước trung bình của u sùi là 6.861111 ± 0,3442694: Sai vì 0,3442694 là sai số chuẩn (Std. Err.), còn độ lệch chuẩn đúng phải là Std. Dev. = 2,529853. D. Kích thước u sùi không thật sự nhỏ hơn kích thước u thâm nhiễm với p=0.5489: Sai vì p = 0,5489 là p-value của kiểm định 2 phía (Ha: diff != 0), dùng để kết luận 'không có sự khác biệt có ý nghĩa thống kê' chứ không dùng cho kiểm định 1 phía.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Giữ nguyên):\nGiữ nguyên nội dung và 4 phương án gốc.",
      "is_trap": true,
      "trap_note": "Giữ nguyên nội dung và 4 phương án gốc."
    },
    {
      "id": "q_208",
      "num": 208,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 208 (ALC K121 • Câu 19). Hiển thị họ tên (hoten) và tuổi (tuoi) của những bệnh nhân nữ (biến gioi: 0 = nữ, 1 = nam) từ 50 tuổi trở lên dùng lệnh nào sau đây?",
      "options": [
        "A. list hoten tuoi if gioi==1 & tuoi >=50",
        "B. list hoten tuoi if gioi==0 & tuoi >50",
        "C. list hoten tuoi if gioi==0 & tuoi<=50",
        "D. list hoten tuoi if gioi!=1 & tuoi>=50"
      ],
      "correct_idx": 3,
      "ans": "D. list hoten tuoi if gioi!=1 & tuoi>=50",
      "hint": "Gợi ý: Vì biến gioi chỉ gồm 2 giá trị (0: nữ, 1: nam), điều kiện chọn bệnh nhân nữ có thể viết là gioi==0 hoặc gioi!=1 (hoặc gioi~=1, nghĩa là khác nam).",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nVì biến gioi chỉ gồm 2 giá trị (0: nữ, 1: nam), điều kiện chọn bệnh nhân nữ có thể viết là gioi==0 hoặc gioi!=1 (hoặc gioi~=1, nghĩa là khác nam). Điều kiện 'từ 50 tuổi trở lên' bao gồm cả mốc 50 nên phải dùng toán tử >=50. Do đó list hoten tuoi if gioi!=1 & tuoi>=50 là đáp án chính xác (lưu ý nếu dữ liệu có giá trị khuyết missing thì nên thêm & gioi!=. hoặc viết trực tiếp gioi==0).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. list hoten tuoi if gioi==1 & tuoi >=50: Sai vì gioi==1 là lọc bệnh nhân nam, không phải nữ. B. list hoten tuoi if gioi==0 & tuoi >50: Sai vì dùng dấu >50 (trên 50 tuổi) sẽ bỏ sót các bệnh nhân đúng 50 tuổi. C. list hoten tuoi if gioi==0 & tuoi<=50: Sai vì dùng dấu <=50 là lọc bệnh nhân từ 50 tuổi trở xuống.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nSửa lỗi cú pháp toán tử so sánh khác ở đáp án D từ 'gioi=!1' thành 'gioi!=1' (trong Stata toán tử khác là != hoặc ~=, không phải =!).",
      "is_trap": true,
      "trap_note": "Sửa lỗi cú pháp toán tử so sánh khác ở đáp án D từ 'gioi=!1' thành 'gioi!=1' (trong Stata toán tử khác là != hoặc ~=, không phải =!)."
    },
    {
      "id": "q_209",
      "num": 209,
      "part": "Phần IX",
      "topic": "Toán tử, Điều kiện if/in & Quản lý Biến (gen/egen/recode/replace/list/count)",
      "q": "Câu 209 (ALC K121 • Câu 20). Để hiển thị họ tên (hoten) của các bệnh nhân có chỉ số hba1c trên 6 trong 50 bản ghi đầu tiên, dùng câu lệnh nào sau đây?",
      "options": [
        "A. list hoten in 1/50 if hbac1>6",
        "B. list hoten if hba1c>6 in f/50",
        "C. list hoten if hab1c>6, in 1/50",
        "D. list hoten if hba1c>6 in 1-50"
      ],
      "correct_idx": 1,
      "ans": "B. list hoten if hba1c>6 in f/50",
      "hint": "Gợi ý: Trong Stata, giới hạn phạm vi bản ghi bằng từ khóa in sử dụng dấu gạch chéo (/) giữa vị trí đầu và cuối; ký tự f (viết tắt của first) đại diện cho bản ghi số 1 nên 'in f/50' hoàn toàn tương đương với 'in 1/50' (tươn…",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nTrong Stata, giới hạn phạm vi bản ghi bằng từ khóa in sử dụng dấu gạch chéo (/) giữa vị trí đầu và cuối; ký tự f (viết tắt của first) đại diện cho bản ghi số 1 nên 'in f/50' hoàn toàn tương đương với 'in 1/50' (tương tự 'l' đại diện cho last - bản ghi cuối cùng). Cả if và in đều là các bộ lọc (qualifiers) nên không đặt dấu phẩy trước chúng. Câu lệnh list hoten if hba1c>6 in f/50 viết đúng cả tên biến hba1c lẫn cú pháp lọc.\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nA. list hoten in 1/50 if hbac1>6: Sai vì gõ sai tên biến là hbac1 thay vì hba1c (Stata sẽ báo lỗi variable hbac1 not found; lưu ý về mặt cú pháp thì trong Stata đặt 'in 1/50' trước hay sau 'if ...' đều chạy hợp lệ nếu viết đúng tên biến hba1c). C. list hoten if hab1c>6, in 1/50: Sai ở 2 điểm — gõ sai tên biến hab1c và đặt dấu phẩy trước từ khóa in (in là qualifier, không phải option nên không được đặt sau dấu phẩy). D. list hoten if hba1c>6 in 1-50: Sai cú pháp vì dùng dấu gạch ngang (-) thay vì dấu gạch chéo (/) trong mệnh đề in 1/50.\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nSửa lỗi chính tả tên biến ở đáp án B từ 'hab1c' thành 'hba1c' để tạo đáp án đúng duy nhất (giữ nguyên lỗi gõ sai tên biến 'hbac1' ở A và lỗi dấu phẩy/tên biến ở C), đồng thời bổ sung đáp án nhiễu D ('list hoten if hba1c>6 in 1-50') cho đủ 4 lựa chọn.",
      "is_trap": true,
      "trap_note": "Sửa lỗi chính tả tên biến ở đáp án B từ 'hab1c' thành 'hba1c' để tạo đáp án đúng duy nhất (giữ nguyên lỗi gõ sai tên biến 'hbac1' ở A và lỗi dấu phẩy/tên biến ở C), đồng thời bổ sung đáp án nhiễu D ('list hoten if hba1c>6 in 1-50') cho đủ 4 lựa chọn."
    },
    {
      "id": "q_210",
      "num": 210,
      "part": "Phần IX",
      "topic": "Tương quan & Hồi quy Tuyến tính (regress, R², hệ số & khoảng tin cậy)",
      "q": "Câu 210 (ALC K121 • Câu 21). Theo giáo trình Tin học ứng dụng (ĐHYHN), hai biến định lượng được kết luận có mối tương quan tuyến tính đồng biến có ý nghĩa thống kê (ở mức ý nghĩa α = 0,05) khi nào?",
      "options": [
        "A. Hệ số tương quan Pearson r > 0 và p < 0,05",
        "B. Hệ số tương quan Pearson r < 0 và p < 0,05",
        "C. Hệ số tương quan Pearson r > 0 và p > 0,05",
        "D. Hệ số tương quan Pearson r = 0 và p < 0,05"
      ],
      "correct_idx": 0,
      "ans": "A. Hệ số tương quan Pearson r > 0 và p < 0,05",
      "hint": "Gợi ý: Khi phân tích tương quan tuyến tính giữa hai biến định lượng trong Stata (bằng lệnh pwcorr x y, sig), hệ số tương quan Pearson r nhận giá trị từ -1 đến +1.",
      "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN):\nKhi phân tích tương quan tuyến tính giữa hai biến định lượng trong Stata (bằng lệnh pwcorr x y, sig), hệ số tương quan Pearson r nhận giá trị từ -1 đến +1. Dấu của r cho biết chiều tương quan: r > 0 biểu thị mối tương quan đồng biến (tương quan thuận: khi biến này tăng thì biến kia cũng có xu hướng tăng; trên đồ thị phân tán các điểm có xu hướng đi lên từ trái sang phải). Để khẳng định mối tương quan đồng biến này có ý nghĩa thống kê (bác bỏ giả thuyết H0: không có tương quan tuyến tính), cần giá trị p < 0,05. Mức độ chặt chẽ đánh giá theo |r|: < 0,3 (yếu), 0,3 đến < 0,5 (trung bình), 0,5 đến < 0,7 (khá chặt), ≥ 0,7 (rất chặt).\n\n🔍 PHÂN TÍCH CÁC PHƯƠNG ÁN KHÁC & KHI NÀO SẼ ĐÚNG:\nB. Hệ số tương quan Pearson r < 0 và p < 0,05: Sai vì r < 0 là mối tương quan nghịch biến (biến này tăng thì biến kia có xu hướng giảm), không phải đồng biến. C. Hệ số tương quan Pearson r > 0 và p > 0,05: Sai vì khi p > 0,05 thì chưa đủ bằng chứng bác bỏ H0, tức là mối tương quan quan sát được trong mẫu không có ý nghĩa thống kê trong quần thể. D. Hệ số tương quan Pearson r = 0 và p < 0,05: Sai về bản chất thống kê vì r = 0 nghĩa là không có tương quan tuyến tính (khi r = 0 thì p luôn bằng 1, không thể nhỏ hơn 0,05).\n\n🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU TÀI LIỆU GỐC (Đã sửa/Bổ sung):\nChuyển hóa câu ghi chú mở gốc ('Xem lại bài tương quan trong SGL, khi nào là mối tương quan đồng biến.') thành câu hỏi trắc nghiệm 4 đáp án chuẩn giáo trình Tin học ứng dụng ĐHYHN về hệ số tương quan Pearson r và ý nghĩa thống kê p.",
      "is_trap": true,
      "trap_note": "Chuyển hóa câu ghi chú mở gốc ('Xem lại bài tương quan trong SGL, khi nào là mối tương quan đồng biến.') thành câu hỏi trắc nghiệm 4 đáp án chuẩn giáo trình Tin học ứng dụng ĐHYHN về hệ số tương quan Pearson r và ý nghĩa thống kê p."
    }
  ]
};
