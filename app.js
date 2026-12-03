/* JADE 2027 · 7-Day Startup Sprint
 * All curriculum content lives in DAYS and GUIDE below. Edit text there.
 * Checklist progress is saved in this browser (localStorage).
 * Changing a checklist item's id resets that item for everyone.
 */

const DAYS = [
  {
    n: 1,
    title: "Problem, team and MVP scope",
    short: "Pick a problem",
    goal: "Join a team, choose a problem you know first-hand, and decide on the ONE feature you'll build.",
    deliverable: "A problem statement, a one-feature MVP statement, and paper sketches of 3–5 screens. No coding today.",
    ai: [
      "AI is a research partner, not proof. It can be confidently wrong, so check what it tells you.",
      "Try: “What apps already help [user] with [problem]? What do people complain about in them?”",
    ],
    checklist: [
      { id: "d1-team", text: "Joined a team of 3–4" },
      { id: "d1-problem", text: "Wrote our problem statement" },
      { id: "d1-ai-research", text: "Researched existing tools with AI and checked one myself" },
      { id: "d1-classmates", text: "Asked 3 classmates about the problem" },
      { id: "d1-dump", text: "Listed every possible feature" },
      { id: "d1-one", text: "Picked ONE core feature (rest on the “Later” list)" },
      { id: "d1-mvp", text: "Wrote our MVP statement" },
      { id: "d1-flow", text: "Drew the user flow in 5 steps or fewer" },
      { id: "d1-sketch", text: "Sketched 3–5 screens on paper" },
      { id: "d1-approved", text: "Instructor approved our MVP statement" },
    ],
  },
  {
    n: 2,
    title: "Build the skeleton with AI",
    short: "Pages online",
    goal: "Turn your paper sketches into real, linked web pages, put them online, and learn to prompt AI for code.",
    deliverable: "A live landing page plus your app's main screens in HTML/CSS, linked into a click-through flow. Nothing has to work yet.",
    ai: [
      "If AI adds frameworks, build tools or huge files, re-prompt: “Simpler. Plain HTML and CSS, one file.”",
      "Before pasting code in, say out loud what it does. If you can't, ask AI to explain it.",
    ],
    checklist: [
      { id: "d2-hand", text: "Built a page by hand (heading, paragraph, image, link)" },
      { id: "d2-css", text: "Changed 5 CSS properties and saw what they do" },
      { id: "d2-github", text: "Created a GitHub account and joined our team repo" },
      { id: "d2-live", text: "Our site is live on GitHub Pages" },
      { id: "d2-screen", text: "Built my screen from our sketch (AI + my own edits)" },
      { id: "d2-style", text: "Team colors and font are in one shared CSS file" },
      { id: "d2-flow", text: "All pages link into a click-through flow" },
      { id: "d2-landing", text: "Landing page has problem, solution and a “Try it” button" },
      { id: "d2-explain", text: "I can explain one line of code I didn't write" },
    ],
  },
  {
    n: 3,
    title: "Make the core feature work",
    short: "JavaScript",
    goal: "Get your one core feature working end to end, and understand the code AI helped you write.",
    deliverable: "A user can complete the main task: enter something, click, and see a result. It can look rough.",
    ai: [
      "Ask “Explain this error” before “Fix this.”",
      "If AI fixes one bug and creates another, stop. Go back to your last working commit.",
      "Stuck for 15 minutes? Ask a human.",
    ],
    checklist: [
      { id: "d3-todo-hand", text: "Built the to-do app by hand" },
      { id: "d3-todo-ai", text: "Built it with AI and compared the two" },
      { id: "d3-console", text: "Read an error in the console and got AI to explain it" },
      { id: "d3-steps", text: "Wrote our feature as 3–5 plain-English steps" },
      { id: "d3-step-by-step", text: "Built the feature one step at a time" },
      { id: "d3-commits", text: "Committed after each working step" },
      { id: "d3-real-data", text: "Replaced fake data with data the user creates" },
      { id: "d3-works", text: "Core feature works end to end" },
    ],
  },
  {
    n: 4,
    title: "Save data and add one upgrade",
    short: "Save + upgrade",
    goal: "Make your app remember data after a refresh, then add one upgrade that makes it feel like a real product.",
    deliverable: "Saved data, one finished upgrade, and a working app at your live URL.",
    ai: [
      "Behind schedule? Skip the upgrade and finish your core feature. That counts as a win.",
      "Never put API keys in code on GitHub — anyone can copy them. Ask your instructor first.",
    ],
    checklist: [
      { id: "d4-ls-todo", text: "Added saving to the to-do app" },
      { id: "d4-ls-app", text: "Our app keeps data after a refresh" },
      { id: "d4-empty", text: "Added an empty state" },
      { id: "d4-reset", text: "Users can delete or reset data" },
      { id: "d4-live", text: "Checked it works at the live URL" },
      { id: "d4-pick", text: "Picked one upgrade" },
      { id: "d4-upgrade", text: "Upgrade finished (or core feature finished if we were behind)" },
    ],
  },
  {
    n: 5,
    title: "Polish and peer testing",
    short: "Design + test",
    goal: "Make your app look finished, work on a phone, and survive testing by classmates from other teams.",
    deliverable: "A cleaned-up design, notes from 3+ peer tests, broken things fixed, and a feature freeze.",
    ai: [
      "Paste in your tester notes and ask AI: “Which of these should we fix first, and why?” Then decide as a team.",
      "Feature freeze tonight. From now on: fixes only.",
    ],
    checklist: [
      { id: "d5-rules", text: "Applied the 5 design rules to every screen" },
      { id: "d5-landing", text: "Landing page matches the app" },
      { id: "d5-phone", text: "Tested and fixed on a phone" },
      { id: "d5-name", text: "App has a name and logo" },
      { id: "d5-tested", text: "3+ classmates tested our app" },
      { id: "d5-tester", text: "I tested another team's app" },
      { id: "d5-sort", text: "Sorted findings: broken, confusing, nice-to-have" },
      { id: "d5-broken", text: "Fixed everything broken" },
      { id: "d5-confusing", text: "Fixed the biggest confusing thing" },
      { id: "d5-freeze", text: "Feature freeze — no new features from here" },
    ],
  },
  {
    n: 6,
    title: "Ship it and build the pitch",
    short: "Ship + pitch",
    goal: "Lock in a final live version and prepare a 3-minute pitch with a live demo.",
    deliverable: "A final live URL, a 5-slide pitch deck, a demo script, and at least one full rehearsal.",
    ai: [
      "Ask AI: “Ask me 5 tough questions a judge would ask about this app.” Practice answering out loud.",
      "No new features today, even small ones. Last-minute changes are the #1 cause of broken demos.",
    ],
    checklist: [
      { id: "d6-bugbash", text: "Bug bash done and fixes pushed" },
      { id: "d6-demo-data", text: "Demo data loaded" },
      { id: "d6-final", text: "Final version tested on a phone and the demo computer" },
      { id: "d6-readme", text: "README written" },
      { id: "d6-slides", text: "5 slides done" },
      { id: "d6-script", text: "Demo script written" },
      { id: "d6-parts", text: "Every teammate has a speaking part" },
      { id: "d6-rehearse", text: "Rehearsed twice with a timer" },
      { id: "d6-feedback", text: "Rehearsed in front of another team" },
      { id: "d6-backup", text: "Recorded a 30-second backup video of the demo" },
    ],
  },
  {
    n: 7,
    title: "Demo Day",
    short: "Pitch!",
    goal: "Pitch and demo your live product to an audience. Leave with a link you can show anyone.",
    deliverable: "A 3-minute pitch plus 2 minutes of judge Q&A.",
    ai: [
      "Today is about you, not the tools. Any teammate should be able to explain how the app works.",
      "You shipped a working product in 7 days. Celebrate it.",
    ],
    checklist: [
      { id: "d7-rehearsal", text: "Final rehearsal on the real projector" },
      { id: "d7-url", text: "Live URL opens on the demo computer" },
      { id: "d7-backup", text: "Backup video ready" },
      { id: "d7-pitched", text: "We pitched!" },
      { id: "d7-reflection", text: "Wrote my reflection" },
      { id: "d7-next", text: "Team decided what's next for our app" },
    ],
  },
];

