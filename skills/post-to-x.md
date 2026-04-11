---

## name: post-to-x

description: post the rendered demo video to x (twitter) with generated caption

post the rendered video and caption to x.

## prerequisites

- `video/public/generated/metadata.json` must exist
- `video/out/video.mp4` must exist
- twitter api credentials must be in `.env`

## steps

1. load environment variables from `/Users/gromdimon/Working/cursor-hh-presentation/.env`
2. run the posting script:
  ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation && set -a && source .env && set +a && cd scripts && bun run post-to-x.ts
  ```
3. report the tweet url on success

