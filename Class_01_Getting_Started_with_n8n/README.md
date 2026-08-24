# 01 - Learner Profile & Confirmation Builder

## Purpose
This first workflow proves the learner can build, connect, run, inspect, save, and export a simple n8n workflow.

## Trigger
Manual Trigger: `When clicking 'Test workflow'`.

## Inputs
The workflow creates fictional learner data inside n8n: `learner_name`, `cohort`, `goal`, and `session_date`.

## Main Steps
1. Start the workflow manually.
2. Use `Create Learner Profile` to create the learner fields.
3. Use `Build Confirmation Message` to format a message from earlier workflow data.

## Logic
There is no branching in this beginner workflow. The learning focus is node order, connections, execution state, and input/output inspection.

## External Tools
None.

## Error Handling
No dedicated error handling is included yet.

## Output
The final node creates a `message` field: `Welcome Ama Mensah! Your goal is: Learn to build reliable business automations.`

## Testing Evidence
The `screenshots/` folder contains:

- `01_full_workflow_canvas.png` - proves the trigger and two Edit Fields nodes are connected.
- `02_learner_profile_output.png` - proves the learner profile fields were created.
- `03_confirmation_message_output.png` - proves the final message was generated from the earlier fields.

## Limitations
The workflow uses manual test data only. It does not receive outside input or send a notification.

## Future Improvements
Replace manual sample data with a real form/input trigger and keep the same inspection habit.
