# Krewe de 30 page for theatlasstudios.com

A self contained static page: one `index.html` plus its images and videos. No build step and no libraries; fonts load from Google Fonts.

## Where it goes

Put this whole folder on the site so it is served at **theatlasstudios.com/krewe**. Keep every file in the same folder as `index.html`, because the page loads them by relative path.

- **Next.js on Vercel:** copy the folder to `public/krewe/`. Next serves it at `/krewe/index.html`. To make `/krewe` work too, add a rewrite in `next.config.js`:
  ```js
  async rewrites() { return [{ source: '/krewe', destination: '/krewe/index.html' }]; }
  ```
- **Plain static hosting:** upload the folder as `/krewe/`.

## Settings at the top of the script in index.html

| Setting | What it does |
| --- | --- |
| `TICKETS_URL` | Paste the Ticket Tailor link to switch the ticket buttons on |
| `RAISED` | Dollars raised or committed, shown on the balcony tracker: one bead per $100, 50 beads to the $5,000 goal |
| `GOAL`, `STRETCH` | 5000 and 10000. At the goal the strand is full, the medallion glows and the wall lanterns light; at the stretch goal the gas lamps down the street light |
| `ATELIER_LOOP` | The atelier loop video (clip 5), krewe-atelier-loop.mp4 |
| `RAISED_SHEET_URL` | Live total. Publish a Google Sheet to the web as CSV and paste the link; the page reads the first number in it every minute and the strand fills to match. Leave empty to use `RAISED` |
| `AGAPE_DONATE_URL` | Agape's direct giving link. Turns on the Give directly to Agape button |
| `TEE_FRONT`, `TEE_BACK` | The tee images, front and back (`krewe-tee-front.webp`, `krewe-tee-back.webp`). The Tee section shows once `TEE_FRONT` is set |
| `TEE_DETAILS` | Optional close ups of the print, shown beside the size chart, e.g. `{src:'krewe-tee-detail-front.jpg', cap:'FRONT, UP CLOSE'}` |
| `TEE_SIZES` | The size chart line, `['S','M','L','XL','2XL','3XL']`. Change it to match the shirt blank |
| `FOUNDING` | Founding Krewe names, shown as engraved brass plaques with a count out of 30 |
| `PARTNERS` | Partner logos for the thank you strip, e.g. `{name:'Aguasol', logo:'partner-aguasol.png', url:'https://...'}`. Hidden while empty |

## How the opening works

1. `krewe-march.mp4` plays once on load. Partway through, `lettering-crop.webp` is revealed over the wall with a left to right brush mask.
2. When the march ends, the still `wide.jpg` shows with a flickering lamp glow and drifting dust.
3. Scrolling scrubs `krewe-scrub.mp4` (street to shutters, then into the atelier).
4. `krewe-atelier-loop.mp4` plays (sewing machine running) and the Story copy fades in.
5. Scrolling on scrubs `krewe-scrub2.mp4` (the turn to the doorway, then the boy walking to the mirror).
6. `fitting.jpg` holds with the cause copy ("Avery turns 30. So does Agape."). `krewe-fitting-loop.mp4` plays behind it.

Screens close to square or wider get this scene. Phone shaped screens currently get the vertical flyer (`tall.jpg`) until vertical versions of the clips are made.

## Files

