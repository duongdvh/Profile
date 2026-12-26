# Profile Website Guide / Hướng dẫn website Profile

> **VI:** Tài liệu song ngữ cho website giới thiệu cá nhân của Đào Văn Hải Dương.  
> **EN:** Bilingual guide to Đào Văn Hải Dương's personal profile website.

## 🇻🇳 Tiếng Việt

### 1. Website này có gì?

Trang profile là một website tĩnh, responsive, dùng để giới thiệu Hải Dương, các mối quan tâm về AI và phát triển web, kế hoạch cập nhật dự án và cách liên hệ/hợp tác.

- Ảnh chân dung chọn ngẫu nhiên khi mở trang và tự đổi khoảng mỗi 5,2 giây.
- Có nút ảnh trước/tiếp theo và nút tạm dừng hoặc tiếp tục slideshow.
- Menu điều hướng phù hợp màn hình điện thoại.
- Thanh tiến độ cuộn trang, mục điều hướng đang xem và nút về đầu trang.
- Hiệu ứng xuất hiện khi cuộn, nền sáng chuyển động, vòng sáng quanh ảnh, chữ chạy và hiệu ứng hover.
- Tôn trọng cài đặt giảm chuyển động của thiết bị: carousel tự dừng và các hiệu ứng được giảm.
- Các mục giới thiệu, mối quan tâm, cách làm, sắp cập nhật, hợp tác và liên hệ.

### 2. Cấu trúc file

| File | Vai trò |
|---|---|
| `index.html` | Nội dung, cấu trúc semantic, điều hướng và các liên kết |
| `style.css` | Màu sắc, bố cục, responsive, hiệu ứng và animation |
| `script.js` | Slideshow, menu điện thoại, hiệu ứng cuộn và trạng thái điều hướng |
| `duong.jpg`, `duong1.jpg`, `duong2.jpg` | Bộ ảnh chân dung dùng trong slideshow |
| `.nojekyll` | Báo cho GitHub Pages phục vụ website tĩnh mà không chạy Jekyll |

Không cần framework, package manager, backend hay bước build.

### 3. Công nghệ và kỹ thuật được dùng

#### HTML

- HTML5 và ngôn ngữ tài liệu tiếng Việt.
- Thẻ semantic như `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`.
- Điều hướng bằng anchor tới từng section.
- Accessibility cơ bản: `aria-label`, `aria-expanded`, `aria-controls`, `aria-pressed`, alt text cho ảnh và nút có tên rõ ràng.
- Meta viewport, mô tả trang và theme color.

#### CSS

- CSS custom properties trong `:root` làm design tokens cho màu, viền, nền và chữ.
- CSS Grid và Flexbox cho hero, card, facts, steps, navigation và contact.
- Responsive breakpoint tại 800px, bao gồm menu điện thoại và bố cục một cột.
- Pseudo-elements và gradient để tạo ánh sáng nền, viền ảnh, ticker và banner.
- Keyframes: `rise`, `orbit`, `card-float`, `tag-float`, `pulse`, `glow-drift`, `marquee`, `shine`.
- Hover/focus transitions, sticky header, backdrop blur, scroll reveal.
- `prefers-reduced-motion` để giảm animation theo cài đặt hệ thống.

#### JavaScript

- Vanilla JavaScript, đóng gói trong IIFE để tránh tạo biến global.
- Chọn ảnh ngẫu nhiên lúc mở trang; tránh chọn lại ảnh gần nhất trong cùng session bằng `sessionStorage`.
- Tải trước ảnh bằng `Image`.
- Slideshow tự chuyển mỗi 5.2 giây, nút lùi/tiến, bấm vào ảnh để chuyển và nút pause/resume.
- Dừng slideshow khi tab bị ẩn; tiếp tục khi người xem quay lại.
- Menu mobile bật/tắt và tự đóng sau khi chọn mục.
- Thanh tiến độ cuộn được cập nhật bằng `requestAnimationFrame`; nút “về đầu trang” hiện sau khi cuộn.
- `IntersectionObserver` cho hiệu ứng reveal và đánh dấu section điều hướng hiện tại.
- `matchMedia` đọc tùy chọn giảm chuyển động. Khi người xem bật tùy chọn này, slideshow tự dừng nhưng vẫn có thể đổi ảnh bằng nút.

