# 03 - Application Intake & Google Sheets Logger

## Purpose
This workflow sends normalized intake data to Google Sheets and reads the sheet back into n8n to confirm the stored rows can be retrieved.

## Trigger
n8n Form Trigger: `Training Intake Form`.

## Inputs
The form collects `Name`, `Email`, `Experience Level`, and `Automation Goal`, then normalizes them into workflow-friendly field names.

## Main Steps
1. Receive and normalize intake data.
2. Append the normalized fields to the `Cohort Intake` Google Sheet.
3. Add `submitted_at` using `{{ $now }}`.
4. Read rows back from the sheet into n8n.

## Logic
No branch logic is included in this project.

## External Tools
Google Sheets, using an OAuth credential selected inside n8n. The public workflow export intentionally keeps `REPLACE_WITH_SHEET_ID` and a placeholder credential name.

## Error Handling
No formal error branch is included. If the write fails, check the credential, sheet ID, tab, and column mappings.

## Output
The expected result is a new row in the configured Google Sheet and retrieved rows returned by `Read Rows Back`.

## Testing Evidence
The `screenshots/` folder contains:

- `01_full_workflow_canvas.png` - proves the workflow structure.
- `02_google_sheets_mapping.png` - proves field mapping into Google Sheets columns.
- `03_append_row_node_output_sensitive.png` - proves the append node returned a written item, but contains a non-example Gmail address and should not be published as-is.
- `04_read_rows_back_output_sensitive.png` - proves n8n could read rows back from the sheet, but contains a non-example Gmail address and should not be published as-is.
- `05_google_sheet_row_visible_sensitive.png` - proves the row appeared directly in Google Sheets, but contains a non-example Gmail address and should not be published as-is.

Public-ready note: destination proof now exists, but it should be recaptured or redacted before publication because one visible row uses a non-example address.

## Limitations
The reusable export requires each user to configure their own training spreadsheet ID and credential after import.

## Future Improvements
Add a public-ready sanitized destination-sheet screenshot and a validation guard for required fields.