| File | Use |
| --- | --- |
| index.html | The page |
| krewe-march.mp4 | Parade march in (plays once) |
| krewe-scrub.mp4 | Camera move into the atelier (scroll controlled) |
| march-poster.jpg | First frame of the march, shown while it loads |
| wide.jpg, wide-ext.jpg | Street painting, and a taller version for screens narrower than 16:9 |
| lettering-crop.webp | "The Feast Before the Fast" lettering for the brush reveal |
| atelier.jpg | Atelier painting, shown while the loop loads |
| krewe-atelier-loop.mp4 | Atelier loop with the sewing machine running |
| tall.jpg, tall-ext.jpg | Vertical flyer for phones |
| wall.jpg, velvet.jpg | Section background textures |
| logo.png | Atlas monogram (used as a CSS mask) |
| krewe-scrub2.mp4 | Turn to the doorway and the boy at the mirror (scroll controlled) |
| fitting.jpg | Fitting room painting |
| krewe-fitting-loop.mp4 | Fitting room loop (the boy at the mirror) |
| krewe-scrub3-fwd.mp4, krewe-scrub3-rev.mp4 | Move 3, one scroll: turn to the French doors, out to the stairs, down into the courtyard (about 15.4 s, forward and reverse, retimed from the original clips 8, 9, 10a and 10b) |
| garden.jpg | Courtyard painting from the foot of the stairs |
| krewe-garden-loop.mp4 | Courtyard loop (fountain, candles, the three guests talking) |
| krewe-scrub4-fwd.mp4, krewe-scrub4-rev.mp4 | Move 4, one scroll: the guests leave through the gate, the camera turns left to the mask wall and pushes in (about 13.2 s) |
| masks.jpg | Close view of the mask wall, five masks above blank brass plaques |
| krewe-masks-loop.mp4 | Mask wall loop (feathers and ribbon stir, lanterns flicker) |
| krewe-scrub5-fwd.mp4, krewe-scrub5-rev.mp4 | Move 5, one scroll: Avery walks in wearing a gold half mask, turns and smirks (about 3.6 s) |
| finale.jpg | Final pose painting, Avery beside the mask wall |
| krewe-tee-front.webp, krewe-tee-back.webp | The tee for the page: front (Atlas) and back (the Krewe's street), 2560 x 2418, transparent, same canvas and scale |
| krewe-tee-front.png, krewe-tee-back.png | Masters of the same two images (transparent PNG, sRGB, about 3% margin, no shadow). Not loaded by the page; keep them for reuse |
| krewe-tee-detail-front.jpg, krewe-tee-detail-back.jpg | Close ups of the front and back print, shown beside the size chart |
| krewe-balcony.jpg | The Strand: the flyer's balcony (Agape plaque engraved), the tracker's base painting |
| krewe-balcony-lanterns.webp | The wall lanterns lit, an overlay shown at the $5,000 goal |
| krewe-balcony-street.webp | The street's gas lamps lit, an overlay shown at the $10,000 stretch goal |
| krewe-beads.webp | The painted beads, a sprite of 8 columns (4 unlit, 4 lit) by 4 rows (plum, emerald, gold, Founding gold) |
| krewe-medallion.webp | The Krewe de 30 medallion, unlit and lit side by side |
| krewe-line.jpg | The Plan: the second line painting, seven marchers |
| krewe-parade-1.webp to krewe-parade-7.webp | The Plan on laptops: the seven stop paintings, one per marcher (1600 x 900) |
| krewe-parade-loop1.mp4 to krewe-parade-loop6.mp4 | The dancing loop at each stop, I to VI. Each starts and ends on its stop painting |
| krewe-parade-move1.mp4 to krewe-parade-move6.mp4 | One scroll forward: the line dances forward one marcher (move N goes from stop N to stop N+1) |
| krewe-parade-back1.mp4 to krewe-parade-back6.mp4 | The same moves in reverse, for scrolling back up |
| krewe-parade-finale.mp4, krewe-parade-beckon.mp4 | Stop VII: the plum parasol dancer spins to face the viewer and waves them in (plays once), then her beckon loops |
| krewe-og.jpg | Link preview image (1200 x 630), used by `og:image` and `twitter:image` at https://theatlasstudios.com/krewe/krewe-og.jpg |

## Changes made on the live site (keep these in future versions)

The live `index.html` at theatlasstudios.com/krewe has these edits on top of this version. Start any new version from the live file, or carry them over.

1. **One scroll per move.** The scene is one screen tall (`.scene{height:100vh}` on landscape), not a long scroll-scrubbed track. One small scroll (wheel, swipe, arrow key or the Scroll cue) plays the next move forward; one small scroll up plays it back. Stops: street, atelier (Story copy), fitting room (Cause copy). Past the fitting room the page scrolls normally, and it works every time you come back to the top. You can reverse mid-move from the same frame.
2. **Faster clips for this:** `krewe-scrub-fwd.mp4` / `krewe-scrub-rev.mp4` (move 1, about 6.8 s) and `krewe-scrub2-fwd.mp4` / `krewe-scrub2-rev.mp4` (move 2, about 9.5 s). These are retimed with a gradual speed curve, not an even speed-up: camera-only stretches run faster (the near-still hold on the closed shutters at 5.5x, the empty doorway before the boy at 6.5x so he steps in about 2 s in), the zoom eases in and out, and the boy walks at real speed, plus `<video id="vrev">` and `<video id="vrev2">` layers. The original `krewe-scrub.mp4` and `krewe-scrub2.mp4` stay as sources.
3. **Save the Date block** (`.call`) sits just under "The Feast Before the Fast" on desktop, centered on the lettering, placed by `placeCall()` from the lettering's position.
4. **Bigger Story copy on desktop:** `.storyx` width `min(760px,40.5vw)`, h2 `clamp(32px,3.5vw,62px)` with `text-wrap:balance`, body `clamp(17px,1.5vw,25px)`, italic line `clamp(21px,1.95vw,32px)`, kicker `clamp(14px,1.15vw,18px)`.
5. **Hosting:** the site serves the page at `/krewe` (no trailing slash), so `vercel.json` rewrites each of these file names from the site root to `/krewe/`. Any new file name needs adding there.
6. **Move 3 and The Feast (added Dec 30, 2026).** A fourth stop, the courtyard, after the fitting room: one scroll plays `krewe-scrub3-fwd.mp4` (clips 8, 9, 10a and 10b joined, then retimed on a gradual curve: 3.2x while the camera pans from the boy to the doors, 5x through the hover at the doors, 1.4x for the swing around the stair post, 5x while the stairwell lanterns come on, reaching real speed just before the guests appear. Clip 10b, where the camera starts tracking the group, plays at 0.85x using motion-interpolated in-between frames so the group's pace stays even across the 10a to 10b handoff), one scroll up plays `krewe-scrub3-rev.mp4`. The courtyard shows `garden.jpg` and loops `krewe-garden-loop.mp4`, with The Feast overlay (`#feastx`): the toast, the reveal and the beads, the time, venue and dress code, and a mini countdown plaque. `LAST=3` sets the final stop. Jumping down the page any other way lands in the courtyard.
7. **Laptops skip repeated sections.** On landscape screens `#feast`, `#plan` and `#cause` are hidden (the scenes tell that part), so Join the Krewe comes right after the scene. Phones still show every section.
8. **Dress code:** cocktail attire in krewe colors (plum, gold, emerald), in the Feast overlay, the Feast facts and the FAQ.
9. **Copy appears early.** Each scene's copy fades in partway through its forward move, once the scene behind it settles, without waiting for the move to end: `REVEAL=[5.0,7.1,10.0]` seconds into moves 1, 2 and 3. Scrolling back hides it right away.
10. **Smooth speed curves.** All three moves are retimed on a smoothed speed curve (no sudden speed changes), with near-still stretches shortened and anyone walking always at real speed.
11. **Courtyard handoff.** On arriving in the courtyard, the walk video stays showing under `garden.jpg` while it fades in (as the fitting room already did), so the fitting room no longer flashes through before the loop.
12. **Moves 4 and 5, the mask wall and the finale (added Dec 31, 2026).** Two stops after the courtyard. Stop 4, the mask wall: `masks.jpg` with `krewe-masks-loop.mp4`, the tier names and prices printed on the brass plaques as live text (`.pq`), and a clickable area over each mask (`.mk`). Hovering a mask (or tapping it on touch) fills the panel on the left wall (`#maskx`) with that tier's price, name, perks and a button; a second tap, or the button, scrolls to that tier's card in Join the Krewe and flashes it. The panel reads the same `tiers` list as the cards, so a perk change shows in both, but a new name or price must also be changed in the two `.pq` and `aria-label` spots. Stop 5, the finale: `finale.jpg` after `krewe-scrub5-fwd.mp4`, and "The Feast Before the Fast" (`#title2`, the same `lettering-crop.webp` and brush mask as the opening) brushes onto the wall above the masks. `LAST=5`, so jumping down the page lands on the finale. `REVEAL[3]=10.1`, `REVEAL[4]=3.2`. Both moves keep the handoff: the move stays under the painting while it fades in, going forward and back. Nothing in moves 1 to 3 or the courtyard changed.
13. **Mask wall fixes (Dec 31).** Hidden copy overlays no longer catch the mouse (`.storyx:not(.on){pointer-events:none}`), so hovering works on every mask, The Krewe and The Court included. Plaque text is larger and bolder (`.pq b` 0.78cqw, `.pq em` 0.56cqw bold) and the panel text is larger. The panel fades in at `REVEAL[3]=9.8` s; the plaque names appear when the camera settles on the wall and stay on through the finale walk-in and the finale (clicks only work at the mask wall). The courtyard copy now fades in at `REVEAL[2]=10.0` s.
14. **Fluidity pass (Dec 31).** Near-still tails trimmed: the settle into the atelier (move 1, now 6.8 s), the boy at the mirror (move 2, now 9.5 s) and the last beat of the finale walk-in (move 5, now 3.6 s). Move 4's ending was a quick dissolve between two framings that didn't line up (it ghosted and lurched); it's replaced by a real eased zoom from the wide view that lands exactly on `masks.jpg`, starting at the camera's incoming speed. The guests leaving play a little slower (motion-interpolated) so they walk closer to natural pace. Loops fade in over 1 s (the mask loop is slightly softer than its painting). A move that starts from a scene mid-loop dissolves in over 0.35 s so the loop's pose doesn't pop. The mask panel sits 96 px higher with a larger price.
15. **Page sections (Dec 31).** Link preview tags (`og:image`, `twitter:card` and a page description) pointing to `krewe-og.jpg`. The Plan now shows on laptops too, right after The Strand. The Strand has a live total (`RAISED_SHEET_URL`, refreshed every minute, with a LIVE dot when connected) and a Give directly to Agape button (`AGAPE_DONATE_URL`; shows "link coming soon" until set). New sections: the tee under the ticket cards (`TEE_IMAGE`, hidden until set), The Founding Krewe after The Plan (`FOUNDING`), and a partner thank you strip at the top of Partner with Us (`PARTNERS`, hidden until set). New FAQ answers: food and drinks for purchase, parking with the venue, no plus ones.
16. **Party title on screen (Dec 31).** The opening Save the Date block now leads with the party name, `<h1 class="ttl">Krewe de 30</h1>` in Pinyon Script, between "Save the Date" and "Suit up so somebody else can". With "The Feast Before the Fast" painted on the wall, the opening shows the title and both subtitles. It is also the page's only h1.
17. **Finale title (Dec 31).** The finale no longer brushes "The Feast Before the Fast" onto the wall. It brushes on the party name instead: `#title2` holds "Krewe de 30" (Pinyon Script, wall plum with a light emboss and fine gold edge), "Suit up so somebody else can" (spaced Cormorant capitals) and a Join the Krewe button that scrolls to the ticket cards. Same brush reveal as before, sized in cqw so it scales with the painting. The name is written "Krewe de 30" everywhere.
18. **Tee and sideways phones (Dec 31).** `TEE_IMAGE='krewe-tee.jpg'` (front and back mockup), shown in a wider column, with the line "Atlas on the front, the Krewe's street on the back. A limited run made for the night." above the caption. Phones held sideways (landscape, 500 px tall or less) now get the phone layout with the wide street painting instead of the squeezed laptop scene (opening 620 px tall, Save the Date block under the lettering, no Scroll cue): every `(min-aspect-ratio:9/10)` rule and `land()` also require `min-height:501px`. Unused files removed: krewe-scrub.mp4, krewe-scrub2.mp4 (original slow clips, kept in git history), street.jpg, krewe-street-loop.mp4.
19. **The Tee gets its own section (Dec 31).** The tee moved out of Join the Krewe into its own velvet section, `<section id="tee" class="velvet">` ("The Tee / Made for the night"), right after the ticket cards and before The Strand. The mockup is cut out on a transparent background (`krewe-tee.webp`, replacing `krewe-tee.jpg`) so the shirts sit on the plum velvet. The section stays hidden until `TEE_IMAGE` is set.
20. **No ticket cards on laptops (Dec 31).** On landscape screens `#tickets` is hidden; the mask wall is the ticket picker. Phones still show the cards. On laptops the opening Join the Krewe (`#join1`) goes straight to the mask wall, the finale's Join the Krewe (`#join2`) plays back to the mask wall, and the mask panel's button shows a "Tickets open January 11" note until `TICKETS_URL` is set (then it goes to Ticket Tailor).
21. **Customer journey pass (Dec 31).**
    - **Be First in Line** (`#first`), the first section after the scene on laptops and right after the ticket cards on phones: name and email, "Get first access". Each sign-up is saved to the Atlas `subscribers` list (Supabase, same as the main site's Get on the list) and emailed to Avery through Web3Forms with the subject "Krewe de 30 first access: <name>". Both keys are the main site's public keys. The section hides itself once `TICKETS_URL` is set.
    - Ticket buttons and the mask panel no longer promise "you'll be the first to know" with no way to sign up: before tickets open they say "Tickets open January 11. Get first access below." and scroll to the form; the mask panel button reads "Get first access".
    - **Add to calendar**: `krewe-de-30.ics` (Feb 6, 8 PM to midnight Eastern) plus a Google Calendar link, in Be First in Line.
    - **Share with your krewe** buttons (Be First in Line, the footer, and the FAQ guest answer): the phone share sheet, or copies the link on laptops.
    - **Scroll hint at every scene**, not just the street.
    - **Videos load on demand**: arrival loads only the march and move 1 (about 6 MB, down from about 45 MB). Each stop loads the next move forward and the one back; starting a move preloads the one after it. `D` holds the real move lengths.
22. **Entry by ticket only, and The Gift explained (Dec 31).** The Gift tier lists "Does not include entry to the Feast" and carries a `fine` line, "Not tax deductible. For a tax deductible gift, give directly to Agape in The Strand below.", shown on its card and in the mask panel (`#mkf`). "Entry is by ticket only" appears in the mask panel hint, the ticket note, Be First in Line, and a new FAQ, "Can I get in without a ticket?". The Give directly note says a direct gift does not include entry. No tier is marked most popular (Avery's call).
23. **The Tee redesigned (Dec 31).**
    - **The Tee** (`#tee`, velvet, still right after the ticket cards, so on laptops it follows Be First in Line). The shirts are now the hero: front and back at full content width (front on the left, back slightly larger on the right, labelled FRONT and BACK), built from new 2560 x 2418 transparent images made from the 300 dpi print files, so the art is sharp. On phones they stack vertically. Below them, three columns (one on phones): the unchanged copy ("THE KREWE DE 30 TEE", "Atlas on the front, the Krewe's street on the back. A limited run made for the night.", "Included with The Court and every tier above it."), a size chart line (S, M, L, XL, 2XL, 3XL, from `TEE_SIZES`) with "Unisex fit. You pick your size when you buy your ticket; sizes are chosen at checkout." (no size picker), and two close ups of the print. `TEE_IMAGE` and `krewe-tee.webp` are replaced by `TEE_FRONT`, `TEE_BACK`, `TEE_DETAILS` and `TEE_SIZES`; `krewe-tee.webp` is no longer used and can come out of the deploy and `vercel.json`. The old `#teeimg` id is gone (new: `#teefront`, `#teeback`, `#teesizes`, `#teedet`).
    - **Fix:** the hidden notification pill (`.toast`) no longer peeks a few pixels above the bottom of the screen when it's empty.
    - Nothing else changed: the scene engine, move timing, video files, Be First in Line, The Strand, The Plan, the tiers and the FAQ are as they were. No new prices.
24. **The Strand and The Plan redesigned (Jan 1, 2027).**
    - **The Strand** (`#tracker`) is now the flyer's balcony, painted close up. Fifty painted beads are draped along the railing, one per $100, so the strand is full at the $5,000 goal. They light from both ends toward the gold Krewe de 30 medallion at the center; the first ten to light (five at each end) are the Founding Krewe's solid gold, the rest alternate plum, emerald and gold. At $5,000 the medallion glows and the wall lanterns light (`krewe-balcony-lanterns.webp`); at $10,000 the gas lamps down the street light (`krewe-balcony-street.webp`). The line under the total reads "OF $5,000 GOAL", then "OF $10,000 STRETCH GOAL", then "STRETCH GOAL REACHED". The sub line is now "Every bead is $100 for Agape" (it was $200). The brass plaque above the medallion carries Agape's logo and "EST. 1997"; tapping it opens a small card ("This house belongs to Agape Youth & Family Center. Every bead lights their next 30 years."). `RAISED`, `RAISED_SHEET_URL`, the LIVE dot, the count up and Give directly to Agape work as before. On phones the balcony is wider than the screen and pans sideways ("Swipe along the balcony"), opening on the medallion.
    - **The Plan** (`#plan`) is a second line parade. **On laptops it is animated:** the section fills the screen and the parade holds in place while you scroll. One small scroll (wheel, swipe, arrow key or the SCROLL cue) dances the whole line forward one marcher; one scroll up plays it back. Front to back, the tuba is I, The Need; the gold parasol dancer II, The Krewe; the trombone III, The Campaign; the bass drum with the cymbal IV, The Feast; the trumpet V, The Shop; the emerald parasol dancer VI, The Giving; and the plum parasol dancer VII, The Reveal. At each stop the dancers keep dancing in place (a loop), "The Plan" sits on the painting in Pinyon Script, and one text box in the top right fades to that step's numeral, dates, DONE, HAPPENING NOW or COMING UP, name, copy and the ◆ sponsor visibility mark. At VII she spins to face the viewer and waves them in, then keeps beckoning, and the box adds a Join the Krewe button that plays back to the mask wall. Seven numeral beads at the bottom left show where you are; click one to jump there. SKIP THE PARADE (bottom right) goes straight to the next section. At either end of the parade the page scrolls on as normal, and a fast scroll that flies past the section settles on it. The parade starts when the section comes into view and pauses when it leaves. All clips dance at the same tempo, and every clip starts and ends on its stop painting, so each scroll hands off with no jump; a scroll in the middle of a loop dissolves into the move over 0.4 s. Videos load a step ahead as you go (about 2 MB per step). With reduced motion on, the stops change as stills. **On phones** The Plan is still the full painting with the seven marchers (all in full color), panning sideways, with the numerals on the cobblestones and the same text box; tap a marcher for its step. The animated phone version comes next. The dates and copy still come from the `steps` list (unchanged).
    - **The Founding Krewe** names show as engraved brass plaques instead of bead pills, and the sub line is "The first thirty names, engraved".
    - **Skip the scenes.** A SKIP THE SCENES button sits at the bottom right of the opening scene on laptops and phones, once the march has played, and stays until the last stop. It takes returning visitors straight to the first section below (on laptops the scene settles on the finale first, so scrolling back up works as usual).
    - The page description meta tag mentions the balcony tracker and the second line.
    - New files, all to add to the deploy and to `vercel.json`: `krewe-balcony.jpg`, `krewe-balcony-lanterns.webp`, `krewe-balcony-street.webp`, `krewe-beads.webp`, `krewe-medallion.webp`, `krewe-line.jpg`, `krewe-parade-1.webp` through `krewe-parade-7.webp`, `krewe-parade-loop1.mp4` through `krewe-parade-loop6.mp4`, `krewe-parade-move1.mp4` through `krewe-parade-move6.mp4`, `krewe-parade-back1.mp4` through `krewe-parade-back6.mp4`, `krewe-parade-finale.mp4` and `krewe-parade-beckon.mp4` (32 files).
    - Nothing else changed: the scene engine, move timing, video files, Be First in Line, the tiers, the tee and the FAQ are as they were. No new prices.
25. **Strand, Tee and Plan title fixes (Jan 1, 2027).**
    - **The Strand on laptops fills the section:** one screen tall, the balcony painting runs to the right edge at full height, with the text in a column on the left (total and live line above a gold rule; legend, note and Give directly to Agape below). Wrappers `.stxt1` and `.stxt2` hold the text; phones stack as before. New "LIVE FUNDRAISING TRACKER" kicker with a pulsing green dot (`.livek`) and the line "This strand updates live as tickets and gifts come in. Watch it fill." (`.livel`).
    - **The Tee:** the shirts are wider than the text column (up to 1640 px, sized so both shirts fit in one screen) and the two close ups are gone (`TEE_DETAILS = []`; the column hides when empty). The copy and size chart sit in two columns below.
    - **The Plan title** matches the flyer's "The Feast Before the Fast" lettering: plum script with a thicker stroke, a gold edge and a warm glow, with "THE TIMELINE" under it in spaced serif capitals, like "BEFORE THE FAST".
26. **Sizes measured, not assumed (Jan 1, 2027).** Safari at a browser zoom other than 100% misreports `vw` and `vh`, which pushed the page right and made the parade taller and wider than the window (the text box, SCROLL, SKIP THE PARADE and the numerals fell off screen). A small script at the top of the page now measures the real page area and sets `--vw` and `--vh` (1% of the width and height, in px), and every `vw`/`vh` in the styles is now `calc(var(--vw,1vw) * N)` / `calc(var(--vh,1vh) * N)`. Keep using these variables for any new sizes. `/krewe?size` shows a troubleshooting box with the page, window and screen sizes, the zoom and the browser.
27. **Legibility and copy (Jan 1, 2027).** "THE TIMELINE" under The Plan is now bold spaced capitals on a soft ivory pill with a thin gold edge, under the title. The finale's "Krewe de 30" sits lower (`top:5.6%`) in the clear wall between the lanterns, so it is never cropped on wide screens; it is heavier (thicker plum stroke, gold edge) with a soft ivory glow behind it (`#title2::before`) so it reads over the vines, and "SUIT UP SO SOMEBODY ELSE CAN" is bolder. Step VI, The Giving, now reads "The Krewe and Agape hand out every item in person, straight to the kids and families who asked for them."
28. **Finale title below the masks, and the strand shimmers (Jan 1, 2027).** The finale's "Krewe de 30", "SUIT UP SO SOMEBODY ELSE CAN" and Join the Krewe now sit below the mask wall's plaques (`#title2` `top:65%`), over the fern with the soft ivory glow behind them. On The Strand, the lit beads twinkle like marquee bulbs: a slow shimmer runs from both ends toward the medallion every few seconds (`.bd.on::after`, delay `--d` set by lighting order). The next bead to light breathes softly in gold (`.bd.next`), the one the next $100 lights. It's a gentle glow, not a strobe, and it turns off when reduced motion is on.
29. **Bigger Plan text box (Jan 1, 2027).** On laptops the parade's text box is larger and sits lower: `top` about 10% of the screen height (56 to 120 px), width up to 720 px (44% of the screen), more padding, the step name at 32 to 46 px, the copy at 16 to 20 px and the dates line at 14 px. Phones are unchanged.
30. **Tiers and wording (Jan 2, 2027).** index.html only, no new files.
    - Tiers: The Krewe $30 (entry, custom Krewe de 30 medallion beads); The Court $45 (adds the keepsake cup); Royal Court $90 (adds the tee, closes January 27); The Crown $120 (adds a live watercolor portrait painted at the Feast, only 20, closes January 27). Priority entry, reserved lounge and separate Crown medallion beads are gone.
    - Mask wall plaque for The Court now reads $45.
    - Tee: now included with Royal Court, The Crown and the Founding Krewe. Tee tickets and sponsor logos close January 27.
    - Founding Krewe line now lists what $100 gets: entry, tee, custom beads, name on a gold bead.
    - The Strand: "Every bead is $100 raised" and the total raised wording (net to Agape, total revealed live at the Feast).
    - One tax sentence everywhere: Tickets and The Gift are not tax deductible. Only gifts made directly to Agape are.
    - Good to Know: new answers for "Why The Feast Before the Fast?" and "Is it 21 and up?"; money answer rewritten.
    - The Feast beats: a custom Krewe de 30 strand for every guest.
    - (Built by the other project on the change 24 page and applied on top of the live page, so changes 25 to 29 are kept.)
31. **The rest of the page (Jan 2, 2027).** index.html only, no new files.
    - **New order after Be First in Line:** Who It's For, The Strand (with the Founding Krewe inside it), The Plan, The Tee, Partner with Us, Good to Know. The Founding Krewe and The Cause are no longer separate sections.
    - **Who It's For** (`#whofor`, all devices): "Avery turns 30. So does Agape." The full circle line (both born in 1997), who Agape is, three pillars (after school, school support, mentoring), and the net proceeds line with a link to agapeatlanta.org. Agape's logo and up to three photos show once set: `AGAPE_LOGO` and `AGAPE_PHOTOS` at the top of the script (first photo runs wide). Use Agape's photos only with their permission.
    - **The Founding Krewe inside The Strand:** the counter, the gold name plates (`FOUNDING`), what $100 gets, and the Join button sit under the balcony, beside Give directly to Agape. On laptops they form a full-width row below the one-screen balcony view (`.stxt3`), so the balcony still fits the screen; on phones they stack.
    - **Partner with Us, simpler:** a "Logos due January 27" chip and a row showing where a logo lives (this page, the night's screen, the tee from $1,000, the recap film), then the three packages.
    - **Light everywhere:** the plaster sections stay light on phones and laptops set to dark mode.
    - **Opening scene cause line:** "Every dollar becomes new clothes" is now "The total is revealed at the Feast" until what the money funds at Agape is confirmed.
    - **Skip the Parade** now jumps to the next section that's showing.
    - (Built by the other project on its change 25 file and applied on top of the live page, so changes 25 to 30 are kept. New styles use the `--vw`/`--vh` variables from item 26.)
32. **The Krewe de 30 wordmark, painted plaster and door cards (Jan 2, 2027).** Built on the live page (changes 25 to 31 kept).
    - **One Krewe de 30 everywhere:** the opening Save the Date title (`.ttl`), the finale title (`#title2 .fn`) and the footer now show the tee's hand lettered "KREWE DE 30" instead of Pinyon Script. `krewe-wordmark.webp` is plum with the gold fleur de lis in the 0 (light walls, the opening and the finale, with a soft ivory glow behind it); `krewe-wordmark-gold.webp` is gold with an ivory fleur de lis (the velvet footer). Each keeps "Krewe de 30" as hidden text for screen readers, and the h1 is still the page's only h1.
    - **Palette knife plaster:** the light sections now sit on `krewe-plaster.jpg` (a seamless 1024 px tile shown at 640 px under a light blush wash), matching the painted balcony and parade. `wall.jpg` is no longer used.
    - **Painted doors on Partner with Us:** each package card opens with its own French Quarter door, `krewe-door-plum.webp` (Partner), `krewe-door-emerald.webp` (Krewe Partner) and `krewe-door-gold.webp` (Presenting Partner), all 540 x 810, cropped 4:3 on the card. On hover (or keyboard focus) the card lifts, the door brightens and its lantern glows.
    - New files, all to add to the deploy and to `vercel.json`: `krewe-wordmark.webp`, `krewe-wordmark-gold.webp`, `krewe-plaster.jpg`, `krewe-door-plum.webp`, `krewe-door-emerald.webp`, `krewe-door-gold.webp`.
