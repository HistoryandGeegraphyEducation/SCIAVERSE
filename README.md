# SCIAVERSE
Một môi trường khoa học số đa lĩnh vực, nhằm kết nối các lĩnh vực khoa học thông qua hệ thống mô phỏng, phòng thí nghiệm ảo, công cụ khám phá và nguồn học liệu nghiên cứu. SCIAVERSE hướng đến việc xây dựng không gian tương tác số, nơi người dùng có thể quan sát, thực nghiệm, tìm hiểu và nghiên cứu các hiện tượng, quy luật và tri thức khoa học.


## Cấu trúc nền tảng

- `data/fields.json`: sáu lĩnh vực khoa học hiện có.
- `data/spaces.json`: định nghĩa bốn không gian chức năng. Tệp này là danh mục nền, không xác nhận các không gian đã hoàn thiện.
- `data/model-registry.json`: danh mục mô hình nguồn và trạng thái thẩm định.
- `data/virtual-labs.json`: hồ sơ thí nghiệm ảo.
- `data/scientific-datasets.json`: bộ dữ liệu khoa học và nguồn cung cấp.
- `data/learning-resources.json`: tài nguyên học liệu và thông tin bản quyền.
- `data/model-knowledge-index.json`: liên kết mức kiến thức nâng cao với hồ sơ thẩm định.
- `docs/SCIAVERSE-ARCHITECTURE.md`: kiến trúc không gian khoa học.
- `docs/SCIAVERSE-SCIENTIFIC-ARCHITECTURE.md`: ranh giới nghiên cứu, cơ sở khoa học, phương pháp và hệ công cụ của sáu lĩnh vực.
- `docs/SCIENTIFIC-VALIDATION-STANDARD.md`: tiêu chuẩn thẩm định khoa học.
- `docs/audits/`: hồ sơ thẩm định từng mô hình.
- `docs/audits/EDUVERSE-MIGRATION-QUEUE.md`: danh sách 24 pilot độc lập, trạng thái thẩm định và các điểm cần kiểm tra trước nghiệm thu.

Các mô hình chưa có trạng thái `validated` không được xem là nội dung đã nghiệm thu. Hiện có 12 mô hình đã được xác nhận nghiệm thu khoa học ngày 26/11/2026. Registry có 43 đường dẫn triển khai: 24 mô hình `verified-in-build`, 19 mô hình `sciaverse-pilot-in-progress` (tọa độ địa lí, ngày đêm, lưới thức ăn, rừng mưa nhiệt đới và bảy mô hình khí quyển–khí hậu). Có 12 mô hình `validated`, 13 mô hình `in-review` và 19 mô hình `not-reviewed`; trạng thái kỹ thuật không thay thế nghiệm thu khoa học. Trong 19 bản ghi `not-migrated`, một bản ghi Trái Đất tự quay đã được xác định là trùng với mô hình `traidat`; hàng đợi còn 8 mô hình duy nhất chưa có đường dẫn triển khai; các pilot mới đã có đặc tả và đường dẫn riêng. Browser smoke hiện được mở rộng để kiểm tra 43 trang mô hình ở bốn kích thước, sáu trang lĩnh vực, nội dung Nâng cao, bàn phím, reduced motion và 43 nhóm tương tác. Kết quả CI cho bộ kiểm thử mới đang chờ xác nhận. Kiểm chứng Android vật lý được loại khỏi phạm vi theo quyết định của chủ dự án.

Đợt A đã kiểm thử 9 mô hình; Đợt B 5 mô hình; Đợt C 6 mô hình; Đợt D 3 mô hình. Các mô hình đang `in-review` chưa được xem là nghiệm thu khoa học, dù trạng thái triển khai đã đạt kiểm thử.


## Trang lĩnh vực và không gian

Không gian mô phỏng chỉ công bố mô hình đồng thời đạt `validated` và `verified-in-build`. Cả 35 trang mô hình hiện có bộ chọn mức kiến thức Cơ bản và Nâng cao; mức Nâng cao lấy nội dung khoa học liên quan từ hồ sơ thẩm định, không thay đổi trạng thái nghiệm thu.

Ba không gian còn lại đã có chức năng thử nghiệm:
- Phòng thí nghiệm ảo: một thí nghiệm con lắc đơn, cho phép thay đổi chiều dài, gia tốc trọng trường, khối lượng và góc lệch; tính chu kì và tần số theo mô hình con lắc đơn lí tưởng.
- Dữ liệu khoa học: một feed GeoJSON động đất của USGS ComCat, có bộ lọc khoảng thời gian và độ lớn, biểu đồ phân bố theo độ lớn và thống kê từ dữ liệu đã lọc.
- Thư viện học liệu: năm tài nguyên gồm tài liệu gốc, tài liệu diễn giải và một tài liệu SCIAVERSE biên soạn; có xuất xứ, giấy phép, lĩnh vực và liên kết tới mô hình hoặc thí nghiệm liên quan.

Đây là các pilot chức năng đầu tiên, chưa phải bộ sưu tập thí nghiệm, dữ liệu hoặc học liệu đầy đủ.

- `field.html?id=<field-id>`: trang hồ sơ riêng theo sáu lĩnh vực; chỉ hiển thị mô hình đồng thời `validated` và `verified-in-build`.
- `space.html?id=<space-id>`: trang dùng chung cho bốn không gian chức năng.
- `labs/simple-pendulum/`: mô-đun thí nghiệm con lắc đơn.
- `simulations/model-levels.js`: bộ chọn mức kiến thức dùng chung cho 25 trang mô hình.
- `vendor/`: Three.js r128 và OrbitControls được lưu cục bộ theo giấy phép MIT.
- `.github/workflows/sciaverse-validation.yml`: kiểm tra dữ liệu, đường dẫn, trình duyệt và responsive. Kết quả kiểm thử được xác nhận theo từng lần chạy workflow.


## Tình trạng sau Đợt 4C — 01/12/2026

Registry có 44 bản ghi, 43 đường dẫn triển khai và một alias không tạo đường dẫn riêng. Trong 43 mô hình có đường dẫn, 24 đã `verified-in-build` và 19 đang ở `sciaverse-pilot-in-progress`. Không còn mô hình duy nhất nào thiếu đường dẫn triển khai. Trạng thái khoa học vẫn độc lập: 12 `validated`, 13 `in-review`, 19 `not-reviewed`.

Browser smoke được mở rộng đến 43 trang mô hình và 43 nhóm tương tác. Kết quả CI của commit mới nhất vẫn cần xác nhận trước khi chuyển các pilot sang `verified-in-build`.
