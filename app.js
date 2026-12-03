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
    blocks: [
      {
        time: "Morning", title: "What is an MVP?",
        items: [
          "Look at “ugly first versions” of famous products. Version one does one thing.",
          "MVP = the smallest thing a real person can use to see if your idea solves their problem.",
          "See the week's plan and the Demo Day rubric, so you know the finish line.",
        ],
      },
      {
        time: "Workshop", title: "Problem hunt and teams",
        items: [
          "Annoyance list: write 10 things that annoy you or your friends.",
          "Gallery walk: dot-vote on problems you'd work on.",
          "Pitch-a-problem: 30 seconds on a problem, not a solution.",
          "Form teams of 3–4 around the problems you want most.",
          "Write your problem statement: “[Specific person] struggles to [task] because [reason], which means [cost].”",
        ],
      },
      {
        time: "Afternoon", title: "Research with AI, then cut to one feature",
        items: [
          "Ask AI what tools already exist for your problem and what people dislike about them. Check at least one by visiting the real product.",
          "Ask 3 classmates from other teams: “Do you have this problem? How do you deal with it now?”",
          "Feature dump: list every feature your app could have.",
          "Cut to ONE: circle the feature that solves the problem. Everything else goes on a “Later” list.",
          "Write your MVP statement: “Our app lets [user] [do one thing] so they can [outcome].”",
          "Sketch the flow from “opens app” to “problem solved” in 5 steps or fewer, then sketch each screen on paper.",
        ],
      },
    ],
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
    blocks: [
      {
        time: "Morning", title: "How the web works + prompting for code",
        items: [
          "What happens when you type a URL: browser → server → HTML file.",
          "HTML is structure, CSS is style, JavaScript is behavior.",
          "Weak prompt vs strong prompt: say what the screen shows, which elements, which colors, and “plain HTML and CSS, explain each part.”",
        ],
      },
      {
        time: "Workshop", title: "Your first page online",
        items: [
          "Build an “About our team” page by hand: heading, paragraph, image, link.",
          "Change 5 things in the CSS and see what each does.",
          "Create a GitHub account and join your team's repo.",
          "Publish with GitHub Pages. Your team has a live URL before lunch.",
        ],
      },
      {
        time: "Afternoon", title: "Screens from sketches",
        items: [
          "Each person owns one screen (one file), so you don't overwrite each other.",
          "Show AI your sketch (photo or description), get the page, then edit it by hand.",
          "Agree on 2 colors and 1 font as a team, in one shared CSS file.",
          "Link the pages so a visitor can click through the whole flow. Fake example data is fine.",
          "Build the landing page: problem, solution, one “Try it” button.",
        ],
      },
    ],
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
    blocks: [
      {
        time: "Morning", title: "JavaScript you need to read AI's code",
        items: [
          "Variables, arrays and objects (a list of items).",
          "Functions and if/else.",
          "The DOM: find an element, read an input, change the page.",
          "Events: run code when a button is clicked or a form is submitted.",
        ],
      },
      {
        time: "Workshop", title: "Mini to-do app, two ways",
        items: [
          "By hand: type a task, click Add, see it in a list, click to remove it.",
          "With AI: prompt for the same app and compare. Ask AI to explain anything new.",
          "Debugging: open the browser console, read a red error, ask AI to explain it before fixing.",
        ],
      },
      {
        time: "Afternoon", title: "Wire up your core feature",
        items: [
          "Write your feature as 3–5 plain-English steps before prompting.",
          "Prompt AI one step at a time, not “build my whole app.” Paste in only the file you're working on.",
          "When a step works, commit to GitHub. Then do the next step.",
          "Replace yesterday's fake data with data the user creates.",
        ],
      },
    ],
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
    blocks: [
      {
        time: "Morning", title: "Making data stick",
        items: [
          "Why data disappears when you refresh.",
          "localStorage: save with JSON.stringify, load with JSON.parse.",
          "Add saving to the to-do app in about 6 lines.",
        ],
      },
      {
        time: "Workshop", title: "Add saving to your app",
        items: [
          "Add localStorage to your feature. Test: add data, refresh, it's still there.",
          "Add an empty state (“No workouts yet — add your first one”) and a way to delete or reset.",
          "Push and check it works at the live URL, not just on your laptop.",
        ],
      },
      {
        time: "Afternoon", title: "Pick one upgrade",
        items: [
          "Easy: search or filter the list · a chart or progress bar · share a result (copy link or text).",
          "Medium: data from a free public API (weather, books, maps).",
          "Hard: a hosted database (Firebase or Supabase) so users share data.",
          "Or: one item from your “Later” list.",
        ],
      },
    ],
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
    blocks: [
      {
        time: "Morning", title: "Design that looks finished",
        items: [
          "Five rules: consistent spacing · at most 2 fonts · one accent color · big tap targets · clear button labels.",
          "Watch a before/after makeover of a real screen.",
          "Ask AI: “Make this page follow these 5 rules,” then check the result yourself.",
        ],
      },
      {
        time: "Workshop", title: "Design pass",
        items: [
          "Apply the 5 rules to every screen. Make the landing page match the app.",
          "Open your live URL on a phone. Fix anything cut off or too small to tap.",
          "Give your app a name and a simple logo (text plus an icon is enough).",
        ],
      },
      {
        time: "Afternoon", title: "Peer testing rounds",
        items: [
          "Swap with another team. Give your tester one task and ask them to think out loud.",
          "Watch silently and take notes. Don't explain or help — their confusion is your data.",
          "Sort what you saw into: broken, confusing, nice-to-have.",
          "Fix everything broken, then the biggest confusing thing.",
        ],
      },
    ],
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
    blocks: [
      {
        time: "Morning", title: "How to pitch a startup",
        items: [
          "Slide 1 · Problem: a story about one person who has it.",
          "Slide 2 · Solution: one sentence on what your app does.",
          "Slide 3 · Live demo: the main task, start to finish, under 60 seconds.",
          "Slide 4 · What we learned: one thing from testing that changed the app.",
          "Slide 5 · What's next: 2–3 items from your “Later” list.",
        ],
      },
      {
        time: "Workshop", title: "Final fixes and ship",
        items: [
          "Bug bash: everyone tries to break the app for 15 minutes. Fix what you find.",
          "Load demo data so the app looks lived-in, not empty.",
          "Final push. Test the live URL on a phone and on the demo computer.",
          "Write a short README: what it does, who it's for, how you built it, who built it.",
        ],
      },
      {
        time: "Afternoon", title: "Pitch prep",
        items: [
          "Build 5 slides: one idea each, big text, a screenshot of the app.",
          "Write the demo script: exactly what to click and say.",
          "Give every teammate a speaking part.",
          "Rehearse twice with a timer, then once in front of another team.",
        ],
      },
    ],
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
    blocks: [
      {
        time: "Morning", title: "Rehearse and tech check",
        items: [
          "Run your pitch once on the real projector and computer.",
          "Make sure your live URL opens and your backup video is ready.",
          "Lunch and setup while guests arrive.",
        ],
      },
      {
        time: "Midday", title: "Demos",
        items: [
          "About 5 minutes per team: 3-minute pitch + 2 minutes of questions.",
          "While judges decide, guests try your app on their phones via your QR code.",
          "Awards: Best Overall, Best Problem, Best Demo, Best Design, Most Improved, Audience Choice.",
        ],
      },
      {
        time: "Afternoon", title: "Reflection",
        items: [
          "Write: one thing I built, one thing I learned, one thing I'd do next.",
          "As a team, decide: keep building, open-source it, or retire it with a proud README.",
        ],
      },
    ],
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
    { href: "#overview", label: "Overview", sub: "The week", active: route.kind === "overview" },
    ...DAYS.map((d) => ({
      href: `#day-${d.n}`, label: `Day ${d.n}`, sub: d.short,
      active: route.kind === "day" && route.n === d.n,
      done: dayDone(d) === d.checklist.length,
    })),
    { href: "#guide", label: "Guide", sub: "Rules + ideas", active: route.kind === "guide" },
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
  $(".bar").setAttribute("aria-valuenow", p);
}

