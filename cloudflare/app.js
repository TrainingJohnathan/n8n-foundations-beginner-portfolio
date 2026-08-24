const repoUrl = "https://github.com/TrainingJohnathan/n8n-foundations-beginner-portfolio";
const folders = {
  "week-01": "Class_01_Getting_Started_with_n8n",
  "week-02": "Class_02_Triggers_and_Data",
  "week-03": "Class_03_Connecting_Apps",
  "week-04": "Class_04_Working_with_APIs",
  "week-05": "Class_05_Logic_and_Branching",
  "week-06": "Class_06_Error_Handling",
  "week-07": "Class_07_AI_Powered_Automation"
};

const projects = [
  {
    id: "week-01",
    week: 1,
    title: "Profile Confirmation Workflow",
    shortTitle: "Profile Confirmation",
    category: "Foundation",
    status: "Complete",
    hero: "assets/projects/week-01/screenshots/01_full_workflow_canvas.png",
    subtitle: "A first clean workflow: create structured learner data, inspect each step, and return a confirmation message.",
    kofiAngle: "In mathematics class, an answer needs working, not just a final number. This first build is small, but it proves the same habit: define the record, follow the steps, and confirm the result.",
    problem: "Manual profile notes are easy to format differently every time. Even a tiny workflow needs a clear output so someone can trust that the run completed.",
    build: [
      "Started with a Manual Trigger so the workflow could be tested safely.",
      "Created learner profile fields in an Edit Fields node.",
      "Used the earlier data to build a final confirmation message."
    ],
    testEvidence: [
      "Full canvas screenshot shows the connected workflow.",
      "Profile output screenshot shows the created fields.",
      "Confirmation screenshot proves the final message was generated."
    ],
    proves: ["Manual Trigger", "Edit Fields", "Node output inspection", "Workflow export"],
    inputs: ["learner_name", "cohort", "goal", "session_date"],
    output: "A confirmation message built from structured learner profile data.",
    limitations: "Manual data only. No live trigger, storage, or notification step yet.",
    next: "Replace manual input with a form or webhook trigger and log the result.",
    downloads: [{ label: "Download workflow JSON", path: "assets/projects/week-01/workflows/Class_01_Getting_Started_with_n8n.json" }],
    screenshots: [
      ["Full workflow canvas", "assets/projects/week-01/screenshots/01_full_workflow_canvas.png"],
      ["Profile data output", "assets/projects/week-01/screenshots/02_learner_profile_output.png"],
      ["Confirmation message output", "assets/projects/week-01/screenshots/03_confirmation_message_output.png"]
    ]
  },
  {
    id: "week-02",
    week: 2,
    title: "Client Intake Form Normalizer",
    shortTitle: "Intake Normalizer",
    category: "Data Cleanup",
    status: "Complete",
    hero: "assets/projects/week-02/screenshots/04_normalized_fields_output.png",
    subtitle: "A form workflow that turns raw submission labels into cleaner fields and a readable intake summary.",
    kofiAngle: "Student records, assessment notes, and ICT lab forms get messy quickly when every person writes them differently. I treated form data like a math problem: clean the variables first, then use them with confidence.",
    problem: "Raw form labels are awkward to reuse, and reviewers waste time reading submissions in the shape the form happened to send them.",
    build: [
      "Captured fictional training submissions through an n8n Form Trigger.",
      "Renamed incoming labels into stable workflow fields.",
      "Created a readable summary that could be sent to a human reviewer or downstream system."
    ],
    testEvidence: [
      "Form page screenshot shows the input surface.",
      "Raw JSON screenshot shows the trigger payload.",
      "Normalized output and two summary runs prove the transformation works with more than one submission."
    ],
    proves: ["Form Trigger", "Expression use", "Field normalization", "Multi-run testing"],
    inputs: ["Name", "Email", "Experience Level", "Automation Goal"],
    output: "Clean normalized fields plus a short summary of the applicant request.",
    limitations: "The workflow does not store submissions permanently.",
    next: "Add required-field validation before the summary is created.",
    downloads: [{ label: "Download workflow JSON", path: "assets/projects/week-02/workflows/Class_02_Triggers_and_Data.json" }],
    screenshots: [
      ["Full workflow canvas", "assets/projects/week-02/screenshots/01_full_workflow_canvas.png"],
      ["Form trigger page", "assets/projects/week-02/screenshots/02_form_trigger_page.png"],
      ["Raw trigger JSON output", "assets/projects/week-02/screenshots/03_form_trigger_json_output.png"],
      ["Normalized fields output", "assets/projects/week-02/screenshots/04_normalized_fields_output.png"],
      ["Summary output, run 1", "assets/projects/week-02/screenshots/05_intake_summary_output_run_1.png"],
      ["Summary output, run 2", "assets/projects/week-02/screenshots/06_intake_summary_output_run_2.png"]
    ]
  },
  {
    id: "week-03",
    week: 3,
    title: "Google Sheets Intake Logger",
    shortTitle: "Sheets Logger",
    category: "App Integration",
    status: "Complete with privacy note",
    hero: "assets/projects/week-03/screenshots/01_full_workflow_canvas.png",
    subtitle: "An intake workflow that sends cleaned records to Google Sheets and verifies the destination mapping.",
    kofiAngle: "A class register only helps when the record reaches the shared place where other people can use it. This workflow shows the same idea for intake data: clean it, then log it where the team works.",
    problem: "Teams often copy form submissions into spreadsheets by hand. That creates delays, typos, and no clear proof that the shared tracker was updated.",
    build: [
      "Mapped normalized intake fields to a Google Sheets row.",
      "Appended the record into a training sheet.",
      "Checked the mapping and reusable export so the workflow can be imported with placeholder credentials."
    ],
    testEvidence: [
      "Canvas screenshot shows the end-to-end integration path.",
      "Mapping screenshot shows how fields are assigned to sheet columns.",
      "Some destination screenshots are deliberately not published in this Cloudflare version because they are useful privacy teaching artifacts."
    ],
    proves: ["Google Sheets node", "Credential-aware export", "Append Row mapping", "Destination verification discipline"],
    inputs: ["Name", "Email", "Experience Level", "Automation Goal"],
    output: "A structured intake record prepared for a shared spreadsheet.",
    limitations: "The reusable export needs a Google credential and replacement sheet ID after import. Public proof is intentionally selective.",
    next: "Recapture fully redacted destination screenshots for a cleaner public evidence set.",
    downloads: [{ label: "Download workflow JSON", path: "assets/projects/week-03/workflows/Class_03_Connecting_Apps.json" }],
    screenshots: [
      ["Full workflow canvas", "assets/projects/week-03/screenshots/01_full_workflow_canvas.png"],
      ["Google Sheets mapping", "assets/projects/week-03/screenshots/02_google_sheets_mapping.png"]
    ],
    note: "The shared training repo preserves additional Week 3 screenshots as teaching material. Kofi's public Cloudflare version keeps the safer screenshots visible and calls out the limitation."
  },
  {
    id: "week-04",
    week: 4,
    title: "Weather API Enrichment Workflow",
    shortTitle: "API Enrichment",
    category: "API",
    status: "Complete",
    hero: "assets/projects/week-04/screenshots/04_final_weather_summary_output.png",
    subtitle: "A public API workflow that calls Open-Meteo, reads nested JSON, and creates a clean weather result.",
    kofiAngle: "Teaching ICT means showing students that useful answers often come from outside systems. This project shows I can call a public API, inspect the response, and turn raw data into a cleaner result.",
    problem: "Useful context often lives behind APIs. Raw API responses are too noisy for an operations workflow unless the useful fields are extracted.",
    build: [
      "Created sample applicant and city fields.",
      "Sent latitude and longitude to the Open-Meteo API.",
      "Inspected nested response data and extracted temperature and windspeed.",
      "Kept the repaired 404 evidence as a learning artifact."
    ],
    testEvidence: [
      "API response screenshot proves the HTTP request returned data.",
      "Nested-field screenshot shows where the useful values came from.",
      "Final output screenshot shows a cleaner result for downstream use.",
      "Forced 404 screenshot shows a failure mode that was corrected."
    ],
    proves: ["HTTP Request", "GET query parameters", "Nested JSON inspection", "API failure learning"],
    inputs: ["applicant_name", "city", "latitude", "longitude"],
    output: "Temperature, windspeed, and a short weather summary.",
    limitations: "Weather data is live and changes over time.",
    next: "Add explicit failed-request routing and fallback messaging.",
    downloads: [{ label: "Download workflow JSON", path: "assets/projects/week-04/workflows/Class_04_Working_with_APIs.json" }],
    screenshots: [
      ["Full workflow canvas", "assets/projects/week-04/screenshots/01_full_workflow_canvas.png"],
      ["Successful API response JSON", "assets/projects/week-04/screenshots/02_successful_api_response_json.png"],
      ["Nested weather fields", "assets/projects/week-04/screenshots/03_nested_weather_fields.png"],
      ["Final weather summary", "assets/projects/week-04/screenshots/04_final_weather_summary_output.png"],
      ["Forced 404 learning error", "assets/projects/week-04/screenshots/05_forced_404_learning_error.png"]
    ]
  },
  {
    id: "week-05",
    week: 5,
    title: "Applicant Routing Workflow",
    shortTitle: "Routing Workflow",
    category: "Branching",
    status: "Complete",
    hero: "assets/projects/week-05/screenshots/01_full_workflow_canvas.png",
    subtitle: "A rule-based routing workflow with IF paths, Switch routes, fallback behavior, and merged output.",
    kofiAngle: "This is the project that feels most like marking work with clear rules. Every submission needs a path, unclear answers need a review lane, and the final status has to explain the decision.",
    problem: "Incoming requests get delayed when every item needs manual sorting. Worse, unclear submissions can disappear if there is no fallback route.",
    build: [
      "Used an IF node to separate beginners from non-beginners.",
      "Used a Switch node to route beginner goals by category.",
      "Added fallback handling for unexpected goal text.",
      "Merged route outputs into a final status and message."
    ],
    testEvidence: [
      "Screenshots prove IF true and false behavior.",
      "Switch configuration and route outputs show the named paths.",
      "Blank experience and unexpected-goal tests show the review and fallback lanes.",
      "Final merged output proves the routes converge."
    ],
    proves: ["IF logic", "Switch routing", "Fallback design", "Branch testing", "Merge"],
    inputs: ["applicant_name", "email", "experience_level", "automation_goal"],
    output: "final_status and final_message fields that explain the chosen path.",
    limitations: "Rules are simple string checks and depend on clean input.",
    next: "Move routing phrases into a clearer lookup table and add required-field guards.",
    downloads: [{ label: "Download workflow JSON", path: "assets/projects/week-05/workflows/Class_05_Logic_and_Branching.json" }],
    screenshots: [
      ["Full workflow canvas", "assets/projects/week-05/screenshots/01_full_workflow_canvas.png"],
      ["IF true beginner/business execution", "assets/projects/week-05/screenshots/02_if_true_beginner_business_execution.png"],
      ["IF false review execution", "assets/projects/week-05/screenshots/03_if_false_review_path_execution.png"],
      ["Switch rules configuration", "assets/projects/week-05/screenshots/04_switch_rules_configuration.png"],
      ["Additional review path execution", "assets/projects/week-05/screenshots/05_review_path_additional_execution.png"],
      ["Blank experience review path test", "assets/projects/week-05/screenshots/06_blank_experience_review_path_test.png"],
      ["Fallback route execution", "assets/projects/week-05/screenshots/07_fallback_route_unexpected_goal_execution.png"],
      ["Final merged output", "assets/projects/week-05/screenshots/08_final_merged_output.png"],
      ["Ministry route execution", "assets/projects/week-05/screenshots/09_ministry_route_execution.png"],
      ["Personal route execution", "assets/projects/week-05/screenshots/10_personal_route_execution.png"]
    ]
  },
  {
    id: "week-06",
    week: 6,
    title: "Resilient API Workflow and Error Handler",
    shortTitle: "Error Handling",
    category: "Reliability",
    status: "Complete with one proof gap",
    hero: "assets/projects/week-06/screenshots/04_error_handler_stop_and_error_output_redacted.png",
    subtitle: "A workflow that plans for missing data and API failure with retries, error outputs, Stop and Error, and a central handler.",
    kofiAngle: "Delivery work teaches you to plan for bad addresses, traffic, and failed handoffs. A workflow needs the same mindset: the happy path is not the whole job.",
    problem: "Workflows can fail silently when required fields are missing or an outside service is unavailable. Someone needs to know what failed and why.",
    build: [
      "Added a missing-email guard.",
      "Used Stop and Error for a deliberate failure when required data is absent.",
      "Enabled retry behavior for the weather API request.",
      "Attached a separate error-handler workflow."
    ],
    testEvidence: [
      "Happy path screenshot proves a normal run still completes.",
      "Settings screenshot proves the error workflow is attached.",
      "Redacted handler output shows the public-safe error evidence.",
      "The case study names the remaining evidence gap instead of hiding it."
    ],
    proves: ["Retry On Fail", "Continue using error output", "Stop and Error", "Error Trigger", "Redaction judgment"],
    inputs: ["applicant_name", "email", "city", "latitude", "longitude"],
    output: "A normal result, a deliberate missing-email failure, or a handler alert preview.",
    limitations: "A screenshot of HTTP error output reaching the Log Failure branch would make the evidence set stronger.",
    next: "Persist incident records and capture the missing HTTP failure proof.",
    downloads: [
      { label: "Download main workflow JSON", path: "assets/projects/week-06/workflows/Class_06_Error_Handling.json" },
      { label: "Download handler JSON", path: "assets/projects/week-06/workflows/Cohort_Error_Handler.json" }
    ],
    screenshots: [
      ["Happy path complete run", "assets/projects/week-06/screenshots/01_happy_path_complete_run.png"],
      ["Error workflow attached settings", "assets/projects/week-06/screenshots/03_error_workflow_attached_settings.png"],
      ["Redacted handler output", "assets/projects/week-06/screenshots/04_error_handler_stop_and_error_output_redacted.png"]
    ],
    note: "The unredacted handler screenshot is not published in this version. That omission is deliberate and is part of the security/privacy teaching point."
  },
  {
    id: "week-07",
    week: 7,
    title: "AI Intake Summarizer and Classifier",
    shortTitle: "AI Classifier",
    category: "AI",
    status: "Complete with repeat-test recommendation",
    hero: "assets/projects/week-07/screenshots/04_structured_json_output_ministry.png",
    subtitle: "An AI-assisted intake workflow that returns structured JSON and routes results through deterministic n8n logic.",
    kofiAngle: "AI can summarize a messy answer, but a teacher still needs to see how the conclusion was reached. This workflow uses AI for the first read, then keeps the final route visible in n8n.",
    problem: "Long free-text submissions take time to interpret. AI can help, but only if the output is structured and the final decision is inspectable.",
    build: [
      "Sent only the needed fictional training fields to the AI chain.",
      "Prompted for a summary and category in structured JSON.",
      "Used a structured output parser to constrain the response shape.",
      "Routed category output through a Switch node with fallback handling."
    ],
    testEvidence: [
      "Prompt and model screenshots show the AI setup.",
      "Structured JSON output proves the parser shape.",
      "Switch configuration shows deterministic routing after the AI step.",
      "Ministry, personal, and unclear screenshots prove multiple route outcomes."
    ],
    proves: ["OpenRouter", "Prompt design", "Structured parser", "Switch routing", "Fallback for unclear output"],
    inputs: ["applicant_name", "experience_level", "automation_goal"],
    output: "A structured summary/category object and a visible review route.",
    limitations: "AI wording and classification can vary between runs.",
    next: "Run repeated evaluations and compare actual categories to expected categories.",
    downloads: [{ label: "Download workflow JSON", path: "assets/projects/week-07/workflows/Class_07_AI_Powered_Automation.json" }],
    screenshots: [
      ["Full workflow canvas", "assets/projects/week-07/screenshots/01_full_workflow_canvas.png"],
      ["Prompt configuration", "assets/projects/week-07/screenshots/02_ai_prompt_configuration_no_key.png"],
      ["OpenRouter model ID", "assets/projects/week-07/screenshots/03_openrouter_model_id_openrouter_free.png"],
      ["Structured JSON output", "assets/projects/week-07/screenshots/04_structured_json_output_ministry.png"],
      ["Switch configuration", "assets/projects/week-07/screenshots/05_switch_configuration_category_routes.png"],
      ["Ministry route execution", "assets/projects/week-07/screenshots/06_successful_ministry_route_execution.png"],
      ["Unclear fallback output", "assets/projects/week-07/screenshots/07_unclear_fallback_route_output.png"],
      ["Personal route execution", "assets/projects/week-07/screenshots/08_successful_personal_route_execution.png"]
    ]
  }
];

