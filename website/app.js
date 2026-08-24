const app = document.querySelector("#app");
const cardTemplate = document.querySelector("#project-card-template");

const data = await fetch("data/projects.json").then((response) => {
  if (!response.ok) throw new Error("Could not load project data.");
  return response.json();
});

const projects = data.projects;
const homeSectionIds = new Set(["home", "projects", "capabilities", "evidence", "work-with-me"]);
const githubRepoUrl = "https://github.com/TrainingJohnathan/n8n-foundations-beginner-portfolio";
const githubProjectFolders = {
  "week-01": "Class_01_Getting_Started_with_n8n",
  "week-02": "Class_02_Triggers_and_Data",
  "week-03": "Class_03_Connecting_Apps",
  "week-04": "Class_04_Working_with_APIs",
  "week-05": "Class_05_Logic_and_Branching",
  "week-06": "Class_06_Error_Handling",
  "week-07": "Class_07_AI_Powered_Automation"
};

window.addEventListener("hashchange", renderRoute);
renderRoute();

function renderRoute() {
  const hash = window.location.hash.replace("#", "");
  const match = hash.match(/^project\/(.+)$/);

  if (match) {
    const project = projects.find((item) => item.id === match[1]);
    if (project) {
      renderProject(project);
      return;
    }
  }

  renderHome(homeSectionIds.has(hash) ? hash : "");
}

