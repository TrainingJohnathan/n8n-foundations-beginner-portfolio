# 01 - Profile Confirmation Workflow

## Why this build matters

This is a small workflow, but it shows the discipline Samuel wants in every automation: define the input, run the steps in order, inspect the output, and confirm that the result says what it should say.

## Process before automation

Someone writes profile notes manually. The format can change each time, and there may be no consistent confirmation message at the end.

## Workflow after automation

1. Start with a Manual Trigger.
2. Create structured learner profile fields.
3. Build a confirmation message from the profile data.
4. Inspect each node output before calling the workflow complete.

## Evidence

![Full workflow canvas](../assets/week-01/screenshots/01_full_workflow_canvas.png)

![Profile data output](../assets/week-01/screenshots/02_learner_profile_output.png)

![Confirmation message output](../assets/week-01/screenshots/03_confirmation_message_output.png)

Workflow export: [Class_01_Getting_Started_with_n8n.json](../assets/week-01/workflows/Class_01_Getting_Started_with_n8n.json)

## Test notes

- Confirmed the workflow connects from trigger to profile creation to final message.
- Confirmed the generated message uses earlier workflow data.
- Confirmed output can be inspected at each step.

## Assumptions

- The record is created from controlled test data.
- No external service is needed.
- The training names are fictional data.

## Limitations

- Manual input only.
- No form trigger, storage step, or notification step.
- No validation yet.

## Next improvement

Replace manual input with a form trigger and add a simple required-field check.

