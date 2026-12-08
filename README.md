# JADE 2027 · 7-Day Startup Sprint

A student guide for the 7-day startup MVP sprint. Students see each day's goal and tick off a checklist. Their progress is saved in their own browser.

## Publish with GitHub Pages

1. In this repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*.
3. Pick the **main** branch and the **/ (root)** folder, then **Save**.
4. After about a minute, the site appears at `https://ceydat709.github.io/JADE-2027/`.

## Edit the content

All content lives at the top of `app.js`:

- `DAYS`: each day's title, goal, "done when" line, tips and checklist
- `A_DAY`: the daily schedule
- `AI_RULES`: the AI rules on the overview
- `PRE_JADE` and `CONTACT_EMAIL`: the Pre-JADE setup guide and the email shown on it

After editing `styles.css` or `app.js`, bump the `?v=` number in `index.html` so browsers load the new files.

If you change a checklist item's `id`, that item's checkmark is cleared for everyone. To change only the wording, edit `text`.

## Files

- `index.html`: page layout
- `styles.css`: design
- `app.js`: content, checklists and saved progress
