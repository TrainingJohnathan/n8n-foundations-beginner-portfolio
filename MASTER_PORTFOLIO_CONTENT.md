# Master Portfolio Content

## Student Introduction

Ama Mensah is a fictional beginner automation builder with a degree in Data Analytics and a focused portfolio of practical n8n workflows. The work samples show steady skill growth: starting with simple workflow construction, then adding triggers, data shaping, app connections, API enrichment, branching logic, error handling, and AI-assisted classification.

The portfolio is intentionally beginner-level. It demonstrates that the learner can build small workflows, inspect data, test expected and failure paths, preserve real execution evidence, and explain limitations honestly.

Ama's personal background helps shape the site. Her Data Analytics degree gives her a natural interest in clean inputs, trustworthy outputs, and evidence-based decisions. Her love of hiking and photography gives the portfolio a more personal voice: observant, detail-oriented, and interested in the story behind the data.

## Portfolio Identity

Name: Ama Mensah
Role: n8n automation builder
Education: Degree in Data Analytics
Location: Accra, Ghana / Remote
Public demo email: ama.mensah@example.com
Availability: Part-time project support and workflow prototypes.
Best-fit work: intake forms, Google Sheets logging, API lookups, simple routing, AI-assisted summaries, and documented n8n prototypes.
Personal interests: Hiking and photography.

Portrait asset: `website/assets/profile/ama-mensah-portrait.png`
Portrait note: AI-generated professional portrait of the fictional student persona. Use as a demo asset only.

## Skills Demonstrated

- Building and connecting n8n nodes.
- Running workflows and inspecting input/output data.
- Using Manual and Form triggers.
- Normalizing fields and writing expressions.
- App integration with Google Sheets.
- HTTP GET requests with query parameters.
- Reading nested JSON and shaping final output.
- IF, Switch, Merge, fallback, and deterministic routing.
- Retry behavior, error-output handling, Stop and Error, and an attached Error Trigger workflow.
- OpenRouter AI model use with structured JSON output.
- Sanitized documentation and portfolio evidence habits.

## Project Summaries

### 01 - Profile Confirmation Workflow
Pain points addressed: inconsistent manual notes, unclear confirmation steps, and the need to prototype safely before connecting live tools.
A Manual Trigger starts a three-node workflow that creates profile fields and formats a confirmation message. This pattern could support simple internal requests, manual intake notes, or early prototypes before connecting a live form. Evidence shows the full canvas, created fields, and final message output.

### 02 - Client Intake Form Normalizer
Pain points addressed: awkward raw form labels, slow reviewer handoff, and inconsistent intake summaries.
A Form Trigger collects intake data, normalizes field names, and creates an expression-built summary. This pattern could support client inquiry forms, volunteer signups, event registrations, or lead qualification. Evidence shows the form, raw JSON input, normalized output, and two different summary runs.

### 03 - Google Sheets Intake Logger
Pain points addressed: manual spreadsheet entry, weak destination verification, and records trapped in one person's inbox.
A form intake is normalized, appended to Google Sheets, and read back into n8n. This pattern could support CRM-lite tracking, application logs, donation lists, or daily operations reports. Evidence proves the append, read-back inside n8n, and the row visible directly in Google Sheets. Some Google Sheets evidence contains a non-example address and is intentionally retained as a privacy teaching point.

### 04 - Weather API Enrichment Workflow
Pain points addressed: manual external lookups, hard-to-read API responses, and missing app-node coverage.
A Manual Trigger creates applicant/city data, calls the Open-Meteo API, inspects nested weather JSON, and outputs temperature, windspeed, and a readable weather summary. This pattern could support public data lookups, location context, field-work planning, or status updates from an external system. A forced 404 screenshot is preserved as repaired learning evidence.

### 05 - Applicant Routing Workflow
Pain points addressed: delayed manual sorting, lost unclear submissions, and untested branch logic.
Applicant data is routed with IF and Switch nodes into beginner, review, business, ministry, personal, or fallback paths, then merged into a final result. This pattern could support sales lead routing, support triage, ministry requests, or applicant review queues. Evidence proves IF true/false behavior, business, ministry, personal, fallback, blank-experience review behavior, and final output.

### 06 - Resilient API Workflow and Error Handler
Pain points addressed: silent workflow failures, temporary API errors, and unclear failure review.
The workflow guards against missing email, calls Open-Meteo with retry and error-output handling, logs lookup failures, and uses a separate `Cohort Error Handler` workflow. This pattern could support missing-field checks, failed API calls, safer prototypes, or workflows that need owner review. Evidence proves a happy path, Stop and Error/error-handler behavior, and attached handler settings. A redacted handler screenshot is included for safer public use; HTTP error-output-to-log-failure evidence is still recommended.

### 07 - AI Intake Summarizer and Classifier
Pain points addressed: long free-text submissions, inconsistent AI output, and unclear categories that still need human review.
The workflow sends minimum applicant data to OpenRouter, receives structured JSON with `summary` and `category`, and routes deterministically by category. This pattern could support intake summaries, message classification, review prep, or first-pass tagging. The captured model ID is `openrouter/free`. Evidence proves prompt setup, model selection, structured output, Switch configuration, ministry routing, personal routing, and unclear/fallback routing; a second AI run is still recommended.

## Reuse Guidance

Use this directory as the source package for future Google Sites, Notion, Canva, GitHub Pages, Cloudflare Pages, Netlify, or other portfolio builds. Use real screenshots only, keep diagrams labeled as diagrams, and do not publish screenshots marked `sensitive` until they are redacted or recaptured with fully fictional/example data.

## Advanced Free Portfolio Option

For the GitHub-backed version, use the `TrainingJohnathan` GitHub account as the source identity. The included `website/` folder is data-driven: project metadata lives in JSON files, and the public site renders project cards and detail pages from that data. GitHub Pages, Cloudflare Pages, and Netlify can rebuild automatically when the repository changes.
