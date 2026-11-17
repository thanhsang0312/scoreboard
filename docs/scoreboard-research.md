# Khảo sát scoreboard carom 3 băng

Khảo sát ngày 17/11/2026, áp dụng vào Carom Club.

| Nguồn | Điểm đáng học | Áp dụng |
| --- | --- | --- |
| [3ball Scoreboard](https://3ball.app/scoreboard) | Điểm, lượt cơ, AVG, điểm chạm, hoàn tác; giải thích lượt cơ đều | Tách lượt của từng người, AVG 3 chữ số, lịch sử từng lượt và undo |
| [Dr.Billiard](https://play.google.com/store/apps/details?id=hana.jumsupan) | Đồng hồ chọn 30/40/50/60 giây, thông báo hết giờ | 40/50/60 giây, thanh tiến độ ngang, cảnh báo màu khi còn 10 giây |
| [RANKUE](https://www.rankue.co.kr/about?lang=en) | Nhập điểm trực tiếp, tự tính innings/AVG/high run, undo | Nút điểm lớn, +1/+2/+5, trừ điểm trong series hiện tại, high run |
| [UMB World Championship rules, 15/12/2025](https://www.umb-carom.org/uploads/documents/gpfyn5wm.srw.pdf) | Shot clock 40 giây, cảnh báo khi còn 10 giây | Mặc định 40 giây; 50/60 là tùy chọn cho bàn đấu |

## Quy ước của sản phẩm

- Mỗi điểm là một carom thành công. Reset shot clock sau khi cộng điểm hoặc đổi lượt. Đồng hồ chỉ chạy sau khi người điều khiển bấm Bắt đầu; đổi lượt giữ trạng thái chạy/tạm dừng.
- AVG = tổng điểm / (lượt đã kết thúc + lượt hiện tại nếu đã ghi điểm). Kết thúc lượt không ghi điểm vẫn tăng mẫu số. Giao diện giải thích mẫu số để tránh nhầm AVG của hai người khi đang giữa vòng.
- High run = series dài nhất trong các lượt đã kết thúc và series hiện tại.
- Chuyên nghiệp: 2 người, 2 gia hạn/người, mỗi gia hạn thêm một shot clock. Nếu người khai cuộc chạm điểm trước, người thứ hai có lượt cơ đều. Chốt lượt để xác nhận kết quả; cho phép hòa.
- Tập luyện: 2–4 người, kết thúc khi người chạm điểm xác nhận lượt.
- Hết giờ: dừng ở 0, đổi màu cảnh báo; người điều khiển xác nhận đổi lượt hoặc chạy lại. Không tự phán lỗi.
- Undo khôi phục điểm, lượt, series, gia hạn và kết quả; đồng hồ về thời lượng đã chọn và tạm dừng.
- Chưa có âm thanh, lưu lịch sử qua tải lại trang, đồng bộ nhiều thiết bị hoặc đầy đủ thể thức giải đấu. Đây là bảng điểm có cấu hình thi đấu, không phải chứng nhận tuân thủ mọi điều lệ UMB.

## Kiểm tra

- `npm run lint`
- `npm run build`
- Node 22.18+ / 24: `node --experimental-strip-types --test tests/match.test.mjs`
