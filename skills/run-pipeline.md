---
name: run-pipeline
description: Run the full demo pipeline — generate content, render video, post to X
---

Run the complete Cursor Hamburg meetup demo pipeline end-to-end.

## Pipeline

Execute these steps in sequence:

### Step 1: Generate Content
```bash
cd /Users/gromdimon/Working/cursor-hh-presentation && source .env && cd scripts && bun run generate-content.ts
```
Verify: `video/public/generated/metadata.json` and `video/public/generated/ai-image.png` exist.

### Step 2: Render Video
```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && bun run render-video.ts
```
Verify: `video/out/video.mp4` exists.

### Step 3: Post to X
```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && bun run post-to-x.ts
```
Verify: Tweet URL is returned.

## On Success
Report: "Pipeline complete! Video generated and posted to X." with the tweet URL.

## On Failure
Report which step failed and the error. Do not continue to subsequent steps.