### 4. Cách chỉnh sửa

#### Thay ảnh chân dung

1. Thêm ảnh mới vào cùng thư mục với `index.html`.
2. Trong `script.js`, cập nhật danh sách:

```js
const photoPaths = ["./duong.jpg", "./duong1.jpg", "./duong2.jpg"];
```

3. Cập nhật `captions` theo đúng thứ tự ảnh.
4. Đảm bảo ảnh tồn tại, tên file khớp chữ hoa/thường và đường dẫn tương đối chính xác.
5. Ảnh đầu trong `index.html` là ảnh dự phòng trước khi JavaScript chọn ảnh ngẫu nhiên.

#### Đổi màu và hiệu ứng

- Sửa các biến màu trong `:root` ở đầu `style.css`.
- Tốc độ slideshow: sửa giá trị `5200` trong `script.js` (đơn vị mili giây).
- Điểm breakpoint responsive: sửa media query `max-width: 800px`.
- Tốc độ các animation nằm trong các khai báo `animation` và `@keyframes` của `style.css`.

#### Sửa nội dung hoặc thêm section

- Nội dung trang nằm trong `index.html`.
- Khi thêm section mới, đặt một `id` duy nhất và thêm link tương ứng vào `#site-nav`.
- Nếu muốn section xuất hiện khi cuộn, thêm class `reveal`.
- Các mục “dự án sắp tới” nên được thay bằng tên, mô tả và link thật khi dự án đã sẵn sàng.

### 5. Xem website trên máy

Có thể mở `index.html` trực tiếp hoặc chạy bằng một static server. Ví dụ dùng extension **Live Server** trong VS Code: mở thư mục project, chọn `index.html`, rồi chọn **Open with Live Server**. Không cần chạy `npm install`.

### 6. Đưa bản sao lên GitHub Pages

