# Cursor Hamburg Meetup Presentation — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a keyboard-navigated presentation website and an AI video generation pipeline (Gemini → Remotion → X) for live demo at Cursor Hamburg Meetup on April 9, 2026.

**Architecture:** Monorepo with three independent sub-projects: `/site` (static HTML presentation), `/video` (Remotion video template), and `/skills` + `/scripts` (pipeline orchestration). Each can be built and tested independently.

**Tech Stack:** HTML + Tailwind CSS (CDN), Remotion 4.x + React 19, Gemini API (text + image gen), X API v2, TypeScript/Bun for scripts.

---

## File Structure

```
cursor-hh-presentation/
├── site/
│   └── index.html                    # Full presentation (all sections)
├── video/
│   ├── package.json
│   ├── tsconfig.json
│   ├── remotion.config.ts
│   └── src/
│       ├── index.ts                  # Remotion entry point
│       ├── index.css                 # Tailwind import
│       ├── Root.tsx                  # Composition registry
│       ├── DemoVideo.tsx             # Main composition (orchestrates scenes)
│       ├── scenes/
│       │   ├── AIImageScene.tsx      # Scene 1: Gemini image fade-in
│       │   ├── GlitchTransition.tsx  # Scene 2: Glitch wipe
│       │   ├── CodeRainScene.tsx     # Scene 3: Code/terminal animation
│       │   └── CTAScene.tsx          # Scene 4: Outro with handle
│       └── components/
│           ├── CodeSnippet.tsx       # Floating code block element
│           └── TerminalWindow.tsx    # Terminal window visual
├── scripts/
│   ├── package.json
│   ├── generate-content.ts          # Gemini API: text + image generation
│   ├── render-video.ts              # Remotion render trigger
│   └── post-to-x.ts                 # X API: media upload + tweet
├── skills/
│   ├── generate-content.md          # Claude Code skill
│   ├── render-video.md              # Claude Code skill
│   ├── post-to-x.md                 # Claude Code skill
│   └── run-pipeline.md              # Orchestrator skill
├── .env.example                     # Template for API keys
└── docs/
    └── superpowers/
        ├── specs/
        │   └── 2026-04-02-cursor-meetup-presentation-design.md
        └── plans/
            └── 2026-04-02-cursor-meetup-presentation.md
```

---

## Task 1: Project Scaffolding

**Files:**
- Create: `site/index.html` (empty shell)
- Create: `video/package.json`
- Create: `video/tsconfig.json`
- Create: `video/remotion.config.ts`
- Create: `video/src/index.ts`
- Create: `video/src/index.css`
- Create: `video/src/Root.tsx`
- Create: `scripts/package.json`
- Create: `.env.example`
- Create: `.gitignore`

- [ ] **Step 1: Create directory structure**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation
mkdir -p site video/src/scenes video/src/components scripts skills docs/superpowers/specs docs/superpowers/plans
```

- [ ] **Step 2: Create .gitignore**

```gitignore
node_modules/
.env
video/out/
video/public/generated/
.DS_Store
```

- [ ] **Step 3: Create .env.example**

```env
GEMINI_API_KEY=your-gemini-api-key
X_API_KEY=your-x-api-key
X_API_SECRET=your-x-api-secret
X_ACCESS_TOKEN=your-x-access-token
X_ACCESS_SECRET=your-x-access-secret
```

- [ ] **Step 4: Create video/package.json**

```json
{
  "name": "cursor-meetup-video",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@remotion/cli": "4.0.418",
    "@remotion/tailwind-v4": "4.0.418",
    "react": "19.2.3",
    "react-dom": "19.2.3",
    "remotion": "4.0.418",
    "tailwindcss": "4.0.0"
  },
  "devDependencies": {
    "@types/react": "19.2.7",
    "typescript": "5.9.3"
  },
  "scripts": {
    "dev": "remotion studio",
    "render": "remotion render DemoVideo --output=out/video.mp4"
  }
}
```

- [ ] **Step 5: Create video/tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2018",
    "module": "commonjs",
    "jsx": "react-jsx",
    "strict": true,
    "noEmit": true,
    "lib": ["es2015"],
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true
  },
  "exclude": ["remotion.config.ts"]
}
```

- [ ] **Step 6: Create video/remotion.config.ts**

```ts
import { Config } from "@remotion/cli/config";
import { enableTailwind } from "@remotion/tailwind-v4";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.overrideWebpackConfig(enableTailwind);
```

- [ ] **Step 7: Create video/src/index.css**

```css
@import "tailwindcss";
```

- [ ] **Step 8: Create video/src/index.ts**

```ts
import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";

registerRoot(RemotionRoot);
```

- [ ] **Step 9: Create video/src/Root.tsx (placeholder)**

```tsx
import "./index.css";
import { Composition } from "remotion";

const Placeholder = () => <div>Placeholder</div>;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DemoVideo"
      component={Placeholder}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1080}
    />
  );
};
```

- [ ] **Step 10: Create scripts/package.json**

```json
{
  "name": "cursor-meetup-scripts",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@google/generative-ai": "^0.21.0",
    "twitter-api-v2": "^1.18.0",
    "dotenv": "^16.4.0"
  },
  "devDependencies": {
    "@types/bun": "latest"
  }
}
```

- [ ] **Step 11: Install dependencies**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/video && npm install
cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && npm install
```

- [ ] **Step 12: Verify Remotion studio launches**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/video && npx remotion studio
```

Expected: Browser opens with Remotion studio showing the Placeholder composition.

