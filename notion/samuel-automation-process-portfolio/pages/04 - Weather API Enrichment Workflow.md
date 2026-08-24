# 04 - Weather API Enrichment Workflow

## Why this build matters

Samuel teaches ICT, so this project is useful proof that he can work beyond app connectors. It shows a public API request, nested JSON inspection, and clean output shaping.

## Process before automation

Someone looks up outside information manually, then copies useful values into a note or message. The process is slow and easy to repeat inconsistently.

## Workflow after automation

1. Create sample applicant and city fields.
2. Send latitude and longitude to the Open-Meteo API.
3. Inspect nested JSON in the response.
4. Extract temperature and windspeed.
5. Build a readable weather summary.

## Evidence

![Full workflow canvas](../assets/week-04/screenshots/01_full_workflow_canvas.png)

![Successful API response](../assets/week-04/screenshots/02_successful_api_response_json.png)

![Nested weather fields](../assets/week-04/screenshots/03_nested_weather_fields.png)

![Final weather summary](../assets/week-04/screenshots/04_final_weather_summary_output.png)

![Forced 404 learning error](../assets/week-04/screenshots/05_forced_404_learning_error.png)

Workflow export: [Class_04_Working_with_APIs.json](../assets/week-04/workflows/Class_04_Working_with_APIs.json)

## Test notes

- Confirmed the API returns a successful response.
- Confirmed the useful fields are nested inside `current_weather`.
- Preserved a forced 404 as a repaired learning artifact.

## Assumptions

- Open-Meteo is available when the workflow runs.
- Weather values are live and may change.
- Coordinates are provided correctly.

## Limitations

- Failed API calls are not yet routed cleanly.
- No fallback message is sent to a reviewer.

## Next improvement

Add explicit failed-request routing and a human-readable fallback result.

