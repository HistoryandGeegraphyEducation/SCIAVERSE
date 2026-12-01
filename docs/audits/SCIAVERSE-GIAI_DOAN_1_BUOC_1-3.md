# Báo cáo Giai đoạn 1, bước 1–3

Ngày cập nhật: 30/11/2026  
Repository: `HistoryandGeegraphyEducation/SCIAVERSE`  
Phạm vi: Registry, hai mô hình pilot còn theo dõi, nguồn dữ liệu và tài nguyên bên ngoài.  
Quyết định phạm vi: bỏ qua kiểm chứng trên thiết bị Android vật lý theo yêu cầu của chủ dự án.

## 1. Kết quả rà soát ban đầu

### 1.1. Model Registry

Registry hiện có 44 bản ghi:

| Trạng thái | Số bản ghi |
|---|---:|
| `verified-in-build` | 24 |
| `sciaverse-pilot-in-progress` | 1 |
| `not-migrated` | 19 |
| **Tổng** | **44** |

Trạng thái khoa học độc lập với trạng thái triển khai:

| Trạng thái khoa học | Số bản ghi |
|---|---:|
| `validated` | 12 |
| `in-review` | 13 |
| `not-reviewed` | 19 |
| **Tổng** | **44** |

Đối chiếu dữ liệu hiện tại cho thấy 12 bản ghi `validated` đều có `acceptanceRecord` với trạng thái `accepted`, ngày nghiệm thu và căn cứ ghi nhận. 25 bản ghi đã có `implementationPath`; 19 bản ghi `not-migrated` không khai báo đường dẫn triển khai. Không phát hiện ID hoặc đường dẫn trùng trong lần rà soát dữ liệu.

Đã mở rộng `tests/repository.test.mjs` để kiểm tra thêm:
- Đường dẫn triển khai là đường dẫn tương đối, không thoát khỏi repository và trỏ đến trang HTML.
- Mô hình `validated` bắt buộc có hồ sơ nghiệm thu; hồ sơ phải có trạng thái `accepted`, căn cứ và ngày lịch hợp lệ.
- Hồ sơ nghiệm thu không được gắn với mô hình chưa ở trạng thái `validated`.
- Các trang `simulations/**/index.html` phải khớp đầy đủ với danh sách đường dẫn trong Registry.

Các kiểm tra mới đã được đưa vào mã nguồn. Chưa có kết quả workflow sau các commit cập nhật này được xác nhận trong phiên làm việc; không ghi nhận chúng là đã đạt CI.

### 1.2. Hai mô hình pilot

**Cấu tạo bên trong Trái Đất**

Mô hình đã ở trạng thái `verified-in-build`. Kiểm thử trước đó đã bao gồm chọn bốn lớp, trạng thái vật chất, diễn giải sóng P/S, responsive, bàn phím và reduced motion. Phạm vi mô hình vẫn là mặt cắt khái niệm; vỏ được phóng đại và không mô phỏng đối lưu định lượng hoặc cấu trúc địa vật lí chi tiết.

**Xác định tọa độ địa lí**

Mô hình hiện vẫn ở trạng thái `sciaverse-pilot-in-progress`. Kiểm thử Chromium trước đó xác nhận khởi tạo WebGL, nhập tọa độ, xử lý hai cực và đặt lại điểm. Mô hình dùng quả cầu giản lược, không thay thế hệ quy chiếu trắc địa WGS 84.

Đã đổi thứ tự nguồn texture: tệp Blue Marble 2048 × 1024 từ NASA Goddard Scientific Visualization Studio được ưu tiên; nguồn NASA thứ hai được giữ làm dự phòng. Browser smoke mới chờ kết quả tải texture và kiểm tra các ô tọa độ vẫn hoạt động khi ảnh ngoài không tải được.

