<p align="right"><a href="./README.md"><img alt="Tiếng Việt" src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge"></a> <a href="./README.en.md"><img alt="English" src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge"></a></p>

# Profile · HACKATO
<p align="center"><strong>Personal AI × Web portfolio with projects, skills and contact options.</strong></p>

<p align="center">[Visit website](https://duongdvh.github.io/Profile/) · [GitHub](https://github.com/duongdvh/Profile)</p>

<p align="center"><img src="images/picture.jpg" width="880" alt="Profile · HACKATO"></p>

<p align="center"><sub>Public portrait asset, not a full website screenshot.</sub></p>

| Highlight | Details |
|---|---|
| 01 | Featured projects |
| 02 | About and skills |
| 03 | Portraits and contact |

---


Personal AI × Web portfolio with projects, skills and contact options.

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

Biểu mẫu trong `apps-script/` được nhúng vào website tĩnh. Apps Script nhận lời nhắn rồi ghi vào Google Sheets riêng tư. Tên và liên hệ tùy chọn; lời nhắn bắt buộc. Cả trình duyệt và máy chủ đều kiểm tra nội dung, độ dài và dữ liệu bắt đầu bằng ký tự công thức.

### Vì sao cần mở Sheet theo ID?

Web app Apps Script không có bảng tính đang mở. `SpreadsheetApp.getActiveSpreadsheet()` có thể trả về `null` khi khách gửi biểu mẫu. Backend dùng `SpreadsheetApp.openById(SPREADSHEET_ID)` và tên tab cụ thể. Manifest cần scope `https://www.googleapis.com/auth/spreadsheets`; chủ sở hữu phải duyệt quyền này. Không công khai Sheet để xử lý lỗi quyền.

### Tạo và nối bảng tính

1. Tạo một Google Sheet mới, để quyền chia sẻ ở chế độ riêng tư.
2. Đổi tên tab thành đúng giá trị của `SHEET_NAME`, ví dụ `Tin nhắn Profile`.
3. Tạo hàng tiêu đề theo thứ tự cột A–F:

   | Cột | Tiêu đề |
   |---|---|
   | A | Thời gian gửi |
   | B | Tên (không bắt buộc) |
   | C | Lời nhắn |
   | D | Liên hệ (không bắt buộc) |
   | E | Ẩn danh |
   | F | Đã xử lý |

4. Chọn F2:F1000 rồi tạo checkbox bằng **Insert → Checkbox**. Backend cũng tạo checkbox ở cột F cho các lời nhắn mới.
5. Chọn A1:F1000, bật **Data → Create a filter**. Ở cột **Đã xử lý**, cấu hình bộ lọc ẩn giá trị `TRUE` (giữ lại ô chưa tích). Khi bạn tích checkbox, dòng đó tự ẩn khỏi chế độ xem đang lọc. Xóa bộ lọc hoặc chọn TRUE để xem lại các tin đã xử lý.
6. Chọn **Extensions → Apps Script** từ chính Sheet để mở project gắn với bảng tính. Thêm `Code.gs` và `ContactForm.html` từ repo.
7. Lấy ID từ URL `https://docs.google.com/spreadsheets/d/ID/edit`; thay `SPREADSHEET_ID` bằng ID đó và `SHEET_NAME` bằng đúng tên tab. ID không phải mật khẩu, nhưng đừng đưa ID cá nhân vào repo mẫu khi chia sẻ công khai.
8. Trong `appsscript.json`, dùng scope sau. Đây là quyền có thể truy cập các Google Sheets trong tài khoản của chủ sở hữu; chỉ triển khai mã đã kiểm tra.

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

9. Chọn **Deploy → New deployment → Web app**, đặt **Execute as: Me** và **Who has access: Anyone** để khách không cần đăng nhập. Đây là endpoint công khai; giữ kiểm tra đầu vào và giới hạn độ dài.
10. Sao chép URL kết thúc bằng `/exec` vào iframe hoặc cấu hình `CONTACT_FORM_URL` trên website. Không dùng URL `/dev` để phát hành.
11. Sau mỗi lần sửa Apps Script, tạo phiên bản mới cho deployment hiện tại. Kiểm tra biểu mẫu, quyền truy cập tab, checkbox và bộ lọc mà không gửi dữ liệu thử lên Sheet thật.

Backend dò hàng trống dựa vào cột A (thời gian), không dựa vào `appendRow()`, vì các checkbox chưa tích là giá trị `FALSE`. Khi bảng vượt vùng lọc hiện tại, code mở rộng bộ lọc và giữ lại các tiêu chí cột đang dùng.

Không commit nội dung Sheet, khóa OAuth, token hay dữ liệu người gửi.

## Anonymous contact form with Google Sheets

The form in `apps-script/` is embedded in the static website. Apps Script receives submissions and writes them to a private Google Sheet. Name and contact are optional; the message is required. Both the browser and server validate content, length, and formula-like input.

### Why open the Sheet by ID?

A deployed Apps Script web app has no active spreadsheet context. `SpreadsheetApp.getActiveSpreadsheet()` can return `null` when a visitor submits the form. The backend uses `SpreadsheetApp.openById(SPREADSHEET_ID)` and the exact tab name. The manifest needs `https://www.googleapis.com/auth/spreadsheets`; the owner must approve this scope. Never make the Sheet public to work around permission errors.

### Create and connect the spreadsheet

1. Create a Google Sheet and keep its sharing access private.
2. Rename the tab to exactly match `SHEET_NAME`, for example `Messages`.
3. Create these headers in columns A–F:

   | Column | Header |
   |---|---|
   | A | Timestamp |
   | B | Name (optional) |
   | C | Message |
   | D | Contact (optional) |
   | E | Anonymous |
   | F | Resolved |

4. Select F2:F1000 and choose **Insert → Checkbox**. The backend also creates a checkbox in column F for each new message.
5. Select A1:F1000 and choose **Data → Create a filter**. In **Resolved**, configure the filter to hide `TRUE` (leave unchecked rows visible). Checking a box then hides that row from the filtered view. Clear the filter or select TRUE to review resolved messages.
6. From that Sheet, choose **Extensions → Apps Script** to create a bound project. Add `Code.gs` and `ContactForm.html` from this repository.
7. Get the ID from `https://docs.google.com/spreadsheets/d/ID/edit`; set `SPREADSHEET_ID` to that ID and `SHEET_NAME` to the exact tab title. The ID is not a password, but avoid publishing a personal ID in a public template repository.
8. In `appsscript.json`, use the scope below. It grants the script capability to access Google Sheets in the owner's account; deploy only code you have reviewed.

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

9. Choose **Deploy → New deployment → Web app**, set **Execute as: Me** and **Who has access: Anyone** so visitors can submit without signing in. This creates a public endpoint; keep the input checks and length limits.
10. Copy the URL ending in `/exec` into the site's iframe or `CONTACT_FORM_URL`. Do not publish the `/dev` URL.
11. After each Apps Script edit, create a new version for the existing deployment. Check the form, spreadsheet access, checkbox, and filter without submitting test data to a real Sheet.

The backend finds the next row using column A (timestamp), not `appendRow()`, because unchecked checkboxes are `FALSE` values. When the Sheet grows past its current filter range, the code extends the filter while preserving existing column criteria.

Never commit Sheet contents, OAuth keys, tokens, or sender data.

## Source

[Project repository](https://github.com/duongdvh/Profile)