- [ ] **Step 13: Initialize git and commit**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation
git init
git add -A
git commit -m "chore: scaffold project structure for Cursor Hamburg meetup presentation"
```

---

## Task 2: Presentation Website

**Files:**
- Create: `site/index.html`

- [ ] **Step 1: Create the full presentation website**

Create `site/index.html` — a single HTML file with Tailwind CSS via CDN, containing all 6 sections as full-viewport slides with keyboard navigation.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>The Vibe Coding Gap — Cursor Hamburg Meetup</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwindcss.config = {
      theme: {
        extend: {
          fontFamily: {
            mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
            sans: ['"Inter"', 'system-ui', 'sans-serif'],
          },
          colors: {
            bg: '#0a0a0a',
            accent: '#22d3ee',
            accentDim: '#0e7490',
            green: '#4ade80',
            surface: '#141414',
          }
        }
      }
    }
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;900&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet" />
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      background: #0a0a0a;
      color: #e5e5e5;
      font-family: 'Inter', system-ui, sans-serif;
      overflow: hidden;
    }

    .slide {
      width: 100vw;
      height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      padding: 4rem;
      position: absolute;
      top: 0;
      left: 0;
      opacity: 0;
      transform: translateY(40px);
      transition: opacity 0.6s ease, transform 0.6s ease;
      pointer-events: none;
    }

    .slide.active {
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
    }

    .slide.exit-up {
      opacity: 0;
      transform: translateY(-40px);
    }

    .code-text {
      font-family: 'JetBrains Mono', monospace;
    }

    .glow {
      text-shadow: 0 0 40px rgba(34, 211, 238, 0.3), 0 0 80px rgba(34, 211, 238, 0.1);
    }

    .glow-green {
      text-shadow: 0 0 40px rgba(74, 222, 128, 0.3), 0 0 80px rgba(74, 222, 128, 0.1);
    }

    /* Progress dots */
    .progress {
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 12px;
      z-index: 50;
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #333;
      transition: background 0.3s ease, transform 0.3s ease;
    }

    .dot.active {
      background: #22d3ee;
      transform: scale(1.4);
    }

    /* Subtle grid background */
    .grid-bg {
      background-image:
        linear-gradient(rgba(34, 211, 238, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(34, 211, 238, 0.03) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    /* Diagram styles */
    .diagram-box {
      border: 1px solid #22d3ee40;
      background: #141414;
      border-radius: 12px;
      padding: 1.5rem 2rem;
      text-align: center;
      min-width: 180px;
    }

    .diagram-arrow {
      color: #22d3ee;
      font-size: 2rem;
      line-height: 1;
    }
  </style>
</head>
<body class="grid-bg">

  <!-- Slide 1: Intro -->
  <section class="slide active" id="slide-0">
    <div class="text-center max-w-4xl">
      <p class="code-text text-accent text-lg mb-6 tracking-widest">CURSOR MEETUP HAMBURG — APR 2026</p>
      <h1 class="text-7xl font-black mb-8 leading-tight">
        The <span class="text-accent glow">Vibe Coding</span> Gap
      </h1>
      <p class="text-2xl text-neutral-400 font-light mb-12">
        You shipped it in a weekend.<br/>Nobody knows it exists.
      </p>
      <div class="flex items-center justify-center gap-4">
        <div class="w-12 h-12 rounded-full bg-surface border border-neutral-700"></div>
        <div class="text-left">
          <p class="font-semibold text-lg">Dzmitry Hramadkin</p>
          <p class="text-neutral-500 code-text text-sm">@gromdimon</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Slide 2: Problem -->
  <section class="slide" id="slide-1">
    <div class="text-center max-w-5xl">
      <p class="code-text text-accent text-sm mb-8 tracking-widest">THE PROBLEM</p>
      <h2 class="text-6xl font-black mb-12 leading-tight">
        Vibe coding is <span class="text-green glow-green">amazing</span>.<br/>
        Distribution is <span class="text-red-500">broken</span>.
      </h2>
      <div class="grid grid-cols-3 gap-8 mt-8">
        <div class="diagram-box">
          <p class="text-4xl mb-2">🛠️</p>
          <p class="text-xl font-bold mb-1">Build</p>
          <p class="text-neutral-500">Weekend project</p>
          <p class="text-green font-bold text-2xl mt-2">Easy</p>
        </div>
        <div class="diagram-box">
          <p class="text-4xl mb-2">🚀</p>
          <p class="text-xl font-bold mb-1">Ship</p>
          <p class="text-neutral-500">Deploy in minutes</p>
          <p class="text-green font-bold text-2xl mt-2">Easy</p>
        </div>
        <div class="diagram-box">
          <p class="text-4xl mb-2">📢</p>
          <p class="text-xl font-bold mb-1">Distribute</p>
          <p class="text-neutral-500">Get real users</p>
          <p class="text-red-500 font-bold text-2xl mt-2">Hard</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Slide 3: The Gap (Numbers) -->
  <section class="slide" id="slide-2">
    <div class="text-center max-w-5xl">
      <p class="code-text text-accent text-sm mb-8 tracking-widest">THE GAP</p>
      <h2 class="text-5xl font-black mb-12">
        Some numbers to think about
      </h2>
      <div class="grid grid-cols-2 gap-8">
        <div class="diagram-box text-left">
          <p class="code-text text-accent text-sm mb-2">cal.ai</p>
          <p class="text-3xl font-black mb-2">10M+ impressions</p>
          <p class="text-neutral-400">One viral post. Product built in a day.<br/>Distribution took months of strategy.</p>
        </div>
        <div class="diagram-box text-left">
          <p class="code-text text-accent text-sm mb-2">REALITY CHECK</p>
          <p class="text-3xl font-black mb-2">95% of projects</p>
          <p class="text-neutral-400">Ship and never get more than<br/>100 users. Building ≠ growing.</p>
        </div>
      </div>
      <p class="text-2xl text-neutral-500 mt-12 font-light">
        The bottleneck isn't code anymore. It's <span class="text-accent">attention</span>.
      </p>
    </div>
  </section>

  <!-- Slide 4: AI Marketing Overview -->
  <section class="slide" id="slide-3">
    <div class="text-center max-w-5xl">
      <p class="code-text text-accent text-sm mb-8 tracking-widest">THE APPROACH</p>
      <h2 class="text-5xl font-black mb-12">
        What if your AI agent<br/>also handled <span class="text-accent glow">distribution</span>?
      </h2>
      <div class="flex items-center justify-center gap-6 flex-wrap">
        <div class="diagram-box">
          <p class="text-accent text-2xl mb-1">01</p>
          <p class="font-bold text-lg">Generate</p>
          <p class="text-neutral-500 text-sm">AI creates content<br/>(text, images, video)</p>
        </div>
        <div class="diagram-arrow">→</div>
        <div class="diagram-box">
          <p class="text-accent text-2xl mb-1">02</p>
          <p class="font-bold text-lg">Post</p>
          <p class="text-neutral-500 text-sm">API publishes to<br/>social platforms</p>
        </div>
        <div class="diagram-arrow">→</div>
        <div class="diagram-box">
          <p class="text-accent text-2xl mb-1">03</p>
          <p class="font-bold text-lg">Analyze</p>
          <p class="text-neutral-500 text-sm">Track engagement<br/>& performance</p>
        </div>
        <div class="diagram-arrow">→</div>
        <div class="diagram-box">
          <p class="text-accent text-2xl mb-1">04</p>
          <p class="font-bold text-lg">Iterate</p>
          <p class="text-neutral-500 text-sm">Feedback loop<br/>improves output</p>
        </div>
      </div>
      <p class="text-xl text-neutral-500 mt-10 font-light">
        The same agent that builds can also distribute.
      </p>
    </div>
  </section>

  <!-- Slide 5: Demo Transition -->
  <section class="slide" id="slide-4">
    <div class="text-center max-w-4xl">
      <p class="code-text text-accent text-sm mb-8 tracking-widest">LIVE DEMO</p>
      <h2 class="text-6xl font-black mb-8">
        Let's see it <span class="text-accent glow">in action</span>.
      </h2>
      <p class="text-2xl text-neutral-400 font-light mb-8">
        An AI agent will generate a video about this meetup<br/>and post it to X. Right now.
      </p>
      <div class="code-text text-accent/60 text-lg">
        <p>$ cursor → run pipeline</p>
        <p class="text-neutral-600 mt-2">gemini:generate → remotion:render → x:post</p>
      </div>
    </div>
  </section>

  <!-- Slide 6: Takeaway -->
  <section class="slide" id="slide-5">
    <div class="text-center max-w-4xl">
      <p class="code-text text-accent text-sm mb-8 tracking-widest">TAKEAWAY</p>
      <h2 class="text-5xl font-black mb-10 leading-tight">
        Build <span class="text-green glow-green">fast</span>.<br/>
        Distribute <span class="text-accent glow">faster</span>.
      </h2>
      <div class="space-y-4 text-xl text-neutral-400 font-light text-left max-w-2xl mx-auto">
        <p>→ Vibe coding solved the build problem</p>
        <p>→ AI agents can solve the distribution problem</p>
        <p>→ The loop is: generate, post, measure, iterate</p>
        <p>→ Start ugly, ship often, let the agent learn</p>
      </div>
      <div class="mt-16 pt-8 border-t border-neutral-800">
        <p class="text-2xl font-bold">Dzmitry Hramadkin</p>
        <p class="code-text text-accent mt-2">@gromdimon</p>
      </div>
    </div>
  </section>

  <!-- Progress Dots -->
  <div class="progress">
    <div class="dot active" data-slide="0"></div>
    <div class="dot" data-slide="1"></div>
    <div class="dot" data-slide="2"></div>
    <div class="dot" data-slide="3"></div>
    <div class="dot" data-slide="4"></div>
    <div class="dot" data-slide="5"></div>
  </div>

  <!-- Keyboard hint -->
  <div class="fixed bottom-8 right-8 text-neutral-600 code-text text-xs z-50">
    ← → or Space to navigate
  </div>

  <script>
    let current = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const total = slides.length;

    function goTo(index) {
      if (index < 0 || index >= total) return;
      const prev = current;
      current = index;

      slides.forEach((s, i) => {
        s.classList.remove('active', 'exit-up');
        if (i < current) s.classList.add('exit-up');
      });
      slides[current].classList.add('active');

      dots.forEach((d, i) => {
        d.classList.toggle('active', i === current);
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        goTo(current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        goTo(current - 1);
      }
    });

    // Click on dots to navigate
    dots.forEach(d => {
      d.addEventListener('click', () => goTo(Number(d.dataset.slide)));
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Test the website locally**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/site && python3 -m http.server 8080
```