Không thực hiện kiểm chứng Android vật lý. Đây là hạng mục được loại khỏi phạm vi, không phải điều kiện chặn các đợt triển khai tiếp theo. Trạng thái pilot chỉ được chuyển sau khi kiểm thử browser mới xác nhận tải texture hoặc cơ chế dự phòng vận hành đúng.

### 1.3. Nguồn dữ liệu và tài nguyên ngoài

**NASA Blue Marble**

- Tệp `bluemarble-2048.png` từ NASA SVS có thể truy cập và hiển thị trong lần kiểm tra nguồn.
- Trang nguồn NASA ghi nhận ảnh toàn cầu 2048 × 1024, công bố năm 2004; dữ liệu bề mặt đất và đại dương dựa trên quan sát MODIS năm 2001, có ghi công NASA/GSFC và Reto Stockli.
- Tệp này được đưa lên vị trí nguồn texture ưu tiên của mô hình tọa độ.
- Nguồn NASA dự phòng hiện tại vẫn được giữ. Việc truy cập thành công qua công cụ tra cứu không thay thế kiểm tra runtime từ trình duyệt.

**USGS ComCat**

- Feed GeoJSON 24 giờ và 7 ngày có phản hồi 200 trong dữ liệu web được lưu đệm; đây không phải bằng chứng truy vấn trực tiếp tại thời điểm kiểm thử.
- Feed 30 ngày có kích thước lớn, công cụ tra cứu không trả toàn bộ nội dung. Không kết luận feed bị lỗi từ giới hạn này.
- Đã bổ sung browser smoke gọi trực tiếp ba feed ngày, tuần và tháng. Mỗi trường hợp ghi nhận trạng thái tải thật hoặc trạng thái fallback kèm liên kết nguồn USGS.
- Kiểm thử fixture và fallback hiện có vẫn được giữ riêng, không dùng fixture thay cho kiểm thử nguồn thật.

**Các nguồn khoa học của pilot**

- NOAA có trang giải thích vĩ độ và kinh độ; NGA có trang mô tả WGS 84.
- USGS có trang giải thích đường truyền sóng P và S, ghi rõ P truyền qua chất rắn và chất lỏng, S không truyền qua chất lỏng.
- Trang USGS `Inside the Earth` trả 403 qua công cụ tra cứu. Chưa đủ căn cứ kết luận trang không truy cập được từ trình duyệt người dùng.
- Trang tệp Wikimedia Commons `Breaking wave NOAA image.png` tồn tại và ghi nhận ảnh thuộc phạm vi public domain. Lần kiểm tra công cụ không tải được đường dẫn chuyển hướng trực tiếp; browser smoke mới kiểm tra hai ảnh ngoài ở trang chủ.

**Ảnh trang chủ**

URL NASA `ImageWall5_1920x1200-80.jpg` trả cache miss qua công cụ tra cứu. Cache miss không chứng minh tệp bị xóa hoặc URL hỏng. Đã thêm kiểm tra tải ảnh từ Chromium, có thời hạn chờ để không treo toàn bộ browser smoke. Kết quả của kiểm tra này chưa được xác nhận bằng workflow mới.

## 2. Thay đổi mã nguồn trong đợt

| Tệp | Nội dung |
|---|---|
| `tests/repository.test.mjs` | Siết kiểm tra hồ sơ nghiệm thu, ngày hợp lệ, đường dẫn và đối chiếu danh mục trang mô phỏng |
| `scripts/browser-smoke.mjs` | Kiểm tra tải ảnh trang chủ, texture NASA và ba feed USGS; giữ kiểm thử fixture và fallback |
| `simulations/geography/coordinates/main.js` | Ưu tiên tệp Blue Marble đã xác minh ở cấp nguồn NASA, giữ nguồn dự phòng |

Không thay đổi công thức mô phỏng hoặc dữ liệu khoa học. Không thay đổi trạng thái nghiệm thu khoa học. Không tạo đường dẫn giả cho 19 bản ghi chưa chuyển đổi.

## 3. Trạng thái kiểm thử

