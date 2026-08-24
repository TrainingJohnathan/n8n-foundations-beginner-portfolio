# Setup Required

1. Create/select an OpenRouter credential in n8n. Never place the API key in a node field, screenshot, README, or exported example.
2. The captured working run used `openrouter/free`. If that model is unavailable in a future n8n/OpenRouter account, select a currently available model ID ending in `:free` and update the README.
3. Run only a few test items at a time.
4. Keep the structured output parser attached.
5. Confirm the Switch reads `{{ $json.output.category }}` in your n8n version.
6. If your node output shape differs, inspect the chain output and update only the Switch expression—do not remove the fallback.
7. Capture the exact model ID actually used in the finished portfolio README.
