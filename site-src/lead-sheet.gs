/**
 * Resonant Lead Tracker
 * 1. Paste this into Extensions > Apps Script in the sheet, and save.
 * 2. Run "setup" once. It builds the Leads and Summary tabs.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 */
var STATUSES = ['New', 'Contacted', 'Call booked', 'Proposal sent', 'Won', 'Lost', 'Not a fit'];
var OWNERS = ['Aman', 'Samanyu'];
var HEADERS = ['Lead reference', 'Received', 'Status', 'Owner', 'Next follow-up', 'Name', 'Company', 'Country', 'Email', 'Phone',
  'Enquirer type', 'Software', 'Needs', 'Monthly transactions', 'Message', 'Came from', 'Campaign', 'First page', 'Page before form', 'Notes'];
var ROWS = 1000;

function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ss.setSpreadsheetTimeZone('Asia/Kolkata');
  var sh = ss.getSheetByName('Leads');
  if (sh && sh.getLastRow() > 1) throw new Error('Leads already has data, so setup stopped without changing anything.');
  if (!sh) sh = ss.insertSheet('Leads', 0);
  if (sh.getMaxColumns() < HEADERS.length) sh.insertColumnsAfter(sh.getMaxColumns(), HEADERS.length - sh.getMaxColumns());

  sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold').setBackground('#000000').setFontColor('#C9A96E');
  sh.setFrozenRows(1);
  var body = function (name) { return sh.getRange(2, HEADERS.indexOf(name) + 1, ROWS - 1, 1); };
  sh.getRange(2, 1, ROWS - 1, HEADERS.length).setVerticalAlignment('top');
  body('Received').setNumberFormat('dd mmm yyyy, hh:mm');
  body('Next follow-up').setNumberFormat('dd mmm yyyy')
    .setDataValidation(SpreadsheetApp.newDataValidation().requireDate().setAllowInvalid(false).build());
  body('Status').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).build());
  body('Owner').setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(OWNERS, true).build());
  body('Message').setWrap(true);
  body('Notes').setWrap(true);
  [['Lead reference', 175], ['Received', 145], ['Next follow-up', 120], ['Company', 170], ['Email', 220], ['Phone', 140], ['Needs', 220], ['Message', 320], ['Notes', 320]]
    .forEach(function (w) { sh.setColumnWidth(HEADERS.indexOf(w[0]) + 1, w[1]); });

  var status = body('Status'), due = body('Next follow-up');
  var colour = function (text, bg) {
    return SpreadsheetApp.newConditionalFormatRule().whenTextEqualTo(text).setBackground(bg).setRanges([status]).build();
  };
  sh.setConditionalFormatRules([
    colour('New', '#FCE8B2'), colour('Call booked', '#D0E3F7'), colour('Proposal sent', '#E4D7F5'),
    colour('Won', '#CDEAD0'), colour('Lost', '#E6E6E6'), colour('Not a fit', '#E6E6E6'),
    SpreadsheetApp.newConditionalFormatRule()
      .whenFormulaSatisfied('=AND($E2<>"",$E2<=TODAY(),$C2<>"Won",$C2<>"Lost",$C2<>"Not a fit")')
      .setBackground('#F8CFCB').setRanges([due]).build()
  ]);

  var sum = ss.getSheetByName('Summary') || ss.insertSheet('Summary', 1);
  sum.clear();
  var rows = [['Status', 'Leads']].concat(STATUSES.map(function (s, i) { return [s, '=COUNTIF(Leads!C:C,A' + (i + 2) + ')']; }));
  rows.push(['Total', '=COUNTA(Leads!A2:A)']);
  rows.push(['Follow-ups due', '=COUNTIFS(Leads!E2:E,">0",Leads!E2:E,"<="&TODAY(),Leads!C2:C,"<>Won",Leads!C2:C,"<>Lost",Leads!C2:C,"<>Not a fit")']);
  sum.getRange(1, 1, rows.length, 2).setValues(rows);
  sum.getRange('D1:E1').setValues([['Came from', 'Leads']]);
  sum.getRange('D2').setFormula('=IFERROR(QUERY({Leads!P2:P},"select Col1, count(Col1) where Col1 is not null and Col1 <> \'\' group by Col1 order by count(Col1) desc label count(Col1) \'\'",0),"No leads yet")');
  sum.getRange('A1:E1').setFontWeight('bold');
  sum.getRange(rows.length - 1, 1, 2, 2).setFontWeight('bold');
  sum.setColumnWidth(1, 160).setColumnWidth(4, 200);

  var blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0) ss.deleteSheet(blank);
}

/** Text only: stops a submitted value from being read as a formula, number or date. */
function clean(v) {
  v = String(v === undefined || v === null || v === '-' ? '' : v).slice(0, 5000);
  return v ? "'" + v : '';
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var raw = (e && e.postData && e.postData.contents) || '';
    if (raw.length > 30000) return reply({ ok: false, error: 'Too large' });
    var d = JSON.parse(raw), id = String(d['Lead reference'] || '');
    if (!/^LEAD-\d{8}-[A-Z0-9]{4}$/.test(id) || !d.Name || !/^\S+@\S+\.\S+$/.test(d.Email || '')) return reply({ ok: false, error: 'Invalid lead' });

    lock.waitLock(15000);
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Leads');
    var head = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0], last = sh.getLastRow();
    var idCol = head.indexOf('Lead reference') + 1;
    if (last > 1 && sh.getRange(2, idCol, last - 1, 1).getValues().some(function (r) { return r[0] === id; })) return reply({ ok: true, duplicate: true });

    // Columns are matched by heading, so they can be moved around in the sheet.
    var row = head.map(function (h) {
      if (h === 'Received') return new Date();
      if (h === 'Status') return 'New';
      if (h === 'Owner' || h === 'Next follow-up' || h === 'Notes') return '';
      return clean(d[h]);
    });
    sh.getRange(last + 1, 1, 1, row.length).setValues([row]);
    SpreadsheetApp.flush();
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: 'Could not save' });
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return reply({ ok: true, service: 'Resonant lead tracker' }); }
