# Hệ Thống Ôn Tập Y Khoa Đa Học Phần ĐHYHN (Y1–Y6)

Project này được tách và chuẩn hóa từ file đơn lẻ `2.1.1.html` (~7.5 MB) thành cấu trúc thư mục mô-đun để dễ quản lý, chỉnh sửa câu hỏi từng môn, kiểm tra lỗi tự động và triển khai lên GitHub Pages / Vercel (hiện tại là **Phiên bản 2.5.0** — xem chi tiết tại [CHANGELOG.md](CHANGELOG.md)).

Dùng thử tại:
- **Vercel:** https://tewnpuck.vercel.app/
- **GitHub Pages:** https://killer6534skyd.github.io/Webapp-hoc-DHYHN/

## Cấu trúc thư mục

```text
webapp-hoc-dhyhn/
├── index.html                        # Khung HTML chính & nạp CSS/JS
├── package.json                      # Các lệnh chạy dev, kiểm tra & đóng gói
├── .gitignore                        # Bỏ qua dist/, node_modules/, file tạm
├── .github/
│   └── workflows/
│       └── deploy-pages.yml          # Tự động kiểm tra & xuất bản lên GitHub Pages
├── assets/
│   └── themes/                       # 8 hình nền Mây Trời Mộng Mơ tối ưu offline PWA
├── styles/
│   └── main.css                      # CSS tùy chỉnh, 10 bảng màu Theme, kính mờ, Compact Mode & @media print
├── data/
│   ├── courses-init.js               # Khởi tạo COURSE_BANKS_DATA
│   ├── courses-bootstrap.js          # Nạp khóa học tự tạo từ localStorage & hydrate dữ liệu
│   └── courses/                      # 21 file dữ liệu riêng biệt (Y1, Y2, Y3, Y5)
│       ├── s12_nguyen_tu_phan_tu_te_bao.js
│       ├── s22_ntmd.js
│       ├── s27_tieu_hoa_dinh_duong.js
│       ├── s28_than_kinh_hanh_vi.js
│       ├── s211_sinh_duc_sinh_san.js
│       ├── tin_hoc_ung_dung_y3.js
│       ├── s310_truyen_nhiem.js
│       ├── s37_s38_ung_thu.js
│       └── ... (13 học phần khác)
├── js/
│   ├── state.js                      # State toàn cục, SRS SM-2, trộn phương án thông minh, mật độ & quota ngày
│   ├── study.js                      # Ôn tập, Ẩn A/B/C/D (Stem-First), 3 chế độ đáp án, nhãn lỗi & TTS
│   ├── exam.js                       # Thi thử thích ứng, Gia sư, Khóa câu/Block, Bôi vàng đề, Ma trận tự tin & khôi phục
│   ├── flashcard.js                  # Flashcard 3D tích hợp SRS & Chế độ Điền khuyết (Cloze)
│   ├── analytics.js                  # Dashboard 21 học phần, Study Streak, sao lưu All-in-One, phím tắt
│   ├── profiles-cloud.js             # Đa profile, đồng bộ Google/Microsoft & Apps Script
│   ├── question-manager.js           # Quản lý câu hỏi, media, Image Occlusion, Errata Patch & chống trùng lặp
│   ├── annotations.js                # Bôi đậm (highlight) & ghi chú (comment) trực tiếp trên văn bản
│   ├── clinical-tools.js             # Hằng số XN, 9 thang điểm, 7 công thức, 8 bảng so sánh & 💊 Thuốc thiết yếu
│   ├── pro-tools.js                  # Tìm toàn khóa Ctrl+K, Bộ chọn câu G, PDF/Anki, TTS 5s, Mã đề nhóm, Pomodoro, Pinboard
│   ├── theme-studio.js               # Kho 10 bảng màu giao diện, 8 hình nền mây trời & Chế độ Một tay Mobile
│   ├── study-advanced.js             # Chia đôi Case, Từng câu, Biến thể, Lọc đa ĐK, Free-Recall, Đúng/Sai, Sinh tồn, SVG QR, Gói ôn
│   ├── exam-analytics-pro.js         # Thuốc Lâm sàng, Cheat Sheet A4, Phễu SRS, Radar lỗ hổng, Giờ vàng, Tính điểm ĐHYHN, Gộp JSON
│   ├── course-hub.js                 # Quản lý danh sách học phần, đổi môn, tạo môn mới, prompt AI
│   └── init.js                       # Khởi chạy ứng dụng khi tải trang (DOMContentLoaded)
└── scripts/
    ├── validate-project.js           # Kiểm tra cú pháp JS & tính toàn vẹn 21 học phần (4.855 câu)
    └── build-single-html.py          # Đóng gói lại thành 1 file HTML duy nhất trong dist/
```

## Các lệnh thường dùng

- **Chạy thử trên máy (Local Dev Server):**
  ```bash
  npm start
  # hoặc: python3 -m http.server 8080
  ```
  Sau đó mở trình duyệt tại `http://localhost:8080`.

- **Kiểm tra lỗi cú pháp & dữ liệu toàn bộ 21 học phần:**
  ```bash
  npm run check
  ```

- **Đóng gói lại thành 1 file HTML duy nhất (để gửi offline hoặc lưu Google Drive):**
  ```bash
  npm run build:single
  ```
  File đầu ra sẽ nằm tại `dist/webapp-dhyhn-bundle.html`.

## Cách thêm hoặc sửa học phần

- **Sửa câu hỏi của một môn:** Mở đúng file trong `data/courses/<ma_mon>.js` (đã được format đẹp từng dòng thay vì 1 dòng nén dài). Sau khi sửa xong, chạy `npm run check` để đảm bảo không bị lỗi dấu phẩy/ngoặc.
- **Thêm môn học mới:**
  1. Tạo file `data/courses/<ma_mon_moi>.js` theo cấu trúc `COURSE_BANKS_DATA['<ma_mon_moi>'] = { ... };`.
  2. Thêm thẻ `<script src="data/courses/<ma_mon_moi>.js"></script>` vào `index.html` (trước `data/courses-bootstrap.js`).
  3. Chạy `npm run check` để xác thực.
