# VU HUB 3.0 — PROJECT DOUBLE ZERO / BIG UPDATE

## Cập nhật lên GitHub
1. Trên website hiện tại, xuất JSON bằng chức năng cũ để dự phòng. Giữ nguyên trình duyệt và không xóa dữ liệu website. Nếu từng tùy chỉnh file GitHub sau bản 2.0.1, kiểm tra diff trước khi ghi đè.
2. Giải nén VU-HUB-3.0-BIG-UPDATE.zip. Tải toàn bộ file bên trong vào **thư mục gốc** của repository quocvukun-ui/vu-hub (Add file > Upload files), không tải nguyên ZIP, không xóa file cũ. Có thể dùng nhánh thử trước.
3. Commit `VU HUB 3.0 - Project Double Zero Big Update`. Khi GitHub Pages đã triển khai, mở website và Ctrl+F5. Trên HQ, bấm nút vàng “MỞ DIRECTORATE 3.0”. Trang Nhật ngữ cũng có nút Agent Academy.
4. Nếu cần khôi phục giao diện cũ, dùng nút về HQ gốc / giao diện gốc. Nếu lỗi mã nguồn, hoàn tác commit. Không xóa bộ nhớ trình duyệt để ép cập nhật.

## Báo cáo hạng mục
| Hạng mục | Đã thực hiện |
|---|---|
| Dashboard | Directorate mới có sidebar PC, menu ngang vuốt trên điện thoại, briefing, số phút học, thói quen, Japan Fund, hồ sơ cần xử lý, liên kết về HQ gốc. |
| Academy Nhật | 66 từ/cụm từ, 24 mẫu ngữ pháp, 32 Kanji, 8 tình huống nghe/hội thoại, từ tự thêm, lịch ôn 1/3/7/14/30 ngày, bài quiz 10 câu, sổ lỗi, mục tiêu và nhật ký học. Không thay thế Minna/flashcard/Kana gốc; dữ liệu ôn mới được lưu riêng. TTS phụ thuộc giọng thiết bị; không phải đề JLPT chính thức. |
| English tùy chọn | 20 từ/câu khởi đầu, flashcard, 5 mẫu ngữ pháp, mục tiêu, nhật ký viết. |
| Kỷ luật | Checklist dùng chung trạng thái HQ; lịch nhiệt 28 ngày; chỉnh danh sách và nhận thưởng qua HQ gốc. |
| Tài chính | Thêm/sửa/xóa giao dịch thu chi; phân loại; lọc tháng; CSV; biểu đồ 6 tháng; quỹ Nhật với mục tiêu, số đã tích lũy, dự kiến tháng còn lại. Quỹ nhập riêng, không tự cộng vào thu chi. |
| Nhật ký | Dùng chung nội dung/tâm trạng cũ, bổ sung bài học, điều chưa hài lòng, ngày mai, ảnh nén, tìm kiếm theo nội dung/ngày. Ảnh nằm trong localStorage, có giới hạn dung lượng. |
| Kỹ năng & Nhật 2028 | Thêm/sửa/xóa kỹ năng, cấp độ, % tự đánh giá, bước kế tiếp; hồ sơ/hạn xử lý, đánh dấu hoàn tất. Giữ lộ trình gốc. |
| Training | Nhật ký từng hiệp, mức tạ, số lần, kỷ lục, lọc bài tập; không cộng XP trùng. Gym 3D và đồng hồ nghỉ cũ không đổi. |
| Analytics & Archive | Báo cáo 7 ngày về học, thói quen, điểm quiz, tổng hợp tài chính và cột mốc cá nhân. |
| Vault | Xuất/nhập JSON localStorage; bản sao cục bộ theo ngày khi mở Directorate (tối đa 7 bản); tùy chọn Supabase sao lưu/khôi phục thủ công. Không phải đồng bộ tự động thời gian thực. |

## Cloud (tùy chọn — không cần để dùng bản 3.0)
Tạo Supabase project riêng; mở SQL Editor, chạy SUPABASE-SETUP.sql. Tạo user email/password của bạn trong Authentication (nếu có thể xác thực email theo cấu hình project). Trong Directorate > Vault, điền Project URL và publishable/anon key, lưu cấu hình, đăng nhập, chọn Đẩy/Tải bản sao. Trên thiết bị thứ hai cấu hình tương tự. Không dùng service_role hay secret key. RLS giới hạn từng user; hãy kiểm tra RLS trên dự án thật trước khi lưu dữ liệu riêng tư. Mật khẩu không ghi vào mã nguồn, phiên đăng nhập giữ trong bộ nhớ. Dữ liệu cục bộ và JSON không mã hóa riêng, không đưa lên GitHub. Không mở nhiều tab chỉnh dữ liệu cùng lúc; tải lại tab cũ trước khi sửa. Bản sao cloud là bản chụp dữ liệu, không tự hợp nhất xung đột.

## Giới hạn / kiểm thử
- Đã kiểm tra cú pháp Node, tài nguyên cache, xác nhận clock.js, mini-agent.js, vu.js, quest.js, shop.js, nihongo.js, journal.js, spy.js, fx.js, practice.js giữ nguyên byte-for-byte so với bản 2.0.1.
- Đã kiểm thử Chromium bằng HTML/JS nạp trực tiếp, localStorage mô phỏng: mở 10 phân hệ, nhập thu chi, quỹ, nhật ký, checklist, hiệp tập, kỹ năng, hồ sơ, cột mốc, ôn thẻ, quiz 10 câu, lưu dữ liệu qua chuyển trang và xuất JSON. Đã kiểm tra bố cục 1280px và 390px, không tràn ngang trên HQ mới. Không có lỗi JS trong các bước đó.
- Môi trường chặn điều hướng localhost/file, nên chưa kiểm thử GitHub Pages thật, Safari/iPhone, PWA offline, IndexedDB, tải lại trang với localStorage thật, kết nối Supabase, phát âm và các module 3D/mạng gốc. Cần xác nhận sau triển khai.
- Sao lưu Vault bao gồm các khóa localStorage của VU HUB, nhưng không bao gồm dữ liệu IndexedDB riêng của gym (bài tập/media tự tạo) hay phiên đăng nhập. Bản sao cục bộ không phòng được mất máy. Không xóa bộ nhớ trình duyệt. Xuất JSON định kỳ và lưu riêng.
- Đồng hồ và các nhân vật hiện ở HQ gốc; không thay bằng mẫu minh họa. Phần tâm linh/tin Nhật/trò chơi và các chức năng hiện có không bị xóa; Directorate là màn hình bổ sung chứ không buộc chuyển khỏi HQ gốc.
