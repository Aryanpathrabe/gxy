# Robby Leonardi’s Interactive Résumé

## Evidence

The exact HTTP URL returned the public HTML, stylesheet and client scripts. Cloud Chrome upgraded the URL to HTTPS and received HTTP 503, so the movement and timing details below come from client source. The desktop and touch paths were inspected in code. Live interaction and actual frame performance could not be measured in that browser. [Reference page](http://www.rleonardi.com/interactive-resume/)

REA 7.0.0 parsed the 61,042-byte main script as inert JavaScript. It visited 9,399 AST nodes with zero parse failures. Selective analysis focused on the authored movement program. I also read the public HTML, CSS, device detection and preloader files directly. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js) · [Stylesheet](http://www.rleonardi.com/interactive-resume/css/style.css)

The REA command takes a directory containing the publicly served source. This equivalent command assumes the reference files have been placed in a local temporary folder while preserving their paths.

```sh
/workspace/tools/bin/rea analyze-javascript-application /path/to/reference-source \
  --source-path script/main.js --detail complete --no-retain --json
```

## Structure and storytelling

| Sequence | Reference scene | Storytelling function |
| --- | --- | --- |
| Arrival | Illustrated title, protagonist and a device-specific movement hint | Names the person and teaches the only interaction needed to begin |
| About | Land scenes with plants, architecture and a sports vignette | Uses short visual anecdotes to express personality and breadth |
| Skills | Underwater zones with animated animals and skill scales | Gives connected skill groups their own visual motifs and a sense of discovery |
| Experience | Three chronological exhibits with roles, dates, descriptions and distribution graphics | Alternates spectacle with concrete information and gives each role a clear stopping point |
| Awards and press | A vertical climb alongside dated recognition banners | Changes the direction of travel to signal a new chapter and gives achievements a clear sequence |
| Contact | Form, social links, a balloon and a fireworks finale | Turns the journey’s destination into an actionable contact point |

The story moves from identity through abilities and work history to recognition and a next step. Numbered levels and scene-specific artwork make progress legible while keeping the protagonist visibly connected to the narrative. The reference organizes professional history and awards as exhibits. Education, certifications and a filterable project catalog would be additions for this portfolio. [Reference markup](http://www.rleonardi.com/interactive-resume/)

## Scrolling mechanics

- A full-viewport fixed scene sits above a tall spacer. The spacer creates real vertical scrolling on desktop, while the scene’s internal layers move horizontally against it. The main controller reads vertical position on desktop and travel delta on every update. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js) · [Stylesheet](http://www.rleonardi.com/interactive-resume/css/style.css)
- The three horizontal layers are 4,000, 12,000 and 22,500 CSS pixels wide. Each layer’s speed is its available travel divided by the foreground’s available travel. Foreground details pass most quickly and the background catches up proportionally at the end. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js) · [Stylesheet](http://www.rleonardi.com/interactive-resume/css/style.css)
- On devices classified as touch devices, a leftward drag adds the difference between the start and current touch X coordinate to the captured starting progress. The result is clamped to the same scroll extent. The legacy touch handler prevents its default behavior and the page adjusts measurements on orientation change and resize. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js) · [Device detection](http://www.rleonardi.com/interactive-resume/script/detect-browser-device.js)
- When horizontal travel ends, the controller aligns the horizontal layers at their final edge and shifts to vertically moving layers. The layers settle before the final avatar approach and the contact celebration. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js)

## Animation and interaction

- The intro uses a preload gate. The world layers rise into place, the avatar descends and the movement hint appears. Normal input becomes available after the world entrance. [Preloader](http://www.rleonardi.com/interactive-resume/script/preloader.js) · [Main script](http://www.rleonardi.com/interactive-resume/script/main.js)
- The sprite’s facing direction comes from the sign of the travel delta. Run and swim frame ranges are cycled by a timer. Terrain offsets trigger automatic jump and fall frames, and a change between land and water modifies the character’s position against the scene. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js) · [Stylesheet](http://www.rleonardi.com/interactive-resume/css/style.css)
- Scene reveals activate as the midpoint of the viewport first crosses the corresponding exhibit. Plants rise in a stagger, sea animals enter in a stagger, and experience captions move into view beside the illustrations. State flags distinguish initial reveals from ambient animation and restore scenes when returning to the start. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js)
- Blinking, bubbles and waterfall textures maintain life between scroll events. The finale uses dynamically generated SVG particles and timed fireworks. The contact form and social links provide direct interaction at the destination. [Main script](http://www.rleonardi.com/interactive-resume/script/main.js) · [Reference markup](http://www.rleonardi.com/interactive-resume/)

## Client technology and constraints

The published page uses traditional HTML, a single stylesheet, jQuery 3.3.1, jQuery UI, authored JavaScript, DOM animation, CSS background sprites and generated SVG effects. It uses absolute layout and a fixed viewport with resize calculations. The main controller uses jQuery animations and timers, and no React or other client UI framework appears in the inspected public entrypoint. The source does not establish the server’s implementation or the email service’s present operation. [Reference markup](http://www.rleonardi.com/interactive-resume/) · [Main script](http://www.rleonardi.com/interactive-resume/script/main.js)

The inspected stylesheet contains no media queries or reduced-motion rule. The HTML relies on div-based exhibits and uses device detection to change the input hint. An original implementation can preserve the visual rhythm while giving readers semantic chapter headings, visible keyboard navigation, stable reading order, reduced-motion behavior and a mobile layout that fits narrower screens. [Reference markup](http://www.rleonardi.com/interactive-resume/) · [Stylesheet](http://www.rleonardi.com/interactive-resume/css/style.css)

## Techniques for the new portfolio

- Treat a scroll coordinate as the story’s shared timeline. Use a small set of independently moving decorative planes and separate the reading experience from character motion.
- Build original landmarks and an original avatar around the portfolio owner’s interests. Give the scenery device-independent checkpoints so direct navigation and progression stay synchronized.
- Reveal the readable content with restrained transitions. Make content immediately available if motion is reduced or the reader jumps between chapters.
- Give projects and experience substantial interactive exhibits, with consistent detail panels and links. Let collectibles and optional audio reward exploration without becoming requirements for completing the résumé.
- Keep the ending calm enough to read and give the contact methods a clear finish. A brief decorative flourish can acknowledge arrival without delaying the contact form.
