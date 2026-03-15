# ContentAI — Setup Guide
## ASK Tech | New Delhi & Gurgaon

---

## ✅ Step 1: Get Free Gemini API Key

1. Go to → **https://aistudio.google.com/app/apikey**
2. Sign in with Google account
3. Click **"Create API Key"**
4. Copy the key (starts with `AIzaSy...`)

---

## ✅ Step 2: Add Key to .env.local

Open the `.env.local` file in this folder and replace:

```
GEMINI_API_KEY=your_gemini_api_key_here
```

With your actual key:

```
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXX
```

---

## ✅ Step 3: Install & Run

```bash
# Install packages
npm install
# OR if using pnpm:
pnpm install

# Start development server
npm run dev
# OR:
pnpm dev
```

Open → **http://localhost:3000**

---

## ✅ Step 4: Deploy to Vercel (Free)

1. Push to GitHub
2. Go to **vercel.com** → Import project
3. In Vercel dashboard → **Settings → Environment Variables**
4. Add: `GEMINI_API_KEY` = your key
5. Deploy ✓

---

## What's Working

- ✅ AI content generation (Gemini 1.5 Flash)
- ✅ 10 free generations per session
- ✅ 6 platforms (Instagram, LinkedIn, Twitter, Facebook, YouTube, WhatsApp)
- ✅ 6 tones + 3 languages (English, Hindi, Hinglish)
- ✅ Image prompt generator
- ✅ Copy & Download outputs
- ✅ Typewriter animation
- ✅ 3D animated hero
- ✅ Custom cursor
- ✅ Upgrade modal at limit

---

## Project Structure

```
app/
  page.tsx          ← Main page
  layout.tsx        ← Root layout + fonts
  globals.css       ← Global styles
  api/generate/
    route.ts        ← Gemini API call (server-side)

components/
  generator.tsx     ← Main AI generator (Claude-style UI)
  hero.tsx          ← Hero section
  hero-3d.tsx       ← Three.js 3D scene
  navbar.tsx        ← Navigation
  features.tsx      ← Features grid
  how-it-works.tsx  ← Steps section
  pricing.tsx       ← Pricing cards
  footer.tsx        ← Footer
  custom-cursor.tsx ← Custom cursor
```

---

*Built by ASK Tech — contact@asktech.in | @infoasktech*
