# Blog Hero Image Prompts — November 2026 Catch-Up Batch (7 posts)

Written 2026-11-30 for the Nov 5 – Nov 29 blog batch.

## Delivery spec

- **Aspect ratio:** 16:9
- **Target filenames:** exactly the post slug, `.webp` — see each prompt below. The loader resolves `/blog/<full-slug>.webp`, so the name must match character for character.
- **Conversion:** `node scripts/convert-blog-heros.mjs` after the originals land. It skips any filename referenced by an existing blog JSON, so the eight legacy WordPress `.jpg` heroes are safe.
- **Where they render:** in-article, **no text overlay**, on a near-black page. **Hold exposure back.** A bright, punchy frame looks wrong here and reads as stock. No headline room needs reserving.
- **Hard rules:** no people, no hands, no branding, no legible text anywhere in frame.
- **Why the prompts avoid naming hardware:** prompts that ask a model to render a specific mechanical assembly fail reliably (the 2026-09-23 Gardner batch: all 5 failures were the 5 prompts naming hardware). Every prompt below is either **one clear hero object** or **a wide environmental scene**, and the one topic that genuinely needed hardware shows the *evidence* instead.

## Universal preamble (prepend to every prompt)

> Shot on a Sony A7 IV with a 35mm f/1.8 prime, Kodak Portra 400 film emulation. Documentary editorial photography, not advertising. Natural available light only, no flash, no artificial rim lighting. Subtle 35mm film grain, slight chromatic aberration at the frame edges, mild corner vignetting, imperfect focus falloff. Muted desaturated palette, restrained contrast, shadows retained rather than lifted. Real lived-in Southern California residential context. Nothing staged, nothing glossy, no people, no hands, no text, no logos, no watermarks. 16:9.

---

## 1. `wind-driven-rain-stucco-window-leaks-southern-california.webp`

**Primary:** Exterior corner of a 1990s Southern California stucco tract home during a windy winter storm, shot from the yard looking up at a second-storey window. Rain visibly driving sideways across the wall rather than falling vertically, streaking horizontally over the cream-coloured stucco and darkening it in an uneven band beneath the window sill. Red clay tile roof edge at the top of frame. Overcast flat grey daylight, mid-afternoon, no sun. Water sheeting off the sill. ISO 800, f/4, 1/250s to hold the rain streaks. Palette: wet grey-beige stucco, slate sky, terracotta tile. Mood: ordinary house on an ordinary bad weather day.

**Fallback:** Same house corner, shot after the storm — wall still dark with moisture, a vertical drying stain running down the stucco from the lower corner of the window, puddled water on the concrete walkway below, flat overcast light.

---

## 2. `document-water-damage-insurance-claim-photos.webp`

**Primary:** Interior residential hallway with water damage, no people. A section of painted drywall at the base of the wall is stained with a visible tidemark about eighteen inches up, the paint blistered and the white baseboard swollen and separating from the wall. A retractable metal tape measure lies on the floor on the carpet beside the baseboard, extended a short way, as if set down. Light comes from a doorway out of frame to the left, flat and indirect, late morning. ISO 1600, f/2.8, shallow depth of field falling off along the hallway. Palette: muted beige carpet, off-white wall, grey water staining. Mood: quiet, evidentiary, unresolved.

**Fallback:** Same hallway, wider — the full stained wall section with the swollen baseboard, cupped laminate flooring at the wall edge, and a small pooled area of water on the floor catching the indirect window light. No tape measure, no objects.

---

## 3. `who-rebuilds-after-water-damage-dry-out.webp`

**Primary:** Residential room mid-restoration with the drywall cut away in a clean straight horizontal line at roughly four feet, exposing vertical wood framing studs and the empty cavities between them. Bare plywood subfloor, flooring already removed. The cut line is deliberate and level, the kind a professional makes, not ragged demolition. Room is empty of furniture and empty of equipment. Daylight from an uncovered window at the far end, flat and cool, raking across the studs. ISO 1250, f/4. Palette: pale pine framing, chalky white drywall edge, grey plywood, cool daylight. Mood: paused work, a room waiting.

**Fallback:** Same room from a lower angle along the baseboard line, the cut drywall edge running away from camera in perspective, studs receding, subfloor dominating the lower third of frame.

---

## 4. `frozen-pipe-burst-inland-empire-high-desert.webp`

> This is the prompt that would have named hardware. It shows the freeze *condition* instead of a pipe — a bare copper line rendered on a wall is exactly the kind of detail that comes back looking fake.

