# 05 - Smart Applicant Routing System

## Purpose
This workflow demonstrates deterministic routing with IF, Switch, fallback, and Merge nodes.

## Trigger
Manual Trigger: `When clicking 'Test workflow'`.

## Inputs
The workflow creates fictional applicant data: `applicant_name`, `email`, `experience_level`, and `automation_goal`.

## Main Steps
1. Check whether `experience_level` equals `beginner`.
2. Send beginner applicants through a Switch that reads `automation_goal`.
3. Route goals to business, ministry, personal, or fallback/manual review.
4. Send non-beginners directly to review.
5. Merge the routes and produce a final status/message.

## Logic
The IF node sends `beginner` records to the beginner path and other or blank values to review. The Switch checks whether the goal contains `business`, `ministry`, or `personal`; unmatched text goes to `Fallback Route`.

## External Tools
None.

## Error Handling
The fallback route handles unexpected goal text. Blank experience level is treated as non-beginner/review in the current implementation.

## Output
The final node returns `final_status` and `final_message`.

## Testing Evidence
The `screenshots/` folder contains:

- `01_full_workflow_canvas.png` - proves the full IF/Switch/Merge structure.
- `02_if_true_beginner_business_execution.png` - proves the beginner/business route.
- `03_if_false_review_path_execution.png` - proves the non-beginner review route.
- `04_switch_rules_configuration.png` - proves the named Switch rules for business, ministry, and personal.
- `05_review_path_additional_execution.png` - proves an additional review-path execution, despite the original vague filename.
- `06_blank_experience_review_path_test.png` - proves blank experience routes to review.
- `07_fallback_route_unexpected_goal_execution.png` - proves fallback behavior for unexpected goal text.
- `08_final_merged_output.png` - proves a final merged result was produced.
- `09_ministry_route_execution.png` - proves the ministry Switch route.
- `10_personal_route_execution.png` - proves the personal Switch route.

The current screenshot set proves both IF outcomes, all named Switch routes, fallback behavior, blank-experience review behavior, and final merged output.

## Limitations
Rules are simple string checks and depend on clean input. The workflow does not validate required fields before routing.

## Future Improvements
Add required-field guards and make final messages more specific for each route.