Open http://localhost:8080 — verify all 6 slides work with arrow keys. Check visual style, transitions, and progress dots.

- [ ] **Step 3: Commit**

```bash
git add site/
git commit -m "feat: add presentation website with keyboard navigation"
```

---

## Task 3: Remotion Video — Scene 1 (AI Image Fade-In)

**Files:**
- Create: `video/src/scenes/AIImageScene.tsx`

- [ ] **Step 1: Create AIImageScene.tsx**

This scene takes a Gemini-generated image and fades it in with a slow zoom. Caption text overlays at the bottom.

```tsx
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  imagePath: string;
  caption: string;
};

export const AIImageScene: React.FC<Props> = ({ imagePath, caption }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Image fades in over 1 second
  const opacity = interpolate(frame, [0, fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Slow zoom from 1.0 to 1.1 over full scene
  const scale = interpolate(frame, [0, 3 * fps], [1.0, 1.1], {
    extrapolateRight: "clamp",
  });

  // Caption slides up from bottom
  const captionY = spring({
    frame: frame - 0.5 * fps,
    fps,
    config: { damping: 20, stiffness: 100 },
  });
  const captionTranslate = interpolate(captionY, [0, 1], [40, 0]);
  const captionOpacity = interpolate(captionY, [0, 1], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0d0d" }}>
      {/* Generated Image */}
      <AbsoluteFill style={{ opacity }}>
        <Img
          src={imagePath}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
          }}
        />
        {/* Dark gradient overlay at bottom for text legibility */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "40%",
            background: "linear-gradient(transparent, rgba(0,0,0,0.85))",
          }}
        />
      </AbsoluteFill>

      {/* Caption overlay */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: 60,
        }}
      >
        <p
          style={{
            fontSize: 36,
            fontWeight: 600,
            fontFamily: "'Inter', system-ui, sans-serif",
            color: "white",
            textAlign: "center",
            opacity: captionOpacity,
            transform: `translateY(${captionTranslate}px)`,
            maxWidth: 800,
            lineHeight: 1.3,
          }}
        >
          {caption}
        </p>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Verify in Remotion studio**

Temporarily register this scene in Root.tsx with test props to preview. Verify image fade-in and caption animation.

- [ ] **Step 3: Commit**

```bash
git add video/src/scenes/AIImageScene.tsx
git commit -m "feat: add AI image fade-in scene for Remotion video"
```

---

## Task 4: Remotion Video — Scene 2 (Glitch Transition)

**Files:**
- Create: `video/src/scenes/GlitchTransition.tsx`

- [ ] **Step 1: Create GlitchTransition.tsx**

A 1-second glitch/wipe effect that transitions between the AI image and the code animation.

```tsx
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const GlitchTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const progress = interpolate(frame, [0, fps], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Horizontal glitch slices
  const sliceCount = 12;
  const slices = Array.from({ length: sliceCount }, (_, i) => {
    const sliceHeight = height / sliceCount;
    const offset = Math.sin(i * 3 + frame * 0.5) * 80 * (1 - progress);
    const glitchOpacity = interpolate(progress, [0.3, 0.8], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return {
      top: i * sliceHeight,
      height: sliceHeight,
      offset,
      opacity: glitchOpacity,
    };
  });

  // Scanline wipe
  const wipeY = interpolate(progress, [0.2, 1], [0, height], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Overall fade to black then to next scene
  const fadeToBlack = interpolate(progress, [0, 0.5, 1], [0, 1, 0], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0d0d" }}>
      {/* Glitch slices */}
      {slices.map((slice, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: slice.top,
            left: slice.offset,
            width: width,
            height: slice.height,
            backgroundColor: i % 2 === 0 ? "#22d3ee10" : "#4ade8010",
            opacity: slice.opacity,
          }}
        />
      ))}

      {/* Cyan scanline */}
      <div
        style={{
          position: "absolute",
          top: wipeY,
          left: 0,
          right: 0,
          height: 3,
          backgroundColor: "#22d3ee",
          boxShadow: "0 0 20px #22d3ee, 0 0 60px #22d3ee40",
        }}
      />

      {/* Black overlay for transition */}
      <AbsoluteFill
        style={{
          backgroundColor: `rgba(13, 13, 13, ${fadeToBlack})`,
        }}
      />
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Preview in studio**

Register temporarily and verify the glitch effect looks good.

- [ ] **Step 3: Commit**

```bash
git add video/src/scenes/GlitchTransition.tsx
git commit -m "feat: add glitch transition scene"
```

---

## Task 5: Remotion Video — Components (CodeSnippet + TerminalWindow)

**Files:**
- Create: `video/src/components/CodeSnippet.tsx`
- Create: `video/src/components/TerminalWindow.tsx`

- [ ] **Step 1: Create CodeSnippet.tsx**

A floating code block visual element used in the code rain scene.

```tsx
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  code: string;
  x: number;
  y: number;
  delay: number;
  color?: string;
};

export const CodeSnippet: React.FC<Props> = ({
  code,
  x,
  y,
  delay,
  color = "#22d3ee",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 0.7]);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);
  const translateY = interpolate(entrance, [0, 1], [20, 0]);

  // Slow float upward
  const floatY = interpolate(frame - delay, [0, 3 * fps], [0, -30], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + translateY + floatY,
        opacity,
        transform: `scale(${scale})`,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 14,
        color,
        backgroundColor: "#0d0d0d80",
        border: `1px solid ${color}20`,
        borderRadius: 6,
        padding: "6px 12px",
        whiteSpace: "pre",
      }}
    >
      {code}
    </div>
  );
};
```

- [ ] **Step 2: Create TerminalWindow.tsx**

A terminal window visual element.

```tsx
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  lines: string[];
  x: number;
  y: number;
  width: number;
  delay: number;
};

export const TerminalWindow: React.FC<Props> = ({
  lines,
  x,
  y,
  width,
  delay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entrance = spring({
    frame: frame - delay,
    fps,
    config: { damping: 20, stiffness: 100 },
  });

  const opacity = interpolate(entrance, [0, 1], [0, 0.9]);
  const scale = interpolate(entrance, [0, 1], [0.95, 1]);

  // Type out lines progressively
  const totalChars = lines.join("").length;
  const charsVisible = interpolate(
    frame - delay - 0.3 * fps,
    [0, 2 * fps],
    [0, totalChars],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  let charCount = 0;
  const visibleLines = lines.map((line) => {
    const start = charCount;
    charCount += line.length;
    if (start >= charsVisible) return "";
    if (charCount <= charsVisible) return line;
    return line.slice(0, charsVisible - start);
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {/* Title bar */}
      <div
        style={{
          background: "#1a1a1a",
          borderRadius: "8px 8px 0 0",
          padding: "8px 12px",
          display: "flex",
          gap: 6,
        }}
      >
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
      </div>
      {/* Terminal body */}
      <div
        style={{
          background: "#0d0d0d",
          border: "1px solid #333",
          borderTop: "none",
          borderRadius: "0 0 8px 8px",
          padding: "12px 16px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: 13,
          lineHeight: 1.6,
        }}
      >
        {visibleLines.map((line, i) => (
          <div key={i} style={{ color: i === 0 ? "#22d3ee" : "#4ade80" }}>
            {i === 0 && <span style={{ color: "#666" }}>$ </span>}
            {line}
            {i === visibleLines.length - 1 && line.length > 0 && (
              <span
                style={{
                  display: "inline-block",
                  width: 8,
                  height: 16,
                  backgroundColor: "#22d3ee",
                  marginLeft: 2,
                  opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
```

- [ ] **Step 3: Commit**

```bash
git add video/src/components/
git commit -m "feat: add CodeSnippet and TerminalWindow components"
```

---

## Task 6: Remotion Video — Scene 3 (Code Rain / AI Agent Animation)

**Files:**
- Create: `video/src/scenes/CodeRainScene.tsx`

- [ ] **Step 1: Create CodeRainScene.tsx**

The main animation scene — code snippets fly in, terminal windows appear showing agent commands, bold headline animates letter-by-letter. Cursor/AI-agent themed.

```tsx
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CodeSnippet } from "../components/CodeSnippet";
import { TerminalWindow } from "../components/TerminalWindow";

type Props = {
  headline: string;
};

const CODE_SNIPPETS = [
  { code: "await agent.run()", x: 80, y: 120, delay: 0, color: "#22d3ee" },
  { code: "const video = render()", x: 700, y: 200, delay: 8, color: "#4ade80" },
  { code: "post(x, media)", x: 150, y: 750, delay: 16, color: "#22d3ee" },
  { code: "gemini.generate()", x: 650, y: 650, delay: 12, color: "#a78bfa" },
  { code: "import { pipeline }", x: 400, y: 100, delay: 20, color: "#4ade80" },
  { code: "// AI agent", x: 850, y: 450, delay: 6, color: "#666" },
];

const TERMINAL_LINES = [
  "cursor run-pipeline",
  "→ Generating content...",
  "→ Rendering video...",
  "→ Posting to X...",
  "✓ Done. Posted successfully.",
];

// Floating particles
const Particles: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = Array.from({ length: 20 }, (_, i) => {
    const x = (i * 173 + frame * (0.5 + (i % 3) * 0.3)) % width;
    const y = (i * 97 + frame * (0.3 + (i % 2) * 0.2)) % height;
    const size = 2 + (i % 3);
    const opacity = 0.1 + (i % 4) * 0.05;
    const color = i % 2 === 0 ? "#22d3ee" : "#4ade80";

    return { x, y, size, opacity, color, i };
  });

  return (
    <>
      {particles.map((p) => (
        <div
          key={p.i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: p.color,
            opacity: p.opacity,
          }}
        />
      ))}
    </>
  );
};

// Headline with letter-by-letter animation
const Headline: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", maxWidth: 800, gap: 8 }}>
        {text.split("").map((char, i) => {
          const charSpring = spring({
            frame: frame - i * 2,
            fps,
            config: { damping: 12, stiffness: 200 },
          });

          const y = interpolate(charSpring, [0, 1], [40, 0]);
          const opacity = interpolate(charSpring, [0, 0.5], [0, 1], {
            extrapolateRight: "clamp",
          });
          const scale = interpolate(charSpring, [0, 1], [0.6, 1]);

          return (
            <span
              key={i}
              style={{
                fontSize: 72,
                fontWeight: 900,
                fontFamily: "'Inter', system-ui, sans-serif",
                color: "white",
                transform: `translateY(${y}px) scale(${scale})`,
                opacity,
                display: "inline-block",
                textShadow: "0 0 40px rgba(34, 211, 238, 0.3)",
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const CodeRainScene: React.FC<Props> = ({ headline }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0d0d" }}>
      {/* Floating particles */}
      <Particles />

      {/* Code snippets flying in */}
      {CODE_SNIPPETS.map((snippet, i) => (
        <CodeSnippet key={i} {...snippet} />
      ))}

      {/* Terminal window */}
      <Sequence from={0.5 * fps}>
        <TerminalWindow
          lines={TERMINAL_LINES}
          x={300}
          y={680}
          width={420}
          delay={0}
        />
      </Sequence>

      {/* Main headline */}
      <Sequence from={0.3 * fps}>
        <Headline text={headline} />
      </Sequence>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Preview in studio**

Register temporarily with test headline "AI Agents Are Here" and verify the animation.

- [ ] **Step 3: Commit**

```bash
git add video/src/scenes/CodeRainScene.tsx
git commit -m "feat: add code rain / AI agent animation scene"
```

---

## Task 7: Remotion Video — Scene 4 (CTA Outro)

**Files:**
- Create: `video/src/scenes/CTAScene.tsx`

- [ ] **Step 1: Create CTAScene.tsx**

Clean outro with tagline and handle. Particles settle.

```tsx
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  handle: string;
  tagline: string;
};

export const CTAScene: React.FC<Props> = ({ handle, tagline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Tagline entrance
  const tagSpring = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 100 },
  });
  const tagY = interpolate(tagSpring, [0, 1], [30, 0]);
  const tagOpacity = interpolate(tagSpring, [0, 1], [0, 1]);

  // Handle entrance (delayed)
  const handleSpring = spring({
    frame: frame - 0.5 * fps,
    fps,
    config: { damping: 20, stiffness: 100 },
  });
  const handleY = interpolate(handleSpring, [0, 1], [20, 0]);
  const handleOpacity = interpolate(handleSpring, [0, 1], [0, 1]);

  // Subtle border glow pulse
  const glowIntensity = 10 + Math.sin((frame / fps) * 3) * 5;

  // Settling particles
  const particles = Array.from({ length: 15 }, (_, i) => {
    const targetX = 540 + Math.cos(i * 0.8) * (200 + i * 15);
    const targetY = 540 + Math.sin(i * 0.8) * (200 + i * 15);
    const settle = spring({
      frame: frame - i * 2,
      fps,
      config: { damping: 25, stiffness: 60 },
    });
    const x = interpolate(settle, [0, 1], [targetX + (i % 2 === 0 ? 100 : -100), targetX]);
    const y = interpolate(settle, [0, 1], [targetY - 80, targetY]);
    const opacity = interpolate(settle, [0, 1], [0, 0.2 + (i % 3) * 0.1]);
    const size = 2 + (i % 3);
    const color = i % 2 === 0 ? "#22d3ee" : "#4ade80";

    return { x, y, opacity, size, color, i };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0d0d" }}>
      {/* Settling particles */}
      {particles.map((p) => (
        <div
          key={p.i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: p.color,
            opacity: p.opacity,
          }}
        />
      ))}

      {/* Center content */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: 60,
            borderRadius: 20,
            border: "1px solid #22d3ee20",
            boxShadow: `0 0 ${glowIntensity}px #22d3ee10`,
          }}
        >
          <p
            style={{
              fontSize: 48,
              fontWeight: 700,
              fontFamily: "'Inter', system-ui, sans-serif",
              color: "white",
              opacity: tagOpacity,
              transform: `translateY(${tagY}px)`,
              marginBottom: 20,
            }}
          >
            {tagline}
          </p>
          <p
            style={{
              fontSize: 32,
              fontWeight: 400,
              fontFamily: "'JetBrains Mono', monospace",
              color: "#22d3ee",
              opacity: handleOpacity,
              transform: `translateY(${handleY}px)`,
            }}
          >
            {handle}
          </p>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Commit**

