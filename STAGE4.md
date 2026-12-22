# Stage 4 proposal · Background artwork

The accepted PC and iPhone version is preserved at stage-3-accepted (edacd6c). This proposal changes no running code.

## First design to review

Start with a single original ink-wash landscape. Place a pale moon high on the right, distant mountains around the edges and a pine silhouette at lower left. Use midnight blue, charcoal and muted gold. Keep the center quiet. Show the artwork across the viewport and faintly through the clock face so it remains visible on narrow phones. Keep the existing character positions, warm light, four dots and language selector. No lettering in the artwork.

Compare this with the existing plain charcoal face at 09:27, 16:33 and 23:59 on phone and desktop. At each size check the active letters, unlit characters, corners and bottom line. Increase the charcoal overlay wherever the image competes with the clock. Aim for at least 4.5 to 1 contrast for lit text against its brightest local background.

## Controls

Add a discreet background control beside the selector. Proposed labels follow.

| English | 繁體中文 | 简体中文 |
| --- | --- | --- |
| Background | 背景 | 背景 |
| Plain | 純色 | 纯色 |
| Landscape | 山水 | 山水 |
| Automatic | 自動 | 自动 |

Keep Plain as the initial setting during the pilot. Remember a manual choice locally, independently of language. A failed image or invalid preference falls back to charcoal. Offer Automatic only when the calendar rules and art are ready.

## Later artwork and timing

1. Create a coherent series of twelve zodiac animals using the same subdued ink style. Keep the subject visible beside the face on desktop and within the upper or lower margins on phones.
2. Pilot Lunar New Year lanterns and a Mid-Autumn moon. Add seasonal scenes only after deciding whether to follow northern or southern seasons. Do not infer location from language.
3. In Automatic mode, use a festival scene first, then an enabled seasonal scene, then the current zodiac animal. Use landscape when dates are unavailable. A manual selection always wins.
4. Proposed zodiac rollover is Lunar New Year at local midnight. Verify dates against an authoritative calendar before implementation. Use a bounded local date table with explicit coverage and fallback. Recheck the date on wake, focus and midnight. Test the days before, during and after each change. Keep all clock calculations independent.

## Delivery and checks

Use original or owner-supplied licensed images served from this repository. Export portrait and landscape WebP crops, targeting 250 KB or less for the selected image. Load only the selected crop. Render the clock immediately and retain the plain surface on slow or failed loads. No tracking, location requests or external image services.

Before publishing, rerun all 4,320 readings, verify preference recovery, rotate the iPhone, resume from sleep and compare screenshots in all languages. Test missing assets and date boundaries. Restore the Stage 3 files from the tag on a new branch if rollback is needed.

## Owner decision

Approve the landscape pilot or supply a different art direction. Decide after seeing the pilot whether artwork should be on by default. Calendar automation and publication remain separate decisions.
