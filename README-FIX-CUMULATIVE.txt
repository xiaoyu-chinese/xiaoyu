XIAOYU CHINESE — BẢN SỬA LỖI TỔNG THỂ
Ngày đóng gói: 12/12/2026

1. CÁC SỬA LỖI TRONG BẢN NÀY
- Sửa lỗi phạm vi biến trong tcTests(): danh sách câu hỏi được khai báo ngoài nhánh render để các sự kiện chọn checkbox và thao tác được gắn đúng. Đây là lỗi khiến các nút ở tab Ngân hàng câu hỏi không hoạt động.
- Giữ chọn từng câu/chọn tất cả; trạng thái checkbox và số lượng chọn được đồng bộ. Khi đổi bộ lọc, lựa chọn cũ được xóa để tránh thao tác nhầm trên câu hỏi đang bị ẩn.
- Giữ các thao tác từng dòng và hàng loạt: sửa, phát hành, thu hồi, từ chối, xóa; lỗi quyền Firebase được hiển thị rõ hơn.
- Thêm/duy trì quyền Firestore riêng cho questionBank và practiceSettings: giáo viên lớp/owner được quản lý; học viên chỉ đọc câu đã phát hành và đọc thiết lập của lớp.
- Đồng bộ thiết lập audio/pinyin/hiển thị theo từng dạng; mặc định Gõ chữ Hán ẩn chữ Hán, pinyin và audio trước khi trả lời nhưng hiện nghĩa; sau khi trả lời luôn hiện chữ Hán + pinyin + nghĩa + ví dụ nếu có.
- Ẩn nút nghe lại và không tự phát audio nếu dạng bài đã tắt audio.
- Nhóm câu hỏi đã phát hành ở giao diện học sinh theo dạng bài giáo viên chọn.
- Sau khi hoàn thành các dạng luyện từ vựng, hiển thị khối đáp án từ vựng đầy đủ; câu hỏi ngân hàng có liên kết từ mục tiêu/wordIds cũng hiện khối này.
- Đổi query string app.js để tránh trình duyệt dùng mã cũ.

2. CÁCH CẬP NHẬT WEBSITE
- Giải nén ZIP. Giữ nguyên cấu trúc thư mục xiaoyu-main.
- Thay toàn bộ file dự án đang triển khai bằng các file trong thư mục xiaoyu-main của ZIP này; không chỉ thay app.js vì firestore.rules cũng đã được cập nhật.
- Nếu dùng Firebase Hosting: triển khai lại Hosting sau khi thay file.
- Nếu dùng GitHub Pages/Cloudflare Pages/Netlify: tải/push toàn bộ nội dung thư mục xiaoyu-main lên đúng thư mục publish.
- Sau đó mở website và nhấn Ctrl + Shift + R.

3. TRIỂN KHAI FIRESTORE RULES (BẮT BUỘC)
Rules không tự được cập nhật chỉ bằng cách tải website lên. Cần vào Firebase Console > Firestore Database > Rules, thay nội dung bằng file firestore.rules trong ZIP, rồi bấm Publish.
Quy tắc mới cho phép:
- Giáo viên của lớp hoặc owner: đọc/ghi/xóa ngân hàng câu hỏi và thiết lập luyện tập.
- Học viên đã có hồ sơ trong classes/{code}/students/{uid}: chỉ đọc câu hỏi có status = published; được đọc thiết lập luyện tập.
- Học viên không được sửa ngân hàng câu hỏi hoặc thiết lập.

4. WORKER
Không thay đổi worker.js trong bản này. Không cần deploy Worker lại nếu Worker hiện tại vẫn hoạt động và các endpoint /tts, /evaluate, /transcribe, / vẫn dùng được.

5. KIỂM THỬ ĐÃ THỰC HIỆN
- node --check app.js: đạt.
- node --check worker.js, sbt.js, exercise-bank.js, vocab.js: đạt.
- ZIP integrity test: đạt.
- Đã rà soát tĩnh các đường dẫn Firestore và các hàm thao tác.
- Chưa thể đăng nhập vào Firebase project của bạn hoặc thao tác trên dữ liệu thật trong môi trường đóng gói; vì vậy chưa xác nhận được quyền truy cập trực tiếp trên tài khoản/lớp thực tế. Nếu Firestore Rules chưa được Publish, các thao tác đọc/ghi sẽ vẫn bị từ chối.

LƯU Ý AN TOÀN
File firestore.rules áp dụng theo cấu trúc dữ liệu hiện tại của dự án. Hãy lưu bản Rules cũ trước khi thay thế. Không xóa dữ liệu Firestore để cập nhật phiên bản này.
