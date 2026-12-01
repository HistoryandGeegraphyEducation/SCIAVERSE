# Kiến trúc khoa học và phân định lĩnh vực SCIAVERSE

Phiên bản: 1.0  
Căn cứ: sáu lĩnh vực đang đăng ký trong `data/fields.json`.  
Phạm vi: định nghĩa ranh giới nghiên cứu, phương pháp, hệ công cụ và cách tổ chức bốn không gian chức năng. Tài liệu không tạo thêm lĩnh vực cấp cao.

## 1. Nguyên tắc phân định

Mỗi lĩnh vực có một đối tượng nghiên cứu chính, hệ câu hỏi khoa học, nền tảng chuyên ngành, phương pháp và bộ công cụ riêng. Có thể dùng chung hạ tầng phần mềm, thư viện hiển thị và định dạng dữ liệu; không dùng chung cơ chế khoa học nếu cơ chế đó làm sai đối tượng hoặc quan hệ nhân quả.

Một mô hình có một lĩnh vực chính. Các lĩnh vực liên quan được ghi nhận như quan hệ liên ngành, không tạo bản sao nội dung. Khi một hiện tượng nằm ở ranh giới, việc phân công dựa trên câu hỏi nghiên cứu và phương pháp chi phối, không dựa vào hình ảnh hay giao diện.

## 2. Hồ sơ sáu lĩnh vực

### 2.1. Trái Đất và môi trường

**Đối tượng chính:** các hệ thống và quá trình của Trái Đất, tương tác giữa khí quyển, thủy quyển, băng quyển, địa quyển, sinh quyển và con người.

**Nền tảng:** khoa học hệ thống Trái Đất, địa chất, địa mạo, khí tượng, khí hậu, thủy văn, hải dương học, khoa học đất và môi trường.

**Phương pháp:** quan trắc, viễn thám, GIS, phân tích chuỗi thời gian, khảo sát hiện trường và mô hình hóa quá trình.

**Hệ công cụ:** bản đồ và hệ tọa độ, mô hình địa hình, công cụ dữ liệu vệ tinh, mô hình lưu vực, khí quyển và biển.

**LAB:** thấm, dòng chảy, xói mòn, đất, chu trình nước và quan trắc môi trường. Chưa có bộ LAB chuyên ngành hoàn chỉnh; không coi mô hình mô phỏng hiện có là một phòng thí nghiệm nếu thiếu biến và quy trình thực nghiệm.

### 2.2. Vũ trụ và thiên văn

**Đối tượng chính:** thiên thể, hệ hành tinh, sao, thiên hà, chuyển động và bức xạ từ các nguồn thiên văn.

**Nền tảng:** thiên văn quan sát, cơ học thiên thể, vật lí thiên văn, khoa học hành tinh và vũ trụ học nhập môn.

**Phương pháp:** đo vị trí góc và thời gian, phân tích quang phổ, đường cong ánh sáng, tính toán quỹ đạo và đối chiếu ephemeris.

**Hệ công cụ:** bản đồ sao, thiên cầu, hệ tọa độ thiên văn, bộ tính thời gian và công cụ phân tích phổ.

**LAB:** phân tích ảnh, độ sáng, phổ, chu kì và quỹ đạo. Chưa có LAB thiên văn chuyên ngành.

### 2.3. Vật lí

**Đối tượng chính:** vật chất, năng lượng, chuyển động, lực, trường, sóng và tương tác.

**Nền tảng:** cơ học, nhiệt động lực học, điện từ học, dao động, sóng, quang học và vật lí hiện đại.

**Phương pháp:** thực nghiệm có kiểm soát, đo lường, phân tích sai số, mô hình toán học, kiểm tra thứ nguyên và định luật bảo toàn.

**Hệ công cụ:** cảm biến, dụng cụ đo ảo, đồ thị, bộ giải phương trình và mô hình trường.

**LAB:** thay đổi điều kiện ban đầu và tham số, thu kết quả đo, lặp phép đo và đối chiếu lí thuyết. Đã có pilot con lắc đơn; chưa đại diện cho toàn bộ LAB vật lí.

### 2.4. Hóa học

**Đối tượng chính:** thành phần, cấu trúc, tính chất và biến đổi của chất ở cấp nguyên tử, phân tử và hệ vĩ mô.

**Nền tảng:** hóa học đại cương, vô cơ, hữu cơ, hóa lí, động hóa học, cân bằng và hóa phân tích.

**Phương pháp:** thực nghiệm có kiểm soát, định lượng mol, bảo toàn nguyên tố, chuẩn độ, phân tích phổ và mô hình hóa phân tử.

**Hệ công cụ:** mô hình phân tử, bảng tuần hoàn, công cụ hóa lượng, đồ thị phản ứng, mô phỏng cân bằng và chuẩn độ.

**LAB:** mô phỏng quy trình có nồng độ, nhiệt độ, giả định và cảnh báo an toàn. Chưa có LAB hóa học chuyên ngành.

### 2.5. Sinh học

**Đối tượng chính:** sự sống từ phân tử, tế bào, cơ thể đến quần thể, quần xã và hệ sinh thái.

**Nền tảng:** sinh học tế bào, sinh học phân tử, di truyền, sinh lí, sinh thái, tiến hóa và đa dạng sinh học.

**Phương pháp:** quan sát hiển vi, thí nghiệm có đối chứng, phân tích di truyền, lấy mẫu sinh thái và mô hình hóa tương tác.

**Hệ công cụ:** kính hiển vi số, sơ đồ di truyền, công cụ phân tích quần thể và mô hình hệ sinh thái.

