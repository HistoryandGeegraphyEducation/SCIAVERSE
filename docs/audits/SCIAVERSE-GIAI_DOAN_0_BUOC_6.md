# BÁO CÁO NGHIỆM THU GIAI ĐOẠN 0 — BƯỚC 6

**Ngày kiểm tra:** 30/11/2026  
**Repository:** `HistoryandGeegraphyEducation/SCIAVERSE`  
**Commit kiểm tra mã nguồn:** `708e62cd7bf968929bc2e4f88f73ee1b74be4c8e`

## 1. Phạm vi

Kiểm tra điều hướng giữa trang chủ, lĩnh vực, mô hình và không gian chức năng; kiểm tra các phụ thuộc kỹ thuật ảnh hưởng đến khả năng tải mô hình và dữ liệu. Không thay đổi giao diện sản phẩm, thuật toán mô phỏng hoặc trạng thái nghiệm thu khoa học.

## 2. Xử lý kỹ thuật

### 2.1. Đồng bộ kiểm thử mô hình núi lửa

Bộ kiểm thử cũ vẫn tìm các nút `#magmaChoice` và `#gasChoice`, trong khi giao diện hiện tại sử dụng `#magmaSelect` và `#gasSelect`.

Đã cập nhật kiểm thử theo các phần tử hiện hành. Bộ test mở nhóm thông số magma và nhóm góc nhìn trước khi thao tác vì hai nhóm này đóng mặc định. Kiểm tra các lựa chọn magma, khí, dạng núi lửa, kiểu phun trào và trạng thái mặt cắt.

### 2.2. Kiểm tra điều hướng trên điện thoại

Đã bổ sung kiểm tra:
- Mở và đóng ngăn điều hướng.
- Trạng thái `aria-expanded`, `aria-hidden` và `inert`.
- Vòng chuyển tiêu điểm bằng Tab và Shift+Tab.
- Đóng bằng Escape và trả tiêu điểm về nút mở menu.
- Cuộn đến khu vực Lĩnh vực.
- Luồng trang chủ → lĩnh vực Trái Đất và môi trường → mô hình tọa độ địa lí → không gian mô phỏng → trang chủ.

### 2.3. Kiểm tra phụ thuộc dữ liệu USGS

Đã kiểm tra hai tình huống bằng Playwright:
- Chặn yêu cầu đến USGS ComCat và xác nhận giao diện chuyển sang trạng thái lỗi, đồng thời giữ liên kết mở nguồn dữ liệu.
- Thay phản hồi bằng GeoJSON kiểm thử, tải lại dữ liệu và xác nhận bảng sự kiện được tạo.

Phần này xác nhận cơ chế xử lý lỗi và luồng đọc dữ liệu mẫu. Không coi đây là bằng chứng xác nhận dịch vụ USGS trực tiếp luôn truy cập được.

### 2.4. Kiểm tra thư viện 3D

Nguồn Three.js r128 và OrbitControls được tải từ các tệp cục bộ qua `three-loader.js`, không phụ thuộc CDN công cộng. Bộ kiểm thử hiện hành tiếp tục kiểm tra khởi tạo Three.js, các mô hình 3D, điều khiển và thao tác cảm ứng.

## 3. Kết quả kiểm thử

| Hạng mục | Kết quả |
|---|---|
| Kiểm tra repository bằng `npm test` | Đạt, 6/6 |
| Kiểm thử trình duyệt và responsive | Đạt |
| 25 trang mô hình tại 320, 360, 390 và 430 CSS px | Đạt |
| Nội dung kiến thức nâng cao, tiêu điểm bàn phím và reduced motion | Đạt |
| 23 kiểm tra tương tác theo mô hình | Đạt |
| 6 trang chức năng và mô hình tại 4 kích thước | Đạt |
| Điều hướng trên điện thoại, vòng tiêu điểm và cuộn trang | Đạt |
| Lỗi tải USGS và khôi phục bằng GeoJSON kiểm thử | Đạt |
| Kiểm tra thao tác cảm ứng và điều khiển mô hình | Đạt |
| GitHub Pages build và deployment | Đạt |

**GitHub Actions validation:** [Run 46292916831](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46292664503)  
**GitHub Pages deployment:** [Run 46292917062](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46292664305)

## 4. Phụ thuộc và giới hạn còn lại

1. Dữ liệu động động đất phụ thuộc USGS ComCat. Bộ kiểm thử xác nhận được trạng thái lỗi và đường khôi phục bằng dữ liệu GeoJSON kiểm thử; chưa xác nhận độ ổn định của yêu cầu trực tiếp trong các mạng và trình duyệt thực tế.
2. Ảnh trang chủ sử dụng tài nguyên từ NASA và Wikimedia Commons. Đây là tài nguyên bên ngoài; lượt kiểm tra này chưa xác nhận khả năng tải trực tiếp tại thời điểm truy cập.
3. Kiểm tra cảm ứng được thực hiện bằng Chromium với cấu hình thiết bị di động. Chưa có kiểm thử trực tiếp trên điện thoại Android vật lý.
4. Các liên kết nguồn khoa học bên ngoài chưa được rà soát toàn bộ trong bước này.

Không thay đổi trạng thái khoa học của mô hình. Kết quả kiểm thử kỹ thuật không thay thế nghiệm thu khoa học.

## 5. Kết luận nghiệm thu

**Bước 6 đạt nghiệm thu kỹ thuật trong phạm vi đã kiểm tra.** Điều hướng chính, các luồng quay về, ngăn điều hướng trên điện thoại, thư viện Three.js cục bộ và cơ chế dự phòng của khu vực dữ liệu đã có kiểm thử tự động.

Các giới hạn tại mục 4 được giữ lại để phân loại ở Bước 7. Không mở rộng phạm vi sửa mã trong bước nghiệm thu này.

## 6. Công việc tiếp theo

**Bước 7 — Phân loại lỗi và xác định phạm vi xử lý:**
- Phân loại các phụ thuộc bên ngoài chưa kiểm tra theo mức P0–P4.
- Xác định tác động và khả năng tái hiện của từng vấn đề.
- Ghi rõ file hoặc khu vực liên quan, phương án xử lý và tiêu chí hoàn thành.
- Chỉ triển khai sửa chữa sau khi phạm vi được xác định.
