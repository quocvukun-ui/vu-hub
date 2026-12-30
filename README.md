# Vũ Hub (GitHub Pages + Tự động cập nhật hằng ngày)

Web app cá nhân tối giản (HTML/CSS/JS thuần, không cần máy chủ hay API key) gồm 5 mục:
1. **Tổng quan:** Đồng hồ giờ Việt Nam (UTC+7), thứ/ngày dương & âm, checklist hằng ngày tự mở mới lúc 00:00 (vẫn lưu lịch sử & chuỗi ngày), heatmap 14 ngày gần nhất.
2. **Tiếng Nhật:** Tiến độ *Minna no Nihongo* (lưu vĩnh viễn), nhiệm vụ học mỗi ngày, flashcard từ vựng kỹ thuật ô tô (**chỉ Hiragana/Katakana + Romaji + nghĩa Việt, không Kanji**), cho phép thêm từ mới.
3. **Tập luyện:** Lịch sức mạnh T2/T4/T6 (có thể tùy chỉnh bài tập), checklist theo ngày, đồng hồ đếm ngược giờ nghỉ (có âm báo), ghi chú buổi tập.
4. **Tin tức & Đi Nhật 2028:** Hiển thị tin tức & tỷ giá JPY/VND từ file `data/news.json` do **GitHub Actions tự cập nhật mỗi sáng**, kèm checklist cột mốc 2028.
5. **Xem ngày & Tâm linh:** Lịch Âm Việt Nam (thuật toán Hồ Ngọc Đức UTC+7), Can Chi, Trực, Giờ Hoàng Đạo, phân tích **tâm linh theo Thứ trong tuần** (nên làm / không nên làm), và Thần số học Pythagoras theo ngày sinh trong Cài đặt.

---

## Cách đưa lên GitHub (miễn phí)

### Cách A — Dùng Git trên PC (khuyên dùng, không bị sót thư mục ẩn `.github`)
1. Tạo repository mới trên GitHub (ví dụ: `vu-hub`), chọn **Public** (miễn phí dùng GitHub Pages).
2. Giải nén file `vu-hub-github.zip`, mở Terminal/PowerShell tại thư mục `vu-hub` và chạy:
```bash
git init
git add .
git commit -m "first commit: Vu Hub"
git branch -M main
git remote add origin https://github.com/<ten-tai-khoan-github>/vu-hub.git
git push -u origin main
```

### Cách B — Upload trực tiếp trên trình duyệt (lưu ý thư mục ẩn `.github`)
1. Tạo repository mới tên `vu-hub` (**Public**).
2. Bấm **Add file → Upload files**, kéo các file/thư mục `index.html`, `manifest.json`, `icon.svg`, `README.md`, `data/`, `scripts/` lên rồi bấm **Commit changes**.
3. **Quan trọng:** Khi upload qua trình duyệt, máy tính thường ẩn thư mục `.github`. Hãy kiểm tra xem trong repo đã có file `.github/workflows/update-daily.yml` chưa. Nếu chưa có:
   - Bấm **Add file → Create new file**
   - Ô tên file gõ đúng: `.github/workflows/update-daily.yml`
   - Dán toàn bộ nội dung file `update-daily.yml` trong gói giải nén vào rồi bấm **Commit changes**.

---

## Bật web (GitHub Pages) & Tự động cập nhật hằng ngày

1. **Bật GitHub Pages:**
   - Vào **Settings → Pages**
   - Mục **Source**: chọn `Deploy from a branch`
   - Mục **Branch**: chọn `main` và `/ (root)` → bấm **Save**.
   - Đợi khoảng 1–2 phút, truy cập link dạng: `https://<ten-tai-khoan-github>.github.io/vu-hub/`
2. **Bật quyền ghi cho GitHub Actions (để bot tự lưu `data/news.json`):**
   - Vào **Settings → Actions → General**
   - Kéo xuống mục **Workflow permissions** → chọn **Read and write permissions** → bấm **Save**.
3. **Chạy thử lần đầu ngay lập tức:**
   - Vào tab **Actions** → chọn **Cập nhật hằng ngày** bên trái → bấm **Run workflow → Run workflow**.
   - Khi dấu tích xanh hiện lên, mở lại web và bấm **Tải lại tin tức** trong mục **Tin tức & Đi Nhật**.
4. **Đưa ra màn hình chính iPhone:**
   - Mở link GitHub Pages bằng **Safari** → bấm nút **Chia sẻ** → **Thêm vào MH chính**.

---

## Cái gì tự cập nhật & giới hạn cần biết

- **Tự cập nhật tức thì trên máy (00:00 UTC+7 mỗi ngày):** Thứ, ngày dương lịch, âm lịch, Can Chi, Giờ Hoàng Đạo, gợi ý tâm linh theo thứ, ngày cá nhân thần số học, lịch trình gợi ý theo thứ (T2/T4/T6 tập, T3/T5/T7 tiếng Nhật), và tự mở mới checklist hằng ngày mà vẫn giữ nguyên lịch sử + streak.
- **Tự cập nhật trên GitHub (mỗi sáng ~07:05 VN):** File `data/news.json` lấy RSS từ Google News và tỷ giá tham khảo JPY/VND từ `open.er-api.com`. Lưu ý:
  - Lịch chạy `cron` trên GitHub Actions có thể trễ vài phút đến vài chục phút tùy tải hệ thống GitHub.
  - Trên repo Public, GitHub có thể tạm tắt lịch cron nếu repo không có hoạt động trong 60 ngày (có thể vào tab **Actions** bật lại bất kỳ lúc nào).
  - Nếu nguồn RSS hoặc API tỷ giá lỗi mạng tạm thời, script giữ nguyên dữ liệu lần gần nhất và ghi rõ lỗi trong `data/news.json`.
- **Tiến độ cá nhân (tích ô, lịch sử, từ vựng thêm):** Lưu cục bộ bằng `localStorage` trên từng trình duyệt/máy (không tự đồng bộ giữa iPhone và PC). Dùng nút **⚙ Cài đặt → Xuất JSON / Nhập JSON** để sao lưu hoặc chuyển dữ liệu sang thiết bị khác. Safari trên iOS có thể tự dọn dữ liệu cục bộ nếu lâu ngày không mở web.
