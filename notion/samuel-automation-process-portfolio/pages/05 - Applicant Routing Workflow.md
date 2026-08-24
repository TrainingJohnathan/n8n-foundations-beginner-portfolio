# 05 - Applicant Routing Workflow

## Why this build matters

This is the strongest mathematics-style build. Samuel can show that he understands conditions, cases, edge behavior, and final convergence.

## Process before automation

A reviewer reads every submission and decides where it belongs. Clear cases may be delayed, and unclear cases may be handled inconsistently.

## Workflow after automation

1. Use IF logic to separate beginner and review paths.
2. Use Switch rules to route beginner goals by category.
3. Send unexpected goal text to fallback.
4. Send blank or unclear experience values to review.
5. Merge route results into a final output.

## Evidence

![Full workflow canvas](../assets/week-05/screenshots/01_full_workflow_canvas.png)

![IF true beginner business execution](../assets/week-05/screenshots/02_if_true_beginner_business_execution.png)

![IF false review execution](../assets/week-05/screenshots/03_if_false_review_path_execution.png)

![Switch rules configuration](../assets/week-05/screenshots/04_switch_rules_configuration.png)

![Additional review path execution](../assets/week-05/screenshots/05_review_path_additional_execution.png)

![Blank experience review path test](../assets/week-05/screenshots/06_blank_experience_review_path_test.png)

![Fallback route execution](../assets/week-05/screenshots/07_fallback_route_unexpected_goal_execution.png)

![Final merged output](../assets/week-05/screenshots/08_final_merged_output.png)

![Ministry route execution](../assets/week-05/screenshots/09_ministry_route_execution.png)

![Personal route execution](../assets/week-05/screenshots/10_personal_route_execution.png)

Workflow export: [Class_05_Logic_and_Branching.json](../assets/week-05/workflows/Class_05_Logic_and_Branching.json)

## Test notes

- Tested IF true and false.
- Tested business, ministry, and personal Switch routes.
- Tested blank experience and unexpected goal fallback.
- Confirmed final merged output.

## Assumptions

- Input categories are simple enough for string-based rules.
- Unclear inputs should go to review instead of being forced into a category.

## Limitations

- Rules depend on clean text.
- Route labels are embedded in the workflow instead of a separate lookup table.

## Next improvement

Move rules into a lookup table and add route-specific final messages.

