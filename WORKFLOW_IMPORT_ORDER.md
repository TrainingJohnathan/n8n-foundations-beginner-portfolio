# Recommended Import / Setup Order

1. Class 01 — import and run immediately.
2. Class 02 — import, open the Form Trigger, run the test form.
3. Class 03 — configure the training Google Sheet and credential, then run/verify.
4. Class 04 — import and run the live API lookup.
5. Class 05 — import and edit the Applicant Data node for each test case.
6. Class 06 — import `Cohort_Error_Handler.json` first, then the main workflow, attach the error workflow manually, and run the failure tests.
7. Class 07 — configure OpenRouter credential and a currently available `:free` model, then run the supplied classification cases.

After every project, capture the screenshots specified in that project's `/screenshots/README.md`.
