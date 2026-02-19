# Proof & Submission — Verification Steps

## Shipped logic

**Status shows "Shipped" only when all of the following are true:**

1. **All 8 steps completed** — Each of the 8 step artifacts is present in localStorage (`rb_step_1_artifact` … `rb_step_8_artifact`). Completing a step (e.g. "It Worked" / screenshot) sets the artifact for that step.
2. **All 10 checklist tests passed** — On `/rb/proof`, the 10 checkboxes under "Checklist" are all checked. Stored in `rb_checklist` (JSON array of 10 booleans).
3. **All 3 proof links provided and valid** — Lovable Project Link, GitHub Repository Link, and Deployed URL must be non-empty and parse as valid `http:` or `https:` URLs. Stored in `rb_final_submission` (JSON object `{ lovable, github, deploy }`).

**Otherwise:** Status remains **"In Progress"** (muted badge in TopBar).

---

## Proof validation

- **URL validation:** Implemented in `BuildContext` via `isProofLinkValid(url)`. Uses `new URL(url)`; valid only if protocol is `http:` or `https:`. Empty string is invalid for "all links provided" but does not show a red error (optional until submit).
- **Inline validation on `/rb/proof`:** Each of the three inputs shows a red border and "Enter a valid URL (...)" when the field is non-empty and fails validation.
- **Persistence:** Proof links are saved to `localStorage` under key `rb_final_submission` on every change. Checklist is saved under `rb_checklist`.

---

## Verification steps (manual)

1. **Shipped stays "In Progress" until everything is done**
   - Go to `/rb/proof`. TopBar should show "In Progress".
   - Complete all 8 steps (visit each step, use Build panel to mark "It Worked" or add artifact).
   - Return to `/rb/proof`. Check all 10 checklist boxes.
   - Leave one proof link empty or invalid. Badge should still be "In Progress".
   - Fill all three links with valid URLs (e.g. `https://example.com`). Badge should change to **"Shipped"** (green).

2. **Proof validation**
   - Enter `not-a-url` in Lovable Project Link. Red border and error message should appear.
   - Enter `https://lovable.app/...`. Red border and error should clear.
   - Repeat for GitHub and Deployed URL.

3. **Copy Final Submission**
   - Click "Copy Final Submission". Paste into a text editor.
   - Confirm format matches:
     - Header line with dashes
     - "AI Resume Builder — Final Submission"
     - Lovable Project / GitHub Repository / Live Deployment (with your links or "(not provided)")
     - "Core Capabilities:" and the 5 bullet points
     - Closing dashes

4. **Completion message**
   - When status is Shipped, the calm message **"Project 3 Shipped Successfully."** appears at the top of the proof page. No confetti or flashy animations.

5. **Checklist lock**
   - Do not mark as Shipped unless all 10 checkboxes are checked. Uncheck one; badge should revert to "In Progress" if it was Shipped.

6. **Persistence**
   - Refresh the page after entering proof links and checking some checklist items. Links and checklist state should persist from `rb_final_submission` and `rb_checklist`.
