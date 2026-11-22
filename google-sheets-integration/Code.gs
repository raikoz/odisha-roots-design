/**
 * =======================================================================
 * The Odisha Society of the Americas (OSA) - Event Registration Collector
 * Google Apps Script Webhook
 * =======================================================================
 * 
 * INSTRUCTIONS TO DEPLOY:
 * 1. Open Google Sheets (create a new blank sheet e.g. "OSA 2026 Event Registrations").
 * 2. Click Extensions > Apps Script.
 * 3. Delete any default code in Code.gs and paste this entire script.
 * 4. Click Save (disk icon).
 * 5. Click "Deploy" > "New deployment".
 * 6. Under "Select type" click the gear icon and pick "Web app".
 * 7. Configuration:
 *    - Description: "OSA Event Registration Webhook"
 *    - Execute as: "Me (your email)"
 *    - Who has access: "Anyone"
 * 8. Click "Deploy", review permissions, and authorize.
 * 9. Copy the generated Web App URL (ends with /exec).
 * 10. Add GOOGLE_SHEET_WEBHOOK_URL=<your-web-app-url> to your environment or Vercel Project Settings.
 * 
 * SHARING ACCESS:
 * To share the spreadsheet with another person (as requested):
 * In the Google Sheet, click the green "Share" button at the top-right,
 * enter their email address, and grant them "Editor" or "Viewer" access.
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  // Wait up to 10 seconds for concurrent writes
  lock.tryLock(10000);

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getActiveSheet();

    // Initialize Header Row with OSA styling if the sheet is empty
    if (sheet.getLastRow() === 0) {
      var headers = [
        "Timestamp (UTC)",
        "Event Title",
        "Event Date",
        "Event Location",
        "Attendee Full Name",
        "Email Address",
        "Phone Number",
        "Attendees Count",
        "OSA Chapter",
        "Special Notes"
      ];
      sheet.appendRow(headers);

      // Format header row (Jagannath Red background, White text, Bold)
      var headerRange = sheet.getRange(1, 1, 1, headers.length);
      headerRange.setFontWeight("bold");
      headerRange.setBackground("#B31842");
      headerRange.setFontColor("#FFFFFF");
      headerRange.setFontFamily("Arial");
      sheet.setFrozenRows(1);
    }

    // Parse incoming payload
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch (err) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    var timestamp = data.timestamp || new Date().toISOString();
    var eventTitle = data.eventTitle || "OSA Event";
    var eventDate = data.eventDate || "";
    var eventLocation = data.eventLocation || "";
    var name = data.name || "";
    var email = data.email || "";
    var phone = data.phone || "";
    var attendees = data.attendees || 1;
    var chapter = data.chapter || "";
    var notes = data.notes || "";

    // Append attendee entry
    sheet.appendRow([
      timestamp,
      eventTitle,
      eventDate,
      eventLocation,
      name,
      email,
      phone,
      attendees,
      chapter,
      notes
    ]);

    // Auto-fit columns for easy reading
    var lastCol = sheet.getLastColumn();
    for (var col = 1; col <= lastCol; col++) {
      sheet.autoResizeColumn(col);
    }

    return ContentService
      .createTextOutput(JSON.stringify({
        status: "success",
        message: "Registration added successfully",
        row: sheet.getLastRow(),
        registeredName: name,
        event: eventTitle
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({
        status: "error",
        message: error.toString()
      }))
      .setMimeType(ContentService.MimeType.JSON);

  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput("OSA Event Registration Collector Webhook is active and listening for submissions.")
    .setMimeType(ContentService.MimeType.TEXT);
}
