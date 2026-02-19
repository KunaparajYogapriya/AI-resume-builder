# Export + Validation — Verification

## 1. PDF print styling works

**Steps:**
1. Go to `/preview` with some resume data.
2. Click **"Print / Save as PDF"**.
3. In the print dialog, choose "Save as PDF" (or print to paper).

**Expected:**
- Only the resume content is visible (no header, no "Builder | Preview | Proof", no template tabs, no export buttons).
- White background; black text; no colored accents.
- Clean margins and consistent spacing.
- Sections (Education, Experience, Projects, etc.) do not split awkwardly across pages (page-break-inside: avoid on sections).
- No cut-off sections.

**How it works:** `.no-print` hides the header and the export/template bar. `.resume-print-area` is styled for print (white bg, black text, padding). Section elements have `page-break-inside: avoid`.

---

## 2. Plain-text copy works

**Steps:**
1. On `/preview`, click **"Copy Resume as Text"**.
2. Paste into a text editor (e.g. Notepad).

**Expected:** Plain-text version with this structure:
- Name (first line)
- Contact (email · phone · location)
- Summary (heading + content)
- Education (heading + each entry: school, degree/dates, details)
- Experience (heading + each entry: role, company/dates, details)
- Projects (heading + each entry: name, dates, details)
- Skills (heading + content)
- Links (heading + URLs)

Empty sections are omitted. No HTML or markdown.

---

## 3. Validation warning (advisory only)

**Steps:**
1. Clear name and remove all experience and projects (or leave name empty only, or leave experience/projects empty only).
2. Go to `/preview`.

**Expected:** A calm message appears: **"Your resume may look incomplete."** Next to or near the export buttons. Export is **not** blocked: you can still click "Print / Save as PDF" and "Copy Resume as Text".

**Trigger:** Warning shows when name is missing **or** when there is no experience and no projects (at least one project or one experience entry with some content is required to hide the warning).

---

## 4. Layout precision

- No section overlap: sections use consistent margin (e.g. `marginBottom: t.blockMargin`).
- Spacing scale: 8/16/24/40/64 used in templates and print.
- No text overflow: `overflowWrap: 'break-word'` and `wordBreak: 'break-word'` on the resume article so long URLs or words wrap.

---

## Quick checklist

| Check | How to verify |
|-------|----------------|
| Print shows only resume, white bg, no UI | Print / Save as PDF → preview shows resume only |
| Copy as text | Copy Resume as Text → paste in Notepad → see Name, Contact, Summary, … |
| Warning when incomplete | Empty name or no experience+projects → message shown, export still works |
| No block on export | Buttons always clickable; warning is advisory only |
