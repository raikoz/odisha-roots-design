# Google Sheets Integration Guide for OSA Event Registrations

This document outlines how event registrations from the OSA website are received and stored directly in a Google Sheet, and how to share access with designated team members.

---

## 1. Fast Setup (Takes under 2 minutes)

1. Create a new Google Sheet on Google Drive (name it e.g. **`OSA 2026 Event Registrations`**).
2. Go to **Extensions** → **Apps Script**.
3. In the code editor, delete any placeholder code in `Code.gs` and paste the contents of `Code.gs` from this directory.
4. Click **Save** (disk icon).
5. Click the blue **Deploy** button at the top-right → **New deployment**.
6. Click the gear icon next to "Select type" and choose **Web app**.
7. Configure the deployment:
   - **Description**: `OSA Event Registration Webhook`
   - **Execute as**: `Me (<your-email>)`
   - **Who has access**: `Anyone` *(crucial so the website can post registrations securely)*
8. Click **Deploy**, click **Authorize access**, and grant the necessary permission for Google Sheets.
9. Copy the generated **Web App URL** (which ends with `/exec`).

---

## 2. Connect the Webhook to the Website

In your Vercel Project Dashboard (or `.env` file for local development), set:

```env
GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec"
```

The website's backend server route (`/api/register-event`) will automatically post any registration submitted via the pop-up directly to your Google Sheet!

---

## 3. Sharing Access with Another Person

As requested, to grant access to another committee member or coordinator without transferring ownership:

1. Open your **`OSA 2026 Event Registrations`** Google Sheet.
2. Click the green **Share** button in the top right corner.
3. In the *"Add people and groups"* field, type the designated person's email address.
4. Choose their role from the dropdown:
   - **Editor**: If they need to edit, categorize, or mark attendance.
   - **Viewer**: If they only need read-only access to view and export the roster.
5. Check **Notify people** (optional: add a note like *"Here is the live OSA event registration sheet"*).
6. Click **Send**.