Lần xác nhận xanh gần nhất trước các thay đổi trong báo cáo này:

- Validation: [workflow 46296518168](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46296518168).
- GitHub Pages: [workflow 46296517707](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46296517707).
- Cả hai workflow thành công trên commit `8f5f5cecd90878daa1171192fd605fa0f2ae526d`.

Các thay đổi Registry Validator và browser smoke nêu trong báo cáo được commit sau mốc trên. Chưa có dữ liệu workflow mới để xác nhận các bài kiểm tra bổ sung đã chạy thành công. Vì vậy, bước 1–3 đã hoàn thành phần rà soát và cập nhật kiểm thử; cổng xác nhận CI cuối cùng còn chờ kết quả trên commit mới nhất.

## 4. Vấn đề còn tồn tại

1. Chưa xác nhận kết quả CI của các bài kiểm tra Registry và browser smoke vừa bổ sung.
2. Chưa có kết quả runtime mới về tải ảnh Blue Marble, hai ảnh trang chủ và ba feed USGS.
3. Nguồn NASA ở trang chủ từng trả cache miss; cần phân loại theo kết quả Chromium, không suy luận từ cache.
4. Đường dẫn ảnh Wikimedia Commons đã xác định được hồ sơ nguồn và giấy phép, nhưng tải ảnh trực tiếp trên website chưa được xác nhận.
5. Chưa rà soát toàn bộ liên kết nguồn khoa học của 25 mô hình đã có đường dẫn triển khai.
6. 19 bản ghi `not-migrated` gồm 17 mô hình chưa có đường dẫn triển khai, một mô hình ngày và đêm đang ở pilot và một bản ghi trùng đối tượng Trái Đất tự quay. Bản ghi trùng đã được đánh dấu `supersededBy: traidat`; 18 mô hình còn lại là khối lượng mở rộng, không phải lỗi đường dẫn.
7. Chưa có hồ sơ độc lập cho Bước 1–3 của Giai đoạn 0 trong repository. Không phục dựng nội dung lịch sử khi thiếu tài liệu gốc.
8. Không thực hiện kiểm thử Android vật lý theo quyết định phạm vi hiện tại.

Không có lỗi P0/P1 mới được xác nhận trong phần mã đã rà soát. Kết luận này không thay thế kết quả CI mới đang chờ.

## 5. Kế hoạch mở rộng theo từng đợt

### Đợt 0 — Khóa kết quả nền tảng

Mục tiêu: đóng các kiểm tra mới của bước 1–3.

- Chạy Registry Validator và browser smoke trên commit mới nhất.
- Xác nhận tải texture NASA, ảnh trang chủ và feed USGS ngày/tuần/tháng.
- Nếu tài nguyên ngoài không tải được, xác định lỗi URL, CORS, máy chủ nguồn hay mạng; bảo đảm giao diện có fallback và không làm mất chức năng cốt lõi.
- Chốt trạng thái kỹ thuật của pilot tọa độ dựa trên kết quả browser; không dùng kiểm chứng vật lý làm cổng.

Điều kiện kết thúc: CI xanh; mọi tài nguyên lỗi có phương án xử lý hoặc được ghi nhận là phụ thuộc ngoài có fallback; Registry và báo cáo khớp nhau.

### Đợt 1 — Kiến trúc khoa học và ranh giới lĩnh vực

Thực hiện trước khi mở rộng hàng loạt.

- Xác định phạm vi nghiên cứu và cơ sở khoa học của từng lĩnh vực hiện có.
- Phân định đối tượng, hiện tượng, câu hỏi nghiên cứu, phương pháp và hệ công cụ.
- Xác định cấu trúc Science Spaces, chức năng từng LAB và quan hệ giữa các không gian.
- Ghi nhận vùng giao thoa giữa lĩnh vực nhưng không gộp các lĩnh vực có đối tượng và phương pháp nghiên cứu khác nhau.
- Chuẩn hóa nguồn dữ liệu, đơn vị, thời điểm, phương pháp, giới hạn và cách kiểm chứng.

