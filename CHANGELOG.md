# Changelog

Tất cả những thay đổi đáng chú ý của dự án **Hệ Thống Ôn Tập Y Khoa Đa Học Phần ĐHYHN (Y1–Y6)** sẽ được ghi nhận tại đây.

## [v2.5.7] - 2026-12-25

### 🧠 Bổ Sung Toàn Bộ 4 Bộ Đề 37HMU Module S2.8 Thần Kinh – Hành Vi (Y3): +346 Câu Hỏi & 26 Hình Ảnh Gốc (`875 → 1.221 Câu`, `45 → 69 Case`)
- **Nạp mới toàn bộ 4 bộ đề 37HMU chuẩn hóa ĐHYHN** từ `Tong_Hop_Giai_Chi_Tiet_7_Tai_Lieu_37HMU_S28_DHYHN.xlsx` vào [`data/courses/s28_than_kinh_hanh_vi.js`](data/courses/s28_than_kinh_hanh_vi.js) (`#876`–`#1.221`), nâng tổng quy mô toàn hệ thống lên **22 Học phần • 6.242 Câu hỏi • 392 Chùm Case**:
  - `Phần XIV`: **K117 37HMU** (`81` câu, `#876`–`#956`, `6` chùm Case).
  - `Phần XV`: **K119 37HMU** (`77` câu, `#957`–`#1.033`, `6` chùm Case).
  - `Phần XVI`: **K120 37HMU** (`100` câu, `#1.034`–`#1.133`, `7` chùm Case).
  - `Phần XVII`: **K121 37HMU** (`88` câu, `#1.134`–`#1.221`, `5` chùm Case) và chuyển phần trống tự biên soạn sang `Phần XVIII`.
  - Đối chiếu chống trùng lặp: 2 sheet PDF tham chiếu (`5_K120_S28_PDF` và `6_K121_S28_PDF`) đã được tích hợp đầy đủ ở `Phần X` & `Phần XI` từ v2.5.6 nên không nạp trùng.
- **Giữ nguyên 100% hình ảnh gốc & nâng cấp ảnh PDF sắc nét:**
  - Nhúng nguyên bản **26 hình ảnh gốc** (MRI cột sống T1W/T2W, MRI sọ não DWI/T2W, MRA 3D-TOF đa giác Willis, CTV/MRV xoang tĩnh mạch, CT bản lề sọ cổ, sơ đồ cắt ngang tủy sống `1–11`, sơ đồ dẫn truyền thị giác, ảnh khám vận nhãn 3 tư thế, ảnh slide & sách dịch tễ ĐHYHN) vào đầy đủ **39 câu hỏi trực quan mới** (base64 PNG offline-ready).
  - Nâng cấp thêm **3 ảnh PDF gốc** sắc nét hơn (`k120-001.png`, `k120-002.png`, `k120-006.png`) cho các câu tương ứng ở `Phần X` (`q_582`, `q_597`, `q_631`).
- **Chuẩn hóa chuyên môn & bảo toàn dữ liệu theo [`STANDARDS_GUIDE.md`](STANDARDS_GUIDE.md):**
  - Nhóm chuẩn **24 chùm Case lâm sàng mới** (`clusters` + `stem_id`) với giải thích tách riêng hoàn toàn cho từng tiểu câu (Jaccard `< 0,45`), không rò rỉ đáp án, phân tích chi tiết từng phương án đúng/sai và mẹo ghi nhớ ĐHYHN.
  - Làm sạch toàn bộ ghi chú hậu trường trong thân câu hỏi/phương án (`K119 Câu 39`, `K119 Case 3 Câu 65`, `K120 Giải phẫu Câu 27.4`), gắn thẻ đính chính `is_trap: true` + `trap_note` cho các câu bẫy/lỗi đề gốc (`K117 #9, #27`, `K119 Case 2 #62, Case 3 #65, Case 6 #71`, `K120 #27.4`, `K121 #5, #56, #77`).
  - Bảo toàn 100% `id`, `num` cũ (`q_1`–`q_875`) và `storageNamespace`; cập nhật đồng bộ `index.html`, `sw.js`, `package.json`, `README.md`, `js/analytics.js`, `assets/banner-v250.svg`.

---

## [v2.5.6] - 2026-12-20

### 🧠 Mở Rộng Học Phần S2.8 Thần Kinh – Hành Vi (Y3): +463 Câu Hỏi & Bảo Toàn Toàn Bộ 20 Hình Ảnh CĐHA / Giải Phẫu (`412 → 875 Câu`, `12 → 45 Case`)
- **Nạp mới 6 bộ đề chuẩn hóa ĐHYHN** từ `Tong_Hop_Giai_Chi_Tiet_10_Tai_Lieu_Module_S28_DHYHN.xlsx` nối tiếp vào [`data/courses/s28_than_kinh_hanh_vi.js`](data/courses/s28_than_kinh_hanh_vi.js) (`#413`–`#875`), nâng tổng quy mô toàn hệ thống lên **22 Học phần • 5.896 Câu hỏi • 368 Chùm Case**:
  - `Phần VIII`: **EC-2425 Review S2.8** (`96` câu, `#413`–`#508`, `6` chùm Case).
  - `Phần IX`: **K119 ALC Chữa** (`69` câu, `#509`–`#577`, `4` chùm Case).
  - `Phần X`: **K120 S2.8** (`86` câu thực, `#578`–`#663`, `7` chùm Case — bỏ 3 số khuyết `#54, #69, #70` trong đề gốc).
  - `Phần XI`: **K121 S2.8** (`52` câu, `#664`–`#715`, `4` chùm Case).
  - `Phần XII`: **K119 Review Độc lập** (`90` câu, `#716`–`#805`, `9` chùm Case).
  - `Phần XIII`: **K118 37HMU** (`70` câu thực, `#806`–`#875`, `3` chùm Case — bỏ mục `#25` bị để trống trong đề gốc) và chuyển phần trống tự biên soạn sang `Phần XIV`.
  - Đối chiếu chống trùng lặp: các bộ `K118_SVTN`, `K118_DOIMAU`, `SVTN-1..48` và `K117_ISSR_EXTRA` đã có từ `Phần IV`, `Phần V`, `Phần VII` không bị nạp trùng.
- **Bảo toàn & nhúng nguyên bản 20 hình ảnh gốc (JPEG/PNG base64 offline-ready):**
  - Nhúng đầy đủ ảnh MRA đa giác Willis (`M1 MCA`), CLVT cột sống cổ cửa sổ xương, MRI C6 Brown-Séquard, MRI T2W sagittal cột sống thắt lưng, MRI T2W axial não thất III, MRI DWI/T2W nhồi máu MCA trái, sơ đồ cắt ngang tủy sống (`A–K` và `1–11`), sơ đồ dẫn truyền thị giác `A–E`, sơ đồ mạch đốt sống–thân nền tư thế Towne (`1–6`) và ảnh khám vận nhãn 3 hướng (`liệt dây VI trái`) vào **53 câu hỏi có hình ảnh** (gồm **39 câu mới** và **14 câu tương ứng tại `Phần V` & `Phần VII`** như `q_251`–`q_254`, `q_278`–`q_279`, `q_286`, `q_335`, `q_358`–`q_361`, `q_385`, `q_392`).
- **Chuẩn hóa y khoa & dữ liệu theo [`STANDARDS_GUIDE.md`](STANDARDS_GUIDE.md):**
  - Hoàn thiện đủ 4 phương án A–D chuẩn giáo trình ĐHYHN cho toàn bộ câu khuyết phương án (`K119_ALC`, `K120_S28 #80`, `K121_S28 #17, #36, #56, #59`), sửa lỗi OCR (`parkínon` → `Parkinson`) và đính chính các câu bẫy đáp án gốc (`is_trap: true` + `trap_note`, gồm `K119_ALC #5, #18, #19, #54.1, #57` cùng các câu bẫy đổi đáp án ĐHYHN ở `EC2425`, `K120`, `K121`, `K119_90Q`, `K118_37HMU`).
  - Nhóm chuẩn **33 chùm Case lâm sàng mới** (`clusters` + `stem_id`) với giải thích tách riêng hoàn toàn cho từng tiểu câu và phân tích đầy đủ từng phương án sai.
  - Bảo toàn 100% `id`, `num` cũ (`q_1`–`q_412`) và `storageNamespace`; cập nhật đồng bộ `index.html`, `sw.js`, `package.json`, `README.md`, `js/analytics.js`, `assets/banner-v250.svg`.

---

## [v2.5.5] - 2026-12-20

### 🧩 Tách Riêng Giải Thích Câu Hỏi Thân Chung, Làm Sạch Đáp Án & Sửa Dính Chữ Toàn Hệ Thống (1.802 Câu Hỏi / 21 Học Phần)
- **Tách riêng hoàn toàn đáp án và giải thích của từng tiểu câu trong chùm thân chung (`stem_id`):**
  - Gỡ toàn bộ giải thích dùng chung (`_e` / `_sharedExps`) và viết lại giải thích độc lập cho từng câu con trên **hơn 205 chùm Case thân chung (> 600 tiểu câu)** tại 17 học phần (`s312_3_di_ung`, `s312_6_tmh`, `s312_2_lao`, `s312_4_da_lieu`, `s39_yhct`, `s311_csskbd`, `s312_1_phcn`, `s211_sinh_duc_sinh_san`, `s36_gmhs_hscc`, `s37_s38_ung_thu`, `s28_than_kinh_hanh_vi`, `s312_8_ptthtm`, `s312_7_rhm`, `s22_ntmd`, `s312_5_mat`, `s310_truyen_nhiem`, `s38_tam_than`).
  - Mỗi tiểu câu chỉ hiển thị **đúng đáp án và giải thích của riêng câu đó** (không còn lẫn đáp án/giải thích các câu cùng chùm; độ tương đồng Jaccard giữa mọi cặp câu cùng chùm `< 0,45`).
