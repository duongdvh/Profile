# Profile Website Guide / Hướng dẫn website Profile

Tài liệu này giới thiệu cấu trúc, công nghệ và cách tùy chỉnh website Profile của **Đào Văn Hải Dương · HACKATO**. Chọn ngôn ngữ muốn xem:

<details open>
<summary><strong>🇻🇳 VN · Hướng dẫn tiếng Việt</strong></summary>

## Website làm gì?

Website profile một trang, giới thiệu định hướng freelancer của Hải Dương: dùng AI đồng hành để biến ý tưởng thành video, nội dung số, website và giải pháp hữu ích. Trang tách rõ **dự án đã và đang phát triển** (sản phẩm có mã nguồn hoặc đã có bản dùng) với **kế hoạch mở đang tìm người đồng hành**. Nhờ vậy ý tưởng mới không bị hiểu nhầm là sản phẩm đã phát hành.

## Công nghệ và tính năng

- **HTML5:** cấu trúc semantic, điều hướng theo mục, metadata chia sẻ, alt ảnh và thuộc tính ARIA.
- **CSS:** design tokens, Grid, Flexbox, layout responsive, gradient, chuyển cảnh, trạng thái hover/focus và animation; bảng dự án chuyển thành thẻ dễ đọc trên màn hình nhỏ.
- **JavaScript thuần:** dữ liệu trang tập trung trong cấu hình, slideshow tự dò ảnh, nút trước/sau/tạm dừng, 8 câu về cách làm việc cùng AI đổi mỗi 5 giây, HAI DUONG/HACKATO luân phiên, menu điện thoại, tiến độ cuộn, nút lên đầu trang và hiệu ứng xuất hiện khi cuộn.
- **Accessibility:** liên kết bỏ qua điều hướng, focus bàn phím rõ, nút có tên dễ hiểu và hỗ trợ `prefers-reduced-motion`.
- **GitHub Pages:** chạy website tĩnh từ nhánh `main`, không cần framework hay bước build.

## Cấu trúc file

| Tệp | Vai trò |
|---|---|
| `app.js` | Nguồn dữ liệu chính: thông tin cá nhân, nội dung, kỹ năng, dự án, mục tiêu và liên hệ; đồng thời dựng các mục lặp lại và điều khiển tương tác. |
| `index.html` | Khung trang, metadata, điều hướng và các điểm gắn nội dung. |
| `style.css` | Giao diện, responsive, hiệu ứng và bảng dự án. |
| `images/picture.jpg`, `images/picture1.jpg`, `images/picture3.jpg` | Ảnh chân dung hiện có; tiếp tục đánh số `picture2.jpg`, `picture4.jpg`... khi thêm ảnh. |

## Chỉnh sửa nội dung

Mở `app.js`, tìm đối tượng `PROFILE_DATA` ở đầu file:

1. Sửa tên, biệt danh, giới thiệu, câu mô tả đầu trang và chip tại `PROFILE_DATA.person`.
2. Sửa 8 câu luân phiên và thời gian hiển thị tại `PROFILE_DATA.quotes` (đơn vị mili giây).
3. Sửa mối quan tâm, kỹ năng và các bước làm việc tại `focus`, `skills`, `approach`.
4. Thêm hoặc sửa sản phẩm đã có mã nguồn/đang làm trong mảng `projects`. Mỗi mục dùng cấu trúc:

```js
{
  name: "Tên dự án",
  status: "Đang phát triển",
  goal: "Mục tiêu và giá trị dự án muốn hướng đến.",
  websiteUrl: "https://example.com",
  repoUrl: "https://github.com/owner/repository"
}
```

Chỉ cần `name` và `goal`; `status`, `websiteUrl`, `repoUrl` là tùy chọn. Bảng này dành cho sản phẩm đã có mã nguồn hoặc đang phát triển. Có thể bỏ URL nếu dự án chưa công khai liên kết.

5. Sửa các hướng đang tìm cộng sự trong `upcomingPlans`. Đây là ý tưởng/kế hoạch mở, không phải dự án đã phát hành. Mỗi mục có dạng:

```js
{
  name: "Hướng dự án",
  status: "Ý tưởng mở · tìm cộng sự",
  goal: "Mục tiêu dự kiến và lời mời cùng thử nghiệm."
}
```

6. Cập nhật công cụ hợp tác trong `collaboration`, và các kênh trong `contacts`. Riêng liên kết Zalo có thể để dạng URL; giao diện chỉ hiện lời mời kết nối, không hiện số điện thoại.
7. Đổi màu ở đầu `style.css`. Thời gian tự chuyển ảnh nằm ở `PROFILE_DATA.photos.intervalMs` (mặc định 5200 ms).

## Ảnh tự dò

Đặt ảnh JPG vào `images/` theo quy tắc `picture.jpg`, `picture1.jpg`, `picture2.jpg`... Slideshow kiểm tra lần lượt đến số 50 theo từng nhóm, bỏ qua số bị thiếu và dừng sau một chuỗi số trống. Hãy nối tiếp số ảnh cuối hiện có; không cần thêm danh sách ảnh thủ công trong JavaScript.

