# ATS Resume Builder — Test Checklist

Use this list to verify all features after changes.

## 1. All form sections save to localStorage
- **How:** Fill Personal, Summary, Education, Experience, Projects, Skills, Links. Refresh the page.
- **Expected:** All entered data is still present.
- **Code:** `ResumeContext` saves `resume` to `localStorage` on every state change (`STORAGE_KEY = 'resumeBuilderData'`).

## 2. Live preview updates in real-time
- **How:** Edit name, summary, or any section in the Builder.
- **Expected:** The preview panel on the right updates immediately.
- **Code:** `ResumePreviewShell` reads `resume` from `useResume()`; context updates trigger re-render.

## 3. Template switching preserves data
- **How:** Switch between Classic, Modern, and Minimal.
- **Expected:** Only layout/typography changes; all resume content unchanged.
- **Code:** Template is in `TemplateContext`; resume is in `ResumeContext`. They are independent.

## 4. Color theme persists after refresh
- **How:** Select e.g. Burgundy, refresh.
- **Expected:** Burgundy accent still applied.
- **Code:** `resumeBuilderAccentColor` in localStorage; `useLayoutEffect` applies `--color-accent` on load.

## 5. ATS score calculates correctly
- **How:** Check score against rules: name +10, email +10, summary >50 chars +10, 1 experience w/ bullets +15, 1 education +10, ≥5 skills +10, ≥1 project +10, phone +5, LinkedIn +5, GitHub +5, action verbs in summary +10 (max 100).
- **Expected:** Sum matches displayed score.
- **Code:** `src/utils/atsScore.js` — `computeATSScore()` and `ATS_CRITERIA`.

## 6. Score updates live on edit
- **How:** Add name, then add email; watch Builder ATS card and /preview circular score.
- **Expected:** Score increases as criteria are met.
- **Code:** `ATSScoreCard` and `ATSCircularScore` use `useResume()`; score is derived from current `resume`.

## 7. Export buttons work (copy/download)
- **How:** Click "Copy Resume as Text" and "Download PDF" on /preview.
- **Expected:** Copy shows "Copied"; PDF shows toast "PDF export ready! Check your downloads." and print dialog.
- **Code:** `ExportBar.jsx` — `handleCopyText`, `handlePrint` + toast.

## 8. Empty states handled gracefully
- **How:** Load app with empty resume; view Builder and Preview.
- **Expected:** Placeholders (e.g. "Your Name"), score 0, suggestions list; no crashes.
- **Code:** Resume has defaults; preview uses `|| 'Your Name'` etc.; ATS suggests all missing items.

## 9. Mobile responsive layout works
- **How:** Resize browser to &lt; 900px or use device toolbar.
- **Expected:** Builder grid stacks to one column.
- **Code:** `index.css` — `@media (max-width: 900px)` for `.builder-grid`.

## 10. No console errors on any page
- **How:** Open /, /builder, /preview; open DevTools Console.
- **Expected:** No red errors.
- **Manual:** Run through all routes and interactions.
