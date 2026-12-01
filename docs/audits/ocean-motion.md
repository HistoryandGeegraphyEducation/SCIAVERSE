# Sóng biển, thủy triều và dòng biển — Phiếu đặc tả

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Phân biệt đối tượng

**Sóng biển:** truyền năng lượng qua mặt nước. Với sóng trọng lực nước sâu, quan hệ phân tán cho:
`L = gT²/(2π)`, `c = L/T`
trong đó L là bước sóng, T là chu kì, g là gia tốc trọng trường và c là tốc độ pha. Công thức chỉ áp dụng trong giới hạn nước sâu.

**Thủy triều:** dao động mực nước dài chu kì do lực hấp dẫn của Mặt Trăng và Mặt Trời cùng phản ứng của đại dương và bờ biển. Mô hình dùng một thành phần M2 có chu kì xấp xỉ 12,42 giờ; không phải dự báo triều thực.

**Dòng biển:** chuyển động ngang của khối nước. Dòng có thể do gió, chênh lệch mật độ vì nhiệt độ/độ muối, thủy triều và các yếu tố khác. Mô hình vectơ chỉ biểu diễn tốc độ và hướng do người dùng nhập.

## Giới hạn

- Sóng dùng mô hình nước sâu, không xét sóng nước nông, vỡ sóng, ma sát đáy hoặc phổ sóng.
- Thủy triều chỉ có một thành phần điều hòa, không có các thành phần M2, S2, K1, O1 đầy đủ hoặc hiệu chỉnh địa phương.
- Dòng biển không được suy ra từ gió, mật độ hay trường áp suất; người dùng nhập vectơ.
- Không có dữ liệu đo tại một trạm hải văn.

## Nguồn

1. NOAA Ocean Service. *Why Does the Ocean Have Waves?* https://oceanservice.noaa.gov/facts/wavesinocean.html
2. NOAA Ocean Service. *What Are Tides?* https://oceanservice.noaa.gov/facts/tides.html
3. NOAA Ocean Service. *What Is a Current?* https://oceanservice.noaa.gov/facts/current.html

## Kiểm thử

- Bước sóng nước sâu tăng theo bình phương chu kì.
- Thủy triều thay đổi theo chu kì M2 và thời điểm.
- Vectơ dòng đổi hướng theo góc người dùng chọn.
- Chuyển tab không làm mất giá trị điều khiển.
- Responsive 320–430 CSS px.
