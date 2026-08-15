# Multi-person trip tracker — what you need and how to get a prototype in 2 months

This is a beginner plan for a Snapchat-like map where several people on a trip (in different vehicles) can see **where everyone is** and **how fast each is going**.

You already have enough to start: a MacBook Air M1, Wi‑Fi, GitHub, and Cursor. You do **not** need a more powerful laptop for a prototype.

---

## What you already have (and what it can do)

| You have | Good for |
| --- | --- |
| MacBook Air M1, 8 GB RAM | Writing code, browser testing, Cursor. Tight if you also run Android Studio, an iPhone simulator, Chrome with many tabs, and a local AI model at once. |
| Good Wi‑Fi | Cloud AI, maps, and a hosted backend (the right place for “heavy” work). |
| Phones (yours + friends) | Real GPS tests. This matters more than a faster laptop. |

**Do not** run a big local AI model (Ollama, etc.) on 8 GB. Use Cursor in the cloud / Cursor Chat instead.

**Do not** install Android Studio unless you hit a wall. For a prototype, use **Expo Go** on a real phone, or start with a **web app** (this repo includes a browser demo).

---

## What else you need (shopping / accounts list)

### Must-have for a 2-month prototype

1. **At least 2 GPS phones** (iPhone or Android). You cannot prove “everyone moving on one map” with only a laptop.
2. **Friends who consent** to share location **only during a trip**. Never track someone without a clear invite they can leave.
3. **Free accounts**
   - **GitHub** (you have this)
   - **Cursor** (you are using this)
   - **Supabase** or **Firebase** (free tier) — login + live location updates
   - **Map tiles**: start with **OpenStreetMap via Leaflet** (free, no card). Later you can switch to Mapbox or Google Maps if you want nicer maps (those need an API key; Google often wants a billing card even for free credit).
4. **Node.js LTS** on the Mac (from [nodejs.org](https://nodejs.org)) when you move from the HTML demo to a real app.
5. **A second screen is optional.** 8 GB is the real constraint, not screen size.

### Nice-to-have (not required for month 1–2)

- **Apple Developer Program** (~$99/year) — only if you want to put an iOS app on TestFlight / the App Store. **Not needed** to test with Expo Go or a website.
- **Google Play developer account** (~$25 one-time) — same story for Android store.
- Extra RAM / a cheap Android test phone if friends only have iPhones (or the reverse).

### Money you should expect

- Prototype: **$0** is realistic (Leaflet + Supabase/Firebase free tier).
- Later: maps APIs and SMS login can cost a few dollars if usage grows. Set **usage caps** so you cannot get a surprise bill.

---

## Recommended stack (beginner + AI-friendly)

Build a **trip room**, not a social network.

**Best path for you:**

1. **Weeks 1–3:** Web app (HTML/JS or React). Open on phones in Safari/Chrome. Share a trip code.
2. **Weeks 4–8:** Same idea as a **React Native + Expo** app so location can update in the background while driving (browsers are weaker at that).

| Piece | Use this | Why |
| --- | --- | --- |
| UI | React + Expo, or stay on web first | Huge amount of AI training data; one codebase for iOS + Android |
| Map | Leaflet + OpenStreetMap first | Free, simple, no billing card |
| Live updates | Supabase Realtime **or** Firebase Realtime Database | Phones push lat/lng/speed every few seconds |
| Login | Email magic link or Google sign-in | You need to know *who* is in the trip |
| Hosting | Vercel / Netlify / Firebase Hosting | Free for a demo |

**Avoid for the first prototype:** custom servers in Go/Rust, Kubernetes, your own WebSocket cluster, “AI that predicts routes,” Snapchat-style social graph, always-on tracking of all friends.

---

## How the product should work (keep it this simple)

1. Someone creates a **Trip** and gets a **6-character code**.
2. Others **join with the code**. They see a consent screen: “Share my live location and speed with this trip until I leave or the trip ends.”
3. Each phone sends, about every **3–5 seconds**:
   - latitude, longitude
   - speed (from GPS; show km/h)
   - heading (direction)
   - timestamp
   - display name / color
4. The map shows **moving markers** (not only last ping). Interpolate between updates so motion looks smooth.
5. A side list shows name, speed, and “updated 4s ago.”
6. **Leave trip** stops sharing immediately.

That is a complete prototype. Chat, photos, and route history can wait.

---

## Two-month plan (assuming a few hours most days)

### Weeks 1–2 — Learn by building the demo in this repo

- Open `trip-tracker/index.html` in a browser (simulated convoy + optional “share my location”).
- Learn: what a marker is, what lat/lng means, how speed is shown.
- Install Node.js. Create a GitHub repo dedicated to the app when you are ready (this `website1` repo can stay your personal page).
- Create a **Supabase** or **Firebase** project. Do not commit secret API keys to GitHub.

**Done when:** you understand the demo and have a cloud project created.

### Weeks 3–4 — Real multi-phone sharing (web)

- Sign in.
- Create / join trip by code.
- Write location to the database; everyone subscribed to that trip sees updates.
- Test with two phones on the same Wi‑Fi, then on mobile data.

**Done when:** two real devices appear on one map and speeds update.

### Weeks 5–6 — Driving quality

- Background location (this is why Expo/native helps).
- Battery: send less often when stopped; never every 0.1s.
- Permissions copy (iOS and Android will reject vague “track users” wording).
- Show stale markers (“last seen 2 min ago”) instead of pretending they are live.

**Done when:** a short car/bike test works with 2–3 people.

### Weeks 7–8 — Prototype polish

- Trip end time / auto-expire (privacy).
- Simple colors and names.
- A 60-second video of a real trip for your portfolio.
- List known limits (no offline maps, no 50-vehicle fleets, etc.).

**Done when:** friends can use it without you sitting next to them.

---

## Using AI without getting stuck

- Ask for **one screen or one function** at a time (“join trip by code”), not “build Snapchat.”
- After AI writes code, **run it yourself** on a phone. GPS bugs only show up on devices.
- Paste **error messages** back into Cursor. That is faster than guessing.
- On 8 GB RAM: close unused apps; use Cursor Cloud Agents for large edits; preview the map in one browser tab.

---

## Privacy and safety (non-negotiable)

Live location is sensitive.

- Only people **who joined a trip** see each other.
- Default **off**. Sharing starts after an explicit tap.
- **Leave** and **trip expiry** must work.
- Do not store history longer than you need (or don’t store history at all in v1).
- Do not add this to a public website that lets strangers join random trips without controls.
- If you ever put this on the App Store, you must describe location use honestly in App Privacy labels.

This is for **consenting groups on a trip**, not covert tracking.

---

## Hardware / software setup on the M1 Air

1. Install **Cursor** and keep macOS updated.
2. Install **Node.js LTS** when you leave the HTML demo.
3. Optional: **Expo Go** from the App Store / Play Store on test phones.
4. Leave **Xcode** / iOS Simulator until you need a native iOS build. The simulator is RAM-heavy on 8 GB.
5. Use **Chrome or Safari**, not three browsers at once.

If the laptop feels slow: the bottleneck is RAM. Reduce Chrome tabs and don’t run Docker + Android emulator + Cursor together.

---

## Success definition for “prototype in 2 months”

You succeed if:

- 3 people in 3 vehicles can open the app, join one trip code, and see each other **move** on one map with **speed**.
- Sharing stops when they leave.
- You can demo it live without editing code.

You do **not** need App Store approval, Snapchat-level polish, or AI features for that bar.
