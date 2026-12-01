# Khai thác tài nguyên bền vững — Phiếu đặc tả

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Mô hình dùng tăng trưởng logistic cho một trữ lượng tài nguyên tái tạo:
`dS/dt = rS(1 − S/K) − H`
trong đó S là trữ lượng, r là tốc độ tăng trưởng nội tại, K là sức chứa và H là lượng khai thác không đổi mỗi năm.

Với phương trình logistic liên tục, sản lượng khai thác bền vững tối đa lí thuyết (MSY) đạt tại S=K/2:
`MSY = rK/4`.
Mức MSY là kết quả của mô hình đơn giản, không phải ngưỡng quản lí an toàn phổ quát.

Với tài nguyên không tái tạo, mô hình dùng:
`S(t+1) = max(0, S(t) − H)`
vì không có dòng bổ sung trữ lượng trong kịch bản.

## Phương pháp số

Mô phỏng tài nguyên tái tạo dùng bước thời gian một năm:
`S(t+1) = S(t) + rS(t)(1 − S(t)/K) − H`.
Trữ lượng bị chặn trong khoảng 0 đến K. K được cố định ở 1.000 đơn vị giả định.

## Giới hạn

- Mô hình chỉ xét một trữ lượng và một mức khai thác cố định.
- Không mô phỏng tuổi, cấu trúc quần thể, chất lượng sinh cảnh, thiên tai, tương tác loài, kinh tế hoặc chính sách.
- MSY của mô hình logistic liên tục chỉ là tham chiếu; mô phỏng rời rạc và điều kiện thực tế có thể khác.
- Không áp dụng trực tiếp kết quả cho một loài, khu rừng, ngư trường, mỏ hoặc địa phương cụ thể.
- Tính bền vững còn phụ thuộc bất định dữ liệu, biến động môi trường và mục tiêu sinh thái–xã hội.

## Nguồn

1. OpenStax Biology 2e. *Environmental Limits to Population Growth*. https://openstax.org/books/biology-2e/pages/45-3-environmental-limits-to-population-growth — tăng trưởng logistic và sức chứa.
2. FAO. *Sustainable Harvesting*. https://www.fao.org/sustainable-forest-management/toolbox/modules/sustainable-harvesting/basic-knowledge/en/ — nguyên tắc khai thác bền vững.

## Kiểm thử

- Với tài nguyên tái tạo, tăng H làm giảm trữ lượng cuối kì.
- Khi H vượt rK/4, trạng thái cảnh báo vượt MSY.
- Với tài nguyên không tái tạo, H dương làm trữ lượng giảm tuyến tính cho đến khi cạn.
- Kiểm tra đồ thị 51 mốc năm và responsive.