- **Gỡ giải thích thêm & ghi chú trong dòng đáp án (`q.ans`) và phương án (`q.options`):**
  - Chuẩn hóa **100% `q.ans === q.options[q.correct_idx]`** trên toàn bộ **5.433/5.433 câu hỏi** (cả ở dữ liệu gốc và khóa cứng trong [`sanitizeSingleQuestionAnswer`](data/courses-bootstrap.js)).
  - Làm sạch **> 300 phương án lựa chọn** bị dính giải thích phụ trong ngoặc, ghi chú sinh viên (`(chắc là cái này)`, `(đề khác: ...)`, `C. blabla`, `là HOÀN TOÀN CHÍNH XÁC`), phương án 1 chữ cái (`A. A`/`B. B`/`C. C`/`D. D`), phương án dính nhiều lựa chọn (`A. 6H B. 3HR...`) và các phương án nhiễu bị chép nhầm; mọi chi tiết chuyên môn đều được chuyển gọn vào `q.exp`.
  - **Đính chính thêm 18 khóa đáp án sai (`correct_idx`)** theo giáo trình ĐHYHN & Bộ Y tế (`s12:q_362`, `s39:q_73`, `s311:q_124`, `s312_1:q_8,q_9,q_23,q_28`, `s312_3:q_12,q_15,q_81,q_132`, `s312_4:q_3,q_137`, `s312_6:q_80`, `s312_7:q_22,q_61,q_62`, `s312_8:q_84`) và tái cấu trúc chuẩn 4 câu `s312_1:q_16–q_19`.
- **Sửa triệt để lỗi dính chữ & ký tự OCR:** Tách toàn bộ cụm từ tiếng Việt bị dính chữ (`TPTnướctiểu`, `Côngthứcmáu`, `NằmgiườngbộtTalc`, `Đặcđiểmtổnthương`, `Xơcứngbìhệthống`, `NhữngCoenzym`, `giảiép`, `tạngvà`, `CNXHkhông`, `chứngMendelson`, `DƯỠNGẨM`...), lỗi thiếu khoảng trắng sau dấu câu và các ký tự OCR ngoại lai lẫn trong văn bản.
- **Bảo toàn 100%** `id`, `num`, tổng số câu và `storageNamespace` (không ảnh hưởng tiến độ ôn tập / SRS trong `localStorage`). Bundle đơn file gọn hơn (`15,99 MB → 14,81 MB`).

### 🛡️ Nâng Cấp Bộ Kiểm Định Tự Động ([`scripts/validate-project.js`](scripts/validate-project.js))
- Bắt buộc `q.ans === q.options[q.correct_idx]` trên toàn bộ 5.433 câu hỏi.
- Cấm mọi cặp câu cùng `stem_id` dùng chung/trùng lặp giải thích (`Jaccard ≥ 0,45`) hoặc gộp nhiều tiêu đề `Câu/Ý`.
- Chặn tự động từ tiếng Việt dính chữ (`V+C+V`), phương án dính nhiều lựa chọn (`B. 3HR...`) và ghi chú phụ trong phương án.

---

## [v2.5.4] - 2026-12-19

### 🩺 Tổng Rà Soát & Chuẩn Hóa Chất Lượng Y Khoa Toàn Hệ Thống (617 Câu Hỏi / 20 Học Phần)
- **Xử lý triệt để lỗi rò rỉ đáp án, ghi chú hiệu đính và nội dung meta trong câu hỏi & phương án** trên toàn bộ **22 học phần (5.433 câu hỏi)**:
  - **[`s28_than_kinh_hanh_vi.js`](data/courses/s28_than_kinh_hanh_vi.js) (`282/412` câu):** Khắc phục toàn bộ lỗi hiển thị rò rỉ đáp án/hướng dẫn (toàn bộ 50 câu Phần III như `#139`, `#142` và các phần I, II, IV, V, VI, VII), tách giải thích gộp Case, chuẩn hóa các sai sót chuyên môn và đưa **412/412 câu về chuẩn 4 phương án A–D**.
  - **[`s12_nguyen_tu_phan_tu_te_bao.js`](data/courses/s12_nguyen_tu_phan_tu_te_bao.js) (`160/1.156` câu):** Chuyển đổi toàn bộ **157 câu** dạng ≤ 2 phương án / placeholder tự luận (gồm các bài tập Hóa đại cương ISSR và các mục kiểm định trọng tâm Lec 8–19) sang trắc nghiệm 4 phương án A–D có kiểm chứng tính toán và gỡ toàn bộ đáp án lộ / nhãn hiệu đính (`q_103`, `q_194`, `q_679`).
  - **[`s211_sinh_duc_sinh_san.js`](data/courses/s211_sinh_duc_sinh_san.js) (`57/288` câu):** Chuyển đổi 51 câu ≤ 2 phương án / placeholder tự luận và làm sạch 6 câu lỗi ghi chú sinh viên (`q_11`, `q_72`, `q_84`, `q_192`, `q_199`, `q_283`).
  - **[`s22_ntmd.js`](data/courses/s22_ntmd.js) (`50/429` câu):** Gỡ toàn bộ nhãn `[Bổ sung: ...]` ở 37 câu, làm sạch ghi chú trong đề/phương án (`q_153`, `q_224`, `q_315`, `q_361`, `q_404`, `q_419`...) và tách 2 phương án trùng nhiệt độ ở `q_361`.
  - **[`s37_s38_ung_thu.js`](data/courses/s37_s38_ung_thu.js) (`25/344` câu):** Bổ sung đủ 4 phương án cho các câu thiếu, thay thế các phương án ghi chú sinh viên (`q_288`, `q_289`) và gỡ các ngoặc hướng dẫn lộ cách chọn (`q_68`, `q_78`, `q_83`, `q_151`, `q_220`, `q_269`).
  - **15 học phần còn lại (`43` câu):** Chuẩn hóa câu ≤ 2 phương án và gỡ toàn bộ rò rỉ đáp án/ghi chú ở `s310_truyen_nhiem`, `s312_6_tmh`, `s312_7_rhm`, `s311_csskbd`, `nckh3_y5`, `s312_1_phcn`, `s312_3_di_ung`, `s312_8_ptthtm`, `s36_gmhs_hscc`, `s312_4_da_lieu`, `s312_5_mat`, `cnxhkh_y3`, `s312_2_lao`, `s38_tam_than`, `s39_yhct`.
- **Kiểm định & đính chính chuyên môn y khoa theo giáo trình ĐHYHN:**
  - Chỉnh lại khóa đáp án sai ở `s312_6_tmh` (`q_53`: `3 → 2`), `s36_gmhs_hscc` (`q_27`: `0 → 1`), và đính chính các bẫy hóa sinh/di truyền/sinh học tế bào trọng tâm (vị trí `Arginase` tại gan, chì ức chế `ALA dehydratase` & `ferrochelatase`, `urobilinogen` nước tiểu tăng trong vàng da trước gan, `5'GU` cho nối / `3'AG` nhận nối, thứ tự khuếch tán qua màng `O₂ > CO₂ > ethanol > urea > glycerol`, cân bằng `G1P ⇄ G6P`...).
  - Bảo toàn 100% `id`, `num`, tổng số câu và `storageNamespace` để không mất tiến độ ôn tập / SRS của người dùng.
  - Mọi câu được chỉnh sửa/bổ sung đều có giải thích chi tiết: lý do đáp án đúng, lý do từng phương án sai bị loại và trường hợp nào phương án đó sẽ đúng.

### 🛡️ Nâng Cấp Bộ Kiểm Định Tự Động ([`scripts/validate-project.js`](scripts/validate-project.js))
- Cấm tuyệt đối câu hỏi có `≤ 2` phương án không phải Đúng/Sai hợp lệ (**0** câu placeholder tự luận còn sót trên toàn hệ thống).
- Mở rộng bộ lọc `STEM_META_LEAK_RE` và `OPT_META_LEAK_RE` chặn vĩnh viễn nhãn `[Bổ sung:]`, `[Hiệu đính...]`, `→ CHỌN`, `=> loại`, `Đáp án:` trong đề và ghi chú sinh viên lẫn vào câu hỏi/phương án.

---

## [v2.5.3] - 2026-12-15

### 🏛️ Thêm Mới Học Phần Chủ Nghĩa Xã Hội Khoa Học — CNXHKH (Năm Y3 • +518 Câu)
- **Tạo mới học phần thứ 22 ([`data/courses/cnxhkh_y3.js`](data/courses/cnxhkh_y3.js))**, nâng tổng quy mô hệ thống lên **22 Học phần • 5.433 Câu hỏi • 335 Case**:
  - Tổng hợp trọn vẹn **518 câu hỏi** từ 7 tài liệu ôn thi ĐHYHN chia thành 7 phần (`Phần I`: Word-ngũ 27 câu; `Phần II`: Test CNXH Chương 1–12 & Tại chức YHN 2010 110 câu; `Phần III`: Review Phân hiệu ĐHYHN 62 câu; `Phần IV`: Review CNXH K118 37HMU 41 câu; `Phần V`: Ngân hàng 215 câu Bộ GD&ĐT; `Phần VI`: Review RHM 2021 33 câu; `Phần VII`: Review Phạm Hoàng Hà 30 câu) và 8 chủ đề chuẩn Giáo trình.
  - Chuẩn hóa **29 câu bẫy/hiệu đính (`is_trap: true` + `trap_note`)** gồm 17 câu đảo đáp án sai từ tài liệu gốc (như Cương lĩnh 1991 → 2011 ở `#215-110`, số lượng tôn giáo, tác phẩm kinh điển) và 12 câu đính chính thuật ngữ/cập nhật số liệu; xử lý gọn 2 câu Đúng/Sai (`2` phương án `A/B`) và nhúng ảnh gốc Câu 23 Word-ngũ vào `q_23`.
- **Cập nhật đồng bộ:** Course Hub năm **Y3 (`4 → 5` môn)**, TopBar, bộ kiểm định [`scripts/validate-project.js`](scripts/validate-project.js), PWA [`sw.js`](sw.js) và tài liệu dự án sang **`v2.5.3`**.

---

## [v2.5.2] - 2026-12-11

### 💻 Mở rộng Học phần Tin học Ứng dụng — Thống kê Stata (Năm Y3): +13 Câu Review K120 Đội SVTN (`210 → 223 Câu`)
- **Nạp mới Phần X (`#211`–`#223`):** `Phần X: Review K120 Đội SVTN (13 câu)` (chuyển phần trống tự biên soạn sang `Phần XI`), nâng tổng số câu toàn hệ thống lên **21 Học phần • 4.915 Câu hỏi • 335 Case**.
- **Đính kèm đầy đủ 2 ảnh chụp màn hình Stata gốc (`image1.png`, `image2.png`):**
  - `#219` (Câu 9): Bảng kết quả `tabstat chld0 chld30 chld40 chld60` (kèm bảng text chuẩn hóa).
  - `#220` (Câu 10): Bảng kết quả `tab thuocla, sum(bc)` (kèm bảng text chuẩn hóa).