const app = document.querySelector("#app");

window.addEventListener("hashchange", renderRoute);
renderRoute();

function renderRoute() {
  const hash = window.location.hash.replace("#", "");
  const match = hash.match(/^case-study\/(.+)$/);
  if (match) {
    const project = projects.find((item) => item.id === match[1]);
    if (project) {
      renderCaseStudy(project);
      return;
    }
  }
  renderHome(hash);
}

function renderHome(targetId = "") {
  app.innerHTML = `
    <section class="hero" id="route-board">
      <div class="hero-copy">
        <p class="eyebrow">Kofi Addo / n8n automation evidence</p>
        <h1><span class="sr-only">Show the work behind the workflow.</span><span aria-hidden="true">Show the <span class="word-cycle"><span>work</span><span>logic</span><span>record</span><span>proof</span></span> behind the workflow.</span></h1>
        <div class="beat-line" aria-hidden="true">
          <span>problem</span><i></i><span>logic</span><i></i><span>proof</span><i></i><span>fix</span>
        </div>
        <p class="lede">I teach SHS mathematics and elective ICT at a private school in Accra. I build automations the same way I teach problem solving: define the variables, show the steps, test the answer, and leave proof that someone else can inspect.</p>
        <div class="hero-actions">
          <a class="button primary" href="#case-studies">Trace the builds</a>
          <a class="button" href="${repoUrl}" target="_blank" rel="noreferrer">GitHub evidence repo</a>
        </div>
      </div>
      <div class="signal-console" aria-label="Portfolio proof console">
        <div class="console-top">
          <span>Live proof board</span>
          <strong>7 case studies ready</strong>
        </div>
        <div class="signal-stage" aria-label="Animated evidence preview">
          <figure class="signal-card active">
            <img src="assets/projects/week-05/screenshots/01_full_workflow_canvas.png" alt="Applicant routing workflow canvas">
            <figcaption><span>Route trace</span> Branches, fallback, merged output.</figcaption>
          </figure>
          <figure class="signal-card">
            <img src="assets/projects/week-02/screenshots/04_normalized_fields_output.png" alt="Normalized intake output">
            <figcaption><span>Record clean</span> Raw form fields become reusable data.</figcaption>
          </figure>
          <figure class="signal-card">
            <img src="assets/projects/week-06/screenshots/04_error_handler_stop_and_error_output_redacted.png" alt="Redacted error handler output">
            <figcaption><span>Failure proof</span> Redacted handler output, not hidden.</figcaption>
          </figure>
          <figure class="signal-card">
            <img src="assets/projects/week-07/screenshots/04_structured_json_output_ministry.png" alt="Structured AI output">
            <figcaption><span>AI handoff</span> Structured JSON before routing.</figcaption>
          </figure>
        </div>
        <div class="console-grid">
          <figure>
            <img src="assets/projects/week-04/screenshots/04_final_weather_summary_output.png" alt="Weather API output">
            <figcaption>API output</figcaption>
          </figure>
          <figure>
            <img src="assets/projects/week-07/screenshots/07_unclear_fallback_route_output.png" alt="AI fallback output">
            <figcaption>AI fallback</figcaption>
          </figure>
        </div>
        <div class="kofi-chip">
          <img src="assets/profile/kofi-addo-portrait.png" alt="Portrait of Kofi Addo">
          <p><strong>Kofi Addo</strong><span>Private-school SHS mathematics and elective ICT teacher in Accra, building education-tech tools and clean data workflows after hours.</span></p>
        </div>
      </div>
    </section>

    <section class="proof-strip" aria-label="Evidence summary">
      <div><strong>7</strong><span>case studies</span></div>
      <div><strong>${projects.reduce((sum, project) => sum + project.screenshots.length, 0)}</strong><span>public screenshots</span></div>
      <div><strong>8</strong><span>workflow exports</span></div>
      <div><strong>0</strong><span>secrets required</span></div>
    </section>

    <section class="straight-answer">
      <p class="eyebrow">Give it to me straight</p>
      <h2>Can Kofi actually build?</h2>
      <p>Open a case study. You will see the problem, the logic through n8n, the evidence screenshots, the workflow export, the limitation, and the next fix. Same training source as Ama's portfolio. Different builder. Different story.</p>
    </section>

    <section class="answer-bands" aria-label="Portfolio proof themes">
      ${answerBand("When records are messy", "He cleans the variables before using them.", "The intake projects show form payloads, normalized fields, spreadsheet mapping, and reusable workflow exports.", "assets/projects/week-02/screenshots/04_normalized_fields_output.png", "Normalized intake output")}
      ${answerBand("When the logic branches", "He tests the cases, including the awkward ones.", "The routing workflow proves IF paths, Switch routes, fallback behavior, blank input review, and final merged output.", "assets/projects/week-05/screenshots/08_final_merged_output.png", "Final merged routing output")}
      ${answerBand("When the answer fails", "He keeps the error visible enough to learn from.", "The reliability case study shows retry setup, an attached error handler, redacted proof, and the remaining evidence gap.", "assets/projects/week-06/screenshots/04_error_handler_stop_and_error_output_redacted.png", "Redacted handler output")}
      ${answerBand("When AI interprets text", "He makes the result structured and checkable.", "The AI classifier uses structured JSON and deterministic Switch routing so the final category is not a mystery.", "assets/projects/week-07/screenshots/04_structured_json_output_ministry.png", "Structured AI output")}
    </section>

    <section class="case-index" id="case-studies">
      <div class="section-heading carousel-heading">
        <div>
          <p class="eyebrow">Case studies</p>
          <h2>Seven builds. Every one has a trail.</h2>
        </div>
        <div class="carousel-controls" aria-label="Case study carousel controls">
          <button class="carousel-button" type="button" data-carousel-prev aria-label="Previous case study">&lt;</button>
          <span class="carousel-count" data-carousel-count aria-live="polite">1 / ${projects.length}</span>
          <button class="carousel-button" type="button" data-carousel-next aria-label="Next case study">&gt;</button>
        </div>
      </div>
      <div class="case-carousel-shell">
        <div class="case-orbit" data-case-orbit tabindex="0" aria-label="Seven case studies revolving carousel">
          ${projects.map(caseCard).join("")}
        </div>
        <div class="case-track-line" aria-hidden="true">
          ${projects.map((project, index) => `<span class="${index === 0 ? "active" : ""}" data-carousel-dot>${String(project.week).padStart(2, "0")}</span>`).join("")}
        </div>
      </div>
    </section>

    <section class="proof-system" id="proof-system">
      <div class="section-heading">
        <p class="eyebrow">Proof chain</p>
        <h2>What Kofi checks before calling a workflow done.</h2>
      </div>
      <div class="system-track">
        ${systemStep("01", "Problem", "What needs to be cleaned, calculated, routed, or explained.")}
        ${systemStep("02", "Logic", "Which steps the workflow takes and why those steps make sense.")}
        ${systemStep("03", "Proof", "Screenshots, outputs, branch checks, and downloadable JSON.")}
        ${systemStep("04", "Fix", "The limitation or next improvement before production use.")}
      </div>
    </section>

    <section class="contact" id="contact">
      <img src="assets/profile/kofi-addo-portrait.png" alt="">
      <div>
        <p class="eyebrow">Contact</p>
        <h2>Kofi Addo</h2>
        <p>Private-school SHS mathematics and elective ICT teacher in Accra, building automation and junior developer skills after hours. I like workflows that make messy records clean, logic visible, and results easy for another person to check.</p>
        <div class="hero-actions">
          <a class="button primary" href="mailto:kofi.addo@example.com">Contact Kofi</a>
          <a class="button" href="#case-studies">Review case studies</a>
        </div>
      </div>
    </section>
  `;

  initCaseCarousel();

  if (targetId && document.getElementById(targetId)) {
    requestAnimationFrame(() => document.getElementById(targetId).scrollIntoView({ block: "start" }));
  }
}

