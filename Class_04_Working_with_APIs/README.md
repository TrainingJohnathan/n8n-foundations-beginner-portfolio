# 04 - Live Weather Data Enrichment

## Purpose
This workflow demonstrates a direct HTTP GET request to a public API, then extracts nested values from the returned JSON.

## Trigger
Manual Trigger: `When clicking 'Test workflow'`.

## Inputs
The workflow creates fictional applicant/city data: `applicant_name`, `city`, `latitude`, and `longitude`.

## Main Steps
1. Create sample applicant and city fields.
2. Call Open-Meteo with latitude, longitude, and `current_weather=true`.
3. Inspect the JSON response.
4. Extract `current_weather.temperature` and `current_weather.windspeed`.
5. Create a readable weather summary.

## Logic
No branch logic is included in this project.

## External Tools
Open-Meteo public API: `https://api.open-meteo.com/v1/forecast`.

## Error Handling
The final workflow export uses the repaired Open-Meteo URL. A forced 404 screenshot is retained only as learning evidence that the URL was broken, inspected, and then restored.

## Output
The final output includes `temperature_c`, `windspeed`, and a summary such as `Ama Mensah is in Accra, where it is 24.2 degrees.`

## Testing Evidence
The `screenshots/` folder contains:

- `01_full_workflow_canvas.png` - proves the workflow structure.
- `02_successful_api_response_json.png` - proves a successful GET request and JSON response.
- `03_nested_weather_fields.png` - proves nested `current_weather` values exist in the response.
- `04_final_weather_summary_output.png` - proves extracted values were shaped into a clean result.
- `05_forced_404_learning_error.png` - documents a repaired learning failure, not the final workflow state.

## Limitations
Weather data is live and changes over time. The workflow is a training lookup, not a production weather service.

## Future Improvements
Add explicit failure routing and fallback messaging.
