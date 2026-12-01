# Hệ thống múi giờ thế giới — Phiếu đặc tả và kiểm tra

Trạng thái khoa học: `not-reviewed`  
Trạng thái kỹ thuật: `verified-in-build`  
Lĩnh vực chính: Trái Đất và môi trường

## Cơ sở khoa học

Trái Đất quay 360° trong khoảng một ngày Mặt Trời trung bình; chênh lệch 15° kinh độ tương ứng khoảng một giờ và 1° tương ứng khoảng 4 phút giờ Mặt Trời trung bình. Mô hình chia kinh độ thành 24 múi lí thuyết rộng 15°; độ lệch UTC lí thuyết được làm tròn từ kinh độ/15.

Giờ dân sự không chỉ là phép chia kinh độ. Biên giới quốc gia, vùng hành chính và quy định giờ mùa hè có thể làm ranh giới thực tế lệch khỏi các múi lí thuyết. Mô hình dùng IANA Time Zone Database thông qua API `Intl.DateTimeFormat` của trình duyệt để đối chiếu giờ dân sự cho một số thành phố.

## Công thức và biến

- Giờ Mặt Trời trung bình: `t_mean = UTC + 4 × longitude_minutes`, với kinh độ dương về phía đông.
- Múi giờ lí thuyết: `offset = round(longitude / 15°)`.
- Giờ lí thuyết: `t_zone = UTC + offset_hours`.

Đây là mô hình thời gian lí thuyết, không tính phương trình thời gian và không thay thế dữ liệu giờ dân sự chính thức.

## Giới hạn

- Mô hình 24 múi 15° là phép lí tưởng hóa, không phải bản đồ biên giới múi giờ thật.
- Không tính giờ mùa hè bằng công thức kinh độ; phần giờ dân sự dùng IANA qua trình duyệt.
- Chỉ có một số thành phố mẫu để đối chiếu.
- Mốc UTC là dữ liệu do người dùng nhập, không phải đồng hồ chuẩn thời gian thực.

## Nguồn

1. NIST. *Time Zone*. https://www.nist.gov/pml/time-and-frequency-division/popular-links/time-frequency-z/time-and-frequency-z-ti
2. IANA. *Time Zone Database*. https://www.iana.org/time-zones

## Kiểm thử

Kiểm tra kinh độ 0° cho UTC+0; kinh độ 106° Đông cho UTC+7; thay đổi ngày/giờ UTC cập nhật ba cách biểu diễn; giờ IANA phản ánh quy tắc của vùng đã chọn. Kiểm tra responsive 320–430 CSS px và keyboard focus.


## Kết quả xác minh kỹ thuật — 01/12/2026

Tọa độ 106° Đông cho UTC+7; giờ dân sự IANA của Thành phố Hồ Chí Minh được kiểm tra trong browser smoke. Trang thuộc bộ 43 mô hình đã qua browser smoke ở bốn kích thước và 43 nhóm tương tác trên commit `48b177658a72108864b1dd5f7360c22e24e5564b`. Validation [46565801530](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565801530) và GitHub Pages [46565800165](https://github.com/HistoryandGeegraphyEducation/SCIAVERSE/actions/runs/46565800165) đều thành công. Không thực hiện kiểm chứng Android vật lý theo phạm vi đã thống nhất. Trạng thái khoa học không thay đổi.