- **Bảo toàn & chuẩn hóa các câu bẫy/đính chính đề gốc (`is_trap: true` + `trap_note`):** Vá thiếu `if` ở `#214`, đính chính đáp án PDF gốc từ **C → A** ở `#216` (`|` vs `&`), **A → D** ở `#219` (`p50` là Median, không phải Mode), **A → C** ở `#222` (xác suất điều kiện `if ggt > 0.5`), và hiệu đính lệnh `prtest hutthuocla, by(gioi)` ở `#223`.

### 📘 Bộ Tiêu chuẩn & Cẩm nang Duy trì Toàn Hệ thống ([`STANDARDS_GUIDE.md`](STANDARDS_GUIDE.md))
- Thiết lập tài liệu chuẩn mực duy nhất quy định nguyên tắc **không chế/bịa kiến thức y khoa**, quy chuẩn Schema JSON / Câu hỏi thân chung không rò rỉ, bản đồ 15 module JS, quy trình SOP và checklist kiểm định dành cho AI & người duy trì dự án.
- Bổ sung kiểm tra tự động chống trùng `storageNamespace`, trùng `q.id`/`q.num`, tham chiếu `clusters` và đồng bộ nhãn số câu trên TopBar trong [`scripts/validate-project.js`](scripts/validate-project.js); nâng cấp [`importQuestionsArray`](js/question-manager.js) giữ nguyên `media` và `stem_id`.

---

## [v2.5.1] - 2026-12-11

### 🧠 Mở rộng Học phần S3.8 Tâm thần học (Y5): +47 Câu Review Đợt 1 YK2 K120 (`221 → 268 Câu`, `33 → 38 Case`)
- **Nạp mới Phần VII** (`#222`–`#268`, nâng toàn bộ kho câu hỏi lên **21 Học phần • 4.902 Câu • 335 Case Lâm sàng**):
  - Nguồn **Tâm thần học Đợt 1 YK2 K120** (HMU English Club, LEC 1–LEC 11): Rối loạn nhận thức & Tâm thần người cao tuổi, Rối loạn giấc ngủ, Stress, Rối loạn cảm xúc, Rối loạn tình dục, Tâm thần trẻ em, Nghiện chất, Rối loạn ăn uống, Loạn thần, Rối loạn hành vi.
  - Tạo **5 chùm Case lâm sàng** mới (`case_s38_tam_than_d1_01` đến `case_s38_tam_than_d1_05`) kèm đầy đủ giải thích đáp án đúng và phân tích lý do sai của cả 3 phương án nhiễu theo Giáo trình ĐHYHN & ICD-10 / DSM-5.

### 🛡️ Sửa Triệt Để Lỗi Rò Rỉ Đáp Án & Giải Thích Gộp Trên Câu Hỏi Thân Chung ( Toàn Hệ Thống )
- **Xử lý dứt điểm lỗi hiển thị ở `#107`, `#110` và 46 câu thân chung thuộc 19 Case của [`data/courses/s38_tam_than.js`](data/courses/s38_tam_than.js):** Tách riêng từng đáp án (`ans`), từng phần giải thích chuyên môn (`exp`), sửa các phương án dính/nhiễu chéo (`#99`, `#109`, `#111`, `#113`, `#114`, `#133`) và bổ sung phân tích đầy đủ từng phương án sai cho mỗi tiểu câu.
- **Quét & làm sạch toàn bộ 16 học phần có Case thân chung khác:** Gỡ bỏ hoàn toàn **639 câu** từng chứa chuỗi `(Tổng hợp Case ...)` hoặc danh sách đáp án gộp bằng dấu `|` trong `ans`, tách gọn **515 câu** bị đổ giải thích nhiều tiểu câu, và làm sạch **38 phương án** bị dính nội dung câu hỏi kế tiếp ở `s311_csskbd`, `s312_1_phcn`, `s312_2_lao`, `s312_4_da_lieu`, `s312_8_ptthtm`.
- **Chặn tái diễn tự động ở cả 2 lớp:**
  - Bộ kiểm định [`scripts/validate-project.js`](scripts/validate-project.js) chặn cứng rò rỉ đáp án Case, giải thích gộp tiểu câu, phương án dính câu hỏi kế tiếp và kiểm tra đầy đủ phân tích phương án sai trên câu thân chung Tâm thần.
  - Bộ lọc runtime [`sanitizeSingleQuestionAnswer`](data/courses-bootstrap.js) bảo vệ dữ liệu khi nạp học phần và khi nhập JSON thủ công trong [`js/question-manager.js`](js/question-manager.js).

### 🎨 Giao diện Giới thiệu & Tài liệu Dự án Mới
- Viết lại hoàn chỉnh [`README.md`](README.md) và tab **Giới thiệu & Hướng dẫn** (`#view-guide` trong [`index.html`](index.html)) với banner vector [`assets/banner-v250.svg`](assets/banner-v250.svg), thẻ đối tượng người học, lộ trình 4 bước tương tác và bộ sưu tập chạm đổi nhanh 8 hình nền Mây Trời.

---

## [v2.5.0] - 2026-12-11

### 🎨 Kho Giao diện Đa sắc (10 Theme) & 8 Hình nền Mây Trời Mộng Mơ ([`js/theme-studio.js`](js/theme-studio.js))
- **10 Bảng màu Giao diện Sáng / Ấm / Botanical / Pastel / Tối** (tinh chỉnh từ bộ Color Palette xu hướng & mây trời):
  - **Sáng & Bảo vệ mắt:** *☀️ Sáng Chuẩn Y khoa*, *📜 Giấy Ấm (Warm Sepia)*, *🍵 Xanh Matcha Rừng*, *🌿 Lá Xô Thơm (Sage)*, *🌸 Thạch Anh Hồng (Rose Quartz)*, *☁️ Mây Trời Pastel (Lilac Sky)*.
  - **Tối dịu mắt ban đêm:** *🌙 Tối Đêm (Slate Dark)*, *🌌 Cực Quang Biển Sâu (Aurora Dark)*, *🍇 Hoàng Hôn Tím Đậm (Twilight Berry Dark)*, *🌠 Đêm Sao Mộng Mơ (Starry Night)*.
- **8 Hình nền Mây Trời Mộng Mơ (`assets/themes/*.jpg`):** *Mây Trời Xanh*, *Mây Tím Pastel*, *Bình Minh Ấm*, *Hoàng Hôn Hồng*, *Cá Voi Mây Chiều*, *Đêm Sao Ngọc*, *Trăng Đêm Mộng Mơ*, *Trăng Vàng Đêm Sao* — hiệu ứng kính mờ (`backdrop-filter: blur`), thanh chỉnh độ rõ nền `12%–65%`, **8 gói phối sẵn 1 chạm**, anti-FOUC chống nháy sáng khi tải trang và cache offline qua Service Worker.
- **Chế độ Một tay trên Điện thoại (One-Handed Thumb Mode):** Phóng to nút lựa chọn và thao tác chính vừa tầm ngón cái khi học trên màn hình dọc.

### 📚 30 Tính năng Y khoa Chuyên sâu & Ôn thi Thực chiến ([`js/study-advanced.js`](js/study-advanced.js), [`js/exam-analytics-pro.js`](js/exam-analytics-pro.js))
- **Ôn tập, Đọc Case & Luyện Phản xạ:**
  1. **Chia đôi màn hình cho Case Lâm sàng dài (`🪟 Chia đôi Case`):** Ghim bệnh sử cố định bên trái, các tiểu câu bên phải trên màn hình rộng.
  2. **Chế độ Từng câu tập trung (`🎯 Từng câu`):** Hiển thị 1 câu/màn hình kèm thanh tiến trình và điều hướng `←/→`, `J/K`.
  3. **Đối chiếu Câu hỏi Biến thể (`🔁 X biến thể`):** Tự phát hiện các câu cùng kiến thức xuyên các phần/đợt thi và mở hộp thoại đối chiếu cạnh nhau.
  4. **Lọc Đa Điều kiện & Lưu Bộ lọc Nhanh (`🎛️ Lọc nâng cao`):** Ghép nhiều Phần & Chủ đề cùng lúc, lưu Preset 1 chạm.
  5. **Chip lọc theo Khóa / Nguồn đề (`K117..K124`, `37HMU`, `EC`, `ISSR`, `ALC`, `Phân hiệu`).**
  6. **Tự gõ Đáp án Free-Recall (`⌨️ Tự gõ`):** Gõ trước đáp án/chẩn đoán để hệ thống chấm % khớp từ khóa trước khi mở A/B/C/D (luyện vấn đáp / OSCE).
  7. **Mở khóa Case từng bước (`🔒 Mở Case từng bước`):** Hoàn thành câu trước mới mở khóa bước tiếp theo trong cùng Case.
  8. **Luyện Phản xạ Đúng / Sai (`⚖️ Đúng/Sai`):** Chuyển đổi câu trắc nghiệm 4 đáp án thành bài tập nhận định Đúng/Sai độc lập.
  9. **Từ điển & Tooltip Viết tắt Y khoa Tự động (`📖 Viết tắt` / `📚 Từ điển`):** 75+ thuật ngữ viết tắt ĐHYHN hiển thị tooltip ngay trên đề & giải thích.
  10. **Chế độ Sinh tồn / Marathon Streak (`🔥 Sinh tồn`):** 3 mạng (`♥♥♥`), giới hạn `30s / 45s / ♾️`, lưu kỷ lục chuỗi đúng theo từng môn.
  11. **Nghe Đọc Tự động Tai nghe (`🎧 Tự nhẩm 5s`):** Đọc đề → đếm ngược 5 giây im lặng để tự nhẩm → đọc đáp án & giải thích → tự chuyển câu.
  12. **Tạo Mã QR Thuần JS (`#13`) & Chia sẻ Gói Câu hỏi Tuyển chọn (`📦 Gói câu hỏi` / `#pack=...`).**
