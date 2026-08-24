# Portfolio Audit Report

Audit date: 2026-08-24

## Scope

Audited the complete `D:\n8n_beginner_portfolio` directory recursively, including workflow JSON exports, screenshots, READMEs, setup notes, expected outputs, test cases, workflow diagrams, and shared sample data.

The attached teaching guide was treated as reference material only. User instructions in this request controlled the work.

## Directory Status

- Seven Week 1-7 project folders are present.
- Each project has a workflow JSON export, README, screenshot folder, and workflow diagram.
- Week 6 includes both the main workflow and `Cohort_Error_Handler.json`.
- Shared data exists in `shared/` with reusable fictional applicant data, a Google Sheets CSV header template, a README template, and sanitization/screenshot checklists.
- Screenshots were renamed into numbered descriptive filenames without changing image content.

## Security and Sanitization Review

Text-file scan found no API keys, bearer tokens, passwords, OAuth secrets, or personal email domains in editable source files. Public exports use placeholder credential names. Week 3 keeps `REPLACE_WITH_SHEET_ID`; this is appropriate for a reusable source package.

Sensitive screenshot findings:

- Week 3 screenshots `03_append_row_node_output_sensitive.png` and `04_read_rows_back_output_sensitive.png` contain a non-example Gmail address.
- Week 3 screenshot `05_google_sheet_row_visible_sensitive.png` proves the row in Google Sheets but also contains a non-example Gmail address.
- Week 6 screenshot `02_error_handler_stop_and_error_output_sensitive_url.png` contains a private n8n execution URL.
- Week 6 screenshot `04_error_handler_stop_and_error_output_redacted.png` is the public-ready replacement for the sensitive handler screenshot.
- Week 7 screenshot `03_openrouter_model_id_openrouter_free.png` shows credential name text but no API key.

Recommendation: do not publish screenshots marked `sensitive` until recaptured or explicitly approved for redaction later.

## Project-by-Project Evidence Status

### Week 1 - Learner Profile & Confirmation Builder

Status: complete.

Complete evidence:

- Full workflow canvas.
- Learner profile output.
- Final confirmation message output.

Workflow/configuration issues: none found.

### Week 2 - Automation Training Intake Form

Status: complete.

Complete evidence:

- Full workflow canvas.
- Form page.
- Form Trigger JSON output.
- Normalized fields.
- Two summary outputs proving expression-driven changes.

Workflow/configuration issues: form webhook ID is present in the export as normal n8n metadata; no production URL is exposed.

### Week 3 - Application Intake & Google Sheets Logger

Status: evidence complete but public-ready evidence still needs sanitization.

Complete evidence:

- Full workflow canvas.
- Google Sheets mapping.
- Append node output.
- Read Rows Back output.
- Google Sheet row visible directly in the destination sheet.

Issues discovered:

- Current evidence contains a non-example Gmail address in screenshots.
- The public export intentionally uses `REPLACE_WITH_SHEET_ID` and placeholder credential names, so it is reusable but not directly runnable until configured.

Recommended improvement:

- Recapture or redact the Google Sheets evidence using only `example.com` data before public publication.

### Week 4 - Live Weather Data Enrichment

Status: complete.

Complete evidence:

- Full workflow canvas.
- Successful HTTP GET request and API JSON response.
- Nested `current_weather` fields.
- Extracted `temperature_c`, `windspeed`, and final summary.
- Forced 404 learning artifact preserved separately.

Workflow/configuration issues: none found. The final export uses the repaired Open-Meteo URL.

### Week 5 - Smart Applicant Routing System

Status: complete.

Complete evidence:

- Full IF/Switch/Merge canvas.
- IF true beginner path.
- IF false/non-beginner review path.
- Switch rule configuration.
- Blank experience review behavior.
- Fallback route for unexpected goal text.
- Ministry route execution.
- Personal route execution.
- Final merged output.

Recommended improvement:

- Add required-field guards and make final messages more specific for each route.

### Week 6 - Fault-Tolerant API Workflow with Central Error Handler

Status: partial/public-ready evidence incomplete.

Complete evidence:

- Happy-path weather lookup.
- Stop and Error/error-handler output.
- Redacted Stop and Error/error-handler output suitable for public use.
- Error workflow selected in main workflow settings.
- Both workflow exports exist: main workflow and `Cohort_Error_Handler.json`.

Missing evidence:

- Separate screenshot of an HTTP failure flowing through the HTTP node's error output into `Log Failure`.

Workflow/configuration notes:

- `Get Weather (Resilient)` has Retry On Fail enabled, 3 tries, 2000 ms wait, and `continueErrorOutput`.
- The final export uses the repaired Open-Meteo URL.
- Error workflow attachment must be redone after import in a new n8n instance.

### Week 7 - AI-Powered Application Summarizer & Classifier

Status: partial/AI evidence incomplete.

Complete evidence:

- Full workflow canvas.
- Prompt configuration with no API key visible.
- Actual model ID: `openrouter/free`.
- Structured JSON output containing `summary` and `category`.
- Switch configuration.
- One successful ministry route.
- Personal route execution.
- Unclear/fallback route execution.

Missing evidence:

- Two AI runs for comparison.
- Business route execution, if full route proof is desired.

Workflow/configuration notes:

- Workflow export now uses `openrouter/free`.
- Credential remains a placeholder and no API key is included.
- Model retries are enabled: 2 tries, 5000 ms wait.

## Workflow JSON Review

All workflow JSON files parse successfully and include valid node structures. No deliberately broken HTTP URL was preserved as the final Week 4 or Week 6 export. Week 6 includes the required error-handler export. Week 7 now records the actual non-secret model ID shown in evidence.

## Shared Data Review

Shared applicant data is fictional and uses `example.com` email addresses. The Week 3 screenshots are the only place where a non-example email address was observed.

## Diagrams

Workflow diagrams are preserved as supporting visuals only. They are not execution evidence and should not be substituted for screenshots.

## Decisions Needed

- Decide whether to recapture Week 3 Google Sheets evidence or allow redaction later.
- Decide whether Week 6 still needs HTTP error-output-to-`Log Failure` evidence before webinar use.
- Decide whether Week 7 needs two AI runs and business-route proof before it is shown publicly.

## Recommended Next Capture List

1. Week 3: sanitized Google Sheet row visible in Google Sheets.
2. Week 6: HTTP error output to `Log Failure`.
3. Week 7: second AI run.
4. Week 7: business route execution, if full route coverage is desired.