```bash
git add video/src/scenes/CTAScene.tsx
git commit -m "feat: add CTA outro scene"
```

---

## Task 8: Remotion Video — Main Composition (DemoVideo)

**Files:**
- Create: `video/src/DemoVideo.tsx`
- Modify: `video/src/Root.tsx`

- [ ] **Step 1: Create DemoVideo.tsx**

Orchestrates all 4 scenes with proper sequencing.

```tsx
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { AIImageScene } from "./scenes/AIImageScene";
import { GlitchTransition } from "./scenes/GlitchTransition";
import { CodeRainScene } from "./scenes/CodeRainScene";
import { CTAScene } from "./scenes/CTAScene";

type Props = {
  headline: string;
  caption: string;
  imagePath: string;
};

export const DemoVideo: React.FC<Props> = ({ headline, caption, imagePath }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0d0d0d" }}>
      {/* Scene 1: AI Image (0-3s) */}
      <Sequence from={0} durationInFrames={3 * fps}>
        <AIImageScene imagePath={imagePath} caption={caption} />
      </Sequence>

      {/* Scene 2: Glitch Transition (3-4s) */}
      <Sequence from={3 * fps} durationInFrames={fps}>
        <GlitchTransition />
      </Sequence>

      {/* Scene 3: Code Rain (4-7s) */}
      <Sequence from={4 * fps} durationInFrames={3 * fps}>
        <CodeRainScene headline={headline} />
      </Sequence>

      {/* Scene 4: CTA (7-10s) */}
      <Sequence from={7 * fps} durationInFrames={3 * fps}>
        <CTAScene
          tagline="Build fast. Distribute faster."
          handle="@gromdimon"
        />
      </Sequence>
    </AbsoluteFill>
  );
};
```