- **Thi thử Thực chiến, Dược lý Lâm sàng & Phân tích Sâu:**
  13. **Chế độ Gia sư trong Thi thử (`🎓 Tutor Mode`):** Chấm Đúng/Sai & hiện giải thích ngay từng câu trong khi vẫn giữ đồng hồ và lưu phiên.
  14. **Bôi vàng Dữ kiện Lâm sàng (`🖍️ Bôi vàng đề`):** Đánh dấu trực tiếp các từ khóa quan trọng trên thân câu hỏi khi đang làm bài thi.
  15. **Khóa câu đã qua (`🔒`) & Chia Block đề dài (`15 / 25 / 40 câu / Block`).**
  16. **So sánh Phong độ Giữa Các Lần Thi** & **Phát hiện Đọc ẩu (`< 5s` mà Sai) vs Đắn đo lâu (`≥ 60s`).**
  17. **Mở rộng Ngăn Tra cứu Lâm sàng (`L`) — Tab thứ 5 `💊 Thuốc`:** 15 nhóm thuốc trọng tâm ĐHYHN (Lithium, SSRIs, Clomipramine, Haloperidol, Clozapine, Lao `2RHZE/4RHE`, HP/PPI, Adrenalin TT51, Atropin/2-PAM, Morphine/Naloxone, Kháng sinh, Allopurinol...).
  18. **Tự tạo Cheat Sheet Cấp tốc 1 tờ A4 (`📄 Cheat Sheet`):** Gom câu bẫy, câu sai & bảng Hỏi→Đáp, Copy Markdown hoặc In A4.
  19. **Phễu Ghi nhớ SRS & Dự báo 7 ngày tới** (kèm cân bằng lịch SRS) + **Radar Lỗ hổng Từ khóa Bẫy** + **Khung Giờ Vàng & Đường cong Mệt mỏi** + **Nhật ký Tiến bộ Theo Ngày**.
  20. **Thông báo Trình duyệt cho Pomodoro/SRS**, **Bảng Tính Quy đổi Điểm ĐHYHN (Hệ 10 & Hệ 4)**, **Sức khỏe Bộ nhớ & Gộp File JSON 2 Thiết bị Thông minh** và nút **Thi lại Đề cũ / Thi lại Câu sai** từ bảng Lịch sử phiên thi.

### 🌐 Đồng bộ Toàn hệ thống (**21 Học phần • 4.855 Câu hỏi**)
- Cập nhật đồng bộ phiên bản **v2.5.0** trên toàn bộ giao diện, `package.json`, `README.md`, `js/analytics.js`, `js/pro-tools.js`, `js/question-manager.js` và Service Worker (`sw.js`).

---

## [v2.4.7] - 2026-12-11

### 🧠 Mở rộng Học phần S3.8 Tâm thần học (Năm Y5): +81 Câu Review Đợt 2 & Đợt 3 K120 (`140 → 221 Câu`, `19 → 33 Case`)
- Bổ sung trọn bộ **81 câu hỏi mới (`q_141` → `q_221`)** vào [s38_tam_than.js](data/courses/s38_tam_than.js) với 2 phần tài liệu mới:
  - **`Phần V: Review Tâm thần học Đợt 2 – K120 (37HMU — Chuẩn hóa ĐHYHN) (47 câu)`** (`q_141` → `q_187`, gồm **7 Case lâm sàng**).
  - **`Phần VI: Review Tâm thần học Đợt 3 – K120 (37HMU — Chuẩn hóa ĐHYHN) (34 câu)`** (`q_188` → `q_221`, gồm **7 Case lâm sàng**).
- Chuẩn hóa đồng nhất theo 10 chuyên đề Tâm thần học ĐHYHN (ICD-10 & DSM-5), gắn cờ `is_trap: true` + `trap_note` cho **6 câu bẫy/hiệu đính y khoa trọng yếu** (sửa thiếu chữ *"Ức chế"* trong cơ chế SSRIs, sửa chống chỉ định phối hợp đồng thời `SSRI + Clomipramine` gây Hội chứng Serotonin, tiêu chuẩn BMI DSM-5 Chán ăn tâm thần, chống chỉ định thuốc chống trầm cảm đơn trị trong hưng cảm), kèm giải thích chi tiết đáp án đúng & phân tích từng phương án nhiễu.

### 🧭 Bộ Chọn Câu hỏi Ngay Đầu Trang & Pop-up Danh sách Câu hỏi Mở Mọi Lúc (Phím `G`)
- **Bảng chọn nhanh câu hỏi ở ngay đầu trang** (Chế độ **Ôn tập** `#studyQuestionNavigatorCard` và **Xem lại bài thi** `#examReviewTopNavigatorCard`):
  - Hiển thị bộ đếm và nút lọc trực quan theo từng trạng thái: **Tất cả**, **Đã làm**, **Chưa làm**, **✓ Đúng** (xanh lá), **✗ Sai** (đỏ hồng), **⭐ Đánh dấu / 🚩 Đặt cờ** (viền vàng + huy hiệu góc hiển thị đồng thời ngay cả khi câu đã làm Đúng/Sai).
  - Tôn trọng chế độ **Active Recall** (không làm lộ đáp án cũ), cho phép thu gọn/mở rộng và nhảy thẳng tới câu hỏi dù chưa render trong danh sách dài.
- **Nút nổi luôn sẵn sàng + Pop-up Danh sách & Chọn Câu hỏi mọi lúc** (`#floatingQuestionNavBtn` & `#questionNavigatorModal`):
  - Mở nhanh từ mọi vị trí cuộn trong **Ôn tập**, **Thi thử** (chỉ hiện Đã làm / Chưa làm / 🚩 Đặt cờ, bảo mật không lộ đáp án trước khi nộp) và **Xem lại bài thi** qua nút nổi, nút `📋 Danh sách câu`, hoặc phím tắt **`G`** (đóng bằng **`Esc`**).
  - Hỗ trợ chuyển đổi **🔢 Lưới số** / **📄 Danh sách chi tiết**, tìm kiếm theo `#số_câu` hoặc từ khóa, chuyển phạm vi `Bộ lọc / Toàn môn` và nhảy nhanh **⏭️ Câu chưa làm tiếp theo**.
  - Hỗ trợ đầy đủ Dark Mode (`[data-theme="dark"]`), Mobile responsive (tránh trùng vị trí với `#backToTopBtn` & `#mobileBottomNav`) và tự ẩn khi in/xuất PDF.

### 🌐 Đồng bộ Toàn hệ thống (**21 Học phần • 4.855 Câu hỏi**)
- Cập nhật đồng bộ số lượng **S3.8 Tâm thần (`221 câu`)**, tổng toàn hệ thống **4.855 câu hỏi** và phiên bản **v2.4.7** tại `index.html`, `package.json`, `README.md`, `js/analytics.js`, `js/pro-tools.js`, `js/question-manager.js` và `sw.js`.

---

## [v2.4.5] - 2026-12-10

### 💻 Mở rộng Học phần Tin học Ứng dụng — Thống kê Stata (Năm Y3): +51 Câu Review ALC K120 & K121 (`159 → 210 Câu`)
- Bổ sung trọn bộ **51 câu hỏi mới (`q_160` → `q_210`)** vào [tin_hoc_ung_dung_y3.js](data/courses/tin_hoc_ung_dung_y3.js) với 2 phần tài liệu mới (chuyển phần tự biên soạn sang `Phần X`):
  - **`Phần VIII: Review ALC K120 & Slide ĐHYHN (30 câu)`** (`q_160` → `q_189`): gồm bộ review `ALC K120`, 7 bài thực hành trên bộ dữ liệu `.dta` chuẩn hóa (kiểm tra chính xác cú pháp câu lệnh + hướng dẫn từng bước đọc kết quả) và các câu minh họa Slide ĐHYHN kèm chùm bảng chéo thân chung **`case_thud_alc_rllipid`** (`C4–C5`).
  - **`Phần IX: Review ALC K121 (21 câu)`** (`q_190` → `q_210`): đầy đủ 21 câu `ALC K121` chuẩn hóa cú pháp Stata (`tabstat ... semean`, lọc chuỗi `if gioi == "1"`, kiểm định phương sai đồng nhất `p = 0,0592 > 0,05` chọn bảng `equal variances`, tương quan Pearson).
- Gắn cờ `is_trap: true` + `trap_note` cho **29 câu bẫy & đính chính đề gốc trọng yếu** (`pretest` vs `prtest`/`bitest`, `vitru` vs `vitriu`, nhầm `creatinin` thành `CEA`, sửa `0,005 → 0,0005`, sửa `=! → !=`, bẫy `sdtest` Trang 17 vs Trang 18).

### 🌐 Đồng bộ Toàn hệ thống (**21 Học phần • 4.774 Câu hỏi**)
- Cập nhật đồng bộ số lượng câu hỏi **Tin học ứng dụng (`210 câu`)** và tổng toàn khóa **4.774 câu hỏi** tại `index.html`, `package.json`, `README.md`, `js/analytics.js`, `js/pro-tools.js`, `js/question-manager.js` và Service Worker (`sw.js`).

---

## [v2.4.4] - 2026-12-09

### ⚛️ Mở rộng Module S1.2 (Năm Y1): +243 Câu Thi thử [EC] 2627, 2526 & Review K123 (`913 → 1.156 Câu`)
- Bổ sung trọn bộ **243 câu hỏi mới (`q_914` → `q_1156`)** vào [s12_nguyen_tu_phan_tu_te_bao.js](data/courses/s12_nguyen_tu_phan_tu_te_bao.js) với 3 phần tài liệu mới (chuyển phần tự biên soạn sang `Phần XV`):
  - **`Phần XII: Thi thử S1.2 [EC] 2627 (80 câu)`** (`q_914` → `q_993`): đính chính Hb chiếm ~34% trọng lượng hồng cầu, ATP thoái hóa hoàn toàn acid stearic, lai hóa `sp²` của N trong Pyrrole & Pyridine, dấu sinh nhiệt $\Delta H^\circ_{f,\text{H}_2\text{O}(l)} = -286\text{ kJ/mol}$.
  - **`Phần XIII: Thi thử S1.2 [EC] 2526 (80 câu)`** (`q_994` → `q_1073`): đính chính chuyển đoạn Philadelphia `t(9;22)(q34;q11.2)`, nhân đôi DNA ở pha S, chuẩn hóa 2 câu 5 lựa chọn về định dạng 4 lựa chọn đồng nhất.
  - **`Phần XIV: Review S1.2 Đợt 2 K123 GMSC (83 câu)`** (`q_1074` → `q_1156`): phục dựng hoàn chỉnh 83 câu (gồm câu 13a/b, 21a/b, 2 câu đánh số 58), các bài tính toán đã kiểm chứng (Glucose `3,08 g`, Anilin `pH = 4,58`, `NH₃ -19,3 kcal/mol`, `Ea = 70,8 kJ/mol`), hội chứng Zellweger (VLCFA tại peroxisome), Allopurinol ức chế Xanthine oxidase, phức chất `Fe²⁺` trong Hb.
