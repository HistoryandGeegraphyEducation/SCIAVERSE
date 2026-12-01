# Thí nghiệm ngưng tụ hơi nước — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Điểm sương là nhiệt độ mà không khí đạt bão hòa nếu làm lạnh ở áp suất gần như không đổi mà không thay đổi lượng hơi nước. Khi bề mặt lạnh có nhiệt độ bằng hoặc thấp hơn điểm sương của không khí tiếp xúc, hơi nước có thể ngưng tụ trên bề mặt.

Mô hình dùng công thức Magnus cho áp suất hơi bão hòa trên nước lỏng:
`ln e_w(T) = ln(611.2) + 17.62T/(243.12 + T)`
với T tính bằng °C và e tính bằng Pa. Từ nhiệt độ không khí và độ ẩm tương đối, tính điểm sương bằng cách đảo công thức Magnus.

## Giới hạn

- Công thức Magnus áp dụng cho nước lỏng trong miền nhiệt độ thông thường, không mô phỏng đóng băng/sương giá.
- Mô hình chỉ xét điều kiện nhiệt độ bề mặt so với điểm sương.
- Không tính tốc độ truyền nhiệt, luồng khí, hình dạng bề mặt, hạt nhân ngưng tụ, khối lượng nước hay tốc độ tạo giọt.
- Giọt nước trong hình chỉ là minh họa trạng thái có điều kiện ngưng tụ.

## Nguồn

1. National Physical Laboratory. *How do I convert between dew point and relative humidity?* https://www.npl.co.uk/resources/q-a/dew-point-and-relative-humidity

## Kiểm thử

- Tăng độ ẩm tương đối làm tăng điểm sương khi nhiệt độ không khí không đổi.
- Giảm nhiệt độ bề mặt qua điểm sương chuyển trạng thái sang có điều kiện ngưng tụ.
- Độ ẩm 100% làm điểm sương bằng gần nhiệt độ không khí.
- Kiểm tra responsive và keyboard.
