# Cursor Hamburg Meetup Presentation — Design Spec

**Date:** 2026-04-02
**Event:** Cursor Meetup Hamburg, April 9, 2026
**Duration:** ~10 min talk + Q&A
**Audience:** Engineers, vibecoders, Cursor power users

## Overview

A presentation delivered as a locally-served website (not slides), with a live demo where an AI agent generates a video and posts it to X — all executed from Cursor on stage.

## Project Structure

```
cursor-hh-presentation/
  /site          — Presentation website (HTML + Tailwind)
  /video         — Remotion project for demo video
  /skills        — Claude Code skills for the pipeline
  /scripts       — Utility scripts (Gemini API calls, X posting)
  /docs          — This spec and any notes
```

## Part 1: Presentation Website

### Tech
- Plain HTML + Tailwind CSS (CDN)
- Served locally via `npx serve` or `python -m http.server`
- No build step, no framework

### Navigation
- Keyboard-driven: arrow keys / spacebar to advance between sections
- Each section is a full-viewport slide
- Subtle entrance animations (fade + slide)
- Progress indicator at bottom (dots)

### Visual Style
- Dark background (#0a0a0a)
- Monospace accents, terminal/code aesthetic
- Green/cyan accent colors
- Minimal, text-forward

### Sections

| # | Section | Duration | Content |
|---|---------|----------|---------|
| 1 | Intro | 1 min | Name, title, one-liner about the talk |
| 2 | Problem | 2 min | "Building is easy. Distribution is hard." Vibecoding hype vs reality. Optional audience questions. |
| 3 | The Gap | ~2 min | Numbers and examples (e.g. cal.ai). How many projects ship vs get users. |
| 4 | AI Marketing | ~2 min | High-level diagram: Content Gen -> Post API -> Analytics -> Feedback Loop. No specific alpha revealed. |
| 5 | Demo | transition | "Let's see it in action" — transition before switching to Cursor |
| 6 | Takeaway | 1 min | Key thoughts, handle/links |

## Part 2: Remotion Video Template

### Tech
- Remotion 4.x with Tailwind v4
- Fresh project in `/video`

### Video Specs
- Resolution: 1080x1080 (square, optimal for X)
- FPS: 30
- Duration: ~10 seconds (300 frames)

### Scene Breakdown

| Scene | Frames | Duration | Content |
|-------|--------|----------|---------|
| 1 — AI Image | 0-90 | 0-3s | Gemini-generated image fades in with slight zoom. Caption text overlays at bottom. |
| 2 — Transition | 90-120 | 3-4s | Glitch/wipe transition from image into animation. |
| 3 — Code Rain | 120-210 | 4-7s | Cursor/AI-themed animation: code snippets, terminal windows, agent executing. Bold headline animates letter-by-letter. |
| 4 — CTA | 210-300 | 7-10s | Clean outro with tagline + handle. Particles settle. |

### Design Language
- Dark background (#0d0d0d)
- Cyan/green terminal accent colors
- Monospace font
- Code blocks as visual elements
- "AI agent in action" energy

### Input Props (from Gemini)
- `headline` — main text (e.g. "AI Agents Are Taking Over Hamburg")
- `caption` — X post caption text
- `imagePath` — local path to Gemini-generated image

Template is deterministic: same props = same video. Only AI-variable parts are text and opening image.

## Part 3: Pipeline & Skills

### Skills (Claude Code)

**`generate-content`**
- Calls Gemini API for text generation (headline + caption about Cursor, AI agents, Hamburg)
- Calls Gemini API for image generation (opening scene visual)
- Saves outputs to `/video/public/generated/`

**`render-video`**
- Runs: `npx remotion render Video --props='...'`
- Outputs to `/video/out/video.mp4`

**`post-to-x`**
- Reads generated caption + rendered video
- Posts via X API (media upload + tweet creation)

**`run-pipeline`** (orchestrator)
- Calls generate-content -> render-video -> post-to-x in sequence
- Single entry point for the demo

### Scripts (`/scripts`)
- `generate.ts` — Gemini API wrapper (text + image generation)
- `post-x.ts` — X API wrapper (media upload + tweet)

### Configuration
- `.env` file with Gemini API key + X API credentials
- Pre-configured before the talk, not part of the demo

## Demo Flow (On Stage)

1. Present through website (sections 1-5)
2. Switch to Cursor
3. Tell Cursor to "run the pipeline"
4. Agent executes: generate content -> render video -> post to X
5. Audience opens X and sees the post appear live
6. Switch back to website for takeaway (section 6)
7. Q&A while audience discusses the live post

## Out of Scope
- No deployment/hosting (everything local)
- No real-time analytics dashboard
- No specific marketing alpha/secrets revealed
- No complex error handling (credentials are pre-verified)