- Gắn cờ `is_trap: true` + `trap_note` cho **24 câu bẫy / đính chính đề gốc trọng yếu**.

### 🌐 Đồng bộ Toàn hệ thống (**21 Học phần • 4.723 Câu hỏi**)
- Cập nhật đồng bộ số lượng **Module S1.2 (1.156 câu)** và tổng toàn khóa **4.723 câu hỏi** trên thanh chuyển nhanh năm học, Tìm kiếm Toàn khóa (`Ctrl + K`), bảng phím tắt, `package.json`, `README.md` và Service Worker (`sw.js`).

---

## [v2.4.3] - 2026-12-09

### 🍽️ Bổ sung Học phần Mới Năm Y3: Module S2.7 — Tiêu hóa & Dinh dưỡng (+81 Câu & 9 Case Lâm sàng)
- **Tạo học phần mới `data/courses/s27_tieu_hoa_dinh_duong.js` (`year: "Y3"`):**
  - Tích hợp trọn bộ **81 câu hỏi** từ tài liệu Review Module S2.7 K120 ĐMY, chia thành **Phần I (42 câu)** và **Phần II + Bổ sung trang 13–15 (39 câu)** theo **6 chuyên ngành**: *Giải phẫu & Mô học Tiêu hóa*, *Sinh lý, Hóa sinh & Sinh lý bệnh Tiêu hóa*, *Giải phẫu bệnh & CĐHA Tiêu hóa*, *Vi sinh & Ký sinh trùng Tiêu hóa*, *Dược lý & Lâm sàng Nội–Ngoại Tiêu hóa*, và *Dinh dưỡng & An toàn Thực phẩm*.
  - Gắn kết **9 Case lâm sàng thân chung** (`case_s27_hp_screening`, `case_s27_cholera`, `case_s27_duodenum_pancreas`, `case_s27_child_14m_fat`, `case_s27_amoeba`, `case_s27_child_growth`, `case_s27_hbv_mother`, `case_s27_maternal_nutrition`, `case_s27_liver_trauma`) và gắn cờ **7 câu bẫy/đính chính** (WHR Nam ≥ 0,90 / Nữ ≥ 0,85, ngừng PPI 2 tuần trước test HP, Tĩnh mạch gan giữa...).

### ⚛️ Mở rộng Module S1.2 (Năm Y1): +158 Câu Review K120 & K121 37HMU (`755 → 913 Câu`)
- Bổ sung `q_756` → `q_913` vào [s12_nguyen_tu_phan_tu_te_bao.js](data/courses/s12_nguyen_tu_phan_tu_te_bao.js) với **`Phần X: Review S1.2 K121 37HMU (77 câu)`** và **`Phần XI: Review S1.2 K120 37HMU (81 câu)`** (chuyển phần tự biên soạn sang `Phần XII`).
- Giữ nguyên đầy đủ các điểm đính chính chuyên môn (điện di, thể ceton Acetoacetat ≠ Oxaloacetat, con thoi Citrat ≠ Carnitin, KCl 0,075M, L-adrenalin quay trái, thuốc thử Tollens...).

### 💻 Mở rộng Tin học Ứng dụng — Thống kê Stata (Năm Y3): +76 Câu (`83 → 159 Câu`)
- Bổ sung `q_84` → `q_159` vào [tin_hoc_ung_dung_y3.js](data/courses/tin_hoc_ung_dung_y3.js) với **`Phần VI: Review K119 & K118 SVTN (38 câu)`** và **`Phần VII: Đề Giữa kỳ K120 & Thực hành K121 ungthu.dta (38 câu)`** (chuyển phần tự biên soạn sang `Phần VIII`).

### 🌐 Đồng bộ Toàn hệ thống (**21 Học phần • 4.480 Câu hỏi**)
- Cập nhật đồng bộ số lượng **Năm Y3 (4 môn)** và **21 học phần (4.480 câu)** trên Cổng chọn Học phần, thanh chuyển nhanh năm học, Bộ ghép Đề thi Liên môn, Dashboard Tổng hợp, Tìm kiếm Toàn khóa (`Ctrl + K`), bộ kiểm định tự động (`scripts/validate-project.js`) và Service Worker (`sw.js`).

---

## [v2.4.2] - 2026-12-08

### 💻 Bổ sung Học phần Mới Năm Y3: Tin học Ứng dụng — Thống kê Stata (+83 Câu hỏi)
- **Tích hợp học phần mới Năm Y3: Tin học ứng dụng (Stata) (`data/courses/tin_hoc_ung_dung_y3.js`):**
  - Đưa vào trọn bộ **83 câu hỏi** từ tổng hợp tài liệu ôn tập & giải chi tiết Tin học Ứng dụng (Stata) ĐHYHN, phân thành **5 Phần tài liệu** (*Phần I: Đề PDF & Rv-THUD.pdf — 12 câu*, *Phần II: Review Rv-THUD.docx — 14 câu*, *Phần III: Review K118 Đội Máu — 17 câu*, *Phần IV: Review K118 ISSR — 15 câu*, *Phần V: Review K119 ISSR — 25 câu*) và **5 Chuyên đề Stata** (*Toán tử, điều kiện `if`/`in` & quản lý biến*, *Thống kê mô tả & hình dạng phân bố*, *Bảng chéo 2×2 & kiểm định tỉ lệ*, *Kiểm định trung bình & phương sai*, *Tương quan & hồi quy tuyến tính*).
  - Gắn kết cụm bảng câu hỏi thân chung **`case_thud_cochuong_phu`** (Câu 1–3 bảng chéo `cochuong × phu`, không làm lộ câu lệnh đáp án ở Câu 3), hoàn thiện 4 phương án A/B/C/D cho mọi câu khung đề/khuyết phương án và số hóa đầy đủ toàn bộ bảng kết quả Stata (`tab`, `tabstat`, `ttest`, `sdtest`, `prtest`, `regress`) trong thân câu hỏi.
  - Gắn cờ `is_trap: true` + `trap_note` cho **22 câu bẫy & đính chính cú pháp/thống kê trọng yếu**: bắt buộc ngoặc kép `" "` cho biến `STRING1` (`gioi`), thiếu `==` trong Paired t-test (`r(198)`), bảng 2×2 có ô tần số lý thuyết `< 5` bắt buộc dùng Fisher's exact (`p = 0,031`), `sdtest` phải đọc cột **2 phía**, phân biệt `Std. Dev.` vs `Std. Err.` vs `Variance`, bẫy `prtest`/`bitest` luôn kiểm định tỉ lệ giá trị `1` (`0.65` vs `0.35`), mốc `Kurtosis = 3` trong Stata, đính chính lỗi đáp án đề gốc `vitriu == 4` (đại tràng xích ma) vs `vitriu == 5` (trực tràng), và đính chính công thức khoảng tin cậy 95% (`Mean ± t × SE`).
- **Mở rộng quy mô toàn hệ thống:** Nâng khối Năm Y3 lên **3 học phần** (`Y3 (3)`), tổng toàn khóa lên **20 học phần** xuyên suốt Y1–Y5 với **4.165 câu hỏi**; đồng bộ trên Cổng chọn Học phần, thanh chuyển nhanh năm học, Bộ ghép Đề thi Liên môn, Dashboard Tổng hợp, Tìm kiếm Toàn khóa (`Ctrl + K`), Bộ kiểm định tự động (`scripts/validate-project.js`) và Service Worker (`sw.js`).
- **Tinh chỉnh nhỏ Module S1.2:** Đồng bộ `partOrder`/`partNames` hiển thị đúng `Phần IX: Review S1.2 K124 - HMU English Club (86 câu)` và xóa 1 ký tự OCR thừa ở Câu 94.

---

## [v2.4.1] - 2026-12-08

### 🛠️ Sửa lỗi Phương án Toàn diện trên 19 Học phần (252 Câu) & Ngăn Tái Diễn Vĩnh viễn
- **Khắc phục triệt để lỗi hiển thị phương án Tâm thần Câu #11 (`q_11`, Phần I — Rối loạn nhận thức):** Phục hồi phương án D chuẩn xác thành **`D. Rối loạn hoang tưởng`** thay cho chuỗi lỗi `"D. Phục dựng đầy đủ phương án câu 2:"`.
- **Tổng rà soát & hiệu đính 252 câu hỏi trên toàn bộ 19 học phần (`data/courses/*.js`):** Loại bỏ hoàn toàn các dòng rò rỉ ghi chú biên tập (`Phục dựng đầy đủ...`, `HIỆU ĐÍNH:`, `ĐÃ SỬA:`, `sai vì:`, bình luận chép đề), phương án bị gộp chung vào một dòng, ngoặc đơn cắt cụt và phương án trùng lặp nguyên văn — bảo toàn 100% ID `q_1..q_N` và dữ liệu `localStorage`.
  - Chi tiết số câu được hiệu đính theo học phần: `s312_1_phcn.js` (32), `nckh3_y5.js` (28), `s38_tam_than.js` (27), `s311_csskbd.js` (26), `s39_yhct.js` (24), `s12_nguyen_tu_phan_tu_te_bao.js` (23), `s28_than_kinh_hanh_vi.js` (21), `s211_sinh_duc_sinh_san.js` (12), `s312_3_di_ung.js` (12), `s36_gmhs_hscc.js` (11), `s37_s38_ung_thu.js` (10), `s312_4_da_lieu.js` (6), `s310_truyen_nhiem.js` (5), `s312_7_rhm.js` (4), `s312_8_ptthtm.js` (4), `s312_6_tmh.js` (3), `s312_5_mat.js` (2), `s22_ntmd.js` (1), `s312_2_lao.js` (1).
- **Cơ chế Kiểm định Tự động Vĩnh viễn (`scripts/validate-project.js`):** Bổ sung bộ kiểm tra tự động `OPT_META_LEAK_RE`, `STEM_META_LEAK_RE`, `OPT_MERGED_RE`, kiểm tra phương án rỗng, ngoặc đơn mất cân đối và phương án trùng lặp nguyên văn trên toàn bộ câu hỏi trắc nghiệm. `npm run check` sẽ chặn ngay mọi lỗi tương tự trước khi commit/build.

