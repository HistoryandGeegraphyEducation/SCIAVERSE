# Khí áp và hướng gió — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Lực gradien khí áp hướng từ áp suất cao về áp suất thấp. Trên Trái Đất đang quay, chuyển động ngang chịu tác động của lực Coriolis; tham số Coriolis là `f = 2Ω sin φ`, với `Ω = 7.2921150 × 10⁻⁵ s⁻¹` và `φ` là vĩ độ. Dấu của `f` đổi giữa hai bán cầu và bằng 0 tại xích đạo.

Gió địa chuyển là mô hình lí tưởng khi lực gradien khí áp và lực Coriolis cân bằng. Với các đường đẳng áp thẳng:
`Vg = (1 / (ρ |f|)) × |Δp / Δn|`
Trong đó `ρ` là mật độ không khí, `Δp` là chênh lệch áp suất và `Δn` là khoảng cách vuông góc giữa hai vùng áp.

## Giới hạn

- Xấp xỉ địa chuyển không phù hợp gần xích đạo vì `f` tiến về 0.
- Bỏ qua ma sát lớp biên, lực li tâm do dòng cong, biến thiên theo thời gian và địa hình.
- Mật độ không khí được cố định ở 1,2 kg/m³.
- Hướng áp thấp được đặt về phía bắc trong sơ đồ; mô hình không phải bản đồ thời tiết.

## Nguồn

1. NOAA National Ocean Service. *The Coriolis Effect*. https://oceanservice.noaa.gov/education/tutorial_currents/04currents1.html
2. American Meteorological Society. *Geostrophic Equilibrium*. https://edu.ametsoc.org/CTIDS/Edition1/6.4.html

## Kiểm thử

- `f` dương ở Bắc bán cầu, âm ở Nam bán cầu và bằng 0 tại xích đạo.
- Tốc độ giảm khi tăng khoảng cách giữa hai vùng áp; tăng khi tăng chênh lệch áp suất.
- Ở vĩ độ gần 0°, mô hình không hiển thị tốc độ địa chuyển giả.
- Kiểm tra responsive 320–430 CSS px.
