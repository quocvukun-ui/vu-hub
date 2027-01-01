# VU HUB — Project Double Zero / bản 2.0.1

## Nội dung bản nâng cấp
- Lớp giao diện navy, champagne và thép; Mission Control và nút chuyển nhanh sang học tiếng Nhật, tập luyện, đi Nhật.
- Giữ nguyên clock.js, vu.js, mini-agent.js, quest.js, shop.js và mọi khóa lưu trữ cũ; thêm đồng hồ Việt Nam, Tokyo, London (giờ mùa hè tự động theo múi giờ).
- Nút về giao diện gốc (tắt lớp màu mới; khối Mission Control vẫn hiện để có thể bật lại).
- PWA: cache mới, bổ sung nihongo.html, icon 192px, dọn cache VU HUB cũ. Không xóa localStorage.
- Không thêm đăng nhập, cloud, AI hay tài chính trong bản này. Chưa có kiểm thử tương tác trên trình duyệt thật do môi trường chặn truy cập local.

## Cài đặt an toàn
1. Trên web cũ, mở Cài đặt và xuất JSON sao lưu. Không xóa dữ liệu trình duyệt. JSON cũ có thể không bao gồm mọi module; giữ bản gốc cùng thiết bị/trình duyệt.
2. Giải nén gói này. Thử trên nhánh GitHub riêng nếu có thể.
3. Chép 9 file sau vào thư mục gốc repository, giữ nguyên các file khác: index.html, gym.html, nihongo.html, double-zero.css, double-zero.js, sw.js, manifest.json, icon-192.png, DOUBLE-ZERO-HUONG-DAN.md.
4. Commit và kiểm tra GitHub Pages. Mở lại trang sau khi triển khai, kiểm tra dữ liệu học, gym, nhiệm vụ, đồng hồ và nhân vật. Nếu có vấn đề, hoàn tác commit.
5. Không đưa file JSON chứa dữ liệu cá nhân lên repository công khai.

## Kiểm thử
Đã kiểm tra cú pháp JavaScript bằng Node và danh sách tài nguyên cache bằng Python. Chưa xác nhận PWA offline, giao diện thực tế Safari/iPhone, Three.js, tin tức và các dịch vụ mạng bên ngoài. Các module cũ vẫn được giữ nguyên byte-for-byte.
