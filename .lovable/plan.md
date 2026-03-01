

## Problem

The `src/index.css` file contains several overly aggressive global CSS rules with `!important` that override the header's intentional styling:

1. **Line 688**: `.flex { flex-wrap: wrap !important; }` on mobile — forces the nav's flex container to wrap items onto multiple lines
2. **Lines 410-421**: `button { min-height: 48px !important; padding: 0.75rem 1rem !important; }` on mobile — inflates the small nav buttons (h-7) to 48px, overflowing the 64px header
3. **Lines 572-578**: Duplicate button overrides at 480px doing the same
4. **Lines 693-697**: `[style*="width"] { width: 100% !important; }` — forces the nav's inline `maxWidth: 1320px` container to 100%, breaking centering
5. **Line 628**: `* { max-width: 100% !important; }` — conflicts with fixed-position elements

## Plan (2 edits, 1 file)

### Edit `src/index.css`

1. **Add nav-specific exclusions** to the mobile button rules (lines 410-421 and 572-578): change selectors from `button` to `button:not(nav button)` so header buttons keep their compact sizing.

2. **Add nav exclusion to the flex-wrap rule** (line 688): change `.flex` to `.flex:not(nav .flex)` so the header's flex containers don't wrap.

3. **Remove the `[style*="width"]` override** (lines 693-697) — this is too destructive and breaks any element with an inline style, including the nav container.

4. **Scope the global `max-width: 100% !important`** (line 628) to exclude fixed/absolute positioned elements.

These are all CSS selector refinements in one file. No structural or visual changes — just stopping global rules from overriding the header.

