/* JADE 2027 · 7-Day Startup Sprint
 * All content lives in DAYS and PRE_JADE below. Edit text there.
 * Checklist progress is saved in this browser (localStorage).
 * Changing a checklist item's id clears that item for anyone who ticked it.
 */

/* How many days students can open. 0 = all days locked (only Overview and
 * Pre-JADE). Set to 1 on Day 1, 2 on Day 2, ... 7 to open everything. */
const UNLOCKED_DAYS = 0;

const DAYS = [
  {
    n: 1,
    title: "Track, idea + plan",
    goal: "Pick a track, find a problem, plan one feature.",
    done: "Your challenge sentence, PLAN.md in your repo, AI ready to build.",
    challenge: "Build a product that helps [who] to [do what] so they can [result].",
    tips: ["AI can be wrong. Check what it says.", "Smaller idea, better demo."],
    checklist: [
      { id: "d1b-track", text: "Picked a track (or created my own)" },
      { id: "d1b-problems", text: "Wrote 5 problems from my track" },
      { id: "d1b-person", text: "Picked one problem and one specific person" },
      { id: "d1b-ideas", text: "Sketched 8 ideas and brainstormed with AI" },
      { id: "d1b-challenge", text: "Wrote my challenge sentence" },
      { id: "d1b-one", text: "Picked ONE core feature (rest on my “Later” list)" },
      { id: "d1b-flow", text: "Drew my user flow in 5 steps or fewer" },
      { id: "d1b-sketch", text: "Sketched my screens on paper" },
      { id: "d1b-plan", text: "Wrote PLAN.md in my repo" },
      { id: "d1b-buddy", text: "A plan buddy explained my product back to me" },
      { id: "d1b-ai", text: "Set up my AI tool in VS Code" },
      { id: "d1b-agents", text: "Added AGENTS.md and the explain-feature skill" },
      { id: "d1b-first", text: "AI built my first screen from PLAN.md" },
      { id: "d1b-approved", text: "Instructor approved my plan" },
    ],
    resources: [
      {
        title: "Tracks",
        pills: ["Education", "Health & wellbeing", "Sustainability", "Community", "Create your own"],
        text: "Creating your own? In 5 minutes, write its **name**, **who it serves**, and **three problems** that group really has.",
      },
      {
        title: "The AI loop",
        steps: ["Plan", "Prompt", "Run it", "Explain", "Commit"],
        text: "AI writes the code. You own the product: know what each feature does, which file it's in, and where the data goes.",
      },
      {
        title: "Brainstorm with AI",
        code: `I'm a beginner coder with 6 days to build a simple website.
My track is [track]. The problem: [problem].
The person I'm helping: [person].
Give me 10 different product ideas, from the simplest to the boldest.
For each, describe the one main thing a user would do in it.`,
      },
      {
        title: "PLAN.md template",
        text: "Put this in the top folder of your repo. **How it works** is the part you'll explain on Demo Day.",
        code: `# [Product name]

## Challenge
Build a product that helps [who] to [do what] so they can [result].

## The person
[Who they are, what they do today, what's annoying about it]

## The one core feature
[One sentence]

## How it works (plain English)
1. The user opens the site and sees ...
2. They type / click ...
3. The app saves ... and shows ...

## Screens
- [Screen name]: [what's on it]

## Later (not this week)
- ...

## Tech
Plain HTML, CSS and JavaScript. Data saved in the browser (localStorage).
Hosted on GitHub Pages.

## Made by
[Your name] · [Your track]`,
      },
      {
        title: "Prompts to copy",
        code: `BUILD: Read PLAN.md. Build only [one step]. Use plain HTML, CSS and
JavaScript. Keep it simple. Then explain in 3 bullets what you changed.

EXPLAIN: Explain how [feature] works, like I'm new to coding. Which file
is it in, and where does the data go?

FIX: When I [do this], [this happens] instead of [what I expected].
Here's the error from the console: [paste]. Explain the cause, then fix it.`,
      },
      {
        title: "AGENTS.md",
        text: "Rules your AI reads before every request. Save it in the top folder of your repo.",
        code: `# Instructions for AI

- Read PLAN.md first. Only build what's in it.
- I'm a beginner. Use plain HTML, CSS and JavaScript. No frameworks.
- Save data in localStorage. No backend, no API keys.
- Change one thing at a time and keep files short.
- After every change, explain in 3 bullets what changed and how it works.`,
      },
      {
        title: "Skill: explain-feature",
        text: "A skill teaches your AI one repeatable task. Save this as \`.agents/skills/explain-feature/SKILL.md\`. Skills in VS Code chat need Copilot Student.",
        code: `---
name: explain-feature
description: Use when a student asks how a feature works or what some code does.
---

# Explain a feature to a beginner

1. Say what the feature does for the user in one sentence.
2. List the files involved and what each one does.
3. Walk through what happens step by step when the user clicks or types.
4. Say where the data is saved.
5. Use no jargon without explaining it. Keep it under 150 words.`,
      },
      {
        title: "AI tools + links",
        links: [
          ["GitHub Copilot in VS Code", "https://code.visualstudio.com/docs/copilot/overview"],
          ["Copilot free for students (GitHub Education)", "https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/enable-copilot/set-up-for-students"],
          ["Claude (18+ only)", "https://claude.ai"],
          ["VS Code: custom instructions", "https://code.visualstudio.com/docs/copilot/customization/custom-instructions"],
          ["Copilot: agent skills", "https://docs.github.com/en/copilot/concepts/agents/about-agent-skills"],
          ["Agent Skills open standard", "https://agentskills.io"],
          ["Claude Code: skills", "https://code.claude.com/docs/en/skills"],
        ],
      },
    ],
  },
  {
    n: 2,
    title: "Build the skeleton",
    goal: "Turn sketches into real pages, live online.",
    done: "Linked screens and a landing page on GitHub Pages.",
    tips: ["Ask AI for plain HTML and CSS.", "Explain code before you paste it."],
    checklist: [
      { id: "d2-hand", text: "Built a page by hand (heading, paragraph, image, link)" },
      { id: "d2-css", text: "Changed 5 CSS properties and saw what they do" },
      { id: "d2-github", text: "Created my project repo on GitHub" },
      { id: "d2-live", text: "My site is live on GitHub Pages" },
      { id: "d2-screen", text: "Built my screens from my sketches with AI" },
      { id: "d2-style", text: "Picked 2 colors and 1 font, saved in one CSS file" },
      { id: "d2-flow", text: "All pages link into a click-through flow" },
      { id: "d2-landing", text: "Landing page has problem, solution and a “Try it” button" },
      { id: "d2-explain", text: "I can explain how my pages link together" },
    ],
  },
  {
    n: 3,
    title: "Make it work",
    goal: "Get your one feature working.",
    done: "A user can finish the main task.",
    tips: ["Ask AI to explain the error first.", "Commit after every working step."],
    checklist: [
      { id: "d3-todo-hand", text: "Built the to-do app by hand" },
      { id: "d3-todo-ai", text: "Built it with AI and compared the two" },
      { id: "d3-console", text: "Read an error in the console and got AI to explain it" },
      { id: "d3-steps", text: "Wrote my feature as 3–5 plain-English steps" },
      { id: "d3-step-by-step", text: "Built the feature one step at a time" },
      { id: "d3-commits", text: "Committed after each working step" },
      { id: "d3-real-data", text: "Replaced fake data with data the user creates" },
      { id: "d3-works", text: "Core feature works end to end" },
    ],
  },
  {
    n: 4,
    title: "Save + upgrade",
    goal: "Make data stick. Add one upgrade.",
    done: "Data survives a refresh. One upgrade shipped.",
    tips: ["Behind? Skip the upgrade.", "Never put API keys on GitHub."],
    checklist: [
      { id: "d4-ls-todo", text: "Added saving to the to-do app" },
      { id: "d4-ls-app", text: "My app keeps data after a refresh" },
      { id: "d4-empty", text: "Added an empty state" },
      { id: "d4-reset", text: "Users can delete or reset data" },
      { id: "d4-live", text: "Checked it works at the live URL" },
      { id: "d4-pick", text: "Picked one upgrade" },
      { id: "d4-upgrade", text: "Upgrade finished (or core feature finished if we were behind)" },
    ],
  },
  {
    n: 5,
    title: "Polish + test",
    goal: "Make it look finished. Let classmates test it.",
    done: "Clean design, 3+ tests, broken things fixed.",
    tips: ["Watch testers. Don't help.", "Feature freeze tonight."],
    checklist: [
      { id: "d5-rules", text: "Applied the 5 design rules to every screen" },
      { id: "d5-landing", text: "Landing page matches the app" },
      { id: "d5-phone", text: "Tested and fixed on a phone" },
      { id: "d5-name", text: "App has a name and logo" },
      { id: "d5-tested", text: "3+ classmates tested my app" },
      { id: "d5-tester", text: "I tested a classmate's app" },
      { id: "d5-sort", text: "Sorted findings: broken, confusing, nice-to-have" },
      { id: "d5-broken", text: "Fixed everything broken" },
      { id: "d5-confusing", text: "Fixed the biggest confusing thing" },
      { id: "d5-freeze", text: "Feature freeze — no new features from here" },
    ],
  },
  {
    n: 6,
    title: "Ship + pitch",
    goal: "Lock the final version. Prep the pitch.",
    done: "Final live link, 5 slides, a rehearsed demo.",
    tips: ["Ask AI for tough judge questions.", "No new features today."],
    checklist: [
      { id: "d6-bugbash", text: "Bug bash done and fixes pushed" },
      { id: "d6-demo-data", text: "Demo data loaded" },
      { id: "d6-final", text: "Final version tested on a phone and the demo computer" },
      { id: "d6-readme", text: "README written" },
      { id: "d6-slides", text: "5 slides done" },
      { id: "d6-script", text: "Demo script written" },
      { id: "d6-rehearse", text: "Rehearsed twice with a timer" },
      { id: "d6-feedback", text: "Rehearsed in front of a classmate" },
      { id: "d6-backup", text: "Recorded a 30-second backup video of the demo" },
    ],
  },
  {
    n: 7,
    title: "Demo Day",
    goal: "Pitch it live.",
    done: "A 3-minute pitch and Q&A.",
    tips: ["Know how each feature works.", "You shipped. Celebrate."],
    checklist: [
      { id: "d7-rehearsal", text: "Final rehearsal on the real projector" },
      { id: "d7-url", text: "Live URL opens on the demo computer" },
      { id: "d7-backup", text: "Backup video ready" },
      { id: "d7-pitched", text: "We pitched!" },
      { id: "d7-reflection", text: "Wrote my reflection" },
      { id: "d7-next", text: "Decided what's next for my app" },
    ],
  },
];