Sản phẩm: bản đồ kiến trúc khoa học SCIAVERSE và hồ sơ tổ chức cho từng lĩnh vực. Không tự thêm lĩnh vực mới ngoài taxonomy đã được duyệt.

### Đợt 2 — Mở rộng nhóm Thiên văn học và không gian

Phạm vi Registry hiện tại: 2 bản ghi chưa chuyển đổi.

- Trái Đất tự quay quanh trục.
- Hiện tượng ngày và đêm.

Mỗi mô hình có đặc tả khoa học, đặc tả kỹ thuật, cơ chế trực quan hóa riêng và kiểm thử độc lập. Không tái sử dụng một mô hình chung nếu làm sai khác đối tượng nghiên cứu.

### Đợt 3 — Mở rộng nhóm Sinh học

Phạm vi Registry hiện tại: 2 bản ghi chưa chuyển đổi.

- Chuỗi và lưới thức ăn.
- Hệ sinh thái rừng nhiệt đới.

Trước khi triển khai phải xác định biến sinh học, quan hệ tương tác, thang không gian và thời gian, dữ liệu đầu vào và giới hạn của mô hình.

### Đợt 4A — Khí quyển và khí hậu

Phạm vi Registry hiện tại: 7 bản ghi.

- Hệ thống múi giờ thế giới.
- Sự hình thành bốn mùa.
- Khí áp và hướng gió.
- Quá trình hình thành mây và mưa.
- Thí nghiệm ngưng tụ hơi nước.
- Hiệu ứng nhà kính và biến đổi khí hậu.
- Biểu đồ khí hậu tương tác.

Chia nhỏ thành các mô hình theo bản chất hiện tượng; không coi biểu đồ dữ liệu, thí nghiệm vật lí và mô hình khí quyển là cùng một loại engine.

### Đợt 4B — Băng hà, biển và đất

Phạm vi Registry hiện tại: 3 bản ghi.

- Quá trình hình thành và vận động của băng hà.
- Sóng biển, thủy triều và dòng biển.
- Quá trình hình thành và thoái hóa đất.

Xác định riêng cơ chế vật lí, chu trình vật chất và điều kiện biên của từng mô hình trước khi chọn engine.

### Đợt 4C — Địa lí thực địa, cảnh quan và tài nguyên

Phạm vi Registry hiện tại: 5 bản ghi.

- Định hướng ngoài thực địa.
- Sự thay đổi cảnh quan theo vĩ độ.
- Phân bố dân cư thế giới.
- Biến đổi cảnh quan do hoạt động con người.
- Khai thác tài nguyên bền vững.

Phân biệt rõ mô hình định vị, mô hình phân bố không gian, mô hình biến đổi cảnh quan và mô hình ra quyết định tài nguyên. Dữ liệu minh họa phải được gắn nhãn, không trình bày như quan trắc thực.

### Cổng kiểm tra chung sau mỗi đợt

1. Đặc tả khoa học được rà soát trước khi viết mô hình.
2. Mô hình có engine và hệ biến phù hợp với đối tượng nghiên cứu.
3. Có kiểm thử chức năng, dữ liệu, bàn phím, reduced motion và responsive.
4. Có nguồn, đơn vị, thời gian, phương pháp, giả định và giới hạn.
5. Registry cập nhật đúng đường dẫn và trạng thái kỹ thuật.
6. Trạng thái khoa học chỉ thay đổi khi có căn cứ nghiệm thu riêng.
7. Báo cáo đợt, commit và workflow được lưu trước khi mở đợt tiếp theo.

## 6. Kết luận

