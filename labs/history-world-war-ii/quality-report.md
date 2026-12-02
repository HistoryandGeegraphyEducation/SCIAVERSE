# Báo cáo kiểm tra

## Kiểm tra hình học (tự động, trên polygon SVG rasterize ×4)
- Số quốc gia/vùng: 30, mỗi nước một nhóm `<g>` riêng. Số cặp biên giới: 47 (50 đoạn).
- Diện tích chồng lấn giữa các polygon: 632 px² trên tổng 253543 px² đất (0.25%). Chồng lấn nằm dọc các biên giới, rộng khoảng 0,2–0,3 đơn vị, nằm dưới nét biên giới dày 0,9 nên không nhìn thấy. **Chưa bằng 0.**
- Khe hở (đất không thuộc polygon nào): 25 px² (0.010%), chủ yếu ở điểm giao ba nước.

## Kiểm tra theo khu vực (đối chiếu ảnh gốc cạnh bản dựng)
| Khu vực | Kết quả |
|---|---|
| 1. Bờ biển Bắc Âu | Đã soi. Hình thể đúng, nhưng fjord Na Uy và đảo nhỏ bị đơn giản hóa mạnh; dải Na Uy phía bắc (rộng ~5 px ảnh gốc) dựng từ đa giác tay. |
| 2. Na Uy–Thụy Điển–Phần Lan | Đã soi. Ba biên giới có đủ; Na Uy–Thụy Điển theo nét đứt đọc từ ảnh; Na Uy cam, Thụy Điển xanh lá, Phần Lan xám. Điểm giao ba nước có sai số ~2 px. |
| 3. Đan Mạch và đảo | **Chưa đạt.** Jutland nhỏ hơn ảnh, các đảo Đan Mạch gần như mất do chữ "ĐAN MẠCH" đè lên vùng cam. |
| 4. Đức–Séc–Áo | Đã soi. Séc và Áo là đa giác vẽ tay theo nét đứt; ranh Áo–Ý trong dãy Alps chỉ ước lượng. |
| 5. Đức–Ba Lan | Màu khác nhau nên ranh rõ; phần Đông Phổ (xám) tách khỏi Ba Lan đúng theo ảnh. |
| 6. Đức–Thụy Sĩ | Theo ranh màu; đúng. |
| 7. Áo–Ý | Ước lượng (xem mục 4). |
| 8. Ý–Thụy Sĩ | Theo ranh màu; đúng. |
| 9. Balkan | Đã soi. Hung-ga-ri/Nam Tư/Ru-ma-ni/Bun-ga-ri/Hy Lạp/An-ba-ni tách được; **một số đoạn biên giới là đường thẳng do thuật toán** vì nét đứt bị mất (Hung-ga-ri–Nam Tư, Bun-ga-ri–Hy Lạp, Ru-ma-ni–Bun-ga-ri). Quần đảo Aegean và Crete mất. |
| 10. Bờ biển Địa Trung Hải | Chưa soi từng đoạn ở độ phóng đại lớn; Sicilia và Sardegna có, Corsica thiếu, đảo nhỏ mất. |

## Phần chưa xác định hoặc có sai số
- Phần phía bắc Hung-ga-ri có nét đứt tách một vùng không nhãn (Slovakia) nhưng **chưa tách**.
- Latvia, Lithuania không có nhãn trong ảnh; tên gán theo vị trí (`label_in_source: false`). Nhãn không được vẽ lên bản đồ.
- Biên giới Bỉ–Hà Lan và Hà Lan–Đức dựa trên watershed, vùng này nhỏ và bị chữ/mũi tên che.
- Biên giới trong ảnh là nét đứt, bản dựng dùng nét liền theo yêu cầu.
- Vùng bị mũi tên che (Pháp, Đức, Ba Lan) được điền theo màu lân cận; ranh bên dưới mũi tên có thể lệch vài px.
- Nhãn chữ đặt thủ công theo vị trí ảnh gốc, phông DejaVu Serif thay phông gốc; một số nhãn nhỏ (An-ba-ni, Thổ Nhĩ Kỳ) đè lên biên giới.

## Kết luận
Bản dựng đạt phần lớn tiêu chí (vector thật, từng nước một đối tượng, màu đúng yêu cầu, biên giới rõ). **Chưa đạt trọn vẹn**: Đan Mạch, các đảo nhỏ, chồng lấn sub-pixel và vài biên giới Balkan.
