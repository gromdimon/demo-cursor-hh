---

## name: render-video

description: render the demo video using remotion with generated content

render the cursor meetup demo video using remotion.

## design

- swiss design aesthetic - black, white, red (#ff0000)
- clean typography, no glows, no gradients
- 1080x1080, 30fps, 10 seconds

## prerequisites

- `video/public/generated/metadata.json` must exist (run generate-content first)

## steps

1. read metadata from `video/public/generated/metadata.json`
2. run the render script:
  ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation && set -a && source .env && set +a && cd scripts && bun run render-video.ts
  ```
3. verify output exists at `video/out/video.mp4`
4. report render success and file size

