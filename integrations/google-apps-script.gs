/**
 * Bin Ghannam — contact form → Google Sheet + email notification
 * ----------------------------------------------------------------
 * This one script does BOTH: it appends every contact-form submission
 * as a new row in a Google Sheet AND emails you a copy. No paid service,
 * no domain verification.
 *
 * SETUP (about 5 minutes):
 *   1. Create a new Google Sheet (sheets.new). This is where submissions land.
 *   2. In the Sheet: Extensions → Apps Script.
 *   3. Delete the sample code, paste THIS whole file.
 *   4. Change NOTIFY_EMAIL below to the address you want alerts sent to.
 *   5. Click Deploy → New deployment → type "Web app".
 *        - Execute as: Me
 *        - Who has access: Anyone
 *      Click Deploy, authorise when asked, and COPY the Web app URL.
 *   6. Paste that URL into .env.local as GOOGLE_SHEET_WEBHOOK_URL=...
 *   7. Restart the dev server. Done — submissions now hit the Sheet + your inbox.
 */

// 👉 CHANGE THIS to the email address that should receive submissions.
var NOTIFY_EMAIL = "you@example.com";

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Write a header row once, the first time.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Submitted", "Name", "Email", "Phone", "Company / Entity",
        "Entity type", "Service area", "Preferred contact", "Message"
      ]);
    }

    sheet.appendRow([
      data.submitted_at || new Date(),
      data.name || "",
      data.email || "",
      data.phone || "",
      data.company || "",
      data.entity_type || "",
      data.service || "",
      data.preferred_contact || "",
      data.message || ""
    ]);

    // Email a copy.
    var body =
      "New consultation request\n\n" +
      "Name: " + (data.name || "") + "\n" +
      "Email: " + (data.email || "") + "\n" +
      "Phone: " + (data.phone || "") + "\n" +
      "Company / Entity: " + (data.company || "") + "\n" +
      "Entity type: " + (data.entity_type || "") + "\n" +
      "Service area: " + (data.service || "") + "\n" +
      "Preferred contact: " + (data.preferred_contact || "") + "\n" +
      "Message: " + (data.message || "") + "\n";

    MailApp.sendEmail({
      to: NOTIFY_EMAIL,
      subject: "New consultation request — " + (data.name || "Website"),
      replyTo: data.email || NOTIFY_EMAIL,
      body: body
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