## Chạy thử và xuất bản

- Mở `index.html` hoặc dùng **VS Code Live Server** để xem trên máy.
- Để xuất bản bản sao, fork/clone repository, chỉnh `app.js` và ảnh, rồi mở **Settings → Pages → Deploy from a branch**, chọn nhánh `main` và thư mục `/(root)`.
- GitHub Pages chỉ phục vụ nội dung tĩnh. Khi cần dữ liệu backend, có thể đặt URL JSON công khai, chỉ đọc vào hằng `PROFILE_API_URL` trong `app.js`. Endpoint nên trả về các trường cùng cấu trúc với `PROFILE_DATA`; dữ liệu mặc định trong file vẫn là phương án dự phòng nếu API lỗi. Không đặt API key hoặc bí mật trong website công khai.

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- Mã nguồn: [github.com/duongdvh/Profile](https://github.com/duongdvh/Profile)

</details>

<details>
<summary><strong>🇬🇧 EN · English guide</strong></summary>

## What the website does

A one-page profile for Hải Dương’s freelance direction: working with AI to turn ideas into videos, digital content, websites, and useful solutions. The page clearly separates **built and active projects** (with source code or a working version) from **open ideas seeking collaborators**, so a proposal is not mistaken for a released product.

## Technologies and features

- **HTML5:** semantic page structure, section navigation, sharing metadata, image alt text, and ARIA attributes.
- **CSS:** design tokens, Grid, Flexbox, responsive layouts, gradients, transitions, hover/focus states, and animation. The project table adapts into readable cards on small screens.
- **Vanilla JavaScript:** a centralized content configuration, automatic photo discovery, previous/next/pause controls, eight AI-work quotes rotating every five seconds, rotating HAI DUONG/HACKATO identity, mobile navigation, scroll progress, back-to-top, and reveal-on-scroll effects.
- **Accessibility:** skip navigation, visible keyboard focus, named controls, and `prefers-reduced-motion` support.
- **GitHub Pages:** static hosting from `main`, with no framework or build step.

## File structure

| File | Purpose |
|---|---|
| `app.js` | Main content source: profile details, copy, skills, projects, goals, and contact links; it also renders repeated content and handles interactions. |
| `index.html` | Page shell, metadata, navigation, and content mount points. |
| `style.css` | Visual design, responsive rules, effects, and project table. |
| `images/picture.jpg`, `images/picture1.jpg`, `images/picture3.jpg` | Current portrait photos; continue with `picture2.jpg`, `picture4.jpg`, and so on. |

## Editing content

Open `app.js` and find the `PROFILE_DATA` object near the top:

1. Edit name, aliases, introduction, hero copy, and chips in `PROFILE_DATA.person`.
2. Edit the rotating quotes and their interval in `PROFILE_DATA.quotes` (milliseconds).
3. Edit focus areas, skills, and workflow steps in `focus`, `skills`, and `approach`.
4. Add or edit products with source code or active development in the `projects` array. Each item follows this shape:

```js
{
  name: "Project name",
  status: "In progress",
  goal: "The outcome and value this project aims to deliver.",
  websiteUrl: "https://example.com",
  repoUrl: "https://github.com/owner/repository"
}
```

Only `name` and `goal` are required. `status`, `websiteUrl`, and `repoUrl` are optional. Omit a URL when a project does not have a public link yet.

5. Edit open directions seeking collaborators in `upcomingPlans`. These are ideas/plans, not released projects. Each item follows this shape:

```js
{
  name: "Open direction",
  status: "Early idea · seeking collaborators",
  goal: "Expected outcome and invitation to explore it together."
}
```

6. Edit collaboration details in `collaboration` and contact channels in `contacts`. The Zalo link is shown as a connect action; the phone number itself is not displayed.
7. Edit colors at the top of `style.css`. Automatic photo changes are configured by `PROFILE_DATA.photos.intervalMs` (5200 ms by default).

## Automatic photo discovery

Add JPG images under `images/` using `picture.jpg`, `picture1.jpg`, `picture2.jpg`, and so on. The slideshow checks up to number 50 in batches, skips missing numbers, and stops after a run of missing files. Continue from the last existing number; no hand-maintained JavaScript image list is needed.

## Preview and publish

- Open `index.html` or use **VS Code Live Server** for a local preview.
- To publish a copy, fork/clone the repository, update `app.js` and the photos, then open **Settings → Pages → Deploy from a branch**, select `main` and `/(root)`.
- GitHub Pages serves static files only. For a future backend, set the public, read-only JSON endpoint in `PROFILE_API_URL` in `app.js`. The endpoint should return fields matching the `PROFILE_DATA` shape; local data remains the fallback if the API is unavailable. Do not put API keys or secrets in a public website.

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- Source: [github.com/duongdvh/Profile](https://github.com/duongdvh/Profile)

</details>
