# Phân bố dân cư thế giới — Phiếu dữ liệu và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Dữ liệu dân số theo khu vực

Dữ liệu dân số giữa năm 2024 theo UN DESA Population Division, World Population Prospects. Các nhóm khu vực và số liệu (nghìn người) được giữ theo bảng nguồn:
- Châu Phi: 1.515.141
- Châu Á: 4.806.898
- Châu Âu: 745.084
- Mỹ Latinh và Caribe: 663.466
- Bắc Mỹ: 385.295
- Châu Đại Dương: 46.089
- Toàn thế giới: 8.161.973

Sáu khu vực cộng lại bằng tổng dân số thế giới trong bảng. Tỷ trọng hiển thị được tính từ các giá trị trên.

## Mật độ dân số theo quốc gia

Bộ so sánh chọn 10 quốc gia từ chỉ số World Bank `EN.POP.DNST` năm 2024, đơn vị người/km² diện tích đất. Đây là tập con để đối chiếu sự khác biệt giữa các quốc gia, không phải bảng xếp hạng đầy đủ.

## Phân biệt đại lượng

- Dân số là tổng số người trong một lãnh thổ.
- Mật độ dân số là dân số chia cho diện tích đất.
- Hai đại lượng không thể thay thế nhau; khu vực có dân số lớn không nhất thiết có mật độ cao nhất.

## Giới hạn

- Số liệu dân số là ước tính thống kê, không phải kiểm đếm trực tiếp tại thời điểm hiển thị.
- Dữ liệu khu vực và mật độ quốc gia đến từ hai bộ nguồn khác nhau.
- Không suy ra phân bố dân cư bên trong từng quốc gia hoặc chênh lệch đô thị–nông thôn từ số liệu trung bình quốc gia.
- Không có dữ liệu độ phân giải lưới dân số.

## Nguồn

1. United Nations DESA Population Division. *World Population Prospects 2024*. https://population.un.org/wpp
2. World Bank. *Population Density (EN.POP.DNST)*. https://data.worldbank.org/indicator/EN.POP.DNST — dữ liệu năm 2024, nguồn FAO/World Bank.

## Kiểm thử

- Sáu khu vực phải cộng đúng tổng dân số thế giới.
- Châu Á phải hiển thị 4.806,898 triệu người.
- Bangladesh phải hiển thị mật độ 1.333,35 người/km².
- Chuyển tab không làm mất dữ liệu; responsive 320–430 CSS px.