/* "What to bring to JADE Day 1" list on the overview */
const BRING = ["Laptop", "Charger", "Pen and paper", "Yourself!"];

/* "What to download" page. Each item: what it is, a link, and how to check it worked. */
const DOWNLOADS = [
  {
    group: "Code editor",
    items: [
      {
        id: "dl-vscode", name: "Visual Studio Code",
        why: "The app you'll write and edit code in.",
        link: ["Download VS Code", "https://code.visualstudio.com"],
        check: "Open it once to make sure it starts.",
      },
    ],
  },
  {
    group: "GitHub",
    items: [
      {
        id: "dl-github", name: "GitHub account",
        why: "Where your code lives online and where your site gets published.",
        link: ["Sign up for GitHub", "https://github.com/signup"],
        check: "You can sign in at github.com and know your username.",
      },
      {
        id: "dl-desktop", name: "GitHub Desktop (optional)",
        why: "Saves and uploads your code with buttons instead of typing commands. Skip it if you'd rather use the terminal.",
        link: ["Download GitHub Desktop", "https://desktop.github.com"],
        check: "Open it and sign in with your GitHub account.",
      },
      {
        id: "dl-git", name: "Git (for terminal users)",
        why: "Lets you save and upload your code by typing commands in the terminal. You need this if you skip GitHub Desktop.",
        link: ["Download Git", "https://git-scm.com/downloads"],
        check: "Run `git --version` in Terminal (Mac) or Git Bash (Windows). On a Mac, if Git isn't installed yet, it offers to install it.",
      },
    ],
  },
  {
    group: "React",
    items: [
      {
        id: "dl-node", name: "Node.js (LTS version)",
        why: "Runs the tools that create and preview React apps. It comes with **npm**, which installs code packages.",
        link: ["Download Node.js", "https://nodejs.org/en/download"],
        check: "Run `node -v` and `npm -v` in Terminal. Each should print a version number.",
        code: "npm create vite@latest my-app -- --template react",
        codeNote: "You'll use this command to start a new React app.",
      },
    ],
  },
  {
    group: "AI",
    items: [
      {
        id: "dl-copilot", name: "GitHub Copilot in VS Code",
        why: "Your AI coding partner, right inside your editor.",
        link: ["How to set up Copilot", "https://code.visualstudio.com/docs/copilot/setup"],
        check: "In VS Code, click **Sign in to use GitHub Copilot** in the Accounts menu and sign in with GitHub. Without a paid plan you get Copilot Free.",
      },
      {
        id: "dl-claude", name: "Claude",
        banner: "Download one or the other: Claude or Codex. You don't need both.",
        why: "An AI assistant for brainstorming, planning, and writing and explaining code. Without a paid plan your use is limited, but it's still really helpful.",
        link: ["Download Claude", "https://claude.ai/download"],
        check: "Open the app and sign in.",
      },
      {
        id: "dl-codex", name: "Codex",
        why: "OpenAI's coding agent. It can read, write and run code in your project. You sign in with a ChatGPT account. Without a paid plan your use is limited, but it's still really helpful.",
        link: ["Get Codex", "https://developers.openai.com/codex/quickstart"],
        check: "Open Codex and sign in with your ChatGPT account.",
      },
    ],
  },
];