### ⚛️ Bổ sung Bộ Câu hỏi Review Module S1.2 K124 — HMU English Club (+86 Câu hỏi)
- **Tích hợp 86 câu hỏi mới (`q_670` → `q_755`)** vào **`Phần IX: REVIEW MODULE S1.2 K124 — HMU ENGLISH CLUB (86 CÂU)`** trong `data/courses/s12_nguyen_tu_phan_tu_te_bao.js` (chuyển phần tự biên soạn sang `Phần X`).
- Hoàn thiện đầy đủ 4 phương án A/B/C/D chuẩn y khoa ĐHYHN cho toàn bộ 37 câu khuyết/rút gọn trong tài liệu review gốc, đồng thời gắn cờ `is_trap: true` + `trap_note` cho **8 câu bẫy / đính chính y khoa quan trọng** (amin bậc 1, cặp base Cytosine/Uracil vs Thymine, thí nghiệm Griffith `1-2-4-3`, tế bào gốc ung thư, Amylose & Cellulose, hội chứng Zellweger – VLCFA, cấu trúc màng tế bào, Acetyl-CoA vs acid béo).
- Nâng quy mô **Module S1.2 từ 669 → 755 câu hỏi** và tổng ngân hàng toàn hệ thống từ **3.996 → 4.082 câu hỏi** xuyên suốt **19 học phần**.

---

## [v2.4.0] - 2026-12-07

### 🚀 Bộ 21 Tính năng Y khoa Chuyên sâu & Ôn thi Thực chiến (`js/pro-tools.js`)
1. **Tìm kiếm Toàn khóa Xuyên học phần (`Ctrl + K`):** Tra cứu tức thì xuyên toàn bộ **19 học phần / 3.996 câu hỏi** theo từ khóa, năm học (`Y1`–`Y5`), câu bẫy, Case thân chung hoặc câu tính toán và nhảy 1 chạm tới đúng câu.
2. **Trộn thứ tự Phương án Thông minh (Option Shuffling):** Xáo trộn A/B/C/D ở cả Ôn tập & Thi thử để tránh học vẹt vị trí; tự động bảo vệ không trộn các câu phụ thuộc thứ tự (*"Cả A và B đều đúng"*, *"Tất cả các ý trên"*, *"[Hiệu đính ĐHYHN]"*...).
3. **Ma trận Tự tin & Thời gian Phản xạ khi Thi thử:** Đánh dấu mức tự tin (`🟢 Chắc chắn / 🟡 Phân vân / 🔴 Đoán mò`) + đo giây từng câu; tổng kết ma trận 2×2 sau nộp bài và nút 1 chạm đẩy nhóm *"Sai nhưng Tự tin"* / *"Đúng nhưng Đoán mò"* vào hàng chờ SRS.
4. **Ngăn Tra cứu Lâm sàng Nâng cấp — 7 Công thức Tính nhanh & Chế độ Che giá trị XN:** Bổ sung chế độ tự kiểm tra che khoảng tham chiếu trong bảng Hằng số Xét nghiệm và Tab **`🧮 Công thức`** gồm 7 bộ tính chuẩn y khoa: Cockcroft–Gault (`CrCl`), `eGFR` CKD-EPI 2021 (KDIGO), Anion Gap + hiệu chỉnh Albumin, Hiệu chỉnh $Na^+$ theo Glucose (Katz & Hillier), Áp lực thẩm thấu máu (`Posm` & Osmolar Gap), Henderson–Hasselbalch (`pH` hệ đệm) và Năng lượng tự do Gibbs ($\Delta G = \Delta H - T\Delta S$).
5. **Lộ trình Đếm ngược Ngày thi & Chỉ tiêu Hàng ngày (Daily Quota):** Tự tính số câu cần hoàn thành mỗi ngày theo ngày thi dự kiến & số câu SRS đến hạn (hoặc tự đặt chỉ tiêu trong Hồ sơ), hiển thị trực quan trên dải Telemetry.
6. **In / Xuất PDF Chuẩn A4 & Xuất Thẻ Anki (`.tsv`):** Hỗ trợ in/lưu PDF 2 chế độ (*Bản đề trắng kèm bảng đáp án trang cuối* & *Bản đầy đủ kèm giải thích*) cùng xuất tệp `.tsv` UTF-8 nhập thẳng vào Anki.
7. **Nghe Ôn bài Tiếng Việt (Text-to-Speech):** Đọc câu hỏi, đáp án chuẩn & giải thích cốt lõi bằng Web Speech API (`vi-VN`), hỗ trợ nghe lẻ từng câu hoặc nghe liên tục cả danh sách kèm chỉnh tốc độ (`0.9x`–`1.45x`).
8. **8 Bảng So sánh Đối chiếu Y khoa Kinh điển (`⚖️ So sánh`):** Tổng hợp 8 bảng đối chiếu hay thi nhất ĐHYHN từ Y1–Y5 (*Nhân sơ vs Nhân thực*, *Nguyên phân vs Giảm phân*, *Dấu $\Delta H/\Delta S/\Delta G$*, *5 lớp Ig*, *Ngoại vs Nội độc tố*, *Dịch não tủy VMN Mủ/Lao/Virus*, *4 Rối loạn Kiềm–Toan & công thức Winter*, *Huyết thanh học HBV & 4 loại Sốc*).
9. **Flashcard 3D Chế độ Điền khuyết (Cloze):** Hỗ trợ cú pháp `{{...}}` và tự động che từ khóa/đáp án cốt lõi ở mặt trước để luyện Active Recall không phụ thuộc 4 phương án.
10. **Biểu đồ Xu hướng Điểm số (SVG thuần) & Bản đồ Nhiệt Chuyên đề:** Vẽ tiến trình điểm 10 qua 15 phiên gần nhất kèm đường mục tiêu và lưới Heatmap màu theo từng chuyên đề (bấm trực tiếp để nhảy vào ôn).
11. **Chế độ Thi Thích ứng Theo Điểm yếu (Adaptive Weakness Drill):** Thuật toán chấm trọng số ưu tiên câu từng sai, câu SRS đến hạn, câu đã gắn nhãn lỗi và chuyên đề yếu trong khi vẫn bảo toàn cụm Case thân chung.
12. **Chia sẻ "Mã Đề Thi Nhóm" không cần Server (`#challenge=...`):** Mã hóa bộ đề & thời gian thi thành Link / Mã ngắn `HMU-...` để cả nhóm làm cùng 1 bộ câu hỏi theo đúng thứ tự.
13. **Đồng hồ Pomodoro Y khoa (`25/5` & `50/10`):** Tích hợp ngay Sidebar kèm chuông báo Web Audio dịu nhẹ và bộ đếm số chu kỳ Pomodoro hoàn thành trong ngày.
14. **Thanh "Câu vừa xem gần đây" & Bộ lọc Câu Tính toán / Case dài:** Thanh chip `#số_câu` vừa tương tác để chuyển qua lại tức thì + bộ lọc `🧮 Tính toán` và `📋 Case dài`.
15. **Phân loại Nguyên nhân Sai (Error-Type Tagging — "Sổ tay Mắc bẫy"):** Gắn nhanh lý do sai (`👀 Đọc sót từ khóa`, `🔢 Nhầm số liệu/liều`, `🧬 Hổng cơ chế/nền`, `🤔 Phân vân 2 đáp án`) và phân tích tỷ lệ lỗi trong Tab Hồ sơ.
16. **Chế độ "Đọc Đề Ẩn Phương án" (Stem-First Clinical Reasoning):** Tạm che A/B/C/D để tự suy luận lâm sàng trước, nhấn `Space` hoặc nút mở khi sẵn sàng chọn.
17. **Sổ tay Tóm tắt 10 Phút Trước Giờ Thi (High-Yield Pinboard):** Ghim câu hỏi cốt lõi (`📌 Ghim`) gom chung cùng Highlight & Comment thành bản tóm tắt cô đọng, hỗ trợ Copy Markdown và In PDF.
18. **Tự động Khôi phục Bài thi Đang làm dở (Exam Auto-Recovery):** Tự lưu nháp đề thi mỗi thao tác & mỗi 5 giây vào `localStorage`; khôi phục đúng câu, đáp án, gạch loại trừ, mức tự tin và thời gian còn lại nếu lỡ F5/tắt tab.
19. **Che nhãn trực tiếp trên Hình ảnh (Image Occlusion Lite):** Vẽ các ô che hình chữ nhật trực tiếp trên ảnh X-quang/ECG/giải phẫu trong Quản lý Câu hỏi và bấm lật từng ô ngay khi Ôn tập / Flashcard.
20. **Nút "Copy Prompt Hỏi AI Kèm Ngữ cảnh" (`🤖 Hỏi AI`) 1 chạm:** Đóng gói gọn gàng môn học, đề, phương án, đáp án chuẩn & giải thích hiện tại vào clipboard để hỏi sâu hơn trên ChatGPT/Gemini/Claude.
21. **Tùy chỉnh Mật độ Giao diện (Compact vs Comfortable Mode):** Chuyển đổi tức thì giữa hiển thị *Thoáng rộng* và *Gọn nhẹ* (`📐`) để cày ngân hàng câu hỏi lớn nhanh hơn.

---

## [v2.3.3] - 2026-12-07

### ✒️ Bổ sung Bộ 5 Phông Chữ Đọc Học thuật & Tùy chỉnh Phông trực tiếp
- **Tích hợp đầy đủ 5 họ phông chữ chuẩn đọc tài liệu Y khoa & Khoa học** (kèm phông mặc định *Plus Jakarta Sans*):
  - **IBM Plex Sans** (Regular & Italic)
  - **Inter** (Regular & Italic)
  - **Source Sans 3** (Regular & Italic)
  - **Source Serif 4** (Regular & Italic — tối ưu đọc văn bản giải thích dài)
  - **STIX Two Math** (Regular — tối ưu hiển thị công thức toán, hóa học, nhiệt động học & ký hiệu y khoa `ΔH°`, `⇄`, `α`, `β`, `≥`, `≤`; đồng thời làm lớp fallback ký hiệu toán học cho toàn hệ thống)
- **Bộ chọn Phông chữ nhanh (Desktop Topbar & Mobile Extra Bar):** Chuyển đổi tức thì toàn giao diện, tự động lưu vào `localStorage` (`hmu_study_display_prefs_v1`), nạp sớm chống nháy phông (anti-FOUC) và được Service Worker (`sw.js`) lưu cache sử dụng cả khi offline.

