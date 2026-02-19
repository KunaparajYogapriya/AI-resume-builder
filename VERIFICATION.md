# AI Resume Builder — Autosave + ATS v1 Verification

## 1. Persistence after refresh

**Steps:**
1. Open `/builder`.
2. Fill in at least: name, summary (a few words), one skill, and one experience role/company.
3. Refresh the page (F5 or Ctrl+R).

**Expected:** All form fields and the live preview show the same data. No data loss.

**How it works:** Data is stored under `localStorage.resumeBuilderData`. On load, `ResumeContext` reads from that key and hydrates state; every state change triggers a `useEffect` that writes the full resume object back to localStorage.

---

## 2. Score changes live while editing

**Steps:**
1. Open `/builder` with empty or minimal data. Note the **ATS Readiness Score** (e.g. 0–20).
2. Add a summary with 50 words → score should increase (+15 when in 40–120 range).
3. Add a second project → +10.
4. Add one experience entry → +10.
5. Add 8+ comma-separated skills → +10.
6. Add a GitHub or LinkedIn URL → +10.
7. Add a number in an experience or project bullet (e.g. "Improved performance by 30%") → +15.
8. Complete one education entry (school, degree, dates) → +10.

**Expected:** The score meter and number update as you edit. No page refresh needed. Score is capped at 100.

**How it works:** `ATSScoreCard` uses `useResume()` and calls `computeATSScore(resume)` and `getATSSuggestions(resume)` on every render. Form changes update context → re-render → new score/suggestions.

---

## 3. Live preview is real and empty sections hidden

**Steps:**
1. Start with empty form. Preview shows placeholder name/contact and no sections (or only header).
2. Add only a summary. Preview shows **Summary** section only.
3. Add one education (school, degree, dates). Preview shows **Education**.
4. Add experience, projects, skills, links. Preview shows **Experience**, **Projects**, **Skills**, **Links** only when each has content.
5. Clear summary. **Summary** disappears from preview.

**Expected:** Preview content matches form content. Sections with no content are not shown. Section headers: Summary, Education, Experience, Projects, Skills, Links.

---

## 4. Suggestions (3 max) under score

**Steps:**
1. Open `/builder` with empty or sample data.
2. Check the block under the score meter. You should see up to 3 bullet suggestions, e.g.:
   - "Write a stronger summary (40–120 words)."
   - "Add at least 2 projects."
   - "Add measurable impact (numbers) in bullets."
   - "Add more skills (target 8+)."
   - "Add a GitHub or LinkedIn link."
   - "Add at least one experience entry."
   - "Complete education fields (school, degree, dates)."
3. Fix items (e.g. add 2 projects, 8 skills). Corresponding suggestions disappear. New ones may appear until at most 3 are shown.

**Expected:** At most 3 suggestions at a time, based on what’s missing for the ATS criteria.

---

## 5. Routes and design unchanged

**Check:** Routes remain `/`, `/builder`, `/preview`, `/proof` and all `/rb/*` step routes. No new routes. UI still uses KodNest Premium (off-white background, serif headings, 8/16/24/40/64 spacing, accent used sparingly). ATS card uses same design tokens (border, radius, muted text, no extra colors).

---

## ATS Score v1 breakdown (deterministic, cap 100)

| Criteria | Points |
|----------|--------|
| Summary 40–120 words | +15 |
| At least 2 projects | +10 |
| At least 1 experience | +10 |
| Skills ≥ 8 items (comma-separated) | +10 |
| GitHub or LinkedIn link | +10 |
| Any experience/project bullet contains a number (%, k, M, digits) | +15 |
| At least one education entry with school + degree + dates | +10 |

**Total max:** 80 (all criteria). Cap applied: `Math.min(100, score)`.
