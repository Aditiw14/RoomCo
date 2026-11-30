# RoomCo 🏛️ — Hostel ka apna Supreme Court

Mess ka khaana ho ya roommate ka drama, har hostel crime ka verdict 30 second mein.

🍛 Mess Court · 🛏️ Room Court · 🎡 Saza Wheel · 🏆 Ranks · 😎 Mera Room

## Deploy on Vercel
1. Push this repo to GitHub.
2. vercel.com → Add New → Project → import the repo → Framework: **Other** → Deploy (no build step).
3. For the AI judge: Project → Settings → Environment Variables → add `GEMINI_API_KEY` (optional `GEMINI_MODEL`), then Redeploy.

Without the key the app runs in offline judge mode (built-in verdicts). Progress is saved in the browser.
`api/rooms.js` is a placeholder; the shared leaderboard needs a database.
