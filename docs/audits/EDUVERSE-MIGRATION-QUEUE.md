# EDUVERSE → SCIAVERSE — Hàng đợi hiệu chỉnh và tiếp nhận mô hình độc lập

Danh sách được lập từ `js/registry.js` và đường dẫn triển khai tương ứng trong EDUVERSE. “Độc lập” ở đây có nghĩa là có tệp hoặc thư mục triển khai riêng; không có nghĩa mô hình độc lập hoàn toàn về thư viện hoặc dữ liệu.

## Trạng thái vòng thẩm định

- Hồ sơ thẩm định đã lập cho các pilot độc lập: **24/24 mô hình**.
- Nghiệm thu khoa học: **12 mô hình** đã được chủ dự án xác nhận ngày 26/11/2026 (`validated`); **12 mô hình** đang ở trạng thái `in-review`: năm mô hình bản đồ, chuyển động mảng kiến tạo, phong hóa, xâm thực và bồi tụ, sóng địa chấn, địa hình 3D và đường đồng mức, lát cắt địa hình, chuyển động quanh Mặt Trời và vòng tuần hoàn nước.
- Đã dựng và lưu pilot SCIAVERSE độc lập trên `main`: **24/24 mô hình**.
- Kiểm thử tự động: **22/24 mô hình** trong hàng đợi có kiểm thử tương tác riêng; cả 24 trang được kiểm tra responsive ở bốn chiều rộng. Bàn phím và reduced motion được kiểm tra trên 25 trang mô hình; WebGL và cảm ứng được kiểm tra trong các luồng 3D tương ứng.
- Trạng thái triển khai: **23/24 mô hình trong hàng đợi `verified-in-build`**, 1 `sciaverse-pilot-in-progress` (tọa độ địa lí). Toàn Registry hiện có 24 `verified-in-build` khi tính thêm mô hình daylight-duration ngoài hàng đợi 24 pilot ban đầu.
- Chưa kiểm thử thủ công trên thiết bị vật lý. `verified-in-build` xác nhận phạm vi kiểm thử tự động đã ghi, không thay thế nghiệm thu khoa học hoặc kiểm thử thực địa.

`needs-revision` nghĩa là hồ sơ đã xác định điểm phải sửa hoặc giới hạn phải công bố; không có nghĩa mọi nội dung trong mô hình đều sai.

## Ghi nhận nghiệm thu

Theo xác nhận của chủ dự án ngày 26/11/2026, 12 mô hình có trạng thái `validated` trong danh sách dưới đây đã hoàn tất nghiệm thu khoa học. Mười hai mô hình còn lại đang ở trạng thái `in-review`: năm mô hình bản đồ, chuyển động mảng kiến tạo, phong hóa, xâm thực và bồi tụ, sóng địa chấn, địa hình 3D và đường đồng mức, lát cắt địa hình, chuyển động quanh Mặt Trời và vòng tuần hoàn nước. Các phiếu thẩm định ghi nhận nguồn, giả định và giới hạn; trạng thái hiện hành được quản lý trong `data/model-registry.json`. Không tự ý thay đổi nội dung khoa học đã duyệt. Nghiệm thu kỹ thuật: 22/24 mô hình đã đạt kiểm thử tự động trên Chromium/Playwright; mô hình tọa độ địa lí vẫn đang chờ kiểm thử tải texture trong browser smoke; mô hình cấu tạo bên trong Trái Đất đã chuyển sang `verified-in-build`.

## Danh sách theo dõi

