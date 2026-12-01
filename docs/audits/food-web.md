# Chuỗi và lưới thức ăn — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật ban đầu: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Sinh học  
Hệ sinh thái trình bày: mạng lưới đồng cỏ minh họa, không gắn với một địa điểm quan trắc.

## 1. Câu hỏi khoa học

Sinh vật sản xuất, sinh vật tiêu thụ và sinh vật phân giải liên kết với nhau như thế nào? Một lưới thức ăn khác chuỗi thức ăn ở điểm nào? Năng lượng khả dụng thay đổi qua các bậc dinh dưỡng ra sao?

## 2. Cơ sở khoa học

Chuỗi thức ăn biểu diễn một đường truyền vật chất và năng lượng từ sinh vật này sang sinh vật khác. Lưới thức ăn là tập hợp nhiều chuỗi liên kết, phản ánh tốt hơn việc một loài có thể sử dụng nhiều nguồn thức ăn hoặc là thức ăn của nhiều loài.

Mũi tên trong sơ đồ đi từ sinh vật bị ăn đến sinh vật tiêu thụ, tức chiều truyền vật chất và năng lượng. Sinh vật sản xuất thường là sinh vật tự dưỡng; sinh vật tiêu thụ nhận năng lượng qua thức ăn. Sinh vật phân giải sử dụng vật chất hữu cơ chết và góp phần đưa chất dinh dưỡng trở lại môi trường. Chất dinh dưỡng có thể tuần hoàn, nhưng năng lượng truyền qua hệ sinh thái theo một chiều và dần bị phân tán dưới dạng nhiệt.

## 3. Mô hình minh họa

Các mắt xích gồm cỏ, châu chấu, thỏ, chuột đồng, ếch, rắn, diều hâu, mùn hữu cơ, nấm và vi khuẩn phân giải. Đây là mạng lưới khái niệm dùng để quan sát cấu trúc quan hệ; không phải danh sách loài đã khảo sát tại một đồng cỏ cụ thể.

Người dùng có thể tắt/bật từng mắt xích để xem các liên kết phụ thuộc. Phần năng lượng sử dụng một kịch bản định lượng do người dùng nhập:
- Năng lượng đầu vào tại sinh vật sản xuất: 1.000–20.000 kJ/m²/năm.
- Hiệu suất truyền giữa các bậc: 5–20%.
- Năng lượng ở bậc tiếp theo bằng năng lượng bậc trước nhân với hiệu suất được chọn.

Hiệu suất truyền năng lượng không phải hằng số chung. Giá trị trong mô hình là tham số giả định để khảo sát độ nhạy, không phải kết quả đo của mạng lưới đồng cỏ.

## 4. Giả định và giới hạn

- Không mô phỏng quần thể, tốc độ sinh sản, cạnh tranh, bệnh hoặc biến động theo mùa.
- Không có dữ liệu quan trắc về số lượng cá thể, sinh khối hay năng suất sơ cấp.
- Mạng lưới quan hệ là ví dụ khái niệm; quan hệ dinh dưỡng thực tế phụ thuộc địa điểm, giai đoạn sống và điều kiện sinh thái.
- Phần năng lượng là phép tính theo hiệu suất giả định, không phải mô hình cân bằng năng lượng của hệ sinh thái.
- Mùn hữu cơ và sinh vật phân giải được tách khỏi các bậc tiêu thụ trong chuỗi ăn cỏ; mô hình không mô phỏng đầy đủ lưới mùn bã.

## 5. Nguồn tham khảo

1. OpenStax. *Biology 2e, 46.1 Ecology of Ecosystems*. https://openstax.org/books/biology-2e/pages/46-1-ecology-of-ecosystems — định nghĩa chuỗi, lưới thức ăn, bậc dinh dưỡng và sinh vật phân giải.
2. OpenStax. *Biology 2e, 46.2 Energy Flow through Ecosystems*. https://openstax.org/books/biology-2e/pages/46-2-energy-flow-through-ecosystems — dòng năng lượng, hiệu suất truyền và tháp năng lượng.

## 6. Kiểm thử kỹ thuật dự kiến

- Đồ thị SVG được dựng từ danh sách loài và quan hệ có cấu trúc.
- Bật/tắt một mắt xích cập nhật trạng thái nút và các liên kết liên quan.
- Mô hình năng lượng cập nhật khi thay đổi đầu vào hoặc hiệu suất.
- Dùng phím Enter/Space để bật/tắt mắt xích.
- Kiểm tra responsive tại 320, 360, 390 và 430 CSS px.
- Bộ chọn mức kiến thức tải được phiếu này.

## 7. Kết quả kiểm tra

Chờ workflow SCIAVERSE validation trên commit triển khai. Không thay đổi trạng thái khoa học khi kiểm thử kỹ thuật đạt.


## Kết quả xác minh kỹ thuật — 01/12/2026

Đồ thị tương tác mạng thức ăn và lựa chọn loài được xác minh trong browser smoke ở giao diện mobile. Trang thuộc bộ 43 mô hình đã qua browser smoke ở bốn kích thước và 43 nhóm tương tác trên commit `48b177658a72108864b1dd5f7360c22e24e5564b`. Validation [46565801530](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565801530) và GitHub Pages [46565800165](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565800165) đều thành công. Không thực hiện kiểm chứng Android vật lý theo phạm vi đã thống nhất. Trạng thái khoa học không thay đổi.
