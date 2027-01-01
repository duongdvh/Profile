<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Profile · HACKATO

Personal AI × Web portfolio, projects, skills and contact options.


## Demo

<p align="center"><img src="images/picture.jpg" width="880" alt="Profile · HACKATO"></p>

Existing portrait, not a UI screenshot.

[Open demo / view releases](https://duongdvh.github.io/Profile/)

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

Portfolio for Hai Duong/HACKATO, project visitors, collaborators and contacts.

## Features

- Bio, current projects, open ideas, skills and contacts.
- Portrait slideshow, rotating quotes, responsive and reduced-motion UI.
- Optional contact form with Google Apps Script/Sheets.

## Technology

HTML, CSS, vanilla JavaScript, Google Apps Script (optional).

## System requirements and installation

Requires a modern browser; no npm or build. For a local HTTP preview, install Git and Python 3, then run:

```bash
git clone https://github.com/duongdvh/Profile.git
cd Profile
python -m http.server 8080
```

Open http://localhost:8080/. On Windows, use `py -m http.server 8080` if needed.

## Usage

Browse projects and contact links; customize your copy in `app.js`, images in `images/`, and `style.css`. GitHub Pages: `main` and `/(root)`.

## Configuration

`PROFILE_DATA` is the primary data; optional `PROFILE_API_URL` is a public read-only JSON endpoint with local fallback. Photos follow `picture.jpg`, `picture1.jpg`... discovery. To connect Sheets, create your own spreadsheet, copy `apps-script/Code.gs` and `ContactForm.html` into Apps Script, set `SPREADSHEET_ID` to your own sheet (not the maintainer's), deploy the web app and configure its URL in the site. Do not expose message data or private keys.

## Directory structure

- `app.js`
- `index.html`
- `style.css`
- `images/`
- `apps-script/`

## Testing

Open the UI on desktop and mobile, exercise the primary flow, inspect console and asset paths.

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Is a backend required?** Not for the static portfolio; the Google Sheets form needs a separate Apps Script deployment. Public photos/content are not private.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/Profile/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/Profile/blob/22ac7546d7e692d23f722f98a2b26371e9197fc3/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
