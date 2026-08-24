# 06 - Resilient API Workflow and Error Handler

## Why this build matters

Samuel should not present automation as magic. This page shows that he understands failure: missing data, API problems, retry behavior, and the need for visible error review.

## Process before automation

A workflow or manual process fails, but the owner only notices later. Missing fields and API failures can create silent delays.

## Workflow after automation

1. Check whether required email data exists.
2. Stop deliberately when required data is missing.
3. Retry the weather API request when it fails temporarily.
4. Use error output for failed HTTP calls.
5. Attach a central error-handler workflow.

## Evidence

![Happy path complete run](../assets/week-06/screenshots/01_happy_path_complete_run.png)

![Error workflow attached settings](../assets/week-06/screenshots/03_error_workflow_attached_settings.png)

![Redacted handler output](../assets/week-06/screenshots/04_error_handler_stop_and_error_output_redacted.png)

Workflow exports:

- [Class_06_Error_Handling.json](../assets/week-06/workflows/Class_06_Error_Handling.json)
- [Cohort_Error_Handler.json](../assets/week-06/workflows/Cohort_Error_Handler.json)

## Test notes

- Confirmed happy path completes.
- Confirmed error-handler workflow is attached.
- Confirmed public evidence uses a redacted handler screenshot.

## Assumptions

- Missing contact data should block the workflow.
- Temporary API failure should be retried before review.
- Sensitive URLs should not be published in a portfolio.

## Limitations

- HTTP failure output reaching the Log Failure branch needs stronger public screenshot proof.
- The handler builds an alert preview but does not send a real notification.

## Next improvement

Persist incident records and capture the missing HTTP failure branch evidence.

