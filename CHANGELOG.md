# Changelog

Tất cả những thay đổi đáng chú ý của dự án **Hệ Thống Ôn Tập Y Khoa Đa Học Phần ĐHYHN (Y1–Y6)** sẽ được ghi nhận tại đây.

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
