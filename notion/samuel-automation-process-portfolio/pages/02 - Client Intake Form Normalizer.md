# 02 - Client Intake Form Normalizer

## Why this build matters

This is Samuel's clearest portfolio proof: messy records can become clean workflow data. That matters for student applications, parent contact forms, ICT club registrations, and small education-tech tools.

## Process before automation

Form submissions arrive with labels that are useful to a person but awkward for a workflow. A reviewer has to read the raw submission and mentally convert it into a cleaner summary.

## Workflow after automation

1. Receive a submission through an n8n Form Trigger.
2. Inspect the raw JSON payload.
3. Rename incoming labels into stable workflow fields.
4. Build a readable summary from the normalized fields.
5. Test with more than one submission.

## Evidence

![Full workflow canvas](../assets/week-02/screenshots/01_full_workflow_canvas.png)

![Form trigger page](../assets/week-02/screenshots/02_form_trigger_page.png)

![Raw trigger JSON output](../assets/week-02/screenshots/03_form_trigger_json_output.png)

![Normalized fields output](../assets/week-02/screenshots/04_normalized_fields_output.png)

![Summary output run 1](../assets/week-02/screenshots/05_intake_summary_output_run_1.png)

![Summary output run 2](../assets/week-02/screenshots/06_intake_summary_output_run_2.png)

Workflow export: [Class_02_Triggers_and_Data.json](../assets/week-02/workflows/Class_02_Triggers_and_Data.json)

## Test notes

- Confirmed form data enters the workflow.
- Confirmed raw labels can be inspected before normalization.
- Confirmed two different submissions produce readable summaries.

## Assumptions

- The form fields are stable.
- The input values are fictional training data.
- The workflow prepares records for review but does not permanently store them.

## Limitations

- Missing fields are not blocked yet.
- Submissions are not saved to a database or sheet.
- No duplicate check.

## Next improvement

Add required-field validation and send clean records into a shared tracker.

