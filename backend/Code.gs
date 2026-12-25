/**
 * TECHINS contact backend — Google Apps Script (owner: techins.form.backend@gmail.com)
 * Flow: validate -> save attachment to Drive -> append row to Sheet -> email notification -> JSON reply.
 * The IDs below live ONLY here; never put them in the React app.
 */
var CONFIG = {
  SPREADSHEET_ID: '1Sa5T6GiNgcrmzX3AgcOxicHFnI44zxiMMWgNqSycBt8',
  SHEET_NAME: 'Submissions',
  DRIVE_FOLDER_ID: '1TByHunidev56AIqssfo6QqIi95R5_jdh',
  NOTIFY_EMAIL: 'techins.helpdesk@gmail.com',
  MAX_FILE_BYTES: 5 * 1024 * 1024,
  ALLOWED_EXT: ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'csv', 'txt', 'png', 'jpg', 'jpeg'],
  LIMITS: { name: 120, email: 200, phone: 40, organisation: 200, enquiryType: 100, subject: 200, message: 5000 }
};

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var data = parseSubmission_(e);
    if (data.company_fax) return json_({ ok: true });
    validate_(data);

    // 1. Attachment first: if it fails we stop and report an error (no row, no false success).
    var att = { name: '', url: '' };
    if (data.attachment) att = saveAttachment_(data.attachment, data);

    // 2. Sheet row (column order matches the Submissions header).
    var sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID).getSheetByName(CONFIG.SHEET_NAME);
    if (!sheet) throw new Error('Sheet "' + CONFIG.SHEET_NAME + '" not found.');
    sheet.appendRow([
      new Date(), safe_(data.name), safe_(data.email), safe_(data.phone), safe_(data.organisation),
      safe_(data.enquiryType), safe_(data.subject), safe_(data.message), safe_(att.name), att.url, 'New'
    ]);

    // 3. Notification: a mail failure must not lose an enquiry that is already saved.
    try { notify_(data, att); } catch (mailErr) { console.error('Notification failed: ' + mailErr); }

    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    var userFacing = err && err.userFacing ? err.message : 'The enquiry could not be saved.';
    return json_({ ok: false, error: userFacing });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

// Visiting the /exec URL in a browser: simple health check.
function doGet() { return json_({ ok: true, service: 'TECHINS contact backend' }); }

function parseSubmission_(e) {
  if (!e || !e.postData || !e.postData.contents) throw userError_('Empty submission.');
  var raw;
  try { raw = JSON.parse(e.postData.contents); } catch (x) { throw userError_('Invalid submission.'); }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw userError_('Invalid submission.');
  var out = {};
  ['name', 'email', 'phone', 'organisation', 'enquiryType', 'subject', 'message'].forEach(function (k) {
    out[k] = String(raw[k] == null ? '' : raw[k]).trim();
  });
  out.company_fax = String(raw.company_fax == null ? '' : raw.company_fax).trim();
  out.attachment = raw.attachment && raw.attachment.data ? raw.attachment : null;
  return out;
}

function validate_(d) {
  ['name', 'email', 'enquiryType', 'subject', 'message'].forEach(function (k) {
    if (!d[k]) throw userError_('Please complete all required fields.');
  });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) throw userError_('Please enter a valid email address.');
  Object.keys(CONFIG.LIMITS).forEach(function (k) {
    if (d[k].length > CONFIG.LIMITS[k]) throw userError_('One of the fields is too long.');
  });
}

function saveAttachment_(a, d) {
  var name = String(a.name || 'attachment').replace(/[^\w.\- ]+/g, '_').slice(0, 120);
  var ext = (name.split('.').pop() || '').toLowerCase();
  if (CONFIG.ALLOWED_EXT.indexOf(ext) === -1) throw userError_('This file type is not accepted.');
  if (typeof a.data !== 'string' || a.data.length > Math.ceil(CONFIG.MAX_FILE_BYTES / 3) * 4) throw userError_('The attachment is larger than 5 MB or invalid.');
  var bytes;
  try { bytes = Utilities.base64Decode(String(a.data)); } catch (x) { throw userError_('The attachment could not be read.'); }
  if (!bytes.length) throw userError_('The attachment is empty.');
  if (bytes.length > CONFIG.MAX_FILE_BYTES) throw userError_('The attachment is larger than 5 MB.');
  var stamp = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyyMMdd-HHmmss');
  var stored = stamp + '_' + d.email.replace(/[^\w@.\-]/g, '_') + '_' + name; // ties file to the enquiry
  var blob = Utilities.newBlob(bytes, a.type || 'application/octet-stream', stored);
  var file = DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID).createFile(blob); // stays private to the owner
  return { name: name, url: file.getUrl() };
}

function notify_(d, att) {
  var body = 'New TECHINS enquiry\n\n' +
    'Name: ' + d.name + '\nEmail: ' + d.email + '\nPhone: ' + (d.phone || '-') + '\n' +
    'Organisation: ' + (d.organisation || '-') + '\nEnquiry type: ' + d.enquiryType + '\n' +
    'Subject: ' + d.subject + '\n\nMessage:\n' + d.message + '\n\n' +
    'Attachment: ' + (att.url ? att.name + '\n' + att.url : 'None') + '\n\n' +
    'Sheet: https://docs.google.com/spreadsheets/d/' + CONFIG.SPREADSHEET_ID + '\n';
  MailApp.sendEmail({
    to: CONFIG.NOTIFY_EMAIL,
    replyTo: d.email,
    subject: '[TECHINS Enquiry] ' + d.enquiryType + ' — ' + d.subject,
    body: body
  });
}

// Prevents spreadsheet formula injection from visitor text.
function safe_(v) { v = String(v || ''); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function userError_(msg) { var e = new Error(msg); e.userFacing = true; return e; }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }

// Run once from the editor to trigger the permission prompts (Sheets, Drive, Mail).
function authorize_() {
  SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID).getName();
  DriveApp.getFolderById(CONFIG.DRIVE_FOLDER_ID).getName();
  MailApp.getRemainingDailyQuota();
}
