# 06 - Fault-Tolerant API Workflow with Central Error Handler

## Purpose
This workflow demonstrates beginner-level resilience: required-field validation, retry behavior, error-output handling, and an attached central error workflow.

## Trigger
Manual Trigger for the portfolio demonstration. The separate Error Trigger workflow is designed for production-style workflow failures after it is attached in settings.

## Inputs
The main workflow creates fictional applicant/city data: `applicant_name`, `email`, `city`, `latitude`, and `longitude`.

## Main Steps
1. Check whether the email field is missing.
2. Stop deliberately with a clear error when email is missing.
3. Call Open-Meteo with retry enabled.
4. Continue using the HTTP node's error output if the request still fails.
5. Log failed lookups as `lookup_failed`.
6. Attach `Cohort_Error_Handler.json` as the workflow-level error handler.

## Logic
`Has Email? (Missing = True)` routes blank email values to `Stop: Missing Email`. Valid records continue to `Get Weather (Resilient)`.

## External Tools
Open-Meteo public API. The error handler is a second n8n workflow named `Cohort Error Handler`.

## Error Handling
`Get Weather (Resilient)` has Retry On Fail enabled with 3 tries, 2000 ms between tries, and `continueErrorOutput`. The separate error workflow uses Error Trigger, builds an alert payload, and creates an alert preview.

## Output
Successful runs return extracted weather information and a summary. Failed HTTP runs are logged as `lookup_failed`. Missing-email runs intentionally stop with an error.

## Testing Evidence
The `screenshots/` folder contains:

- `01_happy_path_complete_run.png` - proves the normal weather path completed.
- `02_error_handler_stop_and_error_output_sensitive_url.png` - proves the error handler received a Stop and Error failure, but it exposes a private n8n execution URL and should not be published as-is.
- `03_error_workflow_attached_settings.png` - proves `Cohort Error Handler` was selected in workflow settings.
- `04_error_handler_stop_and_error_output_redacted.png` - proves the same Stop and Error/error-handler behavior with the execution URL redacted.

Missing evidence: there is no separate screenshot showing the HTTP error-output branch reaching `Log Failure`.

## Limitations
The error workflow must be attached manually after import because n8n assigns workflow IDs per instance. Manual editor test runs do not always demonstrate the same behavior as production executions.

## Future Improvements
Add HTTP error-output-to-`Log Failure` evidence, add a real notification destination for the central alert, and persist incident records.
