# Hiện tượng ngày và đêm — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật ban đầu: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Vũ trụ và thiên văn  
Đối tượng: sự luân phiên ngày và đêm tại một địa điểm trên bề mặt Trái Đất.

## 1. Câu hỏi khoa học

Vì sao một địa điểm lần lượt trải qua ban ngày và ban đêm? Vĩ độ và vị trí biểu kiến theo mùa của Mặt Trời làm thay đổi thời điểm mọc, lặn và thời lượng ban ngày như thế nào?

## 2. Cơ sở khoa học

Ngày và đêm luân phiên do Trái Đất tự quay. Tại một thời điểm, nửa cầu hướng về Mặt Trời được chiếu sáng, nửa quay khuất phía Mặt Trời nằm trong bóng tối. Ranh giới hình học giữa hai vùng được gọi là đường phân giới ngày đêm (terminator). Chuyển tiếp ánh sáng thực tế có vùng chạng vạng do khí quyển tán xạ ánh sáng; mô hình này chỉ biểu diễn ranh giới hình học.

Xích vĩ Mặt Trời `δ` thay đổi trong năm do trục Trái Đất nghiêng so với mặt phẳng quỹ đạo. Mô hình dùng công thức xấp xỉ của NOAA tại giữa ngày:

`γ = 2π/365 × (n − 1)`

`δ = 0.006918 − 0.399912 cos γ + 0.070257 sin γ − 0.006758 cos 2γ + 0.000907 sin 2γ − 0.002697 cos 3γ + 0.00148 sin 3γ`

Trong đó `n` là thứ tự ngày trong năm, từ 1 đến 365; `δ` tính bằng radian.

Độ cao hình học của tâm Mặt Trời:

`sin h = sin φ sin δ + cos φ cos δ cos H`

Trong đó `φ` là vĩ độ địa lí, `δ` là xích vĩ Mặt Trời và `H = 15° × (t − 12)` là góc giờ, với `t` là giờ Mặt Trời địa phương.

Góc giờ lúc Mặt Trời mọc/lặn:

`H₀ = arccos(−tan φ tan δ)`

Thời lượng ban ngày hình học:

`D = 2H₀ / 15°` giờ.

Nếu biểu thức trong arccos nằm ngoài miền [-1, 1], mô hình phân loại ngày cực hoặc đêm cực. Công thức này lấy tâm Mặt Trời tại đường chân trời hình học; không hiệu chỉnh khúc xạ khí quyển và bán kính biểu kiến của đĩa Mặt Trời.

## 3. Biến và miền giá trị

| Biến | Ý nghĩa | Miền |
|---|---|---|
| `n` | Ngày trong năm | 1–365 |
| `φ` | Vĩ độ địa lí | −90° đến +90° |
| `t` | Giờ Mặt Trời địa phương | 0–24 giờ |
| `δ` | Xích vĩ Mặt Trời | Tính từ công thức NOAA |
| `h` | Độ cao hình học tâm Mặt Trời | −90° đến +90° |
| `D` | Thời lượng ban ngày | 0–24 giờ |

## 4. Đặc tả trực quan hóa

- Quả cầu biểu diễn Trái Đất; hướng chiếu sáng được tính từ `δ` và `H`.
- Điểm khảo sát đặt tại kinh tuyến quy ước 0°, với vĩ độ do người dùng chọn.
- Vùng sáng và vùng tối thay đổi theo giờ Mặt Trời địa phương.
- Kết quả số tính riêng từ phương trình độ cao Mặt Trời và góc giờ mọc/lặn.
- Texture Blue Marble chỉ là ảnh nền địa lí lịch sử, không phải dữ liệu thời gian thực. Khi texture không tải được, quả cầu màu giản lược vẫn cho phép xem ranh giới sáng tối.

## 5. Giả định và giới hạn

- Năm được giản lược thành 365 ngày; không xử lý ngày nhuận.
- Xích vĩ dùng công thức xấp xỉ của NOAA, không phải ephemeris độ chính xác cao.
- Giờ điều khiển là giờ Mặt Trời địa phương, không phải giờ hành chính theo múi giờ.
- Điểm khảo sát dùng kinh độ quy ước 0°; không tính phương trình thời gian và kinh độ thực.
- Mọc/lặn được xác định khi tâm Mặt Trời ở đường chân trời hình học; không tính khúc xạ, địa hình, độ cao người quan sát hoặc kích thước biểu kiến của Mặt Trời.
- Mô hình không dự báo thời tiết, độ sáng bầu trời hoặc chạng vạng khí quyển.
- Hình cầu và ánh sáng là mô hình trực quan; không dùng để suy ra kích thước hoặc khoảng cách Mặt Trời–Trái Đất.

## 6. Nguồn tham khảo

1. NASA. *What Is Earth?* https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-earth/ — giải thích Trái Đất tự quay và nửa cầu được chiếu sáng.
2. NASA. *Night and (Earth) Day*. https://www.nasa.gov/image-article/night-and-earth-day/ — hình ảnh đường phân giới ngày đêm.
3. NOAA Global Monitoring Laboratory. *General Solar Position Calculations*. https://gml.noaa.gov/grad/solcalc/solareqns.PDF — công thức xích vĩ Mặt Trời, góc giờ và độ cao Mặt Trời.
4. U.S. Naval Observatory. *Sunrise and Sunset Times Near the Solstices*. https://aa.usno.navy.mil/faq/rs_solstices — quan hệ giữa xích vĩ, vĩ độ và thời lượng ban ngày.

## 7. Kiểm thử kỹ thuật dự kiến

- Canvas WebGL khởi tạo; fallback hiển thị khi không có WebGL.
- Điều khiển giờ, vĩ độ và ngày cập nhật kết quả.
- Ở vĩ độ 0°, thời lượng ngày gần 12 giờ trong mô hình hình học.
- Ở vĩ độ 90° Bắc vào ngày gần hạ chí, kết quả là ngày cực; gần đông chí là đêm cực.
- Không tràn ngang tại 320, 360, 390 và 430 CSS px.
- Bộ chọn mức kiến thức tải được hồ sơ này.
- Keyboard focus hiển thị và reduced motion không làm mất nội dung.
- Cleanup giải phóng texture, geometry, material, renderer, controls và observer khi rời trang.

## 8. Kết quả kiểm tra

Chờ workflow SCIAVERSE validation trên commit triển khai. Không thay đổi trạng thái khoa học khi kiểm thử kỹ thuật đạt.


## Kết quả xác minh kỹ thuật — 01/12/2026

Các tương tác ngày đêm và trạng thái biên được xác minh trong browser smoke. Trang thuộc bộ 43 mô hình đã qua browser smoke ở bốn kích thước và 43 nhóm tương tác trên commit `48b177658a72108864b1dd5f7360c22e24e5564b`. Validation [46565801530](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565801530) và GitHub Pages [46565800165](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565800165) đều thành công. Không thực hiện kiểm chứng Android vật lý theo phạm vi đã thống nhất. Trạng thái khoa học không thay đổi.
