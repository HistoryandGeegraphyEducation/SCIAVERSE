# Hiệu ứng nhà kính và biến đổi khí hậu — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Hệ Trái Đất nhận bức xạ sóng ngắn từ Mặt Trời, phản xạ một phần do albedo và hấp thụ phần còn lại. Bề mặt phát bức xạ hồng ngoại; hơi nước, CO₂, CH₄ và các khí nhà kính khác hấp thụ và phát lại bức xạ ở các dải bước sóng phù hợp. Một phần năng lượng phát lại hướng xuống bề mặt, làm bề mặt ấm hơn so với trường hợp không có hiệu ứng nhà kính.

Mô hình dùng cân bằng năng lượng một lớp khí quyển xám:
- Bức xạ Mặt Trời hấp thụ trung bình: `Q = S₀(1−α)/4`.
- Cân bằng khí quyển: `εσT_s⁴ = 2εσT_a⁴`.
- Cân bằng bề mặt: `Q + εσT_a⁴ = σT_s⁴`.
- Suy ra: `T_s = [Q/(σ(1−ε/2))]^(1/4)`.

Trong đó S₀ = 1361 W/m², α là albedo, ε là độ phát xạ hồng ngoại hiệu dụng của lớp khí quyển, σ là hằng số Stefan–Boltzmann, Ts là nhiệt độ bề mặt và Ta là nhiệt độ lớp khí quyển.

## Giới hạn

- Đây là mô hình một lớp khí quyển xám, không phải mô hình khí hậu toàn cầu.
- ε không thể đổi trực tiếp thành nồng độ CO₂; phổ hấp thụ của khí nhà kính phụ thuộc bước sóng và thành phần khí quyển.
- Không mô phỏng đối lưu, nhiệt ẩn, mây, đại dương, băng, aerosol, phản hồi khí hậu hoặc quán tính nhiệt.
- Không mô phỏng diễn biến theo thời gian, phát thải hay dự báo biến đổi khí hậu.
- S₀ và albedo được coi là cố định trong mỗi lần tính.

## Nguồn

1. NASA Earth Observatory. *Climate and Earth's Energy Budget*. https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/
2. NASA. *What Is the Greenhouse Effect?* https://science.nasa.gov/climate-change/faq/what-is-the-greenhouse-effect/
3. UCAR Center for Science Education. *The Energy Budget*. https://scied.ucar.edu/learning-zone/how-climate-works/energy-budget

## Kiểm thử

- Tăng albedo làm giảm năng lượng hấp thụ và nhiệt độ cân bằng.
- Tăng ε làm tăng nhiệt độ bề mặt trong mô hình một lớp.
- Khi ε = 0, nhiệt độ bề mặt bằng nhiệt độ hiệu dụng không khí quyển.
- Kiểm tra responsive 320–430 CSS px.
