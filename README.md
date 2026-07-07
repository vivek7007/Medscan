# 💊 MedScan — Medicine Information App

A free, mobile-friendly medicine information web app powered by OpenFDA, RxNav, and Claude Vision AI.

---

## 📁 Project Structure

```
medscan/
│
├── index.html              ← Main HTML (all pages)
│
├── css/
│   ├── base.css            ← Layout, nav, hero, cards, footer, responsive
│   ├── scanner.css         ← Image scanner modal styles
│   └── auth.css            ← Sign In / Sign Up overlay styles
│
├── js/
│   ├── auth.js             ← Sign in, sign up, session management
│   ├── state.js            ← App state variables + load/save to localStorage
│   ├── lang.js             ← Multi-language support (EN / HI / MR)
│   ├── search.js           ← OpenFDA medicine search + detail view
│   ├── interactions.js     ← RxNav drug interaction checker
│   ├── dosage.js           ← Paediatric dosage calculator
│   ├── reminders.js        ← Dose reminder system + alarm
│   ├── expiry.js           ← Medicine expiry tracker
│   ├── scanner.js          ← AI photo scanner (Claude Vision)
│   └── init.js             ← App initialisation (runs on page load)
│
└── README.md               ← This file
```

---

## 🚀 How to Deploy

### Option 1 — Netlify Drop (easiest, free)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the entire `medscan/` folder onto the page
3. You get a live URL in ~10 seconds

### Option 2 — GitHub Pages (free, permanent)
1. Create a new GitHub repository
2. Upload all files keeping the folder structure
3. Go to Settings → Pages → Deploy from `main` branch
4. Your site is live at `https://yourusername.github.io/medscan`

### Option 3 — Local server (for testing)
```bash
# Python
cd medscan
python -m http.server 8080

# Node.js
npx serve .
```
Then open `http://localhost:8080` in your browser.

> ⚠️ You **must** use a local server (not just open `index.html` directly) because browsers block JS modules loaded from `file://` URLs.

---

## ✨ Features

| Feature | File | API Used |
|---|---|---|
| Medicine search | `js/search.js` | api.fda.gov |
| Drug interactions | `js/interactions.js` | rxnav.nlm.nih.gov |
| Dosage calculator | `js/dosage.js` | — (built-in) |
| Dose reminders | `js/reminders.js` | Web Notifications API |
| Expiry tracker | `js/expiry.js` | — (localStorage) |
| Photo scanner | `js/scanner.js` | Anthropic Claude Vision |
| Sign in / Sign up | `js/auth.js` | — (localStorage) |
| EN / HI / MR lang | `js/lang.js` | — (built-in) |

---

## 🗄️ Data Storage

All user data is stored **locally on your device** in `localStorage`. Nothing is sent to any server.

| Key | Contains |
|---|---|
| `medscan_users_v1` | Registered user accounts |
| `medscan_session_v1` | Current logged-in session |
| `medscan_reminders` | Dose reminders |
| `medscan_expiry` | Expiry tracker items |

---

## ⚠️ Disclaimer

MedScan is for **educational and informational purposes only**.  
Always consult a qualified healthcare professional before taking any medication.  
In an emergency, call **112** immediately.
