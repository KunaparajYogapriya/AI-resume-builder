# Design edge-case audit

## 1. Gradients, glassmorphism, neon colors

**Expected:** None — flat, calm, intentional.

**Check:** No `gradient`, `linear-gradient`, `radial-gradient`, `glass`, `blur`, `backdrop`, `neon`, `box-shadow`, or decorative `rgba`/`opacity` in the codebase.

**Result:** ✅ Handled correctly

---

## 2. Body text wider than 720px on desktop

**Expected:** No — text blocks max 720px for comfortable reading.

**Check:** All long-form content lives inside a wrapper with `maxWidth: 720`:
- `StepPage.jsx`: `<div style={{ maxWidth: 720 }}>` wraps the step copy and actions.
- `RbProof.jsx`: `<div style={{ maxWidth: 720 }}>` wraps sections and links.
- Build panel is a utility/form area, not body copy; main reading is in the workspace and constrained.

**Result:** ✅ Handled correctly

---

## 3. Non-standard spacing (8/16/24/40/64px only)

**Expected:** All spacing from the scale; no 13px, 27px, etc.

**Fixes applied:**
- `TopBar`: `minHeight: 48` → `var(--space-40)` (40px).
- `ProofFooter`: `minHeight: 44` → `var(--space-40)` (40px).
- `BuildPanel`: `minWidth: 280` → `256` (64×4, scale multiple); `borderRadius: 6` → `8`.
- `TopBar` badge: `borderRadius: 6` → `8`.
- `StepPage` buttons/span: `borderRadius: 6` → `8`.
- `RbProof` button: `borderRadius: 6` → `8`.
- `index.css`: `border-radius: 6px` → `var(--radius)` (8px); added `--radius: 8px`.

**Result:** ✅ Handled correctly (after fixes)
