# 02 - Automation Training Intake Form

## Purpose
This workflow captures learner-submitted form data, normalizes the form field names, and creates an expression-built intake summary.

## Trigger
n8n Form Trigger: `Training Intake Form`.

## Inputs
The form collects `Name`, `Email`, `Experience Level`, and `Automation Goal`.

## Main Steps
1. Receive a form submission.
2. Normalize the form labels into `learner_name`, `email`, `experience_level`, and `automation_goal`.
3. Build a readable summary with expressions that reference the normalized fields.

## Logic
No branch logic is included in this project.

## External Tools
None. The Form Trigger is an n8n trigger.

## Error Handling
No formal error handling is included yet. The practical check is to inspect the `Normalize Input` output when a field is missing or renamed.

## Output
The final node creates a `summary` field such as: `Ama Mensah (beginner) wants to learn automation for: ...`

## Testing Evidence
The `screenshots/` folder contains:

- `01_full_workflow_canvas.png` - proves the three-node form workflow structure.
- `02_form_trigger_page.png` - shows the learner-facing form.
- `03_form_trigger_json_output.png` - proves raw form data entered the workflow.
- `04_normalized_fields_output.png` - proves clean field names were created.
- `05_intake_summary_output_run_1.png` - proves the expression summary output for one run.
- `06_intake_summary_output_run_2.png` - proves the summary changed for another run.

## Limitations
The workflow does not store submissions permanently. Data exists only in the execution.

## Future Improvements
Send the normalized intake record to Google Sheets or another destination app.