/* ---------- Render: views ---------- */
function overviewView() {
  const weekCards = DAYS.map((d) => {
    const p = pct(dayDone(d), d.checklist.length);
    return `<a class="week-card" href="#day-${d.n}">
      <div class="num">${d.n}</div>
      <h3>${esc(d.title)}</h3>
      <p>${esc(d.goal)}</p>
      <div class="mini-bar" aria-hidden="true"><span style="width:${p}%"></span></div>
    </a>`;
  }).join("");

  return `
    <section class="day-head">
      <p class="eyebrow">This year's challenge</p>
      <h2>Build a startup MVP in 7 days</h2>
      <p class="lead">Instead of a personal website, your team will build a working product for a startup idea of your own. You'll pick a real problem, build one feature that solves it, put it online, and pitch it on Demo Day.</p>
    </section>

    <div class="card deliverable">
      <div class="icon" aria-hidden="true">★</div>
      <p><strong>By Day 7 your team ships:</strong> a live web app with one working feature, a landing page that explains it, a public link, and a 3-minute pitch.</p>
    </div>

    <div class="week">${weekCards}</div>

    <div class="grid grid-main">
      <section class="card">
        <h3>Every day looks like this</h3>
        <div class="table-scroll"><table>
          <thead><tr><th>Time</th><th>Block</th><th>What happens</th></tr></thead>
          <tbody>${RHYTHM.map(([t, b, w]) => `<tr><td>${t}</td><td>${esc(b)}</td><td>${esc(w)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
      <section class="card">
        <h3>How we use AI</h3>
        <ul class="rules">${GUIDE.aiRules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      </section>
    </div>

    <div class="day-nav"><span></span><a class="btn primary" href="#day-1">Start Day 1 →</a></div>
  `;
}

function dayView(d) {
  const done = dayDone(d);
  const total = d.checklist.length;
  const prev = d.n > 1 ? `<a class="btn" href="#day-${d.n - 1}">← Day ${d.n - 1}</a>` : `<a class="btn" href="#overview">← Overview</a>`;
  const next = d.n < DAYS.length ? `<a class="btn primary" href="#day-${d.n + 1}">Day ${d.n + 1} →</a>` : `<a class="btn primary" href="#guide">Guide →</a>`;

  return `
    <section class="day-head">
      <p class="eyebrow">Day ${d.n} of ${DAYS.length}</p>
      <h2>${esc(d.title)}</h2>
      <p class="lead">${esc(d.goal)}</p>
    </section>

    <div class="grid grid-main">
      <div>
        <div class="card deliverable">
          <div class="icon" aria-hidden="true">✓</div>
          <p><strong>By the end of today:</strong> ${esc(d.deliverable)}</p>
        </div>

        <section class="card">
          <h3>Today's plan</h3>
          ${d.blocks.map((b) => `
            <div class="block">
              <span class="block-time">${esc(b.time)}</span>
              <h4>${esc(b.title)}</h4>
              <ol>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>
            </div>`).join("")}
        </section>

        <aside class="callout">
          <h4>AI + team tips</h4>
          <ul>${d.ai.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </aside>
      </div>

      <section class="card checklist-card" aria-labelledby="cl-${d.n}">
        <div class="check-head">
          <h3 id="cl-${d.n}">Checklist</h3>
          <span class="check-count" id="day-count">${done} / ${total}</span>
        </div>
        <div class="mini-bar" aria-hidden="true"><span id="day-bar" style="width:${pct(done, total)}%"></span></div>
        <ul class="checklist">
          ${d.checklist.map((i) => `
            <li><label class="check">
              <input type="checkbox" data-id="${esc(i.id)}"${state.checks[i.id] ? " checked" : ""}>
              <span>${esc(i.text)}</span>
            </label></li>`).join("")}
        </ul>
        <div class="all-done${done === total ? " show" : ""}" id="all-done">Day ${d.n} complete. Nice work!</div>
      </section>
    </div>

    <div class="day-nav">${prev}${next}</div>
  `;
}

function guideView() {
  return `
    <section class="day-head">
      <p class="eyebrow">Reference</p>
      <h2>Rules, rubric and ideas</h2>
      <p class="lead">Keep this open all week. Build toward the rubric from Day 1.</p>
    </section>

    <div class="grid grid-main">
      <section class="card">
        <h3>Demo Day rubric (20 points)</h3>
        <div class="table-scroll"><table>
          <thead><tr><th>Category</th><th>Pts</th><th>What judges look for</th></tr></thead>
          <tbody>${GUIDE.rubric.map(([c, p, w]) => `<tr><td>${esc(c)}</td><td>${p}</td><td>${esc(w)}</td></tr>`).join("")}</tbody>
        </table></div>
      </section>
      <div>
        <section class="card">
          <h3>Keep it small</h3>
          <ul class="rules">${GUIDE.scope.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>
        <section class="card">
          <h3>How we use AI</h3>
          <ul class="rules">${GUIDE.aiRules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
        </section>
      </div>
    </div>

    <section class="card">
      <h3>Stuck on an idea?</h3>
      <ul class="pill-list">${GUIDE.ideas.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </section>

    <section class="card">
      <h3>Helpful links</h3>
      <ul class="rules">${GUIDE.links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
    </section>

    <div class="day-nav"><a class="btn" href="#day-${DAYS.length}">← Day ${DAYS.length}</a><a class="btn primary" href="#overview">Back to overview</a></div>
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

const teamInput = $("#team-name");
teamInput.value = state.team || "";
teamInput.addEventListener("input", () => { state.team = teamInput.value; save(); });

const resetBtn = $("#reset");
let resetTimer;
resetBtn.addEventListener("click", () => {
  if (!resetBtn.classList.contains("confirm")) {
    resetBtn.classList.add("confirm");
    resetBtn.textContent = "Click again to erase all checkmarks";
    resetTimer = setTimeout(() => {
      resetBtn.classList.remove("confirm");
      resetBtn.textContent = "Reset all progress";
    }, 4000);
    return;
  }
  clearTimeout(resetTimer);
  state.checks = {};
  save();
  resetBtn.classList.remove("confirm");
  resetBtn.textContent = "Reset all progress";
  render(false);
});

window.addEventListener("hashchange", () => render(true));
render(false);
