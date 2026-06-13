# ✨ Career Forge

> **Your personal career & internship hunter agent — dream it, forge it ♡**

Career Forge is a fully client-side web app that helps students and career changers build personalized roadmaps, discover colleges, find internships, prep for interviews, write essays, and build confidence — all tailored to their own story.

---

## 📁 Project Structure

```
career-forge/
├── index.html     # App structure & layout (HTML only)
├── style.css      # All styles and design tokens
├── app.js         # All logic, knowledge base, and interactivity
├── README.md      # This file
└── .gitignore     # Files to exclude from Git
```

---

## 🚀 How to Run

No build tools or server needed. Just open the file:

```bash
# Option 1 — open directly in browser
open index.html

# Option 2 — serve locally (recommended)
npx serve .
# or
python3 -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

---

## 🌟 Features

| Feature | Description |
|---|---|
| 🗺️ My Roadmap | Step-by-step career plan based on your dream |
| 🎓 Colleges | Real university recommendations matched to your goal |
| 💼 Internships | Curated summer programs & opportunities |
| ✍️ Essay Coach | Personalized prompts with your own story |
| 🎤 Interview Prep | Career-specific questions + STAR method guide |
| 💪 Confidence Builder | Affirmations, win journal, thought reframing |
| 💬 Ask Agent | Conversational career advisor |

---

## 💾 Data & Privacy

- All data is stored **locally in your browser** (`localStorage`)
- Nothing is sent to any server
- Use the **📥 Export** button to download your profile as JSON

---

## 🛠️ Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, animations, responsive layout
- **Vanilla JavaScript** — no frameworks, no dependencies
- **Tailwind CSS** (CDN) — utility classes
- **Google Fonts** (CDN) — Quicksand + Caveat

---

## 📋 Client Delivery Notes

> ⚠️ **Important information for clients:**

1. **No backend required** — this runs 100% in the browser. No hosting cost beyond static file serving.
2. **Static hosting compatible** — deploy to GitHub Pages, Netlify, Vercel, or any web host for free.
3. **Data is local** — user data does NOT sync across devices. Each browser has its own data.
4. **Always verify** — college names, internship programs, and deadlines listed are based on real institutions but should always be verified on official websites before applying.
5. **AI content** — all recommendations are generated from a built-in knowledge base, not a live AI API. Outputs are personalized but not infallible.
6. **Browser support** — works on all modern browsers (Chrome, Firefox, Safari, Edge). IE not supported.

---

## 📦 Deployment (GitHub Pages)

```bash
git init
git add .
git commit -m "Initial commit — Career Forge"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/career-forge.git
git push -u origin main
```

Then in GitHub → Settings → Pages → Source: `main` branch → `/root` folder → Save.

Your app will be live at: `https://YOUR_USERNAME.github.io/career-forge`

---

## 📄 License

Built with ♡ · Career Forge · For educational and personal use.