function renderHome(targetId = "") {
  app.innerHTML = `
    <section class="hero" id="home">
      <div class="hero-copy">
        <p class="eyebrow">n8n automation builder</p>
        <h1>I build practical automations for everyday operations.</h1>
        <p class="lede">I bring a Data Analytics background to practical n8n automation work: intake, logging, routing, API lookups, and review tasks. This portfolio shows the actual workflow exports, execution screenshots, and notes I would use to explain the work to a client or hiring manager.</p>
        <div class="hero-actions">
          <a class="button primary" href="#projects">View work samples</a>
          <a class="button" href="#work-with-me">Work with me</a>
        </div>
      </div>
      <div class="evidence-board" aria-label="Evidence screenshots from the portfolio">
        <figure class="evidence-shot large">
          <img src="assets/projects/week-05/screenshots/01_full_workflow_canvas.png" alt="n8n branching workflow canvas">
          <figcaption>Routing workflow tested across branches</figcaption>
        </figure>
        <figure class="evidence-shot">
          <img src="assets/projects/week-03/screenshots/05_google_sheet_row_visible_sensitive.png" alt="Google Sheets destination proof">
          <figcaption>External destination check</figcaption>
        </figure>
        <figure class="evidence-shot">
          <img src="assets/projects/week-07/screenshots/07_unclear_fallback_route_output.png" alt="AI fallback route output">
          <figcaption>AI fallback route output</figcaption>
        </figure>
      </div>
    </section>

    <section class="proof-strip" aria-label="Portfolio evidence summary">
      <div><strong>${projects.length}</strong><span>work samples</span></div>
      <div><strong>${projects.reduce((total, project) => total + project.screenshots.length, 0)}</strong><span>screenshots</span></div>
      <div><strong>8</strong><span>workflow exports</span></div>
      <div><strong>0</strong><span>API keys exposed</span></div>
    </section>

    <section class="band capability-section" id="capabilities">
      <div class="section-heading">
        <p class="eyebrow">What I can help with</p>
        <h2>Small business workflows that need less manual follow-up.</h2>
        <p>My current focus is foundation-level automation: clean inputs, simple decisions, reliable handoffs, and proof that the workflow did what it was supposed to do.</p>
      </div>
      <div class="capability-grid">
        <article>
          <span>01</span>
          <h3>Intake and cleanup</h3>
          <p>Capture form data, normalize field names, and shape records so later steps are easier to trust.</p>
          <p class="use-case"><strong>Use cases:</strong> client inquiry forms, volunteer signups, event registrations, lead qualification.</p>
        </article>
        <article>
          <span>02</span>
          <h3>Spreadsheet logging</h3>
          <p>Append records to Google Sheets and verify the data in the destination, not only inside n8n.</p>
          <p class="use-case"><strong>Use cases:</strong> CRM-lite tracking, application logs, donation lists, daily operations reports.</p>
        </article>
        <article>
          <span>03</span>
          <h3>API enrichment</h3>
          <p>Call public APIs with query parameters, inspect nested JSON, and extract the values a workflow needs.</p>
          <p class="use-case"><strong>Use cases:</strong> location context, weather checks, public data lookups, status updates from external systems.</p>
        </article>
        <article>
          <span>04</span>
          <h3>Routing and review</h3>
          <p>Use IF and Switch logic to route records, including fallback paths for unclear or incomplete data.</p>
          <p class="use-case"><strong>Use cases:</strong> sales lead routing, support triage, ministry requests, applicant review queues.</p>
        </article>
        <article>
          <span>05</span>
          <h3>Failure handling</h3>
          <p>Add retry behavior, error outputs, Stop and Error nodes, and a central handler pattern where appropriate.</p>
          <p class="use-case"><strong>Use cases:</strong> missing-field checks, failed API calls, safer prototypes, workflows that need owner review.</p>
        </article>
        <article>
          <span>06</span>
          <h3>AI assistance</h3>
          <p>Use structured AI output for summaries and categories while keeping final routing deterministic in n8n.</p>
          <p class="use-case"><strong>Use cases:</strong> intake summaries, message classification, review prep, first-pass tagging.</p>
        </article>
      </div>
    </section>

    <section class="band case-section" id="projects">
      <div class="section-heading">
        <p class="eyebrow">Selected work</p>
        <h2>Work samples with execution proof.</h2>
        <p>Each example includes the workflow file, the problem it solves, the logic used, and screenshots from real test runs.</p>
      </div>
      <div class="project-grid" id="project-grid"></div>
    </section>

    <section class="split-band" id="evidence">
      <div>
        <p class="eyebrow">How I work</p>
        <h2>I document the build so someone else can inspect it.</h2>
        <p>A workflow is only useful if the next person can understand the trigger, inputs, logic, outputs, and limits. I keep the examples straightforward and include the evidence I used to test them.</p>
      </div>
      <ol class="flow-list">
        <li><span>01</span><p>Start with a clear business task and the fields the workflow needs.</p></li>
        <li><span>02</span><p>Build the smallest reliable workflow that demonstrates the result.</p></li>
        <li><span>03</span><p>Test normal paths, edge cases, and fallback behavior where the workflow has decisions.</p></li>
        <li><span>04</span><p>Document limitations honestly, especially around credentials, live APIs, and AI variability.</p></li>
      </ol>
    </section>

    <section class="profile-band" id="work-with-me">
      <figure class="profile-portrait">
        <img src="assets/profile/ama-mensah-portrait.png" alt="Professional portrait of Ama Mensah">
      </figure>
      <div class="profile-copy">
        <p class="eyebrow">Work With Me</p>
        <h2>Ama Mensah</h2>
        <p class="profile-title">n8n automation builder with a degree in Data Analytics.</p>
        <p>I am a strong fit for small teams that need practical workflow help without turning every process into a large software project. My analytics background helps me think clearly about inputs, outputs, and the evidence needed to trust a workflow.</p>
        <p>Outside of automation, I love hiking and photography. That shows up in how I work: I pay attention to patterns, details, and the story behind what people are trying to capture.</p>
        <dl class="contact-list">
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:ama.mensah@example.com">ama.mensah@example.com</a></dd>
          </div>
          <div>
            <dt>Background</dt>
            <dd>Degree in Data Analytics</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>Accra, Ghana / Remote</dd>
          </div>
          <div>
            <dt>Personality</dt>
            <dd>Hiker, photographer, detail-oriented builder.</dd>
          </div>
          <div>
            <dt>Best Fit</dt>
            <dd>Intake forms, Google Sheets logging, API lookups, simple routing, AI-assisted summaries.</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>Part-time project support and workflow prototypes.</dd>
          </div>
        </dl>
        <a class="button primary" href="mailto:ama.mensah@example.com">Start a conversation</a>
      </div>
    </section>
  `;

  const grid = document.querySelector("#project-grid");
  projects.forEach((project) => grid.appendChild(createProjectCard(project)));

  if (targetId) {
    requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: "start" });
    });
  }
}

