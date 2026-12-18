<<<<<<< HEAD
# KHTN StudyHub — Trọn bộ Web học tập & Tài liệu KHTN 9

Hệ thống học tập, ôn luyện lý thuyết (Flashcard 3D), thực hành bài tập (Trắc nghiệm, Đúng/Sai, Tự luận), kiểm tra bài cũ và thi thử môn Khoa học Tự nhiên lớp 9 (theo CTGDPT 2018: đkc 25°C, 1 bar → 1 mol khí = 24,79 lít).

## Cách sử dụng sau khi giải nén

### Cách 1: Dùng ngay (không cần cài đặt gì thêm)
Mở trực tiếp file `frontend/index.html` bằng trình duyệt (Chrome, Edge, Firefox, Safari).
* Toàn bộ **3 chủ đề, 5 bài học, 7 đề mẫu, 92 câu trắc nghiệm, 20 nhóm Đúng/Sai, 20 câu tự luận, 41 Flashcard** cùng **19 ảnh trang tài liệu gốc** hoạt động đầy đủ ở chế độ Offline (`seed-data.js` + `localStorage`).
* Tiến độ học, ghi chú và lịch sử thi thử tự động lưu trên trình duyệt và có thể xuất ra file `.json` trong mục **Tiến độ & Ghi chú**.
* Font chữ Inter / JetBrains Mono nạp từ Google Fonts khi có Internet; khi mất mạng vẫn hiển thị tốt bằng font hệ thống.

### Cách 2: Chạy kèm Java Backend (lưu dữ liệu ra file `data/user-state.json`)
Yêu cầu: **JDK 11 trở lên** (không cần Maven hay thư viện ngoài).
* **Windows:** Nhấp đúp `CHAY-SERVER.bat` (hoặc mở Command Prompt / PowerShell tại thư mục gốc và chạy `java backend/simple-server/SimpleJavaServer.java`).
* **macOS / Linux:** Mở Terminal tại thư mục gốc và chạy `./chay-server.sh` (hoặc `java backend/simple-server/SimpleJavaServer.java`).
* Sau đó truy cập: **http://localhost:8080** (có thể đổi cổng bằng tham số, ví dụ `java backend/simple-server/SimpleJavaServer.java 9090` — lưu ý đổi `API_BASE_URL` trong `frontend/js/config.js` nếu dùng cổng khác 8080).

> **Lưu ý:** Trong giao diện hộp thoại API (`app.js`) có nhắc thêm tùy chọn Spring Boot 3 (`mvn spring-boot:run`), tuy nhiên gói nguồn hiện tại chỉ tích hợp sẵn **SimpleJavaServer.java** (JDK thuần, đã kiểm thử thực tế) cùng tệp dữ liệu `backend/src/main/resources/data/khtn-data.json`; chưa bao gồm `pom.xml` hay mã nguồn Spring Boot.

## Cấu trúc thư mục

```text
KHTN-StudyHub/
├── README.md                          # Hướng dẫn sử dụng này
├── CHAY-SERVER.bat                    # Khởi chạy nhanh trên Windows
├── chay-server.sh                     # Khởi chạy nhanh trên macOS/Linux
├── frontend/
│   ├── index.html                     # Giao diện chính
│   ├── css/                           # variables.css, main.css, study.css
│   ├── js/                            # seed-data.js, config.js, utils.js, api.js, state.js, diagrams.js, components.js, app.js
│   └── assets/docs/                   # 19 ảnh trang tài liệu lý thuyết gốc (đã khôi phục đúng thứ tự)
│       ├── bai22-alkane/              # page-1.png .. page-3.png
│       ├── bai23-alkene/              # page-1.png .. page-3.png
│       ├── bai26-acetic-acid/         # page-1.png .. page-5.png
│       ├── bai37-mendel/              # page-1.png .. page-4.png
│       └── bai13-cam-ung-dien-tu/     # page-1.png .. page-4.png
├── backend/
│   ├── simple-server/
│   │   └── SimpleJavaServer.java      # REST API + static server (JDK 11+ thuần)
│   └── src/main/resources/data/
│       └── khtn-data.json             # Bản sao dữ liệu chuẩn
├── data/
│   └── khtn-data.json                 # Dữ liệu ngân hàng bài học & câu hỏi
└── tai-lieu-goc/                      # 10 tệp .docx gốc (5 cặp Lý thuyết & Bài tập)
```

## Nội dung 5 bài học trong gói

| Chủ đề | Bài học | Trắc nghiệm | Đúng/Sai | Tự luận | Flashcard | Trang ảnh gốc |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Hóa học hữu cơ | Bài 22: Hydrocarbon, Alkane | 20 | 4 | 4 | 9 | 3 |
| Hóa học hữu cơ | Bài 23: Alkene (Ethylene) | 18 | 4 | 4 | 8 | 3 |
| Hóa học hữu cơ | Bài 26: Acetic Acid | 20 | 4 | 4 | 8 | 5 |
| Di truyền học | Bài 37: Các quy luật di truyền của Mendel | 19 | 4 | 4 | 8 | 4 |
| Điện từ học | Bài 13: Cảm ứng điện từ | 15 | 4 | 4 | 8 | 4 |
| **Tổng** | **5 bài học** | **92** | **20** | **20** | **41** | **19** |

## Các API được `SimpleJavaServer.java` cung cấp

* `GET /api/health` — Kiểm tra trạng thái server
* `GET /api/meta`, `GET /api/topics`, `GET /api/lessons`, `GET /api/exams/presets` — Tải dữ liệu môn học
* `POST /api/exams/generate` — Sinh đề thi thử theo phạm vi/số câu
* `POST /api/exams/submit` — Chấm điểm theo thang GDPT 2018 và lưu lịch sử
* `GET /api/exams/history` — Lấy lịch sử thi thử (lưu tối đa 40 lượt gần nhất)
* `GET /api/progress`, `POST /api/progress` — Đọc/ghi tiến độ bài học & flashcard
* `GET /api/notes`, `POST /api/notes`, `DELETE /api/notes/{id}` — Quản lý sổ tay ghi chú cá nhân
=======
# web_hoa9
>>>>>>> a15a356d28fe7068ebc8dd2889974f2a22739128
