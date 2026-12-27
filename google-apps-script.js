/**
 * Muwahidah order receiver.
 * Paste this into Extensions > Apps Script from the Google Sheet for orders.
 */
function doPost(e) {
  const order = JSON.parse(e.postData.contents);
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheetName = "Orders";
  let sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "Received at",
      "Customer name",
      "Phone",
      "City",
      "Address",
      "Items",
      "Status"
    ]);
  }

  const items = (order.items || [])
    .map(item => `${item.name} (qty ${item.quantity})`)
    .join(", ");

  sheet.appendRow([
    new Date(),
    order.name || "",
    order.phone || "",
    order.city || "",
    order.address || "",
    items,
    "New"
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