Bước 1–3 đã được rà soát và bổ sung kiểm tra ở cấp mã nguồn. Việc chuẩn hóa Registry và kiểm thử hai pilot có cơ sở để tiếp tục; kiểm chứng nguồn ngoài đã được mở rộng từ fixture sang kiểm tra trực tiếp bằng Chromium. Tuy nhiên, chưa thể tuyên bố các kiểm tra mới đạt cho đến khi có kết quả workflow trên commit mới nhất.

Sau khi khóa Đợt 0, cần hoàn thành kiến trúc khoa học và ranh giới lĩnh vực trước khi chuyển đổi 19 mô hình còn lại. Việc mở rộng sẽ theo từng nhóm nghiên cứu, mỗi mô hình có đặc tả và tiêu chí nghiệm thu riêng.


## Cập nhật kiến trúc lĩnh vực và Registry — 01/12/2026

Đã tạo `docs/SCIAVERSE-SCIENTIFIC-ARCHITECTURE.md` và mở rộng `data/fields.json` với hồ sơ riêng cho sáu lĩnh vực. Mỗi hồ sơ xác định phạm vi nghiên cứu, cơ sở khoa học, đối tượng, phương pháp, hệ công cụ và định hướng LAB. Các LAB chưa có triển khai được ghi rõ là chưa có, không được coi là chức năng đã hoàn thành.

Trang `field.html` và `field.js` đã được cập nhật để hiển thị hồ sơ theo lĩnh vực. Bộ lọc mô hình chỉ đưa vào danh mục những mô hình có cả `scientificStatus: validated` và `implementationStatus: verified-in-build`.

Rà soát phát hiện bản ghi `traidat-tu-quay-quanh-truc` là trùng nội dung với mô hình `traidat` đã triển khai. Đã thêm `supersededBy: traidat`, giữ lại bản ghi nguồn để truy vết và không tạo bản sao. Hàng đợi triển khai thực tế còn 18 mô hình duy nhất.

Các bài kiểm tra Registry và browser smoke cho sáu trang lĩnh vực đã được bổ sung vào mã nguồn. Kết quả workflow của các thay đổi này cần được xác nhận sau khi commit kiểm thử.


## Cập nhật Đợt 2 — Pilot ngày và đêm

Đã tạo mô hình 3D ngày và đêm với điều khiển giờ Mặt Trời địa phương, vĩ độ và ngày trong năm. Mô hình tính xích vĩ Mặt Trời theo công thức xấp xỉ NOAA, độ cao Mặt Trời, giờ mọc/lặn hình học, thời lượng ban ngày và trạng thái ngày cực/đêm cực. Hồ sơ khoa học: [day-night.md](day-night.md).

Trạng thái Registry: `scientificStatus: not-reviewed`, `implementationStatus: sciaverse-pilot-in-progress`. Bộ kiểm thử browser đã bổ sung các trường hợp xích đạo gần xuân phân, ngày cực và đêm cực; chưa ghi nhận đạt cho đến khi workflow mới chạy xong.


## Cập nhật Đợt 3 — Hai pilot Sinh học

Đã tạo:
- `simulations/biology/food-web/`: mạng lưới quan hệ dinh dưỡng và phép tính năng lượng theo tham số người dùng đặt.
- `simulations/biology/rainforest/`: mô hình 3D bốn tầng rừng, chọn tầng, điều khiển độ dày tán định tính và hiệu ứng mưa.

Đã thêm hồ sơ riêng `docs/audits/food-web.md` và `docs/audits/rainforest.md`, đăng ký hai đường dẫn và liên kết hồ sơ trong `data/model-knowledge-index.json`. Bộ browser smoke đã bổ sung kiểm tra mắt xích, dòng năng lượng, bốn tầng rừng, điều khiển tán và mưa.

Trạng thái khoa học của hai mô hình là `not-reviewed`; trạng thái kỹ thuật là `sciaverse-pilot-in-progress` cho đến khi CI mới xác nhận. Hàng đợi triển khai duy nhất còn 15 mô hình.


## Cập nhật Đợt 4A — Bảy pilot khí quyển và khí hậu

