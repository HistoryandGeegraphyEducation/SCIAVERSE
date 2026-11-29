# Báo cáo xử lý tồn đọng sau Giai đoạn 0

Ngày cập nhật: 30/11/2026  
Repository: `HistoryandGeegraphyEducation/SCIAVERSE`  
Phạm vi: các tồn đọng được phân loại trong Bước 7 và tổng kết ở Bước 8.

## 1. Thay đổi đã thực hiện

- Bổ sung kiểm tra Registry trong `tests/repository.test.mjs`: trường bắt buộc, các nhóm trạng thái hợp lệ, loại triển khai, quan hệ giữa trạng thái và `implementationPath`, ngày nghiệm thu.
- Bổ sung kiểm thử trình duyệt cho pilot tọa độ địa lí và cấu tạo bên trong Trái Đất trong `scripts/browser-smoke.mjs`.
- Chuyển mô hình cấu tạo bên trong Trái Đất từ `sciaverse-pilot-in-progress` sang `verified-in-build` sau khi kiểm thử tương tác và responsive đạt.
- Giữ mô hình tọa độ địa lí ở trạng thái pilot vì chưa kiểm chứng landmark và cảm ứng trên Android thật.
- Cập nhật hai hồ sơ kiểm toán mô hình, báo cáo Bước 7 và roadmap.

Không thay đổi công thức khoa học, dữ liệu mô phỏng hoặc trạng thái nghiệm thu khoa học.

## 2. Kết quả kiểm thử

| Hạng mục | Kết quả |
|---|---|
| Registry tests | 7/7 đạt |
| Model pages | 25 trang tại 320, 360, 390 và 430 CSS px |
| Kiểm tra nội dung | Đạt |
| Bàn phím và focus | Đạt |
| Reduced motion | Đạt |
| Pilot tọa độ | WebGL, nhập tọa độ, xử lý cực và reset đạt trong Chromium |
| Pilot cấu tạo Trái Đất | Chọn lớp, trạng thái vật chất và giải thích P/S đạt |
| Browser smoke | Thành công |
| GitHub Pages | Build và deploy thành công |

Validation: [workflow 46296256398](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46296256398).  
Pages: [workflow 46296255635](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46296255635).

## 3. Registry sau cập nhật

44 bản ghi:

- 24 `verified-in-build`
- 1 `sciaverse-pilot-in-progress`
- 19 `not-migrated`

Trạng thái khoa học không đổi:

- 12 `validated`
- 13 `in-review`
- 19 `not-reviewed`

## 4. Kiểm tra nguồn ngoài

Đã truy cập và đối chiếu một phần nguồn thuộc hai pilot:

- NOAA: trang giải thích vĩ độ và kinh độ.
- NGA: tài liệu WGS 84.
- NASA SVS: trang Blue Marble và thông tin ghi công.
- USGS: trang minh họa đường truyền sóng P và S.
- Wikimedia Commons: trang ảnh sóng biển, ghi nhận ảnh thuộc phạm vi public domain.

Tài liệu USGS về cấu trúc Trái Đất có phản hồi 403 từ công cụ kiểm tra; điều này không đủ để kết luận máy chủ nguồn trả lỗi cho người dùng. Feed ComCat có phản hồi 200 trong bản dữ liệu lưu đệm của công cụ web; kiểm thử browser hiện tại vẫn dùng fixture để kiểm tra luồng dữ liệu và fallback, chưa phải truy vấn trực tiếp từ website triển khai.

Một URL ảnh NASA cũ tại trang chủ trả về cache miss khi kiểm tra. Chưa có căn cứ để khẳng định ảnh bị xóa hoặc hỏng. Tải ảnh thực tế trên mọi trình duyệt và thiết bị chưa được xác nhận.

## 5. Việc còn tồn tại

1. **Android vật lý:** GitHub Actions chỉ kiểm tra Chromium; chưa thể thay thế kiểm thử WebGL, cảm ứng và hiệu năng trên điện thoại Android thật.
2. **Tọa độ địa lí:** cần kiểm tra landmark để xác nhận hướng texture, sau đó kiểm tra thao tác cảm ứng trên thiết bị thật.
3. **USGS ComCat:** cần kiểm tra truy vấn trực tiếp từ website triển khai và hành vi khi mạng chập chờn.
4. **Ảnh ngoài:** cần kiểm tra tải ảnh trên môi trường triển khai; giữ nguyên fallback SVG hiện có, không xem cache miss là bằng chứng ảnh đã hỏng.
5. **Nguồn khoa học:** đã kiểm tra nguồn của hai pilot; chưa rà soát toàn bộ liên kết của 25 mô hình.
6. **19 bản ghi chưa triển khai:** đây là các bản ghi `not-migrated`, không phải đường dẫn hỏng. Cần xác định chủ đề và thứ tự chuyển đổi trước khi tạo mô hình.
7. **Hồ sơ Bước 1–3:** repository không có báo cáo độc lập; không thể phục dựng chính xác nếu thiếu tài liệu gốc.

## 6. Kết luận

Đã xử lý phần kiểm tra Registry và kiểm thử runtime có thể xác nhận trong CI; một pilot được chuyển sang `verified-in-build`. Pilot tọa độ địa lí và các kiểm tra phụ thuộc môi trường thật vẫn mở. 19 bản ghi chưa triển khai được giữ nguyên trạng thái cho đến khi có quyết định phạm vi.

Không tuyên bố Giai đoạn 0 đã hết mọi tồn đọng. Báo cáo này ghi rõ phần đã xử lý và phần cần bằng chứng hoặc quyết định tiếp theo.