**LAB:** quan sát cấu trúc, thay đổi điều kiện, theo dõi quần thể và tương tác sinh thái. Chưa có LAB sinh học chuyên ngành.

### 2.6. Toán học và tin học

**Đối tượng chính:** cấu trúc toán học, phép đo, dữ liệu, thuật toán và phương pháp tính toán dùng trong khoa học.

**Nền tảng:** toán học ứng dụng, hình học, đại số, giải tích, xác suất, thống kê, khoa học máy tính và tính toán khoa học.

**Phương pháp:** chứng minh, phân tích sai số, thống kê, thuật toán số, kiểm tra hội tụ, xử lí và trực quan hóa dữ liệu.

**Hệ công cụ:** máy tính biểu thức, đồ thị, hình học động, môi trường lập trình, phân tích dữ liệu và GIS.

**LAB:** thay đổi dữ liệu, thuật toán hoặc giả định; so sánh kết quả, sai số và độ nhạy. Chưa có LAB tính toán chuyên ngành.

## 3. Phân biệt bốn không gian trong từng lĩnh vực

| Không gian | Chức năng khoa học | Điều kiện để một nội dung được xếp vào |
|---|---|---|
| Mô phỏng khoa học | Biểu diễn cấu trúc, quy luật hoặc quá trình bằng mô hình | Có cơ chế, biến, tham số, điều kiện và giới hạn |
| Phòng thí nghiệm ảo | Cho phép thao tác một thí nghiệm hoặc phép khảo sát có kiểm soát | Có câu hỏi, biến độc lập/phụ thuộc, quy trình, dữ liệu và giả định |
| Dữ liệu khoa học | Tra cứu và phân tích dữ liệu có xuất xứ | Có nguồn, thời gian, phạm vi, đơn vị, phương pháp và giấy phép |
| Thư viện học liệu | Lưu trữ tri thức và tài liệu tham khảo | Có tác giả/tổ chức, nhà xuất bản, nguồn, giấy phép và lĩnh vực liên quan |

Mỗi lĩnh vực có cấu hình riêng của bốn không gian. Không bắt buộc lĩnh vực nào cũng phải có đủ mọi loại nội dung ngay từ đầu. Trạng thái hiện tại phải được đọc từ Registry và các danh mục thực thi; tài liệu kiến trúc không tự biến hạng mục dự kiến thành chức năng đã có.

## 4. Ranh giới liên ngành

- Trái Đất và môi trường với Vũ trụ và thiên văn: địa cầu, bức xạ Mặt Trời và chuyển động Trái Đất. Câu hỏi về thiên thể và cơ học quỹ đạo thuộc thiên văn; câu hỏi về phản ứng của các hệ Trái Đất thuộc khoa học Trái Đất.
- Trái Đất và môi trường với Vật lí: khí động lực, thủy động lực, địa vật lí. Cơ chế vật lí là nền, còn hệ Trái Đất là đối tượng ứng dụng.
- Trái Đất và môi trường với Hóa học: thành phần đất, nước, khí quyển và chu trình địa hóa. Phản ứng và cân bằng hóa học thuộc nền tảng hóa học; hệ môi trường là bối cảnh.
- Trái Đất và môi trường với Sinh học: sinh quyển và hệ sinh thái. Đối tượng sinh vật và tương tác sinh học thuộc sinh học; điều kiện môi trường và biến đổi địa hệ thuộc khoa học Trái Đất.
- Vật lí với Hóa học: cấu trúc nguyên tử, năng lượng, nhiệt động và động học. Chọn lĩnh vực chính theo câu hỏi về quy luật vật lí hay biến đổi chất.
- Toán học và tin học với mọi lĩnh vực: cung cấp phương pháp định lượng, thuật toán và xử lí dữ liệu; không thay thế lĩnh vực nghiên cứu gốc.

## 5. Quy tắc triển khai và nghiệm thu

Mỗi mô hình phải có hồ sơ riêng: câu hỏi nghiên cứu, đối tượng, nguyên lí, phương trình/thuật toán, biến, đơn vị, miền giá trị, điều kiện ban đầu/biên, nguồn, giả định, giới hạn, kiểm thử và phiên bản.

Các lớp hạ tầng có thể dùng chung: bộ nạp Three.js, hệ thống điều hướng, truy cập, typography, bố cục và tiện ích kiểm thử. Mỗi mô hình phải sở hữu logic khoa học, dữ liệu và cách trực quan hóa phù hợp. Không nhân bản mô hình chỉ để tạo số lượng.

Trạng thái khoa học và trạng thái kỹ thuật là hai quyết định riêng. `verified-in-build` không thay cho `validated`; dữ liệu minh họa không được hiển thị như dữ liệu quan trắc. Chỉ công bố mô hình khi cả điều kiện khoa học và kỹ thuật tương ứng đã đạt.

## 6. Nguồn nền tảng

- NASA Earth Science Research: https://science.nasa.gov/earth-science/research/
- NASA Solar System Facts: https://science.nasa.gov/solar-system/solar-system-facts/
- OpenStax University Physics: https://openstax.org/books/university-physics-volume-1/pages/preface
- OpenStax Chemistry 2e: https://openstax.org/books/chemistry-2e/pages/preface
- OpenStax Biology 2e: https://openstax.org/books/biology-2e/pages/preface
- NIST Mathematics and Statistics: https://www.nist.gov/mathematics-and-statistics
- NIST Mathematical Analysis and Modeling: https://www.nist.gov/itl/math/mathematical-analysis-and-modeling

Các nguồn này định hướng phạm vi chuyên ngành, không thay thế nguồn chuyên biệt phải trích trong từng mô hình.