Đã tạo các mô hình múi giờ, bốn mùa, khí áp và gió, hình thành mây và mưa, ngưng tụ hơi nước, hiệu ứng nhà kính và biểu đồ khí hậu. Mỗi mô hình có thư mục, logic và phiếu khoa học riêng; không dùng chung một engine mô phỏng.

Bộ dữ liệu biểu đồ khí hậu lấy chuẩn WMO 1991–2020 của Thành phố Hồ Chí Minh; giữ nguyên các trường nhiệt độ cực tiểu, cực đại, lượng mưa và ngày mưa. Không suy diễn nhiệt độ trung bình từ hai cực trị.

Đã bổ sung browser smoke cho các công thức và trạng thái biên chính: múi giờ UTC+7 tại 106°Đ, mùa hai bán cầu, Coriolis đổi dấu, vùng xích đạo, mực ngưng kết, điểm sương, độ phát xạ hồng ngoại và số liệu tháng 9. Kết quả CI mới vẫn cần xác nhận.

Hàng đợi còn 8 mô hình duy nhất thuộc Đợt 4B và 4C.


## Cập nhật kiểm thử và hàng đợi — 01/12/2026

Registry hiện có 44 bản ghi, 35 đường dẫn triển khai, 24 `verified-in-build`, 11 `sciaverse-pilot-in-progress` và 8 mô hình duy nhất còn `not-migrated` (cộng một alias không tạo triển khai riêng). Trạng thái khoa học giữ nguyên 12 `validated`, 13 `in-review`, 19 `not-reviewed`.

Browser smoke đã được mở rộng để bao phủ 35 trang mô hình ở bốn kích thước, sáu trang hồ sơ lĩnh vực và các tương tác riêng cho các pilot mới. Registry test đã chuyển sang chấp nhận phiên bản truy vấn khác nhau của `model-levels.js` nhưng vẫn yêu cầu mọi trang triển khai nạp module này. Kết quả workflow của các thay đổi mới cần được xác nhận; không ghi nhận CI đạt khi chưa có log.


## Cập nhật Đợt 4B — Băng hà, biển và đất

Đã đăng ký ba pilot độc lập và thêm hồ sơ khoa học tương ứng. Kiểm thử browser bổ sung cân bằng khối lượng dương/âm của băng hà, chuyển tab và biến số sóng–triều–dòng, cùng thay đổi các nhân tố CLORPT và tác động trực quan của lớp phủ thực vật lên dòng chảy.

Registry hiện có 38 đường dẫn triển khai, 24 `verified-in-build`, 14 `sciaverse-pilot-in-progress`; không còn mô hình duy nhất nào thiếu đường dẫn triển khai. Kết quả CI của các thay đổi mới vẫn cần xác nhận.


## Kết quả Đợt 4C — Hoàn tất danh mục đường dẫn

Đã bổ sung năm mô hình cuối: định hướng thực địa, cảnh quan theo vĩ độ, phân bố dân cư, biến đổi lớp phủ do con người và khai thác tài nguyên bền vững. Mỗi mô hình có mã nguồn, trang riêng, hồ sơ khoa học và kiểm thử tương tác.

Registry hiện có 44 bản ghi, 43 đường dẫn triển khai, một alias; 24 `verified-in-build` và 19 `sciaverse-pilot-in-progress`. Không còn bản ghi mô hình duy nhất nào thiếu đường dẫn. Trạng thái khoa học giữ nguyên 12 `validated`, 13 `in-review`, 19 `not-reviewed`.

Browser smoke hiện bao phủ 43 trang mô hình ở bốn kích thước và 43 nhóm tương tác. Chưa xác nhận CI trên commit mới nhất trong báo cáo này; các pilot không được chuyển thành `verified-in-build` cho đến khi có kết quả workflow. Không thực hiện kiểm chứng Android vật lý theo phạm vi đã thống nhất.