| Mô hình | Mã nguồn EDUVERSE | Phiếu thẩm định | Khoa học | Triển khai SCIAVERSE |
|---|---|---|---|---|
| Xác định tọa độ địa lí | `js/sims/geo-01-coordinates/main.js` | [Phiếu](geographic-coordinates.md) / [Pilot](../../simulations/geography/coordinates/index.html) | `validated` (26/11/2026) | `sciaverse-pilot-in-progress` |
| Khám phá các hành tinh | `js/sims/solar-system-explorer.js` | [Phiếu](solar-system.md) / [Pilot](../../simulations/astronomy/solar-system/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Cấu tạo bên trong Trái Đất | `js/sims/interior-earth.js` | [Phiếu](interior-earth.md) / [Pilot](../../simulations/earth/interior/index.html) | `validated` (26/11/2026) | `sciaverse-pilot-in-progress` |
| Động đất | `js/sims/quake.js` | [Phiếu](earthquake.md) / [Pilot](../../simulations/geophysics/earthquake/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Sóng thần và tốc độ truyền | `js/sims/tsunami.js` | [Phiếu](tsunami.md) / [Pilot](../../simulations/oceanography/tsunami/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Trái Đất tự quay | `js/sims/earth.js` | [Phiếu](earth-rotation.md) / [Pilot](../../simulations/earth/rotation/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Núi lửa | `js/sims/volcano.js` | [Phiếu](volcano.md) / [Pilot](../../simulations/geophysics/volcano/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Bão nhiệt đới | `simulations/natural-hazards/bao-nhiet-doi/main.js` | [Phiếu](tropical-cyclone.md) / [Pilot](../../simulations/meteorology/tropical-cyclone/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Lũ quét | `simulations/natural-hazards/lu-quet/main.js` | [Phiếu](flash-flood.md) / [Pilot](../../simulations/hydrology/flash-flood/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Sạt lở đất | `simulations/natural-hazards/sat-lo-dat/main.js` | [Phiếu](landslide.md) / [Pilot](../../simulations/geotechnical/landslide/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Xâm nhập mặn | `simulations/natural-hazards/xam-nhap-man/main.js` | [Phiếu](saltwater-intrusion.md) / [Pilot](../../simulations/hydrology/saltwater-intrusion/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Nước biển dâng | `simulations/natural-hazards/nuoc-bien-dang/main.js` | [Phiếu](sea-level-rise.md) / [Pilot](../../simulations/coastal/sea-level-rise/index.html) | `validated` (26/11/2026) | `verified-in-build` |
| Chuyển đổi quả Địa Cầu thành bản đồ | `js/sims/geo-mini-projects-02-05/main.js` | [Phiếu](map-projection.md) / [Pilot](../../simulations/cartography/globe-projection/index.html) | `in-review` | `verified-in-build` |
| La bàn và phương hướng | `js/sims/geo-mini-projects-02-05/main.js` | [Phiếu](compass-bearing.md) / [Pilot](../../simulations/cartography/compass/index.html) | `in-review` | `verified-in-build` |
| Thay đổi tỉ lệ bản đồ | `js/sims/geo-mini-projects-02-05/main.js` | [Phiếu](map-scale.md) / [Pilot](../../simulations/cartography/map-scale/index.html) | `in-review` | `verified-in-build` |
| Đo khoảng cách thực tế | `js/sims/geo-mini-projects-02-05/main.js` | [Phiếu](map-distance.md) / [Pilot](../../simulations/cartography/map-distance/index.html) | `in-review` | `verified-in-build` |
| Tìm đường đi trên bản đồ | `js/sims/geo-catalog.js` | [Phiếu](route-finding.md) / [Pilot](../../simulations/cartography/route-finding/index.html) | `in-review` | `verified-in-build` |
| Chuyển động các mảng kiến tạo | `js/sims/geo-processes.js` | [Phiếu](plate-tectonics.md) / [Pilot](../../simulations/tectonics/plate-motion/index.html) | `in-review` | `verified-in-build` |
| Phong hóa, xâm thực và bồi tụ | `js/sims/geo-processes.js` | [Phiếu](weathering-erosion-deposition.md) / [Pilot](../../simulations/geomorphology/weathering-erosion-deposition/index.html) | `in-review` | `verified-in-build` |
| Sóng địa chấn | `js/sims/geo-catalog.js` | [Phiếu](seismic-waves.md) / [Pilot](../../simulations/geophysics/seismic-waves/index.html) | `in-review` | `verified-in-build` |
| Địa hình 3D và đường đồng mức | `js/sims/geo-catalog.js` | [Phiếu](contour-terrain.md) / [Pilot](../../simulations/cartography/contour-terrain/index.html) | `in-review` | `verified-in-build` |
| Chuyển lược đồ thành lát cắt địa hình | `js/sims/geo-catalog.js` | [Phiếu](terrain-profile.md) / [Pilot](../../simulations/cartography/terrain-profile/index.html) | `in-review` | `verified-in-build` |
| Trái Đất chuyển động quanh Mặt Trời | `js/sims/geo-catalog.js` | [Phiếu](earth-revolution.md) / [Pilot](../../simulations/astronomy/earth-revolution/index.html) | `in-review` | `verified-in-build` |
| Vòng tuần hoàn nước | `js/sims/geo-processes.js` | [Phiếu](water-cycle.md) / [Pilot](../../simulations/hydrology/water-cycle/index.html) | `in-review` | `verified-in-build` |

## Quy tắc hoàn tất một mô hình

`validated` ghi nhận nghiệm thu khoa học, sau khi:

1. Kiến thức, thuật ngữ và đơn vị được đối chiếu với nguồn có thẩm quyền.
2. Công thức, tham số, điều kiện đầu và điều kiện biên được kiểm tra.
3. Các giả định và giới hạn được thể hiện rõ trong mô hình.
4. Các điểm khoa học cần xử lý đã được giải quyết và phiên bản được xác nhận nghiệm thu.

`verified-in-build` là trạng thái kỹ thuật riêng. Chỉ chuyển `implementationStatus` sang trạng thái này sau khi có kiểm thử chức năng trên bản SCIAVERSE, WebGL, điện thoại, bàn phím, reduced motion và vòng đời tài nguyên. Nghiệm thu khoa học không tự động chứng minh các kiểm thử kỹ thuật đã đạt. Nếu thiếu dữ liệu cần thiết để kết luận, giữ `blocked`; không thay bằng dữ liệu giả nhưng trình bày như quan trắc.

## Kết quả các đợt A–D

- Đợt A: 9 mô hình — thiên văn, bản đồ và định hướng.
- Đợt B: 5 mô hình — Trái Đất, kiến tạo mảng, sóng địa chấn và địa mạo.
- Đợt C: 6 mô hình — vòng tuần hoàn nước, bão nhiệt đới, lũ quét, sóng thần, xâm nhập mặn và nước biển dâng.
- Đợt D: 3 mô hình — động đất, núi lửa và sạt lở đất.
- Còn hai mô hình trong hàng đợi chưa hoàn tất kiểm thử kỹ thuật riêng: xác định tọa độ địa lí và cấu tạo bên trong Trái Đất.

Các trạng thái trong bảng được đồng bộ từ `data/model-registry.json`. Không tự chuyển `scientificStatus` sang `validated` dựa trên kết quả CI.


## Cập nhật hàng đợi — 01/12/2026

Bản ghi `traidat-tu-quay-quanh-truc` trong danh mục mở rộng là trùng đối tượng với mô hình `traidat` đã có trong hàng đợi 24 pilot. Bản ghi được giữ để truy vết nguồn nhưng đánh dấu `supersededBy: traidat`. Không tạo bản sao. 18 mô hình duy nhất còn lại được phân bổ theo các đợt trong kế hoạch tái cấu trúc.

