const SPREADSHEET_ID = "1CW_dLthAxy1uvQjtIGO1IemVBQDIafhwODK02UnKkx0";
const SHEET_NAME = "Tin nhắn Profile";

function doGet() {
  return HtmlService
    .createHtmlOutputFromFile("ContactForm")
    .setTitle("Gửi lời nhắn · Profile Hải Dương")
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function submitContact(formData) {
  if (!formData || typeof formData !== "object") {
    throw new Error("Biểu mẫu chưa hợp lệ. Vui lòng tải lại trang và thử lại.");
  }
  if (String(formData.website || "").trim()) return { ok: true };

  const name = cleanField(formData.name, 80, "Tên", false);
  const message = cleanField(formData.message, 3000, "Lời nhắn", true);
  const contact = cleanField(formData.contact, 180, "Thông tin liên hệ", false);
  const anonymous = !name && !contact;

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let spreadsheet;
    try {
      // A deployed web app has no active spreadsheet context. Open the target
      // spreadsheet explicitly using its ID instead of getActiveSpreadsheet().
      spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    } catch (error) {
      console.error("Cannot open configured spreadsheet:", error);
      throw new Error("Không thể mở bảng tính nhận lời nhắn. Hãy kiểm tra ID và quyền truy cập của Apps Script.");
    }
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("Không tìm thấy trang tính nhận tin nhắn.");
    const timestampValues = sheet.getRange(2, 1, Math.max(sheet.getMaxRows() - 1, 1), 1).getValues();
    let nextRow = 2;
    for (let index = timestampValues.length - 1; index >= 0; index -= 1) {
      if (timestampValues[index][0] !== "" && timestampValues[index][0] !== null) {
        nextRow = index + 3;
        break;
      }
    }

    if (nextRow > sheet.getMaxRows()) {
      sheet.insertRowsAfter(sheet.getMaxRows(), nextRow - sheet.getMaxRows());
    }
    sheet.getRange(nextRow, 1, 1, 5).setValues([[
      new Date(),
      safeSheetText(name),
      safeSheetText(message),
      safeSheetText(contact),
      anonymous ? "Có" : "Không"
    ]]);
    sheet.getRange(nextRow, 6).insertCheckboxes();
    extendResolvedFilter_(sheet, nextRow);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

function cleanField(value, maxLength, label, required) {
  const text = String(value || "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
  if (required && !text) throw new Error("Vui lòng nhập lời nhắn.");
  if (text.length > maxLength) throw new Error(label + " dài quá giới hạn " + maxLength + " ký tự.");
  return text;
}

function safeSheetText(value) {
  return /^[=+@-]/.test(value) ? "'" + value : value;
}

function extendResolvedFilter_(sheet, lastRequiredRow) {
  let filter = sheet.getFilter();
  const hiddenResolved = SpreadsheetApp.newFilterCriteria()
    .setHiddenValues(["TRUE"])
    .build();

  if (!filter) {
    sheet.getRange(1, 1, Math.max(sheet.getMaxRows(), lastRequiredRow), 6).createFilter();
    sheet.getFilter().setColumnFilterCriteria(6, hiddenResolved);
    return;
  }

  const filterRange = filter.getRange();
  if (filterRange.getLastRow() >= lastRequiredRow) return;

  const preservedCriteria = [];
  for (let column = 1; column <= filterRange.getLastColumn(); column += 1) {
    const criteria = filter.getColumnFilterCriteria(column);
    if (criteria) preservedCriteria.push({ column, criteria });
  }

  filter.remove();
  sheet.getRange(1, 1, Math.max(sheet.getMaxRows(), lastRequiredRow), 6).createFilter();
  filter = sheet.getFilter();
  for (const item of preservedCriteria) {
    filter.setColumnFilterCriteria(item.column, item.criteria);
  }
}
