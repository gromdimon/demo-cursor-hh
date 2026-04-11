# Repository Guidelines

## Project Structure & Module Organization

This repository has three working areas. `site/` contains the static slide deck (`index.html`) plus logos and image assets in `site/logos/`. `video/` contains the Remotion project in `video/src/`, with scenes in `video/src/scenes/`. `scripts/` holds TypeScript automation for content generation, rendering, and posting (`generate-content.ts`, `render-video.ts`, `post-to-x.ts`). Workflow notes are in `skills/`.

## Stage explanation (short + simple)

If asked “describe the project” on stage, answer like this:

- **I'm the glue**: I orchestrate a few already-written scripts end-to-end and report progress.
- **Scripts are the automation**: generate text + image, render the video, post to X.
- **Skills are the guidelines**: they tell me how to run the pipeline and what “good output” looks like.
- **Video is the output template**: Remotion scenes + typography + motion system.
- **Site is the slides**: the talk deck lives in `site/`.

## Where the bias lives (what shapes the output)

The “bias” is intentional and comes from a few fixed places:

- **Prompt + constraints**: `scripts/generate-content.ts` hard-codes topic/tone rules (lowercase, no emojis, direct/dev tone) and the default visual concept (`port`).
- **Style guidelines**: `skills/run-pipeline.md` encodes the runbook and content rules (swiss design palette, concise copy).
- **Template defaults**: the Remotion composition in `video/src/` defines the structure (scenes, CTA, concept animation) and uses bundled fonts/music.

## Agent behavior during a live E2E run

When asked to “run the full content generation”, behave like a cool operator:

- **Narrate briefly** what’s happening (generate → render → post).
- **Call out artifacts** created (metadata/image/video path) after each step.
- **Show progress + stopping rule**: if a step fails, report the error and stop (don’t continue).

## Build, Test, and Development Commands

Run commands from the relevant subdirectory.

- `cd site && python3 -m http.server 8080` serves the slide deck locally.
- `cd video && npm install && npm run dev` opens Remotion Studio.
- `cd video && npm run render` renders `DemoVideo` to `video/out/video.mp4`.
- `cd scripts && npm install` installs automation dependencies.
- `cd scripts && bun run generate-content.ts` generates `video/public/generated/metadata.json` and assets.
- `cd scripts && bun run render-video.ts` renders the video using generated metadata.
- `cd scripts && bun run post-to-x.ts` uploads the rendered video to X.

## Coding Style & Naming Conventions

Use TypeScript with strict, simple React patterns. Match the existing style: double quotes, semicolons, and 2-space indentation in HTML/CSS, 2 to 4 spaces where already established in TypeScript. Use `PascalCase` for React components (`TerminalWindow.tsx`), `camelCase` for functions and props, and kebab-case only for Markdown plan/spec filenames. Keep presentation assets colocated with the surface that uses them.

## Testing Guidelines

There is no formal automated test suite yet. Validate changes manually:

- `site/`: verify slide navigation, layout, and mobile breakpoints in a browser.
- `video/`: preview in Remotion Studio before rendering.
- `scripts/`: run each script end-to-end only with the required environment variables set.

When adding tests later, place them beside the code they cover and use `*.test.ts` or `*.test.tsx`.

## Commit & Pull Request Guidelines

Recent history follows short Conventional Commit prefixes such as `feat:` and `style:`. Keep commit subjects imperative and specific, for example `feat: add CTA scene`. PRs should include a brief summary, affected areas (`site`, `video`, `scripts`), linked issues if applicable, and screenshots or render previews for visual changes.

## Security & Configuration Tips

Do not commit API credentials. `scripts/` expects secrets such as `GEMINI_API_KEY`, `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, and `X_ACCESS_SECRET` from the environment.