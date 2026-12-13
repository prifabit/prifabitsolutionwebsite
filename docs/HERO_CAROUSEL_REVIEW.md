# Hero carousel review (December 2026)

This was a focused review of the existing four-slide homepage hero carousel. It is not a redesign: the slides, the owner's wording, the photographs, the autoplay behaviour and the controls are all kept. The changes are on branch `claude/project-thread-mlh5ze` (PR 9) and are not merged or deployed.

## Images used

The photos are Unsplash stock photos, so no client or product imagery is shown. Each is served as AVIF and WebP at 640, 1024, 1600 and 2200 px.

| Slide | Photo (Unsplash id) | What it shows | AVIF size (640 / 1600 px) |
|---|---|---|---|
| 1. AI Engineering | `1573164713988-8665fc963095` | An engineer holding a laptop in a glass-walled office corridor | 25 KB / 113 KB |
| 2. Staff Augmentation | `1531482615713-2afd69097998` | Two developers working together at a laptop | 25 KB / 77 KB |
| 3. Software Engineering | `1563986768609-322da13575f3` | A person using a web application on a laptop and a phone | 17 KB / 61 KB |
| 4. Data Services | `1506521781263-d8422e82f27a` | An aerial car park with bounding-box labels drawn by PriFab, with a visible "Illustration" note | 22 KB / 98 KB |

All four photos are distinct.

**Fix: the AI slide's alt text.** It described "server racks in a data centre", which is not what the photo shows. It now describes the photo accurately. `docs/VISUAL_REDESIGN_REPORT.md` was corrected to match.

**Not changed: the AI slide's photo.** It is a good-quality photo, but it is generic and says "technology professional" rather than AI specifically. I kept it because the brief says not to replace existing assets without a documented reason. It is listed under remaining issues for the owner to decide.

## Visual refinements made

1. **Removed the repeated tagline.** A small "PriFab IT Solutions" line sat above every slide's service badge, directly under the logo, so it repeated the logo. It is now visually hidden. It stays the page's only H1 for screen readers and search engines, with the full service list.
2. **Mobile hero is shorter.** Phones go from 592 px to 560 px, and tablets from 608 px to 592 px. The top padding went from 64 px to 40 px, now that the tagline line is gone. The slide content still sits 64 px or more below the header on the longest slide at 360 px.
3. **Desktop tab labels fit on one line.** At 1024 px, "Software Engineering" wrapped onto two lines and pushed its tab out of line with the others. The labels now use a slightly smaller size up to 1280 px and never wrap.
4. **Better text wrapping.** The supporting paragraph now balances its lines, so a single word is no longer left alone on the last line. This affected slide 2 at 1440 px.
5. **Mobile readability.**
   - The top of the mobile overlay is a little darker, at 30% instead of 5%.
   - The service badge now has a dark translucent background instead of a white tint.
   - Together these keep the badge readable over the bright top edge of the staff and software photos.

**Unchanged, because they were already working well:**
- Headline size and line breaks: 2 or 3 lines at every width, 32 to 64 px.
- Paragraph width: at most 36rem.
- CTA size: 48 px tall, full width on mobile.
- Pagination dots and labelled desktop tabs.
- Control placement: play/pause, previous and next sit bottom right with 44 px targets.
- Overlay strength on desktop.
- The photo crops.

## Carousel interaction tests

Tested on the production build. The automated suite passed all 189 checks, and the hero checks include:

- **Autoplay:**
  - Each slide stays up for 6.5 s, then the carousel moves to the next (confirmed: slide 3 is showing after 14 s).
  - Autoplay pauses on hover, on keyboard focus and when the browser tab is hidden.
  - It does not start at all when the visitor has asked for reduced motion.
- **Previous and next:** both work, including wrapping from slide 4 back to slide 1.
- **Slide dots and tabs:** each one opens its own slide and sets `aria-current` on itself.
- **Play/pause:**
  - The button's label and icon match the current state.
  - Any manual navigation stops autoplay, and play starts it again.
- **Keyboard:** the left and right arrow keys move between slides while focus is inside the carousel.
- **Touch:** a horizontal swipe changes slide, and vertical scrolling is unaffected.
- **Rapid navigation:** 12 quick clicks on "next" land on the right slide, with exactly one slide visible and autoplay off.
- **Hidden slides:** their links cannot be reached with Tab.
- **Cleanup:**
  - Autoplay runs off the CSS progress bar's animation end, so there are no interval timers.
  - The one load timer and the visibility listener are removed when the carousel unmounts.

## Accessibility

- **axe-core (WCAG 2.2 A and AA):** 0 violations on each of the four slides, at 360, 390, 768, 1024, 1440 and 1920 px.
- **Lighthouse accessibility:** 100.
- **Screen readers:** the carousel and each slide are announced, as "1 of 4: AI Engineering" and so on. While autoplay is off, the live region announces slide changes politely. The dot buttons have names that match their visible content.

## Responsive tests

Screenshots of all four slides were taken at 360, 375, 390, 430, 768, 1024, 1440 and 1920 px.

- **Overflow:** no horizontal overflow at any width.
- **Spacing:** no overlap between the badge, headline, CTA, data note and controls.
- **CTA position:** the primary CTA's bottom edge sits at the same position on every slide at a given width, so the button does not move as slides change.

| Width | Hero height | Headline size | Headline lines |
|---|---|---|---|
| 360 to 430 px | 560 px | 32 px | 2 to 3 |
| 768 px | 592 px | 42 px | 1 to 2 |
| 1024 px | 756 px | 51 px | 2 |
| 1440 and 1920 px | 768 px | 64 px | 2 to 3 |

## Image loading and layout stability

**What loads first**

| Viewport | First photo requested | Fetch priority | Other slides |
|---|---|---|---|
| 360 and 390 px | `hero-ai-640.avif` | high, eager | Fetched once each, after page load |
| 768 px | `hero-ai-1024.avif` | high, eager | Same |
| 1440 px | `hero-ai-1600.avif` | high, eager | Same |
| 1920 px | `hero-ai-2200.avif` | high, eager | Same |

- **Preload:** the prerendered HTML preloads the first slide's image set.
- **Downloads:** four hero requests in total, one per slide. No full-resolution set is downloaded up front.

**Layout shift**

Measured through two autoplay transitions plus rapid clicking:

| Viewport | Cumulative layout shift (CLS) |
|---|---|
| 360 px | 0.0002 |
| 390 px | 0.0001 |
| 768 px and wider | 0 |

Lighthouse also reports CLS of 0.

**Lighthouse performance** (mobile, local preview)

- Two runs scored 93, with LCP 3.0 s and FCP 1.8 s.
- A third run scored 84 (LCP 4.0 s) while other tests were running on the machine. I am treating it as noise.
- Compared with the previous refinement pass (93, LCP 3.0 s), there is no measurable change. I am not claiming an improvement.

**Dependencies and transitions**

- The carousel adds no dependencies: it uses React, CSS and lucide icons, which the site already uses.
- Transitions use only opacity and transform.

## Remaining issues and owner decisions

1. **AI slide photo:** decide whether to replace it with one that reads more clearly as AI work. Candidates are an engineer working on a model dashboard or a whiteboard of an AI workflow, kept realistic rather than a robot or glowing-brain style image. I will not replace it without your go-ahead, since the current photo is genuine and good quality.
2. **Real staging check:** look at beta.prifabit.com once this is merged. Real devices, the CDN and Hostinger compression were not tested from here.
3. **Data Services photo:** the "Illustration" note stays visible on this slide because the bounding boxes were drawn by PriFab.