const RHYTHM = [
  ["9:30", "Team standup", "Yesterday, today, blockers — one sentence each"],
  ["9:45", "Mini-lesson", "One new idea, taught by live coding"],
  ["10:30", "Workshop", "Everyone builds the same small thing together"],
  ["12:00", "Lunch", ""],
  ["12:45", "Team build", "Use the lesson on your own product"],
  ["2:45", "Share-out", "Each team shows one thing that works today"],
  ["3:15", "Exit ticket", "What I learned, what I'm stuck on"],
];

const GUIDE = {
  rubric: [
    ["Problem", 4, "A specific user and a real, clearly explained pain"],
    ["It works", 6, "The core feature runs live, start to finish, without help"],
    ["Design and usability", 4, "Clean, consistent, easy to use on a phone"],
    ["Pitch", 3, "Clear story, on time, every teammate speaks"],
    ["Understanding", 3, "Any teammate can explain how the code works, including AI-written parts"],
  ],
  scope: [
    "One core feature. Everything else goes on the “Later” list.",
    "No user accounts or logins, payments, real-time chat, or app-store apps.",
    "Plain HTML, CSS and JavaScript unless your instructor says you're ready for more.",
    "Feature freeze at the end of Day 5.",
  ],
  aiRules: [
    "Use AI to brainstorm, explain, draft code and debug.",
    "Explain before you paste: say what code does before it goes into your project.",
    "Ask for one small step at a time, not your whole app.",
    "Every teammate must be able to explain every line. Judges will ask.",
  ],
  ideas: [
    "Homework deadline tracker",
    "Study-buddy matcher",
    "Club practice sign-up board",
    "“What can I cook with my fridge” picker",
    "Habit or workout streak tracker",
    "School lost-and-found board",
    "Allowance budget tracker",
    "Vocab quiz maker",
  ],
  links: [
    ["MDN: Learn web development", "https://developer.mozilla.org/en-US/docs/Learn_web_development"],
    ["MDN: HTML elements reference", "https://developer.mozilla.org/en-US/docs/Web/HTML/Element"],
    ["MDN: localStorage", "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"],
    ["GitHub Pages quickstart", "https://docs.github.com/en/pages/quickstart"],
  ],
};