- [ ] **Step 2: Update Root.tsx**

Replace the placeholder with the real composition.

```tsx
import "./index.css";
import { Composition } from "remotion";
import { DemoVideo } from "./DemoVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DemoVideo"
      component={DemoVideo}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1080}
      defaultProps={{
        headline: "AI Agents Are Taking Over Hamburg",
        caption: "Built and posted by an AI agent. Live at Cursor Meetup Hamburg.",
        imagePath: "https://placehold.co/1080x1080/0d0d0d/22d3ee?text=AI+Agent",
      }}
    />
  );
};
```

- [ ] **Step 3: Test full video in Remotion studio**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/video && npx remotion studio
```

Verify all 4 scenes play in sequence. Check timing, transitions, and visual quality.

- [ ] **Step 4: Test render**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/video && npx remotion render DemoVideo --output=out/video.mp4
```

Expected: Renders to `video/out/video.mp4` without errors.

- [ ] **Step 5: Commit**

```bash
git add video/src/DemoVideo.tsx video/src/Root.tsx
git commit -m "feat: compose all scenes into DemoVideo with sequencing"
```

---

## Task 9: Scripts — Gemini Content Generation

**Files:**
- Create: `scripts/generate-content.ts`

- [ ] **Step 1: Create generate-content.ts**

