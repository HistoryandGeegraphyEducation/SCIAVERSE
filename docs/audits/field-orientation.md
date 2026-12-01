# Định hướng ngoài thực địa — Phiếu đặc tả

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Phương vị là góc đo theo chiều kim đồng hồ từ hướng bắc tham chiếu đến hướng di chuyển. Mô hình tính phương vị ban đầu theo công thức đường tròn lớn trên mặt cầu từ tọa độ vĩ độ/kinh độ. Khoảng cách dùng công thức haversine với bán kính trung bình Trái Đất 6.371,0088 km.

Độ từ thiên là góc giữa bắc thật và bắc từ; quy ước dương về phía đông và âm về phía tây. Với quy ước này:
`phương vị từ = phương vị thật − độ từ thiên`.

## Giới hạn

- Trái Đất được xấp xỉ hình cầu, không dùng ellipsoid WGS 84 để tính đường trắc địa.
- Không tính độ cao, địa hình, vật cản, đường đi thực địa hoặc sai số thiết bị GNSS.
- Độ từ thiên do người dùng nhập; mô hình không tự truy vấn WMM/IGRF.
- La bàn thực tế còn chịu ảnh hưởng vật liệu sắt từ, nhiễu điện từ và độ nghiêng của dụng cụ.
- Phương vị ban đầu là hướng của cung đường tròn lớn tại điểm xuất phát; không nhất thiết trùng với hướng đường đi trên đường bộ.

## Nguồn

1. USGS. *What Do the Different North Arrows on a USGS Topographic Map Mean?* https://www.usgs.gov/faqs/what-do-different-north-arrows-a-usgs-topographic-map-mean
2. NOAA NCEI. *Magnetic Declination*. https://www.ngdc.noaa.gov/geomag/declination.shtml

## Kiểm thử

- Từ (0°,0°) đến (0°,10°) cho phương vị 90° và khoảng cách xấp xỉ 1.111 km.
- Độ từ thiên dương làm giảm phương vị từ theo quy ước.
- Kiểm tra biên tọa độ và dữ liệu không hợp lệ.
- Responsive 320–430 CSS px.