1. Fork hoặc clone repo [duongdvh/Profile](https://github.com/duongdvh/Profile).
2. Giữ `index.html`, `style.css`, `script.js`, `.nojekyll` và các ảnh trong cùng thư mục gốc, hoặc sửa các đường dẫn nếu sắp xếp lại.
3. Thay tên, giới thiệu, email, Telegram, GitHub và ảnh bằng thông tin của bạn.
4. Trong repository, mở **Settings → Pages**.
5. Chọn **Deploy from a branch**, branch `main`, folder `/ (root)`, rồi lưu.
6. Mở URL GitHub Pages được GitHub cung cấp. Sau khi push nội dung mới, GitHub Actions sẽ build và publish lại site.

### 7. Liên kết

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- GitHub: [duongdvh](https://github.com/duongdvh)
- README Overview: [github.com/duongdvh](https://github.com/duongdvh)

---

## 🇬🇧 English

### 1. What this website includes

This is a static, responsive personal profile site introducing Hải Dương, his interests in applied AI and web development, upcoming profile updates, and contact/collaboration options.

- A portrait is selected randomly when the page opens and changes roughly every 5.2 seconds.
- Previous/next controls and a pause/resume slideshow button.
- Responsive navigation for phone screens.
- Reading progress bar, active section indicator, and back-to-top button.
- Scroll reveals, animated background glows, portrait ring, marquee, and hover transitions.
- Respects the device's reduced-motion preference: automatic portrait rotation pauses and motion effects are reduced.
- Sections for introduction, interests, approach, upcoming updates, collaboration, and contact.

### 2. File structure

| File | Purpose |
|---|---|
| `index.html` | Content, semantic structure, navigation, and links |
| `style.css` | Colors, layout, responsive rules, effects, and animations |
| `script.js` | Slideshow, mobile menu, scroll effects, and active navigation |
| `duong.jpg`, `duong1.jpg`, `duong2.jpg` | Portrait images used by the slideshow |
| `.nojekyll` | Tells GitHub Pages to serve the static site without Jekyll |

No framework, package manager, backend, or build step is required.

### 3. Technologies and techniques

#### HTML

- HTML5 with Vietnamese as the document language.
- Semantic elements: `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer`.
- Anchor navigation between page sections.
- Basic accessibility through `aria-label`, `aria-expanded`, `aria-controls`, `aria-pressed`, image alt text, and clearly named buttons.
- Viewport, page description, and theme-color metadata.

#### CSS

- CSS custom properties in `:root` as design tokens for colors, borders, surfaces, and text.
- CSS Grid and Flexbox for the hero, cards, facts, steps, navigation, and contact area.
- An 800px responsive breakpoint with a phone menu and single-column layouts.
- Pseudo-elements and gradients for ambient glows, portrait frame, ticker, and banners.
- Keyframes: `rise`, `orbit`, `card-float`, `tag-float`, `pulse`, `glow-drift`, `marquee`, and `shine`.
- Hover/focus transitions, sticky header, backdrop blur, and scroll reveals.
- `prefers-reduced-motion` support.

#### JavaScript

- Vanilla JavaScript wrapped in an IIFE to avoid global variables.
- Random portrait selection on page load; `sessionStorage` helps avoid repeating the last image in the same session.
- Image preloading through `Image`.
- Automatic rotation every 5.2 seconds, previous/next controls, click-to-advance, and pause/resume.
- Pauses while the tab is hidden and resumes when the viewer returns.
- Mobile menu toggle that closes after a navigation link is chosen.
- Scroll progress updated with `requestAnimationFrame`; the back-to-top button appears after scrolling.
- `IntersectionObserver` for reveal effects and current-section navigation state.
- `matchMedia` checks reduced-motion preference. Automatic image rotation pauses for reduced motion, while manual controls remain available.

### 4. Customization

#### Replace portrait images

1. Add new images beside `index.html`.
2. Update the list in `script.js`:

```js
const photoPaths = ["./duong.jpg", "./duong1.jpg", "./duong2.jpg"];
```

3. Update `captions` in the same order.
4. Make sure filenames, case, and relative paths match.
5. The image in `index.html` is a fallback before JavaScript chooses a random portrait.

#### Change colors and effects

- Edit the color variables at the top of `style.css` under `:root`.
- Slideshow delay: change `5200` in `script.js` (milliseconds).
- Responsive breakpoint: edit the `max-width: 800px` media query.
- Animation timing is controlled by the `animation` declarations and `@keyframes` in `style.css`.

#### Edit content or add a section

- Page content lives in `index.html`.
- For a new section, give it a unique `id` and add a matching link to `#site-nav`.
- Add the `reveal` class if the section should appear as it enters the viewport.
- Replace the upcoming-project placeholders with real project names, descriptions, and links when they are ready.

### 5. Preview locally

Open `index.html` directly or use a static server. For example, with the **Live Server** VS Code extension, open the project folder, select `index.html`, then choose **Open with Live Server**. No `npm install` is needed.

### 6. Publish a copy with GitHub Pages

1. Fork or clone [duongdvh/Profile](https://github.com/duongdvh/Profile).
2. Keep `index.html`, `style.css`, `script.js`, `.nojekyll`, and the portrait images in the repository root, or update the paths if you reorganize them.
3. Replace the name, introduction, email, Telegram, GitHub links, and portraits with your own details.
4. In the repository, open **Settings → Pages**.
5. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
6. Open the GitHub Pages URL shown by GitHub. New pushes trigger a rebuild and republish.

### 7. Links

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- GitHub: [duongdvh](https://github.com/duongdvh)
- GitHub Overview: [github.com/duongdvh](https://github.com/duongdvh)
