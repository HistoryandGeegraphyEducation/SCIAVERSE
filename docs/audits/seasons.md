# Sự hình thành bốn mùa — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `verified-in-build`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Trục quay Trái Đất nghiêng khoảng 23,4° so với phương vuông góc với mặt phẳng quỹ đạo. Trong chuyển động quanh Mặt Trời, trục giữ gần như cùng hướng trong không gian. Vì vậy, mỗi bán cầu luân phiên nghiêng về phía hoặc nghiêng xa Mặt Trời. Góc chiếu và thời lượng chiếu sáng thay đổi theo mùa; hai bán cầu có mùa trái ngược nhau.

Khoảng cách Trái Đất–Mặt Trời thay đổi theo quỹ đạo hơi elip, nhưng đó không phải nguyên nhân chính tạo ra bốn mùa. Mô hình dùng quỹ đạo tròn để làm rõ vai trò của độ nghiêng trục.

## Công thức giản lược

Xích vĩ Mặt Trời gần đúng được biểu diễn bởi:
`δ = 23.44° × sin(2π(n − 80)/365)`
trong đó `n` là thứ tự ngày trong năm. Đây là xấp xỉ hình học để thể hiện chu kì mùa, không phải ephemeris chính xác.

## Giới hạn

- Quỹ đạo vẽ tròn và không theo tỉ lệ khoảng cách.
- Ngày xuân phân, hạ chí, thu phân và đông chí dùng các mốc ngày xấp xỉ 80, 172, 266 và 355; ngày thực tế thay đổi theo năm.
- Không mô phỏng thời tiết, đại dương, khí quyển, độ trễ nhiệt hoặc địa hình.
- Hình ảnh chiếu sáng chỉ là mô hình trực quan, không phải dữ liệu quan trắc.

## Nguồn

1. NASA. *Seasons on Earth, Mars, and Beyond*. https://science.nasa.gov/helio-and-you-seasons-on-earth-mars-and-beyond/
2. U.S. Naval Observatory. *The Seasons and the Earth's Orbit*. https://aa.usno.navy.mil/faq/seasons_orbit

## Kiểm thử

Chọn ngày 172 phải cho bán cầu Bắc mùa hạ và bán cầu Nam mùa đông; ngày 355 cho kết quả ngược lại. Mốc 80 và 266 cho xích vĩ gần 0°. Kiểm tra WebGL, responsive, bàn phím và cleanup.


## Kết quả xác minh kỹ thuật — 01/12/2026

Các mốc hạ chí và đông chí cho mùa đối nghịch ở hai bán cầu; kiểm thử 3D và responsive đạt trong browser smoke. Trang thuộc bộ 43 mô hình đã qua browser smoke ở bốn kích thước và 43 nhóm tương tác trên commit `48b177658a72108864b1dd5f7360c22e24e5564b`. Validation [46565801530](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565801530) và GitHub Pages [46565800165](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565800165) đều thành công. Không thực hiện kiểm chứng Android vật lý theo phạm vi đã thống nhất. Trạng thái khoa học không thay đổi.
