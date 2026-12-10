/**
 * Google Apps Script for the Utsab Combo landing page order sheet
 * ("Landing-utsab-combo"). Paste into Extensions → Apps Script of that sheet,
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * The site POSTs one JSON order (text/plain) per submit; each becomes one row
 * on the first tab, under its existing header row.
 */
const SPREADSHEET_ID = '1Ok6LBz41A6HCPADZzPuMjs0wbio2aWCfVCc_NRQEAmE';

// Payload key → header, in the sheet's column order (A to M).
const COLUMNS = [
  ['orderNumber', 'Order ID'],
  ['orderDate', 'Order Date'],
  ['customerName', 'Customer Name'],
  ['phone', 'Mobile Number'],
  ['deliveryZone', 'Delivery Zone'],
  ['streetAddress', 'Delivery Address'],
  ['paymentMethod', 'Payment Method'],
  ['itemsSummary', 'Items Ordered'],
  ['subtotal', 'Subtotal (৳)'],
  ['shippingFee', 'Delivery Fee (৳)'],
  ['discount', 'Discount (৳)'],
  ['total', 'Total (৳)'],
  ['status', 'Status'],
];

function getSheet_() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(COLUMNS.map(c => c[1]));
    sheet.getRange(1, 1, 1, COLUMNS.length).setFontWeight('bold').setBackground('#F7841F').setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getSheet_();
    // Phone stays text so the leading 0 is kept.
    sheet.appendRow(COLUMNS.map(([key]) => (key === 'phone' ? "'" + (data[key] || '') : data[key] ?? '')));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('Utsab Combo order sheet is running.');
}
