# Trailhead

Trailhead is a single-screen forest portfolio. Walk an animated explorer along one continuous trail. The roadside sign introduces the portfolio owner, and the Lookout, Workshop, and Post Office open illustrated rooms with more details.

## Play

- Hold **←** or **→**, **A** or **D**, or the on-screen arrows to walk. A quick tap takes a step.
- Press **E** near a landmark, or select its sign, to read it or enter the cabin. Close the room to continue from the same spot.
- Select a landmark in the trail controls to walk straight there. **Back to start** returns to the opening view.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To produce a static build, run `npm run build`. See the [deployment guide](docs/deployment.md).

## Make it yours

- Edit `src/data/portfolio.js` to replace the example name, introduction, résumé, projects, and contact information. The sample contact form shows a local confirmation. Set your email to open an addressed draft or configure a form endpoint for direct submission.
- Edit `src/data/trail.js` to rename landmarks or change their positions. Each landmark's `x` is where the explorer stops. Its `signX` and `signY` place its clickable sign in the scene.
- The forest and cabin art lives in `public/art/`. The game camera and keyboard/pointer input are in `src/hooks/useTrailMovement.js`. Dialog content and controls are in `src/App.jsx`.
- The bundled Geist and IBM Plex Mono font licenses are in `public/fonts/`.

The [architecture](docs/architecture.md) and [testing notes](docs/testing.md) describe the forest trail. The [REA reference analysis](docs/reference-analysis.md), design, roadmap, and performance notes record the earlier scrolling résumé layout.
