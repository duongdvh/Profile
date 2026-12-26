# Profile Website Guide / Hướng dẫn website Profile

Tài liệu tham khảo cho website của **Đào Văn Hải Dương · HACKATO**. Chọn phần ngôn ngữ muốn xem:

<details>
<summary><strong>🇻🇳 VN · Hướng dẫn tiếng Việt</strong></summary>

## Website và công nghệ

Website tĩnh giới thiệu Hải Dương (HACKATO), sinh viên IT tại UTH, hướng ứng dụng AI, phát triển web và hợp tác. **HAI DUONG** và **HACKATO** luân phiên ở đầu trang; biệt danh là **@hackato**. Telegram liên hệ: **@hackatoo**.

- **HTML5:** cấu trúc semantic, điều hướng theo section, metadata, alt text và thuộc tính ARIA.
- **CSS:** custom properties/design tokens, Grid, Flexbox, responsive, gradient, transitions, hover/focus, skill cards, partner cards, contact highlight và keyframe animation.
- **JavaScript thuần:** slideshow tự dò tệp bằng HEAD request, chỉ tải ảnh đang hiển thị, nút trước/sau/tạm dừng, 8 câu về cách làm việc cùng AI luân phiên mỗi 5 giây, xoay tên, menu mobile, thanh tiến độ và IntersectionObserver.
- **Accessibility:** liên kết bỏ qua điều hướng, focus bàn phím rõ ràng và prefers-reduced-motion. Slideshow tự dừng khi người xem bật chế độ giảm chuyển động.
- **GitHub Pages:** host website tĩnh từ nhánh main, không cần framework, backend hay bước build.

## Cấu trúc

| Tệp | Vai trò |
|---|---|
| <code>index.html</code> | Nội dung, section, metadata và liên kết |
| <code>style.css</code> | Giao diện, responsive và animation |
| <code>script.js</code> | Slideshow tự dò ảnh, menu, hiệu ứng cuộn và tên luân phiên |
| <code>images/picture.jpg</code>, <code>images/picture1.jpg</code>, <code>images/picture3.jpg</code> (có thể thêm picture2, picture4...) | Ảnh chân dung |
| <code>.nojekyll</code> | Phục vụ website tĩnh trên GitHub Pages |

## Tùy chỉnh và sử dụng

1. Sửa nội dung, liên kết và thông tin trong <code>index.html</code>. Biệt danh @hackato khác Telegram @hackatoo.
2. Đổi tên trong mảng <code>identityWords</code> của <code>script.js</code>; giữ thuộc tính <code>data-identity-rotation</code> đồng bộ ở logo và banner.
3. Tải ảnh JPG vào thư mục <code>images/</code> với tên <code>picture.jpg</code>, <code>picture1.jpg</code>, <code>picture2.jpg</code>... Slideshow tự dò tới số 50 theo từng nhóm 6 ảnh, bỏ qua số thiếu và dừng sau 6 số trống liên tiếp để tránh gọi quá nhiều tệp không tồn tại. Hãy tiếp tục đánh số từ ảnh cuối hiện có để ảnh mới được phát hiện tự động; không cần sửa JavaScript.
4. Đổi màu tại đầu <code>style.css</code>. Thời gian slideshow đặt bằng 5200 mili giây; breakpoint điện thoại là 800px.
5. Mở <code>index.html</code> hoặc dùng VS Code Live Server. Để xuất bản bản sao, fork/clone repo, thay nội dung và ảnh, rồi vào **Settings → Pages → Deploy from a branch**, chọn **main** và **/(root)**.

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- Mã nguồn: [github.com/duongdvh/Profile](https://github.com/duongdvh/Profile)

</details>

<details>
<summary><strong>🇬🇧 EN · English guide</strong></summary>

## Website and technologies

A static profile website for Hải Dương (HACKATO), an IT student at UTH, covering applied AI, web development, and collaboration. **HAI DUONG** and **HACKATO** rotate in the opening area. His nickname is **@hackato**; Telegram contact is **@hackatoo**.

- **HTML5:** semantic structure, section navigation, metadata, image alt text, and ARIA attributes.
- **CSS:** custom properties/design tokens, Grid, Flexbox, responsive layouts, gradients, transitions, hover/focus states, skill and partner cards, contact highlight, and keyframe animations.
- **Vanilla JavaScript:** slideshow auto-discovery with lightweight HEAD checks, load-on-display images, previous/next/pause controls, eight AI-work quotes rotating every five seconds, rotating identity, mobile menu, reading progress, back-to-top, and IntersectionObserver.
- **Accessibility:** named controls, a skip-navigation link, visible keyboard focus, and prefers-reduced-motion. The slideshow pauses when reduced motion is enabled.
- **GitHub Pages:** static hosting from the main branch with no framework, backend, or build step.

## Project files

| File | Purpose |
|---|---|
| <code>index.html</code> | Content, sections, metadata, and links |
| <code>style.css</code> | Visual design, responsive rules, and animations |
| <code>script.js</code> | Auto-discovered slideshow, menu, scroll effects, and rotating identity |
| <code>images/picture.jpg</code>, <code>images/picture1.jpg</code>, <code>images/picture3.jpg</code> (add picture2, picture4...) | Portrait photos |
| <code>.nojekyll</code> | Serves the static site through GitHub Pages |

## Customize and publish

1. Edit profile copy, links, and details in <code>index.html</code>. The nickname @hackato is separate from Telegram @hackatoo.
2. Change <code>identityWords</code> in <code>script.js</code>; keep both <code>data-identity-rotation</code> attributes in sync.
3. Add JPG files to <code>images/</code> as <code>picture.jpg</code>, <code>picture1.jpg</code>, <code>picture2.jpg</code>, and so on. The slideshow scans through number 50 in batches of six, skips missing numbers, and stops after six consecutive missing files to avoid excessive 404 requests. Continue numbering from the last existing photo so new files are discovered automatically; no JavaScript list edit is needed.
4. Edit colors at the top of <code>style.css</code>. The slideshow delay is 5200 milliseconds and the mobile breakpoint is 800px.
5. Preview <code>index.html</code> directly or with VS Code Live Server. To publish a copy, fork/clone the repository, replace its content and photos, then open **Settings → Pages → Deploy from a branch**, select **main** and **/(root)**.

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- Source: [github.com/duongdvh/Profile](https://github.com/duongdvh/Profile)

</details>