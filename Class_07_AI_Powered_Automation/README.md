# 07 - AI-Powered Application Summarizer & Classifier

## Purpose
This workflow uses AI to summarize messy applicant goal text while keeping deterministic routing in n8n.

## Trigger
Manual Trigger: `When clicking 'Test workflow'`.

## Inputs
The workflow creates fictional applicant data: `applicant_name`, `experience_level`, and `automation_goal`.

## Main Steps
1. Create the applicant fields.
2. Send only the minimum needed fields to the AI chain.
3. Ask the model for a short summary and one category.
4. Parse the response with a structured JSON schema.
5. Route on `output.category` with a Switch node.

## Logic
Allowed categories are `business`, `ministry`, `personal`, and `unclear`. The Switch has named routes for business, ministry, and personal; fallback/unclear goes to manual review.

## External Tools
OpenRouter through n8n's OpenRouter Chat Model node. The actual model ID shown in the execution evidence is `openrouter/free`. The credential remains stored in n8n and is not included in the export.

## Error Handling
The OpenRouter Chat Model retries twice with a 5000 ms wait. The structured parser limits the expected fields to `summary` and `category`. Unexpected categories should use fallback/manual review.

## Output
The AI chain returns structured JSON containing `summary` and `category`, then the workflow routes based on the category.

## Testing Evidence
The `screenshots/` folder contains:

- `01_full_workflow_canvas.png` - proves the AI chain, model, parser, and routing structure.
- `02_ai_prompt_configuration_no_key.png` - proves the prompt uses workflow expressions and does not show an API key.
- `03_openrouter_model_id_openrouter_free.png` - proves the actual model ID used was `openrouter/free`.
- `04_structured_json_output_ministry.png` - proves structured output with `summary` and `category`.
- `05_switch_configuration_category_routes.png` - proves deterministic routing rules read `output.category`.
- `06_successful_ministry_route_execution.png` - proves one successful named category route.
- `07_unclear_fallback_route_output.png` - proves nonsense goal text can be classified as `unclear` and sent to manual review.
- `08_successful_personal_route_execution.png` - proves the personal category route.

Missing evidence: the current screenshots do not prove two AI runs or a business route execution. The fallback/unclear and personal routes are now evidenced.

## Limitations
LLM wording and classification can vary. Free model availability and rate limits can change.

## Future Improvements
Add a second AI run, a business route screenshot if full route coverage is desired, and simple evaluation notes comparing expected and actual categories.
