# Profile Website Guide / Hướng dẫn website Profile

Tài liệu này giới thiệu cấu trúc, công nghệ và cách tùy chỉnh website Profile của **Đào Văn Hải Dương · HACKATO**. Chọn ngôn ngữ muốn xem:

<details open>
<summary><strong>🇻🇳 VN · Hướng dẫn tiếng Việt</strong></summary>

## Website làm gì?

Website profile một trang, giới thiệu định hướng freelancer của Hải Dương: dùng AI đồng hành để biến ý tưởng thành video, nội dung số, website và giải pháp hữu ích. Trang tách rõ **dự án đã và đang phát triển** (sản phẩm có mã nguồn hoặc đã có bản dùng) với **kế hoạch mở đang tìm người đồng hành**. Nhờ vậy ý tưởng mới không bị hiểu nhầm là sản phẩm đã phát hành.

## Công nghệ và tính năng

- **HTML5:** cấu trúc semantic, điều hướng theo mục, metadata chia sẻ, alt ảnh và thuộc tính ARIA.
- **CSS:** design tokens, Grid, Flexbox, layout responsive, gradient, chuyển cảnh, trạng thái hover/focus và animation; bảng dự án chuyển thành thẻ dễ đọc trên màn hình nhỏ.
- **JavaScript thuần:** dữ liệu trang tập trung trong cấu hình, slideshow tự dò ảnh, nút trước/sau/tạm dừng, 8 câu về cách làm việc cùng AI đổi mỗi 5 giây, HAI DUONG/HACKATO và FREELANCER/ALL THINGS IT & AI luân phiên, menu điện thoại, tiến độ cuộn, nút lên đầu trang và hiệu ứng xuất hiện khi cuộn.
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

6. Cập nhật công cụ hợp tác trong `collaboration`, và các kênh trong `contacts`.
7. Đổi màu ở đầu `style.css`. Thời gian tự chuyển ảnh nằm ở `PROFILE_DATA.photos.intervalMs` (mặc định 5200 ms).

## Ảnh tự dò

Đặt ảnh JPG vào `images/` theo quy tắc `picture.jpg`, `picture1.jpg`, `picture2.jpg`... Slideshow kiểm tra lần lượt đến số 50 theo từng nhóm, bỏ qua số bị thiếu và dừng sau một chuỗi số trống. Hãy nối tiếp số ảnh cuối hiện có; không cần thêm danh sách ảnh thủ công trong JavaScript.

## Chạy thử và xuất bản

