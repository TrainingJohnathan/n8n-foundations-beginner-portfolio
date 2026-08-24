# 03 - Google Sheets Intake Logger

## Why this build matters

A cleaned record becomes more useful when it reaches a shared place. For Samuel, this connects directly to school-style work: applicant lists, class registers, parent follow-up sheets, and ICT lab signups.

## Process before automation

Someone receives a form submission and copies it into a spreadsheet manually. Mistakes can happen, and the team may not know whether the record was actually logged.

## Workflow after automation

1. Receive and normalize intake data.
2. Map each field to a Google Sheets column.
3. Append the record into the sheet.
4. Verify the mapping and the destination behavior.

## Evidence

![Full workflow canvas](../assets/week-03/screenshots/01_full_workflow_canvas.png)

![Google Sheets mapping](../assets/week-03/screenshots/02_google_sheets_mapping.png)

Workflow export: [Class_03_Connecting_Apps.json](../assets/week-03/workflows/Class_03_Connecting_Apps.json)

## Test notes

- Confirmed the workflow canvas contains the intake-to-sheet path.
- Confirmed field mapping is visible.
- Confirmed the public Notion package uses the safer screenshot set.

## Assumptions

- The Google credential must be replaced after import.
- The sheet ID must be replaced after import.
- The workflow uses fictional training data.

## Limitations

- Some original destination screenshots are not included here because they are better used as privacy teaching examples.
- The export needs a new Google credential before reuse.

## Next improvement

Recapture destination proof with fully redacted or example-only sheet data.

