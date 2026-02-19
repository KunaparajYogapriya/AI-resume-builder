# Template System + Bullet Guidance + Improvements — Verification

## 1. Templates switch layout correctly

**Steps:**
1. Go to `/builder`. In the right column you should see three tabs: **Classic** | **Modern** | **Minimal**.
2. Click **Modern**. The live preview panel should update: slightly tighter padding and spacing (smaller name, less block margin).
3. Click **Minimal**. The preview should show more whitespace (larger padding, larger block margins).
4. Click **Classic**. Layout should match the original (standard padding and spacing).
5. Go to `/preview`. Same three tabs should appear above the resume. Switch between them — the full-page resume layout (padding, spacing, name size) should change. Content and data stay the same.

**Expected:** Only layout/styling changes. No content or logic change. Clean black/white style kept.

---

## 2. Guidance suggestions appear contextually

**Experience / Projects — action verb:**
1. In an Experience or Project **Details** field, enter one line: `Worked on the API.`
2. Below the textarea you should see a subtle hint: **"Start with a strong action verb."**
3. Change the line to `Built the API.` (or `Developed`, `Designed`, `Implemented`, `Led`, `Improved`, `Created`, `Optimized`, `Automated`). The action-verb hint should disappear.

**Experience / Projects — measurable impact:**
1. In Details, enter: `Built the API.` (no numbers).
2. You should see: **"Add measurable impact (numbers)."**
3. Add a number or % (e.g. `Built the API serving 10k requests/day.`). The numbers hint should disappear.

**Expected:** Hints are inline below the textarea. Input is never blocked; user can type freely.

---

## 3. Top 3 Improvements panel

**Steps:**
1. On `/builder`, under the ATS score bar and score number, find the section **"Top 3 Improvements"**.
2. With empty or minimal data you should see up to 3 bullets, e.g.:
   - Add at least 2 projects.
   - Add measurable impact (numbers) in bullets.
   - Expand summary (target 40+ words).
   - Add more skills (target 8+).
   - Add internship or project work.
3. Fix items (e.g. add 2 projects, add numbers in bullets, expand summary). The list should update and shrink. At most 3 items at a time.

**Expected:** Section title is "Top 3 Improvements". Logic: <2 projects, no numbers, summary <40 words, skills <8, no experience. Order as above. Score logic unchanged.

---

## 4. Score stability and template

**Steps:**
1. Note the ATS score on `/builder` with some data.
2. Switch template (Classic → Modern → Minimal). Score and "Top 3 Improvements" should not change.
3. Change content (e.g. add a project). Score should update as before. Template still only affects layout.

**Expected:** Template switching does not affect score. ATS score logic from previous step remains intact.

---

## 5. Persist template choice

**Steps:**
1. On `/builder` or `/preview`, select **Modern**.
2. Refresh the page. The selected tab should still be **Modern** and the layout should match.
3. Open a new tab, go to `/preview`. Layout should be **Modern** (same stored choice).
4. Change to **Minimal**, refresh. **Minimal** should persist.

**Expected:** Selected template is stored in `localStorage` under `resumeBuilderTemplate`. Load and save work across refresh and across /builder and /preview.
