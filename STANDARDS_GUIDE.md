# 📘 Bộ Tiêu Chuẩn Toàn Diện & Cẩm Nang Duy Trì Webapp Học Y Khoa ĐHYHN (Y1–Y6)

> **Tài liệu chuẩn mực duy nhất (Single Source of Truth)** dành cho **AI Agent, Lập trình viên, Ban biên soạn đề và Cộng tác viên** khi nạp câu hỏi mới, mở rộng học phần, bảo trì mã nguồn hoặc nâng cấp tính năng cho [Webapp-hoc-DHYHN](https://github.com/Killer6534skyd/Webapp-hoc-DHYHN).
>
> **Phiên bản tham chiếu:** `v2.5.1` (**21 Học phần • 4.902 Câu hỏi • 335 Chùm Case Lâm sàng**)

---

## 🎯 Mục lục Nhanh

1. [Tuyên Ngôn 5 Nguyên Tắc Bất Di Bất Dịch (Zero-Harm Guardrails)](#1--tuyên-ngôn-5-nguyên-tắc-bất-di-bất-dịch)
2. [Chuẩn Chính Xác Y Khoa — Chống Chế & Bịa Kiến Thức](#2--chuẩn-chính-xác-y-khoa--cấm-chếbịa-kiến-thức)
3. [Tiêu Chuẩn Câu Hỏi & Học Phần Khi Import Vào Webapp](#3--tiêu-chuẩn-dữ-liệu-câu-hỏi--học-phần-khi-import)
4. [Quy Chuẩn Riêng Cho Câu Hỏi Thân Chung (Case Lâm Sàng) & Chống Rò Rỉ](#4--quy-chuẩn-câu-hỏi-thân-chung-case-lâm-sàng--chống-rò-rỉ)
5. [Kiến Trúc Hệ Thống & Danh Mục Tính Năng Cốt Lõi Cần Bảo Toàn](#5--kiến-trúc-hệ-thống--danh-mục-tính-năng-cốt-lõi-bắt-buộc-giữ)
6. [Quy Trình Chuẩn (SOP) Thêm Đề, Thêm Môn & Cập Nhật Giao Diện](#6--quy-trình-chuẩn-sop-thêm-đề-thêm-môn--bảo-trì-code)
7. [Cổng Kiểm Định Tự Động & Checklist Bàn Giao Cho AI / Maintainer](#7--cổng-kiểm-định-tự-động--checklist-bàn-giao-cho-ai--người-duy-trì)

---

## 1. 🚨 Tuyên Ngôn 5 Nguyên Tắc Bất Di Bất Dịch

Mọi chỉnh sửa dù nhỏ nhất trên dữ liệu hay mã nguồn **bắt buộc** tuân thủ 5 nguyên tắc sống còn sau:

| # | Nguyên tắc | Vi phạm sẽ gây hậu quả gì? |
| :-: | :--- | :--- |
| **1** | **KHÔNG chế, bịa hay tự ý sửa kiến thức y khoa** | Sinh viên ôn sai phác đồ, sai liều thuốc, sai ngưỡng chẩn đoán — ảnh hưởng trực tiếp đến thi cử và thực hành lâm sàng. |
| **2** | **KHÔNG làm rò rỉ đáp án hay giải thích gộp ở câu Thân chung** | Làm lộ đáp án các câu con kế tiếp trong Case và làm học viên không hiểu lý do các phương án nhiễu sai. |
| **3** | **KHÔNG đổi `id` câu cũ và `storageNamespace` của môn đã phát hành** | Làm hỏng/mất toàn bộ tiến độ (`answers`, `srsMap`, `bookmarks`, `inlineComments`, `sessions`) đang lưu trong `localStorage` của người dùng. |
| **4** | **KHÔNG dùng ES Modules (`import`/`export`) hoặc Build Step phá Single-HTML** | Làm gãy bản đóng gói offline `scripts/build-single-html.py` và chạy trực tiếp qua `file://`. |
| **5** | **KHÔNG bao giờ commit khi chưa pass `npm run check` & `npm run build:single`** | GitHub Actions (`.github/workflows/deploy-pages.yml`) sẽ chặn deploy GitHub Pages hoặc đẩy lỗi lên production Vercel. |

---

## 2. 🩺 Chuẩn Chính Xác Y Khoa — Cấm Chế/Bịa Kiến Thức

### 2.1. Tháp Nguồn Tham Chiếu Bắt Buộc (Evidence Hierarchy)
Khi hiệu đính, giải thích hoặc kiểm tra đáp án câu hỏi, AI và người biên soạn **chỉ được đối chiếu** theo thứ tự ưu tiên:

1. **Giáo trình chính thức của Đại học Y Hà Nội (ĐHYHN)** (Bộ môn Tâm thần, Nội, Ngoại, Nhi, Sản, Ung thư, Truyền nhiễm, PHCN, Da liễu, YHCT, Sinh học/Hóa sinh Y1, S2.2/S2.7/S2.8/S2.11, Tin học Stata...).
2. **Hướng dẫn Chẩn đoán & Điều trị / Thông tư / Quyết định hiện hành của Bộ Y tế Việt Nam** (VD: `QĐ 2058/QĐ-BYT`, `Thông tư 51/2017/TT-BYT` về Phản vệ, phác đồ Chống lao quốc gia `2RHZE/4RHE`, phác đồ SXH Dengue...).
3. **Phân loại & Hướng dẫn Quốc tế được ĐHYHN áp dụng trực tiếp** (`ICD-10`, `DSM-5`, `GINA`, `GOLD`, `ESC`, `CANMAT`, `NICE`, `AJCC/TNM`).

### 2.2. Những Điều Cấm Tuyệt Đối Khi Biên Soạn Dữ Liệu Y Khoa
- ❌ **Cấm bịa kiến thức / tự suy đoán câu hỏi mới:** Không tự nghĩ thêm câu hỏi không có trong đề gốc/tài liệu đính kèm khi user yêu cầu nhập bộ đề có sẵn.
- ❌ **Cấm bịa số liệu & trích dẫn giả:** Tuyệt đối không tự đặt tên Quyết định Bộ Y tế, số năm xuất bản, ngưỡng nồng độ xét nghiệm, liều mg/kg, hay chế ra URL tham khảo không có thật (`ref_url`). Nếu không có link xác thực 100%, để `"ref_url": ""` thay vì bịa link!
- ❌ **Cấm âm thầm sửa đáp án gốc mà không ghi chú:** Nếu đáp án tô vàng/khoanh trong đề review gốc (PDF/Excel sinh viên) **đúng theo ĐHYHN** → giữ nguyên. Nếu đề gốc tô vàng **SAI rõ ràng về mặt y khoa** (hoặc bẫy đơn vị) → **bắt buộc** giữ dấu vết bằng:
  - `"is_trap": true`
  - `"trap_note": "Giải thích rõ đề gốc khoanh/tô vàng phương án X (sai vì...), đáp án chuẩn theo Giáo trình ĐHYHN / Bộ Y tế là Y."`
- ❌ **Cấm làm biến dạng ý nghĩa đề gốc khi gặp biến thể khóa khác nhau:** Các khóa (`K117`, `K118`, `K120`, `K121`, `K123`, `K124`, `37HMU`, `EC`, `ISSR`, `ALC`) có thể hỏi cùng bệnh nhưng khác số liệu (tuổi, thời gian khởi phát, liều, giá trị XN) dẫn đến đáp án đúng khác nhau. **Phải giữ riêng từng biến thể** nếu khác ngữ cảnh lâm sàng hoặc khác đáp án, tuyệt đối không gộp ép làm sai ngữ cảnh!
- ❌ **Cấm để sót chữ viết tắt khẩu ngữ / rác ghi chú trong đề và đáp án:**
  - Nếu đề gốc bị khuyết phương án nhiễu (chỉ ghi `A. ... B. ...` hoặc `C. …`), chỉ phục dựng phương án nhiễu hợp lý về y khoa (khác biệt rõ ràng với đáp án đúng, không gây tranh cãi đúng-sai kép) để câu hỏi đạt đủ 4 phương án A–D chuẩn ĐHYHN.
  - **Cấm tuyệt đối** để lọt các cụm rác như: `phục dựng`, `đã sửa`, `đáp án thay đổi`, `đáp án gốc`, `phương án câu 2`, `bị khuyết`, `thiếu phương án`, `hoy đại loại`, `viêm gì đấy`, `giữ nguyên đáp án`, `chọn cái này`, `...`, `…` hoặc chỉ có `"C."` rỗng.

---

## 3. 📦 Tiêu Chuẩn Dữ Liệu Câu Hỏi & Học Phần Khi Import

Hệ thống hỗ trợ 2 con đường nạp dữ liệu:
1. **Thêm vào mã nguồn tĩnh (`data/courses/<course_id>.js`)** — áp dụng cho kho đề chính thức trên GitHub.
2. **Nhập JSON trực tiếp trên trình duyệt (`js/question-manager.js` → `importQuestionsArray`)** — áp dụng cho người dùng tự nạp vào `localStorage`.

Cả 2 con đường **đều phải tuân thủ** đúng schema dưới đây.

### 3.1. Schema Chuẩn Của Một Học Phần (`COURSE_BANKS_DATA['<id>']`)

Mỗi file trong `data/courses/<id>.js` gán một object vào `COURSE_BANKS_DATA['<id>']`:

```js
/**
 * Học phần: <shortName> (<year>)
 * Số câu hỏi: <N>
 */
COURSE_BANKS_DATA['s38_tam_than'] = {
  id: 's38_tam_than',                         // Bắt buộc trùng key của file và COURSE_SCRIPT_MANIFEST
  year: 'Y5',                                 // Bắt buộc thuộc ['Y1','Y2','Y3','Y4','Y5','Y6']
  yearLabel: 'Năm thứ 5 (Y5 - Lâm sàng Chuyên khoa)',
  badgeColor: 'purple',                       // teal | sky | indigo | purple | rose | amber | emerald | slate
  icon: '🧠',
  shortName: 'Tâm thần học (S3.8 & K120)',    // Ngắn gọn để hiển thị trên thẻ Course Hub & TopBar
  subjectName: 'Hệ Thống Ôn Tập & Thi Thử Tâm Thần Học (S3.8 Y5 Mới & Review YK1 K120)',
  subtitle: 'Giáo trình Tâm thần học - ĐHYHN ...',
  storageNamespace: 'hmu_s38_tam_than_v210',  // CỰC KỲ QUAN TRỌNG: Duy nhất toàn hệ thống, KHÔNG ĐƯỢC ĐỔI SAU KHI PHÁT HÀNH
  defaultExamCount: 40,
  defaultExamMinutes: 30,
  defaultExamLabel: 'Đề chuẩn Tâm thần học (S3.8 & K120) ĐHYHN: 40 câu ngẫu nhiên (30 phút)',
  topicHeaderLabel: 'Phân tích năng lực theo Chuyên đề / Bài giảng Tâm thần học',
  goalNoteDefault: 'Nắm vững toàn bộ kiến thức, bẫy đề thi và tình huống lâm sàng...',
  partOrder: ['Phần I', 'Phần II', '...'],    // Thứ tự hiển thị Phần trong Bộ lọc & Quản lý
  partNames: { 'Phần I': 'Phần I: Tên đầy đủ (X câu)' },
  partTitleMap: { 'Phần I': 'PHẦN I: TÊN ĐẦY ĐỦ (X CÂU)' },
  topicsList: ['Chủ đề 1', 'Chủ đề 2'],       // Khớp với q.topic
  questions: [ /* Mảng đối tượng câu hỏi */ ],
  clusters: { /* Bản đồ chùm Case lâm sàng — xem Mục 4 */ }
};
```

> ⚠️ **Quy tắc `id` và `num` khi cập nhật môn đã có:**
> - **KHÔNG BAO GIỜ** chèn câu mới vào giữa mảng rồi đánh lại `num`/`id` của các câu cũ! Điều đó sẽ làm sai lệch đáp án đã làm (`answers["q_50"]`) và lịch SRS (`srsMap["q_50"]`) của mọi sinh viên đang học.
> - Câu hỏi mới **luôn phải nối tiếp vào cuối** `course.questions` với `num = maxNum + 1`, `id = "q_" + num`.

### 3.2. Schema Chuẩn Của Từng Câu Hỏi (`questions[]`)

```json
{
  "id": "q_222",
  "num": 222,
  "part": "Phần VII",
  "part_title": "PHẦN VII: REVIEW TÂM THẦN HỌC ĐỢT 1 – YK2 K120 (47 CÂU)",
  "topic": "Rối loạn nhận thức",
  "q": "Câu 222 (LEC1 - Câu 1 - Đợt 1 YK2 K120). Nhóm thuốc nào được lựa chọn đầu tay trong điều trị trầm cảm ở người cao tuổi?",
  "options": [
    "A. Thuốc chống loạn thần (an thần kinh)",
    "B. SSRI (Thuốc ức chế tái hấp thu serotonin chọn lọc)",
    "C. Thuốc chống trầm cảm ba vòng (TCA)",
    "D. Cả 3 nhóm thuốc trên"
  ],
  "correct_idx": 1,
  "ans": "B. SSRI (Thuốc ức chế tái hấp thu serotonin chọn lọc)",
  "hint": "Gợi ý: Tập trung vào nhóm thuốc chống trầm cảm ít tác dụng phụ kháng cholinergic và tim mạch ở người cao tuổi.",
  "exp": "📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN & BỘ Y TẾ):\n...\n\n🔍 PHÂN TÍCH TẠI SAO CÁC PHƯƠNG ÁN KHÁC SAI & TRƯỜNG HỢP ÁP DỤNG:\n- A sai: ...\n- C sai: ...\n- D sai: ...",
  "ref_label": "Giáo trình Tâm thần học ĐHYHN • ICD-10 / DSM-5",
  "ref_url": "",
  "is_trap": false,
  "trap_note": "",
  "stem_id": "case_optional_id",
  "media": []
}
```

### 3.3. Quy Chuẩn Chi Tiết Cho Từng Trường Dữ Liệu

1. **`q` (Thân câu hỏi):**
   - Ghi rõ tiền tố `Câu <num> (<Nguồn/Đợt nếu có>). <Nội dung chuẩn hóa>`.
   - Viết đầy đủ câu hỏi hoàn chỉnh về ngữ pháp y khoa, thống nhất đơn vị (`mmol/L`, `mg/dL`, `mmHg`, `ICD-10`, `DSM-5`), không chứa phần trả lời A/B/C/D bị dính vào thân câu.
2. **`options` (Mảng phương án):**
   - Tối thiểu 2 phần tử, chuẩn trắc nghiệm là 4 phần tử (`"A. ..."`, `"B. ..."`, `"C. ..."`, `"D. ..."`).
   - **Nếu là câu Tự luận:** Quy ước duy nhất `options: ["A. Xem đáp án / Hướng dẫn trả lời tự luận", "B. Câu hỏi tự luận (nhấn Hiện đáp án để đối chiếu)"]` và `correct_idx: 0`.
   - **Cấm dính đáp án kép** trong 1 lựa chọn (VD sai: `"B. Vận động D. Cảm giác"`).
   - **Cấm dính nội dung câu hỏi kế tiếp** (VD sai: `"D. Tăng sinh hoạt hằng ngày Câu 3: Người lớn 60 tuổi..."`).
   - **Cân bằng ngoặc đơn:** Số lượng `(` phải bằng `)` trong từng phương án (không bị cắt cụt chuỗi).
   - **Không trùng lặp phương án:** Các lựa chọn sau khi bỏ tiền tố `A./B./C./D.` phải khác nhau hoàn toàn.
   - **Không lạm dụng phương án `...`:** Tuyệt đối không kết thúc phương án bằng `...` hoặc `…`.
3. **`correct_idx` & `ans`:**
   - `correct_idx` là số nguyên `0..options.length - 1` trỏ đúng vào phương án chuẩn.
   - `ans` **PHẢI CHỈ CHỨA DUY NHẤT ĐÁP ÁN CỦA CÂU HỎI ĐÓ** (trùng khớp với `options[correct_idx]`).
4. **`hint` (Gợi ý lâm sàng):**
   - Gợi ý định hướng tư duy (cơ chế, nhóm thuốc, tiêu chuẩn thời gian), **hạn chế ghi lộ trực tiếp chữ cái đáp án** nếu dùng cho chế độ Active Recall.
5. **`exp` (Giải thích chuyên môn — Bắt buộc chuẩn 2 phần):**
   - **Phần 1 (`📖 GIẢI THÍCH CHI TIẾT ĐÁP ÁN ĐÚNG (GIÁO TRÌNH ĐHYHN & BỘ Y TẾ):`):** Nêu rõ lý do đúng, cơ chế bệnh sinh, tiêu chuẩn ICD-10/DSM-5 hoặc phác đồ điều trị.
   - **Phần 2 (`🔍 PHÂN TÍCH TẠI SAO CÁC PHƯƠNG ÁN KHÁC SAI & TRƯỜNG HỢP ÁP DỤNG:`):** Phân tích **từng chữ cái phương án nhiễu còn lại** (VD nếu `correct_idx = 1` tức `B`, bắt buộc phải có đầy đủ phân tích cho `A`, `C`, `D`), giải thích rõ **vì sao sai trong ca này** và **khi nào phương án đó mới đúng** (nếu là chẩn đoán phân biệt hữu ích).
   - **Phần 3 (nếu có `🛠️ HIỆU ĐÍNH ĐỀ & ĐỐI CHIẾU ĐÁP ÁN GỐC:`):** Chỉ nói về lịch sử hiệu đính của **riêng câu đó**, không tổng hợp đáp án các câu khác.
6. **`media` (Tùy chọn):**
   - Mảng các đối tượng `{ type: "image" | "audio" | "video", url: "...", caption: "...", occlusions?: [...] }`.
   - Ưu tiên ảnh nén nhẹ (`webp`/`jpg`) hoặc URL ổn định để tránh làm phình quá mức file đóng gói `dist/webapp-dhyhn-bundle.html`.

---

## 4. 🔗 Quy Chuẩn Câu Hỏi Thân Chung (Case Lâm Sàng) & Chống Rò Rỉ

> Đây là lỗi nghiêm trọng từng xảy ra ở `#107`, `#110` (và nhiều Case cũ) và **ĐÃ ĐƯỢC KHÓA CHẶN VĨNH VIỄN**. Mọi dữ liệu import sau này bắt buộc tuân thủ:

### 4.1. Cấu Trúc Khai Báo Case (`course.clusters` + `q.stem_id`)
1. Mỗi bệnh án chung khai báo trong `course.clusters`:
   ```js
   "case_s38_tam_than_d1_01": {
     "id": "case_s38_tam_than_d1_01",
     "title": "Case lâm sàng (Đợt 1 YK2 K120): Ngưng thở khi ngủ do tắc nghẽn (OSA) (Câu 234–236)",
     "vignette": "Bệnh nhân nam, 45 tuổi, làm nghề lái xe, béo phì, hút thuốc lá...",
     "qIds": ["q_234", "q_235", "q_236"]
   }
   ```
2. Mỗi câu hỏi thuộc Case đó gắn `"stem_id": "case_s38_tam_than_d1_01"`, đặt tên rõ `Ý 1/3`, `Ý 2/3`, `Ý 3/3`.
3. Cơ chế runtime [`syncQuestionsBankWithCustomizations()`](js/state.js) sẽ tự động ánh xạ `stem_title`, `stem_vignette`, `stem_index`, `stem_total` và tính điểm phạt chùm Case trong [`calculateScoreWithStemPenalty()`](js/state.js).

### 4.2. 4 Quy Tắc Bất Biến Cho Từng Tiểu Câu Trong Case
1. **Không rò rỉ đáp án toàn Case trong `ans`:**
   - ❌ CẤM: `"Câu 2: C. Chức năng thận và TSH (Tổng hợp Case Câu 7: Câu 1: A... | Câu 2: C... | Câu 3: A...)"`
   - ✅ CHUẨN: `"C. Chức năng thận và TSH (nếu dùng Lithium)"`
2. **Không dùng chung 1 `exp` đổ cả 3–6 câu con vào mỗi câu:**
   - ❌ CẤM: Câu Ý 2/6 lại in nguyên `1. Câu 1 ... 2. Câu 2 ... 3. Câu 3 ... 4. Câu 4 ...` (làm lộ hết đáp án câu sau khi đang bật Chế độ Gia sư hoặc mở khóa Case từng bước!).
   - ✅ CHUẨN: Mỗi câu Ý `k/N` chỉ chứa phân tích **chuyên biệt cho câu hỏi `k` đó** trên nền bệnh sử Case.
3. **Bắt buộc giải thích từng phương án sai cho TỪNG tiểu câu:**
   - Không được giải thích hời hợt kiểu `- Câu 1: B, C sai; - Câu 3: D sai` rồi bỏ trống không giải thích phương án sai của Câu 2! Mọi câu Ý `k/N` đều phải phân tích rõ toàn bộ các phương án nhiễu của **chính nó**.
4. **Cấm mượn phương án của tiểu câu khác làm nhiễu (Cross-polluted Distractors):**
   - VD lỗi từng gặp ở Tâm thần `#111`, `#113`, `#114`: Hỏi về *Chẩn đoán / Yếu tố di truyền / Tiên lượng* lại gắn đáp án nhiễu `"C. Nói nhiều, tiêu xài hoang phí"`, `"D. Buồn chán mệt mỏi"` lấy từ Câu Ý 1/6.
   - Mọi phương án nhiễu của tiểu câu nào phải cùng **phạm trù lâm sàng** với câu hỏi đó (hỏi thuốc → 4 thuốc; hỏi xét nghiệm → 4 cận lâm sàng; hỏi tiên lượng → 4 kết cục).

---

## 5. 🏗️ Kiến Trúc Hệ Thống & Danh Mục Tính Năng Cốt Lõi Bắt Buộc Giữ

### 5.1. Kiến Trúc Kỹ Thuật & Ràng Buộc Runtime
- **Ngăn xếp công nghệ:** Pure Vanilla JavaScript + HTML5 (`index.html`) + CSS Custom Properties (`styles/main.css`) + Tailwind CSS v3.4.17 CDN.
- **Không dùng ES Module (`import`/`export`) ở code chạy browser:** Toàn bộ file trong `data/` và `js/` dùng global scope theo đúng thứ tự nạp `<script>` cuối `index.html`, để [`scripts/build-single-html.py`](scripts/build-single-html.py) có thể đóng gói thành 1 file HTML độc lập chạy hoàn toàn qua `file://`.
- **Thứ tự nạp Script bất biến trong `index.html`:**
  1. `data/courses-init.js` (khởi tạo `var COURSE_BANKS_DATA = {}`)
  2. Toàn bộ 21+ file `data/courses/*.js`
  3. `data/courses-bootstrap.js` (`COURSE_SCRIPT_MANIFEST`, `sanitizeSingleQuestionAnswer`, `hydrateCourseData`)
  4. `js/state.js` → `js/study.js` → `js/exam.js` → `js/flashcard.js` → `js/analytics.js` → `js/profiles-cloud.js` → `js/question-manager.js` → `js/annotations.js` → `js/clinical-tools.js` → `js/pro-tools.js` → `js/theme-studio.js` → `js/study-advanced.js` → `js/exam-analytics-pro.js` → `js/course-hub.js` → `js/init.js` (luôn cuối cùng!).

### 5.2. Bản Đồ 15 Module JavaScript & Vai Trò Bắt Buộc Bảo Toàn

| Module | Trách nhiệm Cốt lõi & Hàm/Biến Không Được Phá Vỡ |
| :--- | :--- |
| [`js/state.js`](js/state.js) | State toàn cục (`QUESTIONS_BANK`, `userProgress`, `examState`, `activeSubjectConfig`), `loadProgress()`, `saveProgress()`, `syncQuestionsBankWithCustomizations()`, `calculateScoreWithStemPenalty()`, `updateQuestionSrs()`, `switchTab()`, nhớ vị trí cuộn từng Tab (`tabScrollPositions`). |
| [`js/course-hub.js`](js/course-hub.js) | Cổng chọn môn theo năm `Y1–Y6` (`openCourseHubModal()`), chuyển học phần nóng không mất dữ liệu (`switchActiveCourse()`), tạo học phần mới lưu vào `hmu_custom_courses_catalog_v1`, đổi cấu hình tên môn (`openSubjectConfigModal()`), copy prompt (`copyPromptTemplateText()`). |
| [`js/study.js`](js/study.js) | Ôn tập tiến độ mượt 35 câu/đợt (`renderStudyListProgressive`), lọc theo Phần/Chủ đề/Trạng thái/Hash `#ID`, Active Recall ẩn phương án, gạch loại trừ phương án, render Media & Lightbox, `renderAnswerBoxContentHtml` (3 chế độ: Đầy đủ / Vắn tắt / Chỉ đáp án). |
| [`js/study-advanced.js`](js/study-advanced.js) | Split-pane Case lâm sàng dài, chế độ 1 câu (`Single-Question Stepper`), phát hiện câu biến thể (`X biến thể`), Multi-Filter Presets, Chip lọc khóa/nguồn (`K117..K124`, `37HMU`, `EC`), Tự gõ đáp án Free-Recall, Mở khóa Case từng bước, Luyện Đúng/Sai, Từ điển & Tooltip 75+ viết tắt Y khoa, Chế độ Sinh tồn 3 mạng, TTS tự nhẩm 5s, Tạo mã QR thuần JS & Chia sẻ Gói `#pack=`. |
| [`js/exam.js`](js/exam.js) | Động cơ Thi thử bấm giờ: Preset/Tự chọn/Mix liên môn (`Cross-Course`), đảo câu + đảo phương án độc lập (`optionOrders`), tính điểm & phạt Case thân chung, màn hình Review (Tất cả / Sai / Đúng), làm lại câu sai, chia sẻ thử thách `#challenge=`. |
| [`js/exam-analytics-pro.js`](js/exam-analytics-pro.js) | Chế độ Gia sư trong thi (`Tutor Mode`), bôi vàng dữ kiện trong đề thi, Khóa câu đã qua & chia Block, so sánh phong độ giữa các lần thi, phát hiện Đọc ẩu (`<5s` sai) vs Đắn đo (`≥60s`), Ngăn Lâm sàng Tab 5 Thuốc thiết yếu, Auto Cheat Sheet A4, Phễu SRS 7 ngày, Radar từ khóa bẫy, Bảng quy đổi điểm ĐHYHN, Sức khỏe bộ nhớ & Smart JSON Merge 2 thiết bị, Khôi phục đề khi sập tab (`hmu_exam_draft_recovery_v1`). |
| [`js/flashcard.js`](js/flashcard.js) | Flashcard 3D lật thẻ, Cloze Blank Masking, đánh giá SRS 3–4 mức (Khó/Vừa/Dễ), phím tắt `Space`, `1/2/3`, `←/→`. |
| [`js/analytics.js`](js/analytics.js) | Dashboard thống kê tỷ lệ đúng theo chủ đề, SVG Score Trend, Topic Heatmap, Xuất/Nhập toàn bộ backup JSON đa học phần, Bảng Phím Tắt (`?`). |
| [`js/pro-tools.js`](js/pro-tools.js) | Bảng Chọn câu Trực quan ngay đầu trang & Pop-up mọi lúc (`G` / `openQuestionNavigatorModal()`), Tìm kiếm toàn cục 21 môn (`Ctrl+K` / `openGlobalSearchModal()`), Đọc giọng Tiếng Việt TTS, Pomodoro + Tiếng mưa/Brown Noise, Error Tagging, High-Yield Pinboard, Print/PDF A4 & Export Anki TSV, Image Occlusion Editor. |
| [`js/clinical-tools.js`](js/clinical-tools.js) | Ngăn Tra cứu Lâm sàng trượt bên (`L` / `openClinicalDrawer()`): Giá trị Xét nghiệm bình thường, Thang điểm (Glasgow, CURB-65, APGAR...), Công thức Y khoa, Cấp cứu/Phác đồ Bộ Y tế. |
| [`js/annotations.js`](js/annotations.js) | Bôi highlight nhiều màu & ghi chú bình luận neo trực tiếp vào text câu hỏi/giải thích (`inlineHighlights`, `inlineComments`). |
| [`js/question-manager.js`](js/question-manager.js) | Thêm/Sửa/Xóa câu hỏi trực tiếp trên Web, quản lý & nhóm Case thân chung, Lịch sử chỉnh sửa tự động lưu 7 ngày (`questionEditHistory`), Kiểm tra trùng lặp `≥ 85%` & Nhập hàng loạt JSON (`importQuestionsArray`), Xuất Errata Patch. |
| [`js/profiles-cloud.js`](js/profiles-cloud.js) | Đa hồ sơ học tập trên 1 trình duyệt (`profilesRegistry`), đồng bộ Cloud Vault / Google / Microsoft (`cloudSync`). |
| [`js/theme-studio.js`](js/theme-studio.js) | 10 Bảng màu Giao diện (`light`, `dark`, `sepia`, `matcha`, `sage`, `rose`, `sky`, `aurora`, `berry`, `starry`), 8 Hình nền Mây Trời (`assets/themes/*.jpg`) + chỉnh độ mờ `12–65%`, 5 Font Y khoa (`IBM Plex Sans`, `Inter`, `Source Sans 3`, `Source Serif 4`, `STIX Two Math`), Chế độ 1 Tay (Thumb Mode). |
| [`js/init.js`](js/init.js) | Điểm khởi động `DOMContentLoaded`: khôi phục theme, sidebar, preferences, nạp môn học cuối cùng, bắt URL `#challenge=` / `#pack=`, đăng ký Service Worker `sw.js`. |

### 5.3. Bảng Khoá Lưu Trữ `localStorage` & DOM IDs Tuyệt Đối Không Đổi Tên
- **Khóa cấp hệ thống (Global):**
  - `hmu_active_course_id_v1` — Môn học đang mở
  - `hmu_custom_courses_catalog_v1` — Danh sách học phần do người dùng tự tạo
  - `hmu_hide_course_hub_on_startup_v1` — Ẩn/hiện Course Hub khi mở web
  - `hmu_template_subject_meta_v1` — Ghi đè tên môn học trong chế độ template
  - `hmu_ui_theme_v1`, `hmu_ui_wallpaper_v1`, `hmu_ui_wp_opacity_v1`, `hmu_ui_one_handed_v1` — Theme Studio
  - `hmu_study_display_prefs_v1` — Font chữ, cỡ chữ, mật độ thẻ, ẩn đáp án, auto-explain
  - `hmu_exam_draft_recovery_v1` — Lưu nháp phòng thi chống mất bài
- **Khóa theo từng môn (Per-course, phụ thuộc `storageNamespace`):**
  - `<storageNamespace>_progress` (`STORAGE_KEY`)
  - `<storageNamespace>_profiles` (`PROFILES_REGISTRY_KEY`)
  - `<storageNamespace>_cloud_vault` (`CLOUD_VAULT_KEY`)
- **DOM IDs bắt buộc giữ trong `index.html`:**
  - `#view-study`, `#view-exam`, `#view-flashcard`, `#view-analytics`, `#view-user`, `#view-manage`, `#view-guide`
  - `#promptTpl1`, `#promptTpl2`, `#promptTpl3`, `#promptTpl4` (bắt buộc tồn tại để `copyPromptTemplateText()` hoạt động!)
  - `#topBarCoursesListWrapper` + các nút `#quickCourseBtn-<course_id>` (khớp số câu chính xác!)
  - Các Modal: `#courseHubModal`, `#themeStudioModal`, `#clinicalDrawer`, `#questionNavModal`, `#globalSearchModal`, `#customDataModal`, `#confirmModal`

### 5.4. Quy Tắc CSS Theme & Khả Năng Đọc
- Toàn bộ giao diện mới thêm vào `index.html` hoặc các module `js/*.js` **phải tương thích cả 10 Theme (6 Light/Pastel + 4 Dark) và chế độ có Hình nền Mây Trời (`body.has-sky-wallpaper`)**:
  - Sử dụng class `.app-card`, `.app-input`, `.app-select` thay vì hardcode màu nền/viền không hỗ trợ dark mode.
  - Nếu dùng utility Tailwind `bg-white`, `bg-slate-50`, `text-slate-900`, hãy kiểm tra phần override `[data-theme="dark"]` và `[data-palette=...]` trong [`styles/main.css`](styles/main.css) để chữ luôn đủ độ tương phản.
  - Nội dung câu hỏi/phương án/giải thích cần gắn class `.study-scalable-text` để hưởng tính năng phóng to/thu nhỏ cỡ chữ và đổi 5 font Y khoa.

---

## 6. 🔄 Quy Trình Chuẩn (SOP) Thêm Đề, Thêm Môn & Bảo Trì Code

### SOP 1: Nạp Thêm Câu Hỏi Vào Một Học Phần Đã Có (VD: Tâm thần, Nội, Sản...)
1. **Đọc tài liệu nguồn (Excel/Word/PDF):** Trích xuất đầy đủ câu hỏi, phương án gốc, ghi chú bẫy nếu có.
2. **Chống trùng lặp & Chuẩn hóa Y khoa:**
   - So sánh với ngân hàng hiện có của học phần (chú ý biến thể khóa/nguồn — chỉ bỏ câu trùng 100% cả câu hỏi lẫn ngữ cảnh & đáp án).
   - Chuẩn hóa thuật ngữ, bổ sung đầy đủ 4 phương án, kiểm tra `correct_idx` & `ans` khớp 100%, viết `exp` chi tiết 2 phần (đáp án đúng + phân tích tất cả phương án sai).
3. **Nối tiếp dữ liệu vào `data/courses/<course_id>.js`:**
   - Đánh số `num` nối tiếp (`maxNum + 1`, không chèn giữa làm đổi `id` cũ).
   - Nếu là câu hỏi mới thuộc phần mới (VD `Phần VII`), cập nhật đồng bộ: `partOrder`, `partNames`, `partTitleMap`, `topicsList`, `subtitle`.
   - Nếu có Case thân chung mới, thêm vào `course.clusters` và gắn `stem_id` cho từng câu con theo đúng **Mục 4** (không rò rỉ đáp án Case, không gộp giải thích).
4. **Cập nhật các nhãn đếm đồng bộ toàn dự án:**
   - Nút `#quickCourseBtn-<course_id>` trong [`index.html`](index.html) (`#topBarCoursesListWrapper`).
   - Tổng số câu hỏi & số Case ở `<title>`, footer và `#view-guide` trong `index.html`, `package.json`, [`assets/banner-v250.svg`](assets/banner-v250.svg), [`README.md`](README.md), [`js/analytics.js`](js/analytics.js) (`Ctrl + K` text), [`CHANGELOG.md`](CHANGELOG.md).
5. **Chạy kiểm định bắt buộc:** `npm run check && npm run build:single` (và xóa thư mục `dist/` sau khi kiểm tra đóng gói nếu không cần commit file build).

### SOP 2: Thêm Một Học Phần Hoàn Toàn Mới (Y1–Y6)
1. Chọn `course_id` dạng `snake_case` không trùng (VD: `noi_khoa_y4`) và `storageNamespace` duy nhất (VD: `hmu_noi_khoa_y4_v1`).
2. Tạo file `data/courses/<course_id>.js` đúng Schema ở Mục 3.1.
3. Đăng ký vào **`COURSE_SCRIPT_MANIFEST`** trong [`data/courses-bootstrap.js`](data/courses-bootstrap.js).
4. Trong [`index.html`](index.html):
   - Thêm `<script src="data/courses/<course_id>.js"></script>` trước `data/courses-bootstrap.js`.
   - Thêm nút `<button type="button" id="quickCourseBtn-<course_id>" data-course-year="Y4" ...>` trong `#topBarCoursesListWrapper`.
   - Cập nhật số lượng môn trên tab năm học (`Y4 (1)`...) ở TopBar & `#courseHubYearTabs`.
5. Cập nhật `README.md`, `CHANGELOG.md` và chạy `npm run check && npm run build:single`.

### SOP 3: Nâng Cấp Tính Năng Giao Diện / Module JS Mới
1. Nếu thêm file JS/CSS hoặc hình nền/font mới:
   - Nạp đúng thứ tự trong `index.html`.
   - Thêm đường dẫn tài nguyên vào `CORE_ASSETS` trong [`sw.js`](sw.js) và **tăng `CACHE_NAME`** (VD `'webapp-hoc-dhyhn-v2.5.2'`) để PWA tự làm mới cache cho người dùng cũ.
2. Kiểm tra cú pháp từng file JS bằng `node --check`.
3. Mọi state mới cần lưu bền vững phải đưa vào `userProgress` (nếu gắn với học phần) hoặc một key `hmu_*_v1` rõ ràng (nếu toàn cục), kèm giá trị mặc định an toàn khi nâng cấp từ dữ liệu `localStorage` cũ (`parsed.newField || default`).

---

## 7. ✅ Cổng Kiểm Định Tự Động & Checklist Bàn Giao Cho AI / Người Duy Trì

### 7.1. Hệ Thống Kiểm Định Tự Động 2 Lớp (Đang Hoạt Động)
1. **Lớp tĩnh tại CI & Local (`npm run check` → [`scripts/validate-project.js`](scripts/validate-project.js)):**
   - Kiểm tra 100% thẻ `<link>` / `<script>` nội bộ trong `index.html` tồn tại trên ổ đĩa.
   - Chạy `node --check` trên toàn bộ file JS (bao gồm cả file dữ liệu `data/` và logic `js/`).
   - Chạy `hydrateCourseData()` trên toàn bộ 21+ học phần và chặn cứng:
     - Sai `correct_idx`, rỗng phương án, trùng lặp phương án, cắt cụt ngoặc đơn `(` `)`.
     - Lọt văn bản meta/phục dựng trong câu hỏi hoặc phương án (`phục dựng`, `bị khuyết`, `phương án câu X`, `...`).
     - Dính ghép nhiều đáp án trong 1 lựa chọn hoặc dính nội dung câu hỏi kế tiếp (`21. Điều trị...`).
     - **Rò rỉ đáp án Case** trong `q.ans` (`Tổng hợp Case`, `Câu 1: ... | Câu 2: ...`).
     - **Đổ giải thích nhiều câu con** vào 1 câu hỏi có `stem_id`.
     - Thiếu giải thích từng phương án sai trên các câu thân chung Tâm thần học.
     - Trùng lặp `storageNamespace` giữa các môn, trùng `q.id`/`q.num`, `stem_id` hoặc `clusters.qIds` trỏ sai, và lệch số câu trên TopBar `index.html`.
2. **Lớp bảo vệ Runtime ([`sanitizeSingleQuestionAnswer`](data/courses-bootstrap.js) & [`importQuestionsArray`](js/question-manager.js)):**
   - Tự động tước bỏ tóm tắt đa câu nếu có dữ liệu lạ lọt qua khi hydrate hoặc khi người dùng tự nhập mảng JSON từ file ngoài.

### 7.2. Prompt Mẫu Dành Cho AI Khác Khi Tiếp Nhận Bảo Trì Repo Này

> Nếu bạn là một AI Assistant được giao nhiệm vụ bổ sung câu hỏi hoặc nâng cấp webapp này, hãy đọc trước [`STANDARDS_GUIDE.md`](STANDARDS_GUIDE.md), [`scripts/validate-project.js`](scripts/validate-project.js) và [`data/courses-bootstrap.js`](data/courses-bootstrap.js). Tuân thủ nghiêm ngặt:
> 1. **Tuyệt đối không bịa kiến thức y khoa, không bịa tài liệu/URL tham khảo, không tự ý sửa đáp án gốc nếu không đối chiếu Giáo trình ĐHYHN / Bộ Y tế và ghi `is_trap: true` + `trap_note`.**
> 2. **Câu mới luôn nối tiếp `num`/`id` cuối mảng, không làm thay đổi `id` câu cũ và `storageNamespace`.**
> 3. **Câu hỏi thân chung (`stem_id`) chỉ hiển thị duy nhất đáp án và giải thích của chính tiểu câu đó, kèm phân tích lý do sai của từng phương án nhiễu; tuyệt đối không chép nguyên đáp án hay giải thích của cả Case.**
> 4. **Luôn giữ tương thích `build-single-html.py` (không dùng ES modules), `sw.js`, 10 Themes & 8 Hình nền Mây Trời.**
> 5. **Trước khi kết thúc tác vụ, bắt buộc chạy `npm run check && npm run build:single` đạt 0 lỗi và dọn `dist/` trước khi commit.**

### 7.3. Checklist Nhanh Trước Khi Commit & Phát Hành Release

- [ ] Toàn bộ câu hỏi mới chuẩn y khoa theo Giáo trình ĐHYHN / Bộ Y tế, không chế/bịa, có `exp` phân tích cả đáp án đúng lẫn từng phương án sai.
- [ ] Không câu nào bị rò rỉ `(Tổng hợp Case ...)`, `|`, dính câu kế tiếp, hay thiếu `clusters`.
- [ ] Đã cập nhật đồng bộ số câu, phiên bản (`package.json`, `sw.js`, `index.html`, `README.md`, `CHANGELOG.md`, `js/analytics.js`, `js/question-manager.js`, `assets/banner-v250.svg`) nếu tăng phiên bản.
- [ ] Chạy `npm run check` → đạt 100% (0 lỗi).
- [ ] Chạy `npm run build:single` → build thành công `dist/webapp-dhyhn-bundle.html`, sau đó xóa thư mục tạm `dist/` (trừ khi muốn đính kèm file build vào GitHub Release Assets).
- [ ] Kiểm tra `git status -s` sạch sẽ, không chứa file rác `/tmp`, script tạm hoặc file Excel nội bộ không cần thiết.
