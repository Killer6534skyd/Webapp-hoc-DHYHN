/**
 * Học phần: Tin học ứng dụng — Thống kê Stata (Y3)
 * Số câu hỏi: 83 (1 Chùm bảng Stata • 5 Phần tài liệu ĐHYHN)
 */
COURSE_BANKS_DATA['tin_hoc_ung_dung_y3'] = {
  "id": "tin_hoc_ung_dung_y3",
  "year": "Y3",
  "yearLabel": "Năm thứ 3 (Y3 - Tin học Ứng dụng & Thống kê Y sinh)",
  "badgeColor": "sky",
  "icon": "💻",
  "shortName": "Tin học ứng dụng (Stata)",
  "subjectName": "Hệ Thống Ôn Tập Tin Học Ứng Dụng — Thống Kê Stata (Năm Y3)",
  "subtitle": "Cú pháp Stata • Thống kê Mô tả, Phân bố Chuẩn • Chi-square, Fisher's exact, prtest/bitest • t-test, sdtest & Hồi quy Tuyến tính (6 Bộ Tài liệu ĐHYHN — 83 Câu Chuẩn Hóa - Phiên bản 2.4.2)",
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
    "Phần VI"
  ],
  "partNames": {
    "Phần I": "Phần I: Đề PDF & Rv-THUD.pdf (12 câu)",
    "Phần II": "Phần II: Review Rv-THUD.docx (14 câu)",
    "Phần III": "Phần III: Review K118 Đội Máu (17 câu)",
    "Phần IV": "Phần IV: Review K118 ISSR (15 câu)",
    "Phần V": "Phần V: Review K119 ISSR (25 câu)",
    "Phần VI": "Phần VI: Câu hỏi Tự biên soạn / Bổ sung"
  },
  "partTitleMap": {
    "Phần I": "PHẦN I: ĐỀ TIN HỌC ỨNG DỤNG & RV-THUD (ĐỐI CHIẾU 2 BẢN PDF — 12 CÂU)",
    "Phần II": "PHẦN II: REVIEW TIN HỌC ỨNG DỤNG (RV-THUD.DOCX — 14 CÂU)",
    "Phần III": "PHẦN III: REVIEW TIN HỌC ỨNG DỤNG K118 — ĐỘI MÁU (17 CÂU)",
    "Phần IV": "PHẦN IV: REVIEW TIN HỌC ỨNG DỤNG K118 — ISSR (15 CÂU)",
    "Phần V": "PHẦN V: REVIEW TIN HỌC ỨNG DỤNG K119 — ISSR (25 CÂU)",
    "Phần VI": "PHẦN VI: CÂU HỎI TỰ BIÊN SOẠN & BỔ SUNG"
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
    }
  ]
};
