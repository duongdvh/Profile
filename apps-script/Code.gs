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
    sheet.appendRow([
      new Date(),
      safeSheetText(name),
      safeSheetText(message),
      safeSheetText(contact),
      anonymous ? "Có" : "Không"
    ]);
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
