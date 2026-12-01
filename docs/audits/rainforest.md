# Hệ sinh thái rừng mưa nhiệt đới — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật ban đầu: `sciaverse-pilot-in-progress`  
Lĩnh vực chính: Sinh học  
Phạm vi: cấu trúc thẳng đứng của thảm thực vật rừng mưa nhiệt đới và các điều kiện sinh thái khác nhau theo tầng.

## 1. Câu hỏi khoa học

Tầng vượt tán, tầng tán, tầng dưới tán và tầng mặt đất khác nhau như thế nào về vị trí, ánh sáng, độ ẩm, tác động của gió và thành phần sinh vật? Lớp tán phía trên ảnh hưởng ra sao đến điều kiện ở các tầng thấp?

## 2. Cơ sở khoa học

Mô hình sử dụng cách phân chia bốn tầng thường gặp trong tài liệu của Smithsonian Tropical Research Institute: tầng vượt tán, tầng tán, tầng dưới tán và tầng mặt đất. Tài liệu NASA mô tả ba lớp chính, trong đó lớp trên cùng có thể gộp cây vượt tán với tầng tán. Số tầng là cách phân loại cấu trúc, không phải ranh giới vật lí tuyệt đối áp dụng cho mọi khu rừng.

Tầng vượt tán gồm một số cây cao vươn lên khỏi mặt tán chung, chịu tác động trực tiếp của ánh sáng và gió. Tầng tán tạo thành lớp mái thực vật chính. Tầng dưới tán nhận ít ánh sáng hơn và thường có vi khí hậu ẩm. Tầng mặt đất nhận lá rụng và vật chất hữu cơ; hoạt động phân giải góp phần tuần hoàn chất dinh dưỡng.

## 3. Đặc tả trực quan hóa

- Mô hình 3D thể hiện các tầng theo chiều cao tương đối.
- Người dùng chọn một tầng để làm nổi bật cấu trúc và xem mô tả điều kiện sinh thái.
- Điều khiển độ dày tán cây chỉ thay đổi hình dạng trực quan, không đại diện cho phần trăm che phủ được đo.
- Điều khiển mưa bật/tắt các hạt mưa minh họa; không mô phỏng lượng mưa, thấm, dòng chảy hoặc cân bằng nước.

## 4. Giả định và giới hạn

- Hình học cây được giản lược để biểu diễn cấu trúc tầng; chiều cao, số cây và khoảng cách không theo tỉ lệ của một khu rừng cụ thể.
- Không định danh loài thực vật hoặc động vật cụ thể; các thành phần được mô tả theo nhóm chức năng và dạng sống.
- Không mô phỏng sinh trưởng, cạnh tranh, diễn thế, sinh khối, đa dạng loài hoặc chu trình carbon định lượng.
- Điều khiển độ dày tán là tham số trực quan, không phải số liệu đo độ che phủ.
- Hạt mưa là hiệu ứng minh họa, không phải dữ liệu khí tượng.

## 5. Nguồn tham khảo

1. NASA Science. *Biome: Rainforest*. https://science.nasa.gov/kids/earth/mission-biomes/biorainforest/ — môi trường nóng ẩm, tầng tán, tầng dưới tán và nền rừng.
2. Smithsonian Tropical Research Institute. *Rainforest Layers*. https://striresearch.si.edu/rainforest/home/rainforest-layers/ — phân chia tầng vượt tán, tầng tán, tầng dưới tán và tầng mặt đất.

## 6. Kiểm thử kỹ thuật dự kiến

- Three.js và OrbitControls cục bộ khởi tạo.
- Chọn bốn tầng cập nhật phần làm nổi bật và nội dung mô tả.
- Điều khiển độ dày tán cập nhật hình học; nút mưa bật/tắt hạt mưa.
- Dừng vòng lặp khi tắt mưa hoặc tab ở nền.
- Cleanup giải phóng hình học, vật liệu, renderer, controls và observer.
- Responsive tại 320, 360, 390 và 430 CSS px.
- Bộ chọn mức kiến thức tải được phiếu này.

## 7. Kết quả kiểm tra

Chờ workflow SCIAVERSE validation trên commit triển khai. Không thay đổi trạng thái khoa học khi kiểm thử kỹ thuật đạt.


## Kết quả xác minh kỹ thuật — 01/12/2026

Các điều khiển tầng rừng và tương tác mưa được xác minh; lỗi bật mưa trước khi 3D sẵn sàng đã được xử lí. Trang thuộc bộ 43 mô hình đã qua browser smoke ở bốn kích thước và 43 nhóm tương tác trên commit `48b177658a72108864b1dd5f7360c22e24e5564b`. Validation [46565801530](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565801530) và GitHub Pages [46565800165](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565800165) đều thành công. Không thực hiện kiểm chứng Android vật lý theo phạm vi đã thống nhất. Trạng thái khoa học không thay đổi.