/* ---------- Storage (safe if blocked) ---------- */
const KEY = "jade2027-sprint-v1";
const store = {
  read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  },
  write(data) {
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* private mode: keep in memory */ }
  },
};
let state = Object.assign({ checks: {}, team: "" }, store.read());
const save = () => store.write(state);

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const allItems = DAYS.flatMap((d) => d.checklist);
const dayDone = (d) => d.checklist.filter((i) => state.checks[i.id]).length;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function currentRoute() {
  const m = location.hash.match(/^#(day-(\d)|overview|guide)$/);
  if (!m) return { kind: "overview" };
  if (m[2]) {
    const n = Number(m[2]);
    if (n >= 1 && n <= DAYS.length) return { kind: "day", n };
  }
  return { kind: m[1] };
}

/* ---------- Render: tabs + progress ---------- */
function renderTabs(route) {
  const tabs = [
    { href: "#overview", label: "Overview", sub: "the week", active: route.kind === "overview" },
    ...DAYS.map((d) => ({
      href: `#day-${d.n}`, label: `Day ${d.n}`, sub: d.short.toLowerCase(),
      active: route.kind === "day" && route.n === d.n,
      done: dayDone(d) === d.checklist.length,
    })),
    { href: "#guide", label: "Guide", sub: "rules + ideas", active: route.kind === "guide" },
  ];
  $("#tabs").innerHTML = tabs.map((t) =>
    `<a class="tab${t.done ? " done" : ""}" href="${t.href}"${t.active ? ' aria-current="page"' : ""}>${esc(t.label)}<small>${esc(t.sub)}</small></a>`
  ).join("");
  const active = $(".tab[aria-current]");
  if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function renderProgress() {
  const done = allItems.filter((i) => state.checks[i.id]).length;
  const p = pct(done, allItems.length);
  $("#overall-count").textContent = `${done} / ${allItems.length}`;
  $("#overall-bar").style.width = p + "%";
  $("#overall-bar-wrap").setAttribute("aria-valuenow", p);
}

/* A card drawn as a little retro window */
const win = (title, body, cls = "", tag = "section", attrs = "") => `
  <${tag} class="win ${cls}" ${attrs}>
    <div class="win-bar" aria-hidden="true"><span>${esc(title)}</span><span class="win-btns"><i></i><i></i><i></i></span></div>
    <div class="win-body">${body}</div>
  </${tag}>`;
const dots = (items) => `<ul class="dots">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

/* ---------- Render: views ---------- */
function overviewView() {
  const tiles = DAYS.map((d) => {
    const p = pct(dayDone(d), d.checklist.length);
    return `<a class="tile win" href="#day-${d.n}">
      <div class="win-bar" aria-hidden="true"><span>day_${d.n}.exe</span><span class="win-btns"><i></i><i></i><i></i></span></div>
      <div class="win-body">
        <div class="tile-num">${String(d.n).padStart(2, "0")}</div>
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.goal)}</p>
        <span class="mini-bar" aria-hidden="true"><span style="width:${p}%"></span></span>
      </div>
    </a>`;
  }).join("");

  return `
    <section class="day-head">
      <p class="eyebrow">This year's challenge</p>
      <h2>Build a startup MVP in 7 days</h2>
      <p class="lead">Instead of a personal website, your team will build a working product for a startup idea of your own. Pick a real problem, build one feature that solves it, put it online, and pitch it on Demo Day.</p>
    </section>

    <div class="deliverable">
      <div class="icon" aria-hidden="true">★</div>
      <p><strong>By Day 7 your team ships:</strong> a live web app with one working feature, a landing page that explains it, a public link, and a 3-minute pitch.</p>
    </div>

    <div class="week">${tiles}</div>

    <div class="grid section">
      ${win("schedule.txt", `
        <h3>Every day looks like this</h3>
        <div class="table-scroll"><table>
          <thead><tr><th>Time</th><th>Block</th><th>What happens</th></tr></thead>
          <tbody>${RHYTHM.map(([t, b, w]) => `<tr><td>${t}</td><td>${esc(b)}</td><td>${esc(w)}</td></tr>`).join("")}</tbody>
        </table></div>`)}
      ${win("ai_rules.txt", `<h3>How we use AI</h3>${dots(GUIDE.aiRules.map(esc))}`, "amber", "aside")}
    </div>

    <div class="pager"><span></span><a class="btn primary" href="#day-1">Start Day 1 →</a></div>
  `;
}

function dayView(d) {
  const done = dayDone(d);
  const total = d.checklist.length;
  const prev = d.n > 1 ? `<a class="btn" href="#day-${d.n - 1}">← Day ${d.n - 1}</a>` : `<a class="btn" href="#overview">← Overview</a>`;
  const next = d.n < DAYS.length ? `<a class="btn primary" href="#day-${d.n + 1}">Day ${d.n + 1} →</a>` : `<a class="btn primary" href="#guide">Guide →</a>`;

  const checklist = `
    <div class="check-head">
      <h3 id="cl-${d.n}">Checklist</h3>
      <span class="check-count" id="day-count">${done} / ${total}</span>
    </div>
    <span class="mini-bar" aria-hidden="true"><span id="day-bar" style="width:${pct(done, total)}%"></span></span>
    <ul class="checklist">
      ${d.checklist.map((i) => `
        <li><label class="check">
          <input type="checkbox" data-id="${esc(i.id)}"${state.checks[i.id] ? " checked" : ""}>
          <span>${esc(i.text)}</span>
        </label></li>`).join("")}
    </ul>
    <div class="all-done${done === total ? " show" : ""}" id="all-done">&gt; day_${d.n} complete. nice work!</div>`;

  return `
    <section class="day-head">
      <p class="eyebrow">Day ${d.n} / ${DAYS.length}</p>
      <h2>${esc(d.title)}</h2>
      <p class="lead">${esc(d.goal)}</p>
    </section>

    <div class="deliverable">
      <div class="icon" aria-hidden="true">✓</div>
      <p><strong>By the end of today:</strong> ${esc(d.deliverable)}</p>
    </div>

    <div class="grid">
      ${win(`checklist_day${d.n}.txt`, checklist, "", "section", `aria-labelledby="cl-${d.n}"`)}
      ${win("tips.txt", `<h3>AI + team tips</h3>${dots(d.ai.map(esc))}`, "amber", "aside")}
    </div>

    <div class="pager">${prev}${next}</div>
  `;
}

function guideView() {
  return `
    <section class="day-head">
      <p class="eyebrow">Reference</p>
      <h2>Rules, rubric and ideas</h2>
      <p class="lead">Keep this open all week. Build toward the rubric from Day 1.</p>
    </section>

    <div class="grid">
      ${win("rubric.txt", `
        <h3>Demo Day rubric · 20 points</h3>
        <div class="table-scroll"><table>
          <thead><tr><th>Category</th><th>Pts</th><th>What judges look for</th></tr></thead>
          <tbody>${GUIDE.rubric.map(([c, p, w]) => `<tr><td>${esc(c)}</td><td>${p}</td><td>${esc(w)}</td></tr>`).join("")}</tbody>
        </table></div>`)}
      <div class="stack">
        ${win("scope.txt", `<h3>Keep it small</h3>${dots(GUIDE.scope.map(esc))}`)}
        ${win("ai_rules.txt", `<h3>How we use AI</h3>${dots(GUIDE.aiRules.map(esc))}`, "amber")}
      </div>
    </div>

    <div class="grid section">
      ${win("ideas.txt", `<h3>Stuck on an idea?</h3><ul class="pills">${GUIDE.ideas.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`)}
      ${win("links.txt", `<h3>Helpful links</h3>${dots(GUIDE.links.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`))}`)}
    </div>

    <div class="pager"><a class="btn" href="#day-${DAYS.length}">← Day ${DAYS.length}</a><a class="btn primary" href="#overview">Back to overview</a></div>
  `;
}

