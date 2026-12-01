# Biến đổi cảnh quan do hoạt động con người — Phiếu đặc tả

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Biến đổi sử dụng đất và lớp phủ đất là quá trình chuyển đổi hoặc thay đổi đặc tính của bề mặt. Các ví dụ gồm chuyển rừng thành đất nông nghiệp, mở rộng bề mặt đô thị, chuyển đổi đất ngập nước và thay đổi quản lí đồng cỏ. Viễn thám có thể hỗ trợ xác định vị trí, thời điểm và loại thay đổi; diễn giải nguyên nhân cần thêm dữ liệu và kiểm chứng.

## Đặc tả kịch bản

Người dùng chọn một loại chuyển đổi và tỉ lệ diện tích giả định. Mô hình hiển thị một lưới trước/sau với số ô chuyển đổi tương ứng. Lưới không đại diện tọa độ địa lí hoặc diện tích thực; tỉ lệ là tham số người dùng nhập.

Các tác động được mô tả theo cơ chế có thể xảy ra, không gán hệ số hoặc số liệu định lượng:
- Rừng sang nông nghiệp: thay đổi sinh cảnh, carbon, dòng chảy và xói mòn.
- Rừng sang đô thị: tăng bề mặt không thấm, phân mảnh sinh cảnh và thay đổi vi khí hậu.
- Đất ngập nước sang nông nghiệp: thay đổi trữ nước và sinh cảnh thủy sinh.
- Đồng cỏ tự nhiên sang đồng cỏ chăn nuôi: thay đổi thảm thực vật và trạng thái đất.
- Rừng ngập mặn sang nuôi trồng thủy sản: thay đổi chức năng bảo vệ bờ và sinh cảnh ven biển.

## Giới hạn

- Không sử dụng ảnh vệ tinh hoặc bản đồ hiện trạng.
- Không tính lượng carbon, runoff, mất sinh cảnh hoặc diện tích chuyển đổi thực.
- Các tác động phụ thuộc bối cảnh địa phương và phương thức quản lí; mô tả không phải kết quả đánh giá tác động môi trường.

## Nguồn

1. NASA My NASA Data. *Land Use and Land Cover Changes*. https://mynasadata.larc.nasa.gov/basic-page/land-use-and-land-cover-changes
2. NASA. *Quantifying Changes in the Land Over Time with Landsat*. https://assets.science.nasa.gov/content/dam/science/missions/landsat/2022/03/Landsat_QuantifyChanges.pdf

## Kiểm thử

- Chọn kịch bản cập nhật lớp phủ đích và mô tả tác động.
- Thay đổi tỉ lệ diện tích cập nhật số ô trong lưới.
- Lưới trước giữ nguyên loại lớp phủ nguồn.
- Responsive 320–430 CSS px.
