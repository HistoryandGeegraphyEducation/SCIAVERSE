# Quá trình hình thành mây và mưa — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Khi khối khí chưa bão hòa được nâng lên, áp suất môi trường giảm, khối khí giãn nở và lạnh đi gần theo suất giảm nhiệt đoạn nhiệt khô, khoảng 9,8°C/km. Điểm sương của khối khí cũng giảm theo độ cao, xấp xỉ 1,8°C/km trong giản lược này. Khi nhiệt độ khối khí đạt điểm sương, độ ẩm tương đối tiến đến 100% và ngưng tụ có thể bắt đầu trên các hạt nhân ngưng kết.

Độ cao mực ngưng kết nâng (LCL) được ước lượng bằng quy tắc kinh nghiệm:
`z_LCL ≈ 125 × (T − Td)` mét, với T và Td tính bằng °C tại mặt đất.

Trên LCL, khối khí bão hòa thường lạnh đi theo suất đoạn nhiệt ẩm nhỏ hơn suất đoạn nhiệt khô; mô hình dùng 6°C/km làm giá trị minh họa cố định. Suất đoạn nhiệt ẩm thực tế thay đổi theo nhiệt độ và hàm lượng hơi nước.

## Giới hạn

- LCL dùng công thức gần đúng, không giải phương trình nhiệt động ẩm đầy đủ.
- Không mô phỏng tính ổn định của khí quyển, cuốn trộn, vi vật lí giọt mây hoặc tinh thể băng.
- Việc đạt LCL không đảm bảo có mưa. Mưa cần các giọt hoặc tinh thể phát triển đủ lớn để rơi xuống.
- Hiệu ứng mưa trên sơ đồ chỉ minh họa một giai đoạn có thể xảy ra, không dự báo xác suất hay lượng mưa.

## Nguồn

1. NOAA. *How Clouds Form*. https://www.noaa.gov/jetstream/clouds/how-clouds-form
2. Federal Aviation Administration. *Aviation Weather, Chapter 11: Vertical Motion and Cloud Formation*. https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_00-6B.pdf

## Kiểm thử

- Tăng chênh lệch T−Td làm tăng độ cao LCL.
- Khối khí chỉ hiển thị mây khi độ cao nâng đạt hoặc vượt LCL.
- Không cho hiển thị mưa khi chưa hình thành mây.
- Nhiệt độ điểm sương không được vượt nhiệt độ không khí.
- Kiểm tra responsive và bàn phím.
