# 💊 MedScan — Medicine Information App

A free, mobile-friendly medicine information web app powered by OpenFDA, RxNav, and Claude Vision AI.

---





### Option 2 — GitHub Pages (free, permanent)
1. Create a new GitHub repository
2. Upload all files keeping the folder structure
3. Go to Settings → Pages → Deploy from `main` branch
4. Your site is live at `https://yourusername.github.io/medscan`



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


## ⚠️ Disclaimer

MedScan is for **educational and informational purposes only**.  
Always consult a qualified healthcare professional before taking any medication.  
In an emergency, call **112** immediately.
