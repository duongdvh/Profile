<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Profile · HACKATO

Portfolio cá nhân AI × Web, dự án, kỹ năng và liên hệ.


## Demo

<p align="center"><img src="images/picture.jpg" width="880" alt="Profile · HACKATO"></p>

Ảnh chân dung có sẵn, không phải ảnh chụp UI.

[Mở demo / xem bản phát hành](https://duongdvh.github.io/Profile/)

## Mục lục

- [Giới thiệu](#giới-thiệu)
- [Tính năng chính](#tính-năng-chính)
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống và cài đặt](#yêu-cầu-hệ-thống-và-cài-đặt)
- [Cách dùng](#cách-dùng)
- [Cấu hình và biến môi trường](#cấu-hình-và-biến-môi-trường)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Kiểm thử](#kiểm-thử)
- [Lộ trình](#lộ-trình)
- [Đóng góp](#đóng-góp)
- [Câu hỏi thường gặp](#câu-hỏi-thường-gặp)
- [Giấy phép và liên hệ](#giấy-phép-và-liên-hệ)

## Giới thiệu

Website giới thiệu Hải Dương/HACKATO, dành cho người xem dự án, đối tác và người muốn liên hệ.

## Tính năng chính

- Thông tin, dự án hiện tại, ý tưởng, kỹ năng & liên hệ.
- Slideshow chân dung, câu trích dẫn luân phiên, responsive và giảm chuyển động.
- Biểu mẫu liên hệ tùy chọn với Google Apps Script/Sheets.

## Công nghệ sử dụng

HTML, CSS, vanilla JavaScript, Google Apps Script (optional).

## Yêu cầu hệ thống và cài đặt

Cần trình duyệt hiện đại. Không cần npm hoặc build. Để thử qua HTTP cục bộ, cài Git và Python 3 rồi chạy:

```bash
git clone https://github.com/duongdvh/Profile.git
cd Profile
python -m http.server 8080
```

Mở http://localhost:8080/. Windows có thể dùng `py -m http.server 8080`.

## Cách dùng

Duyệt mục dự án và liên hệ; tùy chỉnh bản của bạn trong `app.js`, ảnh `images/`, giao diện `style.css`. GitHub Pages: nguồn `main` và `/(root)`.

## Cấu hình và biến môi trường

`PROFILE_DATA` là dữ liệu chính; `PROFILE_API_URL` tùy chọn nghĩa là endpoint JSON công khai chỉ đọc, dữ liệu cục bộ dự phòng. Ảnh `picture.jpg`, `picture1.jpg`... theo quy tắc tự dò. Để nối Google Sheets, tạo bảng riêng của bạn, sao chép `apps-script/Code.gs` và `ContactForm.html` vào Apps Script, thay `SPREADSHEET_ID` bằng ID bảng của bạn (không dùng bảng của chủ repo), triển khai Web app và cấu hình URL trong website. Không công khai dữ liệu người gửi hoặc khóa bí mật.

## Cấu trúc thư mục

- `app.js`
- `index.html`
- `style.css`
- `images/`
- `apps-script/`

## Kiểm thử

Mở giao diện trên desktop và điện thoại, thực hiện luồng chính, kiểm tra console và đường dẫn tệp.

## Lộ trình

[CẦN BỔ SUNG] — lộ trình chính thức chưa xác nhận.

## Đóng góp

Hướng dẫn `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Mở issue hoặc PR, giữ phạm vi nhỏ, kiểm tra thay đổi, không commit token hoặc dữ liệu riêng tư.

## Câu hỏi thường gặp

**Có cần backend?** Không với portfolio tĩnh; biểu mẫu Google Sheets cần triển khai Apps Script riêng. Ảnh và nội dung public không phải dữ liệu riêng tư.

## Giấy phép và liên hệ

Xem điều khoản và phạm vi trong [LICENSE hiện có](LICENSE). Tài liệu này không thay đổi giấy phép hoặc quyền đối với tài nguyên.

Chủ repo / liên hệ: [@duongdvh](https://github.com/duongdvh). Báo lỗi tại [Issues](https://github.com/duongdvh/Profile/issues).

**Tài liệu chi tiết trước lần chuẩn hóa:** [README.md](https://github.com/duongdvh/Profile/blob/22ac7546d7e692d23f722f98a2b26371e9197fc3/README.md). Giữ liên kết để tra cứu hướng dẫn nâng cao và quy tắc cũ; kiểm tra lại nếu mã nguồn thay đổi.