- Mở `index.html` hoặc dùng **VS Code Live Server** để xem trên máy.
- Để xuất bản bản sao, fork/clone repository, chỉnh `app.js` và ảnh, rồi mở **Settings → Pages → Deploy from a branch**, chọn nhánh `main` và thư mục `/(root)`.
- GitHub Pages chỉ phục vụ nội dung tĩnh. Khi cần dữ liệu backend, có thể đặt URL JSON công khai, chỉ đọc vào hằng `PROFILE_API_URL` trong `app.js`. Endpoint nên trả về các trường cùng cấu trúc với `PROFILE_DATA`; dữ liệu mặc định trong file vẫn là phương án dự phòng nếu API lỗi. Không đặt API key hoặc bí mật trong website công khai.

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- Mã nguồn: [github.com/duongdvh/Profile](https://github.com/duongdvh/Profile)


## Quy tắc đặt tên và commit

Những điểm bên dưới ghi nhận cấu trúc hiện có và đề xuất cách thống nhất cho thay đổi mới; không yêu cầu đổi tên tệp hoặc sửa commit cũ.

### Đặt tên

- Giữ các điểm vào `index.html`, `app.js`, `style.css` và đường dẫn `images/`. Ảnh slideshow đang dùng `picture.jpg`, `picture1.jpg`, `picture2.jpg`…; tiếp tục theo quy tắc ở mục Ảnh tự dò, không đổi tên ảnh đang dùng.
- Với tệp/thư mục mới, ưu tiên tên mô tả rõ, chữ thường và gạch ngang khi phù hợp với loại dự án; không áp dụng máy móc cho tên framework, file Python hoặc những tên đã có. Đường dẫn phân biệt chữ hoa/thường; khi đổi tên cần sửa mọi tham chiếu.
- Nhánh mới có thể đặt theo mục đích như `feat/mo-ta-ngan` hoặc `fix/mo-ta-ngan`; giữ nguyên nhánh mặc định hiện tại.

### Commit

Lịch sử gần đây chủ yếu dùng thông điệp mô tả trực tiếp bằng tiếng Anh. Với commit mới, dùng câu ngắn bắt đầu bằng động từ, ví dụ `Add image preview`, `Fix mobile layout`, `Update setup guide`. Một số commit cũ có thể khác; không viết lại lịch sử.

- Chỉ đưa một nhóm thay đổi liên quan vào mỗi commit; kiểm tra `git status`, `git diff`, phần đã chọn bằng `git diff --cached` và chạy kiểm tra phù hợp trước khi commit.
- Không commit mật khẩu, token, `.env` thật, dữ liệu riêng tư hoặc file sinh không cần thiết. Khi dùng mã/tài nguyên bên ngoài, kiểm tra giấy phép, giữ thông báo bản quyền và ghi nguồn theo yêu cầu.
- Nếu có đồng tác giả thật sự, chỉ thêm `Co-authored-by: Tên <email>` khi thông tin chính xác và được đồng ý; không sửa tác giả hay viết lại lịch sử đã chia sẻ.
- Trên GitHub dùng **Commit changes…**; trên máy có thể chọn tệp bằng `git add <đường-dẫn>`, xem `git diff --cached`, rồi dùng `git commit -m "Mô tả thay đổi"`. Đẩy lên nhánh đã chọn và tạo pull request khi cần xem lại.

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

1. Edit name, aliases, tagline and its rotating labels, introduction, hero copy, and chips in `PROFILE_DATA.person`.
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

6. Edit collaboration details in `collaboration` and contact channels in `contacts`.
7. Edit colors at the top of `style.css`. Automatic photo changes are configured by `PROFILE_DATA.photos.intervalMs` (5200 ms by default).

## Automatic photo discovery

Add JPG images under `images/` using `picture.jpg`, `picture1.jpg`, `picture2.jpg`, and so on. The slideshow checks up to number 50 in batches, skips missing numbers, and stops after a run of missing files. Continue from the last existing number; no hand-maintained JavaScript image list is needed.

## Preview and publish

- Open `index.html` or use **VS Code Live Server** for a local preview.
- To publish a copy, fork/clone the repository, update `app.js` and the photos, then open **Settings → Pages → Deploy from a branch**, select `main` and `/(root)`.
- GitHub Pages serves static files only. For a future backend, set the public, read-only JSON endpoint in `PROFILE_API_URL` in `app.js`. The endpoint should return fields matching the `PROFILE_DATA` shape; local data remains the fallback if the API is unavailable. Do not put API keys or secrets in a public website.

- Website: [duongdvh.github.io/Profile](https://duongdvh.github.io/Profile/)
- Source: [github.com/duongdvh/Profile](https://github.com/duongdvh/Profile)


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Keep existing `index.html`, `app.js`, `style.css`, and `images/` paths. Slideshow photos follow `picture.jpg`, `picture1.jpg`, `picture2.jpg`, etc.; follow the photo-discovery guide above.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Recent history mainly uses direct English descriptions. Use a concise imperative subject for new commits, e.g. `Add image preview`, `Fix mobile layout`, `Update setup guide`; do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.



## Biểu mẫu liên hệ ẩn danh bằng Google Sheets

Biểu mẫu nằm trong `apps-script/` và được nhúng vào trang tĩnh. Google Apps Script nhận dữ liệu rồi ghi vào một tab riêng trong Google Sheets. Tên và thông tin liên hệ là tùy chọn; lời nhắn bắt buộc và bị kiểm tra ở cả trình duyệt lẫn máy chủ. Không đặt mật khẩu, token hay dữ liệu nhạy cảm trong biểu mẫu.

### Vì sao xuất hiện lỗi “Không thể xác định bảng tính nhận lời nhắn”?

Web app Apps Script không có bảng tính đang mở. Vì vậy `SpreadsheetApp.getActiveSpreadsheet()` có thể trả về `null` khi khách truy cập gửi biểu mẫu. Hãy mở đích theo ID bằng `SpreadsheetApp.openById(SPREADSHEET_ID)`, rồi lấy tab theo tên. Manifest cần scope `https://www.googleapis.com/auth/spreadsheets`; scope `spreadsheets.currentonly` không đủ cho lời gọi này.

### Cài đặt cho website khác

1. Tạo một Google Sheet riêng, giữ quyền chia sẻ ở chế độ riêng tư. Tạo tab, ví dụ `Messages`, với tiêu đề cột: `Thời gian | Tên | Lời nhắn | Liên hệ | Ẩn danh`.
2. Trong sheet, chọn **Extensions → Apps Script** để tạo project gắn với sheet. Thêm `Code.gs` và tệp HTML giao diện của bạn.
3. Thay `SPREADSHEET_ID` bằng ID trong URL sheet và `SHEET_NAME` bằng đúng tên tab. ID không phải mật khẩu, nhưng không cần công khai ID của sheet cá nhân trong repo mẫu; tuyệt đối không công khai quyền truy cập hay thông tin xác thực.
4. Trong `appsscript.json`, khai báo scope Sheets đầy đủ như bên dưới. Khi triển khai, chủ sở hữu sẽ phải duyệt quyền cho Apps Script truy cập các bảng tính Google Sheets của tài khoản. Đây là quyền rộng hơn quyền chỉ đọc/ghi sheet hiện hành; chỉ triển khai mã bạn đã kiểm tra. Mã mẫu chỉ mở ID cấu hình, nhưng scope OAuth cấp khả năng rộng ở cấp tài khoản.

```json
{
  "timeZone": "Asia/Ho_Chi_Minh",
  "dependencies": {},
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8",
  "oauthScopes": [
    "https://www.googleapis.com/auth/spreadsheets"
  ]
}
```

5. Trong Apps Script, chọn **Deploy → New deployment → Web app**. Chọn chạy dưới danh tính chủ sở hữu và quyền truy cập **Anyone** để khách chưa đăng nhập gửi được. Điều này làm endpoint công khai; kiểm tra dữ liệu đầu vào, giới hạn độ dài và cân nhắc chống spam trước khi dùng rộng rãi.
6. Sao chép URL kết thúc bằng `/exec` vào `CONTACT_FORM_URL` hoặc iframe của trang. Không dùng URL thử nghiệm `/dev` làm URL công khai.
7. Sau khi sửa Apps Script, tạo phiên bản mới và cập nhật deployment hiện có. Kiểm tra gửi lời nhắn hợp lệ, thử chặn chuỗi chỉ có khoảng trắng, rồi xác nhận hàng mới xuất hiện trong sheet riêng.
8. Không đưa nội dung sheet, khóa OAuth, token, hoặc dữ liệu người gửi vào repo công khai. Không bật chia sẻ công khai cho sheet để “sửa” lỗi quyền.

Nếu không muốn cấp scope Sheets đầy đủ cho Apps Script, dùng Google Forms liên kết với sheet hoặc một backend riêng có quyền tối thiểu. Đổi sang một phương án khác sẽ thay đổi trải nghiệm giao diện hiện tại.



## Anonymous contact form with Google Sheets

The form lives in `apps-script/` and is embedded in the static site. Google Apps Script receives submissions and writes them to a dedicated Google Sheets tab. Name and contact details are optional; the message is required and validated in both the browser and server. Never collect passwords, tokens, or sensitive data here.

### Why “Cannot identify the spreadsheet” appears

A deployed Apps Script web app has no active spreadsheet context. Therefore `SpreadsheetApp.getActiveSpreadsheet()` can return `null` when a visitor submits the form. Open the target by ID with `SpreadsheetApp.openById(SPREADSHEET_ID)`, then retrieve the named tab. The manifest needs the `https://www.googleapis.com/auth/spreadsheets` scope; `spreadsheets.currentonly` is insufficient for this call.

### Set it up for another website

1. Create a private Google Sheet. Add a tab such as `Messages` with headers: `Timestamp | Name | Message | Contact | Anonymous`.
2. In the sheet, choose **Extensions → Apps Script** to create a bound project. Add `Code.gs` and your form HTML.
3. Replace `SPREADSHEET_ID` with the ID from the sheet URL and `SHEET_NAME` with the exact tab name. The ID is not a password, but avoid publishing a personal sheet ID in a template repository; never expose credentials or grant public access to the sheet.
4. Set the Sheets OAuth scope in `appsscript.json` as shown above. The owner must approve Apps Script access to Google Sheets spreadsheets in their account. This is broader than access to the current spreadsheet; deploy only code you reviewed. The sample opens only the configured ID, but the OAuth scope grants account-level capability.
5. In Apps Script, choose **Deploy → New deployment → Web app**. Run as the owner and set access to **Anyone** so visitors do not need to sign in. This creates a public endpoint; validate input, cap field lengths, and consider spam protection before wider use.
6. Copy the URL ending in `/exec` into `CONTACT_FORM_URL` or the site iframe. Do not publish the test `/dev` URL.
7. After editing Apps Script, create a new version and update the existing deployment. Verify a valid submission, confirm whitespace-only messages are rejected, and check that the row appears in the private sheet.
8. Never commit sheet contents, OAuth keys, tokens, or sender data. Do not make the sheet public to work around access errors.

If you do not want to grant the full Sheets scope to Apps Script, use Google Forms linked to a sheet or a separate backend with a narrower permission model. Either alternative changes the current form experience.

</details>