Uses Gemini API to generate headline, caption, and an image. Saves outputs to `/video/public/generated/`.

```ts
import { GoogleGenerativeAI } from "@google/generative-ai";
import * as fs from "fs";
import * as path from "path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in environment");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const OUTPUT_DIR = path.join(__dirname, "..", "video", "public", "generated");

async function generateText(): Promise<{ headline: string; caption: string }> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `You are creating a social media post for X (Twitter) about a Cursor meetup in Hamburg, Germany. The post is about AI agents, vibe coding, and developer adoption.

Generate:
1. A short, punchy headline (max 8 words) for a video overlay
2. A caption for the X post (max 280 chars, include relevant hashtags)

The tone should be energetic, tech-forward, and slightly provocative.

Respond in JSON format exactly like this:
{"headline": "your headline here", "caption": "your caption here"}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();

  // Extract JSON from response
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Failed to parse Gemini response as JSON");

  return JSON.parse(jsonMatch[0]);
}

async function generateImage(headline: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-preview-image-generation" });

  const prompt = `Generate a visually striking, dark-themed image (1080x1080) for a social media post about: "${headline}". 
Style: Dark background, cyberpunk/tech aesthetic, subtle cyan and green glows, abstract code patterns. No text in the image. 
The image should feel like a futuristic tech event promotion.`;

  const result = await model.generateContent(prompt);
  const response = result.response;

  // Extract image from response parts
  for (const part of response.candidates?.[0]?.content?.parts ?? []) {
    if (part.inlineData) {
      const imageBuffer = Buffer.from(part.inlineData.data, "base64");
      const imagePath = path.join(OUTPUT_DIR, "ai-image.png");
      fs.writeFileSync(imagePath, imageBuffer);
      console.log(`Image saved to: ${imagePath}`);
      return imagePath;
    }
  }

  throw new Error("No image generated in Gemini response");
}

