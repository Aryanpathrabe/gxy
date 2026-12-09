# Trailhead design

Trailhead is an interactive résumé set on an original Pacific Northwest hiking trail. Visitors meet Alex Morgan, follow the trail through nine résumé chapters, and reach a lookout where they can get in touch. The explorer, distant ridges, fir trees, trail signs, and cabins connect the chapters. Career details stay in ordinary HTML so visitors can skim, search, and share a direct link.

## Desktop wireframe

At 1440 × 900, the interface uses a centered frame up to 1328px wide with a 72px header and generous page gutters. The opening scene fills most of the first screen. The route controls and chapter progress remain visible beneath it.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ Trailhead / Alex Morgan       About  Work  Contact       Sound  Theme  │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                                         Sun and open sky                │
│ Alex Morgan · Designer and developer                                   │
│ Building things                         Distant mountains               │
│ worth exploring.                                                        │
│ A short introduction                                                   │
│ [ Start exploring ] [ Download résumé ]          Fir trees and cabin  │
│                                                                         │
│                   Explorer · Trail sign · Path                         │
├─────────────────────────────────────────────────────────────────────────┤
│ Trailhead     ● ─ ○ ─ ○ ─ ○ ─ ○ ─ ○ ─ ○ ─ ○ ─ ○     Scroll or use ← → │
└─────────────────────────────────────────────────────────────────────────┘

   Trail label             Chapter heading and short lead
   Chapter progress        Responsive content cards / timeline / form
```

- Reserve quiet sky behind the headline and role. Keep the character near the ground line and cluster distinct scenery on the opposite side. Put essential actions above the terrain.
- Route controls show the current chapter and provide direct links. Start exploring jumps to About. Work opens Projects. The compact trail map persists as the reader moves through the chapters.
- Content sections use a narrow chapter index alongside a wider content column. Use two to three columns for skills or projects, one for timelines and the contact form.

## Mobile wireframe

At 390 × 844, use 16px page gutters, a single-column reading order, and explicit affordances for touch. Pin the illustration crop to the trail and explorer. Let the long headline remain the primary element.

```text
┌────────────────────────────────┐
│ Trailhead            ♪    ☼   │
│ About       Work      Contact │
└────────────────────────────────┘
┌────────────────────────────────┐
│ Alex Morgan                    │
│ Building things                │
│ worth exploring.              │
│ A short introduction           │
│ [ Start exploring ]            │
│ [ Download résumé ]            │
│                                │
│ Explorer   ·    Fir-tree trail │
├────────────────────────────────┤
│ Trailhead       1 / 9    [ → ] │
└────────────────────────────────┘
  About heading
  Content card
  Next chapter
```

- Keep controls at least 44 × 44px. Collapse the full map to a current-chapter label, progress count, and compact navigation if width is limited.
- Stack project cards and let filters wrap. Use full-width fields with visible labels. Preserve native vertical scrolling and keep long paragraphs, links, and validation messages in the document flow.

## Landscape and chapter rhythm

| Stop | Setting | Reading surface |
| --- | --- | --- |
| Hero | Sunny trailhead with pines and a distant ridge | Role, personal introduction, explore and résumé links |
| About | Meadow with a trail marker | Short narrative and focal fact or portrait |
| Skills | Equipment station | Grouped, scannable skill cards |
| Experience | Walk past trail mileposts | Date-first timeline with roles and outcomes |
| Education | Hillside cabin | School, program, and dates |
| Certifications | Trail marker board | Credentials with issuer and date |
| Projects | Outdoor exhibition | Filterable cards whose actions expose code and demos |
| Achievements | Ridge clearing | Achievements and optional collectible status |
| Contact | Lookout at the route's end | Form, email, and social links |

Mountain silhouettes move slowly, midground trees move a little faster, and nearby terrain moves most. Scroll progress advances the scene horizontally. A short walk cycle plays while progress changes and returns to a resting pose after it settles. Collectibles have a text label, action state, and progress count. Readers can pass any collectible and continue at full access.

## Visual system

| Token | Treatment |
| --- | --- |
| Page and panels | Warm parchment `#f8f6ee` with cream surfaces and fine pine-tinted borders |
| Text and structure | Deep pine `#173b32` for headings, readable body text, and outlines |
| Primary action | Sunflower `#f5cf5c` with deep pine text |
| Typography | Geist for headings and paragraphs, IBM Plex Mono for trail labels, filters, and counters |
| Landscape | Original sunlit pixel art with clear ridge silhouettes, layered conifers, and a small high-contrast explorer |
| Dark theme | Dark pine surfaces, pale cream text, and sunflower emphasis |

Scale the headline from about 40px on narrow screens to 72–80px on wide screens. Keep supporting text at 16–18px with a short line measure. Focus indicators stay visible on both themes. Text labels and pressed or current states accompany color changes.

## Motion and interaction

- Scrolling, the chapter links, and the primary button all reach the same headings. Left and right arrows can change chapters while the trail control has focus. Form fields keep their native arrow-key behavior.
- Reveal headings and cards with short opacity and position transitions. Let the small pointer and focus effects on links, buttons, and project cards share a timing curve.
- Honor system reduced-motion preferences with stable framing, visible sections, and immediate navigation. Sound is off by default and can be enabled from a labeled control.
- Keep each project card's detail, GitHub, and demo links independently reachable. Keep contact confirmation or validation close to the relevant control and announce status to assistive technology.
