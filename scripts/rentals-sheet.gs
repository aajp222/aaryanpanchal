/**
 * Gear rentals log — Google Apps Script.
 *
 * Turns a Google Sheet you own into the "books" for /rentals/. Each sign-out
 * from the site becomes one row, and you get an email about it.
 *
 * Setup (about five minutes, once):
 *   1. Make a new Google Sheet, e.g. "Gear Rentals Log".
 *   2. Extensions → Apps Script. Delete what's there and paste this file.
 *   3. Deploy → New deployment → type "Web app".
 *        Execute as: Me
 *        Who has access: Anyone
 *      Approve the permissions it asks for (your own Sheet and Gmail).
 *   4. Copy the web app URL (ends in /exec).
 *   5. In Vercel → Project → Settings → Environment Variables add
 *        NEXT_PUBLIC_RENTALS_ENDPOINT = <that URL>
 *      and redeploy. (Or paste it into SIGNOUT_ENDPOINT in lib/rentals.ts.)
 *
 * The URL only lets someone add a row. It can't read the sheet.
 */

const SHEET_NAME = 'Sign-outs';
const NOTIFY = true; // email yourself on each sign-out

const COLUMNS = [
  ['submittedAt', 'Submitted'],
  ['name', 'Name'],
  ['contact', 'Contact'],
  ['items', 'Gear'],
  ['pickup', 'Pickup'],
  ['returnBy', 'Return by'],
  ['purpose', 'For'],
  ['condition', 'Condition at pickup'],
  ['conditionNotes', 'Condition notes'],
  ['firstRental', 'First rental'],
  ['agreed', 'Agreed'],
  ['signature', 'Signed (typed name)'],
  ['agreementVersion', 'Agreement version'],
];
// Filled in by you, by hand, when the gear comes back.
const MANUAL = ['Returned on', 'Condition at return', 'Paid / notes'];

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(COLUMNS.map((c) => c[1]).concat(MANUAL));
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, COLUMNS.length + MANUAL.length).setFontWeight('bold');
  }
  return sh;
}

function clean_(v) {
  // Keep a typed value from being read as a formula.
  const s = String(v == null ? '' : v).slice(0, 1000);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents);
    if (!data.name || !data.signature || data.agreed !== 'Yes') {
      return ContentService.createTextOutput('missing fields');
    }
    const row = COLUMNS.map((c) => clean_(data[c[0]])).concat(MANUAL.map(() => ''));
    sheet_().appendRow(row);

    if (NOTIFY) {
      MailApp.sendEmail(
        Session.getEffectiveUser().getEmail(),
        'Gear sign-out: ' + clean_(data.name) + ' — ' + clean_(data.items),
        COLUMNS.map((c) => c[1] + ': ' + clean_(data[c[0]])).join('\n')
      );
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}

/** Run once from the editor to create the header row before going live. */
function setup() {
  sheet_();
}