async function main() {
  // Ensure output directory exists
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log("Generating text content...");
  const { headline, caption } = await generateText();
  console.log(`Headline: ${headline}`);
  console.log(`Caption: ${caption}`);

  console.log("Generating image...");
  const imagePath = await generateImage(headline);

  // Save metadata for the pipeline
  const metadata = {
    headline,
    caption,
    imagePath: "generated/ai-image.png", // Relative to video/public/
    generatedAt: new Date().toISOString(),
  };

  const metadataPath = path.join(OUTPUT_DIR, "metadata.json");
  fs.writeFileSync(metadataPath, JSON.stringify(metadata, null, 2));
  console.log(`Metadata saved to: ${metadataPath}`);
  console.log("Content generation complete!");
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
```

- [ ] **Step 2: Commit**

```bash
git add scripts/generate-content.ts
git commit -m "feat: add Gemini content generation script"
```

---

## Task 10: Scripts — Remotion Render Trigger

**Files:**
- Create: `scripts/render-video.ts`

- [ ] **Step 1: Create render-video.ts**

Reads generated metadata and triggers Remotion render with the right props.

```ts
import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";

const VIDEO_DIR = path.join(__dirname, "..", "video");
const METADATA_PATH = path.join(VIDEO_DIR, "public", "generated", "metadata.json");
const OUTPUT_PATH = path.join(VIDEO_DIR, "out", "video.mp4");

async function main() {
  // Read generated metadata
  if (!fs.existsSync(METADATA_PATH)) {
    console.error("No metadata.json found. Run generate-content first.");
    process.exit(1);
  }

  const metadata = JSON.parse(fs.readFileSync(METADATA_PATH, "utf-8"));
  console.log("Rendering video with props:", metadata);

  // Ensure output directory exists
  fs.mkdirSync(path.join(VIDEO_DIR, "out"), { recursive: true });

  const props = JSON.stringify({
    headline: metadata.headline,
    caption: metadata.caption,
    imagePath: metadata.imagePath,
  });

  // Run Remotion render
  const cmd = `npx remotion render DemoVideo --output="${OUTPUT_PATH}" --props='${props}'`;
  console.log(`Running: ${cmd}`);

  execSync(cmd, {
    cwd: VIDEO_DIR,
    stdio: "inherit",
  });

  console.log(`Video rendered to: ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
```

- [ ] **Step 2: Commit**

```bash
git add scripts/render-video.ts
git commit -m "feat: add Remotion render trigger script"
```

---

## Task 11: Scripts — Post to X

**Files:**
- Create: `scripts/post-to-x.ts`

- [ ] **Step 1: Create post-to-x.ts**

Uploads video media and posts a tweet with the generated caption.

```ts
import { TwitterApi } from "twitter-api-v2";
import * as fs from "fs";
import * as path from "path";

const VIDEO_DIR = path.join(__dirname, "..", "video");
const METADATA_PATH = path.join(VIDEO_DIR, "public", "generated", "metadata.json");
const VIDEO_PATH = path.join(VIDEO_DIR, "out", "video.mp4");

async function main() {
  // Validate env
  const { X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET } = process.env;
  if (!X_API_KEY || !X_API_SECRET || !X_ACCESS_TOKEN || !X_ACCESS_SECRET) {
    console.error("Missing X API credentials in environment");
    process.exit(1);
  }

  // Validate files exist
  if (!fs.existsSync(METADATA_PATH)) {
    console.error("No metadata.json found. Run generate-content first.");
    process.exit(1);
  }
  if (!fs.existsSync(VIDEO_PATH)) {
    console.error("No video.mp4 found. Run render-video first.");
    process.exit(1);
  }

  const metadata = JSON.parse(fs.readFileSync(METADATA_PATH, "utf-8"));

  // Initialize Twitter client
  const client = new TwitterApi({
    appKey: X_API_KEY,
    appSecret: X_API_SECRET,
    accessToken: X_ACCESS_TOKEN,
    accessSecret: X_ACCESS_SECRET,
  });

  console.log("Uploading video to X...");
  const mediaId = await client.v1.uploadMedia(VIDEO_PATH, {
    mimeType: "video/mp4",
    target: "tweet",
  });
  console.log(`Media uploaded: ${mediaId}`);

  console.log("Posting tweet...");
  const tweet = await client.v2.tweet({
    text: metadata.caption,
    media: { media_ids: [mediaId] },
  });

  console.log(`Tweet posted! ID: ${tweet.data.id}`);
  console.log(`URL: https://x.com/gromdimon/status/${tweet.data.id}`);
}

main().catch((err) => {
  console.error("Error:", err);
  process.exit(1);
});
```

- [ ] **Step 2: Commit**

```bash
git add scripts/post-to-x.ts
git commit -m "feat: add X posting script"
```

---

## Task 12: Claude Code Skills

**Files:**
- Create: `skills/generate-content.md`
- Create: `skills/render-video.md`
- Create: `skills/post-to-x.md`
- Create: `skills/run-pipeline.md`

- [ ] **Step 1: Create skills/generate-content.md**

```markdown
---
name: generate-content
description: Generate video content (headline, caption, image) using Gemini API for the Cursor Hamburg meetup demo
---

Generate content for the demo video using Gemini API.

## Steps

1. Load environment variables from `/Users/gromdimon/Working/cursor-hh-presentation/.env`
2. Run the generation script:
   ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && npx bun run generate-content.ts
   ```
3. Verify outputs exist:
   - `video/public/generated/metadata.json` — contains headline, caption, imagePath
   - `video/public/generated/ai-image.png` — the generated image
4. Print the generated headline and caption to confirm quality
```

- [ ] **Step 2: Create skills/render-video.md**

```markdown
---
name: render-video
description: Render the demo video using Remotion with generated content
---

Render the Cursor meetup demo video using Remotion.

## Prerequisites
- `video/public/generated/metadata.json` must exist (run generate-content first)

## Steps

1. Read metadata from `video/public/generated/metadata.json`
2. Run the render script:
   ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && npx bun run render-video.ts
   ```
3. Verify output exists at `video/out/video.mp4`
4. Report render success and file size
```

- [ ] **Step 3: Create skills/post-to-x.md**

```markdown
---
name: post-to-x
description: Post the rendered demo video to X (Twitter) with generated caption
---

Post the rendered video and caption to X.

## Prerequisites
- `video/public/generated/metadata.json` must exist
- `video/out/video.mp4` must exist
- X API credentials must be in `.env`

## Steps

1. Load environment variables from `/Users/gromdimon/Working/cursor-hh-presentation/.env`
2. Run the posting script:
   ```bash
   cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && npx bun run post-to-x.ts
   ```
3. Report the tweet URL on success
```

- [ ] **Step 4: Create skills/run-pipeline.md**

```markdown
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
```

- [ ] **Step 5: Commit**

```bash
git add skills/
git commit -m "feat: add Claude Code skills for demo pipeline"
```

---

## Task 13: Final Integration Test

- [ ] **Step 1: Test presentation website**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/site && python3 -m http.server 8080
```

Open http://localhost:8080. Navigate all 6 slides with arrow keys. Verify visuals and transitions.

- [ ] **Step 2: Test Remotion video with default props**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/video && npx remotion studio
```

Preview DemoVideo composition. Verify all 4 scenes play correctly.

- [ ] **Step 3: Test Remotion render**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/video && npx remotion render DemoVideo --output=out/video.mp4
```

Expected: Video renders successfully to mp4.

- [ ] **Step 4: Test content generation (requires GEMINI_API_KEY)**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation && source .env && cd scripts && bun run generate-content.ts
```

Verify metadata.json and ai-image.png are created.

- [ ] **Step 5: Test full pipeline render with generated content**

```bash
cd /Users/gromdimon/Working/cursor-hh-presentation/scripts && bun run render-video.ts
```

Verify video renders with AI-generated content.

- [ ] **Step 6: Final commit**

```bash
git add -A
git commit -m "chore: integration test verification complete"
```
