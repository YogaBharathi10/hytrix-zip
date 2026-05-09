# ⚡ Hytrix CRM

A real-time Lead Management CRM built with Next.js, ready to deploy on Vercel.

## Features
- 🔐 Multi-user auth (stored in browser localStorage)
- 📋 Full lead management (add, edit, delete, filter, search)
- 💬 WhatsApp quick-send with pre-filled messages
- 🔍 AI-powered "Fetch Online Leads" via Anthropic API
- 🌐 Online presence search for each lead
- 📊 Analytics dashboard with charts
- 📥 CSV export
- 💾 Persistent storage via localStorage (per browser)

---

## 🚀 Deploy to Vercel (3 steps)

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
gh repo create hytrix-crm --public --push
```

### 2. Import to Vercel
1. Go to [vercel.com/new](https://vercel.com/new)
2. Import your GitHub repo
3. Click **Deploy** (no build settings needed — auto-detected as Next.js)

### 3. Add Environment Variable
1. Go to your project on Vercel → **Settings** → **Environment Variables**
2. Add:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** your key from [console.anthropic.com](https://console.anthropic.com)
3. Click **Save** → **Redeploy**

That's it! Your CRM is live. 🎉

---

## 🛠 Local Development

```bash
# Install dependencies
npm install

# Copy the env example and add your key
cp .env.local.example .env.local
# Edit .env.local and paste your ANTHROPIC_API_KEY

# Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
hytrix-crm/
├── app/
│   ├── layout.js          # Root layout
│   ├── page.js            # Main page (loads CRM)
│   ├── globals.css        # Global styles
│   └── api/
│       └── claude/
│           └── route.js   # Anthropic API proxy (keeps key server-side)
├── components/
│   └── HytrixCRM.jsx      # Full CRM application
├── .env.local.example     # Env template
└── package.json
```

---

## ⚠️ Storage Note

Data is stored in **browser localStorage** — it persists across sessions on the same browser/device but is not shared between devices. For multi-device sync, you'd need a database (Supabase, PlanetScale, etc.).
