# n8n Foundations Beginner Cohort - Master Portfolio Source Package

This directory is the single source package for Weeks 1-7 of the n8n Foundations Beginner Cohort portfolio examples.

## Included

- Seven project folders aligned to the weekly cohort builds.
- Working/sanitized n8n workflow exports.
- Week 6 main workflow plus `Cohort_Error_Handler.json`.
- Real execution screenshots organized in each `screenshots/` folder.
- Workflow diagrams preserved as supporting visuals only.
- Sample/test data, expected outputs, setup notes, and shared portfolio resources.
- `MASTER_PORTFOLIO_CONTENT.md` for reusable public-facing copy.
- `PORTFOLIO_AUDIT_REPORT.md` for evidence status, gaps, and decisions.
- `website/` for the data-driven static portfolio that can deploy to GitHub Pages, Cloudflare Pages, or Netlify.
- Deployment notes for the `TrainingJohnathan` GitHub account.

## Important Evidence Notes

Real screenshots are preserved exactly as evidence. Some are not public-ready:

- Week 3 contains screenshots with a non-example Gmail address.
- Week 6 retains one internal screenshot with a private n8n execution URL, plus a redacted replacement.
- Week 7 still needs a second AI run before claiming complete AI variation evidence.

Do not use workflow diagrams as execution evidence. They are reference visuals.

## Setup Notes

- Week 3: select a training Google Sheets credential and replace `REPLACE_WITH_SHEET_ID`.
- Week 6: import `Cohort_Error_Handler.json`, then attach it in the main workflow settings.
- Week 7: the captured model ID is `openrouter/free`; select a valid OpenRouter credential in n8n.

No API keys, OAuth secrets, passwords, or credential tokens are included in the source files.

## Data-Driven Website

The `website/` folder renders the portfolio from JSON data instead of hard-coded project sections. Project metadata lives in `website/content/projects/`, and `website/tools/build-project-index.mjs` generates `website/data/projects.json`.

Live GitHub Pages example: https://trainingjohnathan.github.io/n8n-foundations-beginner-portfolio/

This supports the webinar teaching point: the portfolio can itself become an automation.