**Primary:** Wide exterior shot at first light on a hard freeze morning in an inland Southern California valley. Heavy white frost covering a residential front lawn and the base of a cream stucco wall, frost picked out on the blades of grass and on the edge of a concrete walkway. Low warm sunrise light raking in from the left at a very shallow angle, long shadows, breath-cold blue in the shadow areas. Red tile roofline and a bare winter tree silhouetted against a pale clear sky at the top of frame. No people, no cars, no hardware. ISO 400, f/5.6, deep focus. Palette: silver-white frost, cold blue shadow, thin amber sunrise, muted stucco. Mood: still, cold, early, nobody awake yet.

**Fallback:** Tighter on the frost itself — the boundary where sunrise light has begun melting frost off one half of a lawn while the shaded half is still white, concrete walkway edge running through frame, shallow depth of field.

---

## 5. `holiday-cooking-grease-sewer-backup.webp`

**Primary:** One clear hero object: a used dark metal roasting pan sitting on a kitchen counter, holding a shallow pool of turkey drippings that have cooled and congealed into an opaque pale solid with a dull matte surface and a visible skin where it set. Browned residue baked around the inside walls of the pan. Domestic kitchen counter, granite or laminate, softly out of focus behind. Window light from the side, flat and cool, late afternoon. ISO 1600, f/2.2, very shallow depth of field so only the surface of the congealed fat is sharp. Palette: dull cream-beige fat, dark scorched metal, muted counter tones. Mood: the morning after, unglamorous, honest.

**Fallback:** Same pan photographed from directly overhead against the counter, the congealed surface filling most of the frame, pan rim cropped by the frame edges, side window light low and flat.

---

## 6. `crawl-space-water-after-rain-raised-foundation.webp`

**Primary:** Interior of a residential crawlspace beneath a raised-foundation home, shot low and level with the ground. Standing water pooled across bare dark earth, holding a dim reflection. Short concrete pier blocks rising out of the water, wood floor joists and subfloor overhead crossing the top of frame. A single shaft of daylight entering from a foundation vent at the far left, falling across the water surface and falling off quickly into darkness. Heavily shadowed, underexposed by intent — most of the frame is dark. ISO 3200, f/2.8, visible sensor noise acceptable and wanted. Palette: near-black earth, cold grey water reflection, pale concrete, dim warm daylight wedge. Mood: confined, damp, somewhere nobody looks.

**Fallback:** Same crawlspace, camera angled slightly upward to put the underside of the subfloor and joists across the upper half of frame with dark water below, vent light entering from behind camera right.

---

## 7. `christmas-tree-holiday-decoration-fire-safety.webp`

**Primary:** A decorated live Christmas tree standing in a dim residential living room, photographed in the evening with the room lights off and only the tree's own string lights illuminating the scene — warm small points of light, heavily bokehed, no legible shapes or text on any ornament. The lower branches are visibly dry and drooping, and a noticeable scatter of fallen brown needles has collected on the floor and on the carpet around the base of the tree. Tree base and stand lost in shadow. Plain wall and an unlit doorway behind. ISO 3200, f/1.8, very shallow depth of field, soft focus falloff into the dark room. Palette: warm amber light points, deep green-black foliage, near-black room, dry brown needles. Mood: late in the season, quiet, slightly past its time.

**Fallback:** Tighter and lower — the floor at the base of the tree, fallen dry needles scattered across carpet in the foreground sharp, the illuminated lower branches soft and out of focus above, the rest of the room black.

---

## After the images land

1. Confirm they landed in **this** repo's `public/blog/` and not another client's — this has gone wrong in both directions (the Nov 3 batch's images arrived in `swat-plumbing/public/blog/`).
2. Review each against its prompt before converting. Check the frame reads at thumbnail size on the `/news` index card.
3. Convert: `node scripts/convert-blog-heros.mjs`
4. **Correct each post's `imageAlt` to describe the delivered photo.** The four alts revised on 2026-11-30 describe what was *requested*; if a delivered frame differs, the alt follows the photo.
5. `rm -rf .next && pnpm build`, then `pnpm exec tsc --noEmit` **after** the build.
6. `python <scratchpad>/validate_posts.py` — the hero-missing failures should clear.
7. `node ~/agency/tools/blog-link-audit.mjs gallagher-restoration` must exit clean.
8. Stage explicitly by path. **Never `git add -A`** — five stray untracked files are still sitting in `public/blog/`.
