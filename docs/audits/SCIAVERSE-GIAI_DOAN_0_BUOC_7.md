# BÁO CÁO GIAI ĐOẠN 0 — BƯỚC 7
## Phân loại vấn đề và xác định phạm vi xử lý

**Ngày rà soát:** 30/11/2026  
**Repository:** `HistoryandGeegraphyEducation/SCIAVERSE`  
**Nhánh:** `main`  
**Commit đối chiếu:** `708e62cd7bf968929bc2e4f88f73ee1b74be4c8e`

## 1. Căn cứ rà soát

- `CLAUDE.md` và quy định dự án hiện hành.
- `data/model-registry.json` tại nhánh `main`.
- Báo cáo Bước 4, báo cáo Bước 6 và hàng đợi tiếp nhận mô hình.
- Kết quả GitHub Actions validation và Pages deployment tại commit đối chiếu.
- Cây repository và các đường dẫn triển khai được khai báo trong Registry.

Đây là rà soát hồ sơ và bằng chứng đã có. Không thực hiện kiểm thử trực tiếp USGS, tải ảnh từ mạng bên ngoài hoặc thử nghiệm trên thiết bị Android vật lý trong bước này.

## 2. Đường cơ sở Registry tại thời điểm rà soát

| Chỉ số | Số lượng |
|---|---:|
| Tổng bản ghi Registry | 44 |
| Có đường dẫn triển khai | 25 |
| Đường dẫn triển khai tồn tại trong repository | 25/25 |
| `verified-in-build` | 23 |
| `sciaverse-pilot-in-progress` | 2 |
| `validated` | 12 |
| `in-review` | 13 |
| `not-reviewed` | 19 |
| Không có đường dẫn triển khai | 19 |

Hai pilot còn ở trạng thái triển khai là Xác định tọa độ địa lí và Cấu tạo bên trong Trái Đất. Cả hai có trạng thái khoa học `validated`; trạng thái kỹ thuật chưa được tự động nâng lên `verified-in-build`.

19 bản ghi chưa có đường dẫn triển khai đang ở trạng thái chưa chuyển đổi. Không coi chúng là lỗi đường dẫn vì Registry không khai báo đường dẫn để tải.

## 3. Phân loại vấn đề còn tồn tại

Mức P được dùng để sắp thứ tự xử lý. Với các trường hợp dưới đây, P2 hoặc P3 biểu thị mức ưu tiên kiểm chứng hoặc hoàn thiện hồ sơ, không khẳng định đã tái hiện lỗi.

