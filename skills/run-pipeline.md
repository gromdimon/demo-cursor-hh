---

## name: run-pipeline
description: run the full demo pipeline - generate content, render video, post to x

run the complete cursor hamburg meetup demo pipeline end-to-end.

## style guidelines

all generated content must be:

- lowercase
- no emojis
- no em dashes - use hyphens
- concise and direct
- swiss design aesthetic (black, white, red)

## pipeline

execute these steps in sequence:

### step 0 (optional): download background music

this uses a pixabay track under the pixabay content license. attribution is not required, but we keep a local source record.

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation && set -a && source .env && set +a && cd scripts && bun run download-music.ts
```

verify: `video/public/audio/port.mp3` exists.

### step 1: generate content

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation && set -a && source .env && set +a && cd scripts && bun run generate-content.ts
```

default concept: `port` (can override by setting `CONCEPT=terminal`).

verify: `video/public/generated/metadata.json` and `video/public/generated/ai-image-port.png` exist.

if output contains emojis or uppercase text - delete metadata.json and rerun.

### step 2: render video

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation && set -a && source .env && set +a && cd scripts && MUSIC=1 OUTPUT_NAME=port bun run render-video.ts
```

verify: `video/out/port.mp4` exists.

### step 3: post to x

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation && set -a && source .env && set +a && cd scripts && bun run post-to-x.ts
```

verify: tweet url is returned.

## on success

report: "pipeline complete. video generated and posted to x." with the tweet url.

## on failure

report which step failed and the error. do not continue to subsequent steps.