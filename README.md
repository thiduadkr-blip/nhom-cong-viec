# Nhóm công việc (Obsidian plugin)

Plugin Obsidian (chỉ dùng trên máy tính) giúp quản lý hồ sơ theo **nhóm công việc 00–18**: phân loại tệp vào đúng nhóm, theo dõi việc và hạn, xem nhanh danh sách tệp ngay trong khung bên cạnh (kiểu Windows Explorer).

## Tính năng chính
- Thẻ cho từng nhóm công việc, có bộ đếm, nút thao tác nhanh.
- Bấm thư mục để xem bảng tệp (tên, loại, ngày sửa, cỡ); chuột phải để mở, hiện trong Explorer, phân loại.
- Tự gợi ý phân loại tệp theo từ khóa trong tên tệp; có nhật ký để hoàn tác.
- Hai tab: **Nhà trường** và **Chi bộ** (chi bộ chỉ đọc).
- Giao diện tiếng Việt, có bản dịch tiếng Anh.

## Cài đặt thủ công
1. Tạo thư mục `.obsidian/plugins/nhom-cong-viec/` trong vault.
2. Chép `main.js`, `manifest.json`, `styles.css` vào đó.
3. Bật plugin trong Obsidian → Cài đặt → Plugin cộng đồng.
4. Vào cài đặt plugin để đặt thư mục gốc, thư mục tác vụ, năm học mặc định.

## Lưu ý
- Plugin đọc cấu trúc thư mục của vault bạn; kho này **không chứa dữ liệu hồ sơ** nào.
- Tệp `data.json` (cài đặt riêng) được bỏ qua bởi `.gitignore`.

Xem lịch sử thay đổi trong [CHANGELOG.md](CHANGELOG.md).