### ⚛️ Bổ sung Học phần Mới Năm Y1: Module S1.2 — Nguyên tử, Phân tử & Tế bào (+669 Câu hỏi)
- **Module S1.2 — Nguyên tử, Phân tử & Tế bào (`data/courses/s12_nguyen_tu_phan_tu_te_bao.js`, Năm Y1):**
  - Tích hợp **669 câu hỏi** chuẩn hóa tuyệt đối về mặt y khoa theo Giáo trình ĐHYHN (Hóa Đại cương, Sinh học Tế bào, Di truyền Y học, Hóa sinh đại cương), phân thành **8 Phần tài liệu** (*Phần I: Thi thử HTTC-NCKH — 90 câu*, *Phần II: Thi thử HĐH Nghệ An — 90 câu*, *Phần III: Review K117 — 44 câu*, *Phần IV: Review K118 — 41 câu*, *Phần V: Review 2020 — 76 câu*, *Phần VI: Hóa Đại cương ISSR — 45 câu*, *Phần VII: Di truyền YHP — 272 câu*, *Phần VIII: Kiểm định MinhAnh — 11 câu*) và **6 Chuyên đề**.
  - Gắn tự động **2 Chùm câu hỏi thân chung (Case)** (`case_s12_co_hb` — Ngộ độc khí CO & Hemoglobin; `case_s12_fever_thermo` — Nhiệt động học cơn sốt) và gắn cờ **20 câu bẫy / đính chính đề gốc (`is_trap`)** bao gồm hiệu đính chuẩn ĐHYHN cho các câu đề gốc bị thiếu/lỗi đáp án (Biotin trong chuyển hóa acid béo, chức năng lưới nội sinh chất trơn, acid amin thiết yếu Leu & Val), lược bỏ 1 dòng lỗi ký tự rác (`/.qgvb7`).
- **Mở khóa nhóm Năm Y1 trên toàn hệ thống:** Cập nhật Cổng chọn Học phần (`Y1 (1)`), thanh chuyển môn nhanh theo năm, bộ ghép Đề thi Liên môn (nút chọn nhanh `Năm Y1`), Dashboard Tổng hợp Toàn khóa và Sao lưu All-in-One — nâng tổng ngân hàng toàn hệ thống lên **19 học phần / 3.996 câu hỏi**.
- Bảo toàn **100% dữ liệu & tương thích ngược** cho 18 học phần cũ (3.327 câu hỏi) và toàn bộ khóa `localStorage`.

---

## [v2.3.2] - 2026-12-07

### ✨ Hiển thị Đáp án & Giải thích Y khoa Chuẩn mực + Điều khiển Linh hoạt
- **Định dạng văn bản Y khoa giàu cấu trúc (`renderFormattedMedicalText`):** Tự động nhận diện và hiển thị chuẩn xuống dòng, tiêu đề phân mục (`📖`, `🔍`, `🛠️`, `• Phân tích các phương án khác:`, `• Ghi chú hiệu đính:`...), danh sách dấu đầu dòng (`-`, `•`, `*`), danh sách đánh số (`1.`, `2.`) và định dạng `**in đậm**` / `*in nghiêng*` trên toàn bộ Ôn tập, Thi thử (đề & review) và Flashcard 3D — bảo toàn 100% tính năng Highlight & Comment kiểu Google Docs.
- **3 chế độ hiển thị khu vực Đáp án + Tùy chọn tắt tự động mở giải thích:**
  - Chuyển nhanh giữa **Đầy đủ**, **Vắn tắt** (tóm tắt cốt lõi) và **Chỉ hiện đáp án đúng (Ẩn giải thích)** kèm nút mở rộng/thu gọn riêng từng câu hỏi.
  - Công tắc **"Tự hiện giải thích"** cho phép tắt tự động bung giải thích khi chọn phương án (chỉ chấm Đúng/Sai trên phương án; mở giải thích khi nhấn nút hoặc phím `E`).
- **Sửa lỗi hiển thị nguồn tham chiếu (`undefined`):** Khắc phục triệt để tình trạng hiển thị `undefined` ở các câu hỏi không có `ref_url`/`ref_label` (như 700 câu S2.8 & S2.11).

### 🧠 Nâng cấp Ôn thi, Thi thử, Tra cứu Lâm sàng & Quản trị Dữ liệu
- **Ôn tập Thông minh theo Chu kỳ (Spaced Repetition — SRS SM-2 rút gọn):** Tự động lên lịch hẹn ôn dựa trên kết quả làm bài & đánh giá Flashcard 3D; bổ sung bộ lọc và chip đếm **"🧠 Đến hạn SRS"** ở cả Ôn tập và Flashcard 3D.
- **Dải Chip Lọc nhanh 1 chạm & Chế độ Active Recall:** Lọc nhanh `⚠️ Chỉ câu bẫy`, `🔗 Chỉ chùm Case`, `✗ Câu sai`, `🧠 Đến hạn SRS`, `⭐ Đã lưu`; bật/tắt **Active Recall** để tạm ẩn đáp án đã làm từ trước mà không mất tiến độ.
- **Thi thử Giữ nguyên Cụm Case Thân chung, Đề Liên môn & Strike-through:**
  - Thuật toán bốc/trộn đề luôn giữ nguyên vẹn các tiểu câu thuộc cùng 1 Case thân chung đi liền kề nhau.
  - Thêm chế độ **Đề tổng hợp Liên môn** (chọn nhanh khối Y3, khối Y5, khối S3.12 hoặc từng học phần) và **Gạch bỏ phương án nhiễu (Strike-through)** bằng chuột phải hoặc nút `✕`.
- **Ngăn Tra cứu Lâm sàng Tích hợp (`js/clinical-tools.js`, phím `L`):** Bảng hằng số xét nghiệm chuẩn ĐHYHN/Bộ Y tế (CTM, Đông máu, Sinh hóa, Điện giải, Khí máu ABG, Dịch não tủy đối chiếu Mủ/Lao/Virus, Nước tiểu) & 9 Thang điểm/Phân độ lâm sàng hay thi (kèm bộ tính tương tác GCS & CURB-65, Phản vệ TT 51/2017, WHO 3 bậc đau, Child-Pugh, CHA₂DS₂-VASc, Wells PE, NIHSS, TNM/FIGO 2018).
- **Dashboard Tổng hợp Toàn khóa (18 học phần) & Study Streak:** Theo dõi tiến độ toàn hệ thống theo năm Y2/Y3/Y5, chuỗi ngày học liên tục và danh sách học phần cần ưu tiên ôn gấp.
- **Sao lưu All-in-One (18 môn trong 1 file JSON), Xuất Errata Patch Y khoa & Chống trùng lặp khi Nhập JSON:** Xuất/nhập toàn bộ dữ liệu 18 học phần bằng 1 file duy nhất; xuất riêng patch sửa lỗi y khoa (`editedQuestions` đối chiếu bản gốc + `customQuestions`); kiểm tra và tự động lọc câu trùng ≥ 85% khi nhập mảng JSON.
- **Chế độ Đọc tập trung (Focus / Zen Mode, phím `Z`) & Tùy chỉnh Cỡ chữ (`A- / A+`).**

---

## [v2.3.1] - 2026-11-20

### 📚 Bổ sung 2 Học phần mới thuộc Năm Y3 (+700 Câu hỏi & 40 Case Thân chung)
- **Module S2.8 — Thần kinh - Hành vi (Năm Y3):**
  - Tích hợp trọn vẹn **412 câu hỏi** & **12 Case lâm sàng thân chung** (`data/courses/s28_than_kinh_hanh_vi.js`) từ 7 bộ đề review chuẩn hóa: *ISSR K119 (70 câu)*, *RV Phân hiệu (67 câu)*, *K117 Đội Máu (50 câu)*, *K118 Đội Máu (61 câu)*, *RV SVTN (97 câu)*, *IRAT TBL1 YK3 (10 câu)* và *ISSR K117 (57 câu)*.
  - Phân loại theo 7 chuyên ngành: Giải phẫu Thần kinh, Sinh lý Thần kinh, Mô học & Phôi thai Thần kinh, Dược lý Thần kinh, Vi sinh - Ký sinh trùng & Hóa sinh TK, Tâm lý - Hành vi & Di truyền TK, và Chẩn đoán hình ảnh & Lâm sàng TK.
- **Module S2.11 — Sinh dục - Sinh sản (Năm Y3):**
  - Tích hợp trọn vẹn **288 câu hỏi** & **28 Case lâm sàng thân chung** (`data/courses/s211_sinh_duc_sinh_san.js`) từ 6 bộ đề review chuẩn hóa: *K117 Tổng hợp 5 file (52 câu)*, *ISSR K118 (42 câu)*, *RV ĐMPH (51 câu)*, *RV Sinh dục Word (31 câu)*, *RV SVTN (52 câu)* và *RV Đội Máu (60 câu)*.
  - Phân loại theo 7 chuyên ngành: Giải phẫu Sinh dục, Mô học & Phôi thai Sinh dục, Sinh lý Sinh dục - Nội tiết, Sinh lý - Nam khoa & CĐHA, Dược lý & Biện pháp tránh thai, Giải phẫu bệnh & Sản phụ khoa, và Di truyền & Sàng lọc trước sinh.

### 🔄 Chuẩn hóa Dữ liệu & Nâng cấp Hệ thống
- Tự động tách các câu hỏi ghép nhiều tiểu câu thành **chùm câu hỏi thân chung (`clusters`)** có khung tình huống lâm sàng rõ ràng, giữ nguyên đầy đủ phần giải thích đáp án đúng, phân tích các phương án nhiễu và ghi chú hiệu đính/câu bẫy theo Giáo trình ĐHYHN.
- Cập nhật **Cổng chọn Học phần (`#courseHubModal`)** và **Thanh chuyển môn nhanh theo năm (`Y1`–`Y6`)** hiển thị nổi bật nhóm **Năm Y3 (2 môn)**; nâng tổng ngân hàng toàn hệ thống lên **18 học phần / 3.327 câu hỏi**.
- Đồng bộ phiên bản **2.3.1** trên toàn bộ giao diện, `package.json`, `sw.js`, `README.md`, `validate-project.js` và các tệp học phần.
- Bảo toàn **100% tương thích ngược** dữ liệu tiến độ, đa Profile và sao lưu JSON của các phiên bản trước.

---

## [v2.3.0] - 2026-11-19