function renderProject(project) {
  const heroImage = project.screenshots[0]?.path ?? "";
  app.innerHTML = `
    <article class="project-page">
      <a class="back-link" href="#projects">Back to work samples</a>
      <header class="project-hero">
        <div>
          <p class="eyebrow">Case Study ${String(project.week).padStart(2, "0")} / ${escapeHtml(project.category)}</p>
          <h1>${escapeHtml(project.title)}</h1>
          <p class="lede">${escapeHtml(project.subtitle)}</p>
          <div class="chips">${project.skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}</div>
        </div>
        <img src="${heroImage}" alt="${escapeHtml(project.title)} screenshot" loading="eager">
      </header>

      <section class="case-summary" aria-label="Case study summary">
        <div>
          <span>Status</span>
          <strong>${escapeHtml(project.status)}</strong>
        </div>
        <div>
          <span>Trigger</span>
          <strong>${escapeHtml(project.trigger)}</strong>
        </div>
        <div>
          <span>Evidence</span>
          <strong>${project.screenshots.length} screenshots</strong>
        </div>
      </section>

      <section class="detail-grid">
        ${detailBlock("Purpose", project.purpose)}
        ${project.painPoints?.length ? detailList("Pain Points Addressed", project.painPoints) : ""}
        ${project.useCases?.length ? detailList("Potential Use Cases", project.useCases) : ""}
        ${detailBlock("Logic", project.logic)}
        ${detailBlock("Testing Evidence", project.evidenceSummary)}
        ${detailList("Inputs", project.inputs)}
        ${detailList("Main Steps", project.mainSteps)}
        ${detailList("External Tools", project.externalTools)}
        ${detailBlock("Error Handling", project.errorHandling)}
        ${detailBlock("Output", project.output)}
        ${detailBlock("Limitations", project.limitations)}
        ${detailBlock("Future Improvements", project.futureImprovements)}
      </section>

      ${project.notes.length ? `<section class="note-band">${project.notes.map((note) => `<p>${escapeHtml(note)}</p>`).join("")}</section>` : ""}

      <section class="download-band">
        <h2>Workflow files</h2>
        <p>Download the workflow export, or inspect the project folder on GitHub to review the README, test data, screenshots, and supporting files.</p>
        <div class="download-row">
          ${project.workflowDownloads.map((item) => `<a class="button primary" href="${item.path}" download>${escapeHtml(item.label)}</a>`).join("")}
          <a class="button github-button" href="${githubFolderUrl(project)}" target="_blank" rel="noreferrer">View GitHub folder</a>
        </div>
      </section>

      <section class="gallery-section">
        <div class="section-heading">
          <p class="eyebrow">Evidence gallery</p>
          <h2>Execution screenshots</h2>
        </div>
        <div class="gallery">
          ${project.screenshots.map((shot) => `
            <figure>
              <a href="${shot.path}" target="_blank" rel="noreferrer">
                <img src="${shot.path}" alt="${escapeHtml(shot.label)}" loading="eager">
              </a>
              <figcaption>${escapeHtml(shot.label)}</figcaption>
            </figure>
          `).join("")}
        </div>
      </section>
    </article>
  `;
  window.scrollTo({ top: 0, behavior: "instant" });
}

function githubFolderUrl(project) {
  const folder = githubProjectFolders[project.id];
  return folder ? `${githubRepoUrl}/tree/main/${folder}` : githubRepoUrl;
}

function createProjectCard(project) {
  const node = cardTemplate.content.cloneNode(true);
  const link = node.querySelector("a");
  const image = node.querySelector("img");
  const eyebrow = node.querySelector(".eyebrow");
  const heading = node.querySelector("h3");
  const summary = node.querySelector(".summary");
  const chips = node.querySelector(".chips");

  link.href = `#project/${project.id}`;
  image.src = project.screenshots[0]?.path ?? "";
  image.alt = `${project.title} screenshot`;
  eyebrow.textContent = `Case Study ${String(project.week).padStart(2, "0")} / ${project.category}`;
  heading.textContent = project.title;
  summary.textContent = project.subtitle;
  chips.innerHTML = project.skills.slice(0, 3).map((skill) => `<span>${escapeHtml(skill)}</span>`).join("");

  return node;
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
