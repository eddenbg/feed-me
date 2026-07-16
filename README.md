# Feed Me — Personal Accessible News Feed

A minimalist news aggregator with text-to-speech, AI-powered article expansion, and a deep-dive research assistant. Styled with your Second Brain's navy/white theme.

## Features

- **Accessible Reader** – Expands articles to ~400 words using Claude, optimized for TTS
- **Text-to-Speech** – Play article summaries aloud with adjustable playback rate
- **Deep Dive** – Ask Claude questions about any article topic in a focused chat
- **Topic Filtering** – Filter by AI, Open Source, Web Dev, Hardware, Security, Tools
- **Source Management** – Toggle feeds on/off; add custom Reddit subreddits
- **Second Brain Queue** – Save articles for later reading
- **Accessible Design** – High-contrast navy (#001F3F) + white, ARIA labels, keyboard navigation

## Setup

1. Clone the repo
2. Install: `npm install`
3. Create `.env.local`:
   ```
   VITE_ANTHROPIC_API_KEY=sk-ant-...
   ```
4. Dev: `npm run dev`
5. Build: `npm run build`

## Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) → Sign up / Log in
2. Click **Add new site** → **Import an existing project**
3. Select GitHub → authorize & pick `eddenbg/feed-me`
4. Build settings auto-fill (Vite detected)
5. Add env var: `VITE_ANTHROPIC_API_KEY` = your API key
6. Deploy!

Your live URL will appear in ~2 minutes. Push to GitHub = auto-redeploy.

## Architecture

- React 18 + Vite (instant HMR)
- LocalStorage for sources, saved articles, font size
- Claude API for article expansion & deep-dive research
- Web Speech API for native TTS (mobile-friendly)
- No backend; runs entirely client-side