### 🎨 Thiết kế lại Toàn bộ Giao diện (Modern Clinical Editorial UI)
- **Kiến trúc Khung Ứng dụng Thích ứng Đa thiết bị (Adaptive App Shell):**
  - **Desktop & Màn hình rộng (`≥ 1024px`):** Thanh điều hướng bên trái (Sidebar) hiện đại với bộ biểu tượng SVG sắc nét cho cả 7 chức năng chính, hỗ trợ **thu gọn thành thanh biểu tượng (Collapsible Rail)** giúp tối đa hóa diện tích đọc câu hỏi lâm sàng và tự nhớ trạng thái thu gọn.
  - **Mobile & Tablet (`< 1024px`):** Tự động chuyển thành **Thanh điều hướng đáy cố định (Mobile Bottom Navigation Bar)** gọn gàng với 5 mục truy cập nhanh (`Ôn tập`, `Thi thử`, `Thẻ 3D`, `Thống kê`, `Menu`) kèm ngăn kéo trượt ngang mượt mà (Slide-over Drawer) cho đầy đủ 7 tab, quản lý phiên học và đồng bộ.
  - **Màn hình ngang chiều cao thấp (Mobile Landscape):** Thanh điều hướng đáy tự động ẩn đi và thanh tiêu đề được rút gọn siêu mỏng để tối đa hóa không gian đọc đề.
- **Chế độ Giao diện Sáng / Tối (Light & Dark Mode):**
  - Thiết kế hệ màu **Modern Clinical Editorial** độ tương phản cao, dịu mắt khi học ban đêm: nền sáng ngọc dịu (`#f5f7f6`) + điểm nhấn xanh y khoa (`#0f766e`) và nền tối slate trung tính (`#0c1218`) + teal dịu (`#14b8a6`).
  - Hỗ trợ chuyển đổi tức thì bằng nút **🌙 / ☀️** (không bị nháy sáng khi tải lại trang) và lưu tự động trên thiết bị.
- **Tối ưu Thanh Tiêu đề, Bộ chọn Học phần & Thanh Thống kê:**
  - Thanh tiêu đề dạng kính mờ (Glassmorphism Sticky Topbar) mảnh gọn, loại bỏ hoàn toàn thanh cuộn ngang thừa trên Desktop.
  - Thanh chọn học phần theo năm (`Y1`–`Y6`) 1 dòng gọn gàng, chỉ mở ngăn danh sách của **đúng năm học được bấm**, hỗ trợ bấm ra ngoài hoặc nhấn `Esc` để tự thu gọn.
  - Dải thống kê tiến độ gọn nhẹ không bám dính gây che màn hình, có nút mở rộng nhanh trên điện thoại (`Chi tiết ▾`).
  - Bổ sung nút **Cuộn lên đầu trang** tự hiện khi cuộn xuống sâu và **Thanh tiến độ trực quan** trong chế độ Thi thử Tính giờ.
- **Trải nghiệm Đọc & Làm bài Sắc nét hơn:**
  - Tích hợp cặp phông chữ hiện đại **Plus Jakarta Sans / Inter** kết hợp **JetBrains Mono** (`tabular-nums`) cho đồng hồ thi, số câu và tỷ lệ phần trăm.
  - Tinh chỉnh thẻ câu hỏi, hộp tình huống thân chung (Shared Stem Banner), phương án trắc nghiệm dạng keycap `A/B/C/D`, và bảng điều hướng câu thi.

### 🔒 Bảo toàn Tính năng & Tương thích Ngược 100%
- Giữ nguyên toàn bộ **100% tính năng** của ứng dụng (7 tab chức năng, Highlight & Comment kiểu Google Docs, 16 học phần Y1–Y6 với 2.627 câu hỏi, Đa Profile, Đồng bộ Google/Microsoft Cloud & Apps Script, Quản lý Câu hỏi/Media/Lịch sử sửa 7 ngày, 4 Prompt AI, Phím tắt & PWA Offline).
- Giữ nguyên toàn bộ khóa lưu trữ `localStorage` và định dạng file JSON sao lưu/nhập xuất: **tương thích ngược 100%** với dữ liệu từ các phiên bản `2.1.1`, `2.2.0` và `2.2.1`.
- Sửa 2 lỗi nhỏ tiềm ẩn: sửa lỗi gọi sai hàm cập nhật tab Tổng kết khi chuyển môn học và tránh chia cho 0 khi tạo học phần trống mới.
- Đồng bộ số hiệu phiên bản **2.3.0** trên toàn bộ giao diện, `package.json`, `sw.js`, `manifest.json`, `README.md` và 16 học phần.

---

## [v2.2.1] - 2026-11-18

### 🔄 Cải tiến Giao diện & Trải nghiệm Người dùng (UI/UX)
- **Thu gọn thanh chọn học phần trên Desktop & Màn hình ngang:**
  - Mặc định thu gọn danh sách 16 học phần thành thanh 1 dòng gọn gàng (chỉ hiện tên môn đang mở và các nút chọn năm `Y1`–`Y6`).
  - Khi bấm vào năm học nào (`Y1`–`Y6`), hệ thống mới mở ngăn danh sách của **đúng năm học đó** (không hiển thị dàn trải tất cả các môn của mọi năm cùng lúc), và tự động thu gọn lại ngay sau khi chọn môn.
- **Tối ưu hóa Cổng chọn Học phần (`#courseHubModal`) cho cả Mobile & Desktop:**
  - Loại bỏ dòng chữ `"Tách biệt hoàn toàn dữ liệu & tiến độ từng môn"`.
  - Rút gọn tiêu đề thành **`"Chọn học phần cần ôn luyện"`**.
  - Loại bỏ đoạn mô tả dài `"Tích hợp trọn bộ 16 Học phần..."`, chỉ giữ lại huy hiệu **`Phiên bản 2.2.1`**.
  - Bỏ tab `"Tất cả các năm"` gây rối mắt; mặc định hiển thị theo năm học hiện tại và chỉ liệt kê học phần của năm đang chọn (`Y1`–`Y6`).
  - Thu gọn chiều cao Header, thanh chọn năm và Footer của hộp thoại trên điện thoại, giúp danh sách thẻ học phần hiển thị rộng rãi, dễ cuộn và thao tác ngay trên màn hình dọc.
- **Tối ưu thanh Header cố định (Sticky Header) trên Mobile:**
  - Ẩn dòng phụ đề tài liệu tham chiếu dài trên màn hình nhỏ để tiết kiệm diện tích hiển thị câu hỏi khi cuộn trang.
- **Nâng cấp phiên bản:**
  - Đồng bộ số hiệu phiên bản lên **2.2.1** trên toàn bộ giao diện, `package.json`, `sw.js` và 16 học phần.

---

## [v2.2.0] - 2026-11-17

### ✨ Tính năng mới (Added)
- **Hỗ trợ PWA & Học Offline (`manifest.json` + `sw.js`):**
  - Cho phép cài đặt trực tiếp lên màn hình chính điện thoại/máy tính bảng (Add to Home Screen) và mở ở chế độ toàn màn hình (`standalone`).
  - Tự động lưu đệm (cache) tài nguyên ứng dụng và ngân hàng câu hỏi bằng Service Worker (`stale-while-revalidate`), giúp mở web nhanh và ôn tập ngay cả khi mất kết nối mạng.
- **Tối ưu hiển thị khi chia sẻ liên kết (Open Graph & Twitter Card):**
  - Bổ sung đầy đủ thẻ `<meta>` với nội dung mô tả `"Ôn tập các Module YHN - By CrptedP"` và biểu tượng y khoa, giúp hiển thị thẻ preview đẹp mắt khi chia sẻ qua Zalo, Messenger, Facebook, Discord.
- **Hệ thống Phím tắt toàn diện (Keyboard Shortcuts) & Bảng tra cứu nhanh (`?`):**
  - **Chế độ Ôn tập:** `1–4` hoặc `A–D` chọn đáp án câu đang xem; `J`/`K` hoặc `→`/`←` chuyển câu tiếp/trước; `H` bật/tắt gợi ý lâm sàng; `E` bật/tắt giải thích; `B` đánh dấu ⭐ câu hỏi; `/` nhảy nhanh vào ô tìm kiếm.
  - **Chế độ Thi thử Tính giờ:** `1–4` hoặc `A–D` chọn phương án; `→`/`Enter` và `←` chuyển câu; `F` đặt cờ 🚩 xem lại; `H` xem gợi ý; `P` tạm dừng/tiếp tục đồng hồ thi.
  - **Chế độ Flashcard 3D:** `Space` lật thẻ; `←`/`→` chuyển thẻ; `1`/`2`/`3` đánh giá Khó/Vừa/Dễ; `H` xem gợi ý; `R` trộn ngẫu nhiên bộ thẻ.
  - **Toàn cục:** `Alt + 1..7` chuyển nhanh giữa 7 tab; `M` mở Cổng chọn 16 Học phần (Y1–Y6); `?` mở bảng hướng dẫn phím tắt; `Esc` đóng hộp thoại đang mở.
- **Nạp học phần linh hoạt (On-demand Course Loader):**
  - Bổ sung `COURSE_SCRIPT_MANIFEST` và hàm `ensureCourseScriptLoaded()` trong `data/courses-bootstrap.js` để hỗ trợ nạp động từng học phần khi cần mở rộng thêm nhiều module mới.

### 🔄 Thay đổi & Cải tiến (Changed)
- **Chuẩn hóa tên file khi xuất dữ liệu học tập (Export JSON):**
  - Loại bỏ tên file cố định `ho_so_on_tap_truyen_nhiem_full.json` / `phien_hoc_truyen_nhiem_...`.
  - Tự động đặt tên file theo định dạng **tên người dùng không dấu + thời gian (`giờ-ngày-tháng`)**, ví dụ: `sinh-vien-y-khoa-dhyhn-10h25-17-11.json`.
- **Biểu tượng trang web (Favicon):**
  - Thêm `favicon.svg` chủ đề chữ thập y khoa đồng bộ màu giao diện Emerald/Teal.
- **Nâng cấp phiên bản:**
  - Đồng bộ số hiệu phiên bản lên **2.2.0** trên toàn bộ giao diện, `package.json` và 16 học phần.

---

## [v2.1.1] - 2026-11-17

- Tách và chuẩn hóa từ file đơn lẻ `2.1.1.html` thành cấu trúc thư mục mô-đun (`index.html`, `styles/`, `data/courses/`, `js/`, `scripts/`).
- Tích hợp 16 học phần (Y2 & Y5) với tổng cộng 2.627 câu hỏi và tình huống lâm sàng chuẩn ĐHYHN.
- Thiết lập GitHub Actions tự động kiểm tra (`npm run check`) và triển khai lên GitHub Pages & Vercel.