| Mã | Mức | Vấn đề và bằng chứng | Ảnh hưởng | Khu vực liên quan | Phương án và tiêu chí hoàn thành |
|---|---|---|---|---|---|
| S7-01 | P2 | USGS ComCat chưa được kiểm tra bằng yêu cầu trực tiếp. Bước 6 chỉ xác nhận trạng thái lỗi và khôi phục bằng GeoJSON kiểm thử. | Dữ liệu động đất trực tiếp có thể không tải trong một số điều kiện mạng hoặc dịch vụ. Chưa có bằng chứng dịch vụ đang lỗi. | Mô hình Động đất, luồng tải dữ liệu ComCat và xử lý lỗi. | Kiểm tra phản hồi trực tiếp, timeout, lỗi HTTP, dữ liệu rỗng và cấu trúc GeoJSON trên môi trường có mạng. Xác nhận giao diện báo lỗi rõ và không mất khả năng truy cập nguồn khi dịch vụ không sẵn sàng. |
| S7-02 | P2 | Chưa xác nhận việc tải ảnh ngoài từ NASA và Wikimedia Commons tại thời điểm kiểm tra. | Ảnh trang chủ có thể không hiển thị khi nguồn ngoài bị chặn hoặc thay đổi. Chưa ghi nhận lỗi tải cụ thể. | Ảnh và tài nguyên ngoài được trang chủ sử dụng. | Kiểm tra URL, mã phản hồi và hiển thị trên trình duyệt thực. Có phương án thay thế phù hợp nếu tài nguyên thiết yếu không tải được; kiểm tra điều kiện sử dụng và ghi công. |
| S7-03 | P2 | Chưa kiểm thử trên điện thoại Android vật lý. Bằng chứng hiện có là mô phỏng thiết bị di động bằng Chromium. | Chưa xác nhận đầy đủ cảm ứng, WebGL, hiệu năng và hành vi trình duyệt trên thiết bị thật. | Điều hướng di động và các mô hình 3D/cảm ứng. | Kiểm thử trên thiết bị Android vật lý ở các luồng chính; xác nhận menu, cuộn, chạm, xoay/thu phóng 3D, WebGL, hiển thị và lỗi runtime. Lưu thiết bị, trình duyệt và kết quả. |
| S7-04 | P2 | Hai mô hình vẫn có trạng thái `sciaverse-pilot-in-progress`. | Chưa đủ căn cứ để coi toàn bộ kiểm thử riêng của hai pilot đã hoàn tất. | Xác định tọa độ địa lí; Cấu tạo bên trong Trái Đất. | Hoàn tất kiểm tra tương tác riêng, vòng đời mô hình, bàn phím, reduced motion, responsive và WebGL nếu có. Chỉ đổi trạng thái Registry khi có bằng chứng đạt và đối chiếu đúng tiêu chí. |
| S7-05 | P3 | Chưa rà soát toàn bộ liên kết nguồn khoa học bên ngoài. | Có thể tồn tại liên kết hỏng, chuyển hướng hoặc nguồn không còn phù hợp. Chưa ghi nhận liên kết cụ thể bị hỏng. | Liên kết nguồn trong các mô hình và hồ sơ thẩm định. | Kiểm tra từng URL, trạng thái phản hồi, nội dung đích và mức độ hỗ trợ cho nhận định khoa học. Ghi lại URL thay thế nếu cần. |
| S7-06 | P3 | 19 bản ghi Registry không có đường dẫn triển khai. | Các chủ đề này chưa được chuyển thành mô hình chạy được trong SCIAVERSE. Đây là phần chưa triển khai, không phải lỗi của 25 đường dẫn hiện có. | 19 bản ghi có trạng thái `not-migrated`. | Giữ trạng thái chưa triển khai cho đến khi có quyết định phạm vi, tệp thực tế và kiểm tra. Không tạo đường dẫn giả hoặc nâng trạng thái để làm đầy danh mục. |
| S7-07 | P3 | Hồ sơ Bước 6 ghi nhầm commit và mã workflow so với lần kiểm tra cuối cùng. | Làm giảm khả năng truy vết kết quả nghiệm thu. | `docs/audits/SCIAVERSE-GIAI_DOAN_0_BUOC_6.md` và phần cập nhật tiến độ trong roadmap. | Đã hiệu chỉnh commit và workflow theo dữ liệu GitHub Actions. Đối chiếu lại SHA và kết luận của hai workflow trước khi đóng hồ sơ. |
| S7-08 | P3 | Không tìm thấy báo cáo độc lập cho Bước 1–3 trong thư mục `docs/audits` hiện hành. | Một số kết quả giai đoạn đầu chỉ có thể được kế thừa từ tiến độ và hồ sơ tổng hợp trước đó, không có báo cáo bước riêng để kiểm tra lại tại repository. | Hồ sơ Giai đoạn 0. | Ghi rõ giới hạn hồ sơ trong báo cáo tổng kết Bước 8. Nếu cần truy xuất chi tiết, bổ sung báo cáo riêng từ bằng chứng gốc; không tự dựng lại dữ liệu đã mất. |

## 4. Lỗi nghiêm trọng

Trong phạm vi bằng chứng được rà soát, **không phát hiện lỗi P0 hoặc P1 đã được xác nhận**.

Kết luận này không đồng nghĩa toàn hệ thống không còn lỗi. Các hạng mục P2 chưa được kiểm tra trên môi trường thực tế vẫn phải giữ trạng thái chưa xác nhận cho đến khi có kết quả kiểm thử.

## 5. Những việc không thay đổi trong Bước 7

- Không sửa thuật toán hoặc nội dung khoa học của mô hình.
- Không thay đổi trạng thái khoa học trong Registry.
- Không chuyển hai pilot sang `verified-in-build`.
- Không thay 19 bản ghi `not-migrated` bằng đường dẫn giả.
- Không thay đổi giao diện hoặc chức năng sản phẩm.
- Chỉ hiệu chỉnh thông tin truy vết trong hồ sơ Bước 6 để khớp với workflow cuối cùng.