const CONTACT_EMAIL = "ct3131@columbia.edu";

/* Pre-JADE setup guide. Each step is text (use **bold** and `code`),
 * optionally followed by a code block to copy. */
const PRE_JADE = {
  goal: "Before Day 1, all students should have a GitHub account, the two apps installed and their own live page.",
  parts: [
    {
      title: "Make a GitHub account",
      short: "GitHub account",
      intro: "GitHub is where your code lives online. Think of it as Google Drive for code, with a history of every change.",
      steps: [
        "Go to [github.com](https://github.com) and click **Sign up** in the top right.",
        "Enter your email, make a password, and pick a username. Your username shows up in your website's link, so keep it simple (like `maya-codes`, not `xXmayaXx2011`).",
        "If it asks about plans or personalization, choose **Free** and skip the rest."
      ],
    },
    {
      title: "Install VS Code",
      short: "VS Code",
      intro: "VS Code is the app you'll write code in. It's like Google Docs, but for code.",
      steps: [
        "Go to [code.visualstudio.com](https://code.visualstudio.com) and click the big download button. It picks the right version for your computer.",
        "**Mac:** open the downloaded file, then drag **Visual Studio Code** into your **Applications** folder. **Windows:** open the installer and click **Next** until it finishes.",
        "Open VS Code once to make sure it works. You can close it for now.",
      ],
    },
    {
      title: "Install GitHub Desktop and sign in",
      short: "GitHub Desktop",
      intro: "GitHub Desktop moves your code between your computer and GitHub with buttons instead of typing commands.",
      warning: "GitHub Desktop is optional. If you'd rather use the terminal, skip Parts 3, 4 and 6 and follow [Using the terminal instead](#terminal) below. Everything else stays the same.",
      steps: [
        "Go to [desktop.github.com](https://desktop.github.com) and click **Download**.",
        "**Mac:** open the download and drag **GitHub Desktop** into **Applications**. **Windows:** open the installer; it sets itself up.",
        "Open GitHub Desktop and click the button to sign in to **GitHub.com**. (Don't see it? **Mac:** menu bar → **GitHub Desktop → Settings → Accounts → Sign Into GitHub.com**. **Windows:** **File → Options → Accounts → Sign Into GitHub.com**.)",
        "A box pops up saying you'll sign in with your browser. Click **Continue With Browser**.",
        "Your browser opens. Sign in to GitHub, then follow the prompts to go back to GitHub Desktop. If your browser asks to open GitHub Desktop, click **Open** or **Allow**.",
        "If GitHub Desktop asks for your name and email for your commits, keep what it suggests and continue.",
        "When you see your GitHub account in GitHub Desktop, you're connected.",
      ],
    },
    {
      title: "Make your first project (a “repository”)",
      short: "First repo",
      intro: "A repository, or **repo**, is just a project folder that Git keeps track of.",
      steps: [
        "In GitHub Desktop, click **Create a New Repository on your Hard Drive…** (or go to **File → New Repository**).",
        "**Name:** type `my-first-site`. Use lowercase letters and dashes, no spaces.",
        "**Local path:** leave it as it is. It saves into a **GitHub** folder inside **Documents**.",
        "Check the box **Initialize this repository with a README**.",
        "Click **Create repository**. Your project now exists on your computer.",
      ],
    },
    {
      title: "Add your files",
      short: "Add files",
      steps: [
        "In the top menu, click **Repository → Open in Visual Studio Code**. VS Code opens your project, and you'll see `README.md` in the left sidebar.",
        {
          text: "Hover over the sidebar and use the **New File** and **New Folder** icons to build this structure:",
          code: `my-first-site/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── images/`,
          tree: true,
        },
        {
          text: "Click `index.html` and paste this in. Change the name to yours:",
          code: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>My first site</title>
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <h1>Hi, I'm Maya!</h1>
  <p>This is my first website.</p>
  <button id="wave">Wave</button>
  <script src="js/app.js"></script>
</body>
</html>`,
        },
        {
          text: "Click `css/style.css` and paste:",
          code: `body {
  font-family: sans-serif;
  text-align: center;
  padding: 40px;
  background: #eef7f2;
}

button {
  font-size: 18px;
  padding: 10px 20px;
}`,
        },
        {
          text: "Click `js/app.js` and paste:",
          code: `document.getElementById("wave").addEventListener("click", function () {
  alert("Hello from JavaScript!");
});`,
        },
        "Save every file with **Cmd+S** (Mac) or **Ctrl+S** (Windows). A white dot on a file's tab means it isn't saved yet.",
        "Check it: open your project folder (**Documents → GitHub → my-first-site**) and double-click `index.html`. GitHub Desktop can also open the folder for you from the **Repository** menu. Your page opens in the browser. Click the button!",
      ],
      note: "The `images` folder stays empty for now. Git skips empty folders, so it shows up on GitHub once you add a picture.",
    },
    {
      title: "Save a snapshot and put it on GitHub",
      short: "Commit + publish",
      intro: "A **commit** is a saved snapshot of your project. **Publishing** uploads it to GitHub.",
      steps: [
        "Go back to GitHub Desktop. On the left you'll see your new files listed with checkmarks.",
        "At the bottom left, type a short message in the summary box, like `Add my first page`.",
        "Click **Commit to main**. (The button shows your branch name, which is usually `main`.)",
        "Click **Publish repository** at the top.",
        { text: "Uncheck **Keep this code private**. Free GitHub accounts can only make websites from public repos.", figure: "publish" },
        "Click **Publish Repository**. Your code is now on GitHub!",
      ],
    },
    {
      title: "Put your site on the internet",
      short: "Go live",
      steps: [
        "Open your repo on GitHub. Go to **github.com/your-username/my-first-site**, or in GitHub Desktop use **Repository → View on GitHub**.",
        "Click the **Settings** tab at the top of the repo. (If you don't see it, click the **···** menu, then **Settings**.)",
        "In the left sidebar, find the section called **Code, planning, and automation** and click **Pages**.",
        "Under **Build and deployment**, find **Source** and choose **Deploy from a branch**.",
        "Under **Branch**, click the dropdown that says **None** and choose **main**. Leave the folder dropdown next to it on **/ (root)**.",
        { text: "Click **Save**.", figure: "pages" },
        "Wait a few minutes (it can take up to 10), then refresh the Pages settings page. Click **Visit site** at the top. Your link looks like `https://your-username.github.io/my-first-site/`.",
        "You're on the web!!!",
      ],
    },
    {
      title: "Make a change and watch it update",
      short: "Update it",
      intro: "This is the loop you'll use all week:",
      figure: "loop",
      steps: [
        "In VS Code, change your heading in `index.html` to something new, and save.",
        "In GitHub Desktop, type a summary like `Update heading` and click **Commit to main**.",
        "Click **Push origin** at the top. This sends your new snapshot to GitHub.",
        "Wait a few minutes (up to 10), then refresh your live site. If you still see the old version, press **Cmd+Shift+R** (Mac) or **Ctrl+Shift+R** (Windows) to force a full refresh.",
      ],
    },
  ],
  extras: [
    {
      id: "terminal",
      title: "Using the terminal instead",
      short: "Terminal",
      intro: "This replaces Parts 3, 4 and 6. You make the repo on GitHub's website, copy it to your computer, then save and upload with commands.",
      steps: [
        "Check you have Git. **Mac:** open **Terminal** and run `git --version`. If Git isn't installed, your Mac offers to install it; click **Install**. **Windows:** download Git from [git-scm.com](https://git-scm.com/downloads), install it, then open **Git Bash**.",
        {
          text: "Tell Git who you are (one time only). Use the email from your GitHub account:",
          code: `git config --global user.name "Your Name"
git config --global user.email "you@example.com"`,
        },
        "On [github.com](https://github.com), click the **+** in the top right, then **New repository**. Name it `my-first-site`, choose **Public**, turn on the option to add a **README**, and click **Create repository**.",
        "On your new repo's page, click the green **Code** button and copy the **HTTPS** link.",
        {
          text: "Copy the repo to your computer (this is called **cloning**). Paste your link after `git clone`:",
          code: `cd ~/Documents
git clone https://github.com/your-username/my-first-site.git
cd my-first-site`,
        },
        "In VS Code, click **File → Open Folder** and open **Documents → my-first-site**. Now follow Part 5 to add your files.",
        {
          text: "Save a snapshot and upload it. Run these from inside your `my-first-site` folder:",
          code: `git add .
git commit -m "Add my first page"
git push`,
        },
        "The first time you push, Git asks for your username and password. **Your GitHub password won't work here.** Instead, make a token on GitHub: profile picture → **Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token**, tick **repo**, and paste the token as the password. On Windows, Git may open a browser window to sign in instead; that works too.",
        "Now do Part 7 to go live. After that, every update is the same three commands: `git add .`, `git commit -m \"what you changed\"`, `git push`.",
      ],
    },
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
const pad = (n) => String(n).padStart(2, "0");
const isOpen = (d) => d.n <= UNLOCKED_DAYS;
const allItems = DAYS.filter(isOpen).flatMap((d) => d.checklist);
const dayDone = (d) => d.checklist.filter((i) => state.checks[i.id]).length;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function currentRoute() {
  if (location.hash === "#pre-jade") return { kind: "pre" };
  if (location.hash === "#downloads") return { kind: "downloads" };
  const m = location.hash.match(/^#day-(\d)$/);
  const n = m ? Number(m[1]) : 0;
  if (n < 1 || n > DAYS.length) return { kind: "overview" };
  return isOpen(DAYS[n - 1]) ? { kind: "day", n } : { kind: "locked", n };
}

/* ---------- Nav + progress ---------- */
function renderNav(route) {
  const days = DAYS.map((d) => {
    const cls = ["step"];
    if (dayDone(d) === d.checklist.length) cls.push("done");
    if (!isOpen(d)) return `<span class="step locked" title="Day ${d.n} opens soon" aria-label="Day ${d.n}, opens soon">${d.n}</span>`;
    const current = route.kind === "day" && route.n === d.n;
    return `<a class="${cls.join(" ")}" href="#day-${d.n}" aria-label="Day ${d.n}: ${esc(d.title)}"${current ? ' aria-current="page"' : ""}>${d.n}</a>`;
  }).join("");
  $("#nav-links").innerHTML =
    `<a class="nav-link" href="#overview"${route.kind === "overview" ? ' aria-current="page"' : ""}>Overview</a>` +
    `<a class="nav-link" href="#pre-jade"${route.kind === "pre" ? ' aria-current="page"' : ""}>Pre-JADE</a>` +
    `<a class="nav-link" href="#downloads"${route.kind === "downloads" ? ' aria-current="page"' : ""}>What to download</a>` +
    `<span class="steps">${days}</span>`;
}

function renderProgress() {
  $("#overall").hidden = allItems.length === 0;
  const done = allItems.filter((i) => state.checks[i.id]).length;
  const p = pct(done, allItems.length);
  $("#overall-count").textContent = `${done}/${allItems.length}`;
  $("#overall-bar").style.width = p + "%";
  $("#overall").setAttribute("aria-valuenow", p);
}

/* ---------- Views ---------- */
function overviewView() {
  const blocks = DAYS.map((d) => isOpen(d)
    ? `<a class="block b${d.n}${dayDone(d) === d.checklist.length ? " done" : ""}" href="#day-${d.n}" aria-label="Day ${d.n}">${pad(d.n)}</a>`
    : `<div class="block b${d.n} locked" aria-label="Day ${d.n}, opens soon">${pad(d.n)}</div>`
  ).join("");

  const rows = DAYS.map((d) => {
    const done = dayDone(d);
    const total = d.checklist.length;
    if (!isOpen(d)) return `<div class="row locked">
      <span class="mono row-num">${pad(d.n)}</span>
      <span class="row-title">${esc(d.title)}</span>
      <span></span>
      <span class="mono row-soon">Opens soon</span>
      <span></span>
    </div>`;
    return `<a class="row" href="#day-${d.n}">
      <span class="mono row-num">${pad(d.n)}</span>
      <span class="row-title">${esc(d.title)}</span>
      <span class="row-bar" aria-hidden="true"><span style="width:${pct(done, total)}%"></span></span>
      <span class="mono row-count">${done}/${total}</span>
      <span class="row-arrow" aria-hidden="true">→</span>
    </a>`;
  }).join("");

  return `
    <section class="hero">
      <div class="hero-text">
        <p class="mono kicker">JADE 2027 · 7-day sprint</p>
        <h1>Build a product in 7 days</h1>
      </div>
      <div class="collage" aria-label="Days">${blocks}</div>
    </section>

    <a class="notice" href="#pre-jade">
      <span class="mono notice-tag">Start here</span>
      <span class="notice-text">Do Pre-JADE first: get GitHub set up and your first page online.</span>
      <span class="row-arrow" aria-hidden="true">→</span>
    </a>

    <section class="bring" aria-labelledby="bring-title">
      <h2 id="bring-title">What to bring to JADE Day 1</h2>
      <ul class="bring-list">${BRING.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
    </section>

    <section class="center" id="week">
      <h2>From idea to Demo Day</h2>
    </section>

    <section class="card list">${rows}</section>

  `;
}

function dayView(d) {
  const done = dayDone(d);
  const total = d.checklist.length;
  const prev = d.n > 1 ? `<a class="pill" href="#day-${d.n - 1}">← Day ${d.n - 1}</a>` : `<a class="pill" href="#pre-jade">← Pre-JADE</a>`;
  const next = d.n < DAYS.length && isOpen(DAYS[d.n]) ? `<a class="pill solid" href="#day-${d.n + 1}">Day ${d.n + 1} →</a>` : `<a class="pill solid" href="#overview">Overview →</a>`;

  return `
    <section class="hero day-hero h${d.n}">
      <div class="hero-text">
        <p class="mono kicker">Day ${pad(d.n)} / ${pad(DAYS.length)}</p>
        <h1>${esc(d.title)}</h1>
        <p class="sub">${esc(d.goal)}</p>
        <p class="done-when"><span class="mono">Done when</span>${esc(d.done)}</p>
      </div>
    </section>

    ${d.challenge ? `<div class="challenge">
      <span class="mono notice-tag">Your challenge</span>
      <p>${esc(d.challenge)}</p>
    </div>` : ""}

    <div class="split day-split">
      <section class="card" aria-labelledby="cl-${d.n}">
        <div class="check-head">
          <h2 id="cl-${d.n}">Checklist</h2>
          <span class="mono count" id="day-count">${done}/${total}</span>
        </div>
        <div class="line" aria-hidden="true"><span id="day-bar" style="width:${pct(done, total)}%"></span></div>
        <ul class="checklist">
          ${d.checklist.map((i) => `
            <li><label class="check">
              <input type="checkbox" data-id="${esc(i.id)}"${state.checks[i.id] ? " checked" : ""}>
              <span>${esc(i.text)}</span>
            </label></li>`).join("")}
        </ul>
        <p class="all-done${done === total ? " show" : ""}" id="all-done">Day ${d.n} done. Nice.</p>
      </section>

      <aside class="side">
        <section class="card">
          <p class="mono kicker">Tips</p>
          <ul class="rules">${d.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </section>
        <div class="pager">${prev}${next}</div>
      </aside>
    </div>

    ${d.resources ? `<section class="resources">
      <h2>Templates + resources</h2>
      <div class="res-grid">${d.resources.map(resourceCard).join("")}</div>
    </section>` : ""}
  `;
}

function resourceCard(r) {
  const parts = [];
  if (r.pills) parts.push(`<ul class="res-pills">${r.pills.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`);
  if (r.steps) parts.push(`<ol class="loop-steps res-loop">${r.steps.map((p) => `<li><b>${esc(p)}</b></li>`).join("")}</ol>`);
  if (r.text) parts.push(`<p>${fmt(r.text)}</p>`);
  if (r.code) parts.push(`<div class="code has-copy"><button type="button" class="copy">Copy</button><pre><code>${esc(r.code)}</code></pre></div>`);
  if (r.links) parts.push(`<ul class="rules res-links">${r.links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a></li>`).join("")}</ul>`);
  const wide = r.code ? " wide" : "";
  return `<article class="card res${wide}"><h3>${esc(r.title)}</h3>${parts.join("")}</article>`;
}

/* Tiny formatter: escapes, then turns **bold** and `code` into tags */
const fmt = (s) => esc(s)
  .replace(/`([^`]+)`/g, "<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, text, url) => url.startsWith("#")
    ? `<a href="#" data-jump="${url.slice(1)}">${text}</a>`
    : `<a href="${url}" target="_blank" rel="noopener">${text} ↗</a>`);

/* Simplified pictures of the screens students will see */
const FIGURES = {
  publish: `
    <figure class="mock">
      <div class="mock-window">
        <div class="mock-title">Publish Repository</div>
        <div class="mock-field"><span>Name</span><b>my-first-site</b></div>
        <label class="mock-check"><span class="box"></span> Keep this code private <em class="mock-tag">leave unchecked</em></label>
        <div class="mock-actions"><span class="mock-btn ghost">Cancel</span><span class="mock-btn">Publish Repository</span></div>
      </div>
      <figcaption>Simplified picture of the GitHub Desktop publish window</figcaption>
    </figure>`,
  pages: `
    <figure class="mock">
      <div class="mock-window">
        <div class="mock-title">Build and deployment</div>
        <div class="mock-row"><span class="mock-label">Source</span><span class="mock-select">Deploy from a branch ▾</span></div>
        <div class="mock-row"><span class="mock-label">Branch</span><span class="mock-select hl">main ▾</span><span class="mock-select">/ (root) ▾</span><span class="mock-btn">Save</span></div>
      </div>
      <figcaption>Simplified picture of Settings → Pages on GitHub</figcaption>
    </figure>`,
  loop: `
    <figure class="mock loop" aria-label="edit, save, commit, push, refresh">
      <ol class="loop-steps">
        <li><b>Edit</b><span>in VS Code</span></li>
        <li><b>Save</b><span>Cmd/Ctrl+S</span></li>
        <li><b>Commit</b><span>snapshot</span></li>
        <li><b>Push</b><span>upload</span></li>
        <li><b>Refresh</b><span>live site</span></li>
      </ol>
    </figure>`,
};

const contact = () =>
  `<p class="contact">Questions? Feel free to email me at <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>`;

function renderPart(p, id, kicker, extra) {
  const steps = p.steps.map((s) => {
    const step = typeof s === "string" ? { text: s } : s;
    const code = step.code
      ? `<div class="code${step.tree ? " tree" : " has-copy"}">
           ${step.tree ? "" : '<button type="button" class="copy">Copy</button>'}
           <pre><code>${esc(step.code)}</code></pre>
         </div>`
      : "";
    const fig = step.figure ? FIGURES[step.figure] : "";
    return `<li><p>${fmt(step.text)}</p>${code}${fig}</li>`;
  }).join("");
  return `<section class="card part${extra ? " extra" : ""}" id="${id}">
    <p class="mono kicker">${esc(kicker)}</p>
    <h2>${esc(p.title)}</h2>
    ${p.intro ? `<p class="part-intro">${fmt(p.intro)}</p>` : ""}
    ${p.figure ? FIGURES[p.figure] : ""}
    ${p.warning ? `<p class="warning">${fmt(p.warning)}</p>` : ""}
    <ol class="steps-list">${steps}</ol>
    ${p.note ? `<p class="part-note">${fmt(p.note)}</p>` : ""}
  </section>`;
}

function preJadeView() {
  const chips = [
    ...PRE_JADE.parts.map((p, i) =>
      `<button type="button" class="chip" data-jump="part-${i + 1}"><span class="mono">${pad(i + 1)}</span>${esc(p.short)}</button>`),
    ...PRE_JADE.extras.map((p) =>
      `<button type="button" class="chip alt" data-jump="${p.id}"><span class="mono">opt</span>${esc(p.short)}</button>`),
  ].join("");

  const parts = PRE_JADE.parts.map((p, i) => renderPart(p, `part-${i + 1}`, `Part ${pad(i + 1)}`)).join("");
  const extras = PRE_JADE.extras.map((p) => renderPart(p, p.id, "Optional", true)).join("");

  return `
    <section class="hero day-hero h-pre">
      <div class="hero-text">
        <p class="mono kicker">Before Day 1</p>
        <h1>Pre-JADE: get set up</h1>
        <p class="sub">${esc(PRE_JADE.goal)}</p>
        ${contact()}
      </div>
    </section>

    <nav class="chips" aria-label="Parts">${chips}</nav>

    <div class="parts">${parts}${extras}</div>
  `;
}

function downloadsView() {
  const groups = DOWNLOADS.map((g) => `
    <section class="dl-group">
      <h2>${esc(g.group)}</h2>
      ${g.note ? `<p class="dl-group-note">${fmt(g.note)}</p>` : ""}
      <div class="dl-list">${g.items.map((it) => `${it.banner ? `
        <p class="dl-banner"><span class="mono notice-tag">Pick one</span>${fmt(it.banner)}</p>` : ""}
        <article class="card dl-item">
          <div class="dl-main">
            <h3>${esc(it.name)}</h3>
            <p>${fmt(it.why)}</p>
            <p class="dl-check"><span class="mono">Check</span>${fmt(it.check)}</p>
            ${it.code ? `<div class="code has-copy"><button type="button" class="copy">Copy</button><pre><code>${esc(it.code)}</code></pre></div>${it.codeNote ? `<p class="dl-note">${fmt(it.codeNote)}</p>` : ""}` : ""}
          </div>
          <div class="dl-side">
            <a class="pill solid" href="${esc(it.link[1])}" target="_blank" rel="noopener">${esc(it.link[0])} ↗</a>
          </div>
        </article>`).join("")}
      </div>
    </section>`).join("");

  return `
    <section class="hero day-hero h-pre">
      <div class="hero-text">
        <p class="mono kicker">Before Day 1</p>
        <h1>What to download</h1>
        <p class="sub">Install these before JADE starts. <a href="#pre-jade">Pre-JADE</a> walks you through GitHub and VS Code step by step.</p>
        ${contact()}
      </div>
    </section>
    ${groups}
  `;
}

function lockedView(n) {
  return `
    <section class="hero day-hero">
      <div class="hero-text">
        <p class="mono kicker">Day ${pad(n)} / ${pad(DAYS.length)}</p>
        <h1>Opens soon</h1>
        <p class="sub">Day ${n} unlocks when the program reaches it. For now, get set up with Pre-JADE.</p>
        <div class="actions">
          <a class="pill solid" href="#pre-jade">Go to Pre-JADE</a>
          <a class="pill" href="#overview">Overview</a>
        </div>
      </div>
    </section>
  `;
}

function render(focus) {
  const route = currentRoute();
  renderNav(route);
  renderProgress();
  const view = $("#view");
  if (route.kind === "day") {
    view.innerHTML = dayView(DAYS[route.n - 1]);
    document.title = `Day ${route.n} · JADE 2027`;
  } else if (route.kind === "locked") {
    view.innerHTML = lockedView(route.n);
    document.title = `Day ${route.n} · JADE 2027`;
  } else if (route.kind === "downloads") {
    view.innerHTML = downloadsView();
    document.title = "What to download · JADE 2027";
  } else if (route.kind === "pre") {
    view.innerHTML = preJadeView();
    document.title = "Pre-JADE · JADE 2027";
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
    $("#day-count").textContent = `${done}/${d.checklist.length}`;
    $("#day-bar").style.width = pct(done, d.checklist.length) + "%";
    $("#all-done").classList.toggle("show", done === d.checklist.length);
    renderNav(route);
  }
  renderProgress();
});

// Part chips scroll to their part; Copy buttons copy their code block
document.addEventListener("click", async (e) => {
  const chip = e.target.closest("[data-jump]");
  if (chip) {
    e.preventDefault();
    const target = document.getElementById(chip.dataset.jump);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  const btn = e.target.closest(".copy");
  if (!btn) return;
  const text = btn.parentElement.querySelector("code").textContent;
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(btn.parentElement.querySelector("code"));
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
    btn.textContent = "Press Cmd/Ctrl+C";
  }
  setTimeout(() => { btn.textContent = "Copy"; }, 1800);
});

const resetBtn = $("#reset");
let resetTimer;
resetBtn.addEventListener("click", () => {
  if (!resetBtn.classList.contains("confirm")) {
    resetBtn.classList.add("confirm");
    resetBtn.textContent = "Click again to clear all checkmarks";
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

window.addEventListener("hashchange", () => render(true));
render(false);
