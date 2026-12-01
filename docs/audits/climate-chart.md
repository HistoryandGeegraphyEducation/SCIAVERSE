# Biểu đồ khí hậu tương tác — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Dữ liệu

Địa điểm: Thành phố Hồ Chí Minh, Việt Nam.  
Thời kì chuẩn: 1991–2020.  
Nguồn: World Weather Information Service (WMO), thông tin khí hậu do cơ quan khí tượng Việt Nam cung cấp.

Các biến được sử dụng:
- Nhiệt độ cực tiểu trung bình ngày của từng tháng (°C).
- Nhiệt độ cực đại trung bình ngày của từng tháng (°C).
- Tổng lượng mưa trung bình tháng (mm).
- Số ngày mưa trung bình tháng (ngày).

Không tự suy ra nhiệt độ trung bình tháng từ hai giá trị cực tiểu và cực đại. Bộ dữ liệu lưu nguyên các biến được công bố trong bảng WMO.

## Phương pháp biểu diễn

Cột biểu diễn lượng mưa tháng, hai đường biểu diễn nhiệt độ cực tiểu và cực đại trung bình ngày. Hai trục tung có đơn vị riêng; không được đọc hai thang đo như một đại lượng. Chọn tháng để xem các giá trị cụ thể.

## Giới hạn

- Chuẩn khí hậu 30 năm không phải dự báo thời tiết.
- Giá trị đại diện cho địa điểm tham chiếu cấp thành phố; không đại diện mọi khu vực trong vùng đô thị.
- Không dùng bộ dữ liệu này để suy luận xu thế khí hậu dài hạn hoặc biến đổi khí hậu.
- Số ngày mưa phụ thuộc định nghĩa ngưỡng đo của nguồn công bố.

## Nguồn

1. World Meteorological Organization. *World Weather Information Service — Ho Chi Minh City*. https://worldweather.wmo.int/en/city.html?cityId=309&lang=en — chuẩn khí hậu 1991–2020, nguồn do cơ quan khí tượng Việt Nam cung cấp.

## Kiểm thử

- Dữ liệu có đủ 12 tháng, đơn vị và thời kì.
- Chọn tháng 9 phải hiển thị 25,0°C, 32,6°C, 273 mm và 18 ngày mưa.
- Thay đổi tháng cập nhật chi tiết; biểu đồ không tràn ngang tại 320–430 CSS px.
- Không hiển thị giá trị như dự báo hiện tại.
