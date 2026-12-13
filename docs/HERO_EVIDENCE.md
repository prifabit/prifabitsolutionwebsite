# Homepage corrections and hero carousel evidence (13 December 2026)

This report gives the evidence for the hero carousel and the homepage content fixes. It was produced on branch `claude/project-thread-mlh5ze`, which starts from `main` at `fbea527`, the merge of PR 9.

## What beta is serving

- The deploy workflow ran on the PR 9 merge and succeeded.
- It published build `a0249c7` to the `hostinger` branch at 09:41 UTC.
- That build's prerendered homepage already contains:
  - the Data Services sentence exactly once,
  - the visually hidden H1,
  - the new description.
- **Not verified:** I could not open beta.prifabit.com from this workspace, because the host is blocked by its network rules. So I can't confirm Hostinger has pulled the update. If beta still shows the old page, press Deploy in Hostinger's Git panel.

## A. Content fixes

| Item | Status | Evidence |
|---|---|---|
| 1. Duplicate Data Services paragraph | Fixed in PR 9 (live build) | The sentence appears once in the built `index.html`. Automated test: "Data sentence appears once". |
| 2. Tagline above the hero badge | Fixed in PR 9 | The visible "PriFab IT Solutions" line above each badge repeated the logo. It is now a visually hidden H1 that names all four services. The intro section ("Your Technology & Engineering Partner") does not repeat the hero. |
| 3. Homepage title names all four pillars | **Fixed in this branch** | The title is now "PriFab IT Solutions \| AI Engineering, Staff Augmentation, Software Engineering & Data Services". PR 9 had used the owner's earlier suggestion, which left out Software Engineering. |
| 4. Description, Open Graph and Twitter tags | Checked | The description covers all four services: AI, teams, custom software and data. The Open Graph and Twitter titles and descriptions match the page title and description in the built HTML. |

**Title length:** the new title is 92 characters, so Google will shorten it in results after about 60 characters. The brand name and "AI Engineering, Staff Augmentation" appear first.

## B and C. Hero carousel evidence

### Images per slide (from `src/data/heroSlides.ts` and `src/data/images.ts`)

| Slide | Files served | Source | Mobile crop |
|---|---|---|---|
| 1. AI Engineering | `public/images/hero-ai-{640,1024,1600,2200}.{avif,webp}` | Unsplash `1573164713988-8665fc963095`: an engineer with a laptop beside a glass-walled server room. The owner chose to keep it on 13 December 2026. | `62% 50%` |
| 2. Staff Augmentation | `hero-staff-*.{avif,webp}` | Unsplash `1531482615713-2afd69097998`: two developers working together at a laptop | `70% 50%` |
| 3. Software Engineering | `hero-software-*.{avif,webp}` | Unsplash `1563986768609-322da13575f3`: a web application on a laptop and a phone | `60% 50%` |
| 4. Data Services | `hero-data-*.{avif,webp}` | Unsplash `1506521781263-d8422e82f27a`: an aerial car park with bounding boxes drawn by PriFab, labelled "Illustration" on the slide | `75% 50%` |

- **Mobile crop:** on screens below 1024 px, each photo is positioned with CSS `object-position` using the value in the table. At 1024 px and wider, every photo is centred.
- **Screenshots:** all four slides were captured at 360, 375, 390, 430, 768, 1024, 1440 and 1920 px, plus 2x desktop (1440 px) and mobile (390 px) shots of each slide. They are in `prifab-redesign/hero-evidence/`.

### Interaction results

All of these ran in headless Chromium (Playwright) against the production build. Total: 189 of 189 automated checks passed, plus the extra scripted checks listed below.

| Behaviour | Result | How it was tested |
|---|---|---|
| Four unique service photos | Pass | After load, the test reads the four `currentSrc` values and finds them all different |
| Slide order, headlines and CTAs | Pass | Text and link checks on each slide. All 8 hero links resolve |
| Previous and next | Pass | Clicks, including wrapping from slide 4 to 1 and from 1 to 4 |
| Dots and direct slide selection | Pass | Each dot opens its slide and sets `aria-current` |
| Play/pause state | Pass | Initially the label is "Pause…" with the pause icon and autoplay on. After a click: "Play…", play icon, autoplay off. After a second click it returns to the first state |
| Autoplay | Pass | Slide 3 is showing after 14 s, at 6.5 s per slide |
| Pause on hover | Pass | The pointer over the hero stops the progress bar and the slide stays |
| Pause on manual navigation | Pass | Any next, previous, dot, key or swipe action turns autoplay off |
| Rapid navigation | Pass | 12 fast "next" clicks land on the expected slide, with exactly one slide visible |
| Mobile swipe | Pass | Touch swipes left and right change the slide. Vertical drags do not |
| Keyboard | Pass | Arrow keys move between slides. Links in hidden slides cannot be reached with Tab |
| Reduced motion | Pass | No autoplay, manual controls still work, and content is not hidden |
| Timer and listener cleanup | Pass | Leaving the homepage and coming back raises no errors. Autoplay has no interval timer: it runs off the CSS animation end |
| Accessibility (axe, WCAG 2.2 AA) | Pass | 0 violations on each slide at 360, 390, 768, 1024, 1440 and 1920 px |

### Loading and layout stability

| Viewport | First photo requested | Priority | Hero requests in total | Layout shift (CLS) |
|---|---|---|---|---|
| 360 px | `hero-ai-640.avif` | high, eager | 4 | 0.0002 |
| 390 px | `hero-ai-640.avif` | high, eager | 4 | 0.0001 |
| 768 px | `hero-ai-1024.avif` | high, eager | 4 | 0.0001 |
| 1440 px | `hero-ai-1600.avif` | high, eager | 4 | 0 |
| 1920 px | `hero-ai-2200.avif` | high, eager | 4 | 0 |

- **CLS:** measured over two autoplay transitions plus the rapid-click test.
- **Preloading:** only slide 1's photo is in the prerendered HTML and preloaded. The other three photos are fetched once each, after the page has loaded.

**Mobile layout:**
- The hero is 560 px tall on phones.
- Headlines are 32 px, on 2 or 3 lines.
- The primary CTA sits fully above the controls on every slide.

## Build checks

| Check | Result |
|---|---|
| `tsc --noEmit` | Clean |
| ESLint | 0 errors, 1 existing warning in `AdminDashboard.tsx` |
| `npm run build` with prerender | Pass |

## Not tested

- **The live beta site:** the host is blocked from this workspace.
- **Real phones and tablets:** swipe and layout were tested with touch emulation in Chromium, not on physical iOS or Android devices.
- **Safari and Firefox:** not tested.