function render(focus) {
  const route = currentRoute();
  renderTabs(route);
  renderProgress();
  const view = $("#view");
  if (route.kind === "day") {
    view.innerHTML = dayView(DAYS[route.n - 1]);
    document.title = `Day ${route.n} · JADE 2027 Sprint`;
  } else if (route.kind === "guide") {
    view.innerHTML = guideView();
    document.title = "Guide · JADE 2027 Sprint";
  } else {
    view.innerHTML = overviewView();
    document.title = "JADE 2027 · 7-Day Startup Sprint";
  }
  if (focus) {
    window.scrollTo({ top: 0 });
    $("#main").focus({ preventScroll: true });
  }
}

/* ---------- Events ---------- */
document.addEventListener("change", (e) => {
  const box = e.target.closest("input[type=checkbox][data-id]");
  if (!box) return;
  if (box.checked) state.checks[box.dataset.id] = true;
  else delete state.checks[box.dataset.id];
  save();

  const route = currentRoute();
  if (route.kind === "day") {
    const d = DAYS[route.n - 1];
    const done = dayDone(d);
    $("#day-count").textContent = `${done} / ${d.checklist.length}`;
    $("#day-bar").style.width = pct(done, d.checklist.length) + "%";
    $("#all-done").classList.toggle("show", done === d.checklist.length);
    renderTabs(route);
  }
  renderProgress();
});

document.addEventListener("input", (e) => {
  if (e.target.id !== "team-name") return;
  state.team = e.target.value;
  save();
});

const resetBtn = $("#reset");
let resetTimer;
resetBtn.addEventListener("click", () => {
  if (!resetBtn.classList.contains("confirm")) {
    resetBtn.classList.add("confirm");
    resetBtn.textContent = "Click again to erase all checkmarks";
    resetTimer = setTimeout(() => {
      resetBtn.classList.remove("confirm");
      resetBtn.textContent = "Reset progress";
    }, 4000);
    return;
  }
  clearTimeout(resetTimer);
  state.checks = {};
  save();
  resetBtn.classList.remove("confirm");
  resetBtn.textContent = "Reset progress";
  render(false);
});

$("#team-name").value = state.team || "";

window.addEventListener("hashchange", () => render(true));
render(false);