function renderCaseStudy(project) {
  app.innerHTML = `
    <article class="case-study">
      <a class="back-link" href="#case-studies">Back to case studies</a>
      <header class="case-hero">
        <div>
          <p class="eyebrow">Case Study ${String(project.week).padStart(2, "0")} / ${escapeHtml(project.category)}</p>
          <h1>${escapeHtml(project.title)}</h1>
          <p class="lede">${escapeHtml(project.subtitle)}</p>
          <div class="hero-actions">
            ${project.downloads.map((item) => `<a class="button primary" href="${item.path}" download>${escapeHtml(item.label)}</a>`).join("")}
            <a class="button" href="${repoUrl}/tree/main/${folders[project.id]}" target="_blank" rel="noreferrer">GitHub folder</a>
          </div>
        </div>
        <figure>
          <img src="${project.hero}" alt="${escapeHtml(project.title)} evidence screenshot">
          <figcaption>${escapeHtml(project.screenshots[0][0])}</figcaption>
        </figure>
      </header>

      <section class="case-stats" aria-label="Case study facts">
        <div><span>Status</span><strong>${escapeHtml(project.status)}</strong></div>
        <div><span>Evidence</span><strong>${project.screenshots.length} screenshots</strong></div>
        <div><span>Export</span><strong>${project.downloads.length} JSON file${project.downloads.length > 1 ? "s" : ""}</strong></div>
      </section>

      <section class="angle-note">
        <p class="eyebrow">Kofi's angle</p>
        <p>${escapeHtml(project.kofiAngle)}</p>
      </section>

      <section class="case-layout">
        <div class="main-proof">
          ${detailBlock("Problem", project.problem)}
          ${detailList("Build Route", project.build)}
          ${detailList("Testing Evidence", project.testEvidence)}
          ${detailBlock("Output", project.output)}
          ${detailBlock("Limitations", project.limitations)}
          ${detailBlock("Next Improvement", project.next)}
          ${project.note ? `<section class="note"><p>${escapeHtml(project.note)}</p></section>` : ""}
        </div>
        <aside class="side-proof">
          ${detailList("Inputs", project.inputs)}
          ${detailList("Proves", project.proves)}
          <section class="download-box">
            <h2>Workflow files</h2>
            <p>Download the n8n export, or open the matching source folder for README, test data, diagrams, and supporting files.</p>
            ${project.downloads.map((item) => `<a class="button primary" href="${item.path}" download>${escapeHtml(item.label)}</a>`).join("")}
            <a class="button" href="${repoUrl}/tree/main/${folders[project.id]}" target="_blank" rel="noreferrer">Open GitHub folder</a>
          </section>
        </aside>
      </section>

      <section class="gallery-section">
        <div class="section-heading">
          <p class="eyebrow">Evidence gallery</p>
          <h2>Execution screenshots</h2>
        </div>
        <div class="gallery">
          ${project.screenshots.map(([label, path]) => `
            <figure>
              <a href="${path}" target="_blank" rel="noreferrer"><img src="${path}" alt="${escapeHtml(label)}"></a>
              <figcaption>${escapeHtml(label)}</figcaption>
            </figure>
          `).join("")}
        </div>
      </section>
    </article>
  `;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function caseCard(project) {
  return `
    <article class="case-card">
      <a href="#case-study/${project.id}">
        <img src="${project.hero}" alt="${escapeHtml(project.title)} screenshot">
        <div class="case-card-copy">
          <p class="eyebrow">Week ${String(project.week).padStart(2, "0")} / ${escapeHtml(project.category)}</p>
          <h3>${escapeHtml(project.shortTitle)}</h3>
          <p>${escapeHtml(project.subtitle)}</p>
          <span>Open case study</span>
        </div>
      </a>
    </article>
  `;
}

function initCaseCarousel() {
  const orbit = document.querySelector("[data-case-orbit]");
  const prev = document.querySelector("[data-carousel-prev]");
  const next = document.querySelector("[data-carousel-next]");
  const count = document.querySelector("[data-carousel-count]");
  const dots = [...document.querySelectorAll("[data-carousel-dot]")];
  const cards = [...document.querySelectorAll(".case-card")];
  let activeIndex = 0;
  let touchStartX = 0;

  if (!orbit || !prev || !next || !count || cards.length === 0) return;

  const update = () => {
    count.textContent = `${activeIndex + 1} / ${cards.length}`;
    cards.forEach((card, index) => {
      const offset = ((index - activeIndex + cards.length) % cards.length);
      const slot = offset === 0 ? "active" : offset === 1 ? "next" : offset === 2 ? "far-next" : offset === cards.length - 1 ? "prev" : offset === cards.length - 2 ? "far-prev" : "hidden";
      card.dataset.slot = slot;
      card.setAttribute("aria-hidden", slot === "hidden" ? "true" : "false");
      card.querySelector("a").tabIndex = slot === "active" ? 0 : -1;
    });
    dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === activeIndex));
  };

  const move = (direction) => {
    activeIndex = (activeIndex + direction + cards.length) % cards.length;
    update();
  };

  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  orbit.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
  orbit.addEventListener("pointerdown", (event) => {
    touchStartX = event.clientX;
  });
  orbit.addEventListener("pointerup", (event) => {
    const delta = event.clientX - touchStartX;
    if (Math.abs(delta) > 40) move(delta > 0 ? -1 : 1);
  });
  update();
}

function answerBand(title, headline, body, image, alt) {
  return `
    <article class="answer-band">
      <div>
        <p class="eyebrow">${title}</p>
        <h3>${headline}</h3>
        <p>${body}</p>
      </div>
      <figure>
        <img src="${image}" alt="${alt}">
        <figcaption>${alt}</figcaption>
      </figure>
    </article>
  `;
}

function systemStep(number, title, body) {
  return `
    <article>
      <span>${number}</span>
      <h3>${title}</h3>
      <p>${body}</p>
    </article>
  `;
}

function detailBlock(title, value) {
  return `
    <section class="detail-block">
      <h2>${title}</h2>
      <p>${escapeHtml(value)}</p>
    </section>
  `;
}

function detailList(title, values) {
  return `
    <section class="detail-block">
      <h2>${title}</h2>
      <ul>${values.map((value) => `<li>${escapeHtml(value)}</li>`).join("")}</ul>
    </section>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
