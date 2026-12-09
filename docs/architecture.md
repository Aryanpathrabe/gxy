# Frontend architecture

Trailhead is a static React application built with Vite. The main page is one forest playfield and its controls. The roadside sign and three cabins open dialogs over the trail.

| Location | Responsibility |
| --- | --- |
| `src/App.jsx` | Intro, trail controls, landmark dialogs, and focus handoff |
| `src/hooks/useTrailMovement.js` | Keyboard and pointer input, walking targets, and the camera |
| `src/components/WorldScene.jsx` | Forest art, signs, and the animated explorer |
| `src/data/trail.js` | World bounds, landmark positions, and route progress |
| `src/data/portfolio.js` | Profile, work, education, projects, and contact details |
| `src/styles.css` and `src/world.css` | Responsive scene, typography, dialog layout, and sprite animation |
| `public/` | Art, fonts, example résumé, and the sample project demo |

The movement hook advances the explorer in world coordinates and uses one animation frame loop for keyboard holds, pointer holds, and automatic walks. CSS transforms position the world and the avatar. React updates the controls when landmark visibility or proximity changes. The explorer stops while a landmark dialog is open and continues from the same position when it closes.

The reduced-motion preference turns off the walking sprite animation and moves route shortcuts directly to their destination. The scene keeps the same keyboard, pointer, and dialog controls.

Run `npm ci` to install the locked dependencies. Use `npm run dev` while editing and `npm run build` to generate `dist/`. Follow the [deployment guide](deployment.md) for root and subpath hosting.