## 6. Thứ tự xử lý đề xuất

1. Kiểm thử hai pilot và Android vật lý.
2. Kiểm tra nguồn USGS trực tiếp cùng cơ chế dự phòng.
3. Kiểm tra ảnh ngoài và phương án dự phòng.
4. Rà soát liên kết nguồn khoa học.
5. Quyết định phạm vi chuyển đổi 19 bản ghi chưa triển khai.

Thứ tự trên là đề xuất cho giai đoạn tiếp theo, không phải các thay đổi đã được thực hiện.

## 7. Kết luận Bước 7

**Bước 7 hoàn thành.** Các giới hạn đã biết được phân loại, tách biệt giữa lỗi đã xác nhận và khoảng trống kiểm chứng, có khu vực liên quan và tiêu chí hoàn thành. Không có thay đổi mã nguồn mô phỏng hoặc trạng thái nghiệm thu khoa học.

## 8. Cập nhật xử lý sau Bước 7 — 30/11/2026

### Hạng mục đã xử lý

1. Bổ sung kiểm tra cấu trúc Registry: trường bắt buộc, trạng thái khoa học, trạng thái triển khai, loại triển khai, tính nhất quán giữa `implementationPath` và trạng thái, định dạng ngày trong `acceptanceRecord`.
2. Bổ sung browser smoke cho pilot tọa độ địa lí: khởi tạo WebGL, nhập tọa độ, xử lý hai cực và đặt lại điểm.
3. Bổ sung browser smoke cho pilot cấu tạo bên trong Trái Đất: chọn lớp, kiểm tra trạng thái vật chất và chuyển đổi giải thích sóng P/S.
4. Sau khi các kiểm tra đạt, chuyển riêng `cau-tao-ben-trong-trai-dat` sang `verified-in-build`. Không thay đổi `scientificStatus`.
5. Sai lệch truy vết workflow của Bước 6 đã được hiệu chỉnh trong báo cáo Bước 6 trước đó.

### Kết quả kiểm thử

- `npm test`: 7/7 đạt.
- Browser smoke: 25 trang mô hình tại 4 kích thước; kiểm tra nội dung nâng cao, bàn phím, reduced motion; các tương tác mô hình hiện có và hai pilot mới; kiểm tra 6 trang chức năng tại 4 kích thước.
- Workflow validation: [46296256398](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46296256398), thành công.
- GitHub Pages: [46296255635](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46296255635), thành công.

### Các giới hạn còn mở

- Pilot tọa độ địa lí vẫn cần xác nhận landmark để kiểm tra hướng texture và thao tác cảm ứng trên điện thoại Android thật.
- USGS ComCat đã có kiểm thử lỗi và fixture phục hồi trong browser smoke. Tài liệu API chính thức truy cập được; kết quả feed xem qua công cụ web có mã 200 nhưng là bản dữ liệu lưu đệm, không thay thế truy vấn trực tiếp từ trình duyệt triển khai.
- Nguồn NASA Blue Marble và trang tệp Wikimedia Commons được xác minh ở cấp trang nguồn. Chưa có bằng chứng runtime đầy đủ cho mọi ảnh ngoài trên website; một URL ảnh NASA ở trang chủ trả về cache miss khi kiểm tra, chưa đủ căn cứ kết luận URL hỏng.
- Đã rà soát một phần nguồn của hai pilot, chưa hoàn tất kiểm tra tất cả liên kết khoa học của 25 mô hình.
- 19 bản ghi `not-migrated` không phải lỗi đường dẫn. Chúng chưa có phạm vi triển khai được phê duyệt; không tự tạo mô hình hoặc đường dẫn thay thế.
- Báo cáo độc lập Bước 1–3 không có trong repository hiện tại. Không thể phục hồi nội dung lịch sử nếu không có bản gốc hoặc bằng chứng bổ sung.

Sau cập nhật, Registry có 44 bản ghi: 24 `verified-in-build`, 1 `sciaverse-pilot-in-progress`, 19 `not-migrated`. Trạng thái khoa học vẫn là 12 `validated`, 13 `in-review`, 19 `not-reviewed`.

Các mục còn mở được giữ lại thay vì đánh dấu hoàn thành khi chưa có bằng chứng.
