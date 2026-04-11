# Cursor Meetup Hamburg -- Demo

Presentation and live demo from the Cursor Meetup Hamburg (April 2026).

The talk covers the "distribution gap" -- why building products got easy but
finding users got harder, and how AI agents can automate content-driven
distribution.

## What's in here

```
site/          slide deck (static html, keyboard nav, 1920x1080)
video/         remotion project -- generates short-form video
scripts/       automation pipeline (generate content, render, post)
skills/        claude code skill files that orchestrate the pipeline
```

## Slide deck

```bash
cd site && python3 -m http.server 8080
```

Open http://localhost:8080. Arrow keys or space to navigate.

## Video pipeline

The pipeline is designed to be run by a Claude Code agent using the skills
in `skills/`. It can also be run manually:

```bash
# 1. install deps
cd video && npm install
cd ../scripts && npm install

# 2. generate text + image (requires GEMINI_API_KEY)
cd scripts && bun run generate-content.ts

# 3. download background music
cd scripts && bun run download-music.ts

# 4. render video
cd scripts && bun run render-video.ts

# 5. (optional) post to X (requires Twitter API credentials)
cd scripts && bun run post-to-x.ts
```

See `.env.example` for required environment variables.

## Scripts

Each script in `scripts/` does one thing:

- **generate-content.ts** -- calls Gemini twice: once for copywriting
  (headline, tweet caption, video caption) and once for a swiss-design image.
  The prompts are the main creative levers and were written and tuned by hand.
  Outputs go to `video/public/generated/`.
- **download-music.ts** -- fetches a royalty-free track from Pixabay. The
  current track was picked at random; swap the `TRACK` constant for a
  different one.
- **render-video.ts** -- reads the generated metadata and shells out to
  `npx remotion render`. Set `MUSIC=0` to disable music, `OUTPUT_NAME` to
  change the filename.
- **post-to-x.ts** -- uploads the rendered mp4 and posts it to X with the
  generated caption.

## Skills

The `skills/` directory contains skill files. When Claude Code / Cursor / Other AI Agent harness
runs the pipeline, it reads these files to know what to do:

- **run-pipeline.md** -- the main runbook. defines the full sequence
  (generate, render, post) and the style rules the agent must follow.
- **generate-content.md** -- tells the agent how to run content generation
  and what to verify (no emojis, no uppercase, image exists).
- **render-video.md** -- tells the agent how to render and what to check.
- **post-to-x.md** -- tells the agent how to post and what credentials are
  needed.

Skills are not code. They are structured instructions that let the agent
operate the scripts without hardcoded logic in the agent itself.

## Where the bias lives

The output is shaped by a few fixed places -- this is intentional:

- **Prompts in generate-content.ts** -- topic, tone (lowercase, no emojis,
  direct/dev voice), visual concept (port vs terminal), and image style
  (swiss design, black/white/red) are all baked into the prompt strings.
  Change the prompts to change the output.
- **Style rules in skills/run-pipeline.md** -- the agent is told to reject
  output that contains emojis or uppercase. This acts as a guardrail on top
  of the prompt.
- **Video template in video/src/** -- the Remotion composition defines scene
  structure, typography, motion, and color palette. The generated content
  fills slots in a fixed layout.

Nothing is randomized beyond what Gemini returns for a given prompt. The
"creative" output is deterministic in shape, variable only in specific
wording and image details.

## How it was built

The entire repo -- slides, video composition, automation scripts, and
this README -- was built with Claude Code + Cursor during a live demo at the meetup.
The `skills/` directory contains the skills that drive the
end-to-end pipeline, and `AGENTS.md` has the agent-facing project context.

## License

Code is MIT. Media assets (logos, fonts, music) retain their original licenses.
The background music is from Pixabay (no attribution required).
