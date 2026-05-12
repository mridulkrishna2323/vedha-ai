# 🇮🇳 VedhaAI — India's Own AI Assistant

> **Made by Indians · Made in India · Made for India**

VedhaAI (from Sanskrit "वेध" — *piercing insight*) is a premium, minimalist AI chat assistant built with Indian identity at its core. Think ChatGPT meets India.

---

## ✨ Features

- 🇮🇳 Indian flag in header with patriotic branding
- 🌙 Dark mode by default with saffron/green accent system
- 💬 Full conversational AI powered by Claude (Anthropic)
- 🧠 Chat history with sidebar (stored in localStorage)
- 📝 Markdown + code block support with syntax highlighting
- 📋 Copy response button
- ⌛ Animated "Thinking..." indicator
- 🚀 Launch animation with Ashoka Chakra
- 📱 Mobile responsive layout
- ⚡ Built with Next.js + Tailwind CSS

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, TypeScript |
| Styling | Tailwind CSS, Custom CSS |
| AI | Anthropic Claude API |
| Fonts | Cinzel (display), Outfit (body), JetBrains Mono |
| Hosting | Vercel |

---

## 🚀 Deploy to GitHub + Vercel

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "🇮🇳 Initial VedhaAI commit"

# Create a new repo on github.com, then:
git remote add origin https://github.com/YOUR_USERNAME/vedha-ai.git
git branch -M main
git push -u origin main
```

### Step 2: Get Your API Key

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an account and get your API key
3. Copy it — you'll need it for Vercel

### Step 3: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"New Project"**
3. Import your `vedha-ai` GitHub repository
4. In **Environment Variables**, add:
   ```
   ANTHROPIC_API_KEY = your_key_here
   ```
5. Click **"Deploy"**
6. Wait ~2 minutes — your site is live! 🎉

---

## 🏃 Run Locally

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env.local
# Edit .env.local and add your ANTHROPIC_API_KEY

# Start development server
npm run dev

# Open http://localhost:3000
```

---

## 📁 Project Structure

```
vedha-ai/
├── pages/
│   ├── index.tsx          # Landing page
│   ├── chat.tsx           # Chat interface
│   ├── _app.tsx           # App wrapper
│   ├── _document.tsx      # HTML document
│   └── api/
│       └── chat.ts        # AI API route
├── components/
│   ├── HomePage.tsx       # Landing page sections
│   ├── Sidebar.tsx        # Chat history sidebar
│   ├── ChatMessage.tsx    # Message bubbles
│   ├── ThinkingIndicator.tsx  # Loading animation
│   ├── LaunchScreen.tsx   # Startup animation
│   ├── IndianFlag.tsx     # 🇮🇳 Flag component
│   └── AshokaChakra.tsx   # Chakra SVG
├── styles/
│   └── globals.css        # Global styles + animations
├── .env.example           # Environment template
├── vercel.json            # Vercel config
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `vedha-bg` | `#09090f` | Page background |
| `vedha-surface` | `#111118` | Cards, panels |
| `vedha-accent` | `#FF9933` | Saffron (primary CTA, highlights) |
| `vedha-accent2` | `#138808` | India green (secondary accents) |
| `india-navy` | `#000080` | Ashoka Chakra |

---

## 🌐 Live Preview

After deploying: `https://vedha-ai.vercel.app` (or your custom domain)

---

## 📜 License

Built with pride in India. MIT License.

---

*"From Aryabhata's zero to AI — India's knowledge tradition lives on."*

🇮🇳 **Jai Hind!**
