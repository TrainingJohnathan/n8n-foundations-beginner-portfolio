# 07 - AI Intake Summarizer and Classifier

## Why this build matters

This is where Samuel's teaching background matters. AI can help summarize messy written responses, but the output must still be structured, checked, and routed through visible logic.

## Process before automation

A reviewer reads long free-text responses and decides the category manually. This takes time, and different reviewers may summarize the same response differently.

## Workflow after automation

1. Create fictional applicant test data.
2. Send only the needed fields to the AI chain.
3. Ask for structured JSON with a summary and category.
4. Parse the output into a predictable shape.
5. Route the category through a Switch node.
6. Send unclear results to review.

## Evidence

![Full workflow canvas](../assets/week-07/screenshots/01_full_workflow_canvas.png)

![Prompt configuration](../assets/week-07/screenshots/02_ai_prompt_configuration_no_key.png)

![OpenRouter model ID](../assets/week-07/screenshots/03_openrouter_model_id_openrouter_free.png)

![Structured JSON output](../assets/week-07/screenshots/04_structured_json_output_ministry.png)

![Switch configuration](../assets/week-07/screenshots/05_switch_configuration_category_routes.png)

![Ministry route execution](../assets/week-07/screenshots/06_successful_ministry_route_execution.png)

![Unclear fallback output](../assets/week-07/screenshots/07_unclear_fallback_route_output.png)

![Personal route execution](../assets/week-07/screenshots/08_successful_personal_route_execution.png)

Workflow export: [Class_07_AI_Powered_Automation.json](../assets/week-07/workflows/Class_07_AI_Powered_Automation.json)

## Test notes

- Confirmed prompt setup does not expose an API key.
- Confirmed model selection is visible.
- Confirmed structured JSON output.
- Confirmed ministry, personal, and unclear routes.

## Assumptions

- AI is used for first-pass interpretation, not final unsupervised judgment.
- Allowed categories are business, ministry, personal, and unclear.
- The test data is fictional.

## Limitations

- AI wording can vary between runs.
- More repeated tests would make the evaluation stronger.

## Next improvement

Create a small evaluation table comparing expected categories to actual AI categories across repeated runs.

